/**
 * ============================================================
 * KONFIGURASI "RUANG PULANG UNTUK OCAA"
 * Kamu bisa mengedit teks, foto, pesan Pio, atau lagu di sini
 * tanpa perlu mengutak-atik file kode lainnya.
 * ============================================================
 */

window.SITE_CONFIG = {
  recipientName: "Ocaa",
  petName: "bubub",
  senderName: "Aa",
  catName: "Pio",

  // Nomor WhatsApp Aa (format internasional tanpa + atau spasi)
  whatsappNumber: "6285713150582",

  /**
   * Musik latar (default selalu MATI saat halaman dibuka agar aman di RS).
   * Pilih salah satu cara:
   *  - Isi `youtubeId` dengan ID video YouTube (bagian setelah v= pada link)
   *    Contoh: https://www.youtube.com/watch?v=jfKfPfyJRdk -> "jfKfPfyJRdk"
   *  - ATAU taruh file mp3 di folder `audio/music.mp3` lalu isi `audioFile: "audio/music.mp3"`
   * Kalau keduanya kosong, tombol musik akan memberi tahu bahwa lagu sedang disiapkan Aa.
   */
  music: {
    title: "Lagu lembut untuk Ocaa",
    artist: "Diputar pelan-pelan",
    youtubeId: "v0165RqKS20",
    audioFile: ""
  },

  // Pesan respons saat Ocaa memilih perasaannya hari ini
  moods: [
    {
      id: "capek",
      label: "Capek banget",
      emoji: "😮‍💨",
      reply:
        "Peluk jauh dari Aa. Badan sama pikiran kamu sudah kerja keras banget belakangan ini. Hari ini nggak perlu jadi yang paling kuat—cukup bernapas, minum air, dan sandarkan sebentar semuanya ke Aa. Terus kita lanjut jajan lagi🍟",
      waText: "Aa, Ocaa lagi capek banget hari ini..."
    },
    {
      id: "cemas",
      label: "Cemas",
      emoji: "🤍",
      reply:
        "Wajar banget kalau bubub's heart sering deg-degan dan takut. Kamu nggak harus pura-pura tenang terus. Kalau pikiran lagi ramai, coba tarik napas pelan, hembuskan, atau kentutkan dan langsung lanjut cerita ke Aa ya.",
      waText: "Aa, oca lagi kena anxiety nich, boleh temenin sebentar?"
    },
    {
      id: "kosong",
      label: "Kosong / bingung",
      emoji: "🫧",
      reply:
        "Kadang saking banyaknya hal yang harus dipikirin, mulai dari Mamah, keluarga, Pio, Aa, skripsi, sampe besok jajan apa, kepala rasanya penuh sampai malah jadi kosong. Aman aja Bub, it's totally fine dan normal. Yang ga normal klo ga ada pikiran aokwokwok",
      waText: "Aa, Ocaa lagi ngerasa kosong aja, boleh disi fulltank ga?"
    },
    {
      id: "kangen",
      label: "Kangen",
      emoji: "🌷",
      reply:
        "Omakkk, I juga kangen itu mahh, asa hayang panggih unggal poe unggal jam, detik, waktu, secon, mili second, mikrodetik, nanodetik, detik.com, detik detik prokmalasi, sampe detik detik prabowo lengser dari jabatan presiden... ehe",
      waText: "Aa, kangennnnnn..."
    },
    {
      id: "lumayan",
      label: "Lumayan tenang",
      emoji: "🌿",
      reply:
        " Al-ḥamdu lillāhi rabbil-'ālamīn, ḥamdan yuwāfī ni'amahu wa yukāfi'u mazīdah, yā rabbanā lakal-ḥamdu kamā yanbaghī lijalāli wajhikal-karīmi wa 'aẓīmi sulṭānik. AAMIIINNNN",
      waText: "Aa, TODAY I'M SO GOOD LAAAA"
    }
  ],

  // Isi surat utama dari Aa untuk Ocaa
  letter: {
    salutation: "Untuk Ocaa, bubub kesayangan Aa,",
    date: "Selalu ada untukmu",
    paragraphs: [
      "Sayang, Aa bikin halaman kecil ini bukan buat nyuruh kamu selalu tegar atau selalu tersenyum. Aa cuma mau kamu punya satu sudut yang tenang—tempat kamu bisa berhenti sebentar kalau hari terasa terlalu berat.",
      "Aa lihat sendiri gimana hebatnya kamu sekarang. Di saat teman-teman angkatan kamu mungkin cuma mikirin revisi dan dosen pembimbing, kamu juga nemenin Mamah berjuang, bolak-balik rumah sakit, sambil tetap berusaha menjaga progres skripsimu jalan. Itu gokil si, kerennn",
      "Kalau ada hari di mana kamu merasa nggak produktif, skripsi nggak tersentuh sama sekali, atau kamu cuma pengin nangis dan tidur seharian—itu bukan berarti kamu gagal. Kamu sedang melakukan hal yang paling tulus: menemani orang yang paling kamu cintai.",
      "Jadi kapan pun kamu butuh Aa, langsung bilang ya, sayang. Bakal selalu Aa usahain ada. Kalau kamu merasa butuh rumah lain untuk sekadar berteduh atau istirahat dari lelahnya dunia, feel free pulang ke Aa—tanpa syarat, tanpa harus kelihatan kuat. (tapi klo mau bawa jajan sekalian boleh bangett)"
    ],
    closing: "Aa bangga banget sama kamu, setiap hari.",
    signature: "Dari kembaran Dr Doom, Aa (dan Pio yang selalu ikut nyemangatin)."
  },

  // Kartu "Buka Saat Kamu Butuh..."
  openWhenCards: [
    {
      tag: "Fisik & pikiran lelah",
      title: "Saat badan dan kepalamu capek banget",
      preview: "Klik kalau rasanya sudah pengin rebahan saja.",
      body: [
        "Bubub, coba lemasin dulu bahunya, turunin pelan-pelan, dan lemasin rahangnya. Sering kali kita nggak sadar sudah tegang berjam-jam. chill layaknya kampus kamu (un-chill)",
        "Kalau lagi di rumah sakit atau di kamar, tutup mata sebentar 5 menit saja. Nggak ada satu pun tugas atau dunia yang bakal runtuh cuma karena kamu istirahat sebentar. Prabowo aja banyak bengong nya di G20 kemarin masih aman dunia",
        "Nanti kalau sudah agak lega, kabarin Aa yaaa, mau cuma ditemenin diam di telepon juga Aa siap. ntar aa dengerin temenin sambil main Genshin ehe"
      ],
      waText: "Aa, badan sama kepala Ocaa capek banget..."
    },
    {
      tag: "Tentang Mama",
      title: "Saat rasa takut soal Mama datang",
      preview: "Klik waktu hati lagi terasa berat dan khawatir.",
      body: [
        "Aa tahu rasa takut itu bisa datang tiba-tiba, bahkan di tengah hal kecil. Nggak apa-apa kalau kamu merasa khawatir, sedih, atau kewalahan.",
        "Kita doain sama-sama supaya Mamah selalu dikasih kekuatan, rasa sakitnya diringankan, dan setiap langkah pengobatannya dilancarkan.",
        "Kamu nggak harus nanggung semua rasa takut ini sendirian, sayang. Ceritain semua ke Aa, nggak perlu disaring. (INI GW BINGUNG BIKIN ISINYA JADI FULL AI, HAMPURA YAGESYA)"
      ],
      waText: "Aa, Ocaa lagi kepikiran dan khawatir banget soal Mamah..."
    },
    {
      tag: "Soal skripsi",
      title: "Saat skripsi terasa jauh dan buntu",
      preview: "Klik kalau lagi ngerasa ketinggalan atau stres akademik.",
      body: [
        "Satu hal yang perlu bubub ingat: setiap orang punya ritmenya masing-masing, dan kondisi yang lagi kamu jalani sekarang jauh di luar batas normal mahasiswa biasa.",
        "Buka laptop cuma 10 menit atau baca 1 paragraf jurnal saja hari ini? Itu amazing, beautifulll. Belum sempat nyentuh skripsi sama sekali hari ini? Tetap nggak apa-apa.",
        "Kalau nanti butuh teman buat nemenin ngetik, cari referensi, atau sekadar bantu mikir, I am always ready beibehh."
      ],
      waText: "Aa, malas skripsian, gas Mabar ML kuyy"
    },
    {
      tag: "Perasaan sendiri",
      title: "Saat kamu merasa harus kuat di depan semua orang",
      preview: "Klik kalau kamu butuh tempat aman buat nggak kuat dulu.",
      body: [
        "Di depan Mamah dan keluarga mungkin kamu sering berusaha kelihatan tenang biar mereka nggak makin khawatir. Aa tahu betapa capeknya menyimpan semuanya di dalam.",
        "Di depan Aa, kamu nggak perlu pakai topeng kuat. Boleh mengeluh, boleh nangis, boleh ngomong nggak teratur, boleh cuma bilang 'Aa aku capek'. Nangis aja nangis,",
        "Pokoknya rumah dalam bentuk manusia gempal dengan berat hampir cepe ini akan selalu ada untuk Ocaa tersayang. (beres nangis kita lanjut jajan lagi)"
      ],
      waText: "Aa, hayang lewehhhh, tapi bari ngadahar seblakk"
    },
    {
      tag: "Pengingat kecil",
      title: "Saat kamu lupa betapa berharganya dirimu",
      preview: "Klik buat pengingat lembut dari Aa.",
      body: [
        "Terima kasih sudah jadi anak yang begitu sabar dan sayang sama Mamah. Terima kasih sudah tetap bertahan sejauh ini.",
        "Hal-hal kecil yang kamu lakuin kaya nyiapin kebutuhan Mama, nunggu di ruang RS, tetap nyapa Aa dan ngurus our son Pio itu semua bukti betapa besarnya hatimu.",
        "Aa bersyukur banget bisa kenal, sayang, dan jalan bareng kamu, my bebeb bububbbb."
      ],
      waText: "Aa, makasih ya udah bikin halaman ini buat Ocaa 🤍"
    },
    {
      tag: "Dari Pio & Aa",
      title: "Saat butuh senyum sedikit aja",
      preview: "Klik kalau lagi butuh energi hangat yang ringan.",
      body: [
        "Bayangin Pio lagi gelundung di sebelah kaki Maminya sambil kedip pelan-pelan dan minta dielus kepalanya.",
        "Kalau kata Pio: 'Meow (terjemahan: Mami jangan lupa makan, nanti Pio nggak punya teman main kalau Mami kecapekan!).'",
        "Tarik napas, senyum tipis aja cukup. Habis ini minum air putih dulu ya, sayang."
      ],
      waText: "Aa, parab pio beakkk!"
    }
  ],

  // Checklist lembut "1% Hari Ini Sudah Cukup"
  gentleChecks: [
    { id: "water", label: "Sudah minum air putih hari ini" },
    { id: "meal", label: "Sudah makan sesuatu, walaupun sedikit" },
    { id: "breath", label: "Sudah istirahat mata atau tarik napas pelan 1 menit" },
    { id: "kind", label: "Tidak memarahi diri sendiri kalau hari ini belum produktif" },
    { id: "skripsi", label: "Opsional: buka file skripsi / baca 1 paragraf (nggak pun tetap hebat!)" }
  ],

  // Sudut spesial Pio (ganti images/pio.jpg dengan foto Pio asli!)
  pio: {
    image: "images/pio.jpeg",
    title: "Pesan kecil dari Pio",
    subtitle: "Anak bulu laki-laki kesayangan Kita",
    quotes: [
      "“Meow~ mami jangan lupa makan dan istirahat ya. Pio masih mau lebih lama bareng Mami sama Papi.”",
      "“Kalau hari ini terasa berat banget, bayangin Pio lagi tiduran diatas perut mamii.”",
      "“Mami nggak usah buru-buru. Pio aja sering tidur siang, masa Mami nggak boleh istirahat?”",
      "“Pio bangga banget punya Mami dan Papi sebaik Mami Papi Pioo. Semangat Mami/Papi!”",
      "“Purrr... peluk hangat dari Pio & Papi buat Mami (soalnya yang buat ini kan Papi)”"
    ]
  },

  // Galeri Polaroid (lebih dari 5 foto: ganti file di folder images/ sesuai nama file)
  gallery: [
    {
      image: "images/foto-1.jpg",
      caption: "Momen santai berdua yang selalu bikin kangen",
      note: "Nanti kita ngopi santai lagi ya, bubub."
    },
    {
      image: "images/foto-2.jpg",
      caption: "Apa pun yang dijalani, pegangan bareng terus",
      note: "Ocaa nggak pernah jalan sendirian."
    },
    {
      image: "images/foto-3.jpg",
      caption: "Hal-hal lembut yang mengingatkan Aa ke kamu",
      note: "Semoga hari Ocaa selalu punya warna hangat."
    },
    {
      image: "images/foto-4.jpg",
      caption: "Pelan-pelan aja, satu halaman setiap waktu",
      note: "1% hari ini juga sudah sangat berarti."
    },
    {
      image: "images/foto-5.jpg",
      caption: "Setiap hari yang berat tetap punya sore yang tenang",
      note: "Semoga hati Ocaa dan Mama selalu dilindungi."
    },
    {
      image: "images/foto-6.jpg",
      caption: "Kalau di luar lagi hujan dan melelahkan",
      note: "Feel free selalu berteduh dan pulang ke Aa."
    }
  ],

  // Tombol "Rumah untuk Pulang" -> langsung ke WhatsApp Aa
  shelterActions: [
    {
      title: "Aku butuh ditemenin sekarang",
      desc: "Mau telepon, chat, atau cuma butuh ada yang dengerin.",
      waText: "Aa, Ocaa lagi butuh ditemenin sekarang. Kalau Aa lagi senggang, boleh temenin ya?"
    },
    {
      title: "Pengin cerita tanpa dikasih saran",
      desc: "Cuma mau keluarin semua isi kepala dan hati biar lega.",
      waText: "Aa, Ocaa pengin cerita aja tanpa perlu dikasih solusi dulu, boleh?"
    },
    {
      title: "Temenin diam bareng sebentar",
      desc: "Nggak kuat banyak ngomong, cuma pengin ditemani saja.",
      waText: "Aa, Ocaa lagi capek ngomong, boleh ditemenin diam bareng aja di call?"
    },
    {
      title: "Mau istirahat & pulang ke Aa",
      desc: "Butuh rumah kecil buat berteduh sebentar dari lelahnya dunia.",
      waText: "Aa, Ocaa capek sama hari ini. Boleh pulang sebentar ke Aa?"
    }
  ]
};
