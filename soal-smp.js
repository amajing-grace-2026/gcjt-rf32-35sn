// Tes Minat & Bakat untuk SMP. Bahasa sedang, 16 soal, 6 bidang minat.
// Tiap pilihan: [teks, kode minat, penjelasan]
window.TES = {
  id: 'smp',
  namaJenjang: 'SMP',
  judul: 'Tes Minat & Bakat untuk SMP',
  intro: '<p>Tes ini punya <b>16 soal</b> tentang kebiasaan, pilihan, dan cara kamu belajar.</p><p>Di akhir, kamu akan melihat <b>minat utama</b>, <b>bakat</b> yang terlihat dari jawabanmu, dan penjelasan untuk setiap soal.</p>',
  introMut: 'Jawab sesuai kebiasaanmu yang sebenarnya. Tidak ada jawaban benar atau salah. Hasil hanya disimpan di perangkat ini.',
  tombolAkhir: 'Lihat hasil',
  teksSeimbang: 'Hasilmu seimbang. Kamu punya minat di beberapa bidang sekaligus. Itu wajar di usia kamu, dan bagus untuk terus mencoba.',
  labelSaran: 'Pelajaran, ekskul, dan kegiatan yang cocok',
  catatan: 'Hasil ini untuk mengenali kecenderungan, bukan vonis. Minat bisa berubah seiring waktu. Bicarakan hasilnya dengan guru BK atau orang tua.',
  urut: ['TEKNIK', 'SAINS', 'SENI', 'SOSIAL', 'BISNIS', 'DATA'],
  kategori: {
    TEKNIK: { nama: 'Teknik & Praktik', ikon: '🛠️', warna: '#f97316',
      ringkas: 'Kamu suka membuat, memperbaiki, dan mencoba langsung. Kamu paham sesuatu lebih cepat lewat praktik.',
      bakat: 'Keterampilan tangan dan cara berpikir teknis. Kamu bisa melihat bagaimana sebuah alat bekerja dan memperbaikinya.',
      saran: ['Ekskul robotika atau prakarya', 'Pelajaran yang cocok: Prakarya dan Informatika', 'Coba satu proyek kecil setiap bulan'] },
    SAINS: { nama: 'Sains & Penelitian', ikon: '🔬', warna: '#10b981',
      ringkas: 'Kamu suka bertanya "kenapa?" dan mencari bukti. Kamu senang menganalisis sebab dan akibat.',
      bakat: 'Berpikir kritis dan rasa ingin tahu. Kamu bisa menyusun pertanyaan lalu mencari jawabannya.',
      saran: ['Ekskul KIR (Karya Ilmiah Remaja)', 'Pelajaran yang cocok: IPA dan Matematika', 'Coba satu percobaan sederhana di rumah dan catat hasilnya'] },
    SENI: { nama: 'Seni & Kreasi', ikon: '🎨', warna: '#ec4899',
      ringkas: 'Kamu suka mengekspresikan diri lewat gambar, tulisan, musik, atau desain. Karyamu punya gayamu sendiri.',
      bakat: 'Kreativitas dan kepekaan terhadap keindahan. Kamu bisa melihat sesuatu dari sudut yang tidak biasa.',
      saran: ['Ekskul teater, musik, atau seni rupa', 'Pelajaran yang cocok: Seni Budaya dan Bahasa Indonesia', 'Kumpulkan karyamu dalam satu buku portofolio'] },
    SOSIAL: { nama: 'Sosial & Kepedulian', ikon: '🤝', warna: '#f59e0b',
      ringkas: 'Kamu peduli pada orang lain dan suka membantu. Kamu mudah memahami perasaan orang di sekitarmu.',
      bakat: 'Empati dan kemampuan bekerja sama. Teman-temanmu merasa nyaman bercerita padamu.',
      saran: ['Ekskul PMR atau Pramuka', 'Pelajaran yang cocok: PPKn dan IPS', 'Ikut kegiatan bakti sosial di lingkungan sekitar'] },
    BISNIS: { nama: 'Bisnis & Kepemimpinan', ikon: '📈', warna: '#ef4444',
      ringkas: 'Kamu berani memimpin, meyakinkan orang, dan suka mencoba ide usaha. Kamu cepat melihat peluang.',
      bakat: 'Kepemimpinan dan kemampuan membujuk dengan baik. Kamu bisa menggerakkan teman untuk mencapai tujuan.',
      saran: ['OSIS, debat, atau klub kewirausahaan', 'Pelajaran yang cocok: IPS (Ekonomi) dan Bahasa Indonesia', 'Coba jualan kecil-kecilan dan catat untungnya'] },
    DATA: { nama: 'Data & Ketelitian', ikon: '📋', warna: '#6366f1',
      ringkas: 'Kamu rapi, teliti, dan suka aturan yang jelas. Kamu nyaman bekerja dengan angka, daftar, dan sistem.',
      bakat: 'Ketelitian dan kemampuan mengatur. Hasil kerjamu biasanya rapi dan bisa diandalkan.',
      saran: ['Sekretariat OSIS atau pengurus perpustakaan', 'Pelajaran yang cocok: Matematika dan Informatika', 'Buat jadwal belajar dan pantau pencapaiannya'] }
  },
  soal: [
    { t: 'Saat ada tugas yang belum pernah kamu kerjakan, kamu biasanya…', p: [
      ['Langsung mencoba dengan tangan, lalu memperbaiki kalau ada yang salah.', 'TEKNIK', 'Kamu belajar paling cepat lewat praktik. Itu tanda kekuatanmu di bidang teknik.'],
      ['Mencari tahu cara kerjanya dulu sebelum mulai.', 'SAINS', 'Kamu ingin paham alasannya sebelum bertindak. Itu tanda kamu suka meneliti.'],
      ['Mencoba cara baru yang belum dipakai orang lain.', 'SENI', 'Kamu suka hal yang unik dan orisinal. Itu tanda kreativitasmu menonjol.'],
      ['Mengikuti langkah yang sudah ada, dengan urut dan teliti.', 'DATA', 'Kamu nyaman dengan panduan yang jelas. Itu tanda ketelitianmu.']] },
    { t: 'Di kerja kelompok, peran yang paling sering kamu ambil…', p: [
      ['Menjaga agar semua anggota merasa dilibatkan.', 'SOSIAL', 'Kamu memperhatikan perasaan dan kebersamaan kelompok.'],
      ['Memimpin dan membagi tugas supaya selesai tepat waktu.', 'BISNIS', 'Kamu suka mengambil kendali dan mengarahkan tujuan.'],
      ['Mencatat, merapikan, dan memastikan datanya benar.', 'DATA', 'Kamu menjaga kualitas dan ketertiban hasil kerja.'],
      ['Membuat presentasi atau desain yang menarik.', 'SENI', 'Kamu suka menyampaikan ide dengan cara yang indah.']] },
    { t: 'Pelajaran yang paling kamu sukai…', p: [
      ['Prakarya atau Informatika yang ada praktiknya.', 'TEKNIK', 'Kamu suka pelajaran yang bisa langsung dicoba.'],
      ['IPA dan Matematika yang butuh penalaran.', 'SAINS', 'Kamu suka memecahkan masalah dengan logika dan bukti.'],
      ['Seni Budaya atau Bahasa Indonesia, terutama menulis cerita.', 'SENI', 'Kamu suka mengekspresikan ide lewat karya.'],
      ['PPKn atau IPS yang membahas masyarakat.', 'SOSIAL', 'Kamu tertarik pada hubungan antar manusia dan lingkungan.']] },
    { t: 'Kalau ada lomba di sekolah, kamu ingin ikut…', p: [
      ['Debat atau lomba pidato.', 'BISNIS', 'Kamu senang meyakinkan orang dengan kata-kata.'],
      ['Lomba robot atau membuat alat sederhana.', 'TEKNIK', 'Kamu suka membuat sesuatu yang bisa bekerja.'],
      ['Lomba karya ilmiah.', 'SAINS', 'Kamu suka meneliti dan membuktikan sesuatu.'],
      ['Lomba desain poster atau musik.', 'SENI', 'Kamu suka tampil dengan karya kreatif.']] },
    { t: 'Saat liburan, kegiatan yang paling kamu nikmati…', p: [
      ['Menjadi relawan di kegiatan bakti sosial.', 'SOSIAL', 'Kamu merasa berarti ketika bisa membantu orang lain.'],
      ['Menyusun rencana dan anggaran liburan.', 'DATA', 'Kamu suka rencana yang tertata dan terukur.'],
      ['Membongkar atau merakit barang di rumah.', 'TEKNIK', 'Kamu suka mengutak-atik benda dan memahami isinya.'],
      ['Memotret atau menggambar pemandangan.', 'SENI', 'Kamu suka menangkap keindahan dengan caramu sendiri.']] },
    { t: 'Kalau kamu diberi uang Rp100.000, kamu akan…', p: [
      ['Mencari cara supaya uangnya berkembang, misalnya membeli bahan untuk dijual.', 'BISNIS', 'Kamu melihat uang sebagai modal yang bisa tumbuh.'],
      ['Menabungnya dan mencatat setiap pengeluaran.', 'DATA', 'Kamu suka mengatur keuangan dengan rapi.'],
      ['Membeli alat gambar atau buku cerita.', 'SENI', 'Kamu suka membelanjakan sesuatu untuk berkarya.'],
      ['Menyumbangkannya untuk teman yang membutuhkan.', 'SOSIAL', 'Kamu suka berbagi dan memikirkan orang lain.']] },
    { t: 'Saat menjelaskan sesuatu ke teman, kamu biasanya…', p: [
      ['Menggunakan gambar, cerita, atau contoh yang lucu.', 'SENI', 'Kamu membuat penjelasan jadi hidup dan mudah diingat.'],
      ['Menjelaskan sebab dan akibatnya, step by step.', 'SAINS', 'Kamu menjelaskan dengan logika dan alasan.'],
      ['Menunjukkan langsung cara melakukannya.', 'TEKNIK', 'Kamu percaya contoh nyata lebih jelas dari kata-kata.'],
      ['Membuatnya singkat dan meyakinkan.', 'BISNIS', 'Kamu fokus pada pesan yang langsung tersampaikan.']] },
    { t: 'Temanmu datang bercerita tentang masalahnya. Kamu…', p: [
      ['Mendengarkan dan menemani sampai dia merasa tenang.', 'SOSIAL', 'Kamu mengutamakan perasaan temanmu.'],
      ['Membantu mencari penyebab masalahnya.', 'SAINS', 'Kamu ingin tahu akar masalah sebelum memberi saran.'],
      ['Memberi saran tindakan yang bisa langsung dilakukan.', 'BISNIS', 'Kamu fokus pada langkah konkret untuk maju.'],
      ['Membuat daftar langkah yang harus diambil.', 'DATA', 'Kamu suka masalah yang dipecah jadi langkah rapi.']] },
    { t: 'Kondisi kamar atau meja belajarmu biasanya…', p: [
      ['Tersusun rapi dan diberi label.', 'DATA', 'Kamu suka keteraturan yang mudah dicari.'],
      ['Penuh poster, gambar, atau karya sendiri.', 'SENI', 'Kamu suka ruangan yang mencerminkan dirimu.'],
      ['Ada alat kecil atau barang yang sedang kamu perbaiki.', 'TEKNIK', 'Kamu suka punya proyek yang sedang dikerjakan.'],
      ['Ada buku, peta, atau benda hasil percobaan.', 'SAINS', 'Kamu suka menyimpan hal-hal untuk dipelajari.']] },
    { t: 'Dalam bermain game, kamu lebih suka…', p: [
      ['Game membangun dan merakit sesuatu.', 'TEKNIK', 'Kamu suka membuat sistem dari bagian-bagian kecil.'],
      ['Game teka-teki yang memecahkan misteri.', 'SAINS', 'Kamu suka menganalisis petunjuk untuk menemukan jawaban.'],
      ['Game mengelola kota atau usaha.', 'BISNIS', 'Kamu suka mengatur strategi untuk membesarkan sesuatu.'],
      ['Game menggambar atau bercerita.', 'SENI', 'Kamu suka berekspresi dan membuat cerita sendiri.']] },
    { t: 'Kalau kamu punya ide baru, kamu biasanya…', p: [
      ['Langsung mengajak orang lain mencobanya.', 'BISNIS', 'Kamu suka bergerak cepat dan melibatkan orang.'],
      ['Mengujinya dulu dengan data atau percobaan.', 'SAINS', 'Kamu ingin tahu apakah ide itu benar-benar bekerja.'],
      ['Mengembangkannya jadi bentuk yang menarik.', 'SENI', 'Kamu suka menghidupkan ide menjadi karya.'],
      ['Memeriksa kelayakan, biaya, dan aturannya.', 'DATA', 'Kamu suka memastikan semuanya masuk akal dan tertata.']] },
    { t: 'Tugas yang paling menyenangkan bagimu…', p: [
      ['Merakit atau memperbaiki sesuatu.', 'TEKNIK', 'Kamu merasa puas ketika sesuatu berhasil berfungsi.'],
      ['Membantu orang lain secara langsung.', 'SOSIAL', 'Kamu merasa berarti ketika bisa menolong.'],
      ['Mengurutkan dan merapikan informasi.', 'DATA', 'Kamu suka membuat sesuatu yang kacau jadi teratur.'],
      ['Membuat karya yang bisa dinikmati orang lain.', 'SENI', 'Kamu suka melihat orang menikmati karyamu.']] },
    { t: 'Saat dibagi kelompok, kamu cenderung…', p: [
      ['Mengusulkan siapa mengerjakan apa.', 'BISNIS', 'Kamu suka mengatur tim sejak awal.'],
      ['Mengajak anggota yang pendiam ikut bicara.', 'SOSIAL', 'Kamu memastikan semua suara terdengar.'],
      ['Menyiapkan data dan fakta pendukung.', 'SAINS', 'Kamu ingin kelompok punya dasar yang kuat.'],
      ['Mengerjakan bagian yang butuh alat atau praktik.', 'TEKNIK', 'Kamu suka bagian yang bisa dikerjakan dengan tangan.']] },
    { t: 'Bacaan yang paling kamu suka…', p: [
      ['Artikel tentang penemuan dan penelitian.', 'SAINS', 'Kamu tertarik pada cara manusia menemukan sesuatu.'],
      ['Novel atau puisi.', 'SENI', 'Kamu suka bacaan yang menyentuh perasaan dan imajinasi.'],
      ['Kisah tokoh yang menolong orang lain.', 'SOSIAL', 'Kamu suka cerita tentang kebaikan dan empati.'],
      ['Biografi pengusaha atau tokoh sukses.', 'BISNIS', 'Kamu tertarik pada perjalanan orang membangun sesuatu.']] },
    { t: 'Kalau kamu harus memilih ekskul, kamu pilih…', p: [
      ['Robotika atau elektronika.', 'TEKNIK', 'Kamu suka membuat dan memahami alat.'],
      ['Teater, musik, atau seni rupa.', 'SENI', 'Kamu suka berkarya dan tampil.'],
      ['PMR atau Pramuka.', 'SOSIAL', 'Kamu suka kegiatan yang membantu sesama.'],
      ['Sekretariat OSIS yang mengurus administrasi.', 'DATA', 'Kamu suka mengurus catatan dan aturan dengan rapi.']] },
    { t: 'Jika kamu bisa mengubah satu hal di dunia, kamu akan…', p: [
      ['Menemukan solusi untuk masalah besar, misalnya penyakit atau sampah.', 'SAINS', 'Kamu ingin memecahkan masalah dengan ilmu pengetahuan.'],
      ['Membuat orang lebih peduli satu sama lain.', 'SOSIAL', 'Kamu ingin dunia jadi lebih hangat dan saling menolong.'],
      ['Membuka lapangan kerja untuk banyak orang.', 'BISNIS', 'Kamu ingin membangun sesuatu yang berdampak luas.'],
      ['Menciptakan alat yang memudahkan hidup orang.', 'TEKNIK', 'Kamu ingin karyamu langsung berguna bagi banyak orang.']] }
  ]
};
