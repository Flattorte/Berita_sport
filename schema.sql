-- Database Schema for BERITA SPORTS (MySQL - 8 Tabel Relasional)
-- Database: berita_sports_db

CREATE DATABASE IF NOT EXISTS `berita_sports_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `berita_sports_db`;

-- Drop tables if exists for clean database setup
DROP TABLE IF EXISTS `comments`;
DROP TABLE IF EXISTS `subscribers`;
DROP TABLE IF EXISTS `news_articles`;
DROP TABLE IF EXISTS `matches`;
DROP TABLE IF EXISTS `teams`;
DROP TABLE IF EXISTS `categories`;
DROP TABLE IF EXISTS `authors`;
DROP TABLE IF EXISTS `admin_users`;

-- ==========================================
-- Tabel 1: authors (Penulis / Redaksi Olahraga)
-- ==========================================
CREATE TABLE `authors` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) UNIQUE NOT NULL,
  `avatar_url` VARCHAR(255) DEFAULT 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  `role` VARCHAR(50) DEFAULT 'Editor Olahraga',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ==========================================
-- Tabel 2: categories (Kategori Cabang Olahraga)
-- ==========================================
CREATE TABLE `categories` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(50) NOT NULL,
  `slug` VARCHAR(50) UNIQUE NOT NULL,
  `description` VARCHAR(255),
  `icon` VARCHAR(50) DEFAULT 'Trophy',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ==========================================
-- Tabel 3: teams (Klub / Tim Olahraga)
-- ==========================================
CREATE TABLE `teams` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `short_name` VARCHAR(20) NOT NULL,
  `category_id` INT NOT NULL,
  `logo_url` VARCHAR(255),
  `stadium` VARCHAR(100),
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ==========================================
-- Tabel 4: matches (Jadwal & Hasil Pertandingan)
-- ==========================================
CREATE TABLE `matches` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `category_id` INT NOT NULL,
  `home_team_id` INT NOT NULL,
  `away_team_id` INT NOT NULL,
  `home_score` INT DEFAULT 0,
  `away_score` INT DEFAULT 0,
  `match_date` DATETIME NOT NULL,
  `status` ENUM('scheduled', 'live', 'finished') DEFAULT 'scheduled',
  `tournament_name` VARCHAR(100) DEFAULT 'Liga Utama',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`home_team_id`) REFERENCES `teams`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`away_team_id`) REFERENCES `teams`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ==========================================
-- Tabel 5: news_articles (Berita Olahraga)
-- ==========================================
CREATE TABLE `news_articles` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) UNIQUE NOT NULL,
  `category_id` INT NOT NULL,
  `category_slug` VARCHAR(50) NOT NULL,
  `category_name` VARCHAR(50) NOT NULL,
  `author_id` INT NOT NULL DEFAULT 1,
  `author_name` VARCHAR(100) NOT NULL DEFAULT 'Budi Santoso',
  `image_url` TEXT NOT NULL,
  `snippet` TEXT NOT NULL,
  `content` LONGTEXT NOT NULL,
  `is_headline` TINYINT(1) DEFAULT 0,
  `is_breaking` TINYINT(1) DEFAULT 0,
  `views_count` INT DEFAULT 0,
  `tags` VARCHAR(255) DEFAULT 'Sepakbola,Timnas,Liga1',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ==========================================
-- Tabel 6: comments (Komentar Pembaca Berita)
-- ==========================================
CREATE TABLE `comments` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `article_id` INT NOT NULL,
  `user_name` VARCHAR(100) NOT NULL,
  `comment_text` TEXT NOT NULL,
  `status` ENUM('approved', 'pending', 'spam') DEFAULT 'approved',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`article_id`) REFERENCES `news_articles`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ==========================================
-- Tabel 7: subscribers (Pelanggan Buletin / Newsletter)
-- ==========================================
CREATE TABLE `subscribers` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `email` VARCHAR(100) UNIQUE NOT NULL,
  `full_name` VARCHAR(100),
  `favorite_category_id` INT,
  `subscribed_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`favorite_category_id`) REFERENCES `categories`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ==========================================
