// Data 10 modul praktikum step-by-step membangun aplikasi Flutter "Wisata Candi"
// Disusun berurutan dengan fokus file, lokasi kode, dan hasil akhir tiap modul.

export const modulesData = [
  // ============================================================
  // MODUL 1 — Setup Proyek & Struktur wisata_candi
  // ============================================================
  {
    id: 1,
    category: 'Tahap 1 • Persiapan Proyek',
    badge: 'Modul 1',
    title: 'Setup Proyek & Struktur wisata_candi',
    subtitle: 'Buat proyek Flutter, atur pubspec.yaml, folder images/, dan izin internet Android.',
    file: 'pubspec.yaml',
    description: `Buat kerangka awal proyek **wisata_candi**, siapkan folder penyimpanan gambar serta source code, dan daftarkan izin internet Android agar gambar galeri dari URL nanti bisa dimuat.`,
    touchedFiles: [
      { action: 'KONFIG', path: 'pubspec.yaml', note: 'Daftarkan folder images/ dan package cached_network_image' },
      { action: 'KONFIG', path: 'android/app/src/main/AndroidManifest.xml', note: 'Tambahkan permission INTERNET dan label aplikasi' },
      { action: 'BARU', path: 'lib/{data,models,screens,widgets}/', note: 'Siapkan 4 folder agar kode tiap layar rapi' },
      { action: 'BARU', path: 'images/', note: 'Folder foto lokal candi (di root proyek, sejajar lib/)' },
    ],
    commandsTitle: 'Perintah Membuat Proyek & Pasang Package',
    commands: `flutter create wisata_candi
cd wisata_candi
flutter pub add cached_network_image
flutter run`,
    conceptsTitle: 'Langkah Pengerjaan',
    concepts: [
      {
        id: 'm1-create',
        title: '1. Buat Proyek & Susun Folder',
        action: 'KONFIG',
        file: 'wisata_candi/',
        location: 'Root proyek & di dalam folder lib/',
        text: `Nama proyek Flutter wajib \`lowercase_with_underscores\` (boleh \`wisata_candi\`, tidak boleh \`WisataCandi\` atau \`wisata-candi\`). Setelah \`flutter create wisata_candi\`, buat struktur folder berikut:`,
        steps: [
          'Unduh sumber daya gambar & data awal proyek di `bit.ly/p11-pab1-ganjil2324`.',
          'Buat folder `images/` di root proyek (sejajar dengan `lib/`), lalu salin semua foto candi (misal `borobudur.jpeg`) ke dalamnya.',
          'Di dalam `lib/`, buat 4 folder: `data/`, `models/`, `screens/`, dan `widgets/`.',
        ],
      },
      {
        id: 'm1-pubspec',
        title: '2. Daftarkan Asset & Package di pubspec.yaml',
        action: 'KONFIG',
        file: 'pubspec.yaml',
        location: 'Bagian dependencies dan flutter.assets (perhatikan indentasi 2 spasi)',
        text: `Daftarkan folder \`images/\` agar Flutter mengenali seluruh gambar lokal di dalamnya, lalu jalankan \`flutter pub get\`.`,
        highlightNote: 'Baris hijau: package cached_network_image dan pendaftaran folder images/',
        highlightLines: [9, 13, 14],
        language: 'yaml',
        codeTitle: 'pubspec.yaml',
        code: `name: wisata_candi
description: Aplikasi wisata candi.
version: 1.0.0+1

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.8
  cached_network_image: ^3.4.1

flutter:
  uses-material-design: true
  assets:
    - images/`,
        calloutType: 'warning',
        calloutTitle: 'Indentasi YAML sensitif',
        callout: `Salah 1 spasi di \`pubspec.yaml\` akan membuat \`flutter pub get\` gagal. Pastikan \`- images/\` sejajar dengan dua spasi di bawah \`assets:\`.`,
      },
      {
        id: 'm1-manifest',
        title: '3. Tambah Permission INTERNET & Label Aplikasi',
        action: 'KONFIG',
        file: 'android/app/src/main/AndroidManifest.xml',
        location: 'Tag <uses-permission> ditulis sebelum <application>',
        text: `Saat mode debug, Flutter otomatis memberi izin internet, tetapi untuk build rilis kita wajib menuliskannya di \`AndroidManifest.xml\`.`,
        highlightNote: 'Baris hijau: izin INTERNET dan label "Wisata Candi"',
        highlightLines: [2, 5],
        language: 'xml',
        codeTitle: 'AndroidManifest.xml',
        code: `<manifest xmlns:android="http://schemas.android.com/apk/res/android">
  <uses-permission android:name="android.permission.INTERNET"/>

  <application
      android:label="Wisata Candi"
      android:icon="@mipmap/ic_launcher">
    <activity android:name=".MainActivity" />
  </application>
</manifest>`,
      },
    ],
    filesDescription: 'Konfigurasi proyek setelah Modul 1 selesai:',
    files: [
      {
        action: 'KONFIG',
        file: 'pubspec.yaml',
        language: 'yaml',
        description: 'Dependensi dasar + pendaftaran folder images/',
        code: `name: wisata_candi
description: Aplikasi wisata candi.
version: 1.0.0+1

environment:
  sdk: ^3.5.0

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.8
  cached_network_image: ^3.4.1

flutter:
  uses-material-design: true
  assets:
    - images/`,
      },
      {
        action: 'KONFIG',
        file: 'android/app/src/main/AndroidManifest.xml',
        language: 'xml',
        description: 'Permission INTERNET dan label aplikasi',
        code: `<manifest xmlns:android="http://schemas.android.com/apk/res/android">
  <uses-permission android:name="android.permission.INTERNET"/>

  <application
      android:label="Wisata Candi"
      android:icon="@mipmap/ic_launcher">
    <activity android:name=".MainActivity" />
  </application>
</manifest>`,
      },
    ],
    result: {
      summary: 'Proyek `wisata_candi` berhasil dibuat, folder asset dan kode sudah tertata, dan aplikasi bawaan Flutter dapat dijalankan tanpa error.',
      checks: [
        'Proyek berjalan di emulator (`flutter run` atau `F5`) tanpa error `pubspec.yaml`.',
        'Folder `images/` dan `lib/{data,models,screens,widgets}` sudah terbentuk.',
        'Izin `INTERNET` sudah tertulis di `AndroidManifest.xml`.',
      ],
      showPreview: false,
      screenPreview: `wisata_candi/
├── images/        (foto candi)
├── lib/
│   ├── data/
│   ├── models/
│   ├── screens/
│   ├── widgets/
│   └── main.dart
└── pubspec.yaml   (images/ + cached_network_image)`,
    },
  },

  // ============================================================
  // MODUL 2 — Model Data & DetailScreen
  // ============================================================
  {
    id: 2,
    category: 'Tahap 2 • Data & Layar Detail',
    badge: 'Modul 2',
    title: 'Model Data & DetailScreen',
    subtitle: 'Buat model Candi, data candiList, dan layar DetailScreen (Header, Info, Galeri).',
    file: 'lib/screens/detail_screen.dart',
    description: `Siapkan cetakan data \`Candi\` beserta daftar candi di \`candi_data.dart\`, lalu bangun layar pertama yang tampil di aplikasi: \`DetailScreen\`.`,
    touchedFiles: [
      { action: 'BARU', path: 'lib/models/candi.dart', note: 'Class model Candi' },
      { action: 'BARU', path: 'lib/data/candi_data.dart', note: 'List data dummy candiList' },
      { action: 'BARU', path: 'lib/screens/detail_screen.dart', note: 'Tampilan Header, Info, dan Galeri candi' },
      { action: 'UBAH', path: 'lib/main.dart', note: 'Arahkan home ke DetailScreen(candi: candiList[0])' },
    ],
    conceptsTitle: 'Langkah Pengerjaan',
    concepts: [
      {
        id: 'm2-model',
        title: '1. Buat Model Candi & Data candiList',
        action: 'BARU',
        file: 'lib/models/candi.dart',
        location: 'Buat file baru lalu salin data candi_data.dart dari resource',
        text: `Properti \`isFavorite\` sengaja tidak diberi \`final\` karena nilainya dapat berubah. Setelah \`candi.dart\`, masukkan \`candi_data.dart\` ke \`lib/data/\`.`,
        language: 'dart',
        codeTitle: 'lib/models/candi.dart',
        code: `class Candi {
  final String name;
  final String location;
  final String description;
  final String built;
  final String type;
  final String imageAsset;
  final List<String> imageUrls;
  bool isFavorite;

  Candi({
    required this.name,
    required this.location,
    required this.description,
    required this.built,
    required this.type,
    required this.imageAsset,
    required this.imageUrls,
    this.isFavorite = false,
  });
}`,
      },
      {
        id: 'm2-header',
        title: '2. Susun DetailHeader (Gambar Utama + Tombol Back)',
        action: 'BARU',
        file: 'lib/screens/detail_screen.dart',
        location: 'Bagian paling atas di dalam Column Scaffold.body',
        text: `Gunakan \`Stack\` agar tombol panah kembali menumpuk di atas foto utama. Gunakan \`.withValues(alpha: 0.8)\` karena \`.withOpacity()\` sudah deprecated di Flutter baru.`,
        highlightNote: 'Baris hijau: Stack menumpuk tombol back lingkaran di atas ClipRRect',
        highlightLines: [1, 15, 22, 26],
        language: 'dart',
        codeTitle: 'DetailHeader di detail_screen.dart',
        code: `Stack(
  children: [
    // image utama
    Padding(
      padding: const EdgeInsets.symmetric(horizontal: 8),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(20),
        child: Image.asset(
          candi.imageAsset,
          width: double.infinity,
          height: 300,
          fit: BoxFit.cover,
        ),
      ),
    ),
    // tombol back kustom
    Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 32),
      child: Container(
        decoration: BoxDecoration(
          color: Colors.deepPurple[100]?.withValues(alpha: 0.8),
          shape: BoxShape.circle,
        ),
        child: IconButton(
          onPressed: () {
            // Diisi Navigator.pop di Modul 7
          },
          icon: const Icon(Icons.arrow_back),
        ),
      ),
    ),
  ],
),`,
      },
      {
        id: 'm2-info-gallery',
        title: '3. Susun DetailInfo, DetailGallery & Bungkus SingleChildScrollView',
        action: 'BARU',
        file: 'lib/screens/detail_screen.dart',
        location: 'Di bawah Stack pada Column, lalu bungkus Column utama dengan SingleChildScrollView',
        text: `Di bawah \`DetailHeader\`, pasang judul + tombol favorit, 3 baris info (Lokasi, Dibangun, Tipe), deskripsi, dan galeri horizontal. Wajib bungkus \`ListView.builder\` horizontal dengan \`SizedBox(height: 100)\`, dan bungkus \`Column\` luar dengan \`SingleChildScrollView\` agar tidak overflow.`,
        highlightNote: 'Baris hijau: SingleChildScrollView mencegah RenderFlex overflow; SizedBox(height: 100) wajib untuk ListView horizontal',
        highlightLines: [2, 16, 17],
        language: 'dart',
        codeTitle: 'Pola DetailGallery & Scroll Wrapper',
        code: `// Di Scaffold body:
body: SingleChildScrollView(
  child: Column(
    children: [
      // 1. DetailHeader (Stack di atas)
      // 2. DetailInfo (Row nama & favorit, Row info, Divider, Deskripsi)
      // 3. DetailGallery:
      Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Divider(color: Colors.deepPurple.shade100),
            const Text('Galeri', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
            const SizedBox(height: 10),
            SizedBox(
              height: 100,
              child: ListView.builder(
                scrollDirection: Axis.horizontal,
                itemCount: candi.imageUrls.length,
                itemBuilder: (context, index) {
                  return Padding(
                    padding: const EdgeInsets.only(right: 8),
                    child: ClipRRect(
                      borderRadius: BorderRadius.circular(10),
                      child: CachedNetworkImage(
                        imageUrl: candi.imageUrls[index],
                        width: 120,
                        height: 120,
                        fit: BoxFit.cover,
                        placeholder: (context, url) =>
                            Container(width: 120, height: 120, color: Colors.deepPurple[50]),
                        errorWidget: (context, url, error) => const Icon(Icons.error),
                      ),
                    ),
                  );
                },
              ),
            ),
          ],
        ),
      ),
    ],
  ),
),`,
      },
      {
        id: 'm2-main',
        title: '4. Pasang DetailScreen sebagai Home Sementara di main.dart',
        action: 'UBAH',
        file: 'lib/main.dart',
        location: 'Properti home di dalam MaterialApp',
        text: `Arahkan \`home\` sementara ke \`DetailScreen(candi: candiList[0])\` untuk melihat tampilan detail Candi Borobudur.`,
        highlightLines: [9],
        language: 'dart',
        codeTitle: 'lib/main.dart',
        code: `    return MaterialApp(
      title: 'Wisata Candi',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple),
        useMaterial3: true,
      ),
      home: DetailScreen(candi: candiList[0]),
    );`,
      },
    ],
    files: [
      {
        action: 'BARU',
        file: 'lib/models/candi.dart',
        language: 'dart',
        description: 'Model data Candi',
        code: `class Candi {
  final String name;
  final String location;
  final String description;
  final String built;
  final String type;
  final String imageAsset;
  final List<String> imageUrls;
  bool isFavorite;

  Candi({
    required this.name,
    required this.location,
    required this.description,
    required this.built,
    required this.type,
    required this.imageAsset,
    required this.imageUrls,
    this.isFavorite = false,
  });
}`,
      },
      {
        action: 'BARU',
        file: 'lib/screens/detail_screen.dart',
        language: 'dart',
        description: 'Kode utuh DetailScreen versi UI awal (StatelessWidget)',
        code: `import 'package:cached_network_image/cached_network_image.dart';
import 'package:flutter/material.dart';
import 'package:wisata_candi/models/candi.dart';

class DetailScreen extends StatelessWidget {
  final Candi candi;

  const DetailScreen({super.key, required this.candi});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SingleChildScrollView(
        child: Column(
          children: [
            // DetailHeader
            Stack(
              children: [
                // image utama
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 8),
                  child: ClipRRect(
                    borderRadius: BorderRadius.circular(20),
                    child: Image.asset(
                      candi.imageAsset,
                      width: double.infinity,
                      height: 300,
                      fit: BoxFit.cover,
                    ),
                  ),
                ),
                // tombol back kustom
                Padding(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 16,
                    vertical: 32,
                  ),
                  child: Container(
                    decoration: BoxDecoration(
                      color: Colors.deepPurple[100]?.withValues(alpha: 0.8),
                      shape: BoxShape.circle,
                    ),
                    child: IconButton(
                      onPressed: () {},
                      icon: const Icon(Icons.arrow_back),
                    ),
                  ),
                ),
              ],
            ),
            // DetailInfo
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const SizedBox(height: 16),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        candi.name,
                        style: const TextStyle(
                          fontSize: 20,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      IconButton(
                        onPressed: () {},
                        icon: const Icon(Icons.favorite_border),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      const Icon(Icons.place, color: Colors.red),
                      const SizedBox(width: 8),
                      const SizedBox(
                        width: 70,
                        child: Text(
                          'Lokasi',
                          style: TextStyle(fontWeight: FontWeight.bold),
                        ),
                      ),
                      Text(': \${candi.location}'),
                    ],
                  ),
                  Row(
                    children: [
                      const Icon(Icons.calendar_month, color: Colors.blue),
                      const SizedBox(width: 8),
                      const SizedBox(
                        width: 70,
                        child: Text(
                          'Dibangun',
                          style: TextStyle(fontWeight: FontWeight.bold),
                        ),
                      ),
                      Text(': \${candi.built}'),
                    ],
                  ),
                  Row(
                    children: [
                      const Icon(Icons.house, color: Colors.green),
                      const SizedBox(width: 8),
                      const SizedBox(
                        width: 70,
                        child: Text(
                          'Tipe',
                          style: TextStyle(fontWeight: FontWeight.bold),
                        ),
                      ),
                      Text(': \${candi.type}'),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Divider(color: Colors.deepPurple.shade100),
                  const SizedBox(height: 16),
                  const Text(
                    'Deskripsi',
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 16),
                  Text(candi.description),
                ],
              ),
            ),
            // DetailGallery
            Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Divider(color: Colors.deepPurple.shade100),
                  const Text(
                    'Galeri',
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 10),
                  SizedBox(
                    height: 100,
                    child: ListView.builder(
                      scrollDirection: Axis.horizontal,
                      itemCount: candi.imageUrls.length,
                      itemBuilder: (context, index) {
                        return Padding(
                          padding: const EdgeInsets.only(right: 8),
                          child: Container(
                            decoration: BoxDecoration(
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(
                                color: Colors.deepPurple.shade100,
                                width: 2,
                              ),
                            ),
                            child: ClipRRect(
                              borderRadius: BorderRadius.circular(10),
                              child: CachedNetworkImage(
                                imageUrl: candi.imageUrls[index],
                                width: 120,
                                height: 120,
                                fit: BoxFit.cover,
                                placeholder: (context, url) => Container(
                                  width: 120,
                                  height: 120,
                                  color: Colors.deepPurple[50],
                                ),
                                errorWidget: (context, url, error) =>
                                    const Icon(Icons.error),
                              ),
                            ),
                          ),
                        );
                      },
                    ),
                  ),
                  const SizedBox(height: 4),
                  const Text(
                    'Tap untuk memperbesar',
                    style: TextStyle(fontSize: 12, color: Colors.black54),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}`,
      },
    ],
    result: {
      summary: 'Halaman `DetailScreen` untuk `candiList[0]` (Candi Borobudur) tampil utuh dan bisa di-scroll ke bawah.',
      checks: [
        'Gambar utama candi sudut membulat tampil dengan tombol panah lingkaran di kiri atas.',
        'Nama candi, ikon hati, Lokasi, Dibangun, Tipe, dan Deskripsi tampil tanpa garis error overflow kuning-hitam.',
        'Bagian Galeri bisa digeser secara horizontal.',
        'Catatan: Tombol back dan tombol favorit memang belum bereaksi (akan diaktifkan di Modul 7 dan Modul 9).',
      ],
      screenPreview: `┌────────────────────────┐
│ (←)  [Gambar Utama]    │
├────────────────────────┤
│ Candi Borobudur      ♡ │
│ 📍 Lokasi  : Magelang   │
│ 📅 Dibangun: Abad ke-9 │
│ 🏛 Tipe    : Buddha    │
├────────────────────────┤
│ Deskripsi ...          │
├────────────────────────┤
│ Galeri [][][][] ──►    │
└────────────────────────┘`,
    },
  },

  // ============================================================
  // MODUL 3 — HomeScreen & ItemCard (GridView)
  // ============================================================
  {
    id: 3,
    category: 'Tahap 3 • Katalog Utama',
    badge: 'Modul 3',
    title: 'HomeScreen & ItemCard (GridView)',
    subtitle: 'Tampilkan semua candi dalam grid 2 kolom menggunakan GridView.builder dan custom widget ItemCard.',
    file: 'lib/screens/home_screen.dart',
    description: `Buat komponen kartu \`ItemCard\` untuk menampilkan satu candi, lalu susun seluruh data \`candiList\` ke dalam grid 2 kolom di \`HomeScreen\`.`,
    touchedFiles: [
      { action: 'BARU', path: 'lib/widgets/item_card.dart', note: 'Kartu candi (foto, nama, tipe) untuk GridView' },
      { action: 'BARU', path: 'lib/screens/home_screen.dart', note: 'Layar grid 2 kolom berisi daftar candi' },
      { action: 'UBAH', path: 'lib/main.dart', note: 'Ganti sementara home ke HomeScreen()' },
    ],
    conceptsTitle: 'Langkah Pengerjaan',
    concepts: [
      {
        id: 'm3-itemcard',
        title: '1. Buat Custom Widget ItemCard',
        action: 'BARU',
        file: 'lib/widgets/item_card.dart',
        location: 'Buat file baru di lib/widgets/',
        text: `Setiap sel grid memakai \`Card\` berisi \`Column\`: gambar dibungkus \`Expanded\` + \`ClipRRect\` agar tinggi kartu seragam, diikuti nama dan tipe candi.`,
        highlightNote: 'Baris hijau: parameter candi (4), shape Card (9-13), dan Expanded gambar (17-24)',
        highlightLines: [4, 9, 10, 11, 17, 18],
        language: 'dart',
        codeTitle: 'lib/widgets/item_card.dart',
        code: `import 'package:flutter/material.dart';
import 'package:wisata_candi/models/candi.dart';

class ItemCard extends StatelessWidget {
  final Candi candi;

  const ItemCard({super.key, required this.candi});

  @override
  Widget build(BuildContext context) {
    // TODO Modul 7: bungkus Card dengan InkWell untuk buka DetailScreen
    return Card(
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(15)),
      margin: const EdgeInsets.all(4),
      elevation: 1,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            // TODO Modul 10: bungkus ClipRRect dengan Hero
            child: ClipRRect(
              borderRadius: BorderRadius.circular(15),
              child: Image.asset(
                candi.imageAsset,
                width: double.infinity,
                fit: BoxFit.cover,
              ),
            ),
          ),
          Padding(
            padding: const EdgeInsets.only(left: 16, top: 8),
            child: Text(
              candi.name,
              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
            ),
          ),
          Padding(
            padding: const EdgeInsets.only(left: 16, bottom: 8),
            child: Text(candi.type, style: const TextStyle(fontSize: 12)),
          ),
        ],
      ),
    );
  }
}`,
      },
      {
        id: 'm3-homescreen',
        title: '2. Buat HomeScreen dengan GridView.builder',
        action: 'BARU',
        file: 'lib/screens/home_screen.dart',
        location: 'Buat file baru di lib/screens/, lalu set home: HomeScreen() di lib/main.dart',
        text: `\`GridView.builder\` jauh lebih hemat memori dibanding \`GridView.count\` karena hanya merender item yang terlihat di layar. Atur \`crossAxisCount: 2\` pada \`SliverGridDelegateWithFixedCrossAxisCount\`.`,
        highlightNote: 'Baris hijau: gridDelegate 2 kolom dan return ItemCard(candi: candi)',
        highlightLines: [18, 19, 20, 23, 24],
        language: 'dart',
        codeTitle: 'lib/screens/home_screen.dart',
        code: `import 'package:flutter/material.dart';
import 'package:wisata_candi/data/candi_data.dart';
import 'package:wisata_candi/models/candi.dart';
import 'package:wisata_candi/widgets/item_card.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Wisata Candi')),
      body: GridView.builder(
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount: 2,
        ),
        padding: const EdgeInsets.all(8),
        itemCount: candiList.length,
        itemBuilder: (context, index) {
          Candi candi = candiList[index];
          return ItemCard(candi: candi);
        },
      ),
    );
  }
}`,
      },
    ],
    files: [
      {
        action: 'BARU',
        file: 'lib/widgets/item_card.dart',
        language: 'dart',
        description: 'Custom widget ItemCard (versi awal sebelum InkWell & Hero)',
        code: `import 'package:flutter/material.dart';
import 'package:wisata_candi/models/candi.dart';

class ItemCard extends StatelessWidget {
  final Candi candi;

  const ItemCard({super.key, required this.candi});

  @override
  Widget build(BuildContext context) {
    return Card(
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(15)),
      margin: const EdgeInsets.all(4),
      elevation: 1,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            child: ClipRRect(
              borderRadius: BorderRadius.circular(15),
              child: Image.asset(
                candi.imageAsset,
                width: double.infinity,
                fit: BoxFit.cover,
              ),
            ),
          ),
          Padding(
            padding: const EdgeInsets.only(left: 16, top: 8),
            child: Text(
              candi.name,
              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
            ),
          ),
          Padding(
            padding: const EdgeInsets.only(left: 16, bottom: 8),
            child: Text(candi.type, style: const TextStyle(fontSize: 12)),
          ),
        ],
      ),
    );
  }
}`,
      },
      {
        action: 'BARU',
        file: 'lib/screens/home_screen.dart',
        language: 'dart',
        description: 'GridView.builder 2 kolom',
        code: `import 'package:flutter/material.dart';
import 'package:wisata_candi/data/candi_data.dart';
import 'package:wisata_candi/models/candi.dart';
import 'package:wisata_candi/widgets/item_card.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Wisata Candi')),
      body: GridView.builder(
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount: 2,
        ),
        padding: const EdgeInsets.all(8),
        itemCount: candiList.length,
        itemBuilder: (context, index) {
          Candi candi = candiList[index];
          return ItemCard(candi: candi);
        },
      ),
    );
  }
}`,
      },
    ],
    result: {
      summary: 'Saat `home: const HomeScreen()` dijalankan di `main.dart`, layar menampilkan seluruh katalog candi dalam grid 2 kolom.',
      checks: [
        'Judul AppBar bertuliskan `Wisata Candi`.',
        'Semua candi di `candiList` tampil rapi dalam 2 kolom dengan sudut gambar membulat (`radius: 15`), nama bold, dan tipe candi di bawahnya.',
        'Daftar dapat digulir vertikal tanpa overflow.',
      ],
      screenPreview: `┌────────────────────────┐
│ Wisata Candi           │
├───────────┬────────────┤
│ [Gambar]  │ [Gambar]   │
│ Borobudur │ Mendut     │
│ Buddha    │ Buddha     │
├───────────┼────────────┤
│ [Gambar]  │ [Gambar]   │
│ Prambanan │ Lumbung    │
│ Hindu     │ Buddha     │
└───────────┴────────────┘`,
    },
  },

  // ============================================================
  // MODUL 4 — SearchScreen & Pencarian Real-Time (ListView)
  // ============================================================
  {
    id: 4,
    category: 'Tahap 4 • Fitur Pencarian',
    badge: 'Modul 4',
    title: 'SearchScreen & Pencarian Real-Time (ListView)',
    subtitle: 'Susun daftar candi dengan ListView.builder sekaligus lengkapi filter pencarian, tombol clear, dan tap ke DetailScreen.',
    file: 'lib/screens/search_screen.dart',
    description: `Buat \`SearchScreen\` dengan \`TextField\` di atas dan \`ListView.builder\` di dalam \`Expanded\`. Di modul ini kita langsung melengkapi fungsi filter pencarian real-time, tombol hapus input (\`Icons.clear\`), dan tap kartu untuk membuka \`DetailScreen\`.`,
    touchedFiles: [
      { action: 'BARU', path: 'lib/screens/search_screen.dart', note: 'Kolom pencarian, fungsi filter _filterCandis, tombol clear, dan daftar Card candi' },
      { action: 'UBAH', path: 'lib/main.dart', note: 'Ubah sementara home menjadi SearchScreen() untuk pengujian' },
    ],
    conceptsTitle: 'Langkah Pengerjaan',
    concepts: [
      {
        id: 'm4-state-filter',
        title: '1. Siapkan State, Fungsi Filter & dispose()',
        action: 'BARU',
        file: 'lib/screens/search_screen.dart',
        location: 'Di dalam _SearchScreenState, di atas metode build()',
        text: `Inisialisasi \`_filteredCandis\` dengan \`candiList\` agar semua candi tampil di awal. Fungsi \`_filterCandis()\` memfilter berdasarkan \`name\` atau \`location\` tanpa membedakan huruf besar/kecil.`,
        highlightNote: 'Baris hijau: fungsi _filterCandis memanggil setState untuk memperbarui daftar hasil',
        highlightLines: [5, 6, 7, 8, 9, 10, 11, 12],
        language: 'dart',
        codeTitle: 'State & Fungsi Filter di _SearchScreenState',
        code: `List<Candi> _filteredCandis = candiList;
final TextEditingController _searchController = TextEditingController();

void _filterCandis() {
  final query = _searchController.text.toLowerCase();
  setState(() {
    _filteredCandis = candiList.where((candi) {
      return candi.name.toLowerCase().contains(query) ||
          candi.location.toLowerCase().contains(query);
    }).toList();
  });
}

@override
void dispose() {
  _searchController.dispose();
  super.dispose();
}`,
      },
      {
        id: 'm4-textfield',
        title: '2. Pasang TextField Pencarian + Tombol Clear (X)',
        action: 'BARU',
        file: 'lib/screens/search_screen.dart',
        location: 'Anak pertama di dalam Column Scaffold.body',
        text: `Pasang \`onChanged: (_) => _filterCandis()\` pada \`TextField\`. Gunakan \`suffixIcon\` bersyarat agar ikon \`Icons.clear\` hanya muncul ketika teks pencarian tidak kosong.`,
        highlightNote: 'Baris hijau: onChanged memicu filter real-time, suffixIcon menghapus teks dan mereset daftar',
        highlightLines: [10, 14, 15, 16, 17, 18, 19, 20],
        language: 'dart',
        codeTitle: 'TextField Pencarian di search_screen.dart',
        code: `Padding(
  padding: const EdgeInsets.all(16),
  child: Container(
    decoration: BoxDecoration(
      borderRadius: BorderRadius.circular(5),
      color: Colors.deepPurple[50],
    ),
    child: TextField(
      controller: _searchController,
      onChanged: (_) => _filterCandis(),
      autofocus: false,
      decoration: InputDecoration(
        hintText: 'Cari candi ...',
        prefixIcon: const Icon(Icons.search),
        suffixIcon: _searchController.text.isNotEmpty
            ? IconButton(
                icon: const Icon(Icons.clear),
                onPressed: () {
                  _searchController.clear();
                  _filterCandis();
                },
              )
            : null,
        border: InputBorder.none,
        focusedBorder: const OutlineInputBorder(
          borderSide: BorderSide(color: Colors.deepPurple),
        ),
        contentPadding: const EdgeInsets.symmetric(
          horizontal: 16,
          vertical: 12,
        ),
      ),
    ),
  ),
),`,
      },
      {
        id: 'm4-listview',
        title: '3. Pasang Expanded + ListView.builder & Tap ke DetailScreen',
        action: 'BARU',
        file: 'lib/screens/search_screen.dart',
        location: 'Anak kedua di dalam Column (tepat di bawah Padding TextField)',
        text: `Bungkus \`ListView.builder\` dengan \`Expanded\` agar tidak terjadi error ukuran tak terbatas di dalam \`Column\`. Bungkus \`Card\` dengan \`GestureDetector\` untuk membuka \`DetailScreen(candi: candi)\`.`,
        highlightNote: 'Baris hijau: Expanded membungkus ListView.builder, GestureDetector membuka DetailScreen',
        highlightLines: [1, 6, 7, 8, 9],
        language: 'dart',
        codeTitle: 'Expanded + ListView.builder di search_screen.dart',
        code: `Expanded(
  child: ListView.builder(
    itemCount: _filteredCandis.length,
    itemBuilder: (context, index) {
      final candi = _filteredCandis[index];
      return GestureDetector(
        onTap: () {
          Navigator.push(
            context,
            MaterialPageRoute(
              builder: (context) => DetailScreen(candi: candi),
            ),
          );
        },
        child: Card(
          margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                padding: const EdgeInsets.all(8),
                width: 100,
                height: 100,
                child: ClipRRect(
                  borderRadius: BorderRadius.circular(10),
                  child: Image.asset(candi.imageAsset, fit: BoxFit.cover),
                ),
              ),
              Expanded(
                child: Padding(
                  padding: const EdgeInsets.all(8),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        candi.name,
                        style: const TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(candi.location),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      );
    },
  ),
),`,
      },
    ],
    files: [
      {
        action: 'BARU',
        file: 'lib/screens/search_screen.dart',
        language: 'dart',
        description: 'Kode lengkap SearchScreen dengan filter real-time, tombol clear, dan tap ke DetailScreen',
        code: `import 'package:flutter/material.dart';
import 'package:wisata_candi/data/candi_data.dart';
import 'package:wisata_candi/models/candi.dart';
import 'package:wisata_candi/screens/detail_screen.dart';

class SearchScreen extends StatefulWidget {
  const SearchScreen({super.key});

  @override
  State<SearchScreen> createState() => _SearchScreenState();
}

class _SearchScreenState extends State<SearchScreen> {
  List<Candi> _filteredCandis = candiList;
  final TextEditingController _searchController = TextEditingController();

  void _filterCandis() {
    final query = _searchController.text.toLowerCase();
    setState(() {
      _filteredCandis = candiList.where((candi) {
        return candi.name.toLowerCase().contains(query) ||
            candi.location.toLowerCase().contains(query);
      }).toList();
    });
  }

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Pencarian Candi')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: Container(
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(5),
                color: Colors.deepPurple[50],
              ),
              child: TextField(
                controller: _searchController,
                onChanged: (_) => _filterCandis(),
                autofocus: false,
                decoration: InputDecoration(
                  hintText: 'Cari candi ...',
                  prefixIcon: const Icon(Icons.search),
                  suffixIcon: _searchController.text.isNotEmpty
                      ? IconButton(
                          icon: const Icon(Icons.clear),
                          onPressed: () {
                            _searchController.clear();
                            _filterCandis();
                          },
                        )
                      : null,
                  border: InputBorder.none,
                  focusedBorder: const OutlineInputBorder(
                    borderSide: BorderSide(color: Colors.deepPurple),
                  ),
                  contentPadding: const EdgeInsets.symmetric(
                    horizontal: 16,
                    vertical: 12,
                  ),
                ),
              ),
            ),
          ),
          Expanded(
            child: ListView.builder(
              itemCount: _filteredCandis.length,
              itemBuilder: (context, index) {
                final candi = _filteredCandis[index];
                return GestureDetector(
                  onTap: () {
                    Navigator.push(
                      context,
                      MaterialPageRoute(
                        builder: (context) => DetailScreen(candi: candi),
                      ),
                    );
                  },
                  child: Card(
                    margin: const EdgeInsets.symmetric(
                      horizontal: 16,
                      vertical: 4,
                    ),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Container(
                          padding: const EdgeInsets.all(8),
                          width: 100,
                          height: 100,
                          child: ClipRRect(
                            borderRadius: BorderRadius.circular(10),
                            child: Image.asset(
                              candi.imageAsset,
                              fit: BoxFit.cover,
                            ),
                          ),
                        ),
                        Expanded(
                          child: Padding(
                            padding: const EdgeInsets.all(8),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  candi.name,
                                  style: const TextStyle(
                                    fontSize: 16,
                                    fontWeight: FontWeight.bold,
                                  ),
                                ),
                                const SizedBox(height: 4),
                                Text(candi.location),
                              ],
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}`,
      },
    ],
    result: {
      summary: 'Saat `home: const SearchScreen()` dijalankan, kolom cari dan daftar candi berfungsi real-time.',
      checks: [
        'Mengetik `"Magelang"` atau `"Prambanan"` langsung menyaring daftar di bawahnya.',
        'Saat kotak cari berisi teks, ikon `X` (`Icons.clear`) muncul di kanan; menekannya mengosongkan input dan menampilkan seluruh candi lagi.',
        'Mengetuk salah satu kartu candi langsung membuka halaman `DetailScreen` candi tersebut.',
      ],
      screenPreview: `┌────────────────────────┐
│ Pencarian Candi        │
│ [🔍 magelang       ✕ ] │
├────────────────────────┤
│ [Img] Candi Borobudur  │
│       Magelang, Jateng │
├────────────────────────┤
│ [Img] Candi Mendut     │
│       Magelang, Jateng │
└────────────────────────┘`,
    },
  },

  // ============================================================
  // MODUL 5 — ProfileScreen & ProfileInfoItem
  // ============================================================
  {
    id: 5,
    category: 'Tahap 5 • Halaman Profil',
    badge: 'Modul 5',
    title: 'ProfileScreen & ProfileInfoItem',
    subtitle: 'Bangun halaman profil dengan Stack melayang, tombol Sign In/Out sementara, dan ekstrak widget ProfileInfoItem.',
    file: 'lib/screens/profile_screen.dart',
    description: `Buat widget baris info yang dapat digunakan ulang (\`ProfileInfoItem\`), lalu susun \`ProfileScreen\` dengan foto profil melayang di atas latar ungu.`,
    touchedFiles: [
      { action: 'BARU', path: 'lib/widgets/profile_info_item.dart', note: 'Custom widget 1 baris info (ikon, label, nilai, tombol edit opsional)' },
      { action: 'BARU', path: 'lib/screens/profile_screen.dart', note: 'Layar profil dengan state isSignedIn dan foto melayang' },
      { action: 'KONFIG', path: 'images/placeholder_image.png', note: 'Pastikan foto profil default ada di folder images/' },
    ],
    conceptsTitle: 'Langkah Pengerjaan',
    concepts: [
      {
        id: 'm5-info-item',
        title: '1. Buat Custom Widget ProfileInfoItem (Refactoring)',
        action: 'BARU',
        file: 'lib/widgets/profile_info_item.dart',
        location: 'Buat file baru di lib/widgets/',
        text: `Karena baris Pengguna, Nama, dan Favorit punya susunan yang sama, pisahkan menjadi \`ProfileInfoItem\`. Lebar label dibuat \`MediaQuery.of(context).size.width / 3\` agar tanda titik dua / nilainya sejajar vertikal.`,
        highlightNote: 'Baris hijau: parameter showEditIcon dan onEditPressed untuk fitur edit nama di Modul 8',
        highlightLines: [7, 8, 25, 36, 37, 38, 39],
        language: 'dart',
        codeTitle: 'lib/widgets/profile_info_item.dart',
        code: `import 'package:flutter/material.dart';

class ProfileInfoItem extends StatelessWidget {
  final IconData icon;
  final String label;
  final String value;
  final Color iconColor;
  final bool showEditIcon;
  final VoidCallback? onEditPressed;

  const ProfileInfoItem({
    super.key,
    required this.icon,
    required this.label,
    required this.value,
    required this.iconColor,
    this.showEditIcon = false,
    this.onEditPressed,
  });

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        SizedBox(
          width: MediaQuery.of(context).size.width / 3,
          child: Row(
            children: [
              Icon(icon, color: iconColor),
              const SizedBox(width: 8),
              Text(
                label,
                style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
              ),
            ],
          ),
        ),
        Expanded(
          child: Text(': $value', style: const TextStyle(fontSize: 18)),
        ),
        if (showEditIcon)
          IconButton(onPressed: onEditPressed, icon: const Icon(Icons.edit)),
      ],
    );
  }
}`,
      },
      {
        id: 'm5-profile-screen',
        title: '2. Susun ProfileScreen dengan Stack & State Sementara',
        action: 'BARU',
        file: 'lib/screens/profile_screen.dart',
        location: 'Buat file baru di lib/screens/, lalu uji dengan home: ProfileScreen() di main.dart',
        text: `Gunakan \`Stack\` dua lapis: lapisan bawah berisi latar \`Colors.deepPurple\` (tinggi \`200\`) di atas daftar \`ProfileInfoItem\`; lapisan atas memakai \`Align(alignment: Alignment.topCenter)\` dengan \`Padding(top: 150)\` agar \`CircleAvatar\` terlihat melayang tepat di garis batas.`,
        highlightNote: 'Baris hijau: method signIn() & signOut() sementara pakai setState (nanti dihubungkan ke SharedPreferences di Modul 8)',
        highlightLines: [11, 12, 19, 44],
        language: 'dart',
        codeTitle: 'Bagian State & Header di profile_screen.dart',
        code: `bool isSignedIn = false;
String fullName = '';
String userName = '';
int favoriteCandiCount = 0;

void signIn() {
  setState(() {
    isSignedIn = true;
    userName = 'budi';
    fullName = 'Budi Santoso';
    favoriteCandiCount = 3;
  });
}

void signOut() {
  setState(() {
    isSignedIn = false;
    userName = '';
    fullName = '';
    favoriteCandiCount = 0;
  });
}`,
      },
    ],
    files: [
      {
        action: 'BARU',
        file: 'lib/widgets/profile_info_item.dart',
        language: 'dart',
        description: 'Widget baris informasi profil yang dapat digunakan ulang',
        code: `import 'package:flutter/material.dart';

class ProfileInfoItem extends StatelessWidget {
  final IconData icon;
  final String label;
  final String value;
  final Color iconColor;
  final bool showEditIcon;
  final VoidCallback? onEditPressed;

  const ProfileInfoItem({
    super.key,
    required this.icon,
    required this.label,
    required this.value,
    required this.iconColor,
    this.showEditIcon = false,
    this.onEditPressed,
  });

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        SizedBox(
          width: MediaQuery.of(context).size.width / 3,
          child: Row(
            children: [
              Icon(icon, color: iconColor),
              const SizedBox(width: 8),
              Text(
                label,
                style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
              ),
            ],
          ),
        ),
        Expanded(
          child: Text(': $value', style: const TextStyle(fontSize: 18)),
        ),
        if (showEditIcon)
          IconButton(onPressed: onEditPressed, icon: const Icon(Icons.edit)),
      ],
    );
  }
}`,
      },
      {
        action: 'BARU',
        file: 'lib/screens/profile_screen.dart',
        language: 'dart',
        description: 'Kode lengkap ProfileScreen (versi UI + state simulasi)',
        code: `import 'package:flutter/material.dart';
import 'package:wisata_candi/widgets/profile_info_item.dart';

class ProfileScreen extends StatefulWidget {
  const ProfileScreen({super.key});

  @override
  State<ProfileScreen> createState() => _ProfileScreenState();
}

class _ProfileScreenState extends State<ProfileScreen> {
  bool isSignedIn = false;
  String fullName = '';
  String userName = '';
  int favoriteCandiCount = 0;

  void signIn() {
    setState(() {
      isSignedIn = true;
      userName = 'budi';
      fullName = 'Budi Santoso';
      favoriteCandiCount = 3;
    });
  }

  void signOut() {
    setState(() {
      isSignedIn = false;
      userName = '';
      fullName = '';
      favoriteCandiCount = 0;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Stack(
        children: [
          Container(
            height: 200,
            width: double.infinity,
            color: Colors.deepPurple,
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: Column(
              children: [
                // ProfileHeader
                Align(
                  alignment: Alignment.topCenter,
                  child: Padding(
                    padding: const EdgeInsets.only(top: 200 - 50),
                    child: Stack(
                      alignment: Alignment.bottomRight,
                      children: [
                        Container(
                          decoration: BoxDecoration(
                            border: Border.all(
                              color: Colors.deepPurple,
                              width: 2,
                            ),
                            shape: BoxShape.circle,
                          ),
                          child: const CircleAvatar(
                            radius: 50,
                            backgroundImage: AssetImage(
                              'images/placeholder_image.png',
                            ),
                          ),
                        ),
                        if (isSignedIn)
                          IconButton(
                            onPressed: () {},
                            icon: Icon(
                              Icons.camera_alt,
                              color: Colors.deepPurple[50],
                            ),
                          ),
                      ],
                    ),
                  ),
                ),
                // ProfileInfo
                const SizedBox(height: 20),
                Divider(color: Colors.deepPurple[100]),
                const SizedBox(height: 4),
                ProfileInfoItem(
                  icon: Icons.lock,
                  label: 'Pengguna',
                  value: userName,
                  iconColor: Colors.amber,
                ),
                const SizedBox(height: 4),
                Divider(color: Colors.deepPurple[100]),
                const SizedBox(height: 4),
                ProfileInfoItem(
                  icon: Icons.person,
                  label: 'Nama',
                  value: fullName,
                  showEditIcon: isSignedIn,
                  onEditPressed: () {},
                  iconColor: Colors.blue,
                ),
                const SizedBox(height: 4),
                Divider(color: Colors.deepPurple[100]),
                const SizedBox(height: 4),
                ProfileInfoItem(
                  icon: Icons.favorite,
                  label: 'Favorit',
                  value: favoriteCandiCount > 0 ? '$favoriteCandiCount' : '',
                  iconColor: Colors.red,
                ),
                const SizedBox(height: 4),
                Divider(color: Colors.deepPurple[100]),
                const SizedBox(height: 20),
                // ProfileActions
                isSignedIn
                    ? TextButton(
                        onPressed: signOut,
                        child: const Text('Sign Out'),
                      )
                    : TextButton(
                        onPressed: signIn,
                        child: const Text('Sign In'),
                      ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}`,
      },
    ],
    result: {
      summary: 'Halaman `ProfileScreen` menampilkan foto melayang dan 3 baris informasi yang berubah saat tombol Sign In / Sign Out ditekan.',
      checks: [
        'Sebelum Sign In: nilai Pengguna, Nama, dan Favorit kosong; tombol bertuliskan `Sign In`.',
        'Saat `Sign In` ditekan: ikon kamera dan ikon pensil edit muncul, data simulasi terisi, dan tombol berubah jadi `Sign Out`.',
      ],
      screenPreview: `┌────────────────────────┐
│      [Latar Ungu]      │
│         ( 👤 )         │
├────────────────────────┤
│ 🔒 Pengguna : budi     │
│ 👤 Nama     : Budi  ✎  │
│ ❤  Favorit  : 3        │
│      [ Sign Out ]      │
└────────────────────────┘`,
    },
  },

  // ============================================================
  // MODUL 6 — SignInScreen, SignUpScreen & Validasi RegExp
  // ============================================================
  {
    id: 6,
    category: 'Tahap 6 • Layar Otentikasi',
    badge: 'Modul 6',
    title: 'SignInScreen, SignUpScreen & Validasi RegExp',
    subtitle: 'Atur ThemeData, bangun Form login & daftar dengan toggle kata sandi serta validasi RegExp 5 kondisi.',
    file: 'lib/screens/sign_in_screen.dart',
    description: `Atur tema global warna \`deepPurple\` di \`main.dart\`, lalu buat \`SignInScreen\` dan \`SignUpScreen\` beserta validasi kompleksitas kata sandi memakai \`RegExp\`.`,
    touchedFiles: [
      { action: 'UBAH', path: 'lib/main.dart', note: 'Tambahkan appBarTheme dan ColorScheme deepPurple di ThemeData' },
      { action: 'BARU', path: 'lib/screens/sign_in_screen.dart', note: 'Form Sign In, ikon mata toggle, tautan RichText Sign Up' },
      { action: 'BARU', path: 'lib/screens/sign_up_screen.dart', note: 'Form Sign Up, validasi RegExp kata sandi, dan dispose()' },
    ],
    conceptsTitle: 'Langkah Pengerjaan',
    concepts: [
      {
        id: 'm6-theme',
        title: '1. Atur ThemeData Global di main.dart',
        action: 'UBAH',
        file: 'lib/main.dart',
        location: 'Properti theme: pada MaterialApp',
        text: `Dengan mengatur \`appBarTheme\` dan \`colorScheme\` di \`main.dart\`, seluruh layar otomatis memakai warna \`deepPurple\` yang seragam.`,
        language: 'dart',
        codeTitle: 'ThemeData di lib/main.dart',
        code: `theme: ThemeData(
  appBarTheme: const AppBarTheme(
    iconTheme: IconThemeData(color: Colors.deepPurple),
    titleTextStyle: TextStyle(
      color: Colors.deepPurple,
      fontSize: 20,
      fontWeight: FontWeight.bold,
    ),
  ),
  colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple).copyWith(
    primary: Colors.deepPurple,
    surface: Colors.deepPurple[50],
  ),
  useMaterial3: true,
),`,
      },
      {
        id: 'm6-signin',
        title: '2. Buat SignInScreen (Form, Ikon Mata & RichText)',
        action: 'BARU',
        file: 'lib/screens/sign_in_screen.dart',
        location: 'Buat file baru di lib/screens/',
        text: `Bungkus \`Form\` di dalam \`Center > SingleChildScrollView > Padding\` agar konten tidak menempel ke tepi dan tidak overflow saat keyboard muncul. Gunakan \`RichText\` + \`TapGestureRecognizer\` agar hanya teks *"Daftar di sini."* yang dapat diketuk.`,
        highlightNote: 'Baris hijau: toggle _obscurePassword dengan setState dan RichText tautan Sign Up',
        highlightLines: [7, 8, 9, 10, 17, 18, 19, 20],
        language: 'dart',
        codeTitle: 'Potongan Kunci di sign_in_screen.dart',
        code: `// Di TextFormField Kata Sandi:
suffixIcon: IconButton(
  onPressed: () {
    setState(() {
      _obscurePassword = !_obscurePassword;
    });
  },
  icon: Icon(_obscurePassword ? Icons.visibility_off : Icons.visibility),
),
obscureText: _obscurePassword,

// Di bawah ElevatedButton Sign In:
RichText(
  text: TextSpan(
    text: 'Belum punya akun? ',
    style: const TextStyle(fontSize: 16, color: Colors.deepPurple),
    children: [
      TextSpan(
        text: 'Daftar di sini.',
        style: const TextStyle(
          color: Colors.blue,
          decoration: TextDecoration.underline,
        ),
        recognizer: TapGestureRecognizer()
          ..onTap = () {
            // Diisi Navigator.pushNamed(context, '/signup') di Modul 8
          },
      ),
    ],
  ),
),`,
      },
      {
        id: 'm6-signup-validasi',
        title: '3. Buat SignUpScreen dengan Validasi RegExp & dispose()',
        action: 'BARU',
        file: 'lib/screens/sign_up_screen.dart',
        location: 'Buat file baru di lib/screens/ (_signUp di atas dispose dan build)',
        text: `Tambahkan satu \`TextFormField\` paling atas untuk **Nama** (\`_nameController\`), lalu implementasikan \`_signUp()\` untuk memastikan password minimal 8 karakter serta memuat huruf besar, huruf kecil, angka, dan karakter khusus.`,
        highlightNote: 'Baris hijau: 5 kondisi validasi RegExp + pesan _errorText + dispose seluruh controller',
        highlightLines: [6, 7, 8, 9, 10, 11, 12, 13, 22, 23, 24],
        language: 'dart',
        codeTitle: 'Validasi _signUp() & dispose() di sign_up_screen.dart',
        code: `void _signUp() {
  final String name = _nameController.text.trim();
  final String username = _usernameController.text.trim();
  final String password = _passwordController.text.trim();

  if (password.length < 8 ||
      !password.contains(RegExp(r'[A-Z]')) ||
      !password.contains(RegExp(r'[a-z]')) ||
      !password.contains(RegExp(r'[0-9]')) ||
      !password.contains(RegExp(r'[!@#$%^&*(),.?":{}|<>]'))) {
    setState(() {
      _errorText =
          'Minimal 8 karakter, kombinasi [A-Z], [a-z], [0-9], [!@#\\$%^&*(),.?":{}|<>]';
    });
    return;
  }
}

@override
void dispose() {
  _nameController.dispose();
  _usernameController.dispose();
  _passwordController.dispose();
  super.dispose();
}`,
      },
    ],
    files: [
      {
        action: 'BARU',
        file: 'lib/screens/sign_in_screen.dart',
        language: 'dart',
        description: 'Form Sign In (versi UI sebelum SharedPreferences)',
        code: `import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';

class SignInScreen extends StatefulWidget {
  const SignInScreen({super.key});

  @override
  State<SignInScreen> createState() => _SignInScreenState();
}

class _SignInScreenState extends State<SignInScreen> {
  final TextEditingController _usernameController = TextEditingController();
  final TextEditingController _passwordController = TextEditingController();

  String _errorText = '';
  bool _isSignedIn = false;
  bool _obscurePassword = true;

  @override
  void dispose() {
    _usernameController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Sign In')),
      body: Center(
        child: SingleChildScrollView(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Form(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                crossAxisAlignment: CrossAxisAlignment.center,
                children: [
                  TextFormField(
                    controller: _usernameController,
                    decoration: const InputDecoration(
                      labelText: 'Nama Pengguna',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 20),
                  TextFormField(
                    controller: _passwordController,
                    decoration: InputDecoration(
                      labelText: 'Kata Sandi',
                      errorText: _errorText.isNotEmpty ? _errorText : null,
                      border: const OutlineInputBorder(),
                      suffixIcon: IconButton(
                        onPressed: () {
                          setState(() {
                            _obscurePassword = !_obscurePassword;
                          });
                        },
                        icon: Icon(
                          _obscurePassword
                              ? Icons.visibility_off
                              : Icons.visibility,
                        ),
                      ),
                    ),
                    obscureText: _obscurePassword,
                  ),
                  const SizedBox(height: 20),
                  ElevatedButton(
                    onPressed: () {},
                    child: const Text('Sign In'),
                  ),
                  const SizedBox(height: 10),
                  RichText(
                    text: TextSpan(
                      text: 'Belum punya akun? ',
                      style: const TextStyle(
                        fontSize: 16,
                        color: Colors.deepPurple,
                      ),
                      children: [
                        TextSpan(
                          text: 'Daftar di sini.',
                          style: const TextStyle(
                            color: Colors.blue,
                            decoration: TextDecoration.underline,
                          ),
                          recognizer: TapGestureRecognizer()..onTap = () {},
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}`,
      },
      {
        action: 'BARU',
        file: 'lib/screens/sign_up_screen.dart',
        language: 'dart',
        description: 'Form Sign Up dengan validasi password RegExp dan dispose()',
        code: `import 'package:flutter/material.dart';

class SignUpScreen extends StatefulWidget {
  const SignUpScreen({super.key});

  @override
  State<SignUpScreen> createState() => _SignUpScreenState();
}

class _SignUpScreenState extends State<SignUpScreen> {
  final TextEditingController _nameController = TextEditingController();
  final TextEditingController _usernameController = TextEditingController();
  final TextEditingController _passwordController = TextEditingController();

  String _errorText = '';
  bool _obscurePassword = true;

  void _signUp() {
    final String name = _nameController.text.trim();
    final String username = _usernameController.text.trim();
    final String password = _passwordController.text.trim();

    if (password.length < 8 ||
        !password.contains(RegExp(r'[A-Z]')) ||
        !password.contains(RegExp(r'[a-z]')) ||
        !password.contains(RegExp(r'[0-9]')) ||
        !password.contains(RegExp(r'[!@#$%^&*(),.?":{}|<>]'))) {
      setState(() {
        _errorText =
            'Minimal 8 karakter, kombinasi [A-Z], [a-z], [0-9], [!@#\\$%^&*(),.?":{}|<>]';
      });
      return;
    }

    setState(() {
      _errorText = '';
    });
    debugPrint('Sign Up valid: $name ($username)');
  }

  @override
  void dispose() {
    _nameController.dispose();
    _usernameController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Sign Up')),
      body: Center(
        child: SingleChildScrollView(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Form(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.center,
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  TextFormField(
                    controller: _nameController,
                    decoration: const InputDecoration(
                      labelText: 'Nama',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 20),
                  TextFormField(
                    controller: _usernameController,
                    decoration: const InputDecoration(
                      labelText: 'Nama Pengguna',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 20),
                  TextFormField(
                    controller: _passwordController,
                    decoration: InputDecoration(
                      labelText: 'Kata Sandi',
                      errorText: _errorText.isNotEmpty ? _errorText : null,
                      border: const OutlineInputBorder(),
                      suffixIcon: IconButton(
                        onPressed: () {
                          setState(() {
                            _obscurePassword = !_obscurePassword;
                          });
                        },
                        icon: Icon(
                          _obscurePassword
                              ? Icons.visibility_off
                              : Icons.visibility,
                        ),
                      ),
                    ),
                    obscureText: _obscurePassword,
                  ),
                  const SizedBox(height: 20),
                  ElevatedButton(
                    onPressed: _signUp,
                    child: const Text('Sign Up'),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}`,
      },
    ],
    result: {
      summary: 'Layar `SignInScreen` dan `SignUpScreen` tampil rapi tanpa overflow keyboard dan siap menerima validasi.',
      checks: [
        'AppBar berwarna `deepPurple`, form dapat di-scroll saat keyboard muncul.',
        'Menekan ikon mata pada kolom Kata Sandi menampilkan/menyembunyikan karakter.',
        'Pada `SignUpScreen`, menekan tombol Sign Up dengan password lemah menampilkan pesan kesalahan merah di bawah kolom Kata Sandi.',
      ],
      screenPreview: `┌────────────────────────┐
│ ← Sign Up              │
│ [Nama                ] │
│ [Nama Pengguna       ] │
│ [Kata Sandi •••••  👁 ] │
│ Minimal 8 karakter...  │
│      ( Sign Up )       │
└────────────────────────┘`,
    },
  },

  // ============================================================
  // MODUL 7 — MainScreen (BottomNavigationBar) & Navigasi Detail
  // ============================================================
  {
    id: 7,
    category: 'Tahap 7 • Navigasi & Interaksi',
    badge: 'Modul 7',
    title: 'MainScreen (BottomNavigationBar) & Navigasi Detail',
    subtitle: 'Satukan Home, Search, Favorite, dan Profile dalam BottomNavigationBar serta aktifkan navigasi ke DetailScreen.',
    file: 'lib/main.dart',
    description: `Buat kerangka \`FavoriteScreen\`, pasang \`MainScreen\` dengan \`BottomNavigationBar\` dan daftar \`routes\` di \`main.dart\`, lalu aktifkan klik kartu (\`InkWell\`) serta tombol kembali (\`Navigator.pop\`).`,
    touchedFiles: [
      { action: 'BARU', path: 'lib/screens/favorite_screen.dart', note: 'Kerangka awal StatefulWidget untuk tab Favorite (dilengkapi di Modul 9)' },
      { action: 'UBAH', path: 'lib/main.dart', note: 'Pasang MainScreen, BottomNavigationBar 4 tab, initialRoute, dan routes' },
      { action: 'UBAH', path: 'lib/widgets/item_card.dart', note: 'Bungkus Card dengan InkWell -> Navigator.push ke DetailScreen' },
      { action: 'UBAH', path: 'lib/screens/detail_screen.dart', note: 'Isi onPressed tombol back dengan Navigator.pop(context)' },
    ],
    conceptsTitle: 'Langkah Pengerjaan',
    concepts: [
      {
        id: 'm7-fav-stub',
        title: '1. Buat Kerangka Awal FavoriteScreen',
        action: 'BARU',
        file: 'lib/screens/favorite_screen.dart',
        location: 'Buat file baru di lib/screens/ (diisi penuh di Modul 9)',
        text: `Buat \`FavoriteScreen\` sebagai \`StatefulWidget\` sementara agar daftar halaman di \`MainScreen\` tidak memicu error import.`,
        language: 'dart',
        codeTitle: 'lib/screens/favorite_screen.dart (Kerangka)',
        code: `import 'package:flutter/material.dart';

class FavoriteScreen extends StatefulWidget {
  const FavoriteScreen({super.key});

  @override
  State<FavoriteScreen> createState() => _FavoriteScreenState();
}

class _FavoriteScreenState extends State<FavoriteScreen> {
  @override
  Widget build(BuildContext context) {
    return const Scaffold(
      body: Center(child: Text('Halaman Favorit')),
    );
  }
}`,
      },
      {
        id: 'm7-mainscreen',
        title: '2. Pasang MainScreen, BottomNavigationBar & Routes',
        action: 'UBAH',
        file: 'lib/main.dart',
        location: 'Ganti home di MyApp menjadi MainScreen() dan tambah class MainScreen di bawah MyApp',
        text: `Tambahkan \`initialRoute: '/'\` dan peta \`routes\` di \`MaterialApp\` untuk \`'/homescreen'\`, \`'/signin'\`, dan \`'/signup'\`. Lalu buat \`MainScreen\` yang memelihara \`_currentIndex\` untuk berpindah antar 4 layar utama.`,
        highlightNote: 'Baris hijau: daftar _children 4 tab, routes di MyApp, dan onTap setState',
        highlightLines: [11, 12, 13, 14, 15, 29, 30, 31, 32, 33, 34, 42, 43, 44],
        language: 'dart',
        codeTitle: 'Routes & MainScreen di lib/main.dart',
        code: `// Di dalam build() MyApp:
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'Wisata Candi',
      theme: ThemeData(
        appBarTheme: const AppBarTheme(
          iconTheme: IconThemeData(color: Colors.deepPurple),
          titleTextStyle: TextStyle(color: Colors.deepPurple, fontSize: 20, fontWeight: FontWeight.bold),
        ),
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple)
            .copyWith(primary: Colors.deepPurple, surface: Colors.deepPurple[50]),
        useMaterial3: true,
      ),
      home: const MainScreen(),
      initialRoute: '/',
      routes: {
        '/homescreen': (context) => const HomeScreen(),
        '/signin': (context) => const SignInScreen(),
        '/signup': (context) => const SignUpScreen(),
      },
    );

// Di bawah class MyApp:
class MainScreen extends StatefulWidget {
  const MainScreen({super.key});

  @override
  State<MainScreen> createState() => _MainScreenState();
}

class _MainScreenState extends State<MainScreen> {
  int _currentIndex = 0;
  final List<Widget> _children = const [
    HomeScreen(),
    SearchScreen(),
    FavoriteScreen(),
    ProfileScreen(),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: _children[_currentIndex],
      bottomNavigationBar: Theme(
        data: Theme.of(context).copyWith(canvasColor: Colors.deepPurple[50]),
        child: BottomNavigationBar(
          currentIndex: _currentIndex,
          onTap: (index) {
            setState(() {
              _currentIndex = index;
            });
          },
          items: const [
            BottomNavigationBarItem(icon: Icon(Icons.home, color: Colors.deepPurple), label: 'Home'),
            BottomNavigationBarItem(icon: Icon(Icons.search, color: Colors.deepPurple), label: 'Search'),
            BottomNavigationBarItem(icon: Icon(Icons.favorite, color: Colors.deepPurple), label: 'Favorite'),
            BottomNavigationBarItem(icon: Icon(Icons.person, color: Colors.deepPurple), label: 'Profile'),
          ],
          selectedItemColor: Colors.deepPurple,
          unselectedItemColor: Colors.deepPurple[100],
          showUnselectedLabels: true,
        ),
      ),
    );
  }
}`,
      },
      {
        id: 'm7-inkwell-back',
        title: '3. Aktifkan Routing ItemCard -> DetailScreen & Tombol Back',
        action: 'UBAH',
        file: 'lib/widgets/item_card.dart & lib/screens/detail_screen.dart',
        location: '1) ItemCard.build() bungkus Card dengan InkWell  2) DetailScreen pada IconButton panah kembali',
        text: `\`InkWell\` memberi efek riak (*ink splash*) Material saat kartu diketuk dan mengeksekusi \`Navigator.push\`. Di \`DetailScreen\`, isi tombol kembali dengan \`Navigator.pop(context)\`.`,
        highlightNote: 'Baris hijau: InkWell di item_card.dart dan Navigator.pop di detail_screen.dart',
        highlightLines: [2, 3, 4, 5, 6, 7, 8, 9, 15, 16, 17],
        language: 'dart',
        codeTitle: 'item_card.dart & detail_screen.dart',
        code: `// 1. Di lib/widgets/item_card.dart -> ganti return Card(...) dengan:
return InkWell(
  onTap: () {
    Navigator.push(
      context,
      MaterialPageRoute(builder: (context) => DetailScreen(candi: candi)),
    );
  },
  child: Card(
    // ... isi Card tetap sama
  ),
);

// 2. Di lib/screens/detail_screen.dart -> pada tombol back kustom:
child: IconButton(
  onPressed: () {
    Navigator.pop(context);
  },
  icon: const Icon(Icons.arrow_back),
),`,
      },
    ],
    files: [
      {
        action: 'UBAH',
        file: 'lib/main.dart',
        language: 'dart',
        description: 'MainScreen, BottomNavigationBar 4 tab, dan routes',
        code: `import 'package:flutter/material.dart';
import 'package:wisata_candi/screens/favorite_screen.dart';
import 'package:wisata_candi/screens/home_screen.dart';
import 'package:wisata_candi/screens/profile_screen.dart';
import 'package:wisata_candi/screens/search_screen.dart';
import 'package:wisata_candi/screens/sign_in_screen.dart';
import 'package:wisata_candi/screens/sign_up_screen.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'Wisata Candi',
      theme: ThemeData(
        appBarTheme: const AppBarTheme(
          iconTheme: IconThemeData(color: Colors.deepPurple),
          titleTextStyle: TextStyle(
            color: Colors.deepPurple,
            fontSize: 20,
            fontWeight: FontWeight.bold,
          ),
        ),
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple)
            .copyWith(primary: Colors.deepPurple, surface: Colors.deepPurple[50]),
        useMaterial3: true,
      ),
      home: const MainScreen(),
      initialRoute: '/',
      routes: {
        '/homescreen': (context) => const HomeScreen(),
        '/signin': (context) => const SignInScreen(),
        '/signup': (context) => const SignUpScreen(),
      },
    );
  }
}

class MainScreen extends StatefulWidget {
  const MainScreen({super.key});

  @override
  State<MainScreen> createState() => _MainScreenState();
}

class _MainScreenState extends State<MainScreen> {
  int _currentIndex = 0;
  final List<Widget> _children = const [
    HomeScreen(),
    SearchScreen(),
    FavoriteScreen(),
    ProfileScreen(),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: _children[_currentIndex],
      bottomNavigationBar: Theme(
        data: Theme.of(context).copyWith(canvasColor: Colors.deepPurple[50]),
        child: BottomNavigationBar(
          currentIndex: _currentIndex,
          onTap: (index) {
            setState(() {
              _currentIndex = index;
            });
          },
          items: const [
            BottomNavigationBarItem(
              icon: Icon(Icons.home, color: Colors.deepPurple),
              label: 'Home',
            ),
            BottomNavigationBarItem(
              icon: Icon(Icons.search, color: Colors.deepPurple),
              label: 'Search',
            ),
            BottomNavigationBarItem(
              icon: Icon(Icons.favorite, color: Colors.deepPurple),
              label: 'Favorite',
            ),
            BottomNavigationBarItem(
              icon: Icon(Icons.person, color: Colors.deepPurple),
              label: 'Profile',
            ),
          ],
          selectedItemColor: Colors.deepPurple,
          unselectedItemColor: Colors.deepPurple[100],
          showUnselectedLabels: true,
        ),
      ),
    );
  }
}`,
      },
      {
        action: 'UBAH',
        file: 'lib/widgets/item_card.dart',
        language: 'dart',
        description: 'ItemCard lengkap dengan InkWell ke DetailScreen',
        code: `import 'package:flutter/material.dart';
import 'package:wisata_candi/models/candi.dart';
import 'package:wisata_candi/screens/detail_screen.dart';

class ItemCard extends StatelessWidget {
  final Candi candi;

  const ItemCard({super.key, required this.candi});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: () {
        Navigator.push(
          context,
          MaterialPageRoute(builder: (context) => DetailScreen(candi: candi)),
        );
      },
      child: Card(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(15)),
        margin: const EdgeInsets.all(4),
        elevation: 1,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              child: ClipRRect(
                borderRadius: BorderRadius.circular(15),
                child: Image.asset(
                  candi.imageAsset,
                  width: double.infinity,
                  fit: BoxFit.cover,
                ),
              ),
            ),
            Padding(
              padding: const EdgeInsets.only(left: 16, top: 8),
              child: Text(
                candi.name,
                style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
              ),
            ),
            Padding(
              padding: const EdgeInsets.only(left: 16, bottom: 8),
              child: Text(candi.type, style: const TextStyle(fontSize: 12)),
            ),
          ],
        ),
      ),
    );
  }
}`,
      },
    ],
    result: {
      summary: 'Aplikasi Wisata Candi kini terhubung oleh bilah navigasi bawah (`BottomNavigationBar`) 4 tab.',
      checks: [
        'Mengetuk tab Home, Search, Favorite, dan Profile berpindah antar layar dengan mulus.',
        'Mengetuk kartu candi di Home memunculkan efek ripple `InkWell` dan membuka `DetailScreen`.',
        'Tombol panah kembali (`←`) di pojok kiri atas `DetailScreen` mengembalikan pengguna ke layar sebelumnya.',
      ],
      screenPreview: `┌────────────────────────┐
│ HomeScreen             │
│ [Borobudur] ──tap──►   │  DetailScreen
│   DetailScreen (←) ──► │  (kembali)
├────────────────────────┤
│ 🏠   🔍    ❤    👤    │
│ Home Search Fav  Prof  │
└────────────────────────┘`,
    },
  },

  // ============================================================
  // MODUL 8 — Otentikasi Lokal: SharedPreferences & Enkripsi AES
  // ============================================================
  {
    id: 8,
    category: 'Tahap 8 • Penyimpanan Lokal & Keamanan',
    badge: 'Modul 8',
    title: 'SharedPreferences & Enkripsi AES pada Akun',
    subtitle: 'Enkripsi kredensial saat Sign Up, verifikasi dekripsi saat Sign In, dan tampilkan/edit profil dari SharedPreferences.',
    file: 'lib/screens/sign_up_screen.dart',
    description: `Hubungkan alur **Profile → Sign In → Sign Up** secara nyata menggunakan \`shared_preferences\` dan paket \`encrypt\` (AES), sehingga data akun aman tersimpan di penyimpanan lokal perangkat.`,
    touchedFiles: [
      { action: 'KONFIG', path: 'pubspec.yaml', note: 'Tambahkan shared_preferences dan encrypt' },
      { action: 'UBAH', path: 'lib/screens/sign_up_screen.dart', note: 'Enkripsi AES name, username, password + key & iv ke SharedPreferences' },
      { action: 'UBAH', path: 'lib/screens/sign_in_screen.dart', note: 'Dekripsi data dari SharedPreferences dan simpan flag isSignedIn' },
      { action: 'UBAH', path: 'lib/screens/profile_screen.dart', note: 'Muat data terdekripsi, hubungkan signIn ke /signin, lengkapi signOut & editFullName' },
    ],
    commandsTitle: 'Pasang Paket SharedPreferences & Encrypt',
    commands: `flutter pub add shared_preferences encrypt`,
    conceptsTitle: 'Langkah Pengerjaan',
    concepts: [
      {
        id: 'm8-signup',
        title: '1. Enkripsi Data Sign Up ke SharedPreferences',
        action: 'UBAH',
        file: 'lib/screens/sign_up_screen.dart',
        location: 'Impor paket di atas file, lalu modifikasi _signUp() menjadi async',
        text: `Setelah password lolos validasi \`RegExp\`, buat \`key\` dan \`iv\`, enkripsi \`name\`, \`username\`, dan \`password\` memakai AES, lalu simpan ke \`SharedPreferences\` dalam format \`.base64\`. Wajib ikut menyimpan \`key\` dan \`iv\` agar bisa didekripsi saat Sign In.`,
        highlightNote: 'Baris hijau: enkripsi AES + penyimpanan key/iv + navigasi pushReplacementNamed ke /signin',
        highlightLines: [1, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 22, 23],
        language: 'dart',
        codeTitle: 'Modifikasi _signUp() di sign_up_screen.dart',
        code: `// Tambahkan di bagian atas file:
import 'package:encrypt/encrypt.dart' as encrypt;
import 'package:shared_preferences/shared_preferences.dart';

// Di dalam _signUp() async, tepat setelah blok if validasi password:
final SharedPreferences prefs = await SharedPreferences.getInstance();

if (name.isNotEmpty && username.isNotEmpty && password.isNotEmpty) {
  final encrypt.Key key = encrypt.Key.fromLength(32);
  final iv = encrypt.IV.fromLength(16);

  final encrypter = encrypt.Encrypter(encrypt.AES(key));
  final encryptedName = encrypter.encrypt(name, iv: iv);
  final encryptedUsername = encrypter.encrypt(username, iv: iv);
  final encryptedPassword = encrypter.encrypt(password, iv: iv);

  await prefs.setString('fullname', encryptedName.base64);
  await prefs.setString('username', encryptedUsername.base64);
  await prefs.setString('password', encryptedPassword.base64);
  await prefs.setString('key', key.base64);
  await prefs.setString('iv', iv.base64);

  if (mounted) {
    Navigator.pushReplacementNamed(context, '/signin');
  }
}`,
        calloutType: 'warning',
        calloutTitle: 'Key dan IV wajib disimpan',
        callout: `Jika \`key\` dan \`iv\` tidak disimpan ke \`SharedPreferences\`, proses dekripsi di \`SignInScreen\` akan menghasilkan teks acak atau error karena kunci berbeda.`,
      },
      {
        id: 'm8-signin',
        title: '2. Dekripsi & Verifikasi Login di SignInScreen',
        action: 'UBAH',
        file: 'lib/screens/sign_in_screen.dart',
        location: 'Tambahkan _retrieveAndDecryptDataFromPrefs & _signIn() di _SignInScreenState; hubungkan ke ElevatedButton & RichText',
        text: `Ambil \`username\`, \`password\`, \`key\`, dan \`iv\` dari \`SharedPreferences\`, dekripsi dengan \`decrypt64\`, lalu cocokkan dengan input pengguna. Jika cocok, simpan \`isSignedIn = true\`, bersihkan stack navigasi (\`popUntil\`), dan arahkan ke \`'/'\`. Jangan lupa isi \`onTap\` \`RichText\` dengan \`Navigator.pushNamed(context, '/signup')\`.`,
        highlightNote: 'Baris hijau: dekripsi Base64, simpan isSignedIn, popUntil, dan navigasi ke /',
        highlightLines: [11, 12, 14, 15, 16, 42, 43, 44, 46, 48],
        language: 'dart',
        codeTitle: '_retrieveAndDecryptDataFromPrefs & _signIn() di sign_in_screen.dart',
        code: `Future<Map<String, String>> _retrieveAndDecryptDataFromPrefs(
  SharedPreferences prefs,
) async {
  final encryptedUsername = prefs.getString('username') ?? '';
  final encryptedPassword = prefs.getString('password') ?? '';
  final keyString = prefs.getString('key') ?? '';
  final ivString = prefs.getString('iv') ?? '';

  if (encryptedUsername.isEmpty || keyString.isEmpty || ivString.isEmpty) {
    return {};
  }

  final encrypt.Key key = encrypt.Key.fromBase64(keyString);
  final iv = encrypt.IV.fromBase64(ivString);
  final encrypter = encrypt.Encrypter(encrypt.AES(key));

  return {
    'username': encrypter.decrypt64(encryptedUsername, iv: iv),
    'password': encrypter.decrypt64(encryptedPassword, iv: iv),
  };
}

void _signIn() async {
  final SharedPreferences prefs = await SharedPreferences.getInstance();
  final String enteredUsername = _usernameController.text.trim();
  final String enteredPassword = _passwordController.text.trim();

  if (enteredUsername.isEmpty || enteredPassword.isEmpty) {
    setState(() => _errorText = 'Nama pengguna dan kata sandi harus diisi.');
    return;
  }

  final data = await _retrieveAndDecryptDataFromPrefs(prefs);
  if (data.isEmpty) {
    setState(() => _errorText = 'Pengguna belum terdaftar. Silakan daftar terlebih dahulu.');
    return;
  }

  if (enteredUsername == data['username'] && enteredPassword == data['password']) {
    await prefs.setBool('isSignedIn', true);
    setState(() {
      _errorText = '';
      _isSignedIn = true;
    });
    if (!mounted) return;
    Navigator.of(context).popUntil((route) => route.isFirst);
    Navigator.pushReplacementNamed(context, '/');
  } else {
    setState(() => _errorText = 'Nama pengguna atau kata sandi salah.');
  }
}`,
      },
      {
        id: 'm8-profile',
        title: '3. Hubungkan ProfileScreen (Muat Data, Edit Nama & Sign Out)',
        action: 'UBAH',
        file: 'lib/screens/profile_screen.dart',
        location: 'Di dalam _ProfileScreenState: tambah initState() + _loadUserData(), serta perbarui signIn(), signOut(), dan editFullName()',
        text: `Hapus data dummy \`'budi'\`. Saat \`ProfileScreen\` dibuka (\`initState\`), baca status \`isSignedIn\`, dekripsi \`fullname\` dan \`username\`, serta hitung jumlah candi favorit dari \`SharedPreferences\`. Ubah \`signIn()\` menjadi navigasi ke \`'/signin'\`.`,
        highlightNote: 'Baris hijau: _loadUserData() memuat data terdekripsi & hitungan favorit; signOut() mereset kredensial',
        highlightLines: [2, 3, 21, 22, 23, 35, 36, 48, 49, 50],
        language: 'dart',
        codeTitle: 'Method di _ProfileScreenState (profile_screen.dart)',
        code: `@override
void initState() {
  super.initState();
  _loadUserData();
}

Future<void> _loadUserData() async {
  final prefs = await SharedPreferences.getInstance();
  final signedIn = prefs.getBool('isSignedIn') ?? false;
  if (!signedIn) {
    setState(() => isSignedIn = false);
    return;
  }

  final encFull = prefs.getString('fullname') ?? '';
  final encUser = prefs.getString('username') ?? '';
  final keyStr = prefs.getString('key') ?? '';
  final ivStr = prefs.getString('iv') ?? '';

  String decFull = '';
  String decUser = '';
  if (keyStr.isNotEmpty && ivStr.isNotEmpty && encUser.isNotEmpty) {
    final encrypter = encrypt.Encrypter(encrypt.AES(encrypt.Key.fromBase64(keyStr)));
    final iv = encrypt.IV.fromBase64(ivStr);
    if (encFull.isNotEmpty) decFull = encrypter.decrypt64(encFull, iv: iv);
    decUser = encrypter.decrypt64(encUser, iv: iv);
  }

  int favCount = 0;
  for (final candi in candiList) {
    if (prefs.getBool('favorite_\${candi.name}') ?? false) favCount++;
  }

  setState(() {
    isSignedIn = true;
    fullName = decFull;
    userName = decUser;
    favoriteCandiCount = favCount;
  });
}

void signIn() {
  Navigator.pushNamed(context, '/signin');
}

Future<void> signOut() async {
  final prefs = await SharedPreferences.getInstance();
  await prefs.setBool('isSignedIn', false);
  await prefs.setString('fullname', '');
  await prefs.setString('username', '');
  await prefs.setString('password', '');
  setState(() {
    isSignedIn = false;
    fullName = '';
    userName = '';
    favoriteCandiCount = 0;
  });
}`,
      },
    ],
    files: [
      {
        action: 'UBAH',
        file: 'lib/screens/sign_up_screen.dart',
        language: 'dart',
        description: 'SignUpScreen lengkap dengan validasi RegExp + enkripsi AES + SharedPreferences',
        code: `import 'package:encrypt/encrypt.dart' as encrypt;
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

class SignUpScreen extends StatefulWidget {
  const SignUpScreen({super.key});

  @override
  State<SignUpScreen> createState() => _SignUpScreenState();
}

class _SignUpScreenState extends State<SignUpScreen> {
  final TextEditingController _nameController = TextEditingController();
  final TextEditingController _usernameController = TextEditingController();
  final TextEditingController _passwordController = TextEditingController();

  String _errorText = '';
  bool _obscurePassword = true;

  void _signUp() async {
    final SharedPreferences prefs = await SharedPreferences.getInstance();
    final String name = _nameController.text.trim();
    final String username = _usernameController.text.trim();
    final String password = _passwordController.text.trim();

    if (password.length < 8 ||
        !password.contains(RegExp(r'[A-Z]')) ||
        !password.contains(RegExp(r'[a-z]')) ||
        !password.contains(RegExp(r'[0-9]')) ||
        !password.contains(RegExp(r'[!@#$%^&*(),.?":{}|<>]'))) {
      setState(() {
        _errorText =
            'Minimal 8 karakter, kombinasi [A-Z], [a-z], [0-9], [!@#\\$%^&*(),.?":{}|<>]';
      });
      return;
    }

    if (name.isNotEmpty && username.isNotEmpty && password.isNotEmpty) {
      final encrypt.Key key = encrypt.Key.fromLength(32);
      final iv = encrypt.IV.fromLength(16);

      final encrypter = encrypt.Encrypter(encrypt.AES(key));
      final encryptedName = encrypter.encrypt(name, iv: iv);
      final encryptedUsername = encrypter.encrypt(username, iv: iv);
      final encryptedPassword = encrypter.encrypt(password, iv: iv);

      await prefs.setString('fullname', encryptedName.base64);
      await prefs.setString('username', encryptedUsername.base64);
      await prefs.setString('password', encryptedPassword.base64);
      await prefs.setString('key', key.base64);
      await prefs.setString('iv', iv.base64);

      if (mounted) {
        Navigator.pushReplacementNamed(context, '/signin');
      }
    }
  }

  @override
  void dispose() {
    _nameController.dispose();
    _usernameController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Sign Up')),
      body: Center(
        child: SingleChildScrollView(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Form(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.center,
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  TextFormField(
                    controller: _nameController,
                    decoration: const InputDecoration(
                      labelText: 'Nama',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 20),
                  TextFormField(
                    controller: _usernameController,
                    decoration: const InputDecoration(
                      labelText: 'Nama Pengguna',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 20),
                  TextFormField(
                    controller: _passwordController,
                    decoration: InputDecoration(
                      labelText: 'Kata Sandi',
                      errorText: _errorText.isNotEmpty ? _errorText : null,
                      border: const OutlineInputBorder(),
                      suffixIcon: IconButton(
                        onPressed: () {
                          setState(() {
                            _obscurePassword = !_obscurePassword;
                          });
                        },
                        icon: Icon(
                          _obscurePassword
                              ? Icons.visibility_off
                              : Icons.visibility,
                        ),
                      ),
                    ),
                    obscureText: _obscurePassword,
                  ),
                  const SizedBox(height: 20),
                  ElevatedButton(
                    onPressed: _signUp,
                    child: const Text('Sign Up'),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}`,
      },
      {
        action: 'UBAH',
        file: 'lib/screens/sign_in_screen.dart',
        language: 'dart',
        description: 'SignInScreen lengkap dengan dekripsi SharedPreferences & navigasi ke /signup',
        code: `import 'package:encrypt/encrypt.dart' as encrypt;
import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

class SignInScreen extends StatefulWidget {
  const SignInScreen({super.key});

  @override
  State<SignInScreen> createState() => _SignInScreenState();
}

class _SignInScreenState extends State<SignInScreen> {
  final TextEditingController _usernameController = TextEditingController();
  final TextEditingController _passwordController = TextEditingController();

  String _errorText = '';
  bool _isSignedIn = false;
  bool _obscurePassword = true;

  Future<Map<String, String>> _retrieveAndDecryptDataFromPrefs(
    SharedPreferences prefs,
  ) async {
    final encryptedUsername = prefs.getString('username') ?? '';
    final encryptedPassword = prefs.getString('password') ?? '';
    final keyString = prefs.getString('key') ?? '';
    final ivString = prefs.getString('iv') ?? '';

    if (encryptedUsername.isEmpty || keyString.isEmpty || ivString.isEmpty) {
      return {};
    }

    final encrypt.Key key = encrypt.Key.fromBase64(keyString);
    final iv = encrypt.IV.fromBase64(ivString);
    final encrypter = encrypt.Encrypter(encrypt.AES(key));

    return {
      'username': encrypter.decrypt64(encryptedUsername, iv: iv),
      'password': encrypter.decrypt64(encryptedPassword, iv: iv),
    };
  }

  void _signIn() async {
    final SharedPreferences prefs = await SharedPreferences.getInstance();
    final String enteredUsername = _usernameController.text.trim();
    final String enteredPassword = _passwordController.text.trim();

    if (enteredUsername.isEmpty || enteredPassword.isEmpty) {
      setState(() => _errorText = 'Nama pengguna dan kata sandi harus diisi.');
      return;
    }

    final data = await _retrieveAndDecryptDataFromPrefs(prefs);
    if (data.isEmpty) {
      setState(() {
        _errorText = 'Pengguna belum terdaftar. Silakan daftar terlebih dahulu.';
      });
      return;
    }

    if (enteredUsername == data['username'] &&
        enteredPassword == data['password']) {
      await prefs.setBool('isSignedIn', true);
      setState(() {
        _errorText = '';
        _isSignedIn = true;
      });
      if (!mounted) return;
      Navigator.of(context).popUntil((route) => route.isFirst);
      Navigator.pushReplacementNamed(context, '/');
    } else {
      setState(() => _errorText = 'Nama pengguna atau kata sandi salah.');
    }
  }

  @override
  void dispose() {
    _usernameController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Sign In')),
      body: Center(
        child: SingleChildScrollView(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Form(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                crossAxisAlignment: CrossAxisAlignment.center,
                children: [
                  TextFormField(
                    controller: _usernameController,
                    decoration: const InputDecoration(
                      labelText: 'Nama Pengguna',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 20),
                  TextFormField(
                    controller: _passwordController,
                    decoration: InputDecoration(
                      labelText: 'Kata Sandi',
                      errorText: _errorText.isNotEmpty ? _errorText : null,
                      border: const OutlineInputBorder(),
                      suffixIcon: IconButton(
                        onPressed: () {
                          setState(() {
                            _obscurePassword = !_obscurePassword;
                          });
                        },
                        icon: Icon(
                          _obscurePassword
                              ? Icons.visibility_off
                              : Icons.visibility,
                        ),
                      ),
                    ),
                    obscureText: _obscurePassword,
                  ),
                  const SizedBox(height: 20),
                  ElevatedButton(
                    onPressed: _signIn,
                    child: const Text('Sign In'),
                  ),
                  const SizedBox(height: 10),
                  RichText(
                    text: TextSpan(
                      text: 'Belum punya akun? ',
                      style: const TextStyle(
                        fontSize: 16,
                        color: Colors.deepPurple,
                      ),
                      children: [
                        TextSpan(
                          text: 'Daftar di sini.',
                          style: const TextStyle(
                            color: Colors.blue,
                            decoration: TextDecoration.underline,
                          ),
                          recognizer: TapGestureRecognizer()
                            ..onTap = () {
                              Navigator.pushNamed(context, '/signup');
                            },
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}`,
      },
      {
        action: 'UBAH',
        file: 'lib/screens/profile_screen.dart',
        language: 'dart',
        description: 'ProfileScreen lengkap membaca SharedPreferences, editFullName terenkripsi, & signOut',
        code: `import 'package:encrypt/encrypt.dart' as encrypt;
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:wisata_candi/data/candi_data.dart';
import 'package:wisata_candi/widgets/profile_info_item.dart';

class ProfileScreen extends StatefulWidget {
  const ProfileScreen({super.key});

  @override
  State<ProfileScreen> createState() => _ProfileScreenState();
}

class _ProfileScreenState extends State<ProfileScreen> {
  bool isSignedIn = false;
  String fullName = '';
  String userName = '';
  int favoriteCandiCount = 0;

  @override
  void initState() {
    super.initState();
    _loadUserData();
  }

  Future<void> _loadUserData() async {
    final prefs = await SharedPreferences.getInstance();
    final signedIn = prefs.getBool('isSignedIn') ?? false;
    if (!signedIn) {
      setState(() {
        isSignedIn = false;
        fullName = '';
        userName = '';
        favoriteCandiCount = 0;
      });
      return;
    }

    final encFull = prefs.getString('fullname') ?? '';
    final encUser = prefs.getString('username') ?? '';
    final keyStr = prefs.getString('key') ?? '';
    final ivStr = prefs.getString('iv') ?? '';

    String decFull = '';
    String decUser = '';
    if (keyStr.isNotEmpty && ivStr.isNotEmpty && encUser.isNotEmpty) {
      final encrypter = encrypt.Encrypter(
        encrypt.AES(encrypt.Key.fromBase64(keyStr)),
      );
      final iv = encrypt.IV.fromBase64(ivStr);
      if (encFull.isNotEmpty) decFull = encrypter.decrypt64(encFull, iv: iv);
      decUser = encrypter.decrypt64(encUser, iv: iv);
    }

    int favCount = 0;
    for (final candi in candiList) {
      if (prefs.getBool('favorite_\${candi.name}') ?? false) favCount++;
    }

    setState(() {
      isSignedIn = true;
      fullName = decFull;
      userName = decUser;
      favoriteCandiCount = favCount;
    });
  }

  void signIn() {
    Navigator.pushNamed(context, '/signin');
  }

  Future<void> signOut() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool('isSignedIn', false);
    await prefs.setString('fullname', '');
    await prefs.setString('username', '');
    await prefs.setString('password', '');
    setState(() {
      isSignedIn = false;
      fullName = '';
      userName = '';
      favoriteCandiCount = 0;
    });
  }

  Future<void> _editFullName() async {
    final controller = TextEditingController(text: fullName);
    final newName = await showDialog<String>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Ubah Nama Lengkap'),
        content: TextField(controller: controller),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Batal'),
          ),
          TextButton(
            onPressed: () => Navigator.pop(context, controller.text.trim()),
            child: const Text('Simpan'),
          ),
        ],
      ),
    );

    if (newName == null || newName.isEmpty) return;

    final prefs = await SharedPreferences.getInstance();
    final keyStr = prefs.getString('key') ?? '';
    final ivStr = prefs.getString('iv') ?? '';
    if (keyStr.isNotEmpty && ivStr.isNotEmpty) {
      final encrypter = encrypt.Encrypter(
        encrypt.AES(encrypt.Key.fromBase64(keyStr)),
      );
      final iv = encrypt.IV.fromBase64(ivStr);
      await prefs.setString('fullname', encrypter.encrypt(newName, iv: iv).base64);
      setState(() => fullName = newName);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Stack(
        children: [
          Container(
            height: 200,
            width: double.infinity,
            color: Colors.deepPurple,
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: Column(
              children: [
                Align(
                  alignment: Alignment.topCenter,
                  child: Padding(
                    padding: const EdgeInsets.only(top: 200 - 50),
                    child: Stack(
                      alignment: Alignment.bottomRight,
                      children: [
                        Container(
                          decoration: BoxDecoration(
                            border: Border.all(
                              color: Colors.deepPurple,
                              width: 2,
                            ),
                            shape: BoxShape.circle,
                          ),
                          child: const CircleAvatar(
                            radius: 50,
                            backgroundImage: AssetImage(
                              'images/placeholder_image.png',
                            ),
                          ),
                        ),
                        if (isSignedIn)
                          IconButton(
                            onPressed: () {},
                            icon: Icon(
                              Icons.camera_alt,
                              color: Colors.deepPurple[50],
                            ),
                          ),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 20),
                Divider(color: Colors.deepPurple[100]),
                const SizedBox(height: 4),
                ProfileInfoItem(
                  icon: Icons.lock,
                  label: 'Pengguna',
                  value: userName,
                  iconColor: Colors.amber,
                ),
                const SizedBox(height: 4),
                Divider(color: Colors.deepPurple[100]),
                const SizedBox(height: 4),
                ProfileInfoItem(
                  icon: Icons.person,
                  label: 'Nama',
                  value: fullName,
                  showEditIcon: isSignedIn,
                  onEditPressed: _editFullName,
                  iconColor: Colors.blue,
                ),
                const SizedBox(height: 4),
                Divider(color: Colors.deepPurple[100]),
                const SizedBox(height: 4),
                ProfileInfoItem(
                  icon: Icons.favorite,
                  label: 'Favorit',
                  value: favoriteCandiCount > 0 ? '$favoriteCandiCount' : '',
                  iconColor: Colors.red,
                ),
                const SizedBox(height: 4),
                Divider(color: Colors.deepPurple[100]),
                const SizedBox(height: 20),
                isSignedIn
                    ? TextButton(
                        onPressed: signOut,
                        child: const Text('Sign Out'),
                      )
                    : TextButton(
                        onPressed: signIn,
                        child: const Text('Sign In'),
                      ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}`,
      },
    ],
    result: {
      summary: 'Alur registrasi, login, dan profil tersambung ke `SharedPreferences` dengan enkripsi AES.',
      checks: [
        'Buka tab **Profile** → tekan **Sign In** → tekan *"Daftar di sini."* untuk membuka **Sign Up**.',
        'Daftar akun baru dengan nama, username, dan password sesuai ketentuan `RegExp` → otomatis diarahkan ke **Sign In**.',
        'Login dengan akun tersebut → kembali ke layar utama dan tab **Profile** langsung menampilkan nama lengkap serta username hasil dekripsi.',
        'Menekan ikon pensil pada baris Nama memungkinkan edit nama lengkap secara persisten; menekan **Sign Out** menghapus status login.',
      ],
      screenPreview: `Profile (Sign In) ──► SignInScreen ──► SignUpScreen
     ▲                                      │
     └──── login cocok (AES decrypt) ◄──────┘
           (SharedPreferences: isSignedIn=true)`,
    },
  },

  // ============================================================
  // MODUL 9 — Fitur Favorit Persisten (DetailScreen & FavoriteScreen)
  // ============================================================
  {
    id: 9,
    category: 'Tahap 9 • Fitur Favorit',
    badge: 'Modul 9',
    title: 'Favorit Persisten: DetailScreen & FavoriteScreen',
    subtitle: 'Simpan status favorit candi per item ke SharedPreferences dan tampilkan daftarnya di FavoriteScreen.',
    file: 'lib/screens/favorite_screen.dart',
    description: `Ubah \`DetailScreen\` menjadi \`StatefulWidget\` untuk menyimpan status favorit ke \`SharedPreferences\`, lalu lengkapi \`FavoriteScreen\` agar menampilkan seluruh candi yang sudah difavoritkan.`,
    touchedFiles: [
      { action: 'UBAH', path: 'lib/screens/detail_screen.dart', note: 'Konversi ke StatefulWidget + _checkSignInStatus, _loadFavoriteStatus, _toggleFavorite' },
      { action: 'UBAH', path: 'lib/screens/favorite_screen.dart', note: 'Muat daftar candi favorit dari SharedPreferences dalam GridView 2 kolom' },
    ],
    conceptsTitle: 'Langkah Pengerjaan',
    concepts: [
      {
        id: 'm9-detail-stateful',
        title: '1. Konversi DetailScreen ke StatefulWidget & Cek Status',
        action: 'UBAH',
        file: 'lib/screens/detail_screen.dart',
        location: 'Klik kanan DetailScreen -> Convert to StatefulWidget, lalu tambah method di _DetailScreenState',
        text: `Tambahkan \`isFavorite\` dan \`isSignedIn\`. Saat \`initState()\` dipanggil, cek kedua status dari \`SharedPreferences\` dengan key \`'isSignedIn'\` dan \`'favorite_\${widget.candi.name}'\`.`,
        highlightNote: 'Baris hijau: inisialisasi _checkSignInStatus & _loadFavoriteStatus di initState()',
        highlightLines: [6, 7, 8, 12, 19, 27, 28, 29, 30, 31],
        language: 'dart',
        codeTitle: 'State & _toggleFavorite di detail_screen.dart',
        code: `bool isFavorite = false;
bool isSignedIn = false;

@override
void initState() {
  super.initState();
  _checkSignInStatus();
  _loadFavoriteStatus();
}

void _checkSignInStatus() async {
  SharedPreferences prefs = await SharedPreferences.getInstance();
  bool signedIn = prefs.getBool('isSignedIn') ?? false;
  setState(() => isSignedIn = signedIn);
}

void _loadFavoriteStatus() async {
  SharedPreferences prefs = await SharedPreferences.getInstance();
  bool favorite = prefs.getBool('favorite_\${widget.candi.name}') ?? false;
  setState(() => isFavorite = favorite);
}

Future<void> _toggleFavorite() async {
  SharedPreferences prefs = await SharedPreferences.getInstance();
  if (!isSignedIn) {
    if (mounted) Navigator.pushReplacementNamed(context, '/signin');
    return;
  }

  bool favoriteStatus = !isFavorite;
  await prefs.setBool('favorite_\${widget.candi.name}', favoriteStatus);
  setState(() => isFavorite = favoriteStatus);
}`,
      },
      {
        id: 'm9-detail-icon',
        title: '2. Hubungkan Tombol Hati pada DetailScreen',
        action: 'UBAH',
        file: 'lib/screens/detail_screen.dart',
        location: 'Di dalam build() pada Row Info Atas (sebelah Text(widget.candi.name))',
        text: `Karena sudah menjadi \`StatefulWidget\`, ubah referensi \`candi.\` di \`build()\` menjadi \`widget.candi.\`, lalu pasang \`_toggleFavorite\` pada ikon hati.`,
        highlightLines: [2, 5, 6, 7, 8],
        language: 'dart',
        codeTitle: 'IconButton Favorit di detail_screen.dart',
        code: `IconButton(
  onPressed: _toggleFavorite,
  icon: Icon(
    isSignedIn && isFavorite ? Icons.favorite : Icons.favorite_border,
    color: isSignedIn && isFavorite ? Colors.red : null,
  ),
),`,
      },
      {
        id: 'm9-favoritescreen',
        title: '3. Lengkapi FavoriteScreen dari SharedPreferences',
        action: 'UBAH',
        file: 'lib/screens/favorite_screen.dart',
        location: 'Ganti Placeholder Scaffold di _FavoriteScreenState',
        text: `Saat layar dimuat (\`initState\`), periksa \`isSignedIn\` lalu saring \`candiList\` berdasarkan key \`favorite_\${candi.name}\`. Ketika pengguna mengetuk kartu dan kembali dari \`DetailScreen\`, panggil \`_loadFavoriteCandis()\` lagi lewat \`.then((_) => ...)\` agar daftar langsung terbarui.`,
        highlightNote: 'Baris hijau: filter candiList dari SharedPreferences & auto-refresh setelah kembali dari DetailScreen',
        highlightLines: [12, 13, 14, 15, 38, 39],
        language: 'dart',
        codeTitle: 'Logika Muat & Grid di favorite_screen.dart',
        code: `Future<void> _loadFavoriteCandis() async {
  final prefs = await SharedPreferences.getInstance();
  final signedIn = prefs.getBool('isSignedIn') ?? false;
  if (!signedIn) {
    setState(() {
      _isSignedIn = false;
      _favoriteCandis = [];
    });
    return;
  }

  final List<Candi> favorites = [];
  for (final candi in candiList) {
    if (prefs.getBool('favorite_\${candi.name}') ?? false) {
      favorites.add(candi);
    }
  }

  setState(() {
    _isSignedIn = true;
    _favoriteCandis = favorites;
  });
}`,
      },
    ],
    files: [
      {
        action: 'UBAH',
        file: 'lib/screens/detail_screen.dart',
        language: 'dart',
        description: 'DetailScreen sebagai StatefulWidget dengan favorit persisten di SharedPreferences',
        code: `import 'package:cached_network_image/cached_network_image.dart';
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:wisata_candi/models/candi.dart';

class DetailScreen extends StatefulWidget {
  final Candi candi;

  const DetailScreen({super.key, required this.candi});

  @override
  State<DetailScreen> createState() => _DetailScreenState();
}

class _DetailScreenState extends State<DetailScreen> {
  bool isFavorite = false;
  bool isSignedIn = false;

  @override
  void initState() {
    super.initState();
    _checkSignInStatus();
    _loadFavoriteStatus();
  }

  void _checkSignInStatus() async {
    SharedPreferences prefs = await SharedPreferences.getInstance();
    bool signedIn = prefs.getBool('isSignedIn') ?? false;
    setState(() => isSignedIn = signedIn);
  }

  void _loadFavoriteStatus() async {
    SharedPreferences prefs = await SharedPreferences.getInstance();
    bool favorite = prefs.getBool('favorite_\${widget.candi.name}') ?? false;
    setState(() => isFavorite = favorite);
  }

  Future<void> _toggleFavorite() async {
    SharedPreferences prefs = await SharedPreferences.getInstance();
    if (!isSignedIn) {
      if (mounted) Navigator.pushReplacementNamed(context, '/signin');
      return;
    }

    bool favoriteStatus = !isFavorite;
    await prefs.setBool('favorite_\${widget.candi.name}', favoriteStatus);
    setState(() => isFavorite = favoriteStatus);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SingleChildScrollView(
        child: Column(
          children: [
            // DetailHeader
            Stack(
              children: [
                // image utama (Hero ditambahkan di Modul 10)
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 8),
                  child: ClipRRect(
                    borderRadius: BorderRadius.circular(20),
                    child: Image.asset(
                      widget.candi.imageAsset,
                      width: double.infinity,
                      height: 300,
                      fit: BoxFit.cover,
                    ),
                  ),
                ),
                // tombol back kustom
                Padding(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 16,
                    vertical: 32,
                  ),
                  child: Container(
                    decoration: BoxDecoration(
                      color: Colors.deepPurple[100]?.withValues(alpha: 0.8),
                      shape: BoxShape.circle,
                    ),
                    child: IconButton(
                      onPressed: () {
                        Navigator.pop(context);
                      },
                      icon: const Icon(Icons.arrow_back),
                    ),
                  ),
                ),
              ],
            ),
            // DetailInfo
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const SizedBox(height: 16),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        widget.candi.name,
                        style: const TextStyle(
                          fontSize: 20,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      IconButton(
                        onPressed: _toggleFavorite,
                        icon: Icon(
                          isSignedIn && isFavorite
                              ? Icons.favorite
                              : Icons.favorite_border,
                          color: isSignedIn && isFavorite ? Colors.red : null,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      const Icon(Icons.place, color: Colors.red),
                      const SizedBox(width: 8),
                      const SizedBox(
                        width: 70,
                        child: Text(
                          'Lokasi',
                          style: TextStyle(fontWeight: FontWeight.bold),
                        ),
                      ),
                      Text(': \${widget.candi.location}'),
                    ],
                  ),
                  Row(
                    children: [
                      const Icon(Icons.calendar_month, color: Colors.blue),
                      const SizedBox(width: 8),
                      const SizedBox(
                        width: 70,
                        child: Text(
                          'Dibangun',
                          style: TextStyle(fontWeight: FontWeight.bold),
                        ),
                      ),
                      Text(': \${widget.candi.built}'),
                    ],
                  ),
                  Row(
                    children: [
                      const Icon(Icons.house, color: Colors.green),
                      const SizedBox(width: 8),
                      const SizedBox(
                        width: 70,
                        child: Text(
                          'Tipe',
                          style: TextStyle(fontWeight: FontWeight.bold),
                        ),
                      ),
                      Text(': \${widget.candi.type}'),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Divider(color: Colors.deepPurple.shade100),
                  const SizedBox(height: 16),
                  const Text(
                    'Deskripsi',
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 16),
                  Text(widget.candi.description),
                ],
              ),
            ),
            // DetailGallery
            Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Divider(color: Colors.deepPurple.shade100),
                  const Text(
                    'Galeri',
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 10),
                  SizedBox(
                    height: 100,
                    child: ListView.builder(
                      scrollDirection: Axis.horizontal,
                      itemCount: widget.candi.imageUrls.length,
                      itemBuilder: (context, index) {
                        return Padding(
                          padding: const EdgeInsets.only(right: 8),
                          child: Container(
                            decoration: BoxDecoration(
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(
                                color: Colors.deepPurple.shade100,
                                width: 2,
                              ),
                            ),
                            child: ClipRRect(
                              borderRadius: BorderRadius.circular(10),
                              child: CachedNetworkImage(
                                imageUrl: widget.candi.imageUrls[index],
                                width: 120,
                                height: 120,
                                fit: BoxFit.cover,
                                placeholder: (context, url) => Container(
                                  width: 120,
                                  height: 120,
                                  color: Colors.deepPurple[50],
                                ),
                                errorWidget: (context, url, error) =>
                                    const Icon(Icons.error),
                              ),
                            ),
                          ),
                        );
                      },
                    ),
                  ),
                  const SizedBox(height: 4),
                  const Text(
                    'Tap untuk memperbesar',
                    style: TextStyle(fontSize: 12, color: Colors.black54),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}`,
      },
      {
        action: 'UBAH',
        file: 'lib/screens/favorite_screen.dart',
        language: 'dart',
        description: 'FavoriteScreen lengkap menampilkan candi yang difavoritkan dari SharedPreferences',
        code: `import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:wisata_candi/data/candi_data.dart';
import 'package:wisata_candi/models/candi.dart';
import 'package:wisata_candi/screens/detail_screen.dart';

class FavoriteScreen extends StatefulWidget {
  const FavoriteScreen({super.key});

  @override
  State<FavoriteScreen> createState() => _FavoriteScreenState();
}

class _FavoriteScreenState extends State<FavoriteScreen> {
  bool _isSignedIn = false;
  List<Candi> _favoriteCandis = [];

  @override
  void initState() {
    super.initState();
    _loadFavoriteCandis();
  }

  Future<void> _loadFavoriteCandis() async {
    final prefs = await SharedPreferences.getInstance();
    final signedIn = prefs.getBool('isSignedIn') ?? false;
    if (!signedIn) {
      setState(() {
        _isSignedIn = false;
        _favoriteCandis = [];
      });
      return;
    }

    final List<Candi> favorites = [];
    for (final candi in candiList) {
      if (prefs.getBool('favorite_\${candi.name}') ?? false) {
        favorites.add(candi);
      }
    }

    setState(() {
      _isSignedIn = true;
      _favoriteCandis = favorites;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Candi Favorit')),
      body: !_isSignedIn
          ? Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const Text('Silakan Sign In untuk melihat candi favorit.'),
                  const SizedBox(height: 12),
                  ElevatedButton(
                    onPressed: () {
                      Navigator.pushNamed(context, '/signin');
                    },
                    child: const Text('Sign In'),
                  ),
                ],
              ),
            )
          : _favoriteCandis.isEmpty
              ? const Center(
                  child: Text('Belum ada candi yang ditambahkan ke favorit.'),
                )
              : GridView.builder(
                  padding: const EdgeInsets.all(8),
                  gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                    crossAxisCount: 2,
                  ),
                  itemCount: _favoriteCandis.length,
                  itemBuilder: (context, index) {
                    final candi = _favoriteCandis[index];
                    return InkWell(
                      onTap: () {
                        Navigator.push(
                          context,
                          MaterialPageRoute(
                            builder: (context) => DetailScreen(candi: candi),
                          ),
                        ).then((_) => _loadFavoriteCandis());
                      },
                      child: Card(
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(15),
                        ),
                        margin: const EdgeInsets.all(4),
                        elevation: 1,
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Expanded(
                              child: ClipRRect(
                                borderRadius: BorderRadius.circular(15),
                                child: Image.asset(
                                  candi.imageAsset,
                                  width: double.infinity,
                                  fit: BoxFit.cover,
                                ),
                              ),
                            ),
                            Padding(
                              padding: const EdgeInsets.only(left: 16, top: 8),
                              child: Text(
                                candi.name,
                                style: const TextStyle(
                                  fontSize: 16,
                                  fontWeight: FontWeight.bold,
                                ),
                              ),
                            ),
                            Padding(
                              padding: const EdgeInsets.only(left: 16, bottom: 8),
                              child: Text(
                                candi.type,
                                style: const TextStyle(fontSize: 12),
                              ),
                            ),
                          ],
                        ),
                      ),
                    );
                  },
                ),
    );
  }
}`,
      },
    ],
    result: {
      summary: 'Status favorit tersimpan permanen per candi dan tampil langsung di tab **Favorite** maupun jumlah favorit di **Profile**.',
      checks: [
        'Jika belum Sign In, menekan ♥ di `DetailScreen` otomatis mengarahkan ke `SignInScreen`, dan tab **Favorite** menampilkan tombol Sign In.',
        'Setelah Sign In, menekan ♥ mengubah ikon jadi merah penuh (`Icons.favorite`) dan tetap merah meski aplikasi ditutup lalu dibuka ulang.',
        'Tab **Favorite** menampilkan grid candi yang ditandai ♥; jika favorit dibatalkan dari detail lalu kembali, daftar otomatis diperbarui.',
      ],
      screenPreview: `┌────────────────────────┐
│ Candi Favorit          │
├───────────┬────────────┤
│ [Gambar]  │            │
│ Borobudur │  (sinkron  │
│ Buddha    │  dg Profil)│
└───────────┴────────────┘`,
    },
  },

  // ============================================================
  // MODUL 10 — Sentuhan Akhir: Hero Animation & Uji Alur Utuh
  // ============================================================
  {
    id: 10,
    category: 'Tahap 10 • Sentuhan Akhir',
    badge: 'Modul 10',
    title: 'Hero Animation & Uji Alur Lengkap',
    subtitle: 'Tambahkan transisi gambar Hero yang mulus dari Home, Search, dan Favorite ke DetailScreen.',
    file: 'lib/widgets/item_card.dart',
    description: `Pasang widget \`Hero\` dengan \`tag\` yang sama (\`candi.imageAsset\`) pada sumber navigasi (\`ItemCard\`, \`SearchScreen\`, \`FavoriteScreen\`) dan tujuan (\`DetailScreen\`) agar foto candi membesar secara mulus saat berpindah layar.`,
    touchedFiles: [
      { action: 'UBAH', path: 'lib/widgets/item_card.dart', note: 'Bungkus ClipRRect dengan Hero(tag: candi.imageAsset)' },
      { action: 'UBAH', path: 'lib/screens/search_screen.dart', note: 'Bungkus ClipRRect gambar daftar dengan Hero(tag: candi.imageAsset)' },
      { action: 'UBAH', path: 'lib/screens/favorite_screen.dart', note: 'Bungkus ClipRRect gambar favorit dengan Hero(tag: candi.imageAsset)' },
      { action: 'UBAH', path: 'lib/screens/detail_screen.dart', note: 'Bungkus Padding gambar utama dengan Hero(tag: widget.candi.imageAsset)' },
    ],
    conceptsTitle: 'Langkah Pengerjaan',
    concepts: [
      {
        id: 'm10-hero-source',
        title: '1. Pasang Hero pada Sumber (ItemCard, SearchScreen, FavoriteScreen)',
        action: 'UBAH',
        file: 'lib/widgets/item_card.dart',
        location: 'Di dalam Expanded pada ItemCard (juga terapkan pola sama di ClipRRect SearchScreen & FavoriteScreen)',
        text: `Syarat utama \`Hero\` hanya dua: gunakan widget \`Hero\` di layar asal dan layar tujuan, dan pastikan properti \`tag\` keduanya bernilai **persis sama** (di sini \`candi.imageAsset\`).`,
        highlightNote: 'Baris hijau: Hero membungkus ClipRRect dengan tag candi.imageAsset',
        highlightLines: [2, 3, 4],
        language: 'dart',
        codeTitle: 'Hero di ItemCard (item_card.dart)',
        code: `Expanded(
  child: Hero(
    tag: candi.imageAsset,
    child: ClipRRect(
      borderRadius: BorderRadius.circular(15),
      child: Image.asset(
        candi.imageAsset,
        width: double.infinity,
        fit: BoxFit.cover,
      ),
    ),
  ),
),`,
      },
      {
        id: 'm10-hero-target',
        title: '2. Pasang Hero pada Tujuan (DetailScreen)',
        action: 'UBAH',
        file: 'lib/screens/detail_screen.dart',
        location: 'Di dalam Stack DetailHeader -> bungkus Padding gambar utama',
        text: `Pasang \`Hero\` dengan \`tag: widget.candi.imageAsset\` agar Flutter mencocokkannya dengan kartu yang baru diketuk.`,
        highlightNote: 'Baris hijau: Hero membungkus Padding gambar utama dengan tag yang sama',
        highlightLines: [3, 4, 5],
        language: 'dart',
        codeTitle: 'Hero di DetailScreen (detail_screen.dart)',
        code: `Stack(
  children: [
    Hero(
      tag: widget.candi.imageAsset,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 8),
        child: ClipRRect(
          borderRadius: BorderRadius.circular(20),
          child: Image.asset(
            widget.candi.imageAsset,
            width: double.infinity,
            height: 300,
            fit: BoxFit.cover,
          ),
        ),
      ),
    ),
    // tombol back kustom ...
  ],
),`,
      },
      {
        id: 'm10-e2e-test',
        title: '3. Pengujian Alur Aplikasi Lengkap',
        action: 'KONFIG',
        file: 'Aplikasi Wisata Candi',
        location: 'Jalankan ulang aplikasi (Hot Restart) dan uji seluruh alur dari awal',
        text: `Pastikan tidak ada error merah di Debug Console saat menjalankan 5 skenario uji berikut:`,
        steps: [
          'Buka tab **Home**, ketuk satu candi → foto membesar mulus ke `DetailScreen`, lalu tekan `←` untuk kembali.',
          'Buka tab **Search**, ketik nama/lokasi candi → daftar tersaring, ketuk hasil → foto membesar ke `DetailScreen`.',
          'Buka tab **Profile** → **Sign In** → **Daftar di sini.** → buat akun dengan password kombinasi valid.',
          'Login dengan akun yang baru dibuat → cek nama & username muncul di **Profile**, coba ubah nama lewat ikon pensil.',
          'Masuk ke 2 candi lalu tekan ♥ → cek tab **Favorite** menampilkan 2 candi dan angka Favorit di **Profile** bernilai `2`.',
        ],
      },
    ],
    files: [
      {
        action: 'UBAH',
        file: 'lib/widgets/item_card.dart',
        language: 'dart',
        description: 'Versi final ItemCard dengan InkWell + Hero Animation',
        code: `import 'package:flutter/material.dart';
import 'package:wisata_candi/models/candi.dart';
import 'package:wisata_candi/screens/detail_screen.dart';

class ItemCard extends StatelessWidget {
  final Candi candi;

  const ItemCard({super.key, required this.candi});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: () {
        Navigator.push(
          context,
          MaterialPageRoute(builder: (context) => DetailScreen(candi: candi)),
        );
      },
      child: Card(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(15)),
        margin: const EdgeInsets.all(4),
        elevation: 1,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              child: Hero(
                tag: candi.imageAsset,
                child: ClipRRect(
                  borderRadius: BorderRadius.circular(15),
                  child: Image.asset(
                    candi.imageAsset,
                    width: double.infinity,
                    fit: BoxFit.cover,
                  ),
                ),
              ),
            ),
            Padding(
              padding: const EdgeInsets.only(left: 16, top: 8),
              child: Text(
                candi.name,
                style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
              ),
            ),
            Padding(
              padding: const EdgeInsets.only(left: 16, bottom: 8),
              child: Text(candi.type, style: const TextStyle(fontSize: 12)),
            ),
          ],
        ),
      ),
    );
  }
}`,
      },
    ],
    result: {
      summary: 'Aplikasi **Wisata Candi** selesai 100%: katalog, pencarian, otentikasi terenkripsi, favorit persisten, profil, dan animasi Hero.',
      checks: [
        'Transisi foto candi dari **Home**, **Search**, maupun **Favorite** membesar mulus menuju header **DetailScreen** (dan menyusut kembali saat `←` ditekan).',
        'Seluruh 5 alur pengujian utama berjalan tanpa error di konsol.',
      ],
      screenPreview: `Home / Search / Favorite
       │
  [Hero img] ══(transisi mulus)══► DetailScreen
       ▲                                 │
       └────────── kembali (←) ──────────┘`,
    },
  },
]
