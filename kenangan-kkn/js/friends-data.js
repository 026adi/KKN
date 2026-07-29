/* =========================================================================
   DATA TEMAN-TEMAN KELOMPOK KKN
   =========================================================================
   Cara pakai:
   1. Taruh foto tiap teman di folder: assets/foto/teman/
      Nama file bebas, misalnya: budi.jpg, sarah.png, dll.
   2. Ganti nilai "photo" di bawah sesuai nama file foto kamu.
      Kalau foto belum ada / salah nama, otomatis muncul inisial nama
      di kotak gradien — jadi tidak akan error atau kosong.
   3. Ganti "name", "role", dan "note" sesuai teman kamu.
      "note" adalah pesan pribadi singkat untuk dia — akan muncul saat
      kartunya diklik/dibalik (seperti membalik polaroid).
   4. Mau nambah atau kurangi teman? Tinggal copy salah satu blok
      { ... } di bawah, atau hapus blok yang tidak perlu.
   ========================================================================= */

const FRIENDS = [
  {
    name: "Ady",
    role: "Ketua Kelompok",
    photo: "assets/foto/teman/Ady.jpeg",
    note: "Terima kasih sudah berusaha memastikan semuanya berjalan baik, meski kadang terlalu terburu-buru karena ingin semua orang pulang dengan cerita yang aman dan bahagia. ❤️"
  },
  {
    name: "Salima",
    role: "Sekretaris",
    photo: "assets/foto/teman/Salima.jpeg",
    note: "Bocil paling ceria di kelompok, terima kasih sudah membuat hari-hari KKN terasa lebih hidup dan penuh tawa. ❤️"
  },
  {
    name: "Aisa",
    role: "Sekretaris",
    photo: "assets/foto/teman/Aisa.jpeg",
    note: "Kelihatannya paling tegas saat memberi arahan, padahal sering panik dan takut juga, terima kasih sudah menjadi bagian penting dari cerita KKN ini. ❤️"
  },
  {
    name: "Datu",
    role: "Bendahara",
    photo: "assets/foto/teman/Datu.jpeg",
    note: "Terima kasih sudah menjadi orang yang selalu terlihat paling kuat, meski kami tahu ada hati yang kadang masih rapuh dan perlu dijaga. ❤️"
  },
  {
    name: "Adam",
    role: "Divisi Humas",
    photo: "assets/foto/teman/Adam.jpeg",
    note: "Walau sering terlihat seperti orang penting dengan dunianya sendiri, terima kasih sudah memilih berjalan dan bertumbuh bersama kami selama KKN ini. ❤️"
  },
  {
    name: "Gisca",
    role: "Divisi Humas",
    photo: "assets/foto/teman/Gisca.jpeg",
    note:  "Sosok keibuan yang selalu peduli dan siap membantu, terima kasih sudah membawa kehangatan khas Gunungkidul ke keluarga kecil ini. ❤️"
  },
  {
    name: "Afri",
    role: "Divisi Perlengkapan",
    photo: "assets/foto/teman/Afri.jpeg",
    note: "Selalu siap membantu siapa saja tanpa banyak bicara, kecuali kalau sudah ada telepon dari pacar yang langsung bikin mode patuh aktif. ❤️"
  },
  {
    name: "Afif",
    role: "Divisi Perlengkapan",
    photo: "assets/foto/teman/Apri.jpeg",
    note: "Kadang bikin kesal, kadang bikin ketawa, tapi entah bagaimana kamu selalu berhasil membuat suasana jadi lebih hidup. ❤️"
  },
   {
    name: "Aiko",
    role: "Divisi PDD",
    photo: "assets/foto/teman/Aiko.jpeg",
    note: "Bocil yang selalu siap mendengarkan cerita siapa saja, semoga kamu juga ingat bahwa dirimu sendiri sama pentingnya untuk diperhatikan. ❤️"
  },
   {
    name: "Abang Indra",
    role: "Divisi PDD",
    photo: "assets/foto/teman/Indra.jpeg",
    note: "Terima kasih sudah menjadi sosok abang bagi kami selama KKN ini, selalu mengayomi, membantu, dan membuat kami merasa punya tempat untuk bersandar layaknya adik sendiri. ❤️"
  },
];
