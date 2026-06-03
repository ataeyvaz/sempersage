const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const samples = [
  // Bass loops
  {
    url: 'https://freesound.org/data/previews/368/368684_6687700-lq.mp3',
    dest: 'daw/assets/samples/loops/bass/bass_loop_1.mp3'
  },
  // Pad loops
  {
    url: 'https://freesound.org/data/previews/416/416832_5121236-lq.mp3',
    dest: 'daw/assets/samples/loops/pad/pad_loop_1.mp3'
  },
  // Drum loops
  {
    url: 'https://freesound.org/data/previews/209/209620_3797507-lq.mp3',
    dest: 'daw/assets/samples/loops/drums/drum_loop_1.mp3'
  }
];

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const dir = path.dirname(dest);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    const file = fs.createWriteStream(dest);
    const protocol = url.startsWith('https') ? https : http;

    protocol.get(url, response => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        file.close();
        downloadFile(response.headers.location, dest)
          .then(resolve).catch(reject);
        return;
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log('✓ İndirildi:', path.basename(dest));
        resolve();
      });
    }).on('error', err => {
      fs.unlink(dest, () => {});
      console.error('✗ Hata:', url, err.message);
      resolve();
    });
  });
}

async function downloadAll() {
  console.log('Sample indirme başlıyor...');
  for (const sample of samples) {
    await downloadFile(sample.url, sample.dest);
  }
  console.log('Tamamlandı!');
}

downloadAll();
