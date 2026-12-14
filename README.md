# RTreasury

Aplikasi web keuangan RT berbasis Firebase. Frontend statis memakai Firebase Authentication, Cloud Firestore, Firebase Storage, dan Firebase Hosting.

## Menyiapkan akses pertama

1. Aktifkan **Google** di Firebase Console → Authentication → Sign-in method.
2. Deploy Firestore dan Storage Security Rules dari repository ini.
3. Masuk ke RTreasury dengan akun bendahara. Aplikasi menampilkan UID akun.
4. Di Firestore Console buat dokumen `rts/rt04-rw08/members/{UID}` dengan field `uid` (string), `role` (string: `treasurer`, `chair`, atau `resident`), `displayName` (string), dan `createdAt` (timestamp).
5. Muat ulang aplikasi. Bendahara mengelola data; ketua dapat membaca data internal; warga hanya dapat membaca rekap publik agregat.

Peran anggota hanya dapat dibaca pemilik akun dan tidak dapat dibuat/diubah lewat aplikasi. Tambahkan anggota lain melalui Firebase Console sebagai administrator.

## Data dan batasan MVP

- Data internal tersimpan pada `rts/rt04-rw08/private/state`; rekap teragregasi berada pada `rts/rt04-rw08/public/summary`.
- Bukti transaksi disimpan di Storage pada path `rts/rt04-rw08/transactions/...`, maksimal 500 KB, hanya gambar atau PDF.
- Firestore menyimpan satu dokumen state untuk MVP; aplikasi menghentikan sinkronisasi jika payload mendekati 750 KB. Sistem dengan data/anggota yang lebih besar perlu migrasi ke dokumen per transaksi dan rumah tangga.
- Persetujuan transaksi oleh Ketua belum aktif. Ketua saat ini hanya dapat membaca data.
- Login Google harus diaktifkan sebelum pengguna dapat masuk.
- Security Rules adalah baseline prototipe. Periksa ulang skema, retensi bukti, audit log, dan prosedur pencadangan sebelum digunakan luas.

Deploy manual:

```sh
firebase deploy --only firestore:rules,storage,hosting --project rtreasury-rt3rw2
```
