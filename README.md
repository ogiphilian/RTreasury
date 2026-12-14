# RTreasury — Sistem Keuangan Warga

Prototype MVP web responsif berdasarkan PRD RT Finance & Reporting System v1.0 (Desember 2026).

## Menjalankan

Aplikasi statis tanpa proses build. Untuk mode demo, buka `index.html`; untuk memuat modul Firebase, sajikan melalui HTTP atau Firebase Hosting karena browser module tidak berjalan dari `file://`. Data demo dan perubahan saat ini disimpan di `localStorage` browser.

## Alur yang tersedia

- Ringkasan kas, pemasukan/pengeluaran per bulan, arus kas, serta rekap iuran.
- Pencatatan transaksi dengan tanggal, jenis, kategori, nominal, metode pembayaran, bukti berkas, dan opsi persetujuan Ketua RT.
- Ubah/hapus transaksi dengan jejak perubahan.
- Data rumah tangga dan status aktif/nonaktif.
- Tagihan bulanan otomatis, pembayaran penuh/sebagian, dan hitung tunggakan.
- Anggaran tahunan per kategori dan realisasi pengeluaran.
- Laporan posisi kas, pemasukan/pengeluaran per kategori, iuran, dan realisasi anggaran; cetak browser ke PDF atau unduh CSV untuk Excel.
- Tampilan demo Bendahara, Ketua RT, dan Warga. Tampilan warga menggunakan ringkasan agregat.
- Unduh cadangan JSON.

## Status Firebase

- Proyek `rtreasury-rt3rw2` sudah ditautkan; aplikasi web RTreasury terdaftar dan client SDK Firebase diinisialisasi dari konfigurasi publik.
- Firestore Standard default database tersedia di `asia-southeast2` (Jakarta).
- Firestore Rules deny-all sudah dipublikasikan. Tidak ada data warga yang bisa dibaca/ditulis melalui Firestore sampai model dan izin berbasis role diimplementasikan.
- Transaksi dan data demo aplikasi saat ini masih tersimpan di `localStorage`; login Firebase, sinkronisasi Firestore, Storage bukti, serta bootstrap role belum tersambung.

## Batasan sebelum penggunaan nyata

- Pemilih peran hanya simulasi antarmuka. Ia bukan kontrol akses dan tidak boleh dipakai untuk melindungi data.
- Pemilih peran hanya simulasi antarmuka. Ia bukan kontrol akses dan tidak boleh dipakai untuk melindungi data.
- Audit lokal dapat diubah oleh pengguna browser; produksi perlu audit log server-side.
- Bukti transaksi dibatasi 500 KB dan tersimpan lokal.
- Ekspor spreadsheet saat ini berupa CSV yang kompatibel dengan Excel; PDF dibuat melalui dialog cetak browser.
- Data rumah dan transaksi bawaan adalah contoh, bukan data RT nyata.

Untuk penggunaan produksi, selesaikan login Firebase, bootstrap bendahara tepercaya, model koleksi dan Security Rules berbasis role, lalu Storage bukti dan backup sebelum memasukkan data warga. `firebase.json` menyiapkan Firebase Hosting untuk file statis.
