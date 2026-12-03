(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const html = document.documentElement;
  const celu = () => innerWidth < 768;

  /* ---------- fotos: se muestran recién cargadas ---------- */
  const listaImg = (img, fn) => { if (img.complete && img.naturalWidth) fn(); else img.addEventListener('load', fn, { once: true }); };
  $$('.diapo img').forEach(img => listaImg(img, () => { img.classList.add('ok'); img.closest('.diapos').classList.add('cargo'); }));

  /* ---------- intro ---------- */
  const intro = $('#intro');
  const cerrarIntro = () => {
    if (!html.classList.contains('con-intro')) return;
    intro.classList.add('abre');
    const h = $(`.hero-${html.dataset.hero}`); setTimeout(() => h.classList.add('anima'), 380);
    setTimeout(() => { html.classList.remove('con-intro'); intro.remove(); arrancarHero(); }, 950);
  };
  if (html.classList.contains('con-intro')) {
    const heroImg = $(`.hero-${html.dataset.hero} .diapo img`);
    const tope = new Promise(r => setTimeout(r, celu() ? 900 : 1300));
    const listo = Promise.all([
      document.fonts ? document.fonts.ready : null,
      heroImg && !heroImg.complete ? new Promise(r => { heroImg.onload = heroImg.onerror = r; }) : null,
      new Promise(r => setTimeout(r, 650))
    ]);
    Promise.race([listo, tope.then(() => new Promise(r => setTimeout(r, 300)))]).then(cerrarIntro);
  } else if (intro) { intro.remove(); }

  /* ---------- hero A: medidas de la flor ---------- */
  const senal = $('.senal');
  const medirSenal = () => {
    if (!senal) return;
    const f = $('.senal-flor', senal).getBoundingClientRect();
    senal.style.setProperty('--fh', f.width + 'px');
    senal.style.setProperty('--fw', f.width + 'px');
  };
  medirSenal(); addEventListener('resize', medirSenal);

  /* ---------- diapositivas con brisa ---------- */
  const rotulos = celu() ? ['Deck', 'Manantiales', 'Pool'] : ['Pool', 'Deck', 'Jardín'];
  { const r0 = $('[data-rotulo]'); if (r0) r0.textContent = rotulos[0]; }
  let heroArrancado = false;
  function arrancarHero() {
    if (heroArrancado) return; heroArrancado = true;
    const caja = $(`.hero-${html.dataset.hero} [data-diapos]`);
    if (!caja) return;
    const ds = $$('.diapo', caja), rot = $('[data-rotulo]');
    let i = 0;
    if (rot) rot.textContent = rotulos[0];
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setInterval(() => {
      const prev = ds[i]; i = (i + 1) % ds.length; const nx = ds[i];
      const img = $('img', nx);
      const go = () => {
        nx.classList.add('entra');
        if (rot) { rot.style.opacity = 0; setTimeout(() => { rot.textContent = rotulos[i]; rot.style.opacity = 1; }, 500); }
        setTimeout(() => { prev.classList.remove('activa'); nx.classList.remove('entra'); nx.classList.add('activa'); }, 1300);
      };
      img.loading = 'eager';
      if (img.complete && img.naturalWidth) go(); else { img.onload = go; }
    }, 5200);
  }
  if (!html.classList.contains('con-intro')) arrancarHero();

  /* ---------- entradas ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { threshold: .18 });
  $$('.brisa-in').forEach(el => io.observe(el));

  /* ---------- marca fija + flotante ---------- */
  const heroAct = () => $(`.hero-${html.dataset.hero}`);
  const marca = $('.marca-fija'), flota = $('#flota'), noches = $('#noches');
  let nochesVis = false, caminoVis = false, habsVis = false, llegarVis = false;
  new IntersectionObserver(es => es.forEach(e => { nochesVis = e.isIntersecting; actFijos(); }), { threshold: .05 }).observe(noches);
  new IntersectionObserver(es => es.forEach(e => { caminoVis = e.isIntersecting; actFijos(); }), { threshold: 0 }).observe($('#escena'));
  new IntersectionObserver(es => es.forEach(e => { habsVis = e.isIntersecting; actFijos(); }), { threshold: 0 }).observe($('#hcards'));
  const vistos = new Set();
  const ioF = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vistos.add(e.target) : vistos.delete(e.target)); llegarVis = vistos.size > 0; actFijos(); }, { threshold: 0 });
  ioF.observe($('#llegar')); ioF.observe($('#mosaico'));
  let ultY = scrollY;
  const actFijos = () => {
    const pasado = heroAct().getBoundingClientRect().bottom < 80;
    marca.classList.toggle('ver', pasado);
    const y = scrollY; marca.classList.toggle('baja', y > ultY + 4 && y > 200); if (Math.abs(y - ultY) > 4) ultY = y;
    flota.classList.toggle('ver', pasado && !nochesVis && !caminoVis && !habsVis && !llegarVis);
  };
  addEventListener('scroll', () => requestAnimationFrame(actFijos), { passive: true });

  /* ---------- WOW: cinco minutos a Playa Bikini ---------- */
  const PARADAS = [
    { min: "0'", nom: 'Tu cuarto', kick: 'min 0 · tu cuarto', tit: 'te despertás sin alarma', desc: 'Sábanas blancas, la brisa entrando por el balcón y el bosque del otro lado del vidrio.', dato: 'N8 · balcón privado al bosque', img: 'img/hab-n8-640.webp' },
    { min: "1'", nom: 'Desayuno', kick: 'min 1 · el desayuno', tit: 'mañanas sin apuro', desc: 'Café recién hecho, frutas, croissants y algo casero, en la mesa o en la cama.', dato: 'de 8:00 a 11:00 hs, incluido', img: 'img/desayuno-18-800.webp' },
    { min: "2'", nom: 'Living', kick: 'min 2 · el living', tit: 'la biblioteca de la casa', desc: 'Sillones grandes, libros, revistas y la alfombra blanca y negra que ya conocés de Instagram.', dato: 'para la siesta o la lluvia', img: 'img/living-26-800.webp' },
    { min: "3'", nom: 'Pileta', kick: 'min 3 · pileta y jacuzzi', tit: 'el deck al sol', desc: 'Reposeras, sombrillas blancas, el jacuzzi y las palmeras moviéndose con el viento de Manantiales.', dato: 'pileta, jacuzzi y jardín', img: 'img/jacuzzi-14-800.webp' },
    { min: "4'", nom: 'La escalera', kick: 'min 4 · la salida', tit: 'bajás entre palmeras', desc: 'La escalera de madera de la entrada y, si viajás con tu perro, él también se viene.', dato: 'mascotas bienvenidas', img: 'img/escalera-c05-640.webp' },
    { min: "5'", nom: 'Playa Bikini', kick: 'min 5 · playa bikini', tit: 'los pies en la arena', desc: 'Cinco minutos caminando y estás en Playa Bikini, la de los atardeceres de Manantiales.', dato: 'a 5 minutos a pie', img: 'img/playa-25-800.webp' }
  ];
  const escena = $('#escena'), pista = $('#pista'), token = $('#token'), placa = $('#placaW'), poste = $('#poste');
  const foto = $('#pwFoto'), hu = $('#huellas'), cajaP = $('#paradas');
  const N = PARADAS.length - 1;
  PARADAS.forEach((p, i) => {
    const im = new Image(); im.src = p.img; im.alt = ''; im.decoding = 'async'; im.loading = i ? 'lazy' : 'eager'; im.width = 640; im.height = 640;
    if (!i) im.classList.add('on'); foto.appendChild(im);
    if (!i) listaImg(im, () => foto.classList.add('cargo'));
    const b = document.createElement('button');
    b.className = 'parada'; b.type = 'button'; b.style.setProperty('--x', i / N);
    b.setAttribute('aria-label', p.nom);
    b.innerHTML = `<svg aria-hidden="true"><use href="#flor"/></svg><span><i class="nom" style="font-style:normal">${p.nom}</i><i class="min" style="font-style:normal">${p.min}</i></span>`;
    b.addEventListener('click', () => irA(i));
    cajaP.appendChild(b);
  });
  const fotos = $$('img', foto), botones = $$('.parada', cajaP);
  // huellas a lo largo del camino
  const PASOS = celu() ? 14 : 26;
  for (let k = 0; k < PASOS; k++) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 20 12'); s.innerHTML = '<use href="#huella"/>';
    s.style.left = `calc(${(k + .5) / PASOS * 100}% - 10px)`;
    s.style.top = `calc(50% + ${k % 2 ? 9 : -21}px)`;
    hu.appendChild(s);
  }
  let f = 0, actual = -1;
  const mostrar = i => {
    if (i === actual) return;
    const p = PARADAS[i]; actual = i;
    const nueva = fotos[i]; nueva.loading = 'eager';
    if (!(nueva.complete && nueva.naturalWidth)) { foto.classList.remove('cargo'); listaImg(nueva, () => { if (actual === i) foto.classList.add('cargo'); }); }
    fotos.forEach((im, k) => im.classList.toggle('on', k === i));
    botones.forEach((b, k) => b.classList.toggle('on', k === i));
    placa.classList.add('cambia');
    setTimeout(() => {
      $('#pwMin').textContent = p.kick; $('#pwTit').textContent = p.tit; $('#pwDesc').textContent = p.desc; $('#pwDato').textContent = p.dato;
      placa.classList.remove('cambia');
    }, 180);
    token.setAttribute('aria-valuenow', i); token.setAttribute('aria-valuetext', p.nom);
  };
  const ubicar = () => {
    const er = escena.getBoundingClientRect(), pr = pista.getBoundingClientRect();
    const xEsc = pr.left - er.left + f * pr.width;
    token.style.setProperty('--tx2', f * pr.width + 'px');
    poste.style.setProperty('--tx', xEsc + 'px');
    hu.style.setProperty('--f', f);
    if (!celu()) {
      const pw = placa.offsetWidth;
      const px = Math.max(0, Math.min(er.width - pw, xEsc - pw * .32));
      placa.style.setProperty('--px', px + 'px');
    } else placa.style.setProperty('--px', '0px');
    mostrar(Math.round(f * N));
  };
  const irA = i => { f = i / N; ubicar(); };
  // arrastre
  let drag = null;
  const desdeX = x => { const pr = pista.getBoundingClientRect(); return Math.max(0, Math.min(1, (x - pr.left) / pr.width)); };
  token.addEventListener('pointerdown', e => {
    drag = { id: e.pointerId }; token.setPointerCapture(e.pointerId); escena.classList.add('arrastra'); token.classList.remove('invita'); e.preventDefault();
  });
  token.addEventListener('pointermove', e => { if (!drag) return; f = desdeX(e.clientX); ubicar(); });
  const soltar = () => { if (!drag) return; drag = null; escena.classList.remove('arrastra'); irA(Math.round(f * N)); };
  token.addEventListener('pointerup', soltar); token.addEventListener('pointercancel', soltar);
  // tocar la pista también lleva la flor
  pista.addEventListener('click', e => { if (e.target.closest('.parada,.token')) return; irA(Math.round(desdeX(e.clientX) * N)); });
  token.addEventListener('keydown', e => {
    const i = Math.round(f * N);
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { irA(Math.min(N, i + 1)); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { irA(Math.max(0, i - 1)); e.preventDefault(); }
  });
  addEventListener('resize', ubicar);
  ubicar();
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { token.classList.add('invita'); o.disconnect(); } }), { threshold: .5 }).observe(escena);

  /* ---------- LA CUENTA ---------- */
  const HABS = [
    { id: 'n3', nom: 'N3 · Doble', tipo: 'doble', det: 'Deck de madera privado al jardín' },
    { id: 'n4', nom: 'N4 · Doble', tipo: 'doble', det: 'Vista al jardín' },
    { id: 'n5', nom: 'N5 · Doble', tipo: 'doble', det: 'Vista al jardín principal' },
    { id: 'n6', nom: 'N6 · Deluxe', tipo: 'deluxe', det: 'Balcón al jardín e hidromasaje' },
    { id: 'n7', nom: 'N7 · Doble', tipo: 'doble', det: 'Balcón privado al bosque' },
    { id: 'n8', nom: 'N8 · Doble', tipo: 'doble', det: 'Vista a la pileta y balcón al bosque' },
    { id: 'n9', nom: 'N9 · Doble', tipo: 'doble', det: 'Vista a la pileta' },
    { id: 'n10', nom: 'N10 · Doble + cuarto', tipo: 'familiar', det: 'Habitación separada, vista al bosque' }
  ];
  // tarifas de ejemplo (USD por noche)
  const TAR = { baja: { doble: 120, deluxe: 180, familiar: 150 }, media: { doble: 160, deluxe: 230, familiar: 200 }, alta: { doble: 210, deluxe: 290, familiar: 260 } };
  const temporada = d => {
    const m = d.getMonth(), dia = d.getDate();
    if ((m === 11 && dia >= 26) || (m === 0 && dia <= 15)) return 'alta';
    if ((m === 11 && dia >= 15) || m === 0 || m === 1) return 'media';
    return 'baja';
  };
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const p2 = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  // ocupación y tarifas: salen del kit (las mismas que ve el panel /admin)
  let kit = null, kitCargando = null;
  const vacio = new Set();
  const ocupadasDe = id => (kit && kit.estadias ? kit.estadias.ocupadas(id) : vacio);
  const cargarKit = () => kitCargando ||= import('../kit/kit.js?v=1').then(m => m.initKit({ config: 'cliente.json', badge: false }))
    .then(async k => { kit = k; try { await k.estadias?.listo; } catch (e) {} pintar(); })
    .catch(e => { console.error('[casa-bikini] kit', e); kitCargando = null; });
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { cargarKit(); o.disconnect(); } }), { rootMargin: '900px 0px' }).observe($('#noches'));
  addEventListener('load', () => setTimeout(cargarKit, 2600), { once: true });
  const st = { hab: 'n8', ll: null, sa: null, mes: new Date(hoy.getFullYear(), hoy.getMonth(), 1) };
  const MIN_MES = new Date(st.mes), MAX_MES = new Date(hoy.getFullYear(), hoy.getMonth() + 4, 1);
  const cajaH = $('#habs');
  HABS.forEach(h => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'hab'; b.setAttribute('role', 'option'); b.dataset.id = h.id;
    b.innerHTML = `<img src="img/hab-${h.id}-480.webp" alt="" width="56" height="44" loading="lazy" decoding="async"><span><b>${h.nom}</b><small>${h.det}</small></span>`;
    b.addEventListener('click', () => { st.hab = h.id; if (st.ll && st.sa && choca(st.ll, st.sa)) { st.ll = st.sa = null; } pintar(); });
    cajaH.appendChild(b);
    const im = $('img', b); listaImg(im, () => im.classList.add('cargo'));
  });
  const choca = (a, b) => { const o = ocupadasDe(st.hab); const d = new Date(a); while (d < b) { if (o.has(iso(d))) return true; d.setDate(d.getDate() + 1); } return false; };
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  const corta = d => `${DIAS[d.getDay()]} ${d.getDate()} ${MESES[d.getMonth()].slice(0, 3)}`;
  const grilla = $('#calGrilla');
  const tocar = d => {
    if (!st.ll || st.sa || d <= st.ll) { st.ll = d; st.sa = null; }
    else if (choca(st.ll, d)) { st.ll = d; st.sa = null; }
    else st.sa = d;
    pintar();
  };
  const usd = n => 'U$S ' + n.toLocaleString('es-UY');
  const desg = $('#cDesg'), cFoto = $('#cFoto');
  HABS.forEach(hb => { const im = new Image(); im.src = `img/hab-${hb.id}-480.webp`; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async'; im.dataset.id = hb.id; cFoto.appendChild(im); });
  let primeraVez = true;
  function pintar() {
    $$('.hab', cajaH).forEach(b => b.setAttribute('aria-selected', b.dataset.id === st.hab));
    $$('img', cFoto).forEach(im => { const on = im.dataset.id === st.hab; if (on) im.loading = 'eager'; im.classList.toggle('on', on); });
    if (primeraVez) { primeraVez = false; requestAnimationFrame(() => { const sel = $('.hab[aria-selected="true"]', cajaH); if (sel && cajaH.scrollWidth > cajaH.clientWidth) cajaH.scrollLeft = sel.offsetLeft - (cajaH.clientWidth - sel.offsetWidth) / 2; }); }
    const h = HABS.find(x => x.id === st.hab);
    $('#calMes').textContent = `${MESES[st.mes.getMonth()]} ${st.mes.getFullYear()}`;
    $('#calPrev').disabled = st.mes <= MIN_MES; $('#calNext').disabled = st.mes >= MAX_MES;
    grilla.innerHTML = '';
    const primero = (st.mes.getDay() + 6) % 7;
    const d = new Date(st.mes); d.setDate(1 - primero);
    for (let k = 0; k < 42; k++) {
      const dd = new Date(d), b = document.createElement('button');
      b.type = 'button'; b.className = 'dia';
      const fuera = dd.getMonth() !== st.mes.getMonth();
      if (fuera) { b.style.visibility = 'hidden'; b.disabled = true; }
      b.textContent = dd.getDate();
      const ocu = ocupadasDe(st.hab).has(iso(dd));
      if (dd < hoy) b.disabled = true;
      else if (ocu && !(st.ll && !st.sa && dd > st.ll)) { b.classList.add('ocup'); b.disabled = true; b.setAttribute('aria-label', `${dd.getDate()} ocupada`); }
      if (st.ll && +dd === +st.ll) b.classList.add('ini');
      if (st.sa && +dd === +st.sa) b.classList.add('fin');
      if (st.ll && st.sa && dd > st.ll && dd < st.sa) b.classList.add('rango');
      if (!b.disabled && !fuera) b.addEventListener('click', () => tocar(dd));
      grilla.appendChild(b); d.setDate(d.getDate() + 1);
    }
    $('#cHab').textContent = h.nom;
    const wa = $('#cWa');
    if (st.ll && st.sa) {
      let tot = 0, n = 0; const x = new Date(st.ll);
      while (x < st.sa) { tot += TAR[temporada(x)][h.tipo]; n++; x.setDate(x.getDate() + 1); }
      const q = kit && kit.estadias ? kit.estadias.cotizar(h.id, iso(st.ll), iso(st.sa)) : null;
      let precios = [];
      if (q && q.total != null) { tot = q.total; n = q.noches; precios = q.detalle.map(d => d.precio); }
      else { const y = new Date(st.ll); while (y < st.sa) { precios.push(TAR[temporada(y)][h.tipo]); y.setDate(y.getDate() + 1); } }
      const grupos = []; precios.forEach(pr => { const g = grupos.find(x => x.p === pr); g ? g.n++ : grupos.push({ p: pr, n: 1 }); });
      desg.innerHTML = grupos.map(g => `<div><dt>${g.n} ${g.n === 1 ? 'noche' : 'noches'} × ${usd(g.p)}</dt><dd>${usd(g.n * g.p)}</dd></div>`).join('');
      $('#cFechas').textContent = `${corta(st.ll)} → ${corta(st.sa)}`;
      $('#cTotal').textContent = usd(tot);
      const msg = `¡Hola Casa Bikini! Quería pedir la habitación ${h.nom} (${h.det.toLowerCase()}) del ${corta(st.ll)} al ${corta(st.sa)} ${st.sa.getFullYear()} (${n} ${n === 1 ? 'noche' : 'noches'}, ${usd(tot)} según la web). ¿Está disponible?`;
      wa.href = 'https://wa.me/59891712126?text=' + encodeURIComponent(msg); wa.target = '_blank'; wa.rel = 'noopener';
      wa.dataset.ll = iso(st.ll); wa.dataset.sa = iso(st.sa);
      wa.classList.remove('is-off'); wa.removeAttribute('aria-disabled');
    } else {
      $('#cFechas').textContent = st.ll ? `Llegás el ${corta(st.ll)}. Ahora tocá el día que te vas.` : 'Tocá el día que llegás y el día que te vas.';
      desg.innerHTML = '<div><dt>Noches</dt><dd>—</dd></div>'; $('#cTotal').textContent = '—';
      wa.href = '#noches'; wa.removeAttribute('target'); wa.classList.add('is-off'); wa.setAttribute('aria-disabled', 'true');
    }
  }
  // "Pedir estas noches": el pedido del kit (datos + WhatsApp + panel); si el kit no está, WhatsApp directo
  $('#cWa').addEventListener('click', async e => {
    const wa = e.currentTarget; if (wa.classList.contains('is-off')) { e.preventDefault(); return; }
    e.preventDefault();
    await cargarKit();
    if (kit && kit.estadias) kit.estadias.abrir({ habitacion: st.hab, llegada: wa.dataset.ll, salida: wa.dataset.sa });
    else window.open(wa.href, '_blank', 'noopener');
  });

  /* ---------- LAS HABITACIONES (tarjetas + visor) ---------- */
  const FOTOS = {"n3": ["img/hab/n3-1.webp"], "n4": ["img/hab/n4-2.webp", "img/hab/n4-1.webp", "img/hab/n4-3.webp", "img/hab/n4-4.webp", "img/hab/n4-5.webp", "img/hab/n4-6.webp", "img/hab/n4-7.webp"], "n5": ["img/hab/n5-3.webp", "img/hab/n5-1.webp", "img/hab/n5-2.webp", "img/hab/n5-4.webp", "img/hab/n5-5.webp", "img/hab/n5-6.webp", "img/hab/n5-7.webp"], "n6": ["img/hab/n6-1.webp", "img/hab/n6-2.webp"], "n7": ["img/hab/n7-1.webp", "img/hab/n7-2.webp", "img/hab/n7-3.webp", "img/hab/n7-4.webp", "img/hab/n7-5.webp"], "n8": ["img/hab/n8-1.webp", "img/hab/n8-2.webp", "img/hab/n8-3.webp", "img/hab/n8-4.webp", "img/hab/n8-5.webp"], "n9": ["img/hab/n9-1.webp", "img/hab/n9-2.webp", "img/hab/n9-3.webp", "img/hab/n9-4.webp", "img/hab/n9-5.webp", "img/hab/n9-6.webp", "img/hab/n9-7.webp"], "n10": ["img/hab/n10-1.webp", "img/hab/n10-2.webp", "img/hab/n10-3.webp", "img/hab/n10-4.webp", "img/hab/n10-5.webp", "img/hab/n10-6.webp", "img/hab/n10-7.webp"]};
  const CHIPS = { n3: ['Deck privado', 'Al jardín'], n4: [], n5: [], n6: ['Deluxe', 'Hidromasaje', 'Balcón'], n7: ['Balcón privado', 'Al bosque'], n8: ['Vista a la pileta', 'Balcón al bosque'], n9: ['Vista a la pileta'], n10: ['Cuarto aparte', 'Al bosque'] };
  const cajaC = $('#hcards');
  HABS.forEach(h => {
    const fs = FOTOS[h.id] || [];
    const art = document.createElement('article');
    art.className = 'hcard brisa-in'; art.id = 'hab-' + h.id;
    art.innerHTML = `<div class="hc-fotos"><div class="hc-pista" tabindex="0" aria-label="Fotos de ${h.nom}">${fs.map((f, i) => `<img src="${f}" alt="${h.nom}, foto ${i + 1}" width="640" height="800" loading="lazy" decoding="async" draggable="false">`).join('')}</div>${fs.length > 1 ? `<span class="hc-cont">1 / ${fs.length}</span><div class="hc-puntos">${fs.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div><button class="hc-nav hc-prev" type="button" aria-label="Foto anterior">‹</button><button class="hc-nav hc-next" type="button" aria-label="Foto siguiente">›</button>` : ''}</div>
      <div class="hc-txt"><h3>${h.nom}</h3><p>${h.det}.</p><div class="hc-chips">${(CHIPS[h.id] || []).filter(c => !h.det.toLowerCase().includes(c.toLowerCase())).map(c => `<span>${c}</span>`).join('')}</div></div>
      <div class="hc-acc"><a class="btn-placa" href="#noches" data-fechas="${h.id}"><svg aria-hidden="true"><use href="#flor"/></svg><span>Ver fechas</span></a>${fs.length > 1 ? `<button class="link-brisa" type="button" data-visor="${h.id}" style="background-color:transparent;border:0;padding:0 2px;cursor:pointer">Ver las ${fs.length} fotos</button>` : ''}</div>`;
    cajaC.appendChild(art); io.observe(art);
    const caja = $('.hc-fotos', art), pista = $('.hc-pista', art), imgs = $$('img', pista);
    listaImg(imgs[0], () => caja.classList.add('cargo'));
    const idx = () => Math.round(pista.scrollLeft / pista.clientWidth);
    const ir = i => pista.scrollTo({ left: Math.max(0, Math.min(fs.length - 1, i)) * pista.clientWidth, behavior: 'smooth' });
    pista.addEventListener('scroll', () => requestAnimationFrame(() => {
      const i = idx(); const c = $('.hc-cont', art); if (c) c.textContent = `${i + 1} / ${fs.length}`;
      $$('.hc-puntos i', art).forEach((d, k) => d.classList.toggle('on', k === i));
      if (imgs[i + 1]) imgs[i + 1].loading = 'eager';
    }), { passive: true });
    $('.hc-prev', art)?.addEventListener('click', () => ir(idx() - 1));
    $('.hc-next', art)?.addEventListener('click', () => ir(idx() + 1));
    // arrastre con el mouse (en el celu el deslizamiento es nativo)
    let d = null;
    pista.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; d = { x: e.clientX, s: pista.scrollLeft, mov: false }; pista.setPointerCapture(e.pointerId); });
    pista.addEventListener('pointermove', e => { if (!d) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 4) { d.mov = true; pista.classList.add('arr'); } pista.scrollLeft = d.s - dx; });
    const fin = e => { if (!d) return; const mov = d.mov, dx = e.clientX - d.x; d = null; pista.classList.remove('arr');
      if (mov) { const base = Math.round((pista.scrollLeft + dx) / pista.clientWidth); ir(dx < -40 ? base + 1 : dx > 40 ? base - 1 : base); } else abrirVisor(h.id, idx()); };
    pista.addEventListener('pointerup', fin); pista.addEventListener('pointercancel', () => { d = null; pista.classList.remove('arr'); });
    pista.addEventListener('click', e => { if (e.pointerType === 'mouse') return; abrirVisor(h.id, idx()); });
    pista.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { ir(idx() + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { ir(idx() - 1); e.preventDefault(); } if (e.key === 'Enter') abrirVisor(h.id, idx()); });
  });
  // "Ver fechas": elige la habitación en la reserva y sube
  const elegirYSubir = id => { st.hab = id; if (st.ll && st.sa && choca(st.ll, st.sa)) st.ll = st.sa = null; primeraVez = true; pintar(); cerrarVisor(); $('#noches').scrollIntoView({ behavior: 'smooth' }); };
  document.addEventListener('click', e => {
    const f = e.target.closest('[data-fechas]'); if (f) { e.preventDefault(); elegirYSubir(f.dataset.fechas); return; }
    const v = e.target.closest('[data-visor]'); if (v) abrirVisor(v.dataset.visor, 0);
  });
  // desde la reserva: ir al detalle de la habitación elegida
  $('#cVer').addEventListener('click', e => {
    e.preventDefault(); const card = $('#hab-' + st.hab); if (!card) return;
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.classList.remove('marca'); void card.offsetWidth; card.classList.add('marca'); setTimeout(() => card.classList.remove('marca'), 2200);
  });
  // visor
  const visor = $('#visor'), vPista = $('#visPista');
  let vHab = null, scrollGuardado = 0, ultimoFoco = null;
  let vLista = [];
  function abrirFotos(titulo, lista, i, hab) {
    vLista = lista; vHab = hab || null; ultimoFoco = document.activeElement;
    $('#visTit').textContent = titulo;
    vPista.innerHTML = lista.map((f, k) => `<figure><img src="${f}" alt="${titulo}, foto ${k + 1}" decoding="async"></figure>`).join('');
    const vf = $('#visFechas'); vf.hidden = !hab; if (hab) vf.dataset.fechas = hab;
    scrollGuardado = scrollY; document.body.style.cssText = `position:fixed;top:-${scrollGuardado}px;left:0;right:0;overflow:hidden`;
    visor.hidden = false; flota.classList.remove('ver'); $('#visAyuda').style.opacity = 1;
    requestAnimationFrame(() => { vPista.scrollLeft = i * vPista.clientWidth; contV(); $('#visX').focus(); });
  }
  function abrirVisor(id, i) { const h = HABS.find(x => x.id === id); abrirFotos(h.nom, FOTOS[id], i, id); }
  function cerrarVisor() {
    if (visor.hidden) return; sacarZoom(); visor.hidden = true; document.body.style.cssText = ''; scrollTo(0, scrollGuardado); vPista.innerHTML = ''; ultimoFoco?.focus?.({ preventScroll: true });
  }
  const vIdx = () => Math.round(vPista.scrollLeft / vPista.clientWidth);
  const contV = () => { if (vLista.length) $('#visCont').textContent = `${vIdx() + 1} / ${vLista.length}`; };
  vPista.addEventListener('scroll', () => requestAnimationFrame(contV), { passive: true });
  const vIr = k => { sacarZoom(); vPista.scrollTo({ left: Math.max(0, Math.min(vLista.length - 1, k)) * vPista.clientWidth, behavior: 'smooth' }); };
  $('#visPrev').addEventListener('click', () => vIr(vIdx() - 1));
  $('#visNext').addEventListener('click', () => vIr(vIdx() + 1));
  $('#visX').addEventListener('click', cerrarVisor);
  visor.addEventListener('click', e => { if (e.target === visor || e.target.tagName === 'FIGURE') cerrarVisor(); });
  // zoom opcional: tocar la foto amplía en ese punto; mover el mouse o el dedo recorre la foto; otro toque vuelve
  const origen = (img, x, y) => { const r = img.getBoundingClientRect(); img.style.transformOrigin = `${Math.max(0, Math.min(100, (x - r.left) / r.width * 100))}% ${Math.max(0, Math.min(100, (y - r.top) / r.height * 100))}%`; };
  const sacarZoom = () => { $$('img.zoom', vPista).forEach(i => i.classList.remove('zoom')); visor.classList.remove('con-zoom'); };
  let toque = null;
  vPista.addEventListener('pointerdown', e => { if (e.target.tagName === 'IMG') toque = { x: e.clientX, y: e.clientY, t: Date.now() }; });
  vPista.addEventListener('pointerup', e => {
    const img = e.target; if (img.tagName !== 'IMG' || !toque) return;
    const mov = Math.hypot(e.clientX - toque.x, e.clientY - toque.y); toque = null;
    if (mov > 10) return; // fue un deslizamiento, no un toque
    if (img.classList.contains('zoom')) { sacarZoom(); return; }
    origen(img, e.clientX, e.clientY); img.classList.add('zoom'); visor.classList.add('con-zoom');
    $('#visAyuda').style.opacity = 0;
  });
  vPista.addEventListener('pointermove', e => { const img = $('img.zoom', vPista); if (img) origen(img, e.clientX, e.clientY); });
  vPista.addEventListener('scroll', sacarZoom, { passive: true });
  addEventListener('keydown', e => { if (visor.hidden) return; if (e.key === 'Escape') cerrarVisor(); if (e.key === 'ArrowRight') vIr(vIdx() + 1); if (e.key === 'ArrowLeft') vIr(vIdx() - 1); });

  /* ---------- GALERÍA por lugares ---------- */
  const GAL = {"pileta": ["img/gal/pileta-1.webp", "img/gal/pileta-2.webp", "img/gal/pileta-3.webp", "img/gal/pileta-4.webp", "img/gal/pileta-5.webp"], "desayuno": ["img/gal/desayuno-1.webp", "img/gal/desayuno-2.webp", "img/gal/desayuno-3.webp", "img/gal/desayuno-4.webp"], "living": ["img/gal/living-1.webp", "img/gal/living-2.webp", "img/gal/living-3.webp", "img/gal/living-4.webp", "img/gal/living-5.webp", "img/gal/living-6.webp"], "detalles": ["img/gal/detalles-1.webp", "img/gal/detalles-2.webp", "img/gal/detalles-3.webp", "img/gal/detalles-4.webp"], "manantiales": ["img/gal/manantiales-1.webp", "img/gal/manantiales-2.webp", "img/gal/manantiales-3.webp", "img/gal/manantiales-4.webp", "img/gal/manantiales-5.webp", "img/gal/manantiales-6.webp"]};
  const LUGARES = [['pileta', 'Pileta y jardín'], ['desayuno', 'Desayuno'], ['living', 'El living'], ['detalles', 'Detalles'], ['manantiales', 'Manantiales']];
  const chipsG = $('#galChips'), mos = $('#mosaico');
  let lugar = 'pileta';
  chipsG.innerHTML = LUGARES.map(([k, n]) => `<button class="gal-chip" type="button" role="tab" data-lugar="${k}" aria-selected="${k === lugar}">${n} <small>${GAL[k].length}</small></button>`).join('');
  const pintarMos = () => {
    const fs = GAL[lugar], nom = LUGARES.find(l => l[0] === lugar)[1];
    const vis = innerWidth < 768 ? fs : fs.slice(0, 5);
    mos.innerHTML = vis.map((f, i) => `<button class="mo-item" type="button" data-i="${i}" aria-label="Ver ${nom}, foto ${i + 1} de ${fs.length}"><img src="${f}" alt="" loading="lazy" decoding="async">${innerWidth >= 768 && i === 4 && fs.length > 5 ? `<span class="mo-mas">+${fs.length - 5} fotos</span>` : ''}</button>`).join('');
    $$('.mo-item', mos).forEach(b => listaImg($('img', b), () => b.classList.add('cargo')));
  };
  chipsG.addEventListener('click', e => {
    const c = e.target.closest('.gal-chip'); if (!c || c.dataset.lugar === lugar) return;
    lugar = c.dataset.lugar; $$('.gal-chip', chipsG).forEach(x => x.setAttribute('aria-selected', x === c));
    mos.classList.add('cambia'); setTimeout(() => { pintarMos(); requestAnimationFrame(() => mos.classList.remove('cambia')); }, 230);
  });
  mos.addEventListener('click', e => { const b = e.target.closest('.mo-item'); if (!b) return; abrirFotos(LUGARES.find(l => l[0] === lugar)[1], GAL[lugar], +b.dataset.i, null); });
  pintarMos();
  let anchoG = innerWidth >= 768; addEventListener('resize', () => { const a = innerWidth >= 768; if (a !== anchoG) { anchoG = a; pintarMos(); } });

  /* ---------- MAPA: Leaflet con la flor anclada a la casa ---------- */
  const cajaMapa = $('.llegar-mapa');
  const ponerMapa = () => {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'; document.head.appendChild(l);
    const sc = document.createElement('script'); sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
    sc.onload = () => {
      const casa = [-34.9038815, -54.8297079], playa = [-34.9074598, -54.8289124];
      const m = L.map('mapa', { center: [-34.9055, -54.8294], zoom: 16, scrollWheelZoom: false, dragging: !L.Browser.mobile, tap: false, attributionControl: false });
      L.control.attribution({ position: innerWidth < 900 ? 'topright' : 'bottomleft' }).addTo(m);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(m).on('load', () => cajaMapa.classList.add('listo'));
      L.marker(casa, { icon: L.divIcon({ className: '', html: '<div class="pin-cb"><span class="pin-etq">casa bikini</span><svg aria-hidden="true"><use href="#flor"/></svg><i></i></div>', iconSize: [64, 78], iconAnchor: [32, 72] }), title: 'Casa Bikini', keyboard: false }).addTo(m);
      L.marker(playa, { icon: L.divIcon({ className: '', html: '<span class="pin-playa">Playa Bikini · 5 min</span>', iconSize: [0, 0], iconAnchor: [0, 0] }), keyboard: false }).addTo(m);
      L.polyline([casa, playa], { color: '#93432A', weight: 3, dashArray: '2 8', lineCap: 'round', opacity: .8 }).addTo(m);
      m.fitBounds(L.latLngBounds([casa, playa]).pad(innerWidth < 768 ? .55 : .7));
    };
    sc.onerror = () => cajaMapa.classList.add('listo');
    document.head.appendChild(sc);
  };
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { o.disconnect(); ponerMapa(); } }), { rootMargin: '700px 0px' }).observe(cajaMapa);
  $('#calPrev').addEventListener('click', () => { st.mes = new Date(st.mes.getFullYear(), st.mes.getMonth() - 1, 1); pintar(); });
  $('#calNext').addEventListener('click', () => { st.mes = new Date(st.mes.getFullYear(), st.mes.getMonth() + 1, 1); pintar(); });
  pintar();
})();