-- Tabel 8: admin_users (Pengguna Administrator & Redaksi)
-- ==========================================
CREATE TABLE `admin_users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(50) UNIQUE NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `role` VARCHAR(20) DEFAULT 'SUPER_ADMIN',
  `last_login` DATETIME DEFAULT NULL,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- ===================================================
-- DATA SEED INITIALIZATION UNTUK KE-8 TABEL
-- ===================================================

-- 1. INSERT AUTHORS
INSERT INTO `authors` (`id`, `name`, `email`, `role`) VALUES
(1, 'Budi Santoso', 'budi.sports@berita.com', 'Senior Football Writer'),
(2, 'Siti Nurhaliza', 'siti.basket@berita.com', 'NBA & IBL Specialist'),
(3, 'Rian Pratama', 'rian.badminton@berita.com', 'BWF Correspondent'),
(4, 'Dika Wijaya', 'dika.motosport@berita.com', 'MotoGP Analyst');

-- 2. INSERT CATEGORIES
INSERT INTO `categories` (`id`, `name`, `slug`, `description`, `icon`) VALUES
(1, 'Sepak Bola', 'sepak-bola', 'Berita Liga Indonesia, Premier League, Champions League, & Timnas', 'Futbol'),
(2, 'Basket', 'basket', 'Kabar terbaru NBA, IBL, & Timnas Basket Indonesia', 'Dribbble'),
(3, 'Bulu Tangkis', 'bulu-tangkis', 'Liputan BWF World Tour, Thomas & Uber Cup, serta All England', 'Activity'),
(4, 'MotoSport', 'motosport', 'Update MotoGP, Formula 1, & Balap Nasional', 'Zap'),
(5, 'eSports', 'esports', 'Turnamen Mobile Legends, PUBG Mobile, Valorant & Dota 2', 'Gamepad2'),
(6, 'Tenis', 'tenis', 'Grand Slam Tennis, ATP, WTA Tour & Atlet Nasional', 'Award');

-- 3. INSERT TEAMS
INSERT INTO `teams` (`id`, `name`, `short_name`, `category_id`, `logo_url`, `stadium`) VALUES
(1, 'Timnas Indonesia', 'INA', 1, 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=100', 'Stadion Gelora Bung Karno'),
(2, 'Persija Jakarta', 'PSJ', 1, 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=100', 'Stadion Utama Gelora Bung Karno'),
(3, 'Persib Bandung', 'PSB', 1, 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=100', 'Stadion Gelora Bandung Lautan Api'),
(4, 'Satria Muda Pertamina', 'SMP', 2, 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=100', 'BritAma Arena Jakarta');

-- 4. INSERT MATCHES
INSERT INTO `matches` (`id`, `category_id`, `home_team_id`, `away_team_id`, `home_score`, `away_score`, `match_date`, `status`, `tournament_name`) VALUES
(1, 1, 2, 3, 2, 1, '2026-07-30 15:30:00', 'finished', 'BRI Liga 1 Indonesia'),
(2, 1, 1, 2, 0, 0, '2026-08-05 19:30:00', 'scheduled', 'Kualifikasi Piala Dunia 2026'),
(3, 2, 4, 4, 88, 82, '2026-07-28 18:00:00', 'finished', 'IBL Finals 2026');

-- 5. INSERT NEWS ARTICLES
INSERT INTO `news_articles` (`id`, `title`, `slug`, `category_id`, `category_slug`, `category_name`, `author_id`, `author_name`, `image_url`, `snippet`, `content`, `is_headline`, `is_breaking`, `views_count`, `tags`, `created_at`) VALUES
(1, 'Timnas Indonesia Raih Kemenangan Spektakuler di Kualifikasi Piala Dunia 2026', 'timnas-indonesia-raih-kemenangan-spektakuler-kualifikasi-piala-dunia-2026', 1, 'sepak-bola', 'Sepak Bola', 1, 'Budi Santoso', 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200&q=80', 'Garuda Muda berhasil menaklukkan lawan berat lewat gol dramatis di menit akhir babak kedua, memicu selebrasi meriah di Stadion Gelora Bung Karno.', 'Stadion Gelora Bung Karno bergemuruh penuh gempita malam ini setelah Tim Nasional Indonesia mencetak kemenangan berharga 2-1 dalam laga lanjutan Kualifikasi Piala Dunia 2026.\n\nGol penentu dicetak melalui tendangan spektakuler dari luar kotak penalti pada menit ke-88, setelah skema serangan balik cepat yang disusun dengan cermat oleh pelatih.\n\nKemenangan ini tidak hanya mengamankan 3 poin krusial, tetapi juga mendongkrak posisi Indonesia di klasemen sementara grup. Pelatih kepala mengapresiasi kerja keras seluruh pemain dan dukungan tak henti dari puluhan ribu suporter Indonesia.\n\n"Pemain menunjukkan mentalitas baja hingga peluit akhir. Kami mempersembahkan kemenangan ini untuk seluruh rakyat Indonesia," ujar pelatih saat konferensi pers usai pertandingan.', 1, 1, 14200, 'Timnas,PialaDunia,GBK,Garuda', '2026-07-29 18:30:00'),

(2, 'Indonesia Open 2026: Ganda Putra Melaju Mulus ke Babak Perempat Final', 'indonesia-open-2026-ganda-putra-melaju-mulus-ke-babak-perempat-final', 3, 'bulu-tangkis', 'Bulu Tangkis', 3, 'Rian Pratama', 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1200&q=80', 'Pasangan ganda putra andalan Indonesia tampil dominan dengan mengalahkan wakil Jepang dalam dua set langsung di Istora Senayan.', 'Pasangan ganda putra Indonesia menunjukkan performa terbaiknya di ajang BWF World Tour Super 1000 Indonesia Open 2026.\n\nBermain di hadapan pendukung setia di Istora Senayan Jakarta, mereka menyudahi perlawanan alot wakil Jepang dengan skor ketat 21-18, 21-19.\n\nStrategi menyerang agresif dan pertahanan kokoh sejak awal set menjadi kunci utama kemenangan. Pasangan ini kini bersiap mengantisipasi tantangan berikutnya di perempat final.', 0, 0, 8930, 'BuluTangkis,IndonesiaOpen,Istora,BWF', '2026-07-29 15:45:00'),

(3, 'Final NBA 2026: Pertarungan Sengit Sengit Hingga Game 7 Penentuan', 'final-nba-2026-pertarungan-sengit-hingga-game-7-penentuan', 2, 'basket', 'Basket', 2, 'Siti Nurhaliza', 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1200&q=80', 'Musim NBA 2026 mencapai puncaknya setelah kedua tim berbagi angka 3-3, memaksa laga penentuan perebutan trofi Larry O’Brien.', 'Drama laga puncak NBA Finals 2026 terus berlanjut. Setelah kalah di Game 5, tim tuan rumah mampu bangkit secara luar biasa di Game 6 dengan selisih poin tipis 108-105.\n\nBintang lapangan mencatatkan *triple-double* dengan 35 poin, 12 rebound, dan 10 assist. Ketegangan kini berpindah ke Game 7 yang akan disiarkan secara langsung pekan depan.', 0, 0, 11450, 'NBA,Basketball,Finals,LarryOBrien', '2026-07-29 12:10:00'),

(4, 'MotoGP Mandalika 2026: Persiapan Sirkuit capai 100% Jelang Balapan Utama', 'motogp-mandalika-2026-persiapan-sirkuit-capai-100-persen', 4, 'motosport', 'MotoSport', 4, 'Dika Wijaya', 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=80', 'Sirkuit Internasional Mandalika NTB siap menggelar seri MotoGP Indonesia 2026 dengan aspal baru dan tribun penonton berkapasitas ekstra.', 'Sirkuit Pertamina Mandalika di Lombok Tengah siap menyambut raungan mesin para pembalap kelas dunia MotoGP 2026.\n\nPanitia penyelenggara menyatakan seluruh fasilitas paddock, sistem medis, aspal sirkuit, dan pengamanan pendukung telah siap sepenuhnya. Lebih dari 100.000 tiket dilaporkan hampir habis terjual.', 0, 1, 7620, 'MotoGP,Mandalika,Lombok,Racing', '2026-07-29 09:15:00'),

(5, 'Tim eSports Indonesia Rebut Gelar Juara Dunia M6 World Championship', 'tim-esports-indonesia-rebut-gelar-juara-dunia-m6', 5, 'esports', 'eSports', 1, 'Budi Santoso', 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&q=80', 'Tim bertajuk RRQ/ONIC membuktikan ketangguhannya di panggung esports internasional setelah mengandaskan perlawanan wakil Filipina 4-2 di grand final.', 'Tim esports asal Indonesia kembali mengibarkan bendera Merah Putih di kancah dunia setelah menjuarai gelaran kasta tertinggi Mobile Legends M-Series.\n\nDalam laga grand final berformat Best-of-7 (Bo7) yang berlangsung sangat cepat dan mendebarkan, kapten tim berhasil menjadi MVP berkat eksekusi strategi drafting hero yang cemerlang.', 0, 0, 15800, 'eSports,MobileLegends,M6,JuaraDunia', '2026-07-28 20:00:00');

-- 6. INSERT COMMENTS
INSERT INTO `comments` (`id`, `article_id`, `user_name`, `comment_text`, `status`) VALUES
(1, 1, 'Andri Football Fan', 'Luar biasa Garuda! Gol menit akhir bikin merinding seluruh stadion!', 'approved'),
(2, 1, 'Suryadi', 'Permainan Timnas sangat tenang dan taktis malam ini. Bangga sekali!', 'approved'),
(3, 2, 'Rina Badminton', 'Semoga bisa juara 1 di Istora tahun ini! Dukung penuh!', 'approved');

-- 7. INSERT SUBSCRIBERS
INSERT INTO `subscribers` (`id`, `email`, `full_name`, `favorite_category_id`) VALUES
(1, 'pembaca.setia@gmail.com', 'Ahmad Fadli', 1),
(2, 'badminton.lover@yahoo.com', 'Siska Putri', 3);

-- 8. INSERT ADMIN USERS
INSERT INTO `admin_users` (`id`, `username`, `password_hash`, `name`, `email`) VALUES
(1, 'admin', 'admin123', 'Administrator Berita Sports', 'admin@beritasports.com'),
(2, 'editor', 'editor123', 'Redaktur Pelaksana', 'editor@beritasports.com');
