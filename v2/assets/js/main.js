/* Karting Vendrell — menú, cabecera, portada (semáforo, fotos, karts, plano) y formulario. */
(function () {
 'use strict';
 window.KV = 1;
 var H = document.documentElement, $ = function (i) { return document.getElementById(i); },
  quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;

 /* Menú de móvil: abre y cierra, bloquea el fondo y se cierra al elegir un enlace, con Escape o al pasar a escritorio. */
 var hdr = $('hdr'), bur = $('bur'), vta = $('vta');
 function menu(a) {
  hdr.classList.toggle('mn', a); H.classList.toggle('lk', a);
  bur.setAttribute('aria-expanded', a); bur.setAttribute('aria-label', bur.dataset[a ? 'c' : 'a']);
 }
 bur.onclick = function () { menu(!hdr.classList.contains('mn')); };
 $('nav').addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
 document.querySelectorAll('.nv__t').forEach(function (b) { b.onclick = function () { b.setAttribute('aria-expanded', b.parentNode.classList.toggle('ab')); }; });
 addEventListener('keydown', function (e) { if (e.key === 'Escape' && hdr.classList.contains('mn')) { menu(false); bur.focus(); } });
 matchMedia('(min-width:1241px)').addEventListener('change', function (e) { if (e.matches) menu(false); });

 /* Cabecera: fondo y separador al bajar, y la línea roja de la vuelta. */
 function baja() {
  var y = scrollY, t = H.scrollHeight - innerHeight;
  hdr.classList.toggle('st', y > 8); H.classList.toggle('bj', y > innerHeight * .6);
  vta.style.width = (t > 0 ? Math.min(100, y / t * 100) : 0) + '%';
 }
 addEventListener('scroll', baja, { passive: true }); baja();

 /* Semáforo de salida: cinco luces, se apagan y arranca la portada. */
 var luz = $('luz'), luces = document.querySelectorAll('#luz i'), tms = [];
 function salida() {
  tms.forEach(clearTimeout); tms = []; H.classList.remove('go');
  luces.forEach(function (l) { l.classList.remove('on'); });
  if (quieto) { H.classList.add('go'); return; }
  luces.forEach(function (l, i) { tms.push(setTimeout(function () { l.classList.add('on'); }, 250 + i * 330)); });
  tms.push(setTimeout(function () { luces.forEach(function (l) { l.classList.remove('on'); }); H.classList.add('go'); }, 250 + 5 * 330 + 520));
 }
 if (luz) { luz.onclick = salida; salida(); } else H.classList.add('go');

 /* Las fotos de la portada van rotando; las demás se piden cuando ya ha arrancado. */
 var sls = document.querySelectorAll('.sl img'), ix = 0;
 if (sls.length) {
  setTimeout(function () { sls.forEach(function (m) { if (m.dataset.src) m.src = m.dataset.src; }); }, 2500);
  setInterval(function () {
   var n = (ix + 1) % sls.length;
   if (!sls[n].complete || !sls[n].naturalWidth) return;
   sls[ix].classList.remove('on'); ix = n; sls[ix].classList.add('on');
  }, 4500);
 }

 /* Tabla de karts: al pasar por una fila cambian la foto, la ficha y el botón de reserva. */
 var fs = document.querySelectorAll('.f'), vi = document.querySelectorAll('#vf img');
 function ficha(i) {
  fs.forEach(function (f, j) { f.classList.toggle('on', j === i); });
  vi.forEach(function (m, j) { m.classList.toggle('on', j === i); });
  $('vn').textContent = fs[i].querySelector('.n').firstChild.textContent;
  $('vd').textContent = fs[i].dataset.d; $('vb').href = fs[i].href;
 }
 fs.forEach(function (f, i) { f.onmouseenter = f.onfocus = function () { ficha(i); }; });

 /* Las secciones entran al llegar. */
 var rv = document.querySelectorAll('.rv');
 if (quieto || !('IntersectionObserver' in window)) rv.forEach(function (e) { e.classList.add('in'); });
 else {
  var io = new IntersectionObserver(function (es) {
   es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  rv.forEach(function (e) { io.observe(e); });
 }

 /* Marca de tiempo al cargar: los bots que postean directo al PHP no la llevan. */
 var contacto = document.querySelector('form[action$="contacto.php"]');
 if (contacto && contacto.elements.t) contacto.elements.t.value = Date.now();
 var year = $('year');
 if (year) year.textContent = new Date().getFullYear();
})();

/* Grandes pilotos: en móvil, al tocar la foto se pone en color. */
(function(){var f=document.querySelectorAll('.pi');[].forEach.call(f,function(p){p.addEventListener('click',function(){var o=p.classList.contains('on');[].forEach.call(f,function(q){q.classList.remove('on')});if(!o)p.classList.add('on')})})})();
