# Kenangan KKN

Halaman web kenangan KKN, bertema buku kenangan/scrapbook desa.

## Struktur folder

```
kenangan-kkn/
├── index.html                     ← buka file ini di browser untuk melihat halaman
├── css/
│   └── style.css                  ← semua tampilan/gaya visual
├── js/
│   ├── friends-data.js            ← EDIT DI SINI: nama, peran, foto, pesan tiap teman
│   └── script.js                  ← logika halaman (jangan perlu diubah)
└── assets/
    └── foto/
        ├── teman/                 ← taruh foto teman-teman kelompok di sini
        └── desa/                  ← opsional, foto desa/kelompok tambahan
```

## Cara mengedit

**Ganti isi teks (nama desa, tanggal, cerita, surat):**
Buka `index.html`, cari teks dalam kurung siku seperti `[ nama desa ]`
lalu ganti sesuai kelompok kamu.

**Ganti/tambah teman kelompok:**
Buka `js/friends-data.js` — setiap teman punya satu blok:
```js
{
  name: "Nama Teman",
  role: "Divisi Acara",
  photo: "assets/foto/teman/1.jpg",
  note: "Pesan pribadi untuk dia..."
}
```
Tinggal ganti nilainya, atau copy-paste blok untuk menambah teman baru.

**Ganti foto:**
Taruh file foto (jpg/png) di `assets/foto/teman/`, lalu sesuaikan
nama filenya di `photo` pada `friends-data.js`. Kalau foto belum ada,
kartu otomatis menampilkan inisial nama — jadi tidak akan rusak tampilannya.

## Cara membuka

Cukup buka `index.html` langsung di browser (double click).
Musik akan menyala saat tombol kaset di pojok kanan atas diklik
(musik dibuat langsung lewat kode, bukan file lagu, jadi tidak perlu
menambahkan file audio apa pun).

## Menaruh online (opsional)

Kalau mau dibagikan lewat link, folder ini bisa langsung di-upload ke:
- Netlify Drop (netlify.com/drop) — tinggal drag & drop foldernya
- GitHub Pages
- Vercel
