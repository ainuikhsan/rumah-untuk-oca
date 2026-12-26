# Rumah Kecil untuk Ocaa

Website sederhana, ringan, dan ramah HP yang dibuat untuk menyemangati Ocaa—dilengkapi sudut spesial **Pio**, surat interaktif, panduan napas pelan, galeri polaroid, dan tombol langsung ke WhatsApp Aa.

## Struktur Folder
```text
rumah-untuk-ocaa/
├── index.html       # Struktur halaman utama
├── styles.css       # Desain warna cream, tosca lembut, dan pink
├── data.js          # Tempat mengedit semua teks, foto, WA, dan lagu
├── script.js        # Logika interaksi website
├── images/
│   ├── hero.jpg     # Foto utama di bagian atas
│   ├── pio.jpg      # Foto Pio (ganti dengan foto Pio asli!)
│   ├── foto-1.jpg   # Galeri 1
│   ├── foto-2.jpg   # Galeri 2
│   ├── foto-3.jpg   # Galeri 3
│   ├── foto-4.jpg   # Galeri 4
│   ├── foto-5.jpg   # Galeri 5
│   └── foto-6.jpg   # Galeri 6 (boleh tambah foto-7.jpg dst.)
└── audio/           # Opsional: taruh file music.mp3 di sini
```

## Cara Mengganti Foto Asli (Ocaa, Aa & Pio)
1. Masukkan foto aslimu ke folder `images/` dengan nama yang sama (`hero.jpg`, `pio.jpg`, `foto-1.jpg` sampai `foto-6.jpg`).
2. Kalau mau **menambah lebih dari 6 foto**, cukup simpan file baru di `images/` (misal `foto-7.jpg`) lalu tambahkan blok baru di bagian `gallery` pada file `data.js`.

## Cara Mengedit Surat & Pesan
Buka file `data.js` — di sana semua teks (pesan check-in mood, surat utama, kartu "Buka Saat", pesan Pio, caption foto, dan nomor WhatsApp `6285713150582`) bisa diedit langsung dengan mudah.

## Cara Menambahkan Musik Latar (dari YouTube atau MP3)
Default musik selalu **MATI** saat website dibuka agar aman jika Ocaa membukanya di ruang tunggu rumah sakit.

- **Pakai link YouTube:** ambil ID video setelah `v=` (contoh: `https://www.youtube.com/watch?v=jfKfPfyJRdk` → ID-nya `jfKfPfyJRdk`), lalu isi `youtubeId: "jfKfPfyJRdk"` di `data.js`.
- **Pakai file MP3:** taruh file di `audio/music.mp3`, lalu isi `audioFile: "audio/music.mp3"` di `data.js`.

## Cara Deploy ke Vercel
Website ini statis (tanpa perlu `npm install` atau build rumit):
1. Push folder `rumah-untuk-ocaa` ke repository GitHub baru.
2. Buka [vercel.com](https://vercel.com), pilih **Add New → Project**, lalu import repository tersebut.
3. Biarkan **Framework Preset** di `Other`, **Build Command** kosong, dan **Output Directory** kosong (`.`).
4. Klik **Deploy** — selesai dalam hitungan detik!
