import Foundation
import Vision
import CoreImage
import ImageIO
import UniformTypeIdentifiers
let mode = CommandLine.arguments[1]
let data = FileHandle.standardInput.readDataToEndOfFile()
guard let image = CIImage(data:data) else { exit(1) }
let handler = VNImageRequestHandler(ciImage:image)
if mode == "cut" {
 if #available(macOS 14, *) {
  let req = VNGenerateForegroundInstanceMaskRequest()
  try handler.perform([req])
  guard let obs = req.results?.first else {exit(2)}
  let buffer = try obs.generateMaskedImage(ofInstances:obs.allInstances,from:handler,croppedToInstancesExtent:false)
  let ctx=CIContext()
  guard let png=ctx.pngRepresentation(of:CIImage(cvPixelBuffer:buffer),format:.RGBA8,colorSpace:CGColorSpaceCreateDeviceRGB()) else {exit(3)}
  FileHandle.standardOutput.write(png)
 } else {exit(4)}
} else {
 var points = [[Double]]()
 if mode=="face" {
  let req=VNDetectFaceRectanglesRequest()
  try handler.perform([req])
  for face in req.results ?? [] {points.append([face.boundingBox.midX,1-face.boundingBox.midY])}
 } else {
  let req=VNDetectHumanHandPoseRequest()
  try handler.perform([req])
  for hand in req.results ?? [] {
   let p=try hand.recognizedPoint(.middleMCP)
   if p.confidence>0.25 {points.append([p.location.x,1-p.location.y])}
  }
 }
 FileHandle.standardOutput.write(try JSONSerialization.data(withJSONObject:points))
}
