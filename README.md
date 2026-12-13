# NYRA

Aplikasi diary Android dengan tema pastel dan logo bunga matahari.

## Fitur
- Menulis dengan 4 tema (Harian, Syukur, Refleksi, Curhat), pertanyaan pemantik, mood, dan 3 jenis huruf
- Simpan otomatis dan draf
- Kunci per tulisan: PIN (segel) atau kapsul waktu (baru bisa dibuka di tanggal tertentu)
- Jurnal dengan filter, pencarian, dan mode tersembunyi
- Kalender tulisan
- Kebiasaan harian (yang belum selesai di atas, hitungan +1, hari beruntun)
- Countdown acara penting dengan daftar persiapan
- Analitik: total kata, hari aktif, mood terbanyak, aktivitas favorit, jam paling sering menulis, grafik emosi, word cloud
- 11 template jurnal bergaya buku antik
- 8 tema warna, ukuran tulisan, ekspor dan pulihkan cadangan

Semua data tersimpan hanya di HP (tidak dikirim ke server).

## Cara mendapatkan APK
Setiap kali ada perubahan di branch `main`, GitHub Actions otomatis membuat APK.
Unduh dari tab **Releases** repo ini (file `NYRA-v1.0.x.apk`), atau dari tab **Actions** > build terbaru > *Artifacts*.

Untuk membuat ulang secara manual: tab **Actions** > **Build APK NYRA** > **Run workflow**.

## Struktur
- `android/app/src/main/assets/www/` — tampilan dan logika aplikasi (HTML, CSS, JavaScript)
- `android/app/src/main/java/com/nyra/diary/MainActivity.java` — pembungkus Android
- `.github/workflows/build-apk.yml` — proses build otomatis

## Kunci tanda tangan (penting agar pembaruan tidak menghapus data)
Tambahkan tiga secret di **Settings > Secrets and variables > Actions > New repository secret**:
- `KEYSTORE_BASE64` — isi file `nyra-release.b64`
- `KEYSTORE_PASSWORD` — kata sandi kunci
- `KEY_ALIAS` — `nyra`

Tanpa secret ini, setiap build memakai kunci sementara yang berbeda, sehingga APK baru tidak bisa dipasang menimpa versi lama.
Jangan pernah mengunggah file kunci (`.jks`) ke repo.
