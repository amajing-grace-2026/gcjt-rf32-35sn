// Tes Minat & Bakat untuk SMA. Bahasa lebih lengkap, 20 soal berbentuk situasi, 6 bidang minat.
// Tiap pilihan: [teks, kode minat, penjelasan]
window.TES = {
  id: 'sma',
  namaJenjang: 'SMA',
  judul: 'Tes Minat & Bakat untuk SMA',
  intro: '<p>Tes ini punya <b>20 soal situasi</b>. Setiap soal menggambarkan kegiatan atau pilihan nyata, dan kamu memilih yang paling mendekati kebiasaanmu.</p><p>Hasilnya menunjukkan <b>minat</b> utamamu, <b>bakat</b> yang terlihat dari pola jawabanmu, contoh <b>jurusan dan bidang</b> yang sejalan, serta penjelasan untuk setiap soal.</p>',
  introMut: 'Pilih jawaban yang paling sesuai dengan dirimu yang sekarang, bukan yang ingin kamu tunjukkan. Tidak ada jawaban benar atau salah. Hasil hanya disimpan di perangkat ini.',
  tombolAkhir: 'Lihat hasil analisis',
  teksSeimbang: 'Hasilmu seimbang. Kamu punya minat dari beberapa bidang sekaligus. Ini sering terjadi pada usia SMA, dan bisa jadi kekuatan karena kamu punya lebih banyak pilihan.',
  labelSaran: 'Contoh jurusan dan bidang yang sejalan',
  catatan: 'Minat hanya salah satu dasar memilih jurusan. Nilai, kemampuan belajar, biaya, dan kondisi keluarga juga penting. Contoh jurusan belum tentu tersedia di setiap kampus, jadi cek kurikulum dan syarat masuknya. Bicarakan hasil ini dengan guru BK atau orang tua.',
  urut: ['TEKNIK', 'SAINS', 'SENI', 'SOSIAL', 'BISNIS', 'DATA'],
  kategori: {
    TEKNIK: { nama: 'Teknik & Praktik', ikon: '🛠️', warna: '#f97316',
      ringkas: 'Kamu paling nyaman saat merancang, membuat, dan memperbaiki sesuatu yang nyata. Kamu suka melihat ide berubah jadi benda yang bisa dipakai.',
      bakat: 'Kemampuan memahami sistem fisik atau mekanik dan memecahkan masalah secara praktis. Kamu biasanya cekatan dalam bekerja dengan alat.',
      saran: ['Teknik Informatika, Teknik Elektro, Teknik Mesin', 'Arsitektur, Teknik Sipil, Teknik Otomotif', 'Desain Produk atau Teknologi Robotika'] },
    SAINS: { nama: 'Sains & Riset', ikon: '🔬', warna: '#10b981',
      ringkas: 'Kamu suka meneliti, menganalisis, dan memahami cara kerja alam atau data. Kamu tenang saat ada pertanyaan yang harus dibuktikan.',
      bakat: 'Berpikir analitis dan logis, serta sabar mengumpulkan bukti. Kamu teliti dan kritis terhadap jawaban yang belum jelas.',
      saran: ['Kedokteran, Farmasi, Kedokteran Gigi', 'Biologi, Kimia, Fisika, Matematika, Statistika', 'Ilmu Lingkungan atau Geologi'] },
    SENI: { nama: 'Seni & Kreasi', ikon: '🎨', warna: '#ec4899',
      ringkas: 'Kamu punya kepekaan terhadap keindahan dan cerita. Kamu suka mengekspresikan ide lewat desain, tulisan, musik, atau visual.',
      bakat: 'Imajinasi serta kemampuan visual atau bahasa yang kuat. Kamu bisa menyampaikan perasaan dan gagasan lewat karya.',
      saran: ['Desain Komunikasi Visual, Desain Interior, Desain Grafis', 'Film dan Animasi, Seni Musik, Seni Rupa', 'Sastra Indonesia atau Jurnalistik'] },
    SOSIAL: { nama: 'Sosial & Pelayanan', ikon: '🤝', warna: '#f59e0b',
      ringkas: 'Kamu peduli pada orang lain, senang membantu, dan mudah memahami perasaan. Kamu merasa berarti ketika hidup orang lain jadi lebih baik.',
      bakat: 'Empati, komunikasi yang hangat, dan kesabaran. Kamu mudah membangun kepercayaan dengan banyak orang.',
      saran: ['Pendidikan (PGSD, Pendidikan Matematika, Bimbingan dan Konseling)', 'Psikologi, Keperawatan, Kebidanan, Kesehatan Masyarakat', 'Kesejahteraan Sosial atau Pekerjaan Sosial'] },
    BISNIS: { nama: 'Bisnis & Kepemimpinan', ikon: '📈', warna: '#ef4444',
      ringkas: 'Kamu suka memimpin, meyakinkan orang, dan melihat peluang. Kamu tertarik pada cara membangun usaha dan memengaruhi keputusan.',
      bakat: 'Kemampuan memimpin, komunikasi yang persuasif, dan berpikir strategis. Kamu bisa menyusun tujuan lalu mengajak orang bergerak.',
      saran: ['Manajemen, Kewirausahaan, Bisnis Digital', 'Ilmu Komunikasi, Hubungan Internasional', 'Hukum, Ilmu Politik, atau Ekonomi'] },
    DATA: { nama: 'Data & Sistem', ikon: '📋', warna: '#6366f1',
      ringkas: 'Kamu rapi, teliti, dan suka sistem yang jelas. Kamu nyaman bekerja dengan angka, catatan, dan prosedur yang tertata.',
      bakat: 'Ketelitian, kemampuan mengatur, dan konsistensi. Kamu bisa diandalkan memastikan semuanya berjalan sesuai aturan.',
      saran: ['Akuntansi, Perpajakan, Keuangan', 'Sistem Informasi, Administrasi Bisnis', 'Arsip dan Perpustakaan, Administrasi Publik'] }
  },
  soal: [
    { t: 'Kamu mendapat tugas membuat sesuatu yang bisa dipakai di rumah. Kamu akan…', p: [
      ['Merancang alat sederhana dan mencoba membuatnya sendiri.', 'TEKNIK', 'Kamu suka mengubah ide menjadi benda nyata. Ini tanda minat yang kuat di bidang teknik dan praktik.'],
      ['Menyusun panduan langkah demi langkah yang bisa diikuti siapa saja.', 'DATA', 'Kamu suka sistem yang rapi dan bisa diulang. Ini kecenderungan kuat di bidang administrasi atau sistem.'],
      ['Mendesain tampilannya agar menarik dan punya makna.', 'SENI', 'Kamu mengutamakan keindahan dan cerita di balik sebuah karya.'],
      ['Memikirkan siapa yang akan memakainya, lalu memastikan mereka nyaman.', 'SOSIAL', 'Kamu fokus pada kebutuhan orang lain. Ini tanda kepedulian sosial yang kuat.']] },
    { t: 'Saat mengerjakan proyek sains, bagian yang paling kamu nikmati…', p: [
      ['Merancang percobaan dan menganalisis hasilnya.', 'SAINS', 'Kamu menikmati proses mencari bukti. Ini inti dari cara berpikir ilmiah.'],
      ['Mempresentasikan temuan ke juri atau kepala sekolah.', 'BISNIS', 'Kamu suka meyakinkan orang dengan hasil kerjamu. Ini tanda kemampuan komunikasi dan kepemimpinan.'],
      ['Menjelaskan hasilnya ke warga agar benar-benar bermanfaat.', 'SOSIAL', 'Kamu ingin ilmu yang dipelajari berdampak pada orang lain.'],
      ['Membuat visualisasi data yang menarik untuk dibaca.', 'SENI', 'Kamu suka menyajikan informasi secara indah dan mudah dipahami.']] },
    { t: 'Ketika ada masalah di sekolah, kamu biasanya…', p: [
      ['Menggerakkan teman-teman untuk mencari solusi bersama.', 'BISNIS', 'Kamu suka mengambil inisiatif dan memimpin tindakan.'],
      ['Mengumpulkan data dan menyusun langkah penyelesaian.', 'DATA', 'Kamu mengutamakan rencana yang tersusun dan terukur.'],
      ['Mendengarkan semua pihak yang terlibat.', 'SOSIAL', 'Kamu memahami sudut pandang banyak orang sebelum bertindak.'],
      ['Memperbaiki sumber masalahnya secara langsung.', 'TEKNIK', 'Kamu lebih suka menangani masalah dari akarnya dengan tangan sendiri.']] },
    { t: 'Kegiatan akhir pekan yang paling menarik untukmu…', p: [
      ['Ikut kelas astronomi atau pengamatan alam.', 'SAINS', 'Kamu tertarik pada fenomena dan cara kerja alam semesta.'],
      ['Ikut workshop fotografi, desain, atau musik.', 'SENI', 'Kamu suka kegiatan yang memberi ruang untuk berkarya.'],
      ['Mengutak-atik motor, komputer, atau merakit perangkat.', 'TEKNIK', 'Kamu suka menyentuh dan memahami cara benda bekerja.'],
      ['Jadi relawan mengajar anak-anak di sekitar rumah.', 'SOSIAL', 'Kamu merasa puas ketika bisa membantu orang belajar dan tumbuh.']] },
    { t: 'Kamu harus memilih satu bacaan. Kamu akan memilih…', p: [
      ['Jurnal sederhana tentang penelitian terbaru.', 'SAINS', 'Kamu suka membaca temuan baru dan cara membuktikannya.'],
      ['Novel, puisi, atau kumpulan esai.', 'SENI', 'Kamu suka bacaan yang membuka imajinasi dan perasaan.'],
      ['Biografi pendiri perusahaan dan strateginya.', 'BISNIS', 'Kamu tertarik pada cara seseorang membangun sesuatu yang besar.'],
      ['Panduan pengelolaan keuangan atau arsip.', 'DATA', 'Kamu suka panduan yang praktis dan terstruktur.']] },
    { t: 'Saat ditawari posisi di organisasi, kamu ingin menjadi…', p: [
      ['Ketua yang memimpin dan mengambil keputusan.', 'BISNIS', 'Kamu nyaman memegang tanggung jawab atas arah kelompok.'],
      ['Bendahara atau sekretaris yang mengatur catatan dan keuangan.', 'DATA', 'Kamu suka peran yang memastikan semuanya tertib.'],
      ['Koordinator kegiatan sosial.', 'SOSIAL', 'Kamu ingin kegiatan organisasi memberi manfaat nyata bagi orang lain.'],
      ['Penanggung jawab publikasi dan desain.', 'SENI', 'Kamu ingin organisasi terlihat menarik dan punya identitas.']] },
    { t: 'Dalam pelajaran, topik yang paling menarik bagimu…', p: [
      ['Mesin, listrik, atau robotika.', 'TEKNIK', 'Kamu tertarik pada sistem yang bisa dibuat dan dioperasikan.'],
      ['Biologi, kimia, atau fisika yang menjelaskan fenomena.', 'SAINS', 'Kamu tertarik pada penjelasan ilmiah di balik sesuatu.'],
      ['Sejarah seni, bahasa, atau sastra.', 'SENI', 'Kamu tertarik pada makna dan ekspresi dari budaya.'],
      ['Psikologi, sosiologi, atau kesehatan masyarakat.', 'SOSIAL', 'Kamu tertarik pada perilaku dan kesejahteraan manusia.']] },
    { t: 'Kalau kamu harus menjelaskan sesuatu yang rumit, kamu akan…', p: [
      ['Memakai analogi dan visual yang menarik.', 'SENI', 'Kamu membuat hal rumit terasa mudah dengan gambaran yang hidup.'],
      ['Menjelaskan bukti dan urutan logisnya.', 'SAINS', 'Kamu menjelaskan dengan alasan yang bisa diperiksa.'],
      ['Menunjukkan prototipe atau simulasi.', 'TEKNIK', 'Kamu percaya contoh nyata lebih jelas daripada teori.'],
      ['Membuatnya singkat, persuasif, dan langsung ke manfaatnya.', 'BISNIS', 'Kamu fokus pada pesan yang membuat orang tergerak.']] },
    { t: 'Saat diminta mengelola uang kelas, kamu…', p: [
      ['Membuat catatan rinci dan laporan yang terbuka untuk semua.', 'DATA', 'Kamu mengutamakan transparansi dan ketertiban catatan.'],
      ['Mencari cara supaya dana kelas bertambah.', 'BISNIS', 'Kamu melihat dana sebagai sesuatu yang bisa dikembangkan.'],
      ['Memastikan semua orang merasa adil.', 'SOSIAL', 'Kamu peduli pada rasa keadilan dalam kelompok.'],
      ['Membuat laporan yang menarik untuk dibaca semua orang.', 'SENI', 'Kamu suka menyajikan informasi dengan tampilan yang enak dilihat.']] },
    { t: 'Kalau kamu punya waktu luang dua jam, kamu akan…', p: [
      ['Menggambar, memotret, atau menulis.', 'SENI', 'Kamu mengisi waktu luang dengan berkarya.'],
      ['Mengerjakan proyek hobi yang butuh alat.', 'TEKNIK', 'Kamu suka membuat sesuatu dengan tanganmu sendiri.'],
      ['Membaca atau menonton dokumenter ilmiah.', 'SAINS', 'Kamu suka belajar hal baru tentang dunia.'],
      ['Menemani keluarga atau tetangga yang butuh bantuan.', 'SOSIAL', 'Kamu merasa tenang ketika bisa membantu orang di sekitar.']] },
    { t: 'Dalam tim proyek, peran yang paling cocok untukmu…', p: [
      ['Menjaga jadwal, catatan, dan kualitas hasil.', 'DATA', 'Kamu memastikan tim bergerak sesuai rencana.'],
      ['Mengatur strategi dan memimpin keputusan.', 'BISNIS', 'Kamu nyaman mengarahkan tim menuju tujuan.'],
      ['Membangun prototipe atau bagian teknisnya.', 'TEKNIK', 'Kamu suka bagian yang butuh keterampilan praktik.'],
      ['Menjaga suasana tim dan membantu anggota yang kesulitan.', 'SOSIAL', 'Kamu menjaga kekompakan dan kesejahteraan anggota.']] },
    { t: 'Saat membayangkan masa depan, kamu ingin bekerja sebagai…', p: [
      ['Peneliti laboratorium.', 'SAINS', 'Kamu ingin menemukan jawaban lewat penelitian yang teliti.'],
      ['Desainer, penulis, atau sutradara.', 'SENI', 'Kamu ingin hidup dari karya kreatif.'],
      ['Guru, konselor, atau perawat.', 'SOSIAL', 'Kamu ingin hidupmu berarti bagi orang lain.'],
      ['Pengusaha atau manajer.', 'BISNIS', 'Kamu ingin membangun dan memimpin sesuatu.']] },
    { t: 'Kalau ada tawaran kerja paruh waktu, kamu lebih suka…', p: [
      ['Bekerja di bengkel atau bagian perakitan.', 'TEKNIK', 'Kamu suka pekerjaan praktik yang menghasilkan sesuatu nyata.'],
      ['Mengurus administrasi atau input data.', 'DATA', 'Kamu nyaman dengan pekerjaan yang rapi dan jelas aturannya.'],
      ['Bekerja di tempat yang banyak bertemu orang.', 'SOSIAL', 'Kamu berenergi saat berinteraksi dengan banyak orang.'],
      ['Membantu pemasaran atau jualan usaha secara online.', 'BISNIS', 'Kamu suka hal yang berhubungan dengan peluang dan penjualan.']] },
    { t: 'Kalau nilaimu turun di satu pelajaran, kamu akan…', p: [
      ['Membuat jadwal belajar dan memantau kemajuan.', 'DATA', 'Kamu menanggapi masalah dengan rencana yang tertata.'],
      ['Mencari tahu konsep yang membuatmu bingung.', 'SAINS', 'Kamu ingin memahami akar masalahnya, bukan hanya gejalanya.'],
      ['Meminta bantuan tutor lalu menetapkan target.', 'BISNIS', 'Kamu suka menyusun target dan mengejarnya.'],
      ['Mencari cara belajar yang lebih kreatif, misalnya lewat video atau catatan berwarna.', 'SENI', 'Kamu belajar lebih baik ketika caranya menyenangkan dan visual.']] },
    { t: 'Kalau ada kesempatan magang, kamu ingin di…', p: [
      ['Bengkel, pabrik, atau laboratorium teknik.', 'TEKNIK', 'Kamu ingin belajar langsung dari pekerjaan teknis.'],
      ['Studio desain, media, atau produksi konten.', 'SENI', 'Kamu ingin belajar membuat karya yang dilihat banyak orang.'],
      ['Puskesmas, panti, atau lembaga pendidikan.', 'SOSIAL', 'Kamu ingin belajar melayani orang secara langsung.'],
      ['Perusahaan rintisan atau tim pemasaran.', 'BISNIS', 'Kamu ingin belajar bagaimana usaha tumbuh.']] },
    { t: 'Hal yang paling membuatmu bangga adalah…', p: [
      ['Menemukan jawaban yang selama ini belum terjawab.', 'SAINS', 'Kamu bangga ketika berhasil membuktikan sesuatu.'],
      ['Melihat karyamu dinikmati orang lain.', 'SENI', 'Kamu bangga ketika karyamu punya dampak emosional.'],
      ['Melihat orang yang kamu bantu jadi lebih baik.', 'SOSIAL', 'Kamu bangga atas perubahan positif yang kamu bantu.'],
      ['Menyelesaikan tugas besar dengan rapi dan tepat waktu.', 'DATA', 'Kamu bangga pada hasil yang tertata dan bisa diandalkan.']] },
    { t: 'Kalau kamu bisa punya satu kemampuan super, kamu pilih…', p: [
      ['Membuat apa pun dari bahan yang ada di sekitar.', 'TEKNIK', 'Kamu tertarik pada kemampuan menciptakan dengan tangan.'],
      ['Memahami cara kerja segala hal dengan cepat.', 'SAINS', 'Kamu tertarik pada kemampuan memahami dunia.'],
      ['Membuat orang langsung merasa nyaman.', 'SOSIAL', 'Kamu menghargai kemampuan membangun hubungan yang hangat.'],
      ['Meyakinkan siapa pun dengan kata-kata.', 'BISNIS', 'Kamu tertarik pada kekuatan persuasi dan kepemimpinan.']] },
    { t: 'Sebuah ide dipresentasikan di kelas. Kamu akan menilai terutama…', p: [
      ['Keindahan dan kesan yang ditinggalkan.', 'SENI', 'Kamu melihat ide dari sisi estetika dan emosinya.'],
      ['Bukti dan metode yang dipakai.', 'SAINS', 'Kamu melihat ide dari sisi kebenaran dan bukti.'],
      ['Potensi manfaat dan peluangnya.', 'BISNIS', 'Kamu melihat ide dari sisi nilai dan peluang pasar.'],
      ['Kelengkapan data dan kejelasan langkahnya.', 'DATA', 'Kamu melihat ide dari sisi kelengkapan dan kejelasan.']] },
    { t: 'Kalau kamu bisa memilih tugas di tempat kerja, kamu ingin…', p: [
      ['Mengatur sistem dan memastikan prosedur berjalan.', 'DATA', 'Kamu suka menjaga agar sistem berjalan rapi.'],
      ['Melayani langsung kebutuhan orang lain.', 'SOSIAL', 'Kamu suka pekerjaan yang bisa dirasakan manfaatnya oleh orang lain.'],
      ['Memperbaiki dan merawat peralatan.', 'TEKNIK', 'Kamu suka pekerjaan yang butuh ketelitian teknis.'],
      ['Membuat konten atau materi promosi.', 'SENI', 'Kamu suka pekerjaan yang melibatkan kreativitas dan visual.']] },
    { t: 'Secara ringkas, kamu paling merasa hidup saat…', p: [
      ['Tangan sibuk membuat sesuatu yang nyata.', 'TEKNIK', 'Kamu merasa hidup ketika bisa menghasilkan benda yang berfungsi.'],
      ['Pikiran sibuk memecahkan teka-teki.', 'SAINS', 'Kamu merasa hidup ketika sedang menyelidiki sesuatu.'],
      ['Bebas mengekspresikan diri.', 'SENI', 'Kamu merasa hidup ketika bisa berkarya tanpa batas.'],
      ['Berguna bagi orang lain.', 'SOSIAL', 'Kamu merasa hidup ketika bisa memberi manfaat nyata.']] }
  ]
};
