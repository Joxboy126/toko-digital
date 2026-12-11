TOKO DIGITAL SEDERHANA — ANDROID + TERMUX
=========================================

APA YANG SUDAH ADA
- Halaman katalog produk digital yang responsif.
- Data produk dapat diedit di products.js.
- Tombol checkout akan membuka URL checkout yang Anda masukkan.
- Tidak ada server pembayaran atau penyimpanan data sensitif di dalam situs.

PENTING
Situs ini belum menerima pembayaran dan belum mengirim file otomatis.
Untuk otomatisasi sungguhan:
1. Daftarkan toko di platform penjualan digital yang mendukung penjual Indonesia.
2. Buat produk dan unggah file digital.
3. Aktifkan pembayaran serta pengiriman file otomatis di platform itu.
4. Salin URL checkout produk.
5. Tempel URL tersebut ke properti checkoutUrl di products.js.
6. Uji transaksi dengan nominal kecil atau mode uji jika tersedia.

INSTALASI DI TERMUX
1. Instal Termux dari sumber tepercaya (misalnya F-Droid atau rilis resmi GitHub).
2. Ekstrak folder toko-digital-termux ke penyimpanan HP.
3. Buka Termux, jalankan:

   termux-setup-storage
   pkg update -y
   pkg install python -y
   cd ~/storage/shared/Download/toko_digital_termux

   Jika folder diekstrak di lokasi lain, sesuaikan perintah cd.
4. Jalankan server lokal:

   python -m http.server 8080

5. Buka browser HP dan kunjungi:

   http://127.0.0.1:8080

6. Untuk menghentikan server, tekan CTRL+C di Termux.

EDIT PRODUK
Buka products.js dengan editor teks. Contoh:

checkoutUrl: "https://alamat-checkout-dari-platform-penjualan"

Jangan menebak URL checkout. Salin URL resmi dari dashboard platform penjualan.
Harga di katalog hanya tampilan; harga final harus sama dengan halaman checkout.

PUBLIKASI GRATIS
Situs statis dapat dipublikasikan melalui hosting statis gratis seperti GitHub Pages.
Publikasi memerlukan akun dan tindakan pemilik. Jangan pernah menaruh API key,
password, OTP, token rahasia, atau private key di file situs publik.

BATASAN
- Termux lokal hanya menampilkan situs di HP; tidak otomatis membuatnya online.
- Agar pelanggan bisa membeli, situs harus dipublikasikan.
- Pembayaran, pajak, biaya platform, refund, dan pengiriman file mengikuti aturan
  platform checkout yang dipilih.
- Tidak ada jaminan penjualan atau pendapatan.
