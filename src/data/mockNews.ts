import { Category, NewsArticle, Comment } from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 1,
    name: 'Sepak Bola',
    slug: 'sepak-bola',
    description: 'Berita Liga Indonesia, Premier League, Champions League, & Timnas Garuda',
    icon: 'Trophy'
  },
  {
    id: 2,
    name: 'Basket',
    slug: 'basket',
    description: 'Kabar terbaru NBA, IBL, & Timnas Basket Indonesia',
    icon: 'Dribbble'
  },
  {
    id: 3,
    name: 'Bulu Tangkis',
    slug: 'bulu-tangkis',
    description: 'Liputan BWF World Tour, Thomas & Uber Cup, serta All England',
    icon: 'Activity'
  },
  {
    id: 4,
    name: 'MotoSport',
    slug: 'motosport',
    description: 'Update MotoGP, Formula 1, & Balap Sirkuit Mandalika',
    icon: 'Zap'
  },
  {
    id: 5,
    name: 'eSports',
    slug: 'esports',
    description: 'Turnamen Mobile Legends, PUBG Mobile, Valorant & Dota 2',
    icon: 'Gamepad2'
  },
  {
    id: 6,
    name: 'Tenis',
    slug: 'tenis',
    description: 'Grand Slam Tennis, ATP, WTA Tour & Atlet Indonesia',
    icon: 'Award'
  }
];

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: 1,
    title: 'Timnas Indonesia Raih Kemenangan Spektakuler di Kualifikasi Piala Dunia 2026',
    slug: 'timnas-indonesia-raih-kemenangan-spektakuler-kualifikasi-piala-dunia-2026',
    category_id: 1,
    category_slug: 'sepak-bola',
    category_name: 'Sepak Bola',
    author_id: 1,
    author_name: 'Budi Santoso',
    image_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200&q=80',
    snippet: 'Garuda Muda berhasil menaklukkan lawan berat lewat gol dramatis di menit akhir babak kedua, memicu selebrasi meriah di Stadion Gelora Bung Karno.',
    content: `Stadion Gelora Bung Karno bergemuruh penuh gempita malam ini setelah Tim Nasional Indonesia mencetak kemenangan berharga 2-1 dalam laga lanjutan Kualifikasi Piala Dunia 2026 zone Asia.

Gol penentu dicetak melalui tendangan spekulatif terukur dari luar kotak penalti pada menit ke-88, setelah skema serangan balik cepat yang disusun dengan cermat oleh barisan gelandang.

Sejak peluit babak pertama dibunyikan, pertandingan berlangsung intens dengan intensitas tinggi. Lawan sempat unggul lebih dulu lewat sundulan bola mati pada menit ke-24. Namun mentalitas anak-anak Garuda tidak kendur. Babak kedua menjadi titik balik luar biasa di mana Indonesia mendominasi penguasaan bola hingga 62%.

"Pemain menunjukkan mentalitas baja hingga peluit akhir. Kami mempersembahkan kemenangan ini untuk seluruh rakyat Indonesia yang tiada henti mendoakan kami," ujar pelatih kepala saat konferensi pers usai laga.

Kemenangan ini mengamankan 3 poin penting yang sekaligus mendongkrak posisi Indonesia ke peringkat dua klasemen sementara. Laga berikutnya Indonesia akan melakoni partai tandang pekan depan.`,
    is_headline: true,
    is_breaking: true,
    views_count: 14200,
    tags: ['Timnas', 'PialaDunia', 'GBK', 'Garuda', 'Sepakbola'],
    created_at: '2026-07-29T18:30:00Z'
  },
  {
    id: 2,
    title: 'Indonesia Open 2026: Ganda Putra Melaju Mulus ke Perempat Final Istora',
    slug: 'indonesia-open-2026-ganda-putra-melaju-mulus-ke-perempat-final',
    category_id: 3,
    category_slug: 'bulu-tangkis',
    category_name: 'Bulu Tangkis',
    author_id: 3,
    author_name: 'Rian Pratama',
    image_url: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1200&q=80',
    snippet: 'Pasangan ganda putra andalan Indonesia tampil dominan dengan mengalahkan wakil Jepang dua set langsung di hadapan publik Istora Senayan.',
    content: `Pasangan ganda putra Indonesia menunjukkan performa impresif pada babak 16 besar turnamen bulu tangkis BWF World Tour Super 1000 Indonesia Open 2026.

Tampil di hadapan riuh gemuruh pendukung Istora Senayan Jakarta, mereka menyudahi perlawanan alot unggulan keenam asal Jepang dengan skor 21-18, 21-19 dalam tempo 48 menit.

Variasi smes menukik dan pertahanan rapat saat situasi *drive* menjadi kunci sukses meredam gempuran lawan. Di babak perempat final esok hari, wakil Indonesia dijadwalkan menantang ganda putra kuat asal Tiongkok.

"Atmosfer Istora selalu memberi kami energi ekstra. Kami ingin melangkah sejauh mungkin dan membidik gelar juara di rumah sendiri," tegas ganda putra Indonesia dalam wawancara paska laga.`,
    is_headline: false,
    is_breaking: false,
    views_count: 8930,
    tags: ['BuluTangkis', 'IndonesiaOpen', 'Istora', 'BWF', 'Badminton'],
    created_at: '2026-07-29T15:45:00Z'
  },
  {
    id: 3,
    title: 'Final NBA 2026: Laga Sengit Memaksa Game 7 Penentuan Gelar Juara',
    slug: 'final-nba-2026-pertarungan-sengit-hingga-game-7-penentuan',
    category_id: 2,
    category_slug: 'basket',
    category_name: 'Basket',
    author_id: 2,
    author_name: 'Siti Nurhaliza',
    image_url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1200&q=80',
    snippet: 'Musim NBA 2026 mencapai puncaknya setelah kedua tim berbagi angka 3-3, memaksa laga penentuan perebutan trofi Larry O’Brien.',
    content: `Musim kompetisi NBA 2026 menyajikan salah satu partai final paling dramatis dalam dekade ini. Pertarungan Game 6 berakhir dengan kemenangan krusial tim tuan rumah 108-105.

Aksi melempar tiga poin beruntun di kuarter keempat membalikkan keadaan saat tim tertinggal 5 angka. Bintang utama laga mencatatkan *triple-double* mengagumkan dengan 35 poin, 12 rebound, dan 10 assist.

Dengan kedudukan imbang 3-3, piala bergengsi Larry O'Brien akan ditentukan dalam Game 7 hidup-mati yang akan berlangsung hari Minggu besok di kandang lawan.`,
    is_headline: false,
    is_breaking: true,
    views_count: 11450,
    tags: ['NBA', 'Basketball', 'Finals', 'TripleDouble', 'Basket'],
    created_at: '2026-07-29T12:10:00Z'
  },
  {
    id: 4,
    title: 'MotoGP Mandalika 2026: Sirkuit NTB Siap Gelar Balapan Kelas Dunia',
    slug: 'motogp-mandalika-2026-persiapan-sirkuit-capai-100-persen',
    category_id: 4,
    category_slug: 'motosport',
    category_name: 'MotoSport',
    author_id: 4,
    author_name: 'Dika Wijaya',
    image_url: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=80',
    snippet: 'Sirkuit Internasional Mandalika Lombok siap menggelar seri MotoGP Indonesia 2026 dengan aspal baru dan kapasitas penonton bertambah.',
    content: `Sirkuit Pertamina Mandalika Lombok Tengah telah merampungkan seluruh tahap persiapan jelang gelaran MotoGP Indonesia 2026 akhir pekan ini.

Panitia mengonfirmasi bahwa pengaspalan ulang (*resurfacing*) di beberapa sektor tikungan kunci berhasil diselesaikan dengan standar kelayakan FIM Grade A.

Selain itu, fasilitas penginapan, transportasi feeder, dan konektivitas sinyal 5G di area sirkuit telah ditingkatkan demi kenyamanan ratusan ribu pengunjung domestik maupun mancanegara.`,
    is_headline: false,
    is_breaking: false,
    views_count: 7620,
    tags: ['MotoGP', 'Mandalika', 'Lombok', 'Racing', 'Balapan'],
    created_at: '2026-07-29T09:15:00Z'
  },
  {
    id: 5,
    title: 'RRQ & ONIC Lolos ke Upper Bracket M6 World Championship Mobile Legends',
    slug: 'tim-esports-indonesia-rebut-gelar-juara-dunia-m6',
    category_id: 5,
    category_slug: 'esports',
    category_name: 'eSports',
    author_id: 1,
    author_name: 'Budi Santoso',
    image_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&q=80',
    snippet: 'Dua wakil Indonesia tampil tak terkalahkan di fase grup M6 World Championship, mengamankan slot upper bracket babak playoff.',
    content: `Wakil Indonesia di M6 World Championship Mobile Legends tampil cemerlang di fase penyisihan grup yang berlangsung di Kuala Lumpur.

Kedua tim asal Indonesia berhasil menyapu bersih kemenangan dengan skor telak 2-0 melawan perwakilan dari Eropa dan Filipina.

Strategi draft agresif dengan menggunakan hero-hero assassin jungler terbukti efektif menembus pertahanan lawan. Babak playoff upper bracket akan dimulai lusa.`,
    is_headline: false,
    is_breaking: false,
    views_count: 15800,
    tags: ['eSports', 'MobileLegends', 'M6', 'MLBB', 'Gaming'],
    created_at: '2026-07-28T20:00:00Z'
  },
  {
    id: 6,
    title: 'Kejuaraan Tenis Wimbledon 2026: Kejutan Besar Petenis Muda Indonesia',
    slug: 'kejuaraan-tenis-wimbledon-2026-kejutan-petenis-muda-indonesia',
    category_id: 6,
    category_slug: 'tenis',
    category_name: 'Tenis',
    author_id: 2,
    author_name: 'Siti Nurhaliza',
    image_url: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=1200&q=80',
    snippet: 'Petenis tunggal putri Indonesia mencetak sejarah dengan menumbangkan unggulan ke-12 di babak utama babak ketiga Wimbledon.',
    content: `Sejarah baru tercipta di rumput hijau All England Lawn Tennis Club Wimbledon 2026. Petenis putri Indonesia berusia 20 tahun tampil memukau dengan servis tajam dan backhand akurat.

Ia berhasil menaklukkan pemain berpengalaman dunia lewat pertarungan tiga set 6-4, 3-6, 7-5. Hasil ini membawanya menembus babak 16 besar Grand Slam untuk pertama kalinya.`,
    is_headline: false,
    is_breaking: false,
    views_count: 6420,
    tags: ['Tenis', 'Wimbledon', 'GrandSlam', 'Tennis', 'AtletIndonesia'],
    created_at: '2026-07-28T14:20:00Z'
  }
];

export const INITIAL_COMMENTS: Comment[] = [
  {
    id: 1,
    article_id: 1,
    user_name: 'Andri Football Fan',
    comment_text: 'Luar biasa Garuda! Gol menit akhir bikin merinding seluruh isi stadion GBK!',
    status: 'approved',
    created_at: '2026-07-29T19:00:00Z'
  },
  {
    id: 2,
    article_id: 1,
    user_name: 'Suryadi',
    comment_text: 'Permainan Timnas sangat tenang dan taktis malam ini. Bangga sekali sama perjuangan lini tengah!',
    status: 'approved',
    created_at: '2026-07-29T19:25:00Z'
  },
  {
    id: 3,
    article_id: 2,
    user_name: 'Rina Badminton',
    comment_text: 'Semoga bisa sampai ke babak final dan jadi juara di Istora tahun ini! Dukung terus Indonesia!',
    status: 'approved',
    created_at: '2026-07-29T16:15:00Z'
  }
];
