# Roadmap — Semper Sage Video Studio

Son güncelleme: Haziran 2026

## Durum Göstergesi
- ✅ Tamamlandı
- 🔄 Devam ediyor
- ⏳ Bekliyor
- ❌ İptal

---

## FAZ 0 — Temel Kurulum
- ✅ Node.js kuruldu
- ✅ Electron kuruldu
- ✅ npm projesi oluşturuldu
- ✅ main.js oluşturuldu
- ✅ Uygulama ilk kez açıldı
- ✅ GitHub repo bağlantısı (sempersage)
- ✅ .gitignore (node_modules, fonts, webm)

---

## FAZ 1 — UI + Temel Özellikler ✅
- ✅ Sekmeli arayüz (SES / METİN / STİL / KAYIT / SES KAYIT)
- ✅ Cormorant Garamond yerel font entegrasyonu
- ✅ Krem/bej uygulama teması (#F5F2ED)
- ✅ Arka plan görseli (JPG/PNG + karartma slider)
- ✅ Yıldız gökyüzü (arka plan görseli yokken)
- ✅ Video format seçimi (9:16 / 16:9 / 1:1)
- ✅ Video çözünürlük: 1080p (1080x1920 / 1920x1080 / 1080x1080)
- ✅ Visualizer toggle (açık/kapalı)
- ✅ Visualizer modları (Dairesel / Bar / Dalga)
- ✅ Renk paleti (5 renk seçeneği)
- ✅ Bant opaklığı slider
- ✅ Oynatma hızı (0.5x / 0.75x / 1x / 1.25x / 1.5x / 2x)

### Metin Kontrolleri
- ✅ Şarkı Adı + font boyutu
- ✅ Albüm Adı + font boyutu
- ✅ Alt Başlık + font boyutu
- ✅ Kanal Adı (alt bant) + font boyutu
- ✅ Alt Slogan + font boyutu
- ✅ Tüm metin ayarları localStorage'a kaydediliyor

### Logo Sistemi
- ✅ Logo yükleme (JPG/PNG)
- ✅ Dairesel kırpma editörü (sürükle + zoom)
- ✅ Konum seçimi (4 köşe)
- ✅ Boyut ve opaklık slider
- ✅ Logo bant içinde hizalı konumlandırma

### Trim Editörü
- ✅ Sürüklenebilir handle'lar (sol/sağ)
- ✅ Playhead animasyonu
- ✅ Timeline tıklama (seek)
- ✅ Trim önizleme (Dinle/Dur)
- ✅ Tümünü Seç butonu

### Kayıt Sistemi
- ✅ MediaRecorder ile WebM video kaydı
- ✅ MP3 dosya ismi ile otomatik çıktı adlandırma
- ✅ Kayıt bitince otomatik indirme

### SES KAYIT Sekmesi
- ✅ Electron desktopCapturer ile sistem sesi yakalama
- ✅ WebM → MP3 FFmpeg dönüşümü
- ✅ Belgelerim\SemperSageMP3 klasörüne kayıt
- ✅ Kullanıcı tanımlı kayıt klasörü
- ✅ Otomatik MP3 yükleme (kayıt bitince)
- ✅ Sistem tepsisi entegrasyonu
- ✅ Sessizlik algılama (3sn → otomatik durdur)
- ✅ Süre sınırı (dk:sn programlama)
- ✅ Ctrl+Alt+R global kısayol

---

## FAZ 2 — Metin ve Görsel Katmanı
**Hedef:** Video üzerine sürükle-bırak metin ve görseller

- ⏳ Birden fazla serbest metin katmanı
- ⏳ Mouse ile serbestçe konumlandırma (interact.js)
- ⏳ Font seçimi (yüklü fontlardan)
- ⏳ Renk seçici
- ⏳ Hizalama (sol/orta/sağ)
- ⏳ Yeni font yükleme (.ttf/.otf)
- ⏳ Görsel overlay (PNG/JPG, boyut + konum + opacity)

---

## FAZ 3 — Efektler
**Hedef:** CapCut benzeri metin animasyonları

- ⏳ Fade In / Fade Out
- ⏳ Typewriter efekti
- ⏳ Renk geçişi animasyonu
- ⏳ Glow / Shadow efektleri
- ⏳ Efekt zamanlama kontrolü

---

## FAZ 4 — MP4 Export
**Hedef:** YouTube'a direkt yüklenebilir MP4

- ✅ ffmpeg.exe proje içine eklendi (bin/ klasörü)
- ⏳ WebM → MP4 dönüşüm butonu
- ⏳ YouTube optimize preset (H.264, AAC)
- ⏳ Export ilerleme çubuğu
- ⏳ Bitrate seçimi

---

## FAZ 5 — Semper Sage DAW

**Hedef:** Çok katmanlı ses editörü + synth/piano/bass
**Mimari:** Ayrı Electron penceresi, Tone.js ses motoru
**Dosya yapısı:** daw/ klasörü altında modüler yapı

### Sprint 1 — Temel Pencere + Timeline (Öncelik)
- ⏳ Tone.js kurulumu (npm install tone)
- ⏳ daw/ klasör yapısı oluşturuldu
- ⏳ DAW BrowserWindow (daw-main.js)
- ⏳ daw.html temel layout (altın + siyah tema)
- ⏳ daw-preload.js IPC köprüsü
- ⏳ Ana uygulamaya "DAW Aç" butonu
- ⏳ Transport bar (Play/Stop/BPM)
- ⏳ Tone.Transport entegrasyonu
- ⏳ EventBus ve ProjectState sınıfları

### Sprint 2 — MP3 Klip ve Waveform
- ⏳ Track ekleme/silme UI
- ⏳ MP3 dosya yükleme (drag-drop + seçici)
- ⏳ decodeAudioData ile waveform çizimi
- ⏳ Klipleri timeline üzerinde sürükle/bırak
- ⏳ Snap-to-grid (BPM bazlı)
- ⏳ Playhead animasyonu

### Sprint 3 — Trim + Fade
- ⏳ Klip kenarlarından trim handle
- ⏳ Trim offset hesaplama
- ⏳ Fade in/out eğri çizimi
- ⏳ Gain envelope ses motoruna bağlama

### Sprint 4 — Enstrümanlar
- ⏳ Synth Pad (Tone.PolySynth)
- ⏳ Piano (Tone.Sampler — Salamander)
- ⏳ Bass (Tone.Synth)
- ⏳ Her enstrüman için preset sistemi
- ⏳ Loop manager

### Sprint 5 — Piano Roll
- ⏳ Canvas tabanlı grid (pitch × zaman)
- ⏳ Mouse ile nota ekle/sil/boyutlandır
- ⏳ Nota quantize (1/4, 1/8, 1/16)
- ⏳ Velocity düzenleme
- ⏳ Tone.Part ile çalma

### Sprint 6 — Mixer + Export
- ⏳ Channel strip (volume/pan/mute/solo)
- ⏳ Master strip
- ⏳ Reverb, Delay, EQ efektleri
- ⏳ OfflineAudioContext ile bounce
- ⏳ FFmpeg WAV → MP3
- ⏳ MP3 ana uygulamaya otomatik yükleme

### Veri Formatı
Proje dosyası: .sage-daw (JSON)
BPM: 120 varsayılan
Time signature: 4/4

### Bağımlılıklar
- ⏳ Tone.js (npm install tone)
- OfflineAudioContext (built-in)
- FFmpeg (mevcut bin/ffmpeg.exe)
- Salamander Piano samples (Sprint 4'te indirilecek)

### IPC Kanalları
- daw:open → DAW penceresini aç
- daw:load-audio → MP3 gönder
- daw:export-done → MP3 hazır
- daw:request-ffmpeg → FFmpeg çalıştır

---

## FAZ 6 — EXE Paketleme
**Hedef:** Windows kurulum dosyası

- ⏳ electron-builder kurulumu
- ⏳ Windows NSIS installer
- ⏳ Uygulama ikonu (src/assets/icon.ico)
- ⏳ Masaüstü + başlat menüsü kısayolu
- ⏳ DAW modülü pakete dahil
- ⏳ Otomatik güncelleme (opsiyonel)

---

## Notlar
- YouTube WebM formatını kabul ediyor — FAZ 4 ertelenebilir
- Faz sırası: 2 → 3 → 4 → 5 → 6
- Her fazın sonunda git commit yap
- CLAUDE.md her oturumda okunacak
