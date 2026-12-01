// Data Materi Teori Pemrograman Aplikasi Bergerak (13 Pokok Bahasan)
// Disusun berurutan sesuai slide PPT & modul PDF dosen

export const courseMaterialsData = [
  // ============================================================
  // 1. Struktur Proyek Flutter (Pertemuan 8)
  // ============================================================
  {
    id: 1,
    badge: 'Materi 1',
    category: 'Materi Teori • Pertemuan 8',
    title: 'Struktur Proyek Flutter',
    subtitle: 'Membuat, menjalankan, dan mengatur proyek Flutter pertama, AndroidManifest, Gradle, permission, pustaka pub.dev, dan asset.',
    description: `Modul ini membahas langkah membuat proyek **Flutter** baru, membedakan **Hot Reload** dan **Hot Restart**, memahami fungsi folder di dalam proyek, mengatur konfigurasi Android (\`AndroidManifest.xml\` & \`build.gradle.kts\`), serta menambahkan paket eksternal dari \`pub.dev\` dan asset gambar.`,
    relatedPraktikum: [
      { id: 1, label: 'Modul 1: Setup Proyek wisata_candi' }
    ],
    sections: [
      {
        id: 't1-buat-proyek',
        title: '1. Tiga Cara Membuat Proyek & Aturan Penamaan',
        text: `Nama proyek Flutter harus memakai **huruf kecil dan garis bawah** (\`lowercase_with_underscores\`), seperti \`wisata_candi\`, \`katalog_resep\`, atau \`app_obat_herbal\` (tidak boleh huruf kapital, tanda minus \`-\`, diawali angka, atau spasi).`,
        headers: ['Alat', 'Cara Membuat Proyek Baru', 'Catatan'],
        rows: [
          ['VS Code', '`Ctrl + Shift + P` → ketik `Flutter: New Project` → pilih `Application`', 'Ringan dan cepat (butuh ekstensi Flutter).'],
          ['Android Studio', '`File > New > New Flutter Project` → pastikan Flutter SDK → `Create`', 'Editor, emulator, dan debugger lengkap.'],
          ['Terminal', 'Jalankan `flutter create nama_proyek`', 'Berlaku di IDE mana pun, bahkan tanpa IDE.'],
        ],
      },
      {
        id: 't1-menjalankan',
        title: '2. Menjalankan Aplikasi: Hot Reload vs Hot Restart',
        headers: ['Aksi', 'VS Code / Android Studio / Terminal', 'Perilaku'],
        rows: [
          ['Pilih Perangkat', 'Status bar IDE / Dropdown atas / `flutter devices`', 'Pilih emulator atau HP (USB debugging aktif).'],
          ['Jalankan Aplikasi', '`F5` / `Run ▶ (Shift + F10)` / `flutter run`', 'Menjalankan proyek ke perangkat target.'],
          ['**Hot Reload**', '`Ctrl + S` / tombol ⚡ (`Ctrl + \\`) / tekan `r`', 'Menampilkan perubahan kode dalam ~1 detik; **data di layar tetap ada**.'],
          ['**Hot Restart**', '`Ctrl + Shift + F5` / Hot Restart / tekan `R`', 'Menjalankan ulang aplikasi dari awal; **data di layar hilang**.'],
        ],
      },
      {
        id: 't1-struktur',
        title: '3. Struktur Folder Proyek Flutter',
        text: `Folder \`lib/\` menampung seluruh kode Dart aplikasi (dimulai dari \`main.dart\`). \`pubspec.yaml\` menyimpan identitas proyek, daftar pustaka, dan asset. Folder platform (\`android/\`, \`ios/\`, \`web/\`, \`linux/\`, \`macos/\`, \`windows/\`) menyimpan konfigurasi khusus sistem operasi target.`,
        language: 'tree',
        codeTitle: 'Struktur Proyek Flutter',
        code: `nama_proyek/
├── android/                 ← AndroidManifest.xml, build.gradle.kts
├── ios/                     ← Runner.xcworkspace
├── lib/                     ← tempat semua kode Dart (paling sering diubah)
│   └── main.dart            ← file pertama yang dijalankan
├── test/                    ← kode pengujian (flutter test)
├── web/                     ← index.html untuk target web
├── pubspec.yaml             ← nama, versi, dependencies, dan asset
└── README.md`,
      },
      {
        id: 't1-manifest-permission',
        title: '4. Konfigurasi AndroidManifest.xml & Permission',
        text: `File \`android/app/src/main/AndroidManifest.xml\` mengatur nama aplikasi (\`android:label\`), ikon (\`android:icon\`), activity utama, dan izin akses. **Izin biasa** (\`INTERNET\`, \`ACCESS_NETWORK_STATE\`) otomatis diberikan saat install, sedangkan **izin berbahaya** (\`CAMERA\`, \`ACCESS_FINE_LOCATION\`, \`READ_CONTACTS\`) ditanyakan ke pengguna saat fitur dipakai. Tulis elemen \`<uses-permission>\` di luar dan sebelum tag \`<application>\`.`,
        language: 'xml',
        codeTitle: 'android/app/src/main/AndroidManifest.xml',
        highlightLines: [2, 3],
        code: `<manifest xmlns:android="http://schemas.android.com/apk/res/android">
  <uses-permission android:name="android.permission.INTERNET"/>
  <uses-permission android:name="android.permission.CAMERA"/>
  <application
    android:label="Wisata Candi"
    android:icon="@mipmap/ic_launcher">
    <activity android:name=".MainActivity" />
  </application>
</manifest>`,
      },
      {
        id: 't1-gradle',
        title: '5. Gradle: Pengatur Proses Build (build.gradle.kts)',
        text: `Proyek Flutter 3.29 ke atas memakai sintaks Kotlin (\`.kts\`). File \`android/build.gradle.kts\` mengatur tingkat proyek, sedangkan \`android/app/build.gradle.kts\` mengatur tingkat aplikasi (\`applicationId\`, \`minSdk\`, \`targetSdk\`, versi).`,
        language: 'clike',
        codeTitle: 'android/app/build.gradle.kts',
        code: `android {
  namespace = "com.example.wisata_candi"
  defaultConfig {
    applicationId = "com.example.wisata_candi"
    minSdk = flutter.minSdkVersion
    targetSdk = flutter.targetSdkVersion
    versionCode = flutter.versionCode
    versionName = flutter.versionName
  }
}`,
      },
      {
        id: 't1-pubspec-asset',
        title: '6. Pustaka Eksternal (pub.dev) & Asset Gambar',
        text: `Pustaka eksternal dicari di **pub.dev** dan dipasang lewat \`flutter pub add <paket>\` atau ditambahkan di \`pubspec.yaml\` lalu jalankan \`flutter pub get\`. Untuk memakai gambar lokal: buat folder \`images/\` di root proyek (sejajar \`lib/\`), daftarkan di \`pubspec.yaml\`, lalu tampilkan dengan \`Image.asset('images/nama.jpg')\`.`,
        language: 'yaml',
        codeTitle: 'pubspec.yaml',
        highlightLines: [8, 9, 10],
        code: `dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.8

flutter:
  uses-material-design: true
  assets:
    - images/`,
      },
      {
        id: 't1-latihan-cekkoneksi',
        title: '7. Latihan Slide: Aplikasi Cek Koneksi Internet (connectivity_plus)',
        text: `Buat proyek \`cek_koneksi\`, tambahkan permission \`INTERNET\`, install \`connectivity_plus\`, simpan dua gambar status (terhubung dan terputus), lalu baca status koneksi memakai \`async\`/\`await\`:`,
        language: 'dart',
        codeTitle: 'lib/main.dart (cek_koneksi)',
        highlightLines: [3, 4, 5, 7],
        code: `import 'package:connectivity_plus/connectivity_plus.dart';

Future<bool> cekTerhubung() async {
  final List<ConnectivityResult> hasil =
      await Connectivity().checkConnectivity();
  // terputus jika hanya berisi "none"
  return !hasil.contains(ConnectivityResult.none);
}`,
      },
    ],
  },

  // ============================================================
  // 2. Widget Dasar Flutter (Pertemuan 9)
  // ============================================================
  {
    id: 2,
    badge: 'Materi 2',
    category: 'Materi Teori • Pertemuan 9',
    title: 'Widget Dasar Flutter',
    subtitle: 'Memahami konsep widget, widget tree, StatelessWidget vs StatefulWidget, Container, Column/Row, serta 12 widget dasar.',
    description: `Di Flutter, **semuanya adalah widget**—teks, tombol, gambar, hingga kotak jarak. Widget disusun bertingkat seperti pohon (**Widget Tree**) di mana induk (*parent*) membungkus anak (*child*).`,
    sections: [
      {
        id: 't2-stateless',
        title: '1. StatelessWidget (Tampilan Tetap)',
        text: `**StatelessWidget** digunakan untuk komponen yang tampilannya tetap setelah dibuat (contoh: teks judul, logo aplikasi, kartu info statis).`,
        language: 'dart',
        codeTitle: 'Contoh StatelessWidget',
        code: `class Judul extends StatelessWidget {
  const Judul({super.key});

  @override
  Widget build(BuildContext context) {
    return const Text('Wisata Candi');
  }
}`,
      },
      {
        id: 't2-stateful',
        title: '2. StatefulWidget & setState() (Tampilan Dinamis)',
        text: `**StatefulWidget** digunakan untuk tampilan yang bisa berubah (contoh: tombol favorit, penghitung, form input). Memanggil \`setState()\` memberi tahu Flutter bahwa data berubah agar widget digambar ulang.`,
        language: 'dart',
        codeTitle: 'Contoh StatefulWidget',
        highlightLines: [9, 13],
        code: `class Penghitung extends StatefulWidget {
  const Penghitung({super.key});

  @override
  State<Penghitung> createState() => _PenghitungState();
}

class _PenghitungState extends State<Penghitung> {
  int jumlah = 0;

  @override
  Widget build(BuildContext context) {
    return ElevatedButton(
      onPressed: () => setState(() => jumlah++),
      child: Text('Ditekan $jumlah kali'),
    );
  }
}`,
      },
      {
        id: 't2-container',
        title: '3. Container: Kotak Pembungkus Serbaguna',
        text: `\`Container\` membungkus satu widget dan mengatur ukuran (\`height\`, \`width\`), warna/border (\`color\`), \`margin\` (jarak ke luar), dan \`padding\` (jarak ke dalam).`,
        language: 'dart',
        codeTitle: 'Contoh Container',
        code: `Container(
  height: 200,
  margin: const EdgeInsets.all(16),
  padding: const EdgeInsets.all(16),
  color: Colors.blue,
  child: const Text(
    'Ini adalah contoh penggunaan Container',
    style: TextStyle(color: Colors.white),
  ),
)`,
      },
      {
        id: 't2-column-row',
        title: '4. Column, Row & MainAxisAlignment',
        text: `\`Column\` menyusun banyak \`children\` dari atas ke bawah (sumbu utama vertikal), sedangkan \`Row\` menyusun dari kiri ke kanan (sumbu utama horizontal). Pembagian posisi di sumbu utama diatur lewat \`mainAxisAlignment\`: \`start\`, \`center\`, \`end\`, \`spaceBetween\`, \`spaceEvenly\`, dan \`spaceAround\`.`,
      },
      {
        id: 't2-daftar-widget',
        title: '5. Kategori Widget & 12 Widget Dasar Wajib Dikenal',
        text: `Kategori widget pada Flutter meliputi **Basic**, **Layout**, **Input**, **Assets & Images**, **Animation**, **Async**, **Interaction**, **Cupertino** (gaya iOS), dan **Accessibility**. Widget dasar pembangun halaman:`,
        headers: ['Widget', 'Fungsi'],
        rows: [
          ['`Scaffold` & `AppBar`', 'Kerangka satu halaman (`appBar`, `body`, `floatingActionButton`, `bottomNavigationBar`) dan bilah judul.'],
          ['`Text`, `Icon`, `Image`', 'Menampilkan tulisan, ikon Material, dan gambar.'],
          ['`ElevatedButton`', 'Tombol aksi utama dengan callback `onPressed`.'],
          ['`Container`, `Column`, `Row`', 'Kotak pembungkus, susunan vertikal, dan susunan horizontal.'],
          ['`FlutterLogo`, `Placeholder`, `SizedBox`', 'Logo Flutter, penanda tempat sementara, dan pemberi jarak/ukuran tetap.'],
        ],
      },
      {
        id: 't2-latihan-demo',
        title: '6. Latihan Widget Demo & Tugas Galeri Foto',
        text: `Lengkapi kerangka latihan **Widget Demo** di \`lib/main.dart\` (isi \`Container\` biru tinggi 200 dengan margin/padding 16 serta \`Row\` berisi \`Icon\` bintang amber dan \`Text('Rating: 4.5')\`). Untuk tugas **Galeri Foto**, buat halaman serupa menggunakan \`https://picsum.photos/id/88/300/200\`, \`Icons.place\`, \`Icons.calendar_month\`, dan deskripsi Barcelona.`,
        language: 'dart',
        codeTitle: 'lib/main.dart (Kerangka Widget Demo)',
        code: `Scaffold(
  appBar: AppBar(title: const Text('Widget Demo')),
  body: Column(
    children: [
      Container( /* TODO: biru, 200, margin, padding */ ),
      ElevatedButton(
        onPressed: () {},
        child: const Text('Tombol Elevated'),
      ),
      const Row(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [ /* TODO: Icon dan Text */ ],
      ),
      Image.network(
        'https://picsum.photos/id/7/300/200',
        width: 200,
        height: 150,
      ),
    ],
  ),
)`,
      },
    ],
  },

  // ============================================================
  // 3. Widget Dasar Flutter (Detail Screen) (Pertemuan 10-11)
  // ============================================================
  {
    id: 3,
    badge: 'Materi 3',
    category: 'Materi Teori • Pertemuan 10–11',
    title: 'Widget Dasar Flutter (Detail Screen)',
    subtitle: 'Menyiapkan model class, Stack, Row, Column, Divider, ListView horizontal dengan CachedNetworkImage, serta mengatasi overflow.',
    description: `Materi Pertemuan 10–11 membahas cara membangun layar informasi detail yang dibagi menjadi tiga bagian dari atas ke bawah: **Header** (\`Stack\` gambar + tombol back), **Info** (\`Row\`/\`Column\`/\`Divider\`), dan **Gallery** (\`ListView.builder\` horizontal), serta mengatasi error *RenderFlex Overflowed*.`,
    relatedPraktikum: [
      { id: 2, label: 'Modul 2: Model Data & DetailScreen' }
    ],
    sections: [
      {
        id: 't3-model',
        title: '1. Konsep Model Data (Cetakan Objek)',
        text: `Model adalah class cetak biru data. Field yang nilainya tidak berubah setelah objek dibuat diberi keyword \`final\`, properti wajib diberi \`required\`, dan properti yang bisa berubah (seperti \`bool isFavorite\`) dibiarkan non-final.`,
      },
      {
        id: 't3-stack',
        title: '2. Menumpuk Widget dengan Stack (DetailHeader)',
        text: `\`Stack\` menumpuk widget secara berlapis—anak yang ditulis paling akhir tampil paling atas. Pada header, \`ClipRRect\` memotong sudut gambar utama (\`BoxFit.cover\`, \`width: double.infinity\`), lalu tombol back berbentuk lingkaran transparan diletakkan di atasnya memakai \`Colors.deepPurple[100]?.withValues(alpha: 0.8)\` (pengganti \`withOpacity\` yang sudah usang).`,
        language: 'dart',
        codeTitle: 'Contoh Stack: Gambar + Tombol Back',
        highlightLines: [1, 12],
        code: `Stack(
  children: [
    Padding(
      padding: const EdgeInsets.symmetric(horizontal: 8),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(20),
        child: Image.asset(candi.imageAsset, width: double.infinity, height: 300, fit: BoxFit.cover),
      ),
    ),
    Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 32),
      child: Container(
        decoration: BoxDecoration(
          color: Colors.deepPurple[100]?.withValues(alpha: 0.8),
          shape: BoxShape.circle,
        ),
        child: IconButton(onPressed: () {}, icon: const Icon(Icons.arrow_back)),
      ),
    ),
  ],
)`,
      },
      {
        id: 't3-info-align',
        title: '3. Merapikan Info Tengah & Divider',
        text: `Gunakan \`Row\` dengan \`mainAxisAlignment: MainAxisAlignment.spaceBetween\` untuk mendorong judul ke kiri dan tombol ke kanan. Untuk daftar baris info (\`Lokasi\`, \`Dibangun\`, \`Tipe\`), beri label pembungkus \`SizedBox(width: 70)\` agar tanda titik dua \`:\` sejajar vertikal, lalu pisahkan antar bagian dengan \`Divider\`.`,
      },
      {
        id: 't3-gallery-cached',
        title: '4. Galeri Horizontal & CachedNetworkImage',
        text: `\`ListView.builder\` yang bergulir ke samping (\`scrollDirection: Axis.horizontal\`) **wajib dibungkus \`SizedBox(height: 100)\`** agar Flutter mengetahui tinggi area gulirnya. Gunakan \`CachedNetworkImage\` (paket \`cached_network_image\`) untuk mengunduh foto internet sekaligus menyimpannya di cache, lengkap dengan \`placeholder\` saat memuat dan \`errorWidget\` saat offline.`,
        language: 'dart',
        codeTitle: 'ListView Horizontal dengan CachedNetworkImage',
        highlightLines: [2, 4, 12],
        code: `SizedBox(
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
            placeholder: (context, url) => Container(width: 120, height: 120, color: Colors.deepPurple[50]),
            errorWidget: (context, url, error) => const Icon(Icons.error),
          ),
        ),
      );
    },
  ),
)`,
      },
      {
        id: 't3-overflow',
        title: '5. Mengatasi RenderFlex Overflowed dengan SingleChildScrollView',
        text: `Jika isi \`Column\` melebihi tinggi layar HP, Flutter menampilkan garis peringatan kuning-hitam (*BOTTOM OVERFLOWED BY ... PIXELS*). Solusinya adalah membungkus \`Column\` paling atas dengan \`SingleChildScrollView\` agar halaman dapat digulir ke bawah.`,
        language: 'dart',
        codeTitle: 'Pembungkus SingleChildScrollView',
        highlightLines: [2],
        code: `return Scaffold(
  body: SingleChildScrollView(
    child: Column(
      children: [ /* DetailHeader, DetailInfo, DetailGallery */ ],
    ),
  ),
);`,
      },
    ],
  },

  // ============================================================
  // 4. Widget Dasar Flutter (Profile Screen) (Pertemuan 12)
  // ============================================================
  {
    id: 4,
    badge: 'Materi 4',
    category: 'Materi Teori • Pertemuan 12',
    title: 'Widget Dasar Flutter (Profile Screen)',
    subtitle: 'Membuat StatefulWidget, menumpuk header dengan Stack & Align, membagi lebar dengan SizedBox & Expanded, dan refactoring widget.',
    description: `Materi Pertemuan 12 mempraktikkan layar yang memiliki **dua keadaan tampilan** (\`isSignedIn = true/false\`): menumpuk foto profil bulat (\`CircleAvatar\`) dengan \`Stack\` dan \`Align\`, mensejajarkan baris info dengan \`SizedBox\` + \`Expanded\`, menggunakan \`setState()\` sementara, dan melakukan *refactoring* kode berulang ke widget sendiri.`,
    relatedPraktikum: [
      { id: 5, label: 'Modul 5: ProfileScreen & ProfileInfoItem' }
    ],
    sections: [
      {
        id: 't4-stack-align',
        title: '1. Stack Dua Lapis, CircleAvatar & Align',
        text: `Latar belakang menggunakan \`Container(height: 200, width: double.infinity)\` di belakang \`Column\`. Foto profil (\`CircleAvatar\` dengan \`radius: 50\`) diposisikan tepat di perbatasan kotak ungu menggunakan \`Align(alignment: Alignment.topCenter)\` dan \`EdgeInsets.only(top: 200 - 50)\`, serta tombol kamera di kanan bawah memakai \`Stack(alignment: Alignment.bottomRight)\` dengan kondisi \`if (isSignedIn)\`.`,
        language: 'dart',
        codeTitle: 'Posisi Foto Profil di Atas Stack',
        highlightLines: [2, 3, 5, 11],
        code: `Align(
  alignment: Alignment.topCenter,
  child: Padding(
    padding: const EdgeInsets.only(top: 200 - 50),
    child: Stack(
      alignment: Alignment.bottomRight,
      children: [
        const CircleAvatar(
          radius: 50,
          backgroundImage: AssetImage('images/placeholder_image.png'),
        ),
        if (isSignedIn)
          IconButton(onPressed: () {}, icon: Icon(Icons.camera_alt, color: Colors.deepPurple[50])),
      ],
    ),
  ),
)`,
      },
      {
        id: 't4-sizedbox-expanded',
        title: '2. Membagi Lebar Baris: SizedBox (1/3) & Expanded',
        text: `Agar tanda titik dua \`:\` pada semua baris info rata vertikal di layar ukuran apa pun, kolom label diberi \`SizedBox(width: MediaQuery.of(context).size.width / 3)\` dan kolom nilai dibungkus \`Expanded\` agar memakai sisa lebar layar.`,
      },
      {
        id: 't4-ternary-const',
        title: '3. Operator Ternary, setState() & Keyword const',
        text: `Gunakan operator ternary \`isSignedIn ? widgetA : widgetB\` untuk berganti tombol Sign Out / Sign In saat \`setState(() { isSignedIn = !isSignedIn; })\` dipanggil. Perhatikan panel **Dart Analysis / Problems**: tambahkan \`const\` pada widget statis (misal \`const SizedBox(height: 20)\`) agar widget tersebut tidak dibangun ulang tiap \`setState\`.`,
      },
      {
        id: 't4-refactoring',
        title: '4. Refactoring Kode Berulang menjadi Widget Terpisah (ProfileInfoItem)',
        text: `Jika ada 3 baris dengan pola \`Row\` yang sama persis (\`Pengguna\`, \`Nama\`, \`Favorit\`), ekstrak polanya ke \`StatelessWidget\` tersendiri bernama \`ProfileInfoItem\` dengan parameter \`icon\`, \`label\`, \`value\`, \`iconColor\`, \`showEditIcon\`, dan \`VoidCallback? onEditPressed\`.`,
        language: 'dart',
        codeTitle: 'Contoh Widget Hasil Refactoring (ProfileInfoItem)',
        code: `class ProfileInfoItem extends StatelessWidget {
  final IconData icon;
  final String label;
  final String value;
  final bool showEditIcon;
  final VoidCallback? onEditPressed;
  final Color iconColor;

  const ProfileInfoItem({
    super.key,
    required this.icon,
    required this.label,
    required this.value,
    this.showEditIcon = false,
    this.onEditPressed,
    required this.iconColor,
  });

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        SizedBox(
          width: MediaQuery.of(context).size.width / 3,
          child: Row(children: [
            Icon(icon, color: iconColor),
            const SizedBox(width: 8),
            Text(label, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          ]),
        ),
        Expanded(child: Text(': $value', style: const TextStyle(fontSize: 18))),
        if (showEditIcon) InkWell(onTap: onEditPressed, child: const Icon(Icons.edit)),
      ],
    );
  }
}`,
      },
    ],
  },

  // ============================================================
  // 5. Widget Dasar Flutter (Sign In Screen) (Pertemuan 13)
  // ============================================================
  {
    id: 5,
    badge: 'Materi 5',
    category: 'Materi Teori • Pertemuan 13',
    title: 'Widget Dasar Flutter (Sign In Screen)',
    subtitle: 'Membuat Form, TextFormField, TextEditingController, obscureText, RichText, ThemeData, dan konversi Stateless ke Stateful.',
    description: `Materi Pertemuan 13 membahas komponen formulir autentikasi: \`Form\`, \`TextFormField\`, \`InputDecoration\`, \`TextEditingController\`, \`RichText\` dengan \`TapGestureRecognizer\`, pengaturan tema global melalui \`ThemeData\`, serta alasan mengubah \`StatelessWidget\` menjadi \`StatefulWidget\` saat ikon mata kata sandi ditekan.`,
    relatedPraktikum: [
      { id: 6, label: 'Modul 6: SignInScreen & SignUpScreen' }
    ],
    sections: [
      {
        id: 't5-form-controller',
        title: '1. Form, TextFormField & TextEditingController',
        text: `\`Form\` mengelompokkan kolom isian supaya mudah divalidasi bersama. Setiap \`TextFormField\` dihubungkan ke \`TextEditingController\` untuk membaca teks yang diketik, dilengkapi \`InputDecoration(labelText: ..., border: OutlineInputBorder(), errorText: ...)\`. Nama variabel berawalan \`_\` menandakan sifat *private* hanya di dalam file tersebut.`,
      },
      {
        id: 't5-obscure-stateful',
        title: '2. Ikon Mata Kata Sandi & Konversi ke StatefulWidget',
        text: `Saat ikon mata (\`suffixIcon\`) ditekan, nilai \`_obscurePassword\` dibalik dengan \`setState(() => _obscurePassword = !_obscurePassword)\` sehingga \`TextFormField\` langsung beralih antara titik sandi (\`Icons.visibility_off\`) dan teks terlihat (\`Icons.visibility\`).`,
        language: 'dart',
        codeTitle: 'TextFormField Kata Sandi dengan Toggle Visibility',
        highlightLines: [5, 7, 8, 9, 10],
        code: `TextFormField(
  controller: _passwordController,
  decoration: InputDecoration(
    labelText: 'Kata Sandi',
    errorText: _errorText.isNotEmpty ? _errorText : null,
    border: const OutlineInputBorder(),
    suffixIcon: IconButton(
      onPressed: () => setState(() => _obscurePassword = !_obscurePassword),
      icon: Icon(_obscurePassword ? Icons.visibility_off : Icons.visibility),
    ),
  ),
  obscureText: _obscurePassword,
)`,
      },
      {
        id: 't5-richtext',
        title: '3. Tautan Sebagian Teks dengan RichText & TapGestureRecognizer',
        text: `Agar hanya kata *"Daftar di sini."* (bukan seluruh kalimat) yang bisa diketuk dan diberi warna/garis bawah berbeda, gunakan \`RichText\` bersama \`TextSpan\` dan \`TapGestureRecognizer\` (impor \`package:flutter/gestures.dart\`).`,
        language: 'dart',
        codeTitle: 'Contoh RichText dengan TapGestureRecognizer',
        highlightLines: [1, 8, 9],
        code: `import 'package:flutter/gestures.dart';

RichText(
  text: TextSpan(
    text: 'Belum punya akun? ',
    style: const TextStyle(fontSize: 16, color: Colors.deepPurple),
    children: [
      TextSpan(
        text: 'Daftar di sini.',
        style: const TextStyle(color: Colors.blue, decoration: TextDecoration.underline),
        recognizer: TapGestureRecognizer()..onTap = () {},
      ),
    ],
  ),
)`,
      },
      {
        id: 't5-overflow-themedata',
        title: '4. Cegah Overflow Keyboard & Tema Global ThemeData',
        text: `Bungkus \`Padding\` dan \`Form\` di dalam \`Center > SingleChildScrollView\` agar form tidak tertutup atau *overflow* ketika keyboard HP muncul. Untuk mewarnai \`AppBar\` dan seluruh komponen secara konsisten, atur \`appBarTheme\` dan \`colorScheme\` di \`ThemeData\` pada \`main.dart\`.`,
        language: 'dart',
        codeTitle: 'lib/main.dart (ThemeData)',
        code: `theme: ThemeData(
  appBarTheme: const AppBarTheme(
    iconTheme: IconThemeData(color: Colors.deepPurple),
    titleTextStyle: TextStyle(color: Colors.deepPurple, fontSize: 20, fontWeight: FontWeight.bold),
  ),
  colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple)
      .copyWith(primary: Colors.deepPurple, surface: Colors.deepPurple[50]),
  useMaterial3: true,
)`,
      },
    ],
  },

  // ============================================================
  // 6. State Management Modern (Pertemuan 14)
  // ============================================================
  {
    id: 6,
    badge: 'Materi 6',
    category: 'Materi Teori • Pertemuan 14',
    title: 'State Management Modern',
    subtitle: 'Membedakan ephemeral state vs app state, menghindari prop drilling, dan menggunakan Provider (watch/read).',
    description: `\`setState()\` hanya memperbarui tampilan di dalam satu layar saja. Ketika satu data (seperti daftar favorit atau status sign in) harus dibaca dan diubah oleh **banyak layar berbeda**, kita memakai **State Management Modern** seperti **Provider** agar tidak terjadi *prop drilling*.`,
    calloutNote: 'Di Praktikum Wisata Candi (Modul 1–10), pembagian data antar layar menggunakan SharedPreferences. Materi Pertemuan 14 ini membahas arsitektur State Management modern dengan Provider.',
    sections: [
      {
        id: 't6-jenis-state',
        title: '1. Ephemeral State vs App State',
        headers: ['Jenis State', 'Cakupan', 'Contoh', 'Cara Mengelola'],
        rows: [
          ['**Ephemeral State**', 'Hanya dipakai satu widget', '`_obscurePassword`, isi `TextField`, tab aktif, animasi', 'Cukup `setState()`'],
          ['**App State**', 'Dipakai beberapa layar / bertahan saat pindah layar', 'Daftar favorit, status sign in, keranjang belanja, tema', 'State management (`Provider`)'],
        ],
      },
      {
        id: 't6-prop-drilling',
        title: '2. Masalah Prop Drilling & Konsep Papan Pengumuman Provider',
        text: `Tanpa state management, state harus ditaruh di widget teratas (\`MyApp\`) lalu dioper lewat konstruktor melewati widget perantara (*prop drilling*). Dengan **Provider** (\`flutter pub add provider\`), data disimpan di satu tempat (\`ChangeNotifier\`), dipasang di root dengan \`MultiProvider\`, dan widget yang butuh tinggal membaca (\`watch\`) atau memanggil aksi (\`read\`).`,
      },
      {
        id: 't6-favorite-provider',
        title: '3. Membuat FavoriteProvider (ChangeNotifier)',
        text: `Class memperluas \`ChangeNotifier\`, menyimpan data privat (\`Set<String> _favorites\`), menyediakan getter/method, dan **selalu memanggil \`notifyListeners()\`** setelah data berubah.`,
        language: 'dart',
        codeTitle: 'lib/providers/favorite_provider.dart',
        highlightLines: [2, 13],
        code: `import 'package:flutter/foundation.dart';

class FavoriteProvider extends ChangeNotifier {
  final Set<String> _favorites = {};

  int get count => _favorites.length;
  bool isFavorite(String name) => _favorites.contains(name);

  void toggle(String name) {
    if (_favorites.contains(name)) {
      _favorites.remove(name);
    } else {
      _favorites.add(name);
    }
    notifyListeners();
  }
}`,
      },
      {
        id: 't6-auth-provider',
        title: '4. Membuat AuthProvider',
        text: `Satu provider mengurus satu jenis data. Status login dipisah ke \`auth_provider.dart\` dengan method \`signIn()\` dan \`signOut()\`.`,
        language: 'dart',
        codeTitle: 'lib/providers/auth_provider.dart',
        code: `import 'package:flutter/foundation.dart';

class AuthProvider extends ChangeNotifier {
  bool _isSignedIn = false;
  String _username = '';

  bool get isSignedIn => _isSignedIn;
  String get username => _username;

  void signIn(String username) {
    _isSignedIn = true;
    _username = username;
    notifyListeners();
  }

  void signOut() {
    _isSignedIn = false;
    _username = '';
    notifyListeners();
  }
}`,
      },
      {
        id: 't6-multiprovider',
        title: '5. Mendaftarkan MultiProvider di main.dart',
        text: `Pasang \`MultiProvider\` paling atas membungkus \`MyApp\` (jika dipasang di bawah layar akan muncul error \`ProviderNotFoundException\`).`,
        language: 'dart',
        codeTitle: 'lib/main.dart',
        highlightLines: [3, 4, 5],
        code: `void main() {
  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => FavoriteProvider()),
        ChangeNotifierProvider(create: (_) => AuthProvider()),
      ],
      child: const MyApp(),
    ),
  );
}`,
      },
      {
        id: 't6-watch-read',
        title: '6. Perbedaan context.watch<T>() vs context.read<T>()',
        text: `Ingat aturan utama: **\`watch\` di dalam \`build()\` untuk menampilkan data**, **\`read\` di dalam \`onPressed\` / \`onTap\` untuk menjalankan fungsi aksi**.`,
        language: 'dart',
        codeTitle: 'Penggunaan watch vs read',
        highlightLines: [2, 6],
        code: `// Di dalam build() -> mendengarkan perubahan & rebuild otomatis
final isFav = context.watch<FavoriteProvider>().isFavorite(candi.name);

// Di dalam onPressed() -> memanggil fungsi tanpa mendengarkan
onPressed: () {
  context.read<FavoriteProvider>().toggle(candi.name);
}`,
      },
      {
        id: 't6-perbandingan',
        title: '7. Pilihan Lain: ValueNotifier, Riverpod & Bloc/Cubit',
        headers: ['Cara', 'Cocok Untuk', 'Paket', 'Tingkat'],
        rows: [
          ['`setState`', 'State milik satu widget', 'Bawaan Flutter', 'Mudah'],
          ['`ValueNotifier`', 'Satu nilai sederhana (`ValueListenableBuilder`)', 'Bawaan Flutter', 'Mudah'],
          ['`Provider`', 'Data bersama di aplikasi kecil–menengah (dipakai di mata kuliah ini)', '`provider`', 'Sedang'],
          ['`Riverpod`', 'Aplikasi menengah–besar dengan `NotifierProvider` & `ref`', '`flutter_riverpod`', 'Sedang'],
          ['`Bloc / Cubit`', 'Aplikasi besar & tim dengan alur event yang ketat', '`flutter_bloc`', 'Lebih sulit'],
        ],
      },
    ],
  },

  // ============================================================
  // 7. List View
  // ============================================================
  {
    id: 7,
    badge: 'Materi 7',
    category: 'Materi Teori • ListView',
    title: 'List View',
    subtitle: 'Menampilkan daftar linear yang dapat digulir menggunakan ListView(), ListView.builder(), dan ListView.separated().',
    description: `\`ListView\` adalah widget dalam Flutter yang menampilkan daftar widget secara linear (satu per satu dalam arah gulir vertikal maupun horizontal).`,
    relatedPraktikum: [
      { id: 4, label: 'Modul 4: SearchScreen (ListView)' }
    ],
    sections: [
      {
        id: 't7-konstruktor',
        title: '1. Tiga Cara Membuat ListView',
        headers: ['Konstruktor', 'Penjelasan & Kegunaan'],
        rows: [
          ['`ListView()`', 'Membuat tampilan daftar dengan **data statis** (seluruh anak langsung dibuat sekaligus).'],
          ['`ListView.builder()`', 'Membuat tampilan daftar dengan **data dinamis**. Hanya membangun dan merender widget yang terlihat di layar (*lazy rendering*), sehingga jauh lebih efisien dalam memori dan kinerja.'],
          ['`ListView.separated()`', 'Membuat daftar dinamis sekaligus menyediakan garis atau widget pemisah di antara tiap item.'],
        ],
      },
      {
        id: 't7-layout-column',
        title: '2. Memasang ListView di Dalam Column (Expanded)',
        text: `Ketika \`ListView.builder\` disusun di bawah widget lain (seperti kolom pencarian \`TextField\`) di dalam \`Column\`, bungkus \`ListView.builder\` dengan widget **\`Expanded\`** supaya mendapat batas tinggi yang jelas dan bisa digulir lancar.`,
        language: 'dart',
        codeTitle: 'Contoh Struktur ListView.builder dalam Column',
        highlightLines: [4, 5, 6, 7],
        code: `Column(
  children: [
    const TextField(decoration: InputDecoration(hintText: 'Cari data ...')),
    Expanded(
      child: ListView.builder(
        itemCount: items.length,
        itemBuilder: (context, index) {
          final item = items[index];
          return Card(
            margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
            child: ListTile(title: Text(item)),
          );
        },
      ),
    ),
  ],
)`,
      },
      {
        id: 't7-tips',
        title: '3. Efisiensi dengan Add const Modifiers',
        text: `Pada materi \`ListView\`, setelah struktur layar terbentuk, periksa peringatan analisis kode pada editor (lampu kuning di sebelah widget statis seperti \`TextField\`, \`Icon\`, \`SizedBox\`) lalu pilih **Add 'const' modifiers everywhere in file** agar aplikasi berjalan lebih efisien.`,
      },
    ],
  },

  // ============================================================
  // 8. Grid View
  // ============================================================
  {
    id: 8,
    badge: 'Materi 8',
    category: 'Materi Teori • GridView',
    title: 'Grid View',
    subtitle: 'Menampilkan item dalam susunan grid 2 dimensi dengan GridView.count(), GridView.builder(), dan custom widget Card.',
    description: `\`GridView\` adalah widget untuk menampilkan data dalam bentuk **grid dua dimensi** (array 2D baris dan kolom) yang dapat digulir—biasanya berisi kartu gambar dan teks katalog.`,
    relatedPraktikum: [
      { id: 3, label: 'Modul 3: HomeScreen & ItemCard (GridView)' }
    ],
    sections: [
      {
        id: 't8-konstruktor',
        title: '1. Konstruktor & GridDelegate pada GridView',
        headers: ['Konstruktor / Delegate', 'Fungsi'],
        rows: [
          ['`GridView.count()`', 'Cara termudah untuk grid statis karena kita bisa langsung menentukan jumlah kolom atau baris yang diinginkan.'],
          ['`GridView.builder()` + `SliverGridDelegateWithFixedCrossAxisCount`', 'Membuat grid dinamis untuk data banyak/tak terbatas dengan **jumlah kolom tetap** (misal `crossAxisCount: 2`).'],
          ['`GridView.builder()` + `SliverGridDelegateWithMaxCrossAxisExtent`', 'Membuat grid dinamis yang otomatis menghitung jumlah kolom berdasarkan **lebar maksimum tiap sel**.'],
        ],
      },
      {
        id: 't8-pola-builder',
        title: '2. Pola GridView.builder & Custom Widget Kartu',
        text: `Agar kode \`GridView.builder\` tetap rapi, setiap sel pada \`itemBuilder\` mengembalikan **custom widget** (\`StatelessWidget\`) berbentuk \`Card\` dengan \`RoundedRectangleBorder\`, \`Expanded > ClipRRect > Image\`, dan teks label di bawahnya.`,
        language: 'dart',
        codeTitle: 'Contoh Pola GridView.builder 2 Kolom',
        highlightLines: [2, 3, 4, 6, 7],
        code: `GridView.builder(
  gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
    crossAxisCount: 2,
  ),
  padding: const EdgeInsets.all(8),
  itemCount: daftarItem.length,
  itemBuilder: (context, index) {
    final item = daftarItem[index];
    return ItemCard(data: item);
  },
)`,
      },
    ],
  },

  // ============================================================
  // 9. Navigasi Routing
  // ============================================================
  {
    id: 9,
    badge: 'Materi 9',
    category: 'Materi Teori • Navigasi & Routing',
    title: 'Navigasi Routing',
    subtitle: 'Mengelola tumpukan halaman dengan Navigator (push/pop), peta rute (initialRoute & routes), dan BottomNavigationBar.',
    description: `**Navigasi** adalah proses berpindah antar layar dalam aplikasi, sedangkan **routing** berkaitan dengan penentuan jalur rute untuk mencapai layar tujuan tertentu.`,
    relatedPraktikum: [
      { id: 7, label: 'Modul 7: MainScreen & Navigasi Detail' }
    ],
    sections: [
      {
        id: 't9-push-pop',
        title: '1. Navigator Stack: Push dan Pop',
        text: `Flutter mengelola layar dengan struktur **tumpukan (stack)** menggunakan widget \`Navigator\`:\n- **Push (\`Navigator.push\`)**: membuka layar baru dan menumpuknya di atas layar sebelumnya menggunakan \`MaterialPageRoute\`.\n- **Pop (\`Navigator.pop\`)**: mengeluarkan layar teratas dari tumpukan untuk kembali ke layar sebelumnya.`,
        language: 'dart',
        codeTitle: 'Contoh Navigator.push & Navigator.pop',
        code: `// Pindah ke SecondScreen
Navigator.push(
  context,
  MaterialPageRoute(builder: (context) => const SecondScreen()),
);

// Kembali ke layar sebelumnya
Navigator.pop(context);`,
      },
      {
        id: 't9-named-routes',
        title: '2. Routing dengan initialRoute & routes',
        text: `Properti \`initialRoute\` pada \`MaterialApp\` menentukan rute pertama saat aplikasi dibuka, sedangkan properti \`routes\` menyediakan peta hubungan antara nama rute (\`'/signin'\`, \`'/signup'\`, dll.) dan widget yang ditampilkan.`,
        language: 'dart',
        codeTitle: 'Peta Routing pada MaterialApp',
        highlightLines: [2, 3, 4, 5, 6],
        code: `MaterialApp(
  initialRoute: '/',
  routes: {
    '/': (context) => const MainScreen(),
    '/signin': (context) => SignInScreen(),
    '/signup': (context) => SignUpScreen(),
  },
)`,
      },
      {
        id: 't9-bottomnav',
        title: '3. Navigasi Tab Menggunakan BottomNavigationBar',
        text: `\`BottomNavigationBar\` adalah bilah navigasi di bawah layar yang berisi dua atau lebih \`BottomNavigationBarItem\`. Properti \`currentIndex\` menandai tab aktif, dan \`onTap(index)\` mengubah \`_currentIndex\` melalui \`setState()\` untuk mengganti layar pada \`body: _children[_currentIndex]\`. Untuk memberi warna latar bilah, bungkus dengan \`Theme(data: Theme.of(context).copyWith(canvasColor: Colors.deepPurple[50]), child: ...)\`.`,
        language: 'dart',
        codeTitle: 'Struktur BottomNavigationBar',
        highlightLines: [4, 5, 6, 7],
        code: `BottomNavigationBar(
  currentIndex: _currentIndex,
  onTap: (index) {
    setState(() {
      _currentIndex = index;
    });
  },
  selectedItemColor: Colors.deepPurple,
  unselectedItemColor: Colors.deepPurple[100],
  showUnselectedLabels: true,
  items: const [
    BottomNavigationBarItem(icon: Icon(Icons.home), label: 'Home'),
    BottomNavigationBarItem(icon: Icon(Icons.search), label: 'Search'),
  ],
)`,
      },
    ],
  },

  // ============================================================
  // 10. Interaksi Pengguna
  // ============================================================
  {
    id: 10,
    badge: 'Materi 10',
    category: 'Materi Teori • Interaksi Pengguna',
    title: 'Interaksi Pengguna',
    subtitle: 'Memahami event handling, Stream, perbedaan InkWell vs GestureDetector, serta latihan kapsul interaction.',
    description: `**Event** mengacu pada kejadian atau tindakan selama aplikasi berjalan (ketukan, sentuhan, masukan keyboard, atau perubahan status), sedangkan **event handling** adalah proses menanggapinya lewat *callback functions* (seperti \`onPressed\` atau \`onTap\`).`,
    relatedPraktikum: [
      { id: 4, label: 'Modul 4: Tap Hasil Search' },
      { id: 7, label: 'Modul 7: InkWell ItemCard & Tombol Back' },
    ],
    sections: [
      {
        id: 't10-stream-state',
        title: '1. Event Handling, Stream & Reactive Programming',
        text: `- **Callback**: fungsi yang dijalankan saat event terjadi (\`onPressed\`, \`onTap\`).\n- **Stream & StreamController**: mengelola aliran data berkelanjutan seiring waktu (mis. masukan pengguna yang terus berubah).\n- **Reactive State**: UI dibangun ulang saat data berubah menggunakan \`StatefulWidget\` + \`setState\`, \`GlobalKey\` (mengakses state antar widget), atau \`InheritedWidget\` (membagikan state ke dalam hierarki widget tanpa *passing* manual).`,
      },
      {
        id: 't10-inkwell-vs-gesture',
        title: '2. Perbandingan InkWell vs GestureDetector',
        headers: ['Aspek', '`InkWell`', '`GestureDetector`'],
        rows: [
          ['Efek Visual', 'Memberikan efek visual **"ink splash"** otomatis saat disentuh.', 'Tidak memberi efek visual otomatis (perlu widget tambahan jika ingin efek).'],
          ['Desain', 'Terkait dengan desain **Material**.', 'Lebih umum dan tidak terbatas pada desain Material.'],
          ['Fleksibilitas Gestur', 'Cocok untuk elemen UI/tombol yang dapat ditekan (`onTap`).', 'Lebih fleksibel menanggapi gestur khusus (`onTap`, `onDoubleTap`, `onLongPress`, *swipe*).'],
        ],
      },
      {
        id: 't10-latihan-interaction',
        title: '3. Latihan Slide: Aplikasi interaction (Kapsul GestureDetector)',
        text: `Buat proyek baru bernama \`interaction\` dengan \`Container\` biru berbentuk kapsul (\`height: 50\`, \`width: 150\`, \`borderRadius: BorderRadius.circular(25)\`) di tengah layar yang dibungkus \`GestureDetector\`. Ketika diketuk (\`onTap\`), diketuk dua kali (\`onDoubleTap\`), atau ditekan lama (\`onLongPress\`), label \`actionLabel\` di bawahnya diperbarui.`,
        language: 'dart',
        codeTitle: 'interaction — lib/main.dart',
        highlightLines: [11, 21, 22, 23],
        code: `import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: HomeScreen()));

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});
  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  String actionLabel = 'Belum ada aksi';

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Interaction')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            GestureDetector(
              onTap: () => setState(() => actionLabel = 'Pengguna melakukan Tap'),
              onDoubleTap: () => setState(() => actionLabel = 'Pengguna melakukan Double Tap'),
              onLongPress: () => setState(() => actionLabel = 'Pengguna melakukan Long Press'),
              child: Container(
                height: 50,
                width: 150,
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  shape: BoxShape.rectangle,
                  color: Colors.blue,
                  borderRadius: BorderRadius.circular(25),
                ),
                child: const Text('Aksi', style: TextStyle(color: Colors.white)),
              ),
            ),
            const SizedBox(height: 16),
            Text(actionLabel),
          ],
        ),
      ),
    );
  }
}`,
      },
    ],
  },

  // ============================================================
  // 11. Menangani Masukan Pengguna
  // ============================================================
  {
    id: 11,
    badge: 'Materi 11',
    category: 'Materi Teori • Menangani Masukan Pengguna',
    title: 'Menangani Masukan Pengguna',
    subtitle: 'Mengenal widget input Flutter, fungsi validator, pembuangan controller (dispose), serta validasi RegExp.',
    description: `Menangani masukan pengguna meliputi penerimaan input (teks, pilihan opsi, atau rentang nilai) dan **validasi input** agar data yang diterima sesuai syarat sebelum diteruskan atau disimpan.`,
    relatedPraktikum: [
      { id: 6, label: 'Modul 6: Validasi Password RegExp di SignUpScreen' }
    ],
    sections: [
      {
        id: 't11-widget-input',
        title: '1. Widget Masukan Pengguna di Flutter',
        headers: ['Widget', 'Fungsi'],
        rows: [
          ['`TextField`', 'Input teks dasar dari pengguna.'],
          ['`TextFormField`', 'Membungkus `TextField` dan mengintegrasikannya dengan `Form` untuk validasi.'],
          ['`Button`', 'Tombol untuk memicu aksi seperti mengirim formulir.'],
          ['`RadioButton` (`Radio`)', 'Memilih **satu** opsi dari sekelompok pilihan.'],
          ['`Checkbox`', 'Memilih **beberapa** opsi sekaligus dari daftar pilihan.'],
          ['`DropdownButton`', 'Memilih satu opsi dari menu daftar turun (*dropdown*).'],
          ['`Slider`', 'Memilih nilai dari rentang angka dengan menggeser pegangan slider.'],
        ],
      },
      {
        id: 't11-validator-dispose',
        title: '2. Validasi (validator & RegExp) serta dispose()',
        text: `- **Fungsi \`validator\`**: menerima teks masukan pengguna; kembalikan \`String\` pesan kesalahan jika tidak valid, atau \`null\` jika input sudah benar.\n- **\`RegExp\`**: memeriksa pola karakter tertentu (contohnya syarat password minimal 8 karakter dan kombinasi \`[A-Z]\`, \`[a-z]\`, \`[0-9]\`, karakter khusus \`[!@#$%^&*(),.?":{}|<>]\`).\n- **\`dispose()\`**: semua \`TextEditingController\` wajib dibersihkan dari memori ketika layar tidak lagi digunakan.`,
      },
      {
        id: 't11-latihan-alfabet',
        title: '3. Latihan Slide: Aplikasi Validasi Masukan Alfabet (A–Z, a–z)',
        text: `Latihan pada slide meminta membuat aplikasi input teks yang **hanya menerima karakter alfabet \`A–Z\` dan \`a–z\`**. Ketika tombol **Kirim** ditekan, input diperiksa memakai \`RegExp\`: jika kosong atau berisi non-alfabet tampilkan pesan error di bawah \`TextField\`, dan jika valid cetak nilainya ke log menggunakan \`print()\`.`,
        language: 'dart',
        codeTitle: 'Contoh Metode Validasi Alfabet dengan RegExp',
        highlightLines: [2, 6, 7],
        code: `void _validasiInput() {
  final input = _controller.text.trim();
  if (input.isEmpty) {
    setState(() => _errorText = 'Masukan tidak boleh kosong');
    return;
  }
  if (!RegExp(r'^[a-zA-Z]+$').hasMatch(input)) {
    setState(() => _errorText = 'Hanya boleh berisi huruf alfabet A-Z atau a-z');
    return;
  }
  setState(() => _errorText = null);
  print('Masukan valid: $input');
}`,
      },
    ],
  },

  // ============================================================
  // 12. Penyimpanan Data Lokal
  // ============================================================
  {
    id: 12,
    badge: 'Materi 12',
    category: 'Materi Teori • Penyimpanan Data Lokal',
    title: 'Penyimpanan Data Lokal',
    subtitle: 'Membandingkan SharedPreferences dan SQLite serta operasi simpan, ambil, dan hapus data lokal secara asinkron.',
    description: `Penyimpanan data lokal menjaga agar informasi pengguna tetap tersimpan di perangkat meskipun aplikasi ditutup. Dua mekanisme yang umum dipakai di Flutter adalah **SharedPreferences** dan **SQLite**.`,
    relatedPraktikum: [
      { id: 8, label: 'Modul 8: Simpan Akun ke SharedPreferences' },
      { id: 9, label: 'Modul 9: Favorit Persisten' },
    ],
    sections: [
      {
        id: 't12-perbandingan',
        title: '1. Perbedaan SharedPreferences vs SQLite',
        headers: ['Aspek', '`SharedPreferences`', '`SQLite`'],
        rows: [
          ['Jenis / Struktur', 'Pasangan **key-value** sederhana (`String`, `int`, `bool`, `double`).', 'Basis data relasional berupa **tabel terstruktur** dengan skema.'],
          ['Kompleksitas', 'Mudah diakses dan tidak perlu skema tabel; cocok untuk data kecil (pengaturan, status login, preferensi).', 'Lebih kompleks namun kuat untuk query lanjutan, filter, dan relasi antar tabel.'],
          ['Skala Aplikasi', 'Data sederhana berukuran kecil.', 'Skala besar dengan data kompleks dan terstruktur.'],
        ],
      },
      {
        id: 't12-sharedprefs',
        title: '2. Penggunaan SharedPreferences (Init, Simpan, Ambil, Hapus)',
        text: `Tambahkan paket \`shared_preferences\` dari \`pub.dev\` ke \`pubspec.yaml\` lalu klik \`Pub get\`. Pemanggilan \`SharedPreferences.getInstance()\` bersifat asinkron sehingga method harus memakai \`async\` dan \`await\`.`,
        language: 'dart',
        codeTitle: 'Operasi Dasar SharedPreferences',
        highlightLines: [2, 5, 9, 13],
        code: `// 1. Inisialisasi
final SharedPreferences prefs = await SharedPreferences.getInstance();

// 2. Menyimpan data (setString, setBool, dll.)
await prefs.setString('username', 'andi');
await prefs.setBool('isSignedIn', true);

// 3. Mengambil data
final String username = prefs.getString('username') ?? '';
final bool isSignedIn = prefs.getBool('isSignedIn') ?? false;

// 4. Menghapus data
await prefs.remove('username');`,
      },
    ],
  },

  // ============================================================
  // 13. Otentikasi Pengguna Sederhana (PDF Bagian 1 & 2)
  // ============================================================
  {
    id: 13,
    badge: 'Materi 13',
    category: 'Materi Teori • PDF Otentikasi Bagian 1 & 2',
    title: 'Otentikasi Pengguna Sederhana',
    subtitle: 'Konsep kriptografi, algoritma enkripsi (AES), contoh aplikasi CryptoText, dan proyek authentication dengan encrypt + SharedPreferences + logger.',
    description: `Untuk melindungi data sensitif pengguna (seperti username dan kata sandi) saat disimpan di penyimpanan lokal \`SharedPreferences\`, kita menerapkan **kriptografi**—khususnya enkripsi simetris **AES** menggunakan paket \`encrypt\`.`,
    relatedPraktikum: [
      { id: 8, label: 'Modul 8: Enkripsi AES pada Akun Wisata Candi' }
    ],
    sections: [
      {
        id: 't13-kriptografi',
        title: '1. Konsep Kriptografi, 6 Tujuan & Jenis Algoritma',
        text: `- **Enkripsi**: mengubah teks/data asli menjadi bentuk acak (*ciphertext*) memakai algoritma dan kunci enkripsi.\n- **Dekripsi**: mengembalikan *ciphertext* menjadi bentuk aslinya menggunakan kunci yang sama.\n- **6 Tujuan Penggunaan Kriptografi**: (1) Keamanan & Kerahasiaan, (2) Integritas Data, (3) Otentikasi, (4) Non-repudiasi, (5) Manajemen Kunci, dan (6) Ketersediaan Data.`,
        headers: ['Kategori / Paket', 'Penjelasan & Contoh'],
        rows: [
          ['Algoritma Simetris', 'Satu kunci untuk enkripsi & dekripsi. Contoh: **AES**, DES, 3DES.'],
          ['Algoritma Asimetris & Hash', 'Asimetris memakai kunci publik & privat (RSA, ECC, DSA); Hash menghasilkan digest satu arah (SHA-256, MD5).'],
          ['Algoritma Hybrid', 'Menggabungkan simetris dan asimetris, mis. PGP serta RSA + Diffie-Hellman.'],
          ['Pustaka Flutter', '`encrypt`, `crypto`, `flutter_secure_storage`, `pointycastle`, dan implementasi kustom.'],
        ],
      },
      {
        id: 't13-cryptotext',
        title: '2. Contoh Penerapan 1: Proyek CryptoText (AES Encrypt & Decrypt)',
        text: `Pada proyek \`cryptotext\`, tambahkan paket \`encrypt\` di \`pubspec.yaml\`. Proses AES membutuhkan \`encrypt.Key.fromLength(32)\` dan \`encrypt.IV.fromLength(16)\` (*Initialization Vector*) yang sama saat enkripsi maupun dekripsi, lalu hasilnya diubah ke string menggunakan \`.base64\`.`,
        language: 'dart',
        codeTitle: 'cryptotext — lib/main.dart',
        highlightLines: [22, 23, 81, 82, 95, 96],
        code: `import 'package:flutter/material.dart';
import 'package:encrypt/encrypt.dart' as encrypt;

void main() {
  runApp(const CryptoText());
}

class CryptoText extends StatelessWidget {
  const CryptoText({super.key});
  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'CryptoText',
      home: HomeScreen(),
    );
  }
}

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});
  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  final TextEditingController _textEditingController = TextEditingController();
  final encrypt.Key _key = encrypt.Key.fromLength(32);
  final iv = encrypt.IV.fromLength(16);

  String _encryptedText = '';
  String _decryptedText = '';
  String? _errorText;
  bool _isDecryptButtonEnabled = false;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('CryptoText')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            TextField(
              controller: _textEditingController,
              decoration: InputDecoration(
                labelText: 'Input text',
                errorText: _errorText,
                border: const OutlineInputBorder(),
              ),
              onChanged: _onTextChanged,
            ),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: () {
                String inputText = _textEditingController.text;
                if (inputText.isNotEmpty) {
                  _encryptText(inputText);
                } else {
                  setState(() => _errorText = 'Input cannot be empty');
                }
              },
              child: const Text('Encrypt'),
            ),
            const SizedBox(height: 10),
            Text('Encrypted text: $_encryptedText', style: const TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: _isDecryptButtonEnabled && _encryptedText.isNotEmpty
                  ? () => _decryptText(_encryptedText)
                  : null,
              child: const Text('Decrypt'),
            ),
            const SizedBox(height: 10),
            Text('Decrypted text: $_decryptedText', style: const TextStyle(fontWeight: FontWeight.bold)),
          ],
        ),
      ),
    );
  }

  void _onTextChanged(String text) {
    setState(() {
      _isDecryptButtonEnabled = text.isNotEmpty;
      _encryptedText = '';
      _decryptedText = '';
      _errorText = null;
    });
  }

  void _encryptText(String text) {
    try {
      final encrypter = encrypt.Encrypter(encrypt.AES(_key));
      final encrypted = encrypter.encrypt(text, iv: iv);
      setState(() => _encryptedText = encrypted.base64);
    } catch (e, stackTrace) {
      print('Error encrypting text: $e, stackTrace: $stackTrace');
    }
  }

  void _decryptText(String text) {
    try {
      final encrypter = encrypt.Encrypter(encrypt.AES(_key));
      final decrypted = encrypter.decrypt64(text, iv: iv);
      setState(() => _decryptedText = decrypted);
    } catch (e, stackTrace) {
      print('Error decrypting text: $e, stackTrace: $stackTrace');
    }
  }
}`,
      },
      {
        id: 't13-auth-pubspec',
        title: '3. Contoh Penerapan 2 (authentication): pubspec.yaml',
        text: `Pada proyek \`authentication\`, selain \`encrypt\` dan \`shared_preferences\`, ditambahkan paket \`logger\` sebagai pengganti \`print()\` untuk pencatatan debug yang lebih baik.`,
        language: 'yaml',
        codeTitle: 'authentication — pubspec.yaml',
        highlightLines: [4, 5, 6],
        code: `dependencies:
  flutter:
    sdk: flutter
  encrypt: ^5.0.3
  shared_preferences: ^2.2.2
  logger: ^2.0.2+1`,
      },
      {
        id: 't13-auth-main',
        title: '4. Contoh Penerapan 2 (authentication): SignUp, SignIn & HomeScreen',
        text: `Saat **Sign Up**, data pengguna dienkripsi memakai AES lalu \`username\`, \`password\`, \`key\`, dan \`iv\` disimpan ke \`SharedPreferences\` dalam format \`.base64\`. Saat **Sign In**, data diambil kembali dan didekripsi memakai \`Key.fromBase64\` & \`IV.fromBase64\`; jika cocok, navigasi menuju \`HomeScreen\` lewat \`Navigator.pushReplacement\`.`,
        language: 'dart',
        codeTitle: 'authentication — lib/main.dart',
        highlightLines: [52, 53, 54, 55, 114, 117],
        code: `import 'package:flutter/material.dart';
import 'package:encrypt/encrypt.dart' as encrypt;
import 'package:shared_preferences/shared_preferences.dart';
import 'package:logger/logger.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      home: SignInScreen(),
    );
  }
}

class SignUpScreen extends StatelessWidget {
  final TextEditingController _usernameController = TextEditingController();
  final TextEditingController _passwordController = TextEditingController();
  final Logger _logger = Logger();
  SignUpScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Sign Up')),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: <Widget>[
            TextField(controller: _usernameController, decoration: const InputDecoration(labelText: 'Username', border: OutlineInputBorder())),
            const SizedBox(height: 20),
            TextField(controller: _passwordController, decoration: const InputDecoration(labelText: 'Password', border: OutlineInputBorder()), obscureText: true),
            const SizedBox(height: 20),
            ElevatedButton(onPressed: () => _performSignUp(context), child: const Text('Sign Up')),
          ],
        ),
      ),
    );
  }

  void _performSignUp(BuildContext context) async {
    final prefs = await SharedPreferences.getInstance();
    final username = _usernameController.text;
    final password = _passwordController.text;
    if (username.isEmpty || password.isEmpty) {
      _logger.e('Username or password cannot be empty');
      return;
    }
    final key = encrypt.Key.fromLength(32);
    final iv = encrypt.IV.fromLength(16);
    final encrypter = encrypt.Encrypter(encrypt.AES(key));
    await prefs.setString('username', encrypter.encrypt(username, iv: iv).base64);
    await prefs.setString('password', encrypter.encrypt(password, iv: iv).base64);
    await prefs.setString('key', key.base64);
    await prefs.setString('iv', iv.base64);
    _logger.d('Sign up succeeded');
    if (context.mounted) Navigator.pop(context);
  }
}

class SignInScreen extends StatelessWidget {
  final TextEditingController _usernameController = TextEditingController();
  final TextEditingController _passwordController = TextEditingController();
  final Logger _logger = Logger();
  SignInScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Sign In')),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: <Widget>[
            TextField(controller: _usernameController, decoration: const InputDecoration(labelText: 'Username', border: OutlineInputBorder())),
            const SizedBox(height: 20),
            TextField(controller: _passwordController, decoration: const InputDecoration(labelText: 'Password', border: OutlineInputBorder()), obscureText: true),
            const SizedBox(height: 20),
            ElevatedButton(onPressed: () => _performSignIn(context), child: const Text('Sign In')),
            const SizedBox(height: 20),
            TextButton(
              onPressed: () => Navigator.push(context, MaterialPageRoute(builder: (_) => SignUpScreen())),
              child: const Text('Sign Up'),
            ),
          ],
        ),
      ),
    );
  }

  void _performSignIn(BuildContext context) async {
    final prefs = await SharedPreferences.getInstance();
    final username = _usernameController.text;
    final password = _passwordController.text;
    if (username.isEmpty || password.isEmpty) {
      _logger.e('Username and password cannot be empty');
      return;
    }
    final keyString = prefs.getString('key') ?? '';
    final ivString = prefs.getString('iv') ?? '';
    if (keyString.isEmpty || ivString.isEmpty) {
      _logger.e('No stored credentials found');
      return;
    }
    final encrypter = encrypt.Encrypter(encrypt.AES(encrypt.Key.fromBase64(keyString)));
    final iv = encrypt.IV.fromBase64(ivString);
    final decryptedUsername = encrypter.decrypt64(prefs.getString('username') ?? '', iv: iv);
    final decryptedPassword = encrypter.decrypt64(prefs.getString('password') ?? '', iv: iv);
    if (username == decryptedUsername && password == decryptedPassword) {
      _logger.d('Sign in succeeded');
      if (context.mounted) {
        Navigator.pushReplacement(context, MaterialPageRoute(builder: (_) => const HomeScreen()));
      }
    } else {
      _logger.e('Username or password is incorrect');
    }
  }
}

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Home')),
      body: const Center(child: Text('Welcome!')),
    );
  }
}`,
      },
    ],
  },
]
