import http.server as http, tempfile, subprocess, pathlib, urllib.parse, shutil, os, sys, webbrowser, secrets, mimetypes, zipfile
from pathlib import Path
root=Path(__file__).resolve().parent
os.chdir(root)
vision=sys.argv[1] if len(sys.argv)>1 else None
jobs={}
encoders={}
stopped=set()
def datamosh(folder,fps,interval):
 # Encode MPEG-4 without B-frames. Keep the initial reference, replace subsequent
 # intra frames with predicted frames so the next GOP inherits stale pixels.
 raw=folder/'reference.m4v'
 count=len(list(folder.glob('*.png')))
 if count<4:raise ValueError('Datamosh needs at least four frames')
 interval=max(2,min(120,interval,count//2))
 subprocess.run(['ffmpeg','-v','error','-framerate',str(fps),'-i',str(folder/'%08d.png'),
   '-c:v','mpeg4','-g',str(interval),'-sc_threshold','1000000000','-bf','0',
   '-q:v','3','-pix_fmt','yuv420p','-f','m4v',str(raw)],check=True,capture_output=True)
 split=bytes.fromhex('000001b6')
 head,*frames=raw.read_bytes().split(split)
 predicted=None
 changes=0
 result=folder/'mosh.m4v'
 with result.open('wb') as output:
  output.write(head)
  for frame in frames:
   # Sequence headers can precede each new I-frame.
   frame=frame.split(bytes.fromhex('000001b0'))[0]
   kind=frame[0]>>6
   if kind==1:predicted=frame
   if kind==0 and predicted:
    frame=predicted
    changes+=1
   output.write(split+frame)
 if not changes:raise ValueError('No predicted frames available for datamosh')
 return ['ffmpeg','-loglevel','error','-r',str(fps),'-f','m4v','-i',str(result)]
class Server(http.BaseHTTPRequestHandler):
 def log_message(self,fmt,*args):
  if args and str(args[0]).startswith('POST /frame'):return
  super().log_message(fmt,*args)
 def reply(self,status,data,mime='text/plain'):
  self.send_response(status)
  self.send_header('Content-Type',mime)
  self.send_header('Cache-Control','no-store')
  self.send_header('Content-Length',str(len(data)))
  self.end_headers()
  self.wfile.write(data)
 def do_GET(self):
  path=urllib.parse.urlsplit(self.path).path[1:] or 'index.html'
  f=(root/path).resolve()
  if self.headers.get('Host')!=host or not f.is_file() or not (path in ['index.html','studio.js','studio.css','finish.js'] or f.parent in [root/'parts',root/'vendor'] and f.suffix=='.js'):
   return self.reply(404,b'Unavailable')
  self.reply(200,f.read_bytes(),mimetypes.guess_type(path)[0])
 def do_POST(self):
  if self.headers.get('Host')!=host or self.headers.get('Origin')!='http://'+host or self.headers.get('X-DW')!='studio':
   return self.reply(403,b'Local editor only')
  u=urllib.parse.urlsplit(self.path)
  q=dict(urllib.parse.parse_qsl(u.query))
  try:
   n=int(self.headers['Content-Length'])
   if n>1024**3:raise ValueError('Input exceeds 1 GB')
   data=self.rfile.read(n)
   if u.path in ['/face','/hand','/cut']:
    if not vision:raise ValueError('Vision unavailable')
    result=subprocess.run([vision,u.path[1:]],input=data,capture_output=True,timeout=60)
    if result.returncode:raise ValueError('Vision could not detect a subject')
    return self.reply(200,result.stdout,'image/png' if u.path=='/cut' else 'application/json')
   if u.path=='/start':
    key=secrets.token_hex(12)
    jobs[key]=tempfile.TemporaryDirectory()
    return self.reply(200,key.encode())
   key=q['id']
   folder=Path(jobs[key].name)
   if u.path=='/stop':
    stopped.add(key)
    proc=encoders.get(key)
    if proc and proc.poll() is None:proc.terminate()
   elif u.path=='/abort':
    stopped.discard(key)
    jobs.pop(key).cleanup()
   elif u.path=='/frame':
    (folder/('%08d.png'%int(q['i']))).write_bytes(data)
   elif u.path=='/audio':
    (folder/'audio').write_bytes(data)
   elif u.path=='/finish':
    fmt=q['format']
    ext={'PNG sequence':'zip','MP4':'mp4','Alpha WebM':'webm','Animated WebP':'webp'}[fmt]
    out=folder/('out.'+ext)
    if ext=='zip':
     with zipfile.ZipFile(out,'w') as z:
      for f in sorted(folder.glob('*.png')):
       if key in stopped:raise ValueError('Cancelled')
       z.write(f,f.name)
    else:
     args=['ffmpeg','-loglevel','error','-framerate',str(int(q['fps'])),'-i',str(folder/'%08d.png')]
     if fmt=='MP4' and int(q.get('mosh',0)):
      args=datamosh(folder,int(q['fps']),int(q['mosh']))
     if (folder/'audio').exists() and ext!='webp':
      args+=['-protocol_whitelist','file,pipe','-f','wav','-i',str(folder/'audio'),'-map','0:v','-map','1:a','-c:a','aac' if ext=='mp4' else 'libopus','-shortest']
     args+= {'mp4':['-c:v','libx264','-pix_fmt','yuv420p','-b:v',str(int(q['rate']))+'M'],'webm':['-c:v','libvpx-vp9','-pix_fmt','yuva420p','-auto-alt-ref','0','-b:v',str(int(q['rate']))+'M'],'webp':['-c:v','libwebp_anim','-loop','0']}[ext]
     if key in stopped:raise ValueError('Cancelled')
     proc=encoders[key]=subprocess.Popen(args+[str(out)],stderr=subprocess.PIPE)
     try:_,err=proc.communicate()
     finally:encoders.pop(key,None)
     if key in stopped:raise ValueError('Cancelled')
     if proc.returncode:raise ValueError(err.decode()[-350:])
    self.send_response(200)
    self.send_header('Content-Length',str(out.stat().st_size))
    self.send_header('Content-Type','application/octet-stream')
    self.end_headers()
    with out.open('rb') as stream:shutil.copyfileobj(stream,self.wfile)
    return
   else:raise ValueError('Unknown operation')
   self.reply(200,b'OK')
  except Exception as e:self.reply(400,str(e).encode())
import socketserver
class LocalHTTP(http.ThreadingHTTPServer):
 def server_bind(self):
  socketserver.TCPServer.server_bind(self)
  self.server_name,self.server_port=self.server_address
if __name__=='__main__':
 try:s=LocalHTTP(('127.0.0.1',18467),Server)
 except OSError:s=LocalHTTP(('127.0.0.1',0),Server)
 host='127.0.0.1:'+str(s.server_port)
 print('http://'+host,flush=True)
 if '--test' not in sys.argv:webbrowser.open('http://'+host)
 try:s.serve_forever()
 except KeyboardInterrupt:pass
 finally:s.server_close()
