# Roadmap — Semper Sage Video Studio

Son güncelleme: Mayıs 2026

## Durum Göstergesi
- ✅ Tamamlandı
- 🔄 Devam ediyor
- ⏳ Bekliyor
- ❌ İptal

---

## FAZ 0 — Temel Kurulum
- ✅ Node.js kuruldu
- ✅ Electron kuruldu
- ✅ npm projesi oluşturuldu (`npm init`)
- ✅ `main.js` oluşturuldu
- ✅ Mevcut HTML `src/index.html`'e taşındı
- ✅ Uygulama ilk kez açıldı
- 🔄 GitHub repo bağlantısı (sempersage)
- ⏳ İlk commit

---

## FAZ 1 — UI Düzeltme + Temel Özellikler
**Hedef:** Kullanılabilir, okunaklı, profesyonel arayüz

- 🔄 Font sorunu çözülüyor
  - [ ] `src/fonts/` klasörüne Cormorant Garamond .ttf dosyaları eklendi
  - [ ] @font-face ile yerel font tanımları yapıldı
- ⏳ UI yeniden tasarımı
  - [ ] Tüm metin boyutları büyütüldü
  - [ ] Butonlar büyük ve tıklanabilir
  - [ ] Kartlar arası boşluk düzenlendi
- ⏳ Arka plan görseli desteği
  - [ ] JPG/PNG yükleme butonu
  - [ ] Canvas'a karartılmış arka plan olarak uygulama
  - [ ] Yıldız gökyüzü ile geçiş (toggle)
- ⏳ Ses dalgası hassasiyet slider'ı
  - [ ] UI'a slider eklendi
  - [ ] analyser.fftSize veya gain değerine bağlandı
- ⏳ Video çözünürlük seçimi
  - [ ] 540×960 (540p) seçeneği
  - [ ] 1080×1920 (1080p) seçeneği
  - [ ] Canvas boyutu dinamik olarak değişiyor
- ⏳ Intro / Outro ekranı
  - [ ] Video başında 3 saniye: siyah + logo
  - [ ] Video sonunda 3 saniye: siyah + logo
  - [ ] Logo dosyası: `src/assets/logo.png`

---

## FAZ 2 — Metin ve Görsel Katmanı
**Hedef:** Video üzerine özelleştirilebilir metin ve görseller

- ⏳ Sürükle-bırak metin sistemi
  - [ ] interact.js entegrasyonu
  - [ ] Birden fazla metin katmanı eklenebilir
  - [ ] Mouse ile serbestçe konumlandırma
- ⏳ Metin özellikleri paneli
  - [ ] Font seçimi (yüklü fontlardan)
  - [ ] Font boyutu
  - [ ] Renk seçici
  - [ ] Hizalama (sol/orta/sağ)
- ⏳ Yeni font yükleme
  - [ ] .ttf / .otf dosyası seçme (Electron dialog)
  - [ ] Anlık önizleme
- ⏳ Görsel overlay
  - [ ] PNG/JPG yükleme
  - [ ] Boyutlandırma ve konumlandırma
  - [ ] Opacity kontrolü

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

- ⏳ FFmpeg sistem entegrasyonu
  - [ ] ffmpeg.exe proje içine eklendi
  - [ ] Node child_process ile çağrı
  - [ ] WebM → MP4 dönüşüm
- ⏳ Export ayarları
  - [ ] Bitrate seçimi
  - [ ] YouTube optimize preset
- ⏳ İlerleme çubuğu (dönüşüm sırasında)

---

## Notlar
- YouTube WebM formatını kabul ediyor — FAZ 4 ertelenebilir
- Faz 1 bitmeden Faz 2'ye geçme
- Her fazın sonunda `git commit` yap