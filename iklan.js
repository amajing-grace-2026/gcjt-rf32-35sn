// Banner iklan: setiap slide memakai sampul game itu sendiri, dan tautannya ke game yang sama.
// Sumber daftar game: portal/data.js. Kalau ada game baru, tambahkan di sini juga.
(function () {
  'use strict';
  var GH = 'https://amajing-grace-2026.github.io/';
  var PORTAL = GH + '5bip-xdq3-ghj1/';
  var GAMES = [
    { nama: 'Sentracom', sampul: PORTAL + 'sampul/sentracom.jpg?v=30', url: GH + '5d4i-5ngk-yf9r/', desk: 'Kuat angkat berapa PC? Lari, jual, dan ramaikan toko komputer Sentracom Jajag.' },
    { nama: 'Sky Golden Condotel', sampul: PORTAL + 'sampul/hotel.jpg?v=30', url: GH + 'GoldenSkyCondotel/', desk: '1 kamar jadi hotel! Terima tamu dan bangun sampai setinggi langit.' },
    { nama: 'Neon Rush', sampul: PORTAL + 'sampul/neon.jpg?v=30', url: GH + 'Gamebalap/?map=malang', desk: 'Nitro penuh. Berani? Balap mobil 3D di jalanan kota Malang.' },
    { nama: 'Ngebut Malang', sampul: PORTAL + 'sampul/ngebut.jpg?v=30', url: GH + '9g6v-wpau-xb59/', desk: 'Salip semuanya! Balap motor di jalan asli Malang.' },
    { nama: 'Ojek Hujan', sampul: PORTAL + 'sampul/ojek.jpg?v=30', url: GH + '5gcx-64k1-i1w1/', desk: 'Awas tergelincir! Antar penumpang di tengah badai.' },
    { nama: 'Amajing Defender', sampul: PORTAL + 'sampul/tower.jpg?v=30', url: GH + 'wm9d-83sq-y1cx/', desk: 'Tahan naga ini! Susun pahlawan, jaga bentengmu.' },
    { nama: 'Toko Komputer', sampul: PORTAL + 'sampul/toko.jpg?v=30', url: GH + 'ti35-1ipi-t3en/', desk: 'Tokomu diserbu! Layani, jual, dan besarkan tokomu.' },
    { nama: 'Warung Kopi Naik Kelas', sampul: PORTAL + 'sampul/warung.jpg?v=30', url: GH + 'ul8v-ddod-vdh3/', desk: 'Gerobak jadi kafe! Racik kopi sampai antre panjang.' },
    { nama: 'Dunia Awal', sampul: PORTAL + 'sampul/dunia.jpg?v=30', url: GH + 'dunia-awal/', desk: 'Dari hutan jadi kota. Kamu penjaganya sejak zaman batu.' }
  ];

  // gambar dan video banner diambil langsung dari portal: ganti di sana, halaman ini ikut berubah
  (function () { var s = document.createElement('script'); s.src = PORTAL + 'iklan/gerak.js?v=30'; document.head.appendChild(s); })();

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function slideGame(g) {
    return '<a class="slide" href="' + esc(g.url) + '" target="_blank" rel="noopener" aria-label="Main ' + esc(g.nama) + '">' +
      '<div class="iklan-gambar"><img data-gerak src="' + esc(g.sampul) + '" width="960" height="540" alt="Sampul ' + esc(g.nama) + '"></div>' +
      '<div class="iklan-teks"><span class="label">Gratis · Amajing Portal</span>' +
      '<b>' + esc(g.nama) + '</b><span>' + esc(g.desk) + '</span>' +
      '<span class="cta">Main sekarang →</span></div></a>';
  }

  function slidePortal() {
    var thumb = GAMES.slice(0, 4).map(function (g) {
      return '<img src="' + esc(g.sampul) + '" alt="">';
    }).join('');
    return '<a class="slide" href="' + esc(PORTAL) + '" target="_blank" rel="noopener" aria-label="Buka Amajing Portal">' +
      '<div class="iklan-gambar grid4">' + thumb + '</div>' +
      '<div class="iklan-teks"><span class="label">Amajing Portal</span>' +
      '<b>Semua game gratis dalam satu tempat</b><span>Balapan, simulasi, dan tower defense. Langsung main dari browser, tanpa instal.</span>' +
      '<span class="cta">Buka portal →</span></div></a>';
  }

  window.buatIklan = function (el) {
    var semua = [slidePortal()].concat(GAMES.map(slideGame));
    var n = semua.length;
    el.innerHTML = '<div class="track">' + semua.join('') + '</div><div class="dots">' +
      semua.map(function (_, k) { return '<button type="button" aria-label="Banner ' + (k + 1) + '"></button>'; }).join('') +
      '</div>';
    var track = el.querySelector('.track');
    var dots = el.querySelectorAll('.dots button');
    var idx = 0, timer = null;
    function lebar() { return track.clientWidth || 1; }
    function tandai() { for (var j = 0; j < dots.length; j++) dots[j].classList.toggle('on', j === idx); }
    function pindah(k, instan) {
      idx = k;
      track.scrollTo({ left: k * lebar(), behavior: instan ? 'auto' : 'smooth' });
      tandai();
    }
    function nyalakan() { timer = setInterval(function () { var nx = (idx + 1) % n; pindah(nx, nx === 0); }, 4000); }
    function jeda() { clearInterval(timer); nyalakan(); }
    for (var k = 0; k < dots.length; k++) (function (kk) { dots[kk].onclick = function () { pindah(kk, false); jeda(); }; })(k);
    track.addEventListener('scroll', function () {
      var k = Math.round(track.scrollLeft / lebar());
      if (k !== idx && k >= 0 && k < n) { idx = k; tandai(); }
    }, { passive: true });
    track.addEventListener('pointerdown', jeda, { passive: true });
    tandai(); nyalakan();
  };
})();
