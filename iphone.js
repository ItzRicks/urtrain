/* UrTrain en iPhone: los datos quedan en el teléfono, los archivos salen por el menú Compartir y la app se instala desde Safari */
(() => {
  const ua = navigator.userAgent, IOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), ANDR = /Android/.test(ua);
  const APP = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches, ver = (ua.match(/OS (\d+)_(\d+)/) || []).slice(1).map(Number);
  const baja = f => { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); };
  window.claude = {use: async n => n !== 'downloads' ? null : {save: async ({filename, data}) => {
    const f = new File([data], filename, {type: data.type || (/\.json$/.test(filename) ? 'application/json' : 'application/octet-stream')});
    if (IOS && navigator.canShare?.({files: [f]})) try { await navigator.share({files: [f]}); return {status: 'saved'}; } catch (e) { if (e.name === 'AbortError') throw {code: 'declined'}; }
    baja(f); return {status: 'saved'};
  }}};
  navigator.storage?.persist?.().catch(() => {});
  try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch {} // el aviso suena encima de tu música, sin pausarla
  document.addEventListener('touchstart', () => {}, {passive: true}); // sin esto Safari no muestra que un botón está apretado

  /* pantalla encendida durante el entreno. En la app instalada funciona desde iOS 18.4 */
  window.urLuzOk = 'wakeLock' in navigator && (!IOS || !ver.length || ver[0] > 18 || (ver[0] === 18 && ver[1] >= 4));
  let quiere = false, luz = null;
  const prende = async () => { if (!quiere || luz || document.hidden || !window.urLuzOk) return; try { const l = await navigator.wakeLock.request('screen'); if (!quiere) return l.release(); luz = l; l.addEventListener('release', () => { luz = null; }); } catch {} };
  window.urLuz = v => { quiere = v; if (v) prende(); else { luz?.release().catch(() => {}); luz = null; } };
  document.addEventListener('visibilitychange', prende); document.addEventListener('click', prende);

  const el = (h, c) => { const d = document.createElement('div'); d.className = c; d.innerHTML = h; return d; };
  const lis = f => document.body ? f() : document.addEventListener('DOMContentLoaded', f);

  /* versión nueva: se baja sola y se cambia cuando la persona quiere, nunca en medio de un entreno */
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').then(reg => {
    let t = Date.now(), b = null, pide = false;
    const mira = () => lis(() => {
      const si = reg.waiting && navigator.serviceWorker.controller && document.body.dataset.v !== 'ses' && !document.querySelector('.inst');
      if (!si) { b?.remove(); b = null; return; } if (b) return;
      b = el('<span>Hay una versión nueva</span><button class="b y">Actualizar</button>', 'nva'); b.setAttribute('role', 'status'); b.querySelector('button').onclick = () => { pide = true; reg.waiting?.postMessage('ya'); }; document.body.append(b);
    });
    const sigue = w => w?.addEventListener('statechange', mira); sigue(reg.installing); reg.addEventListener('updatefound', () => sigue(reg.installing)); mira();
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (pide) location.reload(); });
    lis(() => new MutationObserver(mira).observe(document.body, {attributes: true, attributeFilter: ['data-v']}));
    document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - t > 36e5) { t = Date.now(); reg.update().catch(() => {}); } });
  }).catch(() => {});

  /* fuera de la app instalada se explica cómo instalarla */
  let aqui = false; try { aqui = !!sessionStorage.getItem('uraqui'); } catch {}
  if (APP || aqui) return;
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, pasos = L => `<ol>${L.map(([d, t, s]) => `<li>${ic(d)}<p><b>${t}</b><span>${s}</span></p></li>`).join('')}</ol>`;
  const I = {com: '<path d="M12 15V3.500M8 7l4-4 4 4M8.500 10.500H6V21h12V10.500h-2.500"/>', mas: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.500v7M8.500 12h7"/>', ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', app: '<rect x="4" y="4" width="16" height="16" rx="5"/><path d="M9 9v3.500a3 3 0 0 0 6 0V9"/>', lin: '<path d="M5 8h14M5 12h14M5 16h14"/>', pun: '<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3.600"/>'};
  // Safari cambió el botón de lugar en iOS 26 y en iOS 27. La versión de iOS viene congelada: manda la de Safari
  const sf = +(ua.match(/Version\/(\d+)/) || [])[1] || 0, otro = /CriOS|FxiOS|EdgiOS/.test(ua), ya = ' Si ya ves Compartir, tócalo directamente.';
  const P1 = otro ? [I.com, 'Toca Compartir', 'Está arriba, al lado de la dirección.'] : sf >= 27 ? [I.lin, 'Toca las tres líneas y Compartir', 'Están a la izquierda de la dirección.' + ya] : sf === 26 ? [I.pun, 'Toca los tres puntos y Compartir', 'Están a la derecha de la dirección.' + ya] : [I.com, 'Toca Compartir', 'Está abajo, al centro: un cuadrado con una flecha.'];
  const P2 = sf >= 26 || otro ? [I.mas, 'Toca Ver más y Agregar a Inicio', 'Si no sale Ver más, desliza la lista hacia arriba.'] : [I.mas, 'Elige Agregar a Inicio', 'Baja en la lista si no aparece.'];
  const dentro = IOS && !/Safari\//.test(ua), REL = 'https://github.com/ItzRicks/urtrain/releases/latest';
  const T = IOS ? dentro
    ? ['Abre UrTrain en Safari', 'Desde aquí no se puede instalar. Toca los tres puntos de arriba y elige abrir en el navegador externo. O copia el link y pégalo en Safari.', '', '<button class="b y big" data-c>Copiar link</button>']
    : ['Instala UrTrain en tu iPhone', 'Es gratis, no pasa por la App Store y funciona sin internet.', pasos([P1, P2, [I.ok, 'Toca Agregar', 'Si sale “Abrir como app web”, déjalo activado.'], [I.app, 'Ábrela desde el ícono nuevo', 'Anota siempre ahí: lo que guardes en Safari no pasa a la app.']]), '<button class="b y big" data-v>Ver el video paso a paso</button>']
    : ANDR ? ['UrTrain para Android', 'Este link es para iPhone. En Android conviene la app: avisa el descanso con la pantalla apagada y vibra.', '', `<a class="b y big" href="${REL}">Descargar para Android</a>`]
    : ['UrTrain', 'Abre este link en tu iPhone para instalarla, o descarga la app para Android.', '', `<a class="b y big" href="${REL}">Descargar para Android</a>`];
  lis(() => {
    const d = el(`<div class="w"><img src="marca.webp" alt="UrTrain"><h1 tabindex="-1">${T[0]}</h1><p class="de">${T[1]}</p>${T[2]}${T[3]}<button class="b big" data-u>Usarla aquí por ahora</button></div>`, 'inst'); d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', T[0]);
    const resto = () => [...document.body.children].filter(q => q !== d && !/^(SCRIPT|STYLE)$/.test(q.tagName));
    document.body.append(d); document.documentElement.classList.add('fija'); const tapa = () => resto().forEach(q => { if (!q.inert) q.inert = true; }), ob = new MutationObserver(tapa); tapa(); ob.observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ['inert']}); d.querySelector('h1').focus();
    d.querySelector('[data-u]').onclick = () => { try { sessionStorage.setItem('uraqui', 1); } catch {} ob.disconnect(); const h = document.querySelector('#sheet.on'); resto().forEach(q => { q.inert = !!h && q !== h && q.id !== 'toast'; }); document.documentElement.classList.remove('fija'); d.remove(); };
    const v = d.querySelector('[data-v]'); if (v) v.onclick = () => { const q = document.createElement('video'); q.src = 'tutorial/urtrain-iphone.mp4'; q.poster = 'tutorial/portada.jpg'; q.controls = q.autoplay = q.playsInline = true; q.setAttribute('playsinline', ''); q.setAttribute('aria-label', 'Video: cómo instalar UrTrain en iPhone'); v.replaceWith(q); q.scrollIntoView({block: 'center'}); q.play?.().catch(() => {}); };
    const c = d.querySelector('[data-c]'); if (c) c.onclick = async () => { const u = location.origin + location.pathname; try { await navigator.clipboard.writeText(u); c.textContent = 'Link copiado'; } catch { prompt('Copia este link', u); } };
  });
})();
