# CLAUDE.md — Semper Sage Video Studio

Bu dosya Claude Code'un proje hafızasıdır. Her oturumda önce bunu oku.

## Proje Nedir?
Semper Sage YouTube kanalı için MP3 dosyalarını 9:16 formatlı videoya 
dönüştüren bir Electron masaüstü uygulaması. Kullanıcı: Ata (tek kullanıcı, 
kişisel araç). Geliştirici değil — tüm açıklamalar sade Türkçe olmalı.

## Kullanıcı Profili
- Yazılımcı değil, Claude Code ile geliştiriyor
- Kararları Claude ile birlikte alıyor
- Hata mesajlarını Claude'a yapıştırıyor
- Türkçe iletişim

## Tech Stack
- **Electron** — masaüstü wrapper
- **Node.js** — runtime
- **Vanilla JS** — framework yok, sade JS
- **Web Audio API** — ses analizi
- **Canvas API** — görsel render + video çıktısı
- **MediaRecorder API** — video kayıt

## Proje Yapısı

SemperSage/
├── main.js          # Electron ana process
├── package.json
├── CLAUDE.md        # Bu dosya
├── roadmap.md       # Faz planı
└── src/
├── index.html   # Ana uygulama (tek sayfa)
├── fonts/       # Yerel font dosyaları (.ttf)
└── assets/      # Logo, ikonlar

## Kodlama Kuralları
- Tüm kod tek dosyada: `src/index.html` (HTML + CSS + JS birlikte)
- Türkçe yorum satırları
- Karmaşık yapılardan kaç — sade ve okunabilir
- Her değişiklikten sonra `npm start` ile test et
- Hata çıkarsa terminaldeki mesajı kaydet

## Renk Paleti (Değişmez)
- Arka plan: `#060606`
- Ana renk (altın): `#D4AF37`
- UI font: `'Segoe UI', system-ui, sans-serif`
- Video/Canvas font: `'Cormorant Garamond', Georgia, serif`

## Mevcut Durum
FAZ 0 ve FAZ 1 tamamlandı.
Sıradaki: FAZ 2 — Metin ve Görsel Katmanı

Tamamlanan özellikler için roadmap.md dosyasına bak.

## YAPMA
- Google Fonts CDN kullanma (Electron'da çalışmaz)
- Harici CSS/JS framework ekleme (React, Vue vs.)
- Dosya yapısını karmaşıklaştırma
- Kullanıcıya teknik jargon kullanma