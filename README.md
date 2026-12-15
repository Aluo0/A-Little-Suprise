# demo-napis

Website single-page romantis bertema "ngajak balikan mantan". Pure static: HTML, CSS, dan JavaScript vanilla. Semua gambar dekoratif memakai `<img>` di dalam wrapper berukuran tetap.

## Jalankan

Langsung buka `index.html`, atau jalankan server lokal:

```bash
cd demo-napis
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Ganti foto & caption (paling penting)

Foto sudah dipasang dari file yang ada di `assets/` dengan nama jelas:

| File | Dipakai di | Caption sekarang (bisa diganti) |
| --- | --- | --- |
| `assets/foto-1.jpg` | momen 01 | "Senyum yang masih aku ingat" |
| `assets/foto-2.jpg` | momen 02 | "Satu hari yang tenang" |
| `assets/foto-3.jpg` | momen 03 | "Momen kecil favoritku" |
| `assets/foto-4.jpg` | momen 04 | "Ketawa yang aku kangenin" |
| `assets/foto-5.jpg` | momen 05 | "Kita, apa adanya" |
| `assets/foto-6.jpg` | momen 06 | "Yang pengin aku ulang" |

Cara ganti caption: buka `index.html`, cari `[CAPTION_1]` sampai `[CAPTION_6]`, lalu ganti teks di sebelahnya.

Cara ganti foto: timpa file `foto-1.jpg` s/d `foto-6.jpg` dengan foto baru (nama sama), atau ganti `src`-nya di `index.html`. Contoh:

```html
<img src="assets/foto-1.jpg" alt="Foto kenangan berdua 1" width="899" height="1599" loading="lazy" decoding="async">
```

Catatan: grid foto otomatis memakai rasio 4:5 (`object-fit: cover`), jadi foto portrait/landscape tetap rapi.

## Placeholder lain yang perlu diganti

Cari komentar placeholder di `index.html`:

| Placeholder | Lokasi |
| --- | --- |
| `[NAMA_UNTUK]` | teks `Sayang` di heading hero |
| `[PESAN_FULL]` | seluruh isi `.letter__body` di section surat |
| `[ALASAN_1..4]` | emoji dan teks di kartu alasan |
| `[GAMBAR_AMPLOP]` | `assets/envelope.png` pada float kiri-atas |
| `[GAMBAR_HATI]` | `assets/heart.png` pada float kanan-bawah |
| `[GAMBAR_HERO_UTAMA]` | `assets/hero-envelope.png` pada amplop utama |

## Detail

- Font: Playfair Display + Poppins (cursive diganti agar lebih mudah dibaca).
- Loading screen: sekitar 4 detik, empat tahap teks, progress bar.
- Amplop utama: klik untuk membuka surat, lalu halaman scroll otomatis.
- Reveal: Intersection Observer, hanya aktif saat JavaScript tersedia.
- Confetti: `canvas-confetti` via jsDelivr. Kalau CDN gagal, halaman tetap berjalan.
- Responsif: grid foto 2 kolom di mobile, 3 kolom di desktop.
- `prefers-reduced-motion` dihormati.
- Semua jawaban tetap bisa diklik; tidak ada tombol yang menghilang.
