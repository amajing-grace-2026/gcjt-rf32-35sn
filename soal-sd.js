// Tes Minat & Bakat untuk SD. Bahasa sederhana, 12 soal.
// Tiap pilihan: [teks, kode minat, penjelasan singkat]
window.TES = {
  id: 'sd',
  namaJenjang: 'SD',
  judul: 'Tes Minat & Bakat untuk SD',
  intro: '<p>Tes ini punya <b>12 soal</b>. Pilih jawaban yang paling kamu suka.</p><p>Tidak ada jawaban yang salah. Di akhir, kamu akan tahu <b>minat</b> dan <b>bakat</b>-mu, dan penjelasan untuk setiap jawaban.</p>',
  introMut: 'Pilih yang benar-benar kamu suka, bukan yang menurut orang lain bagus. Hasil hanya disimpan di perangkat ini.',
  tombolAkhir: 'Lihat hasilku',
  teksSeimbang: 'Hasilmu seimbang. Kamu punya minat di beberapa bidang sekaligus. Itu bagus, karena kamu bisa mencoba banyak hal.',
  labelSaran: 'Kegiatan yang cocok untukmu',
  catatan: 'Hasil ini untuk mengenali minat, bukan menilai pintar atau tidak. Minatmu bisa berubah seiring waktu. Ceritakan hasilnya ke orang tua atau guru ya.',
  urut: ['SENI', 'SAINS', 'TEKNO', 'SOSIAL', 'OLAHRAGA'],
  kategori: {
    SENI: { nama: 'Seni & Cerita', ikon: '🎨', warna: '#ec4899',
      ringkas: 'Kamu suka berimajinasi, menggambar, bernyanyi, dan bercerita. Duniamu penuh warna!',
      bakat: 'Imajinasi dan kreativitas. Kamu bisa membuat sesuatu yang baru dan indah.',
      saran: ['Menggambar atau mewarnai setiap minggu', 'Ikut paduan suara atau kelas menari', 'Menulis cerita pendek tentang hal yang kamu suka'] },
    SAINS: { nama: 'Sains & Alam', ikon: '🔬', warna: '#10b981',
      ringkas: 'Kamu suka bertanya "kenapa?" dan "bagaimana?". Kamu senang memperhatikan hewan, tanaman, dan benda di sekitarmu.',
      bakat: 'Rasa ingin tahu dan kemampuan mengamati. Kamu teliti melihat hal-hal kecil.',
      saran: ['Merawat tanaman atau hewan peliharaan', 'Mencoba percobaan sederhana, misalnya menanam kacang hijau', 'Membaca buku tentang hewan dan luar angkasa'] },
    TEKNO: { nama: 'Teknologi & Berhitung', ikon: '💻', warna: '#3b82f6',
      ringkas: 'Kamu suka teka-teki, angka, dan cara kerja mesin. Kamu senang mencari pola dan jalan keluar.',
      bakat: 'Logika dan berpikir runtut. Kamu bisa memecahkan masalah langkah demi langkah.',
      saran: ['Bermain puzzle dan teka-teki logika', 'Belajar membuat program sederhana lewat permainan blok', 'Merakit mainan atau bermain lego'] },
    SOSIAL: { nama: 'Suka Menolong & Mengajak', ikon: '🤝', warna: '#f59e0b',
      ringkas: 'Kamu senang membantu teman dan mengajak semua orang ikut. Kamu peka pada perasaan orang lain.',
      bakat: 'Empati dan kerja sama. Teman-temanmu merasa nyaman bersamamu.',
      saran: ['Jadi ketua kelompok atau tutor untuk teman', 'Ikut kegiatan sosial di sekolah, misalnya PMR', 'Jadi teman yang mau mendengarkan'] },
    OLAHRAGA: { nama: 'Olahraga & Bergerak', ikon: '⚽', warna: '#ef4444',
      ringkas: 'Kamu suka bergerak, berlari, dan bermain bersama. Tubuhmu aktif dan semangatmu tinggi.',
      bakat: 'Koordinasi tubuh dan semangat juang. Kamu cepat belajar gerakan baru.',
      saran: ['Ikut sepak bola, renang, atau bulu tangkis', 'Main permainan tim saat istirahat', 'Berlatih lari atau senam setiap pagi'] }
  },
  soal: [
    { t: 'Waktu istirahat di sekolah, kamu paling suka…', p: [
      ['🎨 Menggambar atau mewarnai di pojok kelas.', 'SENI', 'Kamu senang berkarya dengan tangan dan warna. Itu tanda minat di bidang seni.'],
      ['🐜 Mengamati semut atau tanaman di halaman.', 'SAINS', 'Kamu suka memperhatikan alam. Itu tanda rasa ingin tahumu besar.'],
      ['🧩 Main teka-teki atau puzzle bersama teman.', 'TEKNO', 'Kamu suka mencari jalan keluar dari masalah. Itu tanda kamu suka berpikir logis.'],
      ['⚽ Main kejar-kejaran dan sepak bola.', 'OLAHRAGA', 'Kamu suka bergerak dan aktif. Itu tanda kamu senang berolahraga.']] },
    { t: 'Kalau ada tugas kelompok, kamu biasanya…', p: [
      ['🤝 Membagi tugas supaya semua teman ikut.', 'SOSIAL', 'Kamu senang mengajak dan membantu teman. Itu tanda kamu peduli pada kelompok.'],
      ['🖌️ Membuat poster atau hiasan kelompok.', 'SENI', 'Kamu suka membuat hasil yang indah dan menarik.'],
      ['🔢 Menghitung dan membuat tabel.', 'TEKNO', 'Kamu suka angka dan susunan yang rapi.'],
      ['🔍 Mencari jawaban dari buku atau alam.', 'SAINS', 'Kamu suka meneliti dan mencari fakta.']] },
    { t: 'Hadiah ulang tahun yang paling kamu suka…', p: [
      ['📚 Buku tentang hewan dan luar angkasa.', 'SAINS', 'Kamu senang belajar tentang dunia di sekitarmu.'],
      ['🎨 Cat air dan kertas gambar yang bagus.', 'SENI', 'Kamu senang berkarya dengan bahan-bahan kreatif.'],
      ['🤖 Mainan robot yang bisa dirakit.', 'TEKNO', 'Kamu senang membuat dan memahami cara kerja sesuatu.'],
      ['🏀 Bola untuk main bersama teman.', 'OLAHRAGA', 'Kamu senang bermain dan bergerak.']] },
    { t: 'Pelajaran di sekolah yang paling kamu suka…', p: [
      ['🎵 Seni budaya dan menyanyi.', 'SENI', 'Kamu senang mengekspresikan diri lewat seni.'],
      ['🌱 IPA, tentang tumbuhan dan hewan.', 'SAINS', 'Kamu senang mempelajari makhluk hidup dan alam.'],
      ['🔢 Matematika yang ada teka-tekinya.', 'TEKNO', 'Kamu senang angka dan logika.'],
      ['🏃 Pendidikan jasmani.', 'OLAHRAGA', 'Kamu senang bergerak dan belajar lewat tubuh.']] },
    { t: 'Kalau temanmu sedang sedih, kamu…', p: [
      ['🤗 Menemaninya dan mendengarkan ceritanya.', 'SOSIAL', 'Kamu peka pada perasaan orang lain.'],
      ['🖍️ Membuatkan gambar lucu untuknya.', 'SENI', 'Kamu menghibur dengan karya yang kamu buat.'],
      ['⚽ Mengajaknya main bola supaya ceria lagi.', 'OLAHRAGA', 'Kamu percaya gerak dan permainan bisa membuat hati senang.'],
      ['🐶 Mengajaknya melihat hewan peliharaan.', 'SAINS', 'Kamu suka menghibur dengan hal-hal dari alam.']] },
    { t: 'Kalau diberi uang jajan, kamu akan…', p: [
      ['🌻 Membeli benih bunga untuk ditanam.', 'SAINS', 'Kamu suka merawat makhluk hidup dan melihatnya tumbuh.'],
      ['🎨 Membeli alat gambar baru.', 'SENI', 'Kamu suka menambah alat untuk berkarya.'],
      ['🍪 Membagi jajan untuk teman-teman.', 'SOSIAL', 'Kamu suka berbagi dan membuat orang lain senang.'],
      ['🏸 Membeli raket atau bola baru.', 'OLAHRAGA', 'Kamu suka alat untuk bermain dan bergerak.']] },
    { t: 'Sebelum tidur, kamu lebih suka…', p: [
      ['🔭 Melihat bintang dan bulan dari jendela.', 'SAINS', 'Kamu suka memperhatikan langit dan bertanya tentang luar angkasa.'],
      ['✍️ Membayangkan cerita atau gambar baru.', 'SENI', 'Kamu punya imajinasi yang kuat.'],
      ['🧱 Menyusun balok atau lego.', 'TEKNO', 'Kamu suka membangun dan membuat susunan.'],
      ['🤸 Peregangan dan senam ringan.', 'OLAHRAGA', 'Kamu suka menjaga tubuh tetap aktif.']] },
    { t: 'Di rumah, kamu biasanya…', p: [
      ['🖥️ Belajar atau main game yang butuh berpikir.', 'TEKNO', 'Kamu suka tantangan yang harus dipikirkan.'],
      ['🧹 Membantu orang tua membereskan rumah.', 'SOSIAL', 'Kamu suka membantu keluarga.'],
      ['🎶 Bernyanyi atau menari sambil bekerja.', 'SENI', 'Kamu suka menyisipkan musik dan gerak dalam kegiatan.'],
      ['🪴 Merawat tanaman di pot.', 'SAINS', 'Kamu suka merawat makhluk hidup.']] },
    { t: 'Kalau ada lomba di sekolah, kamu ingin ikut…', p: [
      ['🎤 Lomba menyanyi atau menggambar.', 'SENI', 'Kamu suka tampil dengan karya kreatif.'],
      ['🔬 Lomba karya ilmiah sederhana.', 'SAINS', 'Kamu suka meneliti dan membuktikan sesuatu.'],
      ['🧠 Lomba cerdas cermat matematika.', 'TEKNO', 'Kamu suka menyelesaikan soal dengan cepat dan tepat.'],
      ['🥇 Lomba lari atau sepak bola.', 'OLAHRAGA', 'Kamu suka berlomba dan bergerak cepat.']] },
    { t: 'Kalau kamu jadi ketua kelas, hal pertama yang kamu lakukan…', p: [
      ['💬 Mengajak teman berbicara dan mendengar pendapat mereka.', 'SOSIAL', 'Kamu suka mengajak semua orang ikut serta.'],
      ['📋 Membuat jadwal piket yang rapi.', 'TEKNO', 'Kamu suka aturan dan susunan yang jelas.'],
      ['🖼️ Menghias mading kelas.', 'SENI', 'Kamu suka membuat tempat belajar jadi indah.'],
      ['🔎 Mencari tahu kenapa kelas sering kotor.', 'SAINS', 'Kamu suka mencari sebab sebelum mengambil tindakan.']] },
    { t: 'Saat belajar hal baru, kamu paling suka…', p: [
      ['🎨 Diajari lewat gambar atau cerita.', 'SENI', 'Kamu lebih mudah belajar lewat hal yang bisa dilihat dan dibayangkan.'],
      ['🧪 Melakukan percobaan sendiri.', 'SAINS', 'Kamu lebih mudah belajar lewat percobaan.'],
      ['🧩 Diajari lewat teka-teki.', 'TEKNO', 'Kamu lebih mudah belajar lewat tantangan berpikir.'],
      ['🏃 Belajar sambil bergerak, misalnya lewat permainan.', 'OLAHRAGA', 'Kamu lebih mudah belajar kalau tubuhmu ikut bergerak.']] },
    { t: 'Kalau libur panjang, kamu ingin…', p: [
      ['🏕️ Berkemah dan melihat burung di hutan.', 'SAINS', 'Kamu suka menjelajahi alam.'],
      ['🎭 Menonton pertunjukan atau konser.', 'SENI', 'Kamu suka menikmati karya seni.'],
      ['🏡 Membantu tetangga atau mengunjungi panti.', 'SOSIAL', 'Kamu suka berbuat baik untuk orang lain.'],
      ['🏊 Berenang bersama keluarga.', 'OLAHRAGA', 'Kamu suka aktivitas fisik yang seru.']] }
  ]
};
