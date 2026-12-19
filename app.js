// Mesin tes minat & bakat. Dipanggil dari index.html setelah jenjang dipilih.
// Data soal ada di soal-sd.js / soal-smp.js / soal-sma.js (window.TES).
(function () {
  'use strict';
  var T = null, N = 0, SIMPAN = 'minatBakat.progres';
  var LABEL = ['A', 'B', 'C', 'D'];
  var jawab = [], i = 0;

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function toast(t) { var el = $('toast'); el.textContent = t; el.classList.remove('sembunyi'); clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.add('sembunyi'); }, 2200); }
  function simpan() { try { localStorage.setItem(SIMPAN, JSON.stringify({ id: T.id, jawab: jawab, i: i })); } catch (e) {} }
  function ambil() { try { var v = localStorage.getItem(SIMPAN); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function hapusSimpanan() { try { localStorage.removeItem(SIMPAN); } catch (e) {} }

  // Tampilkan satu layar saja: 'pilih', 'soal', atau 'hasil'
  function layar(nama) {
    ['pilih', 'soal', 'hasil'].forEach(function (x) { $(x).classList.toggle('sembunyi', x !== nama); });
    $('subjudul').textContent = nama === 'pilih' ? 'Pilih jenjang sekolahmu dulu, lalu tekan Berikutnya.' : nama === 'soal' ? T.judul : 'Hasilmu sudah siap.';
    window.scrollTo(0, 0);
  }

  // Gabungkan nama bidang: "A dan B", atau "A, B, dan C"
  function gabung(daftar) {
    if (daftar.length <= 1) return daftar.join('');
    return daftar.slice(0, -1).join(', ') + ' dan ' + daftar[daftar.length - 1];
  }

  // Urutan tampilan pilihan diputar per soal supaya posisi jawaban tidak selalu sama.
  // Nilai minat tetap, jadi hasil tidak berubah.
  function urutan(n) {
    var len = T.soal[n].p.length, r = n % len, ord = [];
    for (var k = 0; k < len; k++) ord.push((k + r) % len);
    return ord;
  }

  function hitung() {
    var skor = {};
    T.urut.forEach(function (k) { skor[k] = 0; });
    jawab.forEach(function (idx, n) { if (idx != null) skor[T.soal[n].p[idx][1]]++; });
    var urut = T.urut.slice().sort(function (a, b) { return skor[b] - skor[a] || T.urut.indexOf(a) - T.urut.indexOf(b); });
    var teratas = skor[urut[0]];
    var seri = urut.filter(function (k) { return skor[k] === teratas; });
    return { skor: skor, urut: urut, seri: seri };
  }

  // ---------- layar soal ----------
  function tampilSoal() {
    var s = T.soal[i];
    $('infoSoal').textContent = 'Soal ' + (i + 1) + ' dari ' + N;
    $('infoJenjang').textContent = 'Jenjang ' + T.namaJenjang;
    $('isiProgres').style.width = ((i + (jawab[i] == null ? 0 : 1)) / N * 100) + '%';
    $('teksSoal').textContent = s.t;
    var box = $('opsi'); box.innerHTML = '';
    urutan(i).forEach(function (idx, k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = LABEL[k] + '. ' + s.p[idx][0];
      if (jawab[i] === idx) b.className = 'pilih';
      b.onclick = function () { jawab[i] = idx; simpan(); tampilSoal(); };
      box.appendChild(b);
    });
    $('btnPrev').disabled = i === 0;
    $('btnNext').disabled = jawab[i] == null;
    $('btnNext').textContent = i === N - 1 ? T.tombolAkhir : 'Berikutnya →';
  }

  function mulai(lanjut) {
    if (!lanjut) { jawab = new Array(N).fill(null); i = 0; hapusSimpanan(); }
    layar('soal');
    tampilSoal();
  }

  $('btnPrev').onclick = function () { if (i > 0) { i--; simpan(); tampilSoal(); window.scrollTo(0, 0); } };
  $('btnNext').onclick = function () {
    if (jawab[i] == null) return;
    if (i < N - 1) { i++; simpan(); tampilSoal(); window.scrollTo(0, 0); }
    else { hapusSimpanan(); tampilHasil(); }
  };
  $('btnGanti').onclick = kePilihan;
  $('btnGanti2').onclick = kePilihan;
  function kePilihan() { layar('pilih'); }

  // ---------- hasil ----------
  function tampilHasil() {
    var h = hitung(), c = T.kategori;
    layar('hasil');

    var tunggal = h.seri.length === 1;
    var utama = h.urut[0];
    $('namaUtama').textContent = tunggal ? c[utama].ikon + ' ' + c[utama].nama : gabung(h.seri.map(function (k) { return c[k].nama; }));
    $('ringkasUtama').textContent = tunggal ? c[utama].ringkas : T.teksSeimbang;
    var kedua = h.urut[1];
    $('pendampingTeks').textContent = tunggal && h.skor[kedua] > 0 && h.skor[kedua] !== h.skor[utama]
      ? 'Minat pendamping: ' + c[kedua].nama + ' (' + h.skor[kedua] + ' dari ' + N + ' soal)'
      : '';

    // Peta minat: jumlah jawaban tiap bidang
    var bar = '';
    h.urut.forEach(function (k) {
      var pct = Math.round(h.skor[k] / N * 100);
      bar += '<div class="tipe-baris"><div class="judul"><span>' + c[k].ikon + ' ' + esc(c[k].nama) + '</span>' +
        '<span>' + h.skor[k] + ' dari ' + N + ' soal · ' + pct + '%</span></div>' +
        '<div class="bar"><i style="width:' + pct + '%;background:' + c[k].warna + '"></i></div></div>';
    });
    $('daftarTipe').innerHTML = bar;

    // Bakat dan saran untuk bidang teratas (atau semua yang seri)
    var tampilkan = tunggal ? [utama] : h.seri;
    $('detailUtama').innerHTML = tampilkan.map(function (k) {
      return '<h3 style="margin:12px 0 4px;color:' + c[k].warna + '">' + c[k].ikon + ' ' + esc(c[k].nama) + '</h3>' +
        '<p><b>Bakat yang terlihat:</b> ' + esc(c[k].bakat) + '</p>' +
        '<p><b>' + esc(T.labelSaran) + ':</b></p><ul class="tips">' +
        c[k].saran.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    }).join('<hr class="garis">');

    // Kenapa hasilnya begini: soal mana saja yang menyumbang bidang teratas
    var nomor = [];
    jawab.forEach(function (idx, n) { if (idx != null && tampilkan.indexOf(T.soal[n].p[idx][1]) > -1) nomor.push(n + 1); });
    $('kenapa').innerHTML = '<p>Dari ' + N + ' soal, kamu memilih jawaban yang termasuk <b>' +
      esc(gabung(tampilkan.map(function (k) { return c[k].nama; }))) + '</b> sebanyak ' + h.skor[utama] + ' kali. ' +
      'Itu ada di soal nomor: <b>' + nomor.join(', ') + '</b>. Lihat penjelasannya di bawah.</p>';

    tampilAnalisa();
  }

  // Penjelasan per soal: pilihan yang kamu ambil dan alasannya
  function tampilAnalisa() {
    var c = T.kategori, html = '';
    T.soal.forEach(function (s, n) {
      if (jawab[n] == null) return;
      var pl = s.p[jawab[n]], k = pl[1];
      html += '<div class="analisa"><b>Soal ' + (n + 1) + '</b>' +
        '<span class="lencana" style="background:' + c[k].warna + '">' + esc(c[k].nama) + '</span>' +
        '<p class="mut" style="margin:6px 0 0">' + esc(s.t) + '</p>' +
        '<p class="pilihan">Pilihanmu: <b>' + esc(pl[0]) + '</b></p>' +
        '<div class="catatan">' + esc(pl[2]) + '</div></div>';
    });
    $('analisa').innerHTML = html;
  }

  $('btnUlang').onclick = function () {
    if (confirm('Mulai tes dari awal? Jawaban sebelumnya akan dihapus.')) mulai(false);
  };

  // ---------- bagikan ----------
  var URL_SITUS = location.href.split('#')[0].split('?')[0];
  function teksShare() { return 'Coba Tes Minat & Bakat dari Amajing Labs. Pilih jenjangmu, jawab soalnya, lalu lihat minat dan penjelasan tiap jawabanmu. Yuk coba juga!'; }
  $('btnShare').onclick = function () {
    if (navigator.share) navigator.share({ title: T.judul, text: teksShare(), url: URL_SITUS }).catch(function () {});
    else salinLink();
  };
  function salinLink() {
    var teks = teksShare() + ' ' + URL_SITUS;
    if (navigator.clipboard) navigator.clipboard.writeText(teks).then(function () { toast('Link dan teks disalin.'); }, function () { toast('Gagal menyalin.'); });
    else toast('Browser tidak mendukung salin.');
  }
  $('btnSalinLink').onclick = salinLink;

  // ---------- mulai dari jenjang yang dipilih ----------
  // Dipanggil dari index.html setelah soal jenjang dimuat.
  window.startTes = function (t) {
    T = t; N = T.soal.length;
    document.title = T.judul;
    $('judul').textContent = 'Tes Minat & Bakat';
    $('catatanAkhir').textContent = T.catatan;
    $('btnWa').href = 'https://wa.me/?text=' + encodeURIComponent(teksShare() + ' ' + URL_SITUS);
    document.body.className = 'j-' + T.id;
    buatIklanHasil();

    // Lanjutkan jawaban yang belum selesai untuk jenjang yang sama, kalau ada
    var tersimpan = ambil();
    if (tersimpan && tersimpan.id === T.id && tersimpan.jawab && tersimpan.jawab.some(function (x) { return x != null; }) && tersimpan.jawab.some(function (x) { return x == null; })) {
      jawab = tersimpan.jawab; i = Math.min(tersimpan.i || 0, N - 1);
      mulai(true);
    } else {
      mulai(false);
    }
  };

  var iklanSudah = false;
  function buatIklanHasil() {
    if (iklanSudah) return;
    iklanSudah = true;
    buatIklan($('iklan2'));
  }
})();
