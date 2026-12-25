# Demonic Wizard Studio 2

**Studio.command** dosyasını Finder’dan açın. İlk açılışta Swift derlemesi birkaç saniye sürebilir. Terminal açık kalsın. Sunucuyu kapatmak için Terminal’de Ctrl+C kullanın. Tarayıcı başka bir uygulamada açılırsa Terminal’deki yerel adresi Chrome’a kopyalayabilirsiniz.

**index.html** doğrudan Chrome’da da çalışır. Yüz ve el takibi, konuyu arka plandan ayırma, kare kare işlenen MP4, şeffaf WebM ve PNG dizisi için Studio.command gerekir. Mac sürümü Python 3, Swift komut satırı araçları, Apple Vision ve FFmpeg kullanır. Konu ayırma macOS 14 veya üzerini gerektirir. İşlemler bilgisayarda yapılır.

## İlk proje

1. **Load Media** ile bir video veya resim seçin. Kütüphaneden bir parçayı sahneye sürükleyin. Sağ tıkla favorilere ekleyin.
2. **Üst çubukta** doğrudan Project, Layers, Timeline, Motion, FX, 3D, Chaos, Audio veya Export seçin. Tekrar tıklamak veya Esc tuşu normal özellikler paneline döndürür. TRY MOTION DEMO ile dosya seçmeden başlayabilirsiniz. Fotoğraf veya video olmadan çalışmak için **BLANK CANVAS** düğmesine basın. Boyut ve renk **Canvas** sekmesinde ayarlanır, süre IMG LEN ile belirlenir.
3. **Layers** içinde katmanları gizleyin veya kilitleyin. Shift ile birden fazla katman seçin. Group ile birlikte taşıyın.
4. **Timeline** içinde başlangıç ve bitişi belirleyin. İlk konumda Add key’e basın. Zaman çubuğunu ilerletin, sarı kutuyu taşıyın ve tekrar Add key’e basın. Anahtarlar konum, boyut, dönüş ve saydamlığı saklar. Alttaki şeritte klibi sürükleyin, uçlarından kısaltın veya beyaz noktaları taşıyın. Alt tuşu 30 FPS ızgarasını geçici olarak kapatır. Zaman çizelgesinde 8× yakınlaşabilir ve Key easing ile geçiş eğrisini seçebilirsiniz. İlk keyframe sonrasında kutuyu taşımak o anda otomatik anahtar oluşturur. Ping-pong eklenen katmanları ileri ve geri oynatır. Seamless, kesim noktasını yarım döngü ötelenmiş hareketli görüntüyle harmanlar. Mac video çıktısında sesi de harmanlar. Önizlemede kaynak video çözme hızına bağlı gecikme olabilir.
5. **Motion** ile giriş, çıkış ve ek hareketleri seçin. Line için iki, Bezier için dört noktaya tıklayın. Free için çizim yapın. Trail kaydı oynatma sırasında fareyi takip eder. Takip için videoyu başlangıç konumuna alın ve katmanın merkezini hedefe yerleştirin. Takip mevcut anahtarları değiştirir.
6. **FX** altında Scene veya Layer seçin. Strobe ve bazı Glitch efektleri yanıp söner. **3D** içinde Enable 3D ile yüzey, ışık ve derinliği ayarlayın. Özel GIF’lerin hareketi 2D’de oynar. 3D stiker ilk kareden oluşturulur.
7. **Chaos** altında Summon ve Hell Mode kilitlenmemiş katmanları değiştirir. Korunacak katmanları önce kilitleyin. Seed aynı ayarlarla aynı yerleşimi üretir.
8. **Audio** içinde müzik yükleyin veya Analyze media ile videonun sesini çözümleyin. Otomatik BPM tahminini gerektiğinde düzeltin. Eklenen ses, Mac video çıktısında kaynak sesin yerini alır.
9. **Project → Save** veya ⌘S ile medyayı ve kullanılan varlıkları içeren proje dosyasını kaydedin. Save layout yalnızca yerleşimi kaydeder. Son taslağı Restore draft ile yükleyin. Tarayıcı, yerel adres ve doğrudan dosya modunun kayıt alanları ayrıdır. Yeni medya yüklemek otomatik taslağı yeniler. ⌘Z ve ⇧⌘Z sahne düzenlemelerini geri alır veya yineler.
10. **Export** içinden biçim, kısa kenar, FPS ve aralık seçin. PNG geçerli kareyi kaydeder. Video tarayıcıda gerçek zamanlı çalışır. Ses desteği tarayıcıya bağlıdır. Mac MP4 ve Alpha WebM kareleri geçici klasöre yazar. Uzun 4K işler için boş disk alanını kontrol edin. Cancel kare üretimini ve son FFmpeg kodlamasını durdurur. Datamosh ön işleme aşamasında o adımın bitmesi beklenebilir.

**Queue** mevcut sahneyi kuyruğa ekler. **Batch** aynı yerleşimi farklı kaynaklara uygular. Run queue ile başlatın. Tarayıcı çoklu indirme izni isteyebilir.

## Gelişmiş kontroller

- Layers → Snap to edges & centers ile kenarlara ve merkezlere hizalayın. Space X / Y en az üç nesnenin merkezlerini eşit aralıklarla dağıtır.
- FX panelinde her efektin kendi şiddeti ve ayarları vardır. Efekt sırasını oklarla değiştirin. Gerçek datamosh için Studio.command üzerinden FX → Scene → Datamosh ekleyin ve MP4 seçin. En az dört kare gerekir. GOP değerini düşürmek daha sık referans karesi değiştirir. Önizleme ve diğer biçimler görsel simülasyon kullanır.
- 3D → Ground shadow, sahnenin 3D ışığından gölge üretir. Glass yüzeyinde kırılma katsayısı değiştirilebilir. İçe aktarılan görsellerin 3D formu saydamlık sınırlarından ve parlaklıktan türetilen kabartmadır. Görünmeyen arka yüzler tahmin edilmez.
- Audio → Detected hits, üç frekans bandındaki enerji değişimlerini izler. Hit threshold düşükken daha fazla vuruş algılanır. Transient seçeneği nesne boyutunu vuruşa bağlar. BPM grid ve Detected hits komutları tek seferde en fazla 200 öğe oluşturur.
- Motion içinde Air resistance, Floor bounce ve Elasticity parçacıkların hareketini değiştirir. Samples / sec ve Smoothing takip sıklığını ve yumuşatmayı ayarlar. Özellikle hızlı hareket veya kadrajdan çıkma sırasında anahtarları gözden geçirin.

Klasör içeriğini birlikte tutun. Paket içindeki Studio.command tam Mac sürümünü başlatır. Dosyaları eski sürümün üzerine tek tek kopyalamak gerekmez.
