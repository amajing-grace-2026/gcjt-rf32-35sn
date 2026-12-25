// Banner iklan: setiap slide memakai sampul game itu sendiri, dan tautannya ke game yang sama.
// Sumber daftar game: portal/data.js. Kalau ada game baru, tambahkan di sini juga.
(function () {
  'use strict';
  var GH = 'https://amajing-grace-2026.github.io/';
  var PORTAL = GH + '5bip-xdq3-ghj1/';
  var GAMES = [
    { nama: 'Neon Rush', sampul: 'sampul/neon.jpg', url: GH + 'Gamebalap/', desk: 'Balap mobil 3D di jalanan kota Malang. Kumpulkan uang, beli mobil baru.' },
    { nama: 'Ngebut Malang', sampul: 'sampul/ngebut.jpg', url: GH + '9g6v-wpau-xb59/', desk: 'Balap motor dari sudut pandang pengendara, di jalan asli Malang.' },
    { nama: 'Ojek Hujan', sampul: 'sampul/ojek.jpg', url: GH + '5gcx-64k1-i1w1/', desk: 'Antar penumpang di tengah hujan. Awas jalan licin!' },
    { nama: 'Amajing Defender', sampul: 'sampul/tower.jpg', url: GH + 'wm9d-83sq-y1cx/', desk: 'Pasang menara dan hentikan gelombang musuh. Strategi kamu yang menang.' },
    { nama: 'Toko Komputer', sampul: 'sampul/toko.jpg', url: GH + 'ti35-1ipi-t3en/', desk: 'Mulai jadi sales, lalu manajer, lalu pemilik toko laptop.' },
    { nama: 'Warung Kopi Naik Kelas', sampul: 'sampul/warung.jpg', url: GH + 'ul8v-ddod-vdh3/', desk: 'Dari gerobak kopi sampai punya kafe sendiri.' },
    { nama: 'Dunia Awal', sampul: 'sampul/dunia.jpg', hp: 'sampul/dunia-hp.jpg', url: GH + 'dunia-awal/', desk: 'Simulasi Adam dan Hawa. Lihat peradaban tumbuh dari nol.' }
  ];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function slideGame(g) {
    return '<a class="slide" href="' + esc(g.url) + '" target="_blank" rel="noopener" aria-label="Main ' + esc(g.nama) + '">' +
      '<div class="iklan-gambar"><picture>' + (g.hp ? '<source media="(max-width:640px)" srcset="' + esc(g.hp) + '">' : '') + '<img src="' + esc(g.sampul) + '" alt="Sampul ' + esc(g.nama) + '"></picture></div>' +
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
