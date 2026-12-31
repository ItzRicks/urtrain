{
/* ---------- utilidades ---------- */
const $ = q => document.querySelector(q), LS = 'fierros1';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NF = new Intl.NumberFormat('es-CL', {maximumFractionDigits: 2}), fmt = n => NF.format(+n || 0); // crear el formato en cada número costaba 50 veces más
const DF = o => { const f = new Intl.DateTimeFormat('es-CL', o); return t => f.format(new Date(t)); };
const num = s => { const n = parseFloat(String(s).replace(',', '.')); return isFinite(n) && n >= 0 ? n : 0; };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const clone = o => JSON.parse(JSON.stringify(o));
const dkey = t => { const d = new Date(t); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
const fecha = DF({weekday: 'short', day: 'numeric', month: 'short'}), diaMes = DF({day: 'numeric', month: 'short'}), diaMesA = DF({day: 'numeric', month: 'short', year: 'numeric'}), mesA = DF({month: 'long', year: 'numeric'}), mesC = DF({month: 'short'}), corta = DF();
const hace = t => { const a = new Date(), b = new Date(t); a.setHours(0,0,0,0); b.setHours(0,0,0,0); const d = Math.round((a - b) / 864e5); return d <= 0 ? 'hoy' : d === 1 ? 'ayer' : `hace ${d} días`; };
const pl = (n, a, b) => `${fmt(n)} ${n === 1 ? a : b}`;
const lunes = t => { const d = new Date(t); d.setHours(0,0,0,0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d; };
const mas = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const P = {est:'<path d="M12 3.400l2.700 5.500 6 .9-4.400 4.200 1.100 6-5.400-2.900L6.600 20l1.100-6L3.300 9.800l6-.9z"/>',x:'<path d="M5 5l14 14M19 5 5 19"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',dn:'<path d="M12 5v14M6 13l6 6 6-6"/>',mas:'<path d="M12 5v14M5 12h14"/>',ok:'<path d="M5 13l5 5L20 7"/>',izq:'<path d="M15 5l-7 7 7 7"/>',min:'<path d="M5 9l7 7 7-7"/>',der:'<path d="M9 5l7 7-7 7"/>',cam:'<path d="M4 8h14l-4-4M20 16H6l4 4"/>',asa:'<path d="M5 8h14M5 12h14M5 16h14"/>'};
P.pts = '<circle cx="12" cy="5" r="2.1"/><circle cx="12" cy="12" r="2.1"/><circle cx="12" cy="19" r="2.1"/>'; P.me = '<path d="M5 12h14"/>';
const ic = (p, a, d = '', l = '') => `<button class="ic" data-a="${a}" ${d} aria-label="${l}"><svg viewBox="0 0 24 24">${P[p]}</svg></button>`;

const tres = (a, d, l) => `<button class="ic pts" data-a="${a}" ${d} aria-label="${l}"><svg viewBox="0 0 24 24">${P.pts}</svg></button>`, CHE = `<svg class="ico" viewBox="0 0 24 24">${P.min}</svg>`;

const PAT = {EH:'Empuje horizontal',AP:'Apertura de pecho',EV:'Empuje vertical',AH:'Elevación de hombro',PH:'Apertura posterior',RH:'Rotación de hombro',EN:'Encogimiento',TV:'Tirón vertical',TH:'Tirón horizontal',CU:'Flexión de codo',TR:'Extensión de codo',AN:'Muñeca y antebrazo',SE:'Sentadilla',ZA:'Zancada',ER:'Extensión de rodilla',BI:'Bisagra de cadera',EC:'Extensión de cadera',FR:'Flexión de rodilla',AA:'Abrir y cerrar cadera',PL:'Extensión de tobillo',CF:'Flexión de tronco',CA:'Antiextensión de tronco',CL:'Lateral de tronco',RO:'Rotación y antirrotación',PO:'Potencia',CD:'Cardio',ES:'Estiramiento'};
const PEX = {EH:'Alejas la carga del pecho hacia el frente.',AP:'Cierras los brazos frente al pecho en arco, con el codo casi fijo.',EV:'Empujas la carga por encima de la cabeza.',AH:'Levantas el brazo hacia el lado o el frente.',PH:'Abres los brazos hacia atrás.',RH:'Giras el brazo dentro del hombro, con poco peso.',EN:'Subes los hombros hacia las orejas.',TV:'Tiras desde arriba hacia el torso.',TH:'Tiras desde el frente hacia el torso.',CU:'Doblas el codo contra resistencia.',TR:'Estiras el codo contra resistencia.',AN:'Mueves la muñeca contra resistencia.',SE:'Doblas rodillas y cadera a la vez con ambas piernas.',ZA:'Trabaja sobre todo una pierna a la vez.',ER:'Estiras la rodilla sin mover la cadera.',BI:'Llevas la cadera atrás con la espalda neutra y poca flexión de rodilla.',EC:'Extiendes la cadera apretando el glúteo.',FR:'Doblas la rodilla llevando el talón al glúteo.',AA:'Mueves la pierna hacia afuera o hacia adentro.',PL:'Te elevas sobre la punta de los pies.',CF:'Acercas las costillas a la pelvis.',CA:'Resistes que la espalda se arquee.',CL:'Doblas el tronco de lado o resistes que caiga.',RO:'Giras el tronco o resistes el giro.',PO:'Mueves la carga lo más rápido posible con técnica limpia.',CD:'Esfuerzo continuo o por intervalos.',ES:'Llevas el músculo a una posición larga y la mantienes sin dolor.'};
const EQ = {barra:'Barra',smith:'Smith',mancuerna:'Mancuernas',polea:'Polea',placas:'Máquina de placas',discos:'Máquina de discos',corporal:'Peso corporal',kettlebell:'Kettlebell',disco:'Disco',banda:'Banda',cardio:'Cardio'};
const EQO = ['barra','mancuerna','polea','placas','discos','smith','corporal','kettlebell','banda','disco','cardio'], eqi = e => { const i = EQO.indexOf(e); return `<span class="eqt"><img src="equipo.webp" alt="" style="left:${-100 * (i % 4)}%;top:${-100 * Math.floor(i / 4)}%"></span>`; }; // las fotos van en una sola lámina, en ese orden
const ZON = [['Pecho y hombros', {EH:'Press de banca, flexiones, fondos',AP:'Aperturas, cruce de poleas',EV:'Press de hombros, press militar',AH:'Elevaciones laterales y frontales',PH:'Pájaros, face pull',RH:'Rotación externa e interna en polea'}], ['Espalda', {TV:'Jalones, dominadas',TH:'Remos',EN:'Encogimientos'}], ['Brazos', {CU:'Curl de bíceps',TR:'Tríceps en polea, rompecráneos',AN:'Curl de muñeca, paseo del granjero'}], ['Piernas y glúteos', {SE:'Sentadillas, prensa',ZA:'Zancadas, sentadilla búlgara',ER:'Extensión de cuádriceps, sissy',FR:'Curl femoral, curl nórdico',BI:'Peso muerto, buenos días',EC:'Hip thrust, patada de glúteo',AA:'Abductores y aductores',PL:'Pantorrilla de pie y sentado'}], ['Abdomen y tronco', {CF:'Abdominales, elevación de piernas',CA:'Plancha, rueda abdominal',CL:'Plancha lateral, flexión lateral',RO:'Giro ruso, press Pallof'}], ['Otros', {PO:'Cargada, thruster, burpees',CD:'Trotar, bicicleta, remo',ES:'Estiramientos'}]];
const MUS = ['pecho','espalda','espalda alta','trapecio','lumbar','hombro anterior','hombro lateral','hombro posterior','bíceps','tríceps','antebrazo','cuádriceps','isquios','glúteo','aductores','abductores','pantorrilla','abdomen','oblicuos','cardio'];
const INC = {barra:2.5,smith:2.5,mancuerna:2.5,polea:2.5,placas:5,discos:5,corporal:2.5,kettlebell:4,disco:5,banda:1,cardio:1};
const INCL = {barra:5,smith:5,mancuerna:5,polea:5,placas:10,discos:10,corporal:5,kettlebell:5,disco:5,banda:1,cardio:1}, DISL = [45,35,25,10,5,2.5], DCL = {45:'#1261bd',35:'#f0b90b',25:'#1f9d4d',10:'#e9e9e6',5:'#30343c',2.5:'#9aa0aa'}, DHL = {45:92,35:84,25:72,10:56,5:44,2.5:34};
const DISCOS = [25,20,15,10,5,2.5,1.25], DC = {25:'#d3132f',20:'#1261bd',15:'#f0b90b',10:'#1f9d4d',5:'#e9e9e6',2.5:'#30343c',1.25:'#9aa0aa'}, DH = {25:92,20:92,15:80,10:68,5:54,2.5:44,1.25:34};
const UNLADO = new Set(['T-Bar_Row_with_Handle','Lying_T-Bar_Row','Landmine_180s','landmine_press','sentadilla_landmine','remo_meadows']);

// ejercicios que usan una sola mancuerna
const UNAM = new Set(['Straight-Arm_Dumbbell_Pullover','One-Arm_Dumbbell_Row','Concentration_Curls','Dumbbell_One-Arm_Triceps_Extension','Standing_Dumbbell_Triceps_Extension','Tricep_Dumbbell_Kickback','Plie_Dumbbell_Squat','Dumbbell_Side_Bend','press_plano_una_mano','curl_predicador_mancuerna','hip_thrust_mancuerna']);
// y los que usan dos kettlebells: se anota el peso de una
const DOSK = new Set(['Alternating_Renegade_Row','Kettlebell_Thruster']);

const PLANT = [
 {k:'etp', n:'Empuje, tirón y pierna', d:'3 días', r:[
  ['Empuje','Barbell_Bench_Press_-_Medium_Grip:3:6:10:2:150 Incline_Dumbbell_Press:3:8:12:2:120 Machine_Shoulder_Military_Press:3:8:12:2:120 Side_Lateral_Raise:3:12:15:1:75 Triceps_Pushdown_-_Rope_Attachment:3:10:15:1:75'],
  ['Tirón','Wide-Grip_Lat_Pulldown:3:8:12:2:120 Seated_Cable_Rows:3:8:12:2:120 One-Arm_Dumbbell_Row:3:8:12:2:90 Reverse_Machine_Flyes:3:12:15:1:75 Dumbbell_Bicep_Curl:3:8:12:1:75'],
  ['Pierna','Barbell_Squat:3:6:10:2:180 Romanian_Deadlift:3:8:12:2:150 Leg_Press:3:10:15:2:120 Lying_Leg_Curls:3:10:15:1:90 Standing_Calf_Raises:4:10:15:1:60']]},
 {k:'typ', n:'Torso y pierna', d:'4 días', r:[
  ['Torso A','Barbell_Bench_Press_-_Medium_Grip:3:6:10:2:150 Bent_Over_Barbell_Row:3:6:10:2:150 Dumbbell_Shoulder_Press:3:8:12:2:120 Wide-Grip_Lat_Pulldown:3:8:12:2:120 EZ-Bar_Curl:2:8:12:1:75 Triceps_Pushdown:2:10:15:1:75'],
  ['Pierna A','Barbell_Squat:3:6:10:2:180 Romanian_Deadlift:3:8:12:2:150 Leg_Extensions:3:10:15:1:90 Standing_Calf_Raises:3:10:15:1:60 Cable_Crunch:3:10:15:1:60'],
  ['Torso B','Incline_Dumbbell_Press:3:8:12:2:120 Seated_Cable_Rows:3:8:12:2:120 Butterfly:3:10:15:1:90 Side_Lateral_Raise:3:12:15:1:75 Hammer_Curls:2:8:12:1:75 EZ-Bar_Skullcrusher:2:8:12:1:75'],
  ['Pierna B','Leg_Press:3:8:12:2:150 Barbell_Hip_Thrust:3:8:12:2:120 Seated_Leg_Curl:3:10:15:1:90 Split_Squat_with_Dumbbells:2:8:12:2:120 Seated_Calf_Raise:3:12:15:1:60']]},
 {k:'cue', n:'Cuerpo completo', d:'2 días, para empezar', r:[
  ['Cuerpo completo A','Leg_Press:3:8:12:2:120 Machine_Bench_Press:3:8:12:2:120 Seated_Cable_Rows:3:8:12:2:120 Lying_Leg_Curls:2:10:15:2:90 Side_Lateral_Raise:2:12:15:2:75 Plank:3:20:45:0:60'],
  ['Cuerpo completo B','Goblet_Squat:3:8:12:2:120 Wide-Grip_Lat_Pulldown:3:8:12:2:120 Dumbbell_Shoulder_Press:3:8:12:2:120 Stiff-Legged_Dumbbell_Deadlift:3:8:12:2:120 Dumbbell_Bicep_Curl:2:10:15:2:75 Triceps_Pushdown:2:10:15:2:75']]}];

const itP = l => l.split(' ').map(q => { const [e, n, a, b, i, p] = q.split(':'); return {e, n: +n, a: +a, b: +b, i: +i, d: +p}; });
/* las rutinas de tu lista que vienen de un ejemplo. Las copiadas antes de la 1.0 no lo tienen anotado: valen si siguen iguales */
const deP = p => ruts().filter(r => r.de ? r.de === p.k : p.r.some(([n, l]) => r.n === n && r.it.map(q => q.e).join() === itP(l).map(q => q.e).join()));

/* ---------- datos: copia local + base de datos ---------- */
let CAT = [], IDX = {}, db = null, estado = 'local', ocup = false, tf = 0, ui = {v:'hoy'};
const COL = ['rut','ses','ejs','cfg','pes'];
let S = {rut:{},ses:{},ejs:{},cfg:{},pes:{}}, out = {}, prov = []; // prov: lo que se configuró sin saber todavía qué hay en la nube
if (!window.UT) try { const l = JSON.parse(localStorage.getItem(LS)); if (l) { S = {...S, ...l.S}; out = l.out || {}; prov = l.prov || []; } } catch {}
let locOk = true, vS = 0; // vS cambia con cada dato nuevo: lo calculado del historial se guarda hasta entonces
const guarda1 = f => { let v = -1, d = 0, r; return () => { const h = dkey(Date.now()); return v === vS && d === h ? r : (v = vS, d = h, r = f()); }; };
const guardaLocal = () => { if (window.UT) return; try { out = {}; prov = []; localStorage.setItem(LS, JSON.stringify({S, out, prov})); locOk = true; estado = 'local'; } catch { if (locOk) setTimeout(() => aviso('No queda espacio y no se está guardando. Libera memoria y no cierres la app.')); locOk = false; estado = 'error'; } };
let sucio = 0; // hubo cambios con una hoja abierta: al cerrarla hay que redibujar
const antesDe = () => { if (deshaz) { deshaz = null; $('#toast').classList.remove('on'); } if ($('#sheet.on')) sucio = 1; }; // un "Deshacer" viejo no puede pisar lo que se guarda ahora
function save(c, id, d) {
  antesDe(); vS++;
  if (d) S[c][id] = d; else delete S[c][id];
  out[c + '/' + id] = d ? clone(d) : null; guardaLocal(); clearTimeout(tf); tf = setTimeout(flush, window.UT ? 0 : 500); pintaEstado();
}
function guardaN(L) { // varios cambios de una vez: [colección, id, dato o null]
  antesDe(); vS++;
  for (const [c, id, d] of L) { if (d) S[c][id] = d; else delete S[c][id]; out[c + '/' + id] = d ? clone(d) : null; }
  guardaLocal(); clearTimeout(tf); tf = setTimeout(flush, 0); pintaEstado();
}
async function flush() {
  if (!db || ocup) return; ocup = true; let mal = false;
  if (db.lote) { const c = {...out}; try { await db.lote(c); for (const k in c) if (out[k] === c[k]) delete out[k]; } catch { mal = true; if (estado !== 'error') aviso('No queda espacio y no se está guardando. Libera memoria y no cierres la app.'); estado = 'error'; } }
  else for (const k of Object.keys(out)) {
    const d = out[k]; if (prov.includes(k) && !confir) continue; // hasta saber qué hay en la nube no se pisa nada
    try { d ? await db.doc(k).set(d) : await db.doc(k).delete(); if (out[k] === d) delete out[k]; hubo = true; }
    catch (e) { mal = true; if (e?.code === 'invalid_argument' && confir && !hubo) { soloAca(); mal = false; break; } if (['quota_exceeded','invalid_argument'].includes(e?.code)) estado = 'error'; break; }
  }
  ocup = false; if (!mal) estado = 'ok'; guardaLocal(); pintaEstado();
  if (db && Object.keys(out).some(k => confir || !prov.includes(k))) { clearTimeout(tf); tf = setTimeout(flush, mal ? 12000 : 300); }
}
addEventListener('online', flush);
document.addEventListener('visibilitychange', () => { if (!document.hidden) flush(); });
function txtEstado() {
  const n = Object.keys(out).length;
  if (estado === 'error' && (window.UT || !locOk)) return 'No se está guardando. Libera espacio y no cierres la app.';
  if (estado === 'error') return 'No se pudo guardar en la nube. Tus datos siguen en este celular.';
  if (invit) return 'Tus datos se guardan en este dispositivo.';
  if (!db) return 'Todo guardado en este iPhone.';
  if (window.UT) return n ? 'Guardando…' : 'Todo guardado en este celular.';
  return n ? `${pl(n, 'cambio espera', 'cambios esperan')} conexión para subir.` : 'Todo guardado en la nube.';
}
const pintaEstado = () => { const e = $('#est'); if (e) e.textContent = txtEstado(); };
/* confir: la nube ya contestó todo. hubo: hay algo suyo en la nube, o ya se pudo guardar. invit: puede ver la página pero no guardar en la nube */
let confir = false, hubo = false, invit = false;
const soloAca = () => { invit = true; db = null; estado = 'local'; pintaEstado(); }; // sigue todo en el dispositivo, sin mostrar error
async function conecta() {
  const sinResp = window.UT ? 0 : setTimeout(() => primeraVez(1), navigator.onLine === false ? 2500 : 10000), lleg = new Set();
  try { db = await window.claude?.use?.('db') || null; } catch { db = null; }
  if (!db) { clearTimeout(sinResp); pintaEstado(); primeraVez(); return olvido(); }
  const oye = (c, va = 0) => db?.collection(c).onSnapshot(sn => {
    if (invit) return; const ok = !sn.metadata.fromCache, nube = {}; sn.docs.forEach(d => { const v = d.data(), a = S[c][d.id]; nube[d.id] = mismo(a, v) ? a : clone(v); });
    if (ok && sn.docs.length) hubo = true;
    if (ok && prov.length) prov = prov.filter(k => { const [cc, id] = k.split('/'); if (cc === c && nube[id]) delete out[k]; return cc !== c || !nube[id]; }); // si ya tenía su gimnasio en la nube, manda ese
    const base = ok ? nube : {...nube, ...S[c]};
    for (const k in out) { const [cc, id] = k.split('/'); if (cc === c) { if (out[k]) base[id] = clone(out[k]); else delete base[id]; } }
    const listo = () => { if (!ok) return; if (c === 'ses') unoSolo(); if (lleg.has(c)) return; lleg.add(c); if (lleg.size < COL.length) return; clearTimeout(sinResp); confir = true; prov = []; guardaLocal(); yaEstaba(); primeraVez(); retoma(); olvido(); flush(); };
    if (mismo(base, S[c])) { pintaEstado(); return listo(); }
    S[c] = base; vS++; guardaLocal();
    if (!$('#sheet.on') && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) render(true);
    listo();
  }, e => { // sin permiso o sin nube en esta vista: se sigue en el dispositivo. Si fue algo pasajero, se intenta de nuevo
    if (['revoked', 'not_granted', 'capability_disabled', 'capability_removed', 'invalid_argument', 'transform_error', 'permission_denied', 'permission-denied'].includes(e?.code)) { if (invit) return; clearTimeout(sinResp); soloAca(); primeraVez(1); return; }
    if (va < 6) setTimeout(() => db && oye(c, va + 1), 4000 * 2 ** va);
  });
  COL.forEach(c => oye(c)); flush();
}
/* ---------- ajustes y unidades: todo se guarda en kilos y se convierte al mostrar ---------- */
const VER = '1.2', VERN = VER, AJD = {dis: 'tabla', cie: 3, u: 'kg', rmE: '', pri: 0, desc: 1, dd: 0, luz: 1, rir: 1, sug: 1, cal: 1, let: 'med', son: 1, vib: 1, not: 1, vol: 2, tema: 'sis', col: 'rojo'};
const aj = k => S.cfg.aj?.[k] ?? AJD[k], setAj = (k, v) => save('cfg', 'aj', {...S.cfg.aj, [k]: v});
/* cada gimnasio recuerda en qué vienen sus pesos; el peso corporal tiene su propia unidad. aj('u') es el ajuste único de antes de la 1.0: vale mientras no se elija otro */
const LB = 2.2046226218, lb = () => (gimR().u || aj('u')) === 'lb', U = () => lb() ? 'lb' : 'kg', fac = () => lb() ? LB : 1;
const limpio = w => Math.abs(w * 100 - Math.round(w * 100)) < .003, r1 = n => Math.round(n * 10) / 10;
const lee = w => limpio(w) ? Math.round(w * 100) / 100 : r1(w), pv = k => lee(k * fac()), pn = k => fmt(pv(k)); // para leer
const lbP = () => (S.cfg.aj?.up || aj('u')) === 'lb', UP = () => lbP() ? 'lb' : 'kg', facP = () => lbP() ? LB : 1, pvP = k => lee(k * facP()), pnP = k => fmt(pvP(k)), deUP = w => lbP() ? Math.round(w / LB * 1e6) / 1e6 : w;
const vis = k => { const w = k * fac(); return limpio(w) ? Math.round(w * 100) / 100 : Math.round(w * 2) / 2; }; // para cargar en la barra
const deU = w => lb() ? Math.round(w / LB * 1e6) / 1e6 : w;
const igual = (a, b) => Math.abs(a - b) < .12; // en kilos: menos que cualquier disco, solo diferencias de redondeo entre kilos y libras
const aKg = (id, w) => { let m = null; for (const k in S.ses) S.ses[k].it.forEach(i => i.e === id && i.s.forEach(q => { if (q.w && (vis(q.w) === w || pv(q.w) === w) && (m == null || q.w > m)) m = q.w; })); return m ?? deU(w); };
/* igualdad de datos sin importar el orden de las claves; lo indefinido cuenta como ausente */
function mismo(a, b) {
  if (a === b) return true; if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) return a.length === b.length && a.every((q, i) => mismo(q, b[i]));
  const K = o => Object.keys(o).filter(k => o[k] !== undefined), k = K(a); return k.length === K(b).length && k.every(q => mismo(a[q], b[q]));
}

const E = id => S.ejs[id] ? {...S.ejs[id], id, mio: 1} : IDX[id] || {id, n:'Ejercicio borrado', e:'corporal', p:'EH', m:'', s:[], t:[], x:''};
const todos = () => [...Object.keys(S.ejs).map(E), ...CAT];
const gims = () => S.cfg.gym?.L?.length ? S.cfg.gym.L : [{id: 'g1', n: 'Mi gimnasio', disc: S.cfg.gen?.discos || DISCOS, s: {}, ej: S.cfg.ej || {}}];
const gimR = () => gims().find(g => g.id === S.cfg.gym?.a) || gims()[0];
const gim = () => { const g = gimR(); return lb() ? {...g, disc: DISL, s: {}, ej: {}, ...g.lb} : g; }; // discos y saltos propios de cada unidad
const setGim = f => { const L = clone(gims()), g = L.find(q => q.id === gimR().id), q = clone(gim()); f(q); g.n = q.n; const {disc, s, ej} = q; if (lb()) g.lb = {disc, s, ej}; else Object.assign(g, {disc, s, ej}); save('cfg', 'gym', {a: g.id, L}); };
const ponU = u => { const L = clone(gims()), g = L.find(q => q.id === gimR().id); g.u = u; save('cfg', 'gym', {a: g.id, L}); otraU(); }, otraU = () => { ui.ed = ui.bor = ui.rm = null; }; // lo que estaba a medio escribir queda en la otra unidad
const cfgE = id => gim().ej?.[id] || {};
const setCfgE = (id, o) => setGim(g => { (g.ej ||= {})[id] = {...g.ej[id], ...o}; });
const INCU = () => lb() ? INCL : INC, DISU = () => lb() ? DISL : DISCOS, BAR = () => lb() ? [45, 25] : [20, 10];
const inc = ex => cfgE(ex.id).inc || (ex.e !== 'barra' && gim().s?.[ex.e]) || INCU()[ex.e] || 2.5; // en "barra" el gimnasio guarda lo que pesa la barra, no el salto
const pila = ex => (ex.e === 'placas' || ex.e === 'polea') && cfgE(ex.id).pl?.length ? cfgE(ex.id).pl : null;
const barraDe = ex => cfgE(ex.id).b ?? (ex.e === 'barra' && !UNLADO.has(ex.id) ? (/barra Z/.test(ex.n) ? gim().s?.barraZ ?? BAR()[1] : gim().s?.barra ?? BAR()[0]) : 0);
const lados = ex => cfgE(ex.id).l ?? gimR().ej?.[ex.id]?.l ?? (UNLADO.has(ex.id) ? 1 : 2);
const misDiscos = () => gim().disc?.length ? gim().disc : DISU();
const cercano = k => DISU().reduce((a, q) => Math.abs(q - k) < Math.abs(a - k) ? q : a), dcol = k => { const M = lb() ? DCL : DC; return M[k] || M[cercano(k)]; }, dalt = k => (lb() ? DHL : DH)[k] || Math.min(92, Math.max(30, 34 + k / fac() * 3.2));
const conDiscos = ex => ['barra','smith','discos'].includes(ex.e);
/* qué se puede poner por lado con los discos que hay: SUM.c[k] = menor cantidad de discos para k unidades; SUM.u = último disco que se pone */
const mcd = (a, b) => b ? mcd(b, a % b) : a; let SUM = {k: ''};
function sumas() {
  const D = [...misDiscos()].map(q => Math.round(q * 100)).filter(q => q > 0).sort((a, b) => b - a), k = D.join(); if (SUM.k === k) return SUM;
  const g = D.reduce(mcd), N = Math.ceil(Math.max(50000, D[0] * 14) / g), c = new Uint16Array(N + 1).fill(65535), u = new Uint16Array(N + 1), P = D.map(q => q / g); c[0] = 0;
  for (let i = 1; i <= N; i++) for (let j = 0; j < P.length; j++) if (i >= P[j] && c[i - P[j]] + 1 < c[i]) { c[i] = c[i - P[j]] + 1; u[i] = P[j]; }
  return SUM = {k, g: g / 100, c, u, N};
}
/* peso que se puede cargar: d = 1 el primero desde w hacia arriba, -1 hacia abajo, 0 el más cercano */
function calza(ex, w, d = 0) {
  const red = v => Math.round(v * 100) / 100, L = pila(ex), b = conDiscos(ex) ? barraDe(ex) : 0, si = cfgE(ex.id).inc;
  let ab, ar;
  if (L) { ab = L.filter(q => q <= w + 1e-6).pop() ?? L[0]; ar = L.find(q => q >= w - 1e-6) ?? L[L.length - 1]; }
  else if (conDiscos(ex) && !si) {
    if (w <= b) return b; const {g, c, N} = sumas(), l = lados(ex), v = (w - b) / l / g; let i = Math.min(N, Math.floor(v + 1e-6)), j = Math.min(N, Math.ceil(v - 1e-6)); while (i > 0 && c[i] === 65535) i--; while (j < N && c[j] === 65535) j++;
    ab = red(b + i * g * l); ar = c[j] === 65535 ? ab : red(b + j * g * l);
  } else { const k = inc(ex), v = Math.max(0, w - b) / k; ab = red(b + Math.floor(v + 1e-6) * k); ar = red(b + Math.ceil(v - 1e-6) * k); }
  return d > 0 ? ar : d < 0 ? ab : ar - w < w - ab - 1e-9 ? ar : ab;
}
/* un toque de + o −: el salto normal o, si tus discos no alcanzan para ese salto, el siguiente peso que se puede armar */
function mueve(ex, w, d) {
  const L = pila(ex), r = v => Math.max(0, Math.round(v * 100) / 100); if (L) return d > 0 ? L.find(q => q > w + 1e-6) ?? w : [...L].reverse().find(q => q < w - 1e-6) ?? w;
  const t = r(w + d * inc(ex)); if (!conDiscos(ex) || cfgE(ex.id).inc || t < barraDe(ex)) return t;
  if (Math.abs(calza(ex, w) - w) > 1e-6) return calza(ex, w, d); const n = calza(ex, t, d); return n === w ? t : n;
}
const PYT = new Set(['paseo_granjero']), usaPeso = ex => ex.e !== 'cardio' && !ex.u, pideP = ex => usaPeso(ex) || PYT.has(ex.id); // PYT: se anota peso y tiempo; no entra en 1RM
const visE = (x, w) => x.e === 'banda' ? w : vis(w); // las bandas llevan un nivel, no kilos
const ruts = () => Object.entries(S.rut).map(([id, r]) => ({...r, id})).sort((a, b) => (a.o || 0) - (b.o || 0));
const sess = guarda1(() => Object.entries(S.ses).map(([id, s]) => ({...s, id})).sort((a, b) => b.t - a.t)); // del más nuevo al más viejo; no se modifica
const pesos = guarda1(() => Object.entries(S.pes).map(([id, p]) => ({...p, id})).sort((a, b) => a.t - b.t));
const activa = () => sess().find(s => !s.f);
/* nunca hay dos entrenos abiertos: si llega otro por la nube o un respaldo, queda el más nuevo y los demás se cierran con lo que tenían */
function unoSolo() {
  const L = sess().filter(s => !s.f).slice(1); if (!L.length) return;
  L.forEach(({id, ...s}) => save('ses', id, sEnt(s) ? {...clone(s), it: clone(s.it).filter(i => i.s.length), f: Math.max(s.t, ...s.it.flatMap(i => i.s.map(q => q.t || 0))) + 6e4} : null)); aviso('Había otro entreno abierto. Quedó el más nuevo.');
}
/* el ejercicio donde ibas, para volver ahí aunque se cierre la app. m: 1 si estaba minimizado */
const POS = () => { try { return JSON.parse(localStorage.getItem('urpos')) || {}; } catch { return {}; } };
let posA = ''; const guardaPos = m => { const j = JSON.stringify({s: ui.sid, i: ui.i, m}); if (j !== posA) try { localStorage.setItem('urpos', posA = j); } catch {} };
const donde = (id, s) => { const p = POS(); return !s.f && p.s === id && s.it[p.i] ? p.i : Math.max(0, s.f ? 0 : s.it.findIndex(q => q.s.length < q.n)); };
/* ---------- rotación ----------
   cfg/rot = {on, L, k, d, t}. L es el ciclo: cada día tiene su clave k y su rutina r (0: descanso). Desde el instante t toca el día k, que vale desde la fecha d.
   La posición no se guarda en cada entreno: sale de los entrenos terminados después de t que llevan ro, la clave del día que cumplieron. Así, borrar o retomar un entreno la corrige sola. Una rutina espera hasta que se hace; un descanso pasa solo al otro día. */
const MAXR = 28, DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], LUNA = '<path d="M20 14.500A8.200 8.200 0 0 1 9.500 4a8.200 8.200 0 1 0 10.500 10.500z"/>', luna = `<svg class="lu" viewBox="0 0 24 24" aria-hidden="true">${LUNA}</svg>`;
const rotA = () => (Array.isArray(S.cfg.rot?.L) ? S.cfg.rot.L : []).filter(q => q && typeof q.k === 'string'), rotL = () => rotA().filter(q => !q.r || S.rut[q.r]); // sin los días de rutinas borradas
const dia0 = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d; };
const desdeR = (k, m) => { const T = rotA(), L = rotL(), j = T.findIndex(q => q.k === k); for (let n = m; j >= 0 && n <= T.length; n++) { const i = L.findIndex(q => q.k === T[(j + n) % T.length].k); if (i >= 0) return i; } return 0; }; // dónde quedó el día k; m = 1: el que le sigue
function rotP() { // el día del ciclo que toca. man: es para mañana, porque el de hoy ya se cumplió
  const c = S.cfg.rot, L = c?.on ? rotL() : []; if (!L.some(q => q.r)) return null;
  const K = new Set(rotA().map(q => q.k)), h = dkey(Date.now()); let u = null, i, d; for (const s of sess()) if (s.f > (c.t || 0) && K.has(s.ro) && !(u?.f >= s.f)) u = s;
  if (u) { i = desdeR(u.ro, 1); d = mas(dia0(u.t), 1); } else { i = desdeR(c.k, 0); d = dia0(c.d || Date.now()); }
  while (!L[i].r && dkey(d) < h) { i = (i + 1) % L.length; d = mas(d, 1); }
  return {L, i, q: L[i], man: dkey(d) > h};
}
const nomQ = q => q.r ? S.rut[q.r].n : 'Descanso', nomQ2 = q => q.r ? S.rut[q.r].n : 'descanso', figQ = q => q.r ? chicaF(musR(S.rut[q.r].it).w) : luna;
const manR = p => p.man || (p.q.r && finHoy()) ? 0 : 1, enR2 = (p, n) => p.L[(p.i + manR(p) + n - 1) % p.L.length]; // qué toca en n días más, si se entrena todos los días
const cuandoR = n => { const t = n < 2 ? ['hoy', 'mañana'][n] : DIAS[mas(new Date(), n).getDay()]; return t[0].toUpperCase() + t.slice(1); };
const diaR = p => `${p.man ? 'Mañana, día' : 'Día'} ${p.i + 1} de ${p.L.length}`;
const tiraR = p => `<div class="cin" style="--c:${p.L.length > 8 ? 7 : p.L.length}" aria-hidden="true">${p.L.map((q, i) => `<span class="${i === p.i ? 'ho' : i < p.i ? 'ya' : ''}">${figQ(q)}</span>`).join('')}</div>`;
const panelR = p => `<div class="pn"><button class="row" style="width:100%;min-height:32px" data-a="tab" data-v="rot"><h2 class="t3 g">Tu rotación</h2><span class="m s">${diaR(p)}</span><svg class="ico m" viewBox="0 0 24 24" style="margin-inline-end:-6px">${P.der}</svg></button>${tiraR(p)}<div class="sig">${[1, 2, 3].map(n => { const q = enR2(p, n); return `<div><span class="d">${cuandoR(n)}</span><b>${esc(nomQ(q))}</b>${figQ(q)}</div>`; }).join('')}</div></div>`;
const NOCHE = `<svg class="es" viewBox="0 0 328 330" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${[[40, 50], [96, 28], [150, 78], [62, 120], [196, 34], [128, 140], [210, 110], [24, 96]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.3 : 2}" opacity="${i % 2 ? .5 : .85}"/>`).join('')}</svg><svg class="ln" viewBox="0 0 24 24" aria-hidden="true">${LUNA}</svg>`;
const heroD = p => { const u = sess().find(s => s.f && !solo(s)), q = p.L[(p.i + 1) % p.L.length]; return `<div class="hero noc">${NOCHE}<div><div class="pill"><span>${diaR(p)}</span></div><h1>${p.man ? 'Mañana descansas' : 'Hoy descansas'}</h1><p>${!p.man && u && hace(u.t) === 'ayer' ? `Ayer hiciste ${esc(u.n)}. ` : ''}${p.man ? 'Después' : 'Mañana'} ${q.r ? `toca ${esc(nomQ(q))}` : 'también descansas'}.</p><button class="b" style="background:#ffffff26;color:#fff" data-a="entreno">Entrenar igual</button></div></div>`; };
/* cambia el ciclo sin perder el lugar. k: el día que pasa a tocar hoy */
const ponRot = (L, k) => { const p = rotP(); save('cfg', 'rot', {on: 1, L, k: k || p.q.k, d: +(p?.man && !k ? mas(dia0(Date.now()), 1) : dia0(Date.now())), t: Date.now()}); };
const ordenR = R => { const p = rotP(); if (!p) { const i = R.length ? sigueR(R) : 0; return [...R.slice(i), ...R.slice(0, i)].map((r, k) => [r, k ? '' : 'Toca hoy']); } // las del ciclo desde la que toca, y después las demás
  const V = new Set(), O = []; for (let n = 0; n < p.L.length; n++) { const q = p.L[(p.i + n) % p.L.length]; if (!q.r || V.has(q.r)) continue; V.add(q.r); const d = n + 1 - manR(p); O.push([R.find(r => r.id === q.r), O.length ? '' : `Toca ${d < 2 ? cuandoR(d).toLowerCase() : `el ${cuandoR(d).toLowerCase()}`}`]); } return [...O, ...R.filter(r => !V.has(r.id)).map(r => [r, ''])]; };
const sigueR = R => { const u = sess().find(s => s.f && S.rut[s.r]); return u ? (R.findIndex(r => r.id === u.r) + 1) % R.length : 0; }; // la rutina que toca hoy
const tSer = (s, q) => s.f && q.t > s.f ? s.f : q.t || s.t; // una serie nunca es posterior a su entreno terminado
const tNueva = s => s.f ? Math.min(s.f, Math.max(s.t, ...s.it.flatMap(i => i.s.map(q => tSer(s, q)))) + 1000) : Date.now();
/* ---------- entreno olvidado ----------
   El reloj se detiene a los 45 minutos de la última serie y sigue solo al anotar otra, sin contar ese rato. A las horas elegidas en Ajustes el entreno se cierra con la hora de su última serie.
   En la sesión: p, lo que no cuenta (ms); ph, la última pausa sumada [hora de la serie, ms]; re, cuándo se retomó; au, cuándo se cerró solo y los ejercicios sin series que tenía [lugar, ejercicio] */
const PAU = 27e5, ultS = s => Math.max(0, ...s.it.flatMap(i => i.s.map(q => q.t || 0))), ultT = s => Math.max(s.t, s.re || 0, ultS(s)), enPau = s => Date.now() - ultT(s) > PAU, tem = s => Math.max(0, Math.min(Date.now(), ultT(s) + PAU) - s.t - (s.p || 0));
const masP = (s, t, ms) => { if (ms > 0) { s.p = (s.p || 0) + ms; s.ph = [t, ms]; } }, sinP2 = (s, t) => { if (t && s.ph?.[0] === t) { s.p = Math.max(0, s.p - s.ph[1]); if (!s.p) delete s.p; delete s.ph; } };
const sumaP = (s, x, q) => { if (!s.f) masP(s, q.t, q.t - ultT(s) - Math.max(PAU, x.u === 'min' ? q.r * 6e4 + 6e5 : 0)); }; // un cardio largo se anota al final y cuenta entero
const ponF = s => { const u = ultS(s), n = Date.now(), ol = n - Math.max(u, s.re || 0) > PAU; if (ol && s.re > u) sinP2(s, s.re); s.f = ol ? u + 6e4 : n; delete s.re; delete s.ph; };
function olvido() {
  const a = activa(), h = +aj('cie') * 36e5; if (!a || !h || document.hidden || $('#sheet.on') || Date.now() - ultT(a) < h) return; cierraE();
  const id = a.id, s = clone(S.ses[id]), ve = ['ses', 'pick', 'hoy'].includes(ui.v); ui.d = null; sonar();
  if (!sEnt(s)) { save('ses', id, null); ve ? ir('hoy') : render(true); return aviso('Se descartó un entreno que quedó abierto sin series'); }
  s.au = {t: Date.now(), L: s.it.map((q, k) => [k, q]).filter(q => !q[1].s.length)}; ponF(s); s.it = s.it.filter(q => q.s.length); save('ses', id, s); if (ve) ir('hoy'); else render(true); resumen(id);
}
setInterval(olvido, 6e4); document.addEventListener('visibilitychange', () => { if (!document.hidden && (confir || !db)) olvido(); });
const sEnt = s => s.it.reduce((a, i) => a + i.s.length, 0);
const sFz = s => s.it.reduce((a, i) => { const x = E(i.e); return a + (x.e === 'cardio' || x.p === 'ES' ? 0 : i.s.length); }, 0), nEst = s => s.it.reduce((a, i) => a + (E(i.e).p === 'ES' ? i.s.length : 0), 0); // series de fuerza y estiramientos
const nManc = x => DOSK.has(x.id) ? 2 : x.e !== 'mancuerna' || UNAM.has(x.id) || (x.mio && /\buna? (sola )?(mancuerna|mano|brazo)\b|unilateral/.test(norm(x.n))) ? 1 : 2;
const rm1 = (w, r) => r <= 1 ? w * r : r > 10 ? w * (1 + r / 30) : (w * (1 + r / 30) + w * 36 / (37 - r)) / 2;
const e1 = (x, q) => !usaPeso(x) || x.asist ? q.r : q.w ? rm1(q.w, q.r) : x.e === 'corporal' ? q.r / 100 : 0;
const SINKM = new Set(['Rope_Jumping', 'Stairmaster', 'saltos_estrella', 'futbol', 'hiit', 'baile']), BICI = new Set(['Bicycling_Stationary', 'Recumbent_Bike', 'assault_bike', 'bici_calle']);
const conZ = x => x.e === 'cardio' && x.u === 'min', opZ = (z, a, d = '') => `<div style="margin-top:12px"><b class="s">Intensidad</b><div class="ops r3" style="margin-top:6px">${ESF.map((t, k) => `<button data-a="${a}" ${d} data-k="${k}" aria-pressed="${k === z}">${t}</button>`).join('')}</div></div>`;
const conKm = x => x.u === 'min' && !SINKM.has(x.id), ESF = ['Suave', 'Media', 'Fuerte'];
const ritmo = (x, r, km) => { if (!km || !r) return ''; if (BICI.has(x.id)) return `${fmt(r1(km / r * 60))} km/h`; const c = x.id === 'natacion' || x.id === 'Rowing_Stationary' || x.id === 'skierg', m = c ? r / km / (x.id === 'natacion' ? 10 : 2) : r / km, t = Math.round(m * 60); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')} min${c ? x.id === 'natacion' ? ' cada 100 m' : ' cada 500 m' : '/km'}`; };
const minC = s => s.it.reduce((a, i) => a + (E(i.e).u === 'min' ? i.s.reduce((b, q) => b + q.r, 0) : 0), 0), kmC = s => s.it.reduce((a, i) => a + i.s.reduce((b, q) => b + (q.km || 0), 0), 0);
const solo = s => s.it.length === 1 && s.it[0].s.length === 1 && E(s.it[0].e).u === 'min' ? s.it[0] : null;
const dura = s => solo(s) ? Math.max(1, solo(s).s[0].r) : Math.max(1, Math.min(300, (s.f - s.t - (s.p || 0)) / 6e4)); // minutos, sin las pausas largas; más de 5 horas es un entreno que quedó abierto
const datoS = s => { const c = solo(s); if (c) return serieT(E(c.e), c.s[0]); const m = minC(s), z = sFz(s), t = nEst(s); return [(z || !t && !m) && pl(z, 'serie', 'series'), t && pl(t, 'estiramiento', 'estiramientos'), m && `${fmt(m)} min de cardio`].filter(Boolean).join(', '); };
const conR = () => !!aj('rir'), guarda3 = () => conR() ? 'para en RIR\u00a03' : 'guárdate unas 3 repeticiones'; // quien apaga el RIR no lo ve en ninguna parte; lo ya anotado no se borra
const usoR = guarda1(() => sess().some(s => s.it.some(i => i.s.some(q => q.i != null))));
const serieT = (x, q) => x.u ? [q.w && PYT.has(x.id) && `${pn(q.w)} ${U()}`, `${fmt(q.r)} ${x.u}`, q.km && `${fmt(q.km)} km`, q.km && ritmo(x, q.r, q.km)].filter(Boolean).join(', ') : x.e === 'banda' ? `${q.w ? `nivel ${fmt(q.w)} × ` : ''}${fmt(q.r)}${q.w ? '' : ' reps'}${q.i != null && conR() ? `, RIR\u00a0${q.i > 3 ? '4+' : q.i}` : ''}` : `${q.w || x.e !== 'corporal' ? pn(q.w) + ` ${U()} × ` : ''}${fmt(q.r)}${q.w || x.e !== 'corporal' ? '' : ' reps'}${q.i != null && conR() ? `, RIR\u00a0${q.i > 3 ? '4+' : q.i}` : ''}`;
function anterior(id, antes, noSid) { for (const s of sess()) if (s.f && !s.d && s.t < antes && s.id !== noSid) { const i = s.it.find(i => i.e === id && i.s.length); if (i) return {t: s.t, s: i.s}; } }
function descSug(x, ant) { if (!ant || x.u) return null; if (x.asist) { const w = Math.min(...ant.s.map(q => vis(q.w))); return {w, t: `Semana de descarga: usa la misma ayuda (${fmt(w)} ${U()}) y termina con holgura.`}; } const top = Math.max(...ant.s.map(q => vis(q.w))); if (!top) return null; let w = calza(x, top * .9); if (w >= top) w = calza(x, top * .9, -1); return {w, t: `Semana de descarga: usa ${fmt(w)} ${U()} y termina con holgura.`}; }
/* con mínimo y máximo: al llegar al máximo en todas las series sube el peso y se vuelve al mínimo.
   con un solo número (a === b): sube cuando la última serie sale con 2 de más en dos entrenos seguidos con el mismo peso */
const metaT = it => it.b > it.a ? `${it.a}\u00a0a\u00a0${it.b}` : it.a;
const regla = q => { const x = E(q.e); if (x.u || !aj('sug')) return ''; const h = x.asist ? 'baja la ayuda' : x.e === 'banda' ? 'sube de nivel' : x.e === 'corporal' ? 'hazlo más difícil' : 'sube el peso'; return q.b > q.a ? `Cuando hagas ${q.b} en todas las series, ${h} y vuelve a ${q.a}.` : `Cuando hagas ${q.a + 2} en la última serie, dos entrenos seguidos, ${h}.`; };
function sugiere(x, it, ant) {
  if (!ant || x.u) return null;
  const ws = ant.s.map(q => visE(x, q.w)), top = x.asist ? Math.min(...ws) : Math.max(...ws);
  if (x.e === 'corporal' && !top) return null;
  const uno = !(it.b > it.a), P = w => x.e === 'banda' ? `el nivel ${fmt(w)}` : `${fmt(w)}\u00a0${U()}`;
  const paso2 = o => { const u = o && o.s.length >= it.n && o.s[o.s.length - 1]; return !!u && visE(x, u.w) === top && u.r >= it.a + 2; };
  const va = uno ? paso2(ant) : ant.s.length >= it.n && ant.s.every(q => visE(x, q.w) === top && q.r >= it.b);
  if (va && (!uno || paso2(anterior(it.e, ant.t)))) {
    const w = mueve(x, top, x.asist ? -1 : 1), y = uno ? `Hiciste ${it.a + 2} o más en la última serie, dos entrenos seguidos` : `Llegaste a ${it.b} en todas las series`;
    if (w === top) return {w, r: ant.s[0].r, t: x.asist ? top ? `${y}, con la menor ayuda de la máquina: suma repeticiones.` : 'Ya lo haces sin ayuda: prueba la versión sin máquina.' : `${y}, con el peso más alto de la máquina: suma repeticiones o hazlas más lentas.`};
    return {w, r: it.a, t: `${y}: ${x.asist ? 'baja la ayuda a' : 'prueba con'} ${P(w)}${uno ? '' : ` y vuelve a unas ${it.a}`}.`};
  }
  return {w: top, c: va ? '' : uno ? `Mantén ${P(top)}. ${x.asist ? 'Baja la ayuda' : 'Sube'} cuando hagas ${it.a + 2} en la última.` : `Mantén ${P(top)} y suma reps.`, t: !uno ? `Mantén ${P(top)} y suma repeticiones hasta hacer ${it.b} en todas las series.` : va ? `Mantén ${P(top)}: si repites ${it.a + 2} en la última serie, la próxima vez ${x.asist ? 'bajas la ayuda' : 'subes'}.` : `Mantén ${P(top)}. ${x.asist ? 'Baja la ayuda' : 'Sube'} cuando hagas ${it.a + 2} en la última serie, dos entrenos seguidos.`};
}

/* ---------- dibujos ---------- */
function reparte(x, w) { // la menor cantidad de discos que da el peso justo; si no se puede, lo más cerca por abajo
  const L = lados(x), b = barraDe(x), v = Math.max(0, (w - b) / L), {g, c, u, N} = sumas(), d = []; let i = Math.min(N, Math.floor(v / g + 1e-6)); while (i > 0 && c[i] === 65535) i--;
  const r = Math.max(0, v - i * g); while (i > 0) { d.push(Math.round(u[i] * g * 100) / 100); i -= u[i]; }
  return {d: d.sort((a, b) => b - a), r, L, falta: w < b - 1e-6};
}
function dibujo(x, w) {
  const T = (s, h = 130) => `<svg class="draw" viewBox="0 0 360 ${h}" aria-hidden="true">${s}</svg>`;
  if (conDiscos(x)) {
    const {d, L} = reparte(x, w), D = d.slice(0, 14), Y = 56, c = '#8a8e98', R = (x, y, w, h, r, f, o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${r}" fill="${f}"${o}/>`, met = (...q) => R(...q, c) + R(...q, 'url(#gAc)');
    const chi = k => dalt(k) < 60 ? .72 : 1, an = Math.min(17, 70 / D.reduce((a, k) => a + chi(k), 0) - 1.6); let s = '';
    for (const dir of [1, -1]) {
      s += met(dir > 0 ? 254 : 16, Y - 5.5, 90, 11, 3); let p = 180 + dir * 79;
      if (dir > 0 || L > 1) { for (const k of D) { const h = dalt(k), a = an * chi(k), q = [dir > 0 ? p : p - a, Y - h / 2, a, h, Math.min(4, a / 3)]; s += R(...q, dcol(k), ' stroke="#8886"') + R(...q, 'url(#gDi)'); p += dir * (a + 1.6); } if (D.length) s += R(dir > 0 ? p : p - 8, Y - 11, 8, 22, 3, '#3a3d45'); }
      s += met(180 + dir * 74 - 4, Y - 15, 8, 30, 2.5);
    }
    return T(met(108, Y - 3.2, 144, 6.4, 0) + s, 112);
  }
  if (x.e === 'placas' || x.e === 'polea') {
    const PL = pila(x), k = PL ? PL.filter(q => q <= w + 1e-6).length : Math.round(w / inc(x)), N = PL ? PL.length : Math.min(24, Math.max(14, k + 3)), on = Math.min(k, N), h = 112 / N; let s = '<path d="M118 4V126M242 4V126M118 4H242" stroke="#8d929b" stroke-width="4" fill="none"/>';
    for (let i = 0; i < N; i++) s += `<rect x="126" y="${10 + i * h}" width="108" height="${h - 1.6}" rx="1.500" fill="${i < on ? 'var(--yel)' : 'var(--line)'}"${i < on ? ' stroke="#0004"' : ''}/>`;
    if (on) { const y = 10 + (on - .5) * h; s += `<path d="M206 ${y}H262" stroke="var(--ink)" stroke-width="4"/><circle cx="266" cy="${y}" r="7" fill="var(--ink)"/>`; }
    return T(s);
  }
  if (x.e === 'kettlebell') { const r = 28 + Math.min(16, w / fac() / 3); return T(`<path d="M${180 - r * .6} ${84 - r * .5}C${180 - r} ${20} ${180 + r} ${20} ${180 + r * .6} ${84 - r * .5}" fill="none" stroke="var(--ink)" stroke-width="10"/><circle cx="180" cy="${84}" r="${r}" fill="var(--red)"/><text x="180" y="92" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">${fmt(w)}</text>`); }
  if (x.e === 'disco') return T(`<circle cx="180" cy="65" r="56" fill="#1261bd"/><circle cx="180" cy="65" r="44" fill="none" stroke="#fff6" stroke-width="2"/><circle cx="180" cy="65" r="9" fill="var(--bg)"/><text x="180" y="106" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">${fmt(w)}</text>`);
  if (x.e === 'mancuerna') { const h = 40 + Math.min(50, w / fac() * 1.2), y = 60 - h / 2; const c = q => `<rect x="${q}" y="${y}" width="58" height="${h}" rx="7" fill="var(--red)"/><rect x="${q > 180 ? q + 58 : q - 9}" y="${60 - h * .32}" width="9" height="${h * .64}" rx="3" fill="#6d727c"/><text x="${q + 29}" y="67" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">${fmt(w)}</text>`; return T(`<rect x="120" y="53" width="120" height="14" rx="5" fill="#9aa0aa"/>${c(72)}${c(230)}`, 120); }
  if (x.e === 'banda') return T('<rect x="70" y="42" width="220" height="42" rx="21" fill="none" stroke="var(--red)" stroke-width="10"/>');
  if (x.e === 'cardio') return T('<path d="M20 70H110L130 30 160 110 188 50 204 70H340" fill="none" stroke="var(--red)" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>');
  return T('<circle cx="180" cy="26" r="15" fill="var(--red)"/><path d="M180 44V84M146 58H214M180 84 158 122M180 84 202 122" stroke="var(--red)" stroke-width="11" stroke-linecap="round" fill="none"/>');
}
function textoCarga(x, w) {
  if (x.e === 'corporal') return x.u ? '' : w ? `Peso corporal + ${fmt(w)} ${U()} de lastre` : 'Solo peso corporal';
  if (x.e === 'mancuerna') return nManc(x) > 1 ? 'Peso de cada mancuerna' : 'Peso de la mancuerna'; if (DOSK.has(x.id)) return 'Peso de cada kettlebell'; if (x.asist) return `${lb() ? 'Libras' : 'Kilos'} de ayuda: menos es más difícil`;
  if (x.e === 'banda') return 'Anota el nivel de tu banda'; const PL = pila(x); if (PL) { const i = PL.findIndex(q => Math.abs(q - w) < 1e-6); return i < 0 ? 'Ese peso no está en la lista de esta máquina' : `Placa ${i + 1} de ${PL.length}`; } if (!conDiscos(x)) return '';
  const {d, r, L, falta} = reparte(x, w), b = barraDe(x);
  if (falta) return `La barra sola ya pesa ${fmt(b)} ${U()}`;
  const c = d.length ? `${d.map(fmt).join(' + ')} ${U()} ${L > 1 ? 'por lado' : 'en un extremo'}` : b ? 'Solo la barra' : 'Sin discos';
  return c + (b && d.length ? ` y barra de ${fmt(b)}` : '') + (r > .01 ? `. Sobran ${fmt(r * L)} ${U()} que no calzan con tus discos` : '');
}
const mini = x => { const n = (x.foto[0] - 1) * 6 + x.foto[1]; return `<img loading="lazy" decoding="async" alt="" src="fotos/t${Math.floor(n / 36) + 1}.webp" style="left:${-100 * (n % 6)}%;top:${-100 * (Math.floor(n / 6) % 6)}%">`; };
const foto = (x, c = 'th') => x.foto && c.startsWith('th') ? `<span class="fo mi ${c}">${mini(x)}</span>` : `<span class="fo ${c}">${x.foto ? `<img loading="lazy" alt="" src="fotos/a${x.foto[0]}.webp" style="top:${-100 * x.foto[1]}%">` : `<span class="sf">${mapaM(x, 1)}</span>`}</span>`;
/* animación 3D: un solo lienzo que se pone sobre la miniatura del ejercicio que estás viendo; si el teléfono no puede, queda la miniatura animada */
const viva = (x, c, gira) => x.foto ? `<span class="v3 ${c}" data-x="${esc(x.id)}" ${gira ? 'data-gira="1"' : ''}>${foto(x, 'an')}</span>` : foto(x, c);
let M3 = null, pide3 = null; const calma = matchMedia('(prefers-reduced-motion: reduce)');
const carga3 = () => pide3 ||= (async () => { await new Promise((ok, no) => { const e = document.createElement('script'); e.src = 'm3d.js'; e.onload = ok; e.onerror = no; document.head.append(e); }); M3 = await window.M3D.crea(await (await fetch('cuerpo3d.json')).json()); M3.roto = () => { M3 = null; pide3 = Promise.reject(); pide3.catch(() => {}); }; })();
function pon3() {
  const h = ($('#sheet.on') && $('#sheet .v3')) || $('#v .v3'); if (!h) return M3?.en(null);
  if (M3) { const x = E(h.dataset.x), nuevo = M3.id !== x.id; M3.en(h, x); if (nuevo && calma.matches) M3.quieto(); const b = $('#sheet [data-a=pausa3]'); if (b) b.textContent = M3.on ? 'Pausar' : 'Seguir'; document.querySelectorAll('.v3[data-ok]').forEach(q => q === h || q.removeAttribute('data-ok')); }
  else if (window.WebGL2RenderingContext && window.DecompressionStream) carga3().then(pon3, () => {});
}
function mapaM(x, uno) {
  const P1 = gm(x.m), S1 = x.s.map(gm), hit = m => m && (m === P1 || (P1 === 'hombro lateral' && /^hombro/.test(m))) ? 2 : m && (S1.includes(m) || (S1.includes('hombro lateral') && /^hombro/.test(m))) ? 1 : 0;
  const L = (v, vb) => `<svg viewBox="${vb}" aria-hidden="true">${CUE.filter(c => c.v === v).map(c => { const h = hit(c.m); return `<path d="${c.d}" fill="${h === 2 ? '#e3141c' : h ? '#f2949a' : c.m ? '#c9c9cf' : '#dedee3'}"/>`; }).join('')}</svg>`;
  const fr = L('f', '60 105 604 1250'), at = L('b', '784 105 604 1250'); if (!uno) return `<div class="cu mm">${fr}${at}</div>`;
  return CUE.some(c => c.v === 'f' && hit(c.m) === 2) ? fr : at;
}

/* ---------- configuración inicial: se guarda recién al terminar los saltos ---------- */
const OBS = {kg: {barra: [20, 15, 10], polea: [2.5, 5, 7.5, 10], placas: [5, 7.5, 10], mancuerna: [1, 2, 2.5, 5]}, lb: {barra: [45, 35, 15], polea: [5, 10, 12.5, 15], placas: [10, 12.5, 15], mancuerna: [2.5, 5, 10]}};
const OBT = {polea: ['Poleas', 'Cuánto aumenta al bajar el pasador un hueco.'], placas: ['Máquinas de placas', 'Lo mismo, en extensiones, curl de piernas y parecidas.'], mancuerna: ['Mancuernas', 'La diferencia entre un par y el siguiente.']};
const obU = u => ({u, disc: [...(u === 'lb' ? DISL : DISCOS)], s: {barra: OBS[u].barra[0], ...Object.fromEntries(Object.keys(OBT).map(k => [k, (u === 'lb' ? INCL : INC)[k]]))}});
function abreIni(de) { const g = gim(), b = obU(U()); ui.ob = {p: 0, de, up: UP(), r: S.cfg.aj?.rir ?? (sess().length || ruts().length ? 1 : 0), n: g.n === 'Mi gimnasio' ? '' : g.n, ...b, disc: [...misDiscos()], s: Object.fromEntries(Object.keys(b.s).map(k => [k, g.s?.[k] ?? b.s[k]]))}; ir('ini'); }
/* duda: la nube no contestó. Solo se muestra si aquí no hay nada, y si después aparecen sus datos se cierra sola */
function primeraVez(duda) { if (ui.v !== 'hoy' || S.cfg.ini || S.cfg.gym || S.cfg.gen || activa() || $('#sheet.on') || (duda && COL.some(c => Object.keys(S[c]).length))) return; abreIni(''); ui.ob.duda = !!duda && !invit; }
const yaEstaba = () => { if (ui.v === 'ini' && ui.ob?.duda && !ui.ob.de) { if (S.cfg.ini || S.cfg.gym || S.cfg.gen || ruts().length || sess().length) { ui.ob = null; ir('hoy'); aviso('Ya aparecieron tus datos'); } else ui.ob.duda = false; } };

/* ---------- vistas ---------- */
const cab = (t, sub = '', extra = '', at = '', der = '') => `<div class="top"><div class="w"><div class="row">${at ? ic('izq', 'tab', `data-v="${at}"`, 'Volver') : ''}<h1 class="g">${t}</h1>${der}</div>${sub ? `<p>${sub}</p>` : ''}${extra}</div></div>`;
const hero = (x, t, sub, btn, pil = [], av = '') => `<div class="hero">${foto(x, '')}<div>${pil.length ? `<div class="pill">${pil.map(p => `<span>${p}</span>`).join('')}</div>` : ''}<h1>${t}</h1><p>${sub}</p>${av}${btn}</div></div>`;
const RIRC = ['al fallo', 'casi', 'duro', 'medio', 'fácil'], RIRT = ['No podías hacer ni una repetición más.', 'Podías hacer 1 repetición más.', 'Podías hacer 2 repeticiones más.', 'Podías hacer 3 repeticiones más.', 'Podías hacer 4 o más repeticiones.'], RIRN = 'Cuántas repeticiones más podías hacer.';

/* ---------- recuperación muscular ----------
   Horas de partida estimadas por músculo; suben con más series y con menos RIR.
   La evidencia da rangos (24-72 h) y varía entre personas: no hay un valor exacto por músculo. */
const HB = {pecho:48,espalda:48,'espalda alta':48,trapecio:36,lumbar:60,'hombro anterior':36,'hombro lateral':36,'hombro posterior':36,'bíceps':36,'tríceps':36,antebrazo:24,'cuádriceps':60,isquios:60,'glúteo':60,aductores:48,pantorrilla:36,abdomen:24,oblicuos:24};
/* El cardio cansa según minutos e intensidad: 10 minutos a intensidad media equivalen a una serie liviana del primer
   músculo que usa y a media serie de los demás. Sin intensidad anotada cuenta como media. También es una estimación. */
const EZ = [.5, 1, 1.5], musC = x => [...new Set([x.m, ...x.s].map(gm))].filter(m => HB[m]);
let CUE = [];
const may = t => t[0].toUpperCase() + t.slice(1), gm = m => m === 'abductores' ? 'glúteo' : m, yLista = L => L.length > 1 ? L.slice(0, -1).join(', ') + ' y ' + L[L.length - 1] : L[0] || '';
function ajusteK() { const r = S.cfg.rec || {}; return (r.k || 1) * (r.d === dkey(Date.now()) ? 1 + (r.v || 0) * .15 : 1); }
function recupera() {
  const now = Date.now(), k = ajusteK(), O = {}; for (const m in HB) O[m] = {m, r: 0, f: 0};
  for (const s of sess()) {
    if (now - s.t > 6 * 864e5) break; const G = {};
    const C = {};
    for (const i of s.it) { const x = E(i.e); if (!i.s.length || x.p === 'ES') continue;
      if (x.e === 'cardio') { musC(x).forEach((m, k) => { const g = C[m] ||= {n: 0, c: 0, z: 0, t: 0}; for (const q of i.s) { const z = q.z ?? 1; g.n += q.r / 10 * EZ[z] * (k ? .5 : 1); g.c += q.r; g.z += q.r * z; g.t = Math.max(g.t, Math.min(now, tSer(s, q))); } }); continue; }
      const w = {}; w[gm(x.m)] = 1; x.s.forEach(m => { w[gm(m)] ||= .5; });
      for (const m in w) if (HB[m]) { const g = G[m] ||= {n: 0, d: 0, a: 0, ri: 0, t: 0, kn: 0}; for (const q of i.s) { g.n += w[m]; g[w[m] === 1 ? 'd' : 'a']++; if (q.i != null) g.kn = 1; g.ri += w[m] * (q.i ?? 2); g.t = Math.max(g.t, Math.min(now, tSer(s, q))); } } }
    for (const m of new Set([...Object.keys(G), ...Object.keys(C)])) {
      const o = O[m], g = G[m], c = C[m], u = {h: Infinity, n: 0}, pon = (r0, t, n) => { const h = (now - t) / 36e5; o.r += r0 * Math.max(0, 1 - h / n); o.f = Math.max(o.f, n - h); u.h = Math.min(u.h, h); u.n = Math.max(u.n, n); };
      if (g) { const ri = g.ri / g.n; pon(Math.min(1, .3 + g.n * .14), g.t, Math.min(96, HB[m] * Math.min(1.3, .35 + g.n * .12) * (ri < .5 ? 1.3 : ri < 1.5 ? 1.15 : ri < 2.5 ? 1 : .85) * k)); Object.assign(u, {s: g.n, d: g.d, a: g.a, ri, kn: g.kn}); }
      if (c && c.c) { pon(Math.min(.9, c.n * .12), c.t, Math.min(96, HB[m] * Math.min(1.3, .15 + c.n * .12) * k)); Object.assign(u, {c: c.c, z: Math.round(c.z / c.c)}); }
      if (!o.u && u.n) o.u = u;
    }
  }
  for (const m in O) { const o = O[m]; o.p = o.f <= 0 ? 100 : Math.min(99, Math.round(100 * (1 - Math.min(1, o.r)))); }
  return O;
}
const colR = p => p < 60 ? '#ee2b33' : p < 100 ? '#f59f0b' : '#2fa75c';
const falta = f => f <= 0 ? 'Listo' : f < 1 ? 'menos de 1 h' : f < 24 ? `${Math.round(f)} h` : pl(Math.round(f / 12) / 2, 'día', 'días');
const vecesE = guarda1(() => { const n = {}; sess().filter(s => s.f).forEach(s => s.it.forEach(i => i.s.length && (n[i.e] = (n[i.e] || 0) + 1))); return n; }); // en cuántos entrenos aparece cada ejercicio
const hayDatos = () => sess().some(sEnt);
const esM = (m, sel) => m === sel || (/^hombro (ant|lat)/.test(sel || '') && /^hombro (ant|lat)/.test(m)); // el dibujo une hombro anterior y lateral
/* figura de frente y espalda: col da el color de cada músculo y d dice de qué tarjeta es */
const figura = (col, sel, d, nom = m => m) => { const L = (v, vb, t) => `<div><svg viewBox="${vb}" aria-hidden="true">${CUE.filter(c => c.v === v).sort((a, b) => esM(a.m, sel) - esM(b.m, sel)).map(c => { const m = c.m && nom(c.m); return `<path d="${c.d}" ${m ? `data-m="${m}"${esM(m, sel) ? ' class="sel"' : ''} ${col(m)}` : 'fill="var(--line)"'}/>`; }).join('')}</svg><p>${t}</p></div>`; return `<div class="cu" data-d="${d}">${L('f', '60 105 604 1250', 'Frente')}${L('b', '784 105 604 1250', 'Espalda')}</div>`; };
/* el dedo rara vez cae justo en un músculo angosto: si no hay ninguno debajo, vale el más cercano a menos de 14 px */
const musEn = (cu, x, y) => { for (let r = 0; r <= 14; r += 2) for (let a = 0; a < (r ? 16 : 1); a++) { const e = document.elementFromPoint(x + r * Math.cos(a * Math.PI / 8), y + r * Math.sin(a * Math.PI / 8))?.closest('[data-m]'); if (e && cu.contains(e)) return e.dataset.m; } return ''; };
const abierto = d => ui.mu?.d === d ? ui.mu.m : '';
/* cuadro bajo la figura: siempre está y siempre mide lo mismo; al tocar un músculo solo cambia el texto */
const fijo = (si, c, t, s) => `<div class="fij"><i style="background:${c}"></i><p class="g" aria-live="polite"><b>${t}</b><span class="m s">${s}</span></p><button class="b" data-a="verM"${si ? '' : ' disabled'}>Detalle</button></div>`;
const estR = p => p < 60 ? 'fatigado' : p < 100 ? 'recuperándose' : 'listo', haceH = h => h < 1 ? 'recién' : h < 48 ? `hace ${Math.round(h)} h` : `hace ${Math.round(h / 24)} días`;
function cuerpo(O) {
  const hay = hayDatos(), sel = abierto('c');
  return `${figura(m => `fill="${hay ? colR(O[m].p) : 'var(--mid)'}"`, sel, 'c', m => m === 'hombro anterior' && O['hombro lateral'].p < O[m].p ? 'hombro lateral' : m)}${hay ? `<div class="ley"><span><i style="background:${colR(0)}"></i>Fatigado</span><span><i style="background:${colR(70)}"></i>Recuperándose</span><span><i style="background:${colR(100)}"></i>Listo</span></div>` : ''}${(o => o ? fijo(1, colR(o.p), may(o.m), `${may(estR(o.p))}. ${o.f > 0 ? `Listo en ${falta(o.f)}.` : o.u ? `Último entreno ${haceH(o.u.h)}.` : 'Sin entrenos en 6 días.'}`) : fijo(0, 'var(--line)', 'Toca un músculo', hay ? 'Verás cómo está y cuándo lo entrenaste.' : 'Se colorea cuando registres tu primera serie.'))(O[sel])}`;
}
const filaM = o => `<button class="mu" data-a="verM" data-m="${o.m}"><b>${may(o.m)}</b><span class="tr"><i style="width:${o.p}%;background:${colR(o.p)}"></i></span><span class="n">${o.p < 100 ? `${o.p}%, ${falta(o.f)}` : 'Listo'}</span></button>`;
const princ = r => [...new Set(r.it.map(q => E(q.e)).filter(x => x.e !== 'cardio' && x.p !== 'ES').map(x => gm(x.m)))];
const cansados = (r, O) => princ(r).filter(m => O[m] && O[m].p < 60);
function avisoR(r, R, O) {
  if (!hayDatos()) return ''; const c = cansados(r, O); if (!c.length) return '<p style="color:#7fe0a3;font-weight:700">Tus músculos están listos para esta rutina</p>';
  const o = R.find(q => q.id !== r.id && q.it.length && !cansados(q, O).length);
  return `<p style="color:#ff9a9e;font-weight:700">Aún fatigado: ${yLista(c.slice(0, 3))}.${o ? ` Hoy calza mejor ${esc(o.n)}.` : ''}</p>`;
}
function tarjetaR(O) {
  const E0 = Object.values(O).filter(o => o.p < 100).sort((a, b) => b.f - a.f);
  return `<div class="pn"><button class="row" style="width:100%;min-height:44px;margin-block:-6px 0" data-a="tab" data-v="rec"><h2 class="t3 g">Recuperación</h2><span class="s" style="color:var(--blue);font-weight:700">Ver detalle</span></button>${cuerpo(O)}</div>${E0.length ? `<div class="pn"><h2 class="t3" style="margin-bottom:4px">Conviene esperar</h2>${E0.slice(0, 3).map(filaM).join('')}</div>` : ''}`;
}
/* recuperación de un músculo, para su pantalla */
function recM(m, O, nom) {
  const o = O[m], u = o.u, otros = ['espalda','pecho','cuádriceps','isquios','hombro lateral','bíceps','tríceps'].filter(q => q !== m && O[q].p === 100).slice(0, 2);
  const q = o.p === 100 ? 'está listo. Puedes entrenarlo con tu plan normal.' : o.p >= 60 ? `puedes entrenarlo suave: menos series y ${guarda3()}.` : `${otros.length ? `mejor entrena ${yLista(otros)}` : 'mejor descansa o haz algo suave'}. Si igual quieres trabajarlo, baja las series y ${guarda3()}.`;
  const hizo = u && [u.d && pl(u.d, 'serie', 'series'), u.a && `${u.a} de apoyo`, u.c && `${fmt(u.c)} min de cardio ${ESF[u.z].toLowerCase()}`].filter(Boolean).join(' y ');
  return `<div class="recm"><p class="row"><i style="background:${colR(o.p)}"></i><b class="g">${nom ? `${may(m)}: ` : ''}${nom ? estR(o.p) : may(estR(o.p))}</b>${o.p < 100 ? `<b class="n">${o.p}%</b>` : ''}</p>${u ? `<span class="tr"><i style="width:${o.p}%;background:${colR(o.p)}"></i></span><p class="s">${o.f > 0 ? `Listo en <b>${falta(o.f)}</b>. ` : ''}Último entreno ${haceH(u.h)}: ${hizo}${u.kn && conR() ? `, RIR\u00a0${fmt(Math.round(u.ri))}` : ''}.</p>` : '<p class="s">Sin entrenos en los últimos 6 días.</p>'}<p class="s"><b>Qué hacer hoy:</b> ${q}${u && o.p < 100 && u.ri < 1.5 ? ' Tarda más porque quedaste al fallo o muy cerca.' : ''}</p></div>`;
}
/* ---------- volumen: series de fuerza por músculo ----------
   Cada serie cuenta entera para el músculo principal del ejercicio. A los de apoyo les suma media, o nada si se activa "solo el principal". */
const txApoyo = () => aj('pri') ? 'Cuenta solo el músculo principal de cada ejercicio.' : 'Los músculos de apoyo suman media serie.';
function volumen(D) {
  const W = {}, g = m => W[m] ||= {m, d: 0, a: 0, n: 0, e: {}}; MUM.forEach(g);
  for (const s of D) for (const i of s.it) { const x = E(i.e), n = i.s.length; if (!n || !x.m || x.e === 'cardio' || x.p === 'ES') continue; const p = gm(x.m); g(p).d += n; W[p].e[i.e] = (W[p].e[i.e] || 0) + n; new Set(x.s.map(gm)).forEach(m => { if (m !== 'cardio' && m !== p) g(m).a += n; }); }
  for (const m in W) W[m].n = W[m].d + (aj('pri') ? 0 : W[m].a / 2); return W;
}
const conS = W => Object.fromEntries(Object.values(W).filter(o => o.n).map(o => [o.m, o.n]));
const RVO = {7: 'Semana', 30: '30 días', 90: '90 días', 0: 'Todo'};
function rangoV(hs) {
  const now = Date.now(), lu = +lunes(now), r = ui.vr ?? (hs.some(s => s.t >= lu) ? 7 : 30), D = hs.filter(s => s.t >= (r === 7 ? lu : r ? now - r * DIA : 0));
  return {r, D, W: volumen(D), sem: r === 7 ? 1 : Math.max(1, (now - Math.max(r ? now - r * DIA : 0, D.length ? D[D.length - 1].t : now)) / (7 * DIA))};
}
const opsV = r => `<div class="ops r4" style="margin-block:12px 4px">${[7, 30, 90, 0].map(k => `<button data-a="rVol" data-k="${k}" aria-pressed="${k === r}">${RVO[k]}</button>`).join('')}</div>`;
const cuantoV = o => [o.d && `${fmt(o.d)} ${o.d === 1 ? 'directa' : 'directas'}`, o.a && `${fmt(o.a)} de apoyo${aj('pri') ? ' que no se cuentan' : o.d ? `, que suman ${fmt(o.a / 2)}` : `, que cuentan como ${fmt(o.a / 2)}`}`].filter(Boolean).join(' y ') || 'Nada en este periodo';
function tarjetaV(hs) {
  const {r, D, W} = rangoV(hs), T = Object.values(W).filter(o => o.n).sort((a, b) => b.n - a.n), mx = T[0]?.n || 1, sel = abierto('v');
  const hom = m => m === 'hombro anterior' ? Math.max(W[m].n, W['hombro lateral'].n) : W[m].n, OP = [.3, .5, .75, 1], niv = n => n ? OP[Math.min(3, Math.ceil(n / mx * 4) - 1)] : 0, cero = MUM.filter(m => !W[m].n), S2 = n => pl(n, 'serie', 'series');
  const cua = !sel ? fijo(0, 'var(--line)', 'Toca un músculo', 'Verás cuántas series suma.') : fijo(1, hom(sel) ? 'var(--red)' : 'var(--line)', ...(/^hombro (ant|lat)/.test(sel) ? ['Hombro', `Anterior: ${S2(W['hombro anterior'].n)}. Lateral: ${S2(W['hombro lateral'].n)}.`] : [may(sel), (o => `${S2(o.n)}${!o.n ? ' en este periodo' : !o.a || aj('pri') ? '' : o.d ? `: ${fmt(o.d)} ${o.d === 1 ? 'directa' : 'directas'} y ${fmt(o.a / 2)} por apoyo` : ' por apoyo'}.`)(W[sel])]));
  return `<div class="pn"><h2 class="t3">Volumen por músculo</h2><p class="m s">${S2(D.reduce((a, s) => a + sFz(s), 0))} en ${pl(D.length, 'entreno', 'entrenos')}. ${txApoyo()}</p>${opsV(r)}
  ${figura(m => hom(m) ? `fill="var(--red)" fill-opacity="${niv(hom(m))}"` : 'fill="var(--soft)"', sel, 'v')}<div class="row m s" style="justify-content:flex-end;gap:5px;margin-top:8px">Menos ${['var(--soft)', ...OP].map(q => `<i class="cua1" style="background:${typeof q === 'string' ? q : 'var(--red)'};opacity:${typeof q === 'string' ? 1 : q}"></i>`).join('')} Más</div>
  ${cua}
  ${cero.length ? `<p class="m s" style="margin:14px 0 8px">Sin entrenar en este periodo</p><div class="row wrap">${cero.map(m => `<button class="tag nada" data-a="verM" data-m="${m}">${may(m)}</button>`).join('')}</div>` : ''}</div>
  <div class="pn"><h2 class="t3">Series por músculo</h2><p class="m s">${RVO[r] === 'Semana' ? 'Desde el lunes' : r ? `Últimos ${r} días` : 'Todo tu historial'}.</p>${barrasM(conS(W), ui.vm ? 99 : 6, 1)}${T.length > 6 ? `<button class="b" style="width:100%" data-a="masV">${ui.vm ? 'Mostrar menos' : 'Mostrar más'}</button>` : ''}${swP()}</div>`;
}
/* ---------- figura chica: qué trabaja una rutina o un músculo. Los trazos se guardan una vez y se reutilizan ---------- */
let MF = [];
function armaMF() {
  const G = {}; CUE.forEach(c => { const k = c.v + '|' + (c.m || ''); (G[k] ||= {v: c.v, m: c.m || '', d: ''}).d += c.d; }); MF = Object.values(G).map((g, i) => ({...g, id: 'mf' + i})); $('#mfs')?.remove();
  document.body.insertAdjacentHTML('beforeend', `<svg id="mfs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${MF.map(g => `<path id="${g.id}" d="${g.d}"/>`).join('')}</defs></svg>`);
}
const chicaF = (w, c = '', f) => { const n = m => m === 'hombro anterior' ? Math.max(w[m] || 0, w['hombro lateral'] || 0) : w[m] || 0; return `<span class="mf ${c}" aria-hidden="true">${[['f', '60 105 604 1250'], ['b', '784 105 604 1250']].map(([v, vb]) => `<svg viewBox="${vb}">${MF.filter(g => g.v === v).map(g => `<use href="#${g.id}" ${f ? `style="fill:${f(n(g.m))}"` : `class="n${n(g.m)}"`}/>`).join('')}</svg>`).join('')}</span>`; };
/* w: 2 si es músculo principal de algún ejercicio, 1 si solo ayuda. L: los principales, del que más series tiene al que menos */
/* reparto del trabajo entre los músculos, de mayor a menor. El catálogo lo trae en pc, en el orden [principal, ...secundarios]; a los ejercicios propios se les estima. Los estiramientos no llevan */
const repM = x => {
  if (x.p === 'ES' || !x.m) return null; const L = [x.m, ...x.s], n = x.s.length, b = n > 1 ? Math.round(45 / n) : 30, v = x.pc?.length === n + 1 ? x.pc : L.map((_, i) => i ? b : 100 - b * n);
  return L.map((m, i) => [m, v[i]]).sort((a, c) => c[1] - a[1]);
};
function musF(x) {
  const R = repM(x), fig = (...a) => CUE.length ? chicaF(...a) : '';
  if (!R) return `<div class="bx">${fig(musR([{e: x.id, n: 1}]).w, 'gr')}<div class="leg"><p><i class="p"></i><span class="m s">${x.p === 'ES' ? 'Estira' : 'Principal'}</span><b>${may(x.m || 'sin dato')}</b></p>${x.s.length ? `<p><i></i><span class="m s">También ${x.p === 'ES' ? 'estira' : 'trabaja'}</span><b>${may(yLista(x.s))}</b></p>` : ''}</div></div>`;
  const w = {}, top = Math.max(...R.map(([m, p]) => m === 'cardio' ? 0 : p)), tono = p => p ? `color-mix(in srgb,var(--red) ${Math.round(15 + 85 * p / top)}%,var(--fm))` : 'var(--fm)'; R.forEach(([m, p]) => { w[gm(m)] = Math.max(w[gm(m)] || 0, p); });
  return `<div class="bx mu"><p class="m s">Cuánto trabaja cada músculo (aprox.)</p>${fig(w, 'gr', tono)}<div class="rep">${R.map(([m, p]) => `<p><b>${may(m)}</b> <span class="n">${p} %</span><i style="width:${p}%;background:${m === 'cardio' ? 'var(--mid)' : tono(p)}"></i></p>`).join('')}</div></div>`;
}
function musR(it) {
  const fz = x => x.e !== 'cardio' && x.p !== 'ES', X = it.map(q => ({q, x: E(q.e)})).filter(o => o.x.m), hay = X.some(o => fz(o.x)), w = {}, n = {}, nom = m => /^hombro/.test(m) ? 'hombro' : m === 'espalda alta' ? 'espalda' : m;
  for (const {q, x} of X) { const v = fz(x) || !hay, p = gm(x.m); if (HB[p]) { w[p] = Math.max(w[p] || 0, v ? 2 : 1); if (v) n[nom(p)] = (n[nom(p)] || 0) + q.n; } x.s.map(gm).forEach(m => { if (HB[m]) w[m] = Math.max(w[m] || 0, x.e === 'cardio' && !hay ? 2 : 1); }); }
  return {w, L: Object.keys(n).sort((a, b) => n[b] - n[a])};
}
const datoR = it => { const c = it.filter(q => E(q.e).u === 'min'), ns = it.reduce((a, q) => a + (E(q.e).u === 'min' ? 0 : q.n), 0), m = c.reduce((a, q) => a + q.n * q.a, 0); return [pl(it.length, 'ejercicio', 'ejercicios'), ns && pl(ns, 'serie', 'series'), m && `${fmt(m)} min de cardio`].filter(Boolean).join(', '); };
const musT = L => L.length ? may(L.length > 4 ? L.slice(0, 4).join(', ') + ' y más' : yLista(L)) : '';
const swP = () => `<button class="sw" role="switch" aria-checked="${!!aj('pri')}" data-a="priT" style="border-top:1px solid var(--line);margin-top:10px;padding-top:8px"><span class="g"><b>Contar solo el músculo principal</b><span class="m s">El press de banca suma a pecho, no a hombro ni a tríceps</span></span><i></i></button>`;
/* ---------- estancamiento y descarga ---------- */
const DIA = 864e5, enDesc = () => (S.cfg.des?.f || 0) > Date.now();
const estancados = guarda1(() => {
  const P = {}, now = Date.now(); let ud = 0;
  for (const s of sess().filter(s => s.f).reverse()) {
    if (s.d) { ud = Math.max(ud, s.t); continue; }
    for (const i of s.it) { const x = E(i.e); if (!i.s.length || x.u || x.asist || x.e === 'banda') continue; (P[i.e] ||= []).push({t: s.t, v: Math.max(...i.s.map(q => e1(x, q))), n: i.s.length, ri: i.s.reduce((a, q) => a + (q.i ?? 2), 0) / i.s.length, q: i.s.reduce((a, q) => e1(x, q) > e1(x, a) ? q : a)}); }
  }
  const R = [];
  for (const e in P) {
    const p = P[e], u = p[p.length - 1]; if (p.length < 4 || now - u.t > 14 * DIA || now - ud < 21 * DIA) continue;
    let b = 0; p.forEach((q, i) => { if (q.v > p[b].v * 1.005) b = i; });
    const sin = p.length - 1 - b, sem = Math.floor((u.t - p[b].t) / (7 * DIA)); if (sin < 3 || sem < 3) continue;
    const L = p.slice(-3), ri = L.reduce((a, q) => a + q.ri, 0) / 3, n = L.reduce((a, q) => a + q.n, 0) / 3;
    R.push({x: E(e), q: p[b].q, t: p[b].t, sin, sem, c: ri >= 2.5 ? 'ri' : n < 2.5 ? 'n' : 'd', ri, n});
  }
  return R.sort((a, b) => b.sem - a.sem);
});
const CONS = {ri: o => !conR() ? 'Estás terminando con varias repeticiones de sobra. Acércate más al límite durante las próximas semanas.' : `Estás terminando cerca de RIR\u00a0${fmt(Math.round(o.ri))}. Acércate más al límite: para en RIR\u00a01 o 2 durante las próximas semanas.`, n: o => `Le estás haciendo unas ${fmt(Math.round(o.n))} series por entreno. Prueba con una serie más.`, d: () => 'Ya entrenas con esfuerzo y volumen, así que puede ser cansancio acumulado. Prueba una semana de descarga, o baja el peso un 10% y vuelve a subir de a poco.'};
const tarjetaE = L => L.length ? `<div class="pn"><h2 class="t3">Estancado</h2>${L.slice(0, 3).map(o => `<button class="row" style="width:100%;min-height:52px" data-a="est" data-id="${esc(o.x.id)}"><span class="g"><b>${esc(o.x.n)}</b><br><span class="m s">${pl(o.sem, 'semana', 'semanas')} sin superar ${serieT(o.x, {...o.q, i: null})}</span></span><span class="s" style="color:var(--blue);font-weight:700">Qué hacer</span></button>`).join('')}</div>` : '';
const bandaD = () => enDesc() ? `<div class="pn lila"><h2 class="t3">Semana de descarga</h2><p class="s" style="margin-block:4px 10px">Hasta el ${fecha(S.cfg.des.f)}. Tus rutinas parten con la mitad de las series, 10% menos de peso y ${conR() ? 'RIR\u00a03' : 'más holgura'}.</p><button class="b" style="background:#ffffff26;color:inherit" data-a="finDesc">Terminar descarga</button></div>` : '';

/* ---------- superseries: ejercicios seguidos con el mismo grupo ---------- */
function grupo(it, i) { const g = it[i]?.g; if (!g) return [i]; let a = i, b = i; while (it[a - 1]?.g === g) a--; while (it[b + 1]?.g === g) b++; return Array.from({length: b - a + 1}, (_, k) => a + k); }
const junto = (it, i) => !!it[i].g && it[i + 1]?.g === it[i].g;
/* mueve un ejercicio de lugar; si cae en medio de una superserie ajena, pasa de largo para no romperla */
function reordena(L, a, b) {
  const x = L[a], d = Math.sign(b - a); L.splice(a, 1); L.splice(b, 0, x);
  while (L[b - 1]?.g && L[b - 1].g === L[b + 1]?.g && x.g !== L[b - 1].g) { L.splice(b, 1); b += d; L.splice(b, 0, x); }
  limpiaSS(L); return b;
}
const limpiaSS = L => { const solas = L.filter((q, i) => q.g && L[i - 1]?.g !== q.g && L[i + 1]?.g !== q.g); solas.forEach(q => { delete q.g; }); return solas.length; };
/* la rutina con el orden y las series de hoy; no agrega ni quita ejercicios */
function comoHoy(s) {
  const r = S.rut[s.r]; if (!r || s.d) return null;
  const n = clone(r), en = s.it.filter((q, i) => s.it.findIndex(p => p.e === q.e) === i && r.it.filter(p => p.e === q.e).length === 1), lug = r.it.map((q, i) => en.some(p => p.e === q.e) ? i : -1).filter(i => i >= 0);
  en.forEach((q, k) => { n.it[lug[k]] = {...clone(r.it.find(p => p.e === q.e)), n: q.n}; }); limpiaSS(n.it);
  return JSON.stringify(n.it) === JSON.stringify(r.it) ? null : n;
}
function alternaSS(it, i) {
  if (junto(it, i)) { const n = uid(); grupo(it, i).filter(k => k > i).forEach(k => it[k].g = n); }
  else { const g = uid(), L = [...grupo(it, i), ...grupo(it, i + 1)]; L.forEach(k => it[k].g = g); }
}

/* ---------- resumen semanal ---------- */
function datosSem(L) {
  const F = mas(L, 7), D = sess().filter(s => s.f && s.t >= L && s.t < F); let mi = 0, ns = 0, ri = 0, nr = 0;
  for (const s of D) { mi += dura(s); ns += sFz(s); for (const i of s.it) i.s.forEach(q => { if (q.i != null) { ri += q.i; nr++; } }); }
  return {D, F, mu: conS(volumen(D)), mi: Math.round(mi), ns, pe: D.some(sFz) ? r1(ns / D.filter(sFz).length) : 0, cm: Math.round(D.reduce((a, s) => a + minC(s), 0)), km: r1(D.reduce((a, s) => a + kmC(s), 0)), ri: nr ? ri / nr : null, dias: new Set(D.map(s => dkey(s.t)))};
}
// misma regla que "Mis PR": más peso, o el mismo peso con más repeticiones; la primera vez no cuenta como récord
const records = (L, F) => marcas().flatMap(b => { const q = b.H.slice(1).filter(q => q.ts >= L && q.ts < F).pop(); return q ? [{x: b.x, q}] : []; });
const barrasM = (mu, max = 99, det) => { const M = Object.entries(mu).sort((a, b) => b[1] - a[1]), mx = M[0]?.[1] || 1; return M.slice(0, max).map(([m, n]) => { const h = `<span>${may(m)}</span><span><i style="width:${n / mx * 100}%"></i></span><b class="n">${fmt(n)}</b>`; return det ? `<button class="bar" data-a="verM" data-m="${m}">${h}</button>` : `<div class="bar">${h}</div>`; }).join('') || '<p class="m s" style="margin-top:8px">Sin series en este periodo.</p>'; };
/* ---------- récords (PR) y metas ---------- */
const masQ = (x, a, b) => !b || (!igual(a.w, b.w) ? (x.asist ? a.w < b.w : a.w > b.w) : a.r > b.r);
const marcas = guarda1(() => {
  const B = {}; for (const s of [...sess()].reverse()) for (const i of s.it) { const x = E(i.e); if (!i.s.length || x.p === 'ES' || x.e === 'banda') continue; const b = B[i.e] ||= {x, n: 0, L: [], H: []}; b.n++; for (const q of i.s) { const p = {...q, t: tSer(s, q), ts: s.t}; b.L.push(p); if (!b.e || e1(x, p) > e1(x, b.e)) b.e = p; if (masQ(x, p, b.w)) { if (b.H.length && dkey(b.H[b.H.length - 1].t) === dkey(p.t)) b.H.pop(); b.w = p; b.H.push(p); } } }
  return Object.values(B);
});
const conRM = x => usaPeso(x) && !x.asist && !['banda', 'corporal'].includes(x.e);
const sr = (x, q) => serieT(x, {...q, i: null}), nuevoPR = b => b.H.length > 1 && Date.now() - b.w.t < 7 * DIA;
const MUM = ['pecho','espalda','espalda alta','hombro anterior','hombro lateral','hombro posterior','bíceps','tríceps','cuádriceps','isquios','glúteo','pantorrilla','abdomen','trapecio','lumbar','antebrazo','aductores','oblicuos'];
const muM = () => { const d = datosSem(lunes(Date.now())); return {...d.mu, cardio: d.cm}; };
const metS = () => S.cfg.met?.m || {}, metF = () => S.cfg.fue?.L || [];
function progF(g, M = marcas()) {
  const x = E(g.e), b = M.find(q => q.x.id === g.e), ob = rm1(g.w, g.r), L = b?.L.filter(q => q.t > Date.now() - 90 * DIA) || [], cur = Math.max(0, ...L.map(q => e1(x, q))), h = b?.L.find(q => q.w >= g.w - 1e-3 && q.r >= g.r);
  if (h) return {x, ok: h.t, p: 100, t: `Cumplida el ${fecha(h.t)}.`};
  const v0 = g.v0 || 0, p = cur ? Math.max(3, Math.min(99, ob > v0 && v0 ? (cur - v0) / (ob - v0) * 100 : cur / ob * 100)) : 0, f = ob - cur, sem = g.t ? (g.t - Date.now()) / (7 * DIA) : 0, d = v => `${fmt(r1(v * fac()))} ${U()}`;
  let t; if (!cur) t = 'Entrena este ejercicio para ver tu avance.'; else if (f <= 0) t = 'Tu 1RM estimado ya alcanza. Inténtalo un día que estés descansado.'; else if (!g.t) t = `Te faltan unos ${d(f)} en tu 1RM estimado.`; else if (sem <= 0) t = `Se cumplió el plazo y te faltan unos ${d(f)}. Puedes darle más tiempo.`;
  else { const esp = v0 + (ob - v0) * (Date.now() - g.t0) / (g.t - g.t0), ps = f / Math.max(1, sem); t = `${Date.now() - g.t0 < 7 * DIA ? '' : cur >= esp - ob * .005 ? 'Vas a ritmo. ' : 'Vas un poco atrás. '}Necesitas subir unos ${d(ps)} por semana.${ps / cur > .015 ? ' Es un ritmo muy exigente; conviene darle más plazo.' : ''}`; }
  return {x, p, t, cur, ob};
}
const filaS = (m, n, o) => `<div style="padding-block:7px"><div class="row s"><b class="g">${may(m)}</b><span class="n">${fmt(n)} de ${fmt(o)}${m === 'cardio' ? ' min' : ''}${n >= o ? ', lista' : ''}</span></div><span class="tr" style="margin-top:5px"><i style="width:${Math.min(100, n / o * 100)}%;background:${n >= o ? '#2fa75c' : 'var(--red)'}"></i></span></div>`;
const filaF = (g, M) => { const o = progF(g, M); return `<button class="pn" style="display:block;width:100%" data-a="metaF" data-id="${g.id}"><span class="row"><span class="g"><h2 class="t3">${esc(o.x.n)}</h2><span class="m s">${g.t ? `Para el ${diaMesA(g.t)}` : 'Sin fecha'}</span></span><b class="n" style="font-size:calc(22px*var(--f))">${pn(g.w)} ${U()}${g.r > 1 ? ` × ${g.r}` : ''}</b></span><span class="tr" style="height:12px;border-radius:6px;margin-block:10px 8px"><i style="width:${o.p}%;background:${o.ok ? '#2fa75c' : 'var(--red)'}"></i></span><span class="s">${o.cur ? `Hoy tu 1RM estimado es ${fmt(medio(o.cur * fac()))} ${U()}. ` : ''}${o.t}</span></button>`; };
/* el entreno de fuerza que terminaste hoy: durante el día, Inicio muestra cómo te fue en vez de ofrecer otra rutina */
const finHoy = () => { const u = sess().find(s => s.f && !solo(s)); return u && dkey(u.f) === dkey(Date.now()) && Date.now() - u.f < 432e5 ? u : null; };
const haceM = t => { const m = Math.floor((Date.now() - t) / 6e4); return m < 1 ? 'recién' : m < 60 ? `hace ${m} min` : `hace ${Math.floor(m / 60)} h`; };
const carga1 = s => s.it.reduce((a, i) => { const x = E(i.e); return !usaPeso(x) || x.asist || x.e === 'banda' ? a : a + nManc(x) * i.s.reduce((b, q) => b + q.w * q.r, 0); }, 0); // kilos levantados en total
function tarjetaF(s) {
  const R = records(s.t, s.t + 1), k = Math.round(carga1(s) * fac());
  return `<div class="pn" style="margin-top:0"><div class="row" style="align-items:flex-start"><div class="g"><p class="m s">Hoy, ${haceM(s.f)}</p><h1 class="bue">Buen entreno</h1><p><b>${esc(s.n)}</b></p><p class="m s">${[`${fmt(Math.round(dura(s)))} min`, datoS(s), k && `${fmt(k)} ${U()}`].filter(Boolean).join(', ')}</p></div>${chicaF(musR(s.it.map(i => ({e: i.e, n: i.s.length}))).w, 'gr')}</div>${R.length ? `<div class="rec"><p class="m s">${R.length > 1 ? `${R.length} récords nuevos` : 'Récord nuevo'}</p>${R.slice(0, 3).map(({x, q}) => `<p class="row"><b class="g">${esc(x.n)}</b><b class="n">${sr(x, q)}</b></p>`).join('')}</div>` : ''}<button class="b y big" style="margin-top:14px" data-a="verS" data-id="${s.id}">Ver resumen</button></div>`;
}
const tarjetaS = r => `<button class="pn row" style="width:100%" data-a="editR" data-id="${r.id}"><span class="g"><span class="m s">La próxima</span><h2 class="t3">${esc(r.n)}</h2><span class="m s">${r.it.length ? datoR(r.it) : 'Sin ejercicios'}</span></span>${chicaF(musR(r.it).w)}<svg class="ico m" viewBox="0 0 24 24">${P.der}</svg></button>`;
/* primeros pasos: se van solos al completarlos o después de tres entrenos */
function tarjetaI() {
  const L = [['Configura tu gimnasio', 'Barra, discos y unidades', S.cfg.gym || S.cfg.gen, 'data-a="obHoy"'], ['Crea tu rutina', 'O copia una de ejemplo', ruts().length, 'data-a="tab" data-v="rut"'], ['Anota tu peso', 'Y tu objetivo, si tienes uno', pesos().length, 'data-a="tab" data-v="peso"'], ['Pon una meta', 'Series por músculo o fuerza', Object.keys(metS()).length || metF().length, 'data-a="metas" data-k="s"']], n = L.filter(q => q[2]).length;
  if (S.cfg.vis?.p || n === L.length || sess().filter(s => s.f).length > 2) return '';
  return `<div class="pn ini1"><div class="row"><h2 class="t3 g">Para empezar</h2><b class="m s">${n} de ${L.length}</b></div>${L.map(([t, q, ok, d], i) => ok ? `<div class="paso ok"><i><svg viewBox="0 0 24 24">${P.ok}</svg></i><p class="g"><b>${t}</b><span class="vo">, listo</span></p></div>` : `<button class="paso" ${d}><i aria-hidden="true">${i + 1}</i><span class="g"><b>${t}</b><span class="m s">${q}</span></span><svg class="ico m" viewBox="0 0 24 24">${P.der}</svg></button>`).join('')}<button class="oc" data-a="noI">No mostrar más</button></div>`;
}
function cuadrosM() {
  const m = metS(), K = Object.keys(m), mu = K.length ? muM() : {}, ok = K.filter(k => (mu[k] || 0) >= m[k]).length, F = metF(), B = marcas().filter(b => conRM(b.x)).sort((a, b) => b.w.t - a.w.t), u = B[0];
  return `<button class="cla" data-a="metas" data-k="s"><b>Metas</b>${K.length ? `<strong class="n">${ok}/${K.length}</strong><small>al día esta semana</small>` : `<small>${F.length ? pl(F.length, 'meta de fuerza', 'metas de fuerza') : 'Series por músculo y fuerza'}</small>`}</button><button class="cla" data-a="metas" data-k="p"><b>Mis PR</b>${u ? `<strong class="n">${pn(u.w.w)}<span style="font-size:max(12px,calc(18px*var(--g)))"> ${U()}</span></strong><small>${esc(u.x.n)}</small>` : '<small>Tus pesos más altos</small>'}</button>`;
}
let pieH = ''; // el botón fijo de abajo en el entreno: lo arma la vista y lo pone render()
const metaL = (x, it) => `Meta ${metaT(it)} ${x.u === 'min' ? 'minutos' : x.u ? 'segundos' : it.b > 1 ? 'reps' : 'rep'}${!x.u && aj('rir') ? `, RIR\u00a0${it.i}` : ''}`;
const V = {
  ini() {
    const o = ui.ob, N = ruts().length ? 3 : 4, un = o.u === 'lb' ? 'lb' : 'kg', T = [['Configura tu gimnasio', 'Toma un minuto y la app parte con tus pesos reales.'], ['Barra y discos', 'Con esto la app calcula qué poner por lado.'], ['¿Cómo suben los pesos?', 'Si no lo sabes, déjalo así y cámbialo cuando entrenes.'], ['Elige con qué partir', 'Copia un plan y cámbialo a tu gusto, o arma el tuyo.']][o.p];
    const opS = (k, t) => { const L = OBS[o.u][k]; return `<div class="ops" style="grid-template-columns:repeat(${L.length},1fr) 1.5fr">${L.map(q => `<button data-a="obS" data-k="${k}" data-q="${q}" aria-pressed="${o.s[k] === q}">${fmt(q)}</button>`).join('')}<input inputmode="decimal" autocomplete="off" data-c="obs" data-k="${k}" aria-label="Otro número para ${t}, en ${un}" placeholder="Otro" value="${L.includes(o.s[k]) ? '' : fmt(o.s[k])}" style="text-align:center;padding-inline:4px;min-width:0"></div>`; };
    const C = o.u === 'lb' ? DCL : DC, osc = c => ['#f0b90b', '#e9e9e6', '#9aa0aa', '#1f9d4d', undefined].includes(c), D = [...new Set([...(o.u === 'lb' ? DISL : DISCOS), ...o.disc])].sort((a, b) => b - a);
    const H = [
      () => `<div class="pn" style="display:grid;gap:18px"><label>Nombre de tu gimnasio<input id="obn" data-c="obn" maxlength="30" autocomplete="off" value="${esc(o.n)}" placeholder="Mi gimnasio"></label>${[['obU', '¿En qué vienen los pesos del gimnasio?', o.u], ['obUp', '¿En qué anotas tu peso corporal?', o.up]].map(([a, t, v]) => `<div><b>${t}</b><div class="ops" style="grid-template-columns:1fr 1fr;margin-top:8px">${[['kg', 'Kilos (kg)'], ['lb', 'Libras (lb)']].map(([k, t]) => `<button data-a="${a}" data-k="${k}" aria-pressed="${k === v}">${t}</button>`).join('')}</div></div>`).join('')}<div><b>¿Entrenas con RIR?</b><p class="m s">Es anotar cuántas repeticiones te quedaban al terminar una serie. Es opcional y lo cambias cuando quieras en Ajustes.</p><div class="ops" style="grid-template-columns:1fr 1fr;margin-top:8px">${[[1, 'Sí'], [0, 'No']].map(([k, t]) => `<button data-a="obRir" data-k="${k}" aria-pressed="${k === +!!o.r}">${t}</button>`).join('')}</div></div></div>${window.claude && !Object.keys(S.ses).length ? '<button class="b" style="width:100%" data-a="restaura">Ya tengo un respaldo</button>' : ''}`,
      () => `<div class="pn"><h2 class="t3">¿Cuánto pesa la barra?</h2><p class="m s" style="margin-bottom:10px">La olímpica pesa ${o.u === 'lb' ? '45 lb' : '20 kg'}. Si no estás seguro, déjala así.</p>${opS('barra', 'el peso de la barra')}</div><div class="pn"><h2 class="t3">¿Qué discos hay?</h2><p class="m s" style="margin-bottom:12px">Deja marcados los que tiene tu gimnasio.</p><div class="dsc">${D.map(k => { const si = o.disc.includes(k), c = C[k]; return `<button data-a="obD" data-k="${k}" aria-pressed="${si}" aria-label="Disco de ${fmt(k)} ${un}" ${si ? `style="background:${c || '#9aa0aa'};border-color:${c || '#9aa0aa'};color:${osc(c) ? '#121214' : '#fff'}"` : ''}>${fmt(k)}</button>`; }).join('')}</div><p class="m s" style="text-align:center;margin-top:12px">${pl(o.disc.length, 'disco marcado', 'discos marcados')}, en ${o.u === 'lb' ? 'libras' : 'kilos'}</p></div><div class="pn row" style="align-items:flex-end"><label class="g">¿Falta alguno? (${un})<input id="obd" inputmode="decimal" autocomplete="off" placeholder="${o.u === 'lb' ? '15' : '7,5'}"></label><button class="b" data-a="obMas">Agregar</button></div>`,
      () => `${Object.entries(OBT).map(([k, [t, d]]) => `<div class="pn"><h2 class="t3">${t}</h2><p class="m s" style="margin-bottom:10px">${d}</p>${opS(k, 'el salto de ' + t.toLowerCase())}</div>`).join('')}<p class="m s">En ${o.u === 'lb' ? 'libras' : 'kilos'}. Si una máquina sube disparejo, puedes escribir sus pesos exactos mientras entrenas.</p>`,
      () => `${PLANT.map((p, i) => `<button class="pn row" style="width:100%" data-a="obR" data-i="${i}"><span class="g"><h2 class="t3">${p.n}</h2><span class="m s">${p.d}: ${p.r.map(r => r[0]).join(', ')}</span></span><span class="tag">Elegir</span></button>`).join('')}<button class="b big" style="width:100%" data-a="obR" data-i="n">Crear mi propia rutina</button>`
    ][o.p]();
    return `<div class="top"><div class="w"><div class="row" style="min-height:44px">${o.p && o.p < 3 ? ic('izq', 'obP', 'data-d="-1"', 'Volver') : ''}<div class="pas g" role="img" aria-label="Paso ${o.p + 1} de ${N}">${Array.from({length: N}, (_, i) => `<i class="${i <= o.p ? 'on' : ''}"></i>`).join('')}</div><button class="b" data-a="${o.p === 3 ? 'obFin' : 'obNo'}">${o.p === 3 ? 'Después' : o.de ? 'Cancelar' : 'Saltar'}</button></div><h1>${T[0]}</h1><p>${T[1]}</p></div></div><div class="w">${H}${o.p < 3 ? `<button class="b y big" style="margin-top:10px" data-a="obP" data-d="1">${o.p === N - 1 ? 'Listo' : 'Seguir'}</button>` : ''}</div>`;
  },
  met() {
    const k = ui.mk || 's', T = {s: 'Series', f: 'Fuerza', p: 'Mis PR'}, tabs = `<div class="ops r3">${Object.entries(T).map(([q, t]) => `<button data-a="metas" data-k="${q}" aria-pressed="${q === k}">${t}</button>`).join('')}</div>`; let h = '';
    if (k === 's') {
      const m = metS(), K = [...MUM, 'cardio'].filter(q => m[q]), mu = muM(), ok = K.filter(q => (mu[q] || 0) >= m[q]).length;
      h = K.length ? `<div class="pn" style="margin-top:0"><h2>${ok === K.length ? 'Cumpliste todas esta semana' : `${ok} de ${K.length} al día`}</h2><p class="m s" style="margin-block:4px 6px">Series desde el lunes. ${txApoyo()}</p>${K.sort((a, b) => (mu[a] || 0) / m[a] - (mu[b] || 0) / m[b]).map(q => filaS(q, mu[q] || 0, m[q])).join('')}</div><button class="b" style="width:100%" data-a="edMet">Cambiar mis metas</button>` : `<div class="pn" style="margin-top:0"><h2>Pon una meta semanal</h2><p style="margin-block:6px 14px">Eliges cuántas series quieres por músculo y ves lo que te falta cada semana.</p><button class="b y big" data-a="edMet">Elegir metas</button></div>`;
    }
    if (k === 'f') { const M = marcas(), F = metF().map(g => [g, progF(g, M)]).sort((a, b) => !!a[1].ok - !!b[1].ok); h = `${F.map(([g]) => filaF(g, M)).join('') || `<div class="pn" style="margin-top:0"><h2>¿Cuánto quieres levantar?</h2><p style="margin-top:6px">Por ejemplo, 100 kg en press de banca para junio. Verás tu avance y si vas a ritmo.</p></div>`}<button class="b y big" style="margin-top:10px" data-a="metaF">Nueva meta de fuerza</button><p class="m s" style="padding-block:12px">El avance usa tu 1RM estimado de los últimos 90 días. La meta se cumple cuando registras ese peso con esas repeticiones.</p>`; }
    if (k === 'p') {
      const o = ui.po || 'n', M = [...marcas()].sort((a, b) => o === 't' ? b.w.t - a.w.t : o === 'w' ? conRM(b.x) - conRM(a.x) || b.w.w - a.w.w : b.n - a.n);
      h = M.length ? `<div class="ops r3" style="margin-bottom:10px">${[['n', 'Más hechos'], ['w', 'Más pesados'], ['t', 'Recientes']].map(([q, t]) => `<button data-a="ordP" data-k="${q}" aria-pressed="${q === o}">${t}</button>`).join('')}</div>${M.map(b => `<button class="li card" data-a="verPR" data-id="${esc(b.x.id)}">${foto(b.x, 'th ch')}<span class="g"><h2 class="t3">${esc(b.x.n)}</h2><span class="m s">${nuevoPR(b) ? '<b style="color:var(--blue)">Nuevo</b>, ' : ''}${hace(b.w.t)}</span></span><b class="n" style="text-align:end;font-size:calc(19px*var(--f));white-space:nowrap">${b.x.u || !(b.w.w || conRM(b.x)) ? `${fmt(b.w.r)} ${b.x.u || 'reps'}` : `${pn(b.w.w)} ${U()}<br><span class="m s" style="font-weight:600">× ${b.w.r}${b.x.asist ? ', ayuda' : ''}</span>`}</b></button>`).join('')}` : `<div class="pn" style="margin-top:0"><h2>Aquí estarán tus PR</h2><p style="margin-top:6px">Cuando registres series verás tu peso más alto en cada ejercicio.</p></div>`;
    }
    return cab('Metas y récords', '', tabs, 'hoy') + `<div class="w">${h}</div>`;
  },
  sem() {
    const o = ui.sem || 0, L = mas(lunes(Date.now()), o * 7), a = datosSem(L), b = datosSem(mas(L, -7)), R = records(L, a.F), pw = pesos().filter(p => p.t >= L && p.t < a.F), hay = a.D.length;
    const dif = (x, y, u = '') => !b.D.length ? '' : x === y ? 'igual que la anterior' : `${x > y ? '+' : '−'}${fmt(Math.abs(x - y))}${u} vs. la anterior`;
    const T = [['Entrenos', fmt(hay), dif(hay, b.D.length)], ['Volumen', pl(a.ns, 'serie', 'series'), dif(a.ns, b.ns)], ['Por entreno', pl(a.pe, 'serie', 'series'), dif(a.pe, b.pe)], ['Tiempo', a.mi >= 60 ? `${Math.floor(a.mi / 60)} h ${a.mi % 60} min` : `${a.mi} min`, dif(a.mi, b.mi, ' min')], ...(a.cm || b.cm ? [['Cardio', `${fmt(a.cm)} min`, dif(a.cm, b.cm, ' min')], ['Distancia', `${fmt(a.km)} km`, dif(a.km, b.km, ' km')]] : [])];
    const PR = ['pecho','espalda','hombro lateral','bíceps','tríceps','cuádriceps','isquios','glúteo','pantorrilla','abdomen'], cero = PR.filter(m => !a.mu[m]), dir = PR.filter(m => a.mu[m] && a.mu[m] < 4);
    const frase = !hay ? (o ? 'No registraste entrenos esta semana.' : 'Todavía no hay entrenos esta semana.') : R.length ? `${pl(R.length, 'récord nuevo', 'récords nuevos')} en ${pl(hay, 'entreno', 'entrenos')}.` : b.D.length && a.ns > b.ns ? `Hiciste ${fmt(a.ns - b.ns)} series más que la semana anterior.` : `${pl(hay, 'entreno', 'entrenos')} y ${pl(a.ns, 'serie', 'series')} registradas.`;
    return cab('Resumen semanal', '', `<div class="row"><p class="g">Del ${fecha(L)} al ${fecha(mas(L, 6))}</p>${ic('izq', 'sem', 'data-d="-1"', 'Semana anterior')}${ic('der', 'sem', `data-d="1" ${o < 0 ? '' : 'disabled'}`, 'Semana siguiente')}</div>`, 'hoy') + `<div class="w"><div class="pn nar" style="margin-top:0"><h2 style="font-size:calc(28px*var(--f))">${frase}</h2>${a.ri != null && conR() ? `<p style="margin-top:8px">RIR promedio: ${fmt(Math.round(a.ri * 10) / 10)}</p>` : ''}</div>
    ${hay ? `<div class="st">${T.map(([t, v, d]) => `<div class="pn"><span class="m s">${t}</span><b class="n">${v}</b><span class="m s">${d}</span></div>`).join('')}</div>
    ${R.length ? `<div class="pn"><h2 class="t3" style="margin-bottom:6px">Récords</h2>${R.map(r => `<div class="row" style="min-height:40px"><span class="g">${esc(r.x.n)}</span><b class="n">${sr(r.x, r.q)}${r.x.asist ? ', ayuda' : ''}</b></div>`).join('')}</div>` : ''}
    <div class="pn"><h2 class="t3">Series por músculo</h2><p class="m s">${txApoyo()}</p>${barrasM(a.mu)}</div>
    ${cero.length || dir.length ? `<div class="pn"><h2 class="t3" style="margin-bottom:6px">${o ? 'Quedó pendiente' : 'Te falta esta semana'}</h2>${cero.length ? `<p><b>Sin entrenar:</b> ${yLista(cero)}.</p>` : ''}${dir.length ? `<p style="margin-top:6px"><b>Menos de 4 series:</b> ${yLista(dir)}.</p>` : ''}</div>` : ''}` : ''}
    ${pw.length > 1 ? `<div class="pn row"><h2 class="t3 g">Peso corporal</h2><b class="n">${pnP(pw[0].k)} a ${pnP(pw[pw.length - 1].k)} ${UP()}</b></div>` : ''}</div>`;
  },
  rec() {
    const O = recupera(), r = S.cfg.rec || {}, v = r.d === dkey(Date.now()) ? r.v : null, a = (h, t) => `<a href="${h}" style="color:var(--blue)">${t}</a>`;
    return cab('Recuperación', '', '', 'hoy') + `<div class="w"><div class="pn" style="margin-top:0">${cuerpo(O)}</div>
    <div class="pn">${Object.values(O).sort((a, b) => a.p - b.p || b.f - a.f).map(filaM).join('')}</div>
    <div class="pn"><h2 class="t3">¿Cómo sientes el cuerpo hoy?</h2><p class="m s" style="margin-block:4px 10px">Ajusta los tiempos de hoy y, de a poco, los tuyos.</p><div class="ops r3">${[[1, 'Muy cansado'], [0, 'Normal'], [-1, 'Como nuevo']].map(([n, t]) => `<button data-a="siento" data-n="${n}" aria-pressed="${v === n}">${t}</button>`).join('')}</div></div>
    <div class="pn s"><h2 class="t3" style="margin-bottom:6px">Cómo se calcula</h2><p>Cada músculo parte con un descanso de 24 a 60 horas. ${conR() ? 'Sube con más series y con RIR\u00a00 o 1, y baja si el entreno fue liviano.' : 'Sube con más series y baja si hiciste pocas.'} Los músculos de apoyo cuentan media serie, porque también se cansan aunque elijas no sumarlos en tu volumen.</p><p style="margin-top:8px">El cardio también cansa los músculos que usa: más minutos y más intensidad, más descanso. Si no anotaste la intensidad, cuenta como media.</p><p style="margin-top:8px">Esas horas son una estimación, porque los estudios dan rangos y cada persona es distinta. Si algo te duele, descansa aunque salga listo.</p><p style="margin-top:8px">Fuentes: ${a('https://pubmed.ncbi.nlm.nih.gov/28965198/', 'recuperación al fallo y sin fallo (2017)')}, ${a('https://link.springer.com/article/10.1186/s40798-023-00554-y', conR() ? 'fatiga según RIR (2023)' : 'fatiga según el esfuerzo (2023)')} y ${a('https://pmc.ncbi.nlm.nih.gov/articles/PMC11057610', 'revisión sobre descanso entre sesiones')}.</p></div></div>`;
  },
  mus() {
    const z = ui.mz, L = z.m === 'hombro' ? ['hombro anterior', 'hombro lateral'] : [z.m], O = recupera(), hs = sess().filter(s => s.f), {r, W, sem} = rangoV(hs);
    const fila = o => `<div class="vm"><p class="row"><b class="g">${L.length > 1 ? may(o.m) : 'Total'}</b><b class="n">${pl(o.n, 'serie', 'series')}</b></p><p class="m s">${cuantoV(o)}${sem >= 2 && o.n ? `. Promedio de ${fmt(r1(o.n / sem))} por semana` : ''}.</p>${Object.entries(o.e).sort((a, b) => b[1] - a[1]).map(([e, n]) => `<button class="row s" data-a="ver" data-id="${esc(e)}"><span class="g">${esc(E(e).n)}</span><b class="n">${n}</b></button>`).join('')}</div>`;
    return `<div class="top"><div class="w"><div class="row">${ic('izq', 'volverM', '', 'Volver')}<h1 class="g">${may(z.m)}</h1></div></div></div><div class="w"><div class="pn row mus" style="margin-top:0"><div class="g">${L.map(m => recM(m, O, L.length > 1)).join('')}</div>${chicaF(Object.fromEntries(L.map(m => [m, 2])), 'gr')}</div>
    <div class="pn"><h2 class="t3">Volumen</h2><p class="m s">${txApoyo()}</p>${opsV(r)}${L.map(m => fila(W[m])).join('')}</div>
    ${L.map(m => `<button class="b" style="width:100%;margin-top:10px" data-a="ejDe" data-m="${m}">Ver ejercicios de ${m}</button>`).join('')}</div>`;
  },
  aj() {
    const F = (i, t, v, a, x = '') => `<button class="fa" data-a="${a}" ${x}><span class="ia">${icoA(i)}</span><b>${t}</b><span class="m s">${v}</span><svg class="ico" viewBox="0 0 24 24">${P.der}</svg></button>`, G = h => `<div class="pn ga">${h}</div>`, si = L => L.filter(Boolean).join(', ');
    const nS = Object.keys(S.ses).length, nP = Object.keys(S.pes).length;
    return cab('Ajustes', '', '', 'hoy') + `<div class="w">
    ${G(F('n', 'Entreno', aj('desc') ? `Descanso ${aj('dd') ? mmss(aj('dd')) : 'automático'}` : 'Sin descanso', 'hEnt') + F('son', 'Avisos del descanso', si([aj('son') && 'Sonido']) || 'Ninguno', 'hAvi'))}
    ${G(F('u', 'Unidades', lb() === lbP() ? lb() ? 'Libras' : 'Kilos' : `Gimnasio en ${U()}, tu peso en ${UP()}`, 'hUni') + F('gim', 'Mi gimnasio', esc(gim().n), 'gimn') + F('dis', 'Diseño del entreno', DIS[dis()][0], 'hDis') + F('col', 'Aspecto', `${TEMA[aj('tema')]}, ${COLO[aj('col')][0].toLowerCase()}`, 'hAsp'))}
    ${G(F('dat', 'Respaldo y Excel', '', 'hDat') + F('bor', 'Borrar registros', nS + nP ? pl(nS + nP, 'registro', 'registros') : 'Sin registros', 'borrar'))}
    ${G(F('n', 'Configuración inicial', 'Repetir', 'obAj') + (window.UT ? F('act', 'Buscar actualizaciones', '', 'actB') : '') + F('inf', 'Acerca de UrTrain', 'v' + VER, 'hInf'))}
    <p id="est" class="m s" style="text-align:center;padding-block:8px">${txtEstado()}</p></div>`;
  },
  hoy() {
    const a = activa(), R = ruts(), hs = sess().filter(s => s.f), L = lunes(Date.now()), hechos = new Set(hs.map(s => dkey(s.t))), ns = hs.filter(s => s.t >= L).length, O = recupera(), fi = a ? null : finHoy(), I = tarjetaI(), rec = hayDatos() ? tarjetaR(O) : '';
    const marca = `<div class="w"><div class="marca"><span><img src="marca.webp" width="300" height="128" alt="UrTrain"></span><p class="g">Your train, your progress</p><button class="b s" style="min-height:40px;padding:6px 11px;max-width:33%;line-height:1.15" data-a="gimn">${esc(gim().n)}</button><button class="ic" data-a="tab" data-v="aj" aria-label="Ajustes">${icoA('aj')}</button></div>`;
    const dc = datosSem(L), sem = !hs.length ? '' : `<div class="pn"><div class="row"><h2 class="t3 g">Esta semana</h2><b>${pl(ns, 'entreno', 'entrenos')}</b></div>${dc.cm ? `<p class="m s">Cardio: ${fmt(dc.cm)} min${dc.km ? `, ${fmt(dc.km)} km` : ''}</p>` : ''}<div class="dias">${['L','M','X','J','V','S','D'].map((d, i) => { const k = dkey(mas(L, i)); return `<span>${d}<i class="${hechos.has(k) ? 'ok' : ''} ${k === dkey(Date.now()) ? 'hoy' : ''}">${mas(L, i).getDate()}</i></span>`; }).join('')}</div><button class="b" style="width:100%;margin-top:14px" data-a="tab" data-v="sem">Ver resumen semanal</button></div>`;
    const car = `<button class="pn row" style="width:100%" data-a="cardio"><span class="ia">${icoA('car')}</span><span class="g"><h2 class="t3">${fi ? '¿Hiciste cardio?' : 'Registrar cardio'}</h2><span class="m s">Trotar, cuerda, bici, natación y más</span></span><span class="tag">Anotar</span></button>`;
    const La = mas(L, -7), nuevoRes = hs.some(s => s.t >= La && s.t < L) && S.cfg.vis?.s !== dkey(La) ? `<button class="pn row" style="width:100%" data-a="resAnt"><span class="g"><h2 class="t3">Tu resumen semanal está listo</h2><span class="m s">Del ${fecha(La)} al ${fecha(mas(La, 6))}</span></span><span class="tag">Ver</span></button>` : '';
    const cua = I && !hayDatos() && !pesos().length && !Object.keys(metS()).length && !metF().length ? '' : `<div class="bento">${cuadroPeso()}${cuadroRM()}${cuadrosM()}</div>`, F = r => E(r?.it.find(q => E(q.e).foto)?.e || 'Barbell_Squat');
    if (a) return marca + hero(F(a), esc(a.n), `Entreno abierto ${hace(a.t)}. ${enPau(a) ? 'El reloj está en pausa y sigue solo cuando anotes otra serie.' : 'Sigue donde quedaste.'}`, `<button class="b y big" data-a="abrir" data-id="${a.id}">Seguir entrenando</button>`, [pl(sEnt(a), 'serie anotada', 'series anotadas')]) + bandaD() + rec + car + sem + cua + '</div>' + otras(R, true);
    const p = rotP(), r = p ? R.find(q => q.id === p.q.r) : R[sigueR(R)];
    const arr = fi ? tarjetaF(fi) + (p || !r ? '' : tarjetaS(r)) : p && !r ? heroD(p) : !r ? hero(F(), 'Arma tu primera rutina', 'Créala desde cero o parte con un ejemplo y cámbiala a tu gusto.', '<button class="b y big" data-a="nuevaR">Crear mi rutina</button><button class="b" style="background:#ffffff26;color:#fff" data-a="tab" data-v="ejem">Ver rutinas de ejemplo</button>')
      : r.it.length ? hero(F(r), esc(r.n), esc(r.it.slice(0, 3).map(q => E(q.e).n).join(', ')) + (r.it.length > 3 ? ` y ${r.it.length - 3} más` : ''), `<button class="b y big" data-a="empezar" data-id="${r.id}">Entrenar</button>`, [p ? diaR(p) : 'La que sigue', pl(r.it.length, 'ejercicio', 'ejercicios'), pl(r.it.reduce((q, w) => q + w.n, 0), 'serie', 'series')], avisoR(r, R, O)) : hero(F(), esc(r.n), 'Todavía no tiene ejercicios.', `<button class="b y big" data-a="editR" data-id="${r.id}">Agregar ejercicios</button>`);
    return marca + arr + (p ? panelR(p) : '') + I + bandaD() + nuevoRes + rec + car + tarjetaE(estancados()) + sem + cua + '</div>' + otras(R.filter(q => q.id !== r?.id), !!fi);
  },
  peso() {
    const D = pesos(), u = D[D.length - 1], c = S.cfg.peso || {}, ob = estObj(u, c);
    const med = (a, b) => { const q = D.filter(p => p.t > Date.now() - a * 864e5 && p.t <= Date.now() - b * 864e5); return q.length ? q.reduce((s, p) => s + p.k, 0) / q.length : null; }, m7 = med(7, 0), v = D.filter(p => p.t >= Date.now() - 31 * 864e5)[0], d30 = v && u && v !== u ? u.k - v.k : null;
    return cab('Mi peso', '', '', 'hoy') + `<div class="w">
    <div class="pn lila" style="margin-top:0">${u ? `<p style="font-weight:700">${hace(u.t)[0].toUpperCase() + hace(u.t).slice(1)}</p><p class="enorme n">${pnP(u.k)} <small>${UP()}</small></p>` : '<h2>Anota tu primer peso</h2><p style="margin-top:6px">Con dos registros ya verás tu tendencia.</p>'}
      ${c.obj ? `<div style="margin-top:16px;display:grid;gap:8px"><div class="pro"><i style="width:${ob.p}%"></i></div><div class="row s" style="font-weight:700"><span class="g">${c.ini || u ? `Partiste en ${pnP(c.ini || D[0].k)} ${UP()}` : ''}</span><span>Objetivo ${pnP(c.obj)} ${UP()}</span></div><p>${ob.t}</p></div>` : ''}
      <button class="b" style="margin-top:14px;background:#ffffff26;color:inherit" data-a="objetivo">${c.obj ? 'Cambiar objetivo' : 'Poner peso objetivo'}</button></div>
    <div class="pn"><h2 class="t3" style="margin-bottom:12px">Registrar peso</h2><div class="peso"><button data-a="pasoP" data-d="-1" aria-label="Bajar 0,1">−<small>0,1</small></button><label><input id="pk" inputmode="decimal" autocomplete="off" placeholder="0" value="${u ? pnP(u.k) : ''}" aria-label="Peso corporal"><b>${UP()}</b></label><button data-a="pasoP" data-d="1" aria-label="Subir 0,1">+<small>0,1</small></button></div>
      <label class="s m" style="display:block;margin-block:12px">Fecha, si no es hoy<input id="pf" type="date" max="${iso(Date.now())}"></label><button class="b y big" data-a="guardaP">Guardar peso</button></div>
    ${D.length > 1 ? `<div class="st"><div class="pn"><span class="m s">Promedio de 7 días</span><b class="n">${m7 ? fmt(r1(m7 * facP())) + ' ' + UP() : 'Sin datos'}</b></div><div class="pn"><span class="m s">Cambio en 30 días</span><b class="n">${d30 == null ? 'Sin datos' : (d30 > 0 ? '+' : d30 < 0 ? '−' : '') + fmt(r1(Math.abs(d30) * facP())) + ' ' + UP()}</b></div></div>
    <div class="pn"><h2 class="t3" style="margin-bottom:10px">Tendencia</h2><div class="ops r3">${[[30, '30 días'], [90, '90 días'], [0, 'Todo']].map(([n, t]) => `<button data-a="rangoP" data-n="${n}" aria-pressed="${(ui.rp ?? 90) === n}">${t}</button>`).join('')}</div><div id="gpeso"></div></div>` : ''}
    ${D.length ? `<div class="sec"><h2>Registros</h2>${D.slice().reverse().slice(0, ui.mp || 14).map(p => `<div class="li row"><span class="g m">${fecha(p.t)}</span><b class="n">${pnP(p.k)} ${UP()}</b>${ic('x', 'borraP', `data-id="${p.id}"`, 'Borrar registro')}</div>`).join('')}${D.length > (ui.mp || 14) ? '<button class="b" data-a="masP">Ver más</button>' : ''}</div>` : ''}
    <p class="m s" style="padding-block:14px">El peso sube y baja de un día a otro por agua y comida. Compara promedios, medidos a la misma hora.</p></div>`;
  },
  rm() {
    const M = mejores(), m0 = elegRM(), pw = lb() ? 5 : 2.5, q = ui.rm ||= {w: m0 ? vis(m0.q.w) : lb() ? 135 : 60, r: m0?.q.r || 8, e: m0?.x.id || '', p: 100};
    return cab('Calculadora 1RM', 'Tu 1RM es lo máximo que levantarías una sola vez.', '', 'hoy') + `<div class="w">
    <div class="pn" style="margin-top:0;display:grid;gap:14px">${M.length ? `${campo('rme', 'Partir desde mi mejor serie', q.e)}${q.e ? `<button class="sw" role="switch" aria-checked="${aj('rmE') === q.e}" data-a="fijaRM"><span class="g"><b>Mostrar este en Inicio</b><span class="m s">${aj('rmE') ? 'Si lo apagas, sale el que más entrenas' : `Ahora sale el que más entrenas${m0.x.id === q.e ? ', que es este' : ''}`}</span></span><i></i></button>` : ''}` : ''}
      <div><h2 class="t3">Peso levantado</h2><div class="peso"><button data-a="rmP" data-k="w" data-d="-${pw}" aria-label="Bajar ${fmt(pw)}">−<small>${fmt(pw)}</small></button><label><input id="rmw" inputmode="decimal" autocomplete="off" data-n="rmw" value="${fmt(q.w)}" aria-label="Peso"><b>${U()}</b></label><button data-a="rmP" data-k="w" data-d="${pw}" aria-label="Subir ${fmt(pw)}">+<small>${fmt(pw)}</small></button></div></div>
      <div><h2 class="t3">Repeticiones hasta no poder más</h2><div class="peso"><button data-a="rmP" data-k="r" data-d="-1" aria-label="1 repetición menos">−<small>1</small></button><label><input id="rmr" inputmode="numeric" autocomplete="off" data-n="rmr" value="${q.r}" aria-label="Repeticiones"><b>reps</b></label><button data-a="rmP" data-k="r" data-d="1" aria-label="1 repetición más">+<small>1</small></button></div></div></div>
    <div id="rmo">${salidaRM()}</div></div>`;
  },
  rut() {
    const R = ruts(), o = ui.oR && R.length > 1, p = rotP();
    return cab('Mis rutinas', !R.length ? 'Todavía no tienes rutinas.' : o ? (p ? '' : 'El orden define cuál sigue. ') + 'Muévelas con las flechas.' : '', R.length ? '' : '<button class="b y big" data-a="nuevaR">Crear rutina</button>', '', o ? '<button class="b" data-a="ordR">Listo</button>' : R.length ? `<button class="ic mr" data-a="nuevaR" aria-label="Crear rutina"><svg viewBox="0 0 24 24">${P.mas}</svg></button>` : '') + `<div class="w">${R.length && !o ? `<div class="pn" style="margin-top:0"><button class="sw" style="min-height:44px" role="switch" aria-checked="${!!p}" data-a="rotT"><span class="g"><h2 class="t3">Rotación</h2><span class="m s">${p ? `${diaR(p)}. ${p.man ? 'Toca' : 'Hoy toca'} ${esc(nomQ2(p.q))}` : 'Ordena rutinas y descansos en un ciclo, y te digo qué toca cada día'}</span></span><i></i></button>${p ? `${tiraR(p)}<button class="b" style="width:100%;margin-top:14px" data-a="tab" data-v="rot">Editar rotación</button>` : ''}</div>` : ''}${R.map((r, i) => { const n = r.it.length, tx = `<h2 class="t3">${esc(r.n)}</h2><span class="${n ? '' : 'm '}s">${n ? datoR(r.it) : 'Sin ejercicios. Toca para agregarlos'}</span>`;
      return o ? `<div class="li row"><div class="g rr">${tx}</div>${ic('up', 'moverR', `data-id="${r.id}" data-d="-1" ${i ? '' : 'disabled'}`, `Subir ${esc(r.n)}`)}${ic('dn', 'moverR', `data-id="${r.id}" data-d="1" ${i < R.length - 1 ? '' : 'disabled'}`, `Bajar ${esc(r.n)}`)}</div>` : `<div class="li row" data-id="${r.id}"><button class="row g" data-a="editR" data-id="${r.id}"><span class="g rr">${tx}</span>${chicaF(musR(r.it).w)}</button>${tres('menuR', `data-id="${r.id}"`, `Opciones de ${esc(r.n)}`)}</div>`; }).join('')}${o ? '' : `<button class="pn row" style="width:100%;margin-top:22px" data-a="tab" data-v="ejem"><span class="g"><h2 class="t3">Rutinas de ejemplo</h2><span class="m s">Para mirar y agregar a tu lista</span></span><svg class="ico m" viewBox="0 0 24 24">${P.der}</svg></button>`}</div>`;
  },
  rot() {
    const p = rotP(); if (!p) { ui.v = 'rut'; return V.rut(); }
    return cab('Rotación', 'Arrastra para ordenar. Toca un día para cambiarlo.', '', 'rut') + `<div class="w"><div id="rol">${p.L.map((q, i) => `<div class="rl ${q.r ? '' : 'de'} ${i === p.i ? 'ho' : ''}" data-i="${i}"><button class="row g" data-a="rotD" data-k="${esc(q.k)}"><span class="no">${i + 1}</span><span class="g t"><b>${esc(nomQ(q))}</b>${i === p.i ? `<span class="s">${p.man ? 'Mañana' : 'Hoy'}</span>` : ''}</span>${figQ(q)}</button><button class="asa" data-a="rotD" data-k="${esc(q.k)}" aria-label="Mover ${esc(nomQ2(q))}, día ${i + 1}"><svg viewBox="0 0 24 24">${P.asa}</svg></button></div>`).join('')}</div>
    <div class="dos"><button class="b" data-a="rotE">+ Rutina</button><button class="b" data-a="rotE" data-r="0">+ Descanso</button></div><p class="m s" style="padding:14px 4px">${p.L.length > 1 ? `Después del día ${p.L.length} vuelve al 1. ` : ''}Avanza cuando terminas un entreno: si faltas un día, te espera. Los descansos pasan solos.</p></div>`;
  },
  ejem() {
    return cab('Rutinas de ejemplo', 'Toca una para verla antes de agregarla.', '', 'rut') + `<div class="w">${PLANT.map((p, i) => `<div class="pn"><button class="pla" data-a="verP" data-i="${i}"><span class="row"><h2 class="t3 g">${p.n}</h2><span class="m s">${p.d}</span></span><span class="tri${p.r.length > 3 ? ' x4' : ''}">${p.r.map(([n, l]) => `<span>${chicaF(musR(itP(l)).w)}${n}</span>`).join('')}</span></button>${deP(p).length ? `<div class="row"><b class="g ya">Ya está en tu lista</b><button class="b" data-a="quitaP" data-i="${i}">Quitar</button></div>` : `<button class="b" style="width:100%" data-a="usarP" data-i="${i}">Agregar</button>`}</div>`).join('')}</div>`;
  },
  edit() {
    const r = S.rut[ui.rid]; if (!r) { ui.v = 'rut'; return V.rut(); }
    return `<div class="w"><h1 class="vo">Editar rutina</h1><div class="row" style="padding-block:12px">${ic('izq', 'tab', 'data-v="rut"', 'Volver a mis rutinas')}<input id="rn" class="g" data-c="nomR" value="${esc(r.n)}" aria-label="Nombre de la rutina" placeholder="Nombre de la rutina" style="font-size:calc(22px*var(--f));font-weight:800;font-stretch:80%"></div>
    ${r.it.length ? '' : `<p class="m" style="padding-block:20px">Agrega ejercicios del catálogo. Después ajustas series, repeticiones${conR() ? ', RIR' : ''} y descanso de cada uno.</p>`}
    ${r.it.map((q, i) => { const x = E(q.e), f = (k, l, v, o = '') => `<label>${l}<input ${o} id="p${i}${k}" inputmode="numeric" data-c="par" data-i="${i}" data-k="${k}" value="${v}"></label>`; return `<div class="li"><div class="row"><button class="card g" data-a="ver" data-id="${esc(q.e)}">${foto(x)}<span class="g"><h2 class="t3">${esc(x.n)}</h2><span class="m s">${PAT[x.p] || ''}</span></span></button></div>
      <div class="par" style="margin-top:10px;grid-template-columns:${x.u ? 'minmax(0,1fr) minmax(0,1.35fr) repeat(2,minmax(0,1fr))' : `repeat(${conR() ? 5 : 4},minmax(0,1fr))`}">${f('n', 'Series', q.n)}${f('a', x.u === 'min' ? 'Minutos' : x.u ? 'Segundos' : 'Reps', q.a)}${f('b', 'Hasta', q.b > q.a ? q.b : '', 'placeholder="–" aria-label="Hasta, opcional"')}${x.u || !conR() ? '' : f('i', 'RIR', q.i)}<label>Pausa<button class="pau n" data-a="pausa" data-i="${i}" aria-label="Descanso, ${mmss(q.d)}">${mmss(q.d)}</button></label></div><p class="m s" id="p${i}t" style="margin-top:8px"${regla(q) ? '' : ' hidden'}>${regla(q)}</p>${conZ(x) ? opZ(q.z ?? 1, 'zR', `data-i="${i}"`) : ''}
      <div class="row" style="margin-top:8px;flex-wrap:wrap;justify-content:space-between"><div class="row">${ic('up', 'moverE', `data-i="${i}" data-d="-1" ${i ? '' : 'disabled'}`, 'Subir')}${ic('dn', 'moverE', `data-i="${i}" data-d="1" ${i < r.it.length - 1 ? '' : 'disabled'}`, 'Bajar')}</div><div class="row"><button class="b" data-a="pick" data-k="cambR" data-i="${i}">Cambiar</button><button class="b" data-a="quitaE" data-i="${i}">Quitar</button></div></div></div>${i < r.it.length - 1 ? `<button class="ss" data-a="ssR" data-i="${i}" aria-pressed="${junto(r.it, i)}">${junto(r.it, i) ? 'En superserie. Separar' : 'Unir en superserie'}</button>` : ''}`; }).join('')}
    <div class="blk"><button class="b r big" data-a="pick" data-k="addR">Agregar ejercicios</button>${r.it.length ? `<button class="b y big" data-a="empezar" data-id="${ui.rid}">Entrenar esta rutina</button>` : ''}<div class="row"><button class="b g" data-a="dupR">Duplicar</button><button class="b g" data-a="borraR">Borrar rutina</button></div></div>
    <p class="m s" style="margin-top:14px">"Hasta" es opcional: déjalo vacío si prefieres una sola meta. ${conR() ? 'RIR son las repeticiones que te quedaban antes de no poder más. RIR\u00a02 significa parar cuando aún podías hacer dos. Si no lo usas, apágalo en Ajustes, Entreno. ' : ''}En una superserie alternas los ejercicios unidos y descansas al final de cada vuelta.</p></div>`;
  },
  ej() { return cab('Ejercicios', `${todos().length} ejercicios con técnica y patrón de movimiento.`, '<button class="b y" data-a="nuevoE">Agregar uno que falta</button>') + buscador(); },
  pick() { const k = ui.pick.k; return `<div class="w"><div class="row" style="padding-top:12px">${ic('izq', 'volverPick', '', 'Volver')}<h1 class="t2 g">${k[0] === 'a' ? 'Agregar ejercicios' : 'Cambiar ejercicio'}</h1>${k === 'addR' ? '<button class="b y" data-a="volverPick">Listo</button>' : ''}</div></div>` + buscador(); },
  ses() {
    const s = S.ses[ui.sid]; if (!s) { ui.v = 'hoy'; return V.hoy(); }
    const sal = s.f ? ic('izq', 'mini', '', 'Volver') : ic('min', 'mini', '', 'Minimizar entreno'), arr = q => `<div class="w cs"><div class="row">${sal}<h1 class="g">${esc(s.n)}</h1><button class="tx" data-a="terminar">${s.f ? 'Listo' : q ? 'Terminar' : 'Cerrar'}</button></div>`;
    if (!s.it.length) { pieH = '<button class="b y big" data-a="pick" data-k="addS">Agregar ejercicio</button>'; return `${arr(0)}<p class="m" style="padding-block:12px">Elige tu primer ejercicio.</p></div>`; }
    ui.i = Math.min(ui.i || 0, s.it.length - 1);
    const it = s.it[ui.i], x = E(it.e), ant = anterior(it.e, s.t, ui.sid), sg = s.d ? descSug(x, ant) : sugiere(x, it, ant), GR = grupo(s.it, ui.i), ed = prep(s, it, x, ant, (aj('sug') || s.d) && sg ? sg : ant && pideP(x) ? {w: visE(x, ant.s[Math.min(it.s.length, ant.s.length - 1)].w)} : null), listo = it.s.length >= it.n && ed.k === it.s.length && !ui.extra, sig = s.it.findIndex((q, i) => i > ui.i && q.s.length < q.n), xs = estancados().find(o => o.x.id === it.e), prox = sig >= 0 ? sig : s.it.findIndex((q, i) => i !== ui.i && q.s.length < q.n);
    const vj = ed.k < it.s.length, nS = Math.max(it.n, it.s.length, listo ? 0 : ed.k + 1);
    ULT = ant && {n: ant.s.length, q: ant.s[ed.k], de: !!s.d}; const tabla = enT(x), masB = (d, l) => `data-i="${ui.i}" data-n="${nS}" data-d="${d}" ${l ? 'disabled' : ''}`;
    pieH = listo ? prox >= 0 ? `<button class="b y big" data-a="irE" data-i="${prox}">Siguiente: ${esc(E(s.it[prox].e).n)}</button>` : `<button class="b y big" data-a="terminar">${s.f ? 'Listo' : 'Terminar entreno'}</button>` : vj ? tabla ? '' : `<div class="row">${edB}<button class="b y" data-a="cancS">Listo</button></div>` : tabla ? '' : '<button class="b y big" data-a="hecha">Serie hecha</button>';
    return `${arr(1)}
      <div class="chips" id="chips">${s.it.map((q, i) => { const h = q.s.length >= q.n, n = esc(E(q.e).n); return `<button data-a="irE" data-i="${i}" class="${h ? 'hecho' : ''}" style="--p:${Math.min(100, Math.round(q.s.length / q.n * 100))}%" ${i === ui.i ? 'aria-current="true"' : ''} ${junto(s.it, i) ? 'data-j="1"' : ''} aria-label="${i + 1}. ${n}, ${q.s.length} de ${pl(q.n, 'serie', 'series')}">${foto(E(q.e))}<b>${h ? `<svg viewBox="0 0 24 24">${P.ok}</svg>` : i + 1}</b></button>`; }).join('')}<button class="mas" data-a="pick" data-k="addS" aria-label="Agregar ejercicio">${MA}</button></div></div>
    <div class="w en2"><div class="row ej1"><button data-a="ver" data-id="${esc(it.e)}" class="card g">${viva(x, 'th')}<span class="g"><h2>${esc(x.n)}</h2><span class="s vt">Ver técnica</span></span></button>${tres('menuS', '', `Opciones de ${esc(x.n)}`)}</div>
    ${GR.length > 1 ? `<p class="tag" style="margin-top:12px;border-radius:12px">Superserie con ${esc(yLista(GR.filter(k => k !== ui.i).map(k => E(s.it[k].e).n)))}</p>` : ''}${it.o ? `<button class="nt s" data-a="notaS"><span class="m">Nota:</span> ${esc(it.o)}</button>` : ''}
    ${tabla ? '' : `<div class="row sg"><b class="n g">${listo ? pl(it.s.length, 'serie hecha', 'series hechas') : `Serie ${ed.k + 1} de ${nS}`}</b>${nS > 1 && nS < 9 ? `<span class="tra" aria-hidden="true">${Array.from({length: nS}, (_, k) => `<i class="${k < it.s.length ? 'h' : k === ed.k && !listo ? 'a' : ''}"></i>`).join('')}</span>` : ''}${s.f ? '' : `<span class="row" role="group" aria-label="Series de hoy">${ic('me', 'masS', masB(-1, nS <= Math.max(1, it.s.length)), 'Quitar una serie')}${ic('mas', 'masS', masB(1, nS >= 20), 'Agregar una serie')}</span>`}</div>`}
    <p class="mt">${metaL(x, it)}.${ant ? '' : ' Primera vez que registras este ejercicio.'}${sg && !s.f && (aj('sug') || s.d) ? ` <span>${sg.c || sg.t}</span>` : ''}</p>${xs && !s.f && !s.d ? `<button class="vt xs" data-a="est" data-id="${esc(it.e)}">${pl(xs.sem, 'semana', 'semanas')} sin avanzar. Ver qué hacer</button>` : ''}
    <div id="cal">${listo ? '' : calH()}</div>
    ${tabla ? cuadroW(x, ed, 'hb') + tablaS(s, it, x, ed, {listo, vj, nS, masB, ant}) : listo ? '<div class="blk"><button class="b" data-a="extra">Hacer otra serie</button></div>' : `${cuadroW(x, ed, 'sb')}${ulti(x, ed, 'ulc')}
    ${pideP(x) ? `<div class="peso pz"><button data-a="paso" data-d="-1"><span class="vo">Bajar peso</span>${ME}<small id="pasm">${salto(x, ed.w, -1)}</small></button><label>${inW(x, ed)}<b>${x.e === 'banda' ? 'nivel' : U()}</b></label><button data-a="paso" data-d="1"><span class="vo">Subir peso</span>${MA}<small id="pasp">${salto(x, ed.w, 1)}</small></button></div>` : ''}
    ${cuenta(x, ed)}${pideP(x) || !conZ(x) ? '' : opZ(ed.z, 'zS')}
    ${pideP(x) && conR() && !x.u ? `<div class="row rie"><span class="m">RIR</span>${opR(ed)}</div>${notaR(ed)}` : ''}`}
    ${!tabla && it.s.length ? `<div class="sho"><h3>Series de hoy</h3>${it.s.map((q, i) => `<button class="row n" data-a="edS" data-k="${i}"><span class="m">${i + 1}</span><b class="g">${serieT(x, q)}</b>${difC(x, ant?.s[i], q, s.d, 1)}<span class="vt">Editar</span></button>`).join('')}</div>` : ''}</div>`;
  },
  pro() {
    const hs = sess().filter(s => s.f); if (!hs.length) return cab('Tu progreso', 'Aquí verás tus marcas, las series por músculo y el historial cuando termines tu primer entreno.', '<button class="b y big" data-a="tab" data-v="hoy">Ir a entrenar</button>') + `<div class="w sec">${pie()}</div>`;
    const cu = vecesE();
    const ids = Object.keys(cu).sort((a, b) => cu[b] - cu[a]); if (!ids.includes(ui.pe)) ui.pe = ids[0];
    return cab('Tu progreso') + `<div class="w">${tarjetasP(hs)}${tarjetaV(hs)}${calendario(hs)}${semanas(hs)}${actividad(hs)}${pesoP()}
    ${ids.length ? `<div class="sec"><h2>Avance por ejercicio</h2>${campo('pe', 'Ejercicio', ui.pe)}<div class="pn" id="graf"></div></div>` : ''}
    ${tarjetaE(estancados())}<button class="pn row" style="width:100%" data-a="metas" data-k="p"><span class="g"><h2 class="t3">Mis PR y metas</h2><span class="m s">Pesos más altos, series por músculo y fuerza</span></span><span class="tag">Ver</span></button><button class="pn row" style="width:100%" data-a="tab" data-v="sem"><span class="g"><h2 class="t3">Resumen semanal</h2><span class="m s">Series por músculo, récords y lo que te falta</span></span><span class="tag">Ver</span></button>
    <div class="sec"><h2>Historial</h2>${hs.slice(0, ui.mas || 12).map(s => `<button class="li row" style="width:100%" data-a="verS" data-id="${s.id}"><span class="g"><h3>${esc(s.n)}</h3><span class="m s">${fecha(s.t)}, ${datoS(s)}</span></span><span class="n">${fmt(Math.round(dura(s)))} min</span></button>`).join('')}${hs.length > (ui.mas || 12) ? '<button class="b" style="margin-top:12px" data-a="mas">Ver más</button>' : ''}</div>${pie()}</div>`;
  }
};
/* cuántas series tiene un ejercicio hoy */
const cuantas = (i, n, h) => `<div class="cua" role="group" aria-label="Series de hoy"><button data-a="masS" data-i="${i}" data-n="${n}" data-d="-1" ${n <= Math.max(1, h) ? 'disabled' : ''} aria-label="Quitar una serie">−</button><span><b class="n">${n}</b><small>${n === 1 ? 'serie' : 'series'}</small></span><button data-a="masS" data-i="${i}" data-n="${n}" data-d="1" ${n >= 20 ? 'disabled' : ''} aria-label="Agregar una serie">+</button></div>`;
const pie = () => `<button class="pn row" style="width:100%;margin-top:24px" data-a="tab" data-v="aj"><span class="g"><h2 class="t3">Ajustes y datos</h2><span class="m s">Respaldo, Excel, unidades y borrar registros</span></span><span class="tag">Abrir</span></button>`;
const LICE = ['UrTrain © 2026 Ricardo Contreras (Ricks). Todos los derechos reservados.', 'Puedes descargar y usar UrTrain gratis para fines personales.', 'Sin permiso escrito del autor no puedes copiar, modificar, redistribuir ni vender la app, su código, su diseño o sus textos, ni usar su nombre o logo.', 'Los componentes de terceros mantienen sus propias licencias, indicadas en los créditos.', 'La app se entrega "tal cual", sin garantías.'];
const CRED = `Animaciones 3D hechas para UrTrain. El cuerpo parte de la malla de MakeHuman (dominio público, CC0) y se dibuja con three.js (licencia MIT). Caminar, correr y nadar salen de capturas de movimiento de personas reales de mocap.cs.cmu.edu (Universidad Carnegie Mellon, con fondos de la NSF, EIA-0196217). Figura muscular: react-native-body-highlighter, © ELABBASSI Hicham, licencia MIT. La técnica es una guía general; si algo te duele, para y consulta a un profesional.`;
const otras = (R, a) => `<div class="w sec">${R.length ? `<h2>${a ? 'Tus rutinas' : 'O entrena otra'}</h2>${R.map(r => { const u = sess().find(s => s.f && s.r === r.id); return `<button class="li row" style="width:100%" data-a="${r.it.length ? 'empezar' : 'editR'}" data-id="${r.id}"><span class="g"><h3>${esc(r.n)}</h3><span class="m s">${pl(r.it.length, 'ejercicio', 'ejercicios')}, ${u ? hace(u.t) : 'aún sin hacer'}</span></span><span class="tag">Entrenar</span></button>`; }).join('')}` : ''}<button class="b" style="margin-top:16px" data-a="libre">Entreno libre, sin rutina</button></div>`;
const pasoR = x => x.u === 'seg' && !(x.r?.[1] <= 20) ? 5 : 1;
/* contador de repeticiones o tiempo: parte vacío y el primer toque usa la marca anterior o el mínimo de la meta */
/* ---------- los dos diseños para anotar series ----------
   Tabla: todas las series juntas; la que toca lleva los botones y el círculo la marca. Enfoque: una serie a la vez, con el botón abajo.
   Los dos usan los mismos campos (#pw, #pr) y las mismas acciones. El cardio va siempre como Enfoque: es una sola serie, con distancia e intensidad */
const DIS = {tabla: ['Tabla', 'Todas las series'], enfoque: ['Enfoque', 'Una serie a la vez']}, dis = () => DIS[aj('dis')] ? aj('dis') : 'tabla', enT = x => dis() === 'tabla' && x.u !== 'min';
const ME = '<svg class="mym" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.500 8h11"/></svg>', MA = '<svg class="mym" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.500 8h11M8 2.500v11"/></svg>', PAL = `<svg viewBox="0 0 24 24" aria-hidden="true">${P.ok}</svg>`;
const edB = '<span class="m s g">Se guarda sola</span><button class="ad q" data-a="borraS">Borrar serie</button>';
const sinP = v => v == null ? '' : fmt(v).replace(/\./g, ''), inW = (x, ed) => `<input id="pw" inputmode="decimal" autocomplete="off" data-n="w" value="${sinP(ed.w)}" aria-label="${x.e === 'banda' ? 'Nivel' : 'Peso'}">`, inR = (x, ed) => `<input id="pr" inputmode="${x.u ? 'decimal' : 'numeric'}" autocomplete="off" data-n="r" placeholder="–" value="${sinP(ed.r)}" aria-label="${x.u ? 'Tiempo' : 'Repeticiones que hiciste'}">`;
const cuadroW = (x, ed, c) => !pideP(x) ? '' : `<div class="${['corporal', 'banda'].includes(x.e) ? 'sc' : c}">${['corporal', 'banda'].includes(x.e) ? '' : `<div id="dib">${dibujo(x, ed.w)}</div>`}<p id="carga">${textoCarga(x, ed.w)}</p></div>`;
const opR = ed => `<div class="ops r5 g">${[0,1,2,3,4].map(r => `<button data-a="rir" data-r="${r}" aria-pressed="${r === ed.i}" aria-label="RIR ${r === 4 ? '4 o más' : r}, ${RIRC[r]}">${r === 4 ? '4+' : r}</button>`).join('')}</div>`;
const notaR = ed => `<p id="rirt" class="nr">${ed.i == null ? usoR() ? '' : RIRN : RIRT[ed.i]}</p>${usoR() ? '' : '<button class="vt xs" data-a="sinR">No uso RIR, no preguntar más</button>'}`;
/* ---------- la última sesión, serie con serie ----------
   dif: qué cambia entre la serie de la última vez (q, en kilos) y la de ahora (w en la unidad elegida, r): [1 mejor, 0 igual, -1 menos; en largo; en corto; si es por el peso] */
let ULT = null; const FLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5.500 11.500 12 5l6.500 6.500"/></svg>', REL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.600-5.900M4 4v4.500h4.500M12 8v4.500l3 2"/></svg>';
function dif(x, q, w, r) {
  if (!q || r == null || x.u === 'min') return null; const dw = pideP(x) ? Math.round((w - visE(x, q.w)) * 100) / 100 : 0, dr = Math.round((r - q.r) * 100) / 100, si = v => v > 0 ? '+' : '−', a = fmt(Math.abs(dw)), n = Math.abs(dr);
  if (Math.abs(dw) > .01) return [Math.sign(dw) * (x.asist ? -1 : 1), `${x.e === 'banda' ? pl(Math.abs(dw), 'nivel', 'niveles') : `${a} ${U()}`} ${dw > 0 ? 'más' : 'menos'}${x.asist ? ' de ayuda' : ''}`, si(dw) + a, 1];
  return dr ? [Math.sign(dr), `${x.u ? `${fmt(n)} ${x.u}` : pl(n, 'rep', 'reps')} ${dr > 0 ? 'más' : 'menos'}`, si(dr) + fmt(n), 0] : [0, 'Igual que la última', '', 0];
}
const difH = (x, ed) => { const d = ULT && !ULT.de && dif(x, ULT.q, ed.w, ed.r); return !d ? '' : d[0] > 0 ? `<b class="up">${FLE}${d[1]}</b>` : d[1]; };
const difC = (x, q, h, de, l) => { const d = q && !de && dif(x, q, visE(x, h.w), h.r); return d && d[0] ? `<small class="dc${d[0] > 0 ? ' up' : ''}">${l ? d[1] : d[2]}</small>` : ''; };
const ulti = (x, ed, c) => !ULT ? '' : `<div class="ul ${c}">${REL}<span>${ULT.q ? `Última sesión <b>${serieT(x, {...ULT.q, i: null})}</b>` : `La última sesión hiciste ${pl(ULT.n, 'serie', 'series')}`}</span><span id="dif">${difH(x, ed)}</span></div>`;
function tablaS(s, it, x, ed, {listo, vj, nS, masB, ant}) {
  const cR = !x.u && conR(), cW = pideP(x), W = q => x.e === 'banda' ? fmt(q.w) : pn(q.w), pen = it.s.length, u = vj ? it.s[pen - 1] : null, fw = u ? W(u) : fmt(ed.w), fr = fmt((u ? u.r : ed.r) ?? ed.base);
  const cel = (w, r, i, p = '', q, a) => { const d = q ? difC(x, a, q, s.d) : '', m = d && dif(x, a, visE(x, q.w), q.r)[3]; return (cW ? `<span class="v"${p && ' data-p="w"'}>${w}${m ? d : ''}</span>` : '') + `<span class="v"${p && ' data-p="r"'}>${r}${m ? '' : d}</span>` + (cR ? `<span class="v">${i}</span>` : ''); }, num = k => `<span class="no">${k + 1}</span>`;
  const dv = (k, q) => { const d = !s.d && dif(x, ant?.s[k], visE(x, q.w), q.r); return d && d[0] ? `, ${d[1]} que la última sesión` : ''; };
  const fila = k => {
    const h = k < pen, q = it.s[k];
    if (k === ed.k && !listo) return `<div class="f ac" id="fs${k}"><div class="fe">${num(k)}${cW ? `<div class="v pas"><button data-a="paso" data-d="-1" aria-label="Bajar peso">${ME}</button><label>${inW(x, ed)}</label><button data-a="paso" data-d="1" aria-label="Subir peso">${MA}</button></div>` : ''}<div class="v pas"><button data-a="pasoT" data-d="-1" aria-label="${pasoR(x)} menos">${ME}</button><label id="prl">${inR(x, ed)}</label><button data-a="pasoT" data-d="1" aria-label="${pasoR(x)} más">${MA}</button></div>${cR ? `<button class="v${ed.i == null ? ' va' : ''}" data-a="rirA" aria-expanded="${ui.ra === ed.key}" aria-label="RIR${ed.i == null ? ', elegir' : ` ${ed.i}`}">${ed.i == null ? 'RIR' : ed.i > 3 ? '4+' : ed.i}</button>` : ''}</div><button id="kk${k}" class="kk${h ? ' ok' : ''}" data-a="${h ? 'cancS' : 'hecha'}" aria-label="${h ? `Listo con la serie ${k + 1}` : `Marcar la serie ${k + 1} como hecha`}"><i>${PAL}</i></button></div>${ulti(x, ed, 'bajo')}${cR && ui.ra === ed.key ? `<div class="blk rib">${opR(ed)}${notaR(ed)}</div>` : ''}${h ? `<div class="row edb">${edB}</div>` : ''}`;
    if (h) return `<div class="f" id="fs${k}"><button class="fe" data-a="edS" data-k="${k}"><span class="vo">Serie ${k + 1}: ${serieT(x, q)}${dv(k, q)}. Editar</span>${(num(k) + cel(W(q), fmt(q.r), q.i == null ? '' : q.i > 3 ? '4+' : q.i, '', q, ant?.s[k])).replace(/<span /g, '<span aria-hidden="true" ')}</button><button id="kk${k}" class="kk ok" data-a="desm" data-k="${k}" aria-label="Desmarcar la serie ${k + 1}"><i>${PAL}</i></button></div>`;
    return `<div class="f pe" id="fs${k}"><div class="fe">${num(k)}${cel(fw, fr, '', 1)}</div><button id="kk${k}" class="kk" data-a="pend" aria-label="Serie ${k + 1}, pendiente"><i>${PAL}</i></button></div>`;
  };
  return `<div class="tb${cR ? '' : ' sr'}${cW ? '' : ' sw0'}"><div class="f h" aria-hidden="true"><div class="fe"><span></span>${cW ? `<span>${x.e === 'banda' ? 'Nivel' : `${x.asist ? 'Ayuda' : x.e === 'corporal' ? 'Lastre' : 'Peso'} (${U()})`}</span>` : ''}<span>${x.u ? 'Segundos' : 'Reps'}</span>${cR ? '<span>RIR</span>' : ''}</div></div>${Array.from({length: nS}, (_, k) => fila(k)).join('')}</div>
    ${vj || (s.f && !listo) ? '' : `<div class="row adf"><button class="ad" ${s.f ? 'data-a="extra"' : `data-a="masS" ${masB(1, nS >= 20)}`}>${MA}Agregar serie</button><span class="g"></span>${s.f || nS <= Math.max(1, pen) ? '' : `<button class="ad q" data-a="masS" ${masB(-1)}>Quitar una</button>`}</div>`}`;
}
const cuenta = (x, ed) => `<div class="peso pz"><button data-a="pasoT" data-d="-1" aria-label="${pasoR(x)} menos">${ME}<small>${pasoR(x)}</small></button><label id="prl">${inR(x, ed)}<b>${x.u || 'reps'}</b></label><button data-a="pasoT" data-d="1" aria-label="${pasoR(x)} más">${MA}<small>${pasoR(x)}</small></button></div>${conKm(x) ? `<label style="display:block;margin-top:14px">Distancia en km (opcional)<input id="pkm" inputmode="decimal" autocomplete="off" placeholder="5" value="${itA().s[ed.k]?.km ? fmt(itA().s[ed.k].km) : ''}"></label>` : ''}`;

/* ---------- aviso de versión nueva (solo en el APK) ---------- */
const REPO = 'ItzRicks/urtrain'; let actu = null; // actu: lo que se encontró y todavía no se muestra
const verN = t => (String(t).match(/\d+(\.\d+)*/) || ['0'])[0].split('.').map(Number);
const masNueva = (a, b) => { const x = verN(a), y = verN(b); for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; }; // por números: 0.10 es mayor que 0.9
async function buscaAct(aMano) {
  if (!window.UT) return; const hoy = dkey(Date.now()); if (!aMano) try { if (+localStorage.getItem('uract') === hoy) return; } catch {}
  let r; const c = new AbortController(), t = setTimeout(() => c.abort(), 12000);
  try {
    const q = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {signal: c.signal, cache: 'no-store'}); try { localStorage.setItem('uract', hoy); } catch {}
    if (q.status === 404) return aMano && aviso('Todavía no hay versiones publicadas'); if (!q.ok) throw 0; r = await q.json();
  } catch { return aMano && aviso('No se pudo revisar. Conéctate a internet e intenta de nuevo.'); } finally { clearTimeout(t); }
  if (!masNueva(r.tag_name, VERN)) return aMano && aviso(`Ya tienes la última versión, la ${VER}`);
  const ok = u => typeof u === 'string' && u.startsWith(`https://github.com/${REPO}/releases/`), k = (Array.isArray(r.assets) ? r.assets : []).find(x => /\.apk$/i.test(x?.name || '') && ok(x.browser_download_url));
  actu = {v: verN(r.tag_name).join('.'), n: String(r.body || '').slice(0, 4000), u: k ? k.browser_download_url : ok(r.html_url) ? r.html_url : ''}; if (!actu.u) { actu = null; return aMano && aviso('Esa versión no tiene el archivo para instalar'); } ofrece(aMano);
}
/* las novedades vienen de GitHub: se muestran como texto, con sus viñetas */
const noved = t => { let L = [], h = ''; const cie = () => { if (L.length) h += `<ul>${L.map(q => `<li>${q}</li>`).join('')}</ul>`; L = []; }, tx = q => esc(q.replace(/[*_`]{1,3}|^#+\s*/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim()); for (const q of t.split(/\r?\n/)) { if (/^\s*([-*+]|\d+[.)])\s+/.test(q)) L.push(tx(q.replace(/^\s*([-*+]|\d+[.)])\s+/, ''))); else { cie(); if (q.trim()) h += /^#/.test(q) ? `<b>${tx(q)}</b>` : `<p>${tx(q)}</p>`; } } cie(); return h; };
function ofrece(ya) { if (!actu || (!ya && Date.now() - (finHoy()?.f || 0) < 6e4) || (!ya && (actu.vis || activa() || ui.v !== 'hoy' || $('#sheet.on')))) return; if (!ya && $('#toast.on')) return setTimeout(ofrece, 4000); const a = actu; a.vis = 1; hoja(`${tit(`UrTrain ${esc(a.v)} está lista`)}<div class="nov">${noved(a.n) || '<p>Mejoras y correcciones.</p>'}</div><p class="m s">Se instala encima de la que tienes y conserva tus datos.</p><button class="b y big" data-a="actD">Descargar</button><button class="b" data-a="actN">Después</button>`); }

/* ---------- gráficos de progreso ---------- */
const ICO = {n:'<path d="M2 12h20M6 6v12M18 6v12M3.5 9v6M20.500 9v6"/>',m:'<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>',r:'<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3 0-6 2-10z"/>',p:'<path d="M4 4h16v16H4zM8 9a6 6 0 0 1 8 0M12 9v4"/>'};
function tarjetasP(hs) {
  const M = new Date().getMonth(), Y = new Date().getFullYear(), mes = hs.filter(s => { const d = new Date(s.t); return d.getMonth() === M && d.getFullYear() === Y; }).length;
  const W = new Set(hs.map(s => dkey(lunes(s.t)))); let L = lunes(Date.now()), r = 0; if (!W.has(dkey(L))) L = mas(L, -7); while (W.has(dkey(L))) { r++; L = mas(L, -7); }
  const P = pesos(), u = P[P.length - 1], a = P.find(p => p.t >= Date.now() - 31 * DIA), dp = u && a && a !== u ? u.k - a.k : null;
  return `<div class="st">${[['n', 'Entrenos', fmt(hs.length)], ['m', 'Este mes', fmt(mes)], ['r', 'Racha', pl(r, 'semana', 'semanas')], ['p', 'Peso en 30 días', dp == null ? 'Sin datos' : `${dp > 0 ? '+' : dp < 0 ? '−' : ''}${fmt(r1(Math.abs(dp) * facP()))} ${UP()}`]].map(([i, t, v]) => `<div class="pn"><span class="m s row" style="gap:6px"><svg class="ico" viewBox="0 0 24 24">${ICO[i]}</svg>${t}</span><b class="n" style="margin-top:4px">${v}</b></div>`).join('')}</div>`;
}
function calendario(hs) {
  const o = ui.cm || 0, h = new Date(), a = new Date(h.getFullYear(), h.getMonth() + o, 1), fin = new Date(h.getFullYear(), h.getMonth() + o + 1, 0).getDate(), D = {}; hs.forEach(s => (D[dkey(s.t)] ||= []).push(s));
  let c = '<span></span>'.repeat((a.getDay() + 6) % 7), n = 0; for (let i = 1; i <= fin; i++) { const k = dkey(new Date(a.getFullYear(), a.getMonth(), i)), si = D[k]; if (si) n++; const hoy = k === dkey(h) ? ' hoy' : ''; c += si ? `<button class="ok${hoy}" data-a="diaC" data-k="${k}" aria-label="${i}, ${esc(si.map(s => s.n).join(' y '))}">${i}</button>` : `<i class="${hoy}${k > dkey(h) ? ' fut' : ''}">${i}</i>`; }
  return `<div class="pn"><div class="row"><div class="g"><h2 class="t3">${may(mesA(a))}</h2><p class="m s">${pl(n, 'día entrenado', 'días entrenados')}</p></div>${ic('izq', 'mesC', 'data-d="-1"', 'Mes anterior')}${ic('der', 'mesC', `data-d="1" ${o < 0 ? '' : 'disabled'}`, 'Mes siguiente')}</div><div class="cal">${['L','M','X','J','V','S','D'].map(d => `<b>${d}</b>`).join('')}${c}</div></div>`;
}
const MET = {n: ['Volumen', s => sFz(s)], t: ['Minutos', s => dura(s)]};
const opsM = (a, v, K) => `<div class="ops r3" style="grid-template-columns:repeat(${K.length},1fr);margin-block:10px">${K.map(k => `<button data-a="${a}" data-k="${k}" aria-pressed="${k === v}">${MET[k][0]}</button>`).join('')}</div>`;
function semanas(hs) {
  const v = MET[ui.gb] ? ui.gb : 'n', L0 = mas(lunes(Date.now()), -77), B = Array.from({length: 12}, (_, i) => { const a = mas(L0, i * 7), b = mas(a, 7); return {a, v: hs.filter(s => s.t >= a && s.t < b).reduce((q, s) => q + MET[v][1](s), 0)}; }), mx = Math.max(...B.map(b => b.v)), c = n => n >= 1e4 ? fmt(Math.round(n / 1e3)) + ' mil' : fmt(Math.round(n)), im = B.findIndex(b => b.v === mx);
  return `<div class="pn"><h2 class="t3">Últimas 12 semanas</h2><p class="m s">${v === 'n' ? 'Series de fuerza' : 'Minutos entrenados'} por semana</p>${opsM('gbM', v, ['n', 't'])}<div class="bs" role="img" aria-label="${v === 'n' ? 'Series' : 'Minutos'} por semana, de la más antigua a esta: ${B.map(b => fmt(Math.round(b.v))).join(', ')}">${B.map((b, i) => `<div><span class="n">${mx && (i === im || i === 11) && b.v ? c(b.v) : ''}</span><i class="${i === 11 ? 'on' : ''}" style="height:calc((100% - 19px)*${mx ? Math.max(b.v ? .04 : .01, b.v / mx).toFixed(4) : .01})"></i></div>`).join('')}</div><div class="row m s" style="margin-top:6px"><span class="g">${diaMes(B[0].a)}</span><span>Esta semana</span></div></div>`;
}
function actividad(hs) {
  const v = MET[ui.ga] ? ui.ga : 'n', L0 = mas(lunes(Date.now()), -52 * 7), D = {}; hs.forEach(s => { const k = dkey(s.t); D[k] = (D[k] || 0) + MET[v][1](s); });
  const mx = Math.max(1, ...Object.values(D)), hoy = dkey(Date.now()); let r = '', um = -1; const M = [];
  for (let w = 0; w < 53; w++) { const a = mas(L0, w * 7); if (a.getMonth() !== um && w < 51) { um = a.getMonth(); M.push([w, mesC(a).replace('.', '')]); }
    for (let d = 0; d < 7; d++) { const k = dkey(mas(a, d)); if (k > hoy) break; const q = D[k] ?? null; r += `<rect x="${w * 15 + 1}" y="${18 + d * 15}" width="12" height="12" rx="3.5" ${q == null ? 'fill="var(--soft)"' : `fill="var(--red)" opacity="${[.35, .55, .78, 1][Math.min(3, Math.floor(q / mx * 4))]}"`}${k === hoy ? ' stroke="var(--ink)" stroke-width="1.500"' : ''}/>`; } }
  const m = M.filter(([w], i) => !M[i + 1] || M[i + 1][0] - w > 1).map(([w, t]) => `<text x="${w * 15}" y="11">${t}</text>`).join('');
  return `<div class="pn"><h2 class="t3">Actividad en 12 meses</h2>${opsM('gaM', v, ['n', 't'])}<div class="scroll" id="act" tabindex="0"><svg width="796" height="124" viewBox="0 0 796 124" role="img" aria-label="Días entrenados en los últimos 12 meses" style="display:block"><g font-size="13" fill="var(--mid)">${m}</g>${r}</svg></div><div class="row m s" style="justify-content:flex-end;gap:5px;margin-top:8px">Menos ${[.35, .55, .78, 1].map(q => `<i style="width:13px;height:13px;border-radius:4px;background:var(--red);opacity:${q}"></i>`).join('')} Más</div></div>`;
}
function pesoP() { const D = pesos(), u = D[D.length - 1], c = S.cfg.peso || {}; return `<div class="pn"><div class="row"><h2 class="t3 g">Peso corporal</h2><button class="b" data-a="tab" data-v="peso">${u ? 'Registrar' : 'Anotar mi peso'}</button></div>${u ? `<p style="margin-top:4px"><b style="font-size:calc(32px*var(--f));letter-spacing:-.03em">${pnP(u.k)} ${UP()}</b> <span class="m s">${hace(u.t)}</span></p>${c.obj ? `<p class="s" style="font-weight:700">Objetivo ${pnP(c.obj)} ${UP()}. ${estObj(u, c).t}</p>` : ''}<div id="gpeso"></div>` : '<p class="m s" style="margin-top:6px">Aquí verás tu curva y tu objetivo.</p>'}</div>`; }

/* ---------- catálogo ---------- */
function buscador() {
  const f = ui.f ||= {q:'', p:'', e:'', m:''};
  return `<div class="sticky"><div class="w" style="width:100%;display:grid;gap:8px"><div class="row" style="gap:8px"><input id="fq" class="g" type="search" data-n="q" value="${esc(f.q)}" placeholder="Buscar: press, remo, glúteo…" aria-label="Buscar ejercicio"><button class="ic fav" data-a="filF" aria-pressed="${!!f.v}" aria-label="Ver solo favoritos"><svg viewBox="0 0 24 24">${P.est}</svg></button></div><div class="fil">${filtros()}</div></div></div><div class="w" id="lista">${lista()}</div>`;
}
const VACIAS = new Set('a al con de del el en la las lo los o para por sin su un una y'.split(' '));
/* palabras de la búsqueda: sin las que no dicen nada, salvo que no haya otra. Cada una calza tal cual en cualquier parte, o sin su género y número al principio de una palabra: "ancha" encuentra "ancho" */
const palabras = t => { const L = norm(t).split(/[^a-z0-9ñ]+/).filter(Boolean), u = L.filter(w => !VACIAS.has(w)); return u.length ? u : L; };
const raiz = w => w.length > 3 ? w.replace(/(as|os|es|a|o|e|s)$/, '') : w, calzaB = (h, w) => h.includes(w) || h.includes(' ' + raiz(w));
function lista() {
  const f = ui.f, q = palabras(f.q), pk = ui.v === 'pick' && ui.pick, en = pk?.k === 'addR' ? new Set(S.rut[ui.rid]?.it.map(i => i.e)) : new Set(), F = new Set(favs()), pt = x => (f.m && x.m === f.m ? 2 : 0) + (q.length && q.every(w => calzaB(' ' + norm(x.n), w)) ? 1 : 0);
  const Ru = f.r && enR(f.r), L = todos().filter(x => (!f.v || F.has(x.id)) && (!Ru || Ru.has(x.id)) && (!f.p || x.p === f.p) && (!f.e || x.e === f.e) && (!f.m || x.m === f.m || x.s.includes(f.m)) && (!q.length || q.every(w => calzaB(busca(x), w)))).map(x => [pt(x), x]).sort((a, b) => b[0] - a[0]).map(q => q[1]);
  const n = ui.nl || 40; if (f.v && !F.size) return '<div class="blk" style="padding-top:20px"><p><b>Todavía no tienes favoritos.</b> Toca la estrella de un ejercicio y quedará aquí.</p></div>';
  return `<p class="m s" style="padding-top:10px">${f.v ? pl(L.length, 'favorito', 'favoritos') : pl(L.length, 'ejercicio', 'ejercicios')}</p>${L.slice(0, n).map(x => `<div class="li row"><button class="card g" data-a="ver" data-id="${esc(x.id)}">${foto(x)}<span class="g"><h2 class="t3">${esc(x.n)}</h2><span class="m s">${PAT[x.p]}, ${x.m}</span></span></button>${pk ? `<button class="ic${en.has(x.id) ? ' si' : ''}" data-a="elige" data-id="${esc(x.id)}" aria-label="${en.has(x.id) ? 'Quitar' : 'Elegir'} ${esc(x.n)}"><svg viewBox="0 0 24 24">${P[en.has(x.id) ? 'ok' : pk.k[0] === 'c' ? 'cam' : 'mas']}</svg></button>` : estre(x)}</div>`).join('')}${L.length > n ? '<button class="b" style="margin-top:14px;width:100%" data-a="masL">Mostrar más</button>' : ''}${L.length < 4 && !f.v ? '<div class="blk"><p>¿No está el que buscas?</p><button class="b" data-a="nuevoE">Agregarlo a mi catálogo</button></div>' : ''}`;
}
/* otras formas de decir lo mismo: si el nombre tiene lo primero, también se encuentra con lo segundo */
const SIN = [['agarre ancho|barra ancha', 'barra ancha agarre ancho abierto'], ['agarre (cerrado|estrecho)|manos juntas', 'cerrado estrecho angosto triangulo'], ['neutro', 'paralelo martillo'], ['mancuerna', 'pesas'], ['polea', 'cable'], ['smith', 'multipower guiada'], ['jalon', 'polea alta lat pulldown'], ['remo', 'row'], ['press de banca', 'bench press banco plano'], ['press (de hombro|militar)', 'militar overhead'], ['laterales', 'vuelos'], ['apertura|contractora', 'pec deck mariposa cristos'], ['dominada', 'pull up pullup barra fija'], ['fondos', 'dips paralelas'], ['flexiones', 'lagartijas push up pushup'], ['lastre', 'lastrado peso extra cinturon'], ['sentadilla', 'squat'], ['peso muerto', 'deadlift'], ['zancada|bulgara', 'estocadas desplantes lunges'], ['curl femoral|curl de pierna', 'isquiotibiales femorales'], ['extension de cuadriceps|extension de rodilla', 'sillon cuadriceps'], ['pantorrilla', 'gemelos talones'], ['abdomen', 'abdominales core'], ['encogimiento', 'shrugs'], ['hip thrust', 'empuje de cadera'], ['trotadora', 'cinta caminadora treadmill'], ['trotar', 'correr running'], ['cuerda', 'soga'], ['predicador', 'scott banco'], ['frances|tras nuca', 'copa'], ['parada de manos', 'pino handstand'], ['plancha|planche', 'plank'], ['muscle-up', 'muscle up muscleup calistenia'], ['front lever|back lever|planche|bandera humana|parada de manos|arquer|anillas|l-sit|pistol', 'calistenia'], ['rotacion|giro|twist', 'girar torso tronco'], ['ghr', 'glute ham raise femoral isquiotibiales'], ['pull through|puente de rana', 'cable pull through gluteo'], ['press con impulso', 'press militar fuerza']].map(([a, b]) => [new RegExp(a), b]);
const pajar = new WeakMap(), busca = x => { let h = pajar.get(x); if (!h) { h = ' ' + norm([x.n, PAT[x.p], EQ[x.e], x.m, ...x.s].join(' ')); pajar.set(x, h += SIN.filter(q => q[0].test(h)).map(q => ' ' + q[1]).join('')); } return h; };
/* ---------- favoritos ---------- */
const favs = () => S.cfg.fav?.L || [], estre = x => `<button class="ic fav" data-a="fav" data-id="${esc(x.id)}" aria-pressed="${favs().includes(x.id)}" aria-label="Favorito: ${esc(x.n)}"><svg viewBox="0 0 24 24">${P.est}</svg></button>`;
const relista = () => cambia($('#lista'), lista(), 1);

/* ---------- sesión ---------- */
function prep(s, it, x, ant, sg) {
  const k = ui.k ?? it.s.length, key = ui.sid + ui.i + it.e + '_' + k; if (ui.ed?.key === key) return ui.ed; if (ui.k == null && ui.bor?.[key]) return ui.ed = ui.bor[key];
  const ya = it.s[k], prev = it.s[k - 1], base = x.u ? ant?.s[k]?.r ?? it.a : prev?.r ?? sg?.r ?? ant?.s[Math.min(k, ant.s.length - 1)]?.r ?? it.a; // al subir de peso se vuelve al mínimo
  return ui.ed = {key, k, w: (ya && visE(x, ya.w)) ?? (prev && visE(x, prev.w)) ?? sg?.w ?? (usaPeso(x) ? barraDe(x) : 0), r: ya?.r ?? base, base, i: ya?.i == null ? null : Math.min(4, ya.i), z: ya ? ya.z : it.z ?? 1};
}
function calienta(x, W, it) { // [peso en la unidad elegida, repeticiones]; no cuentan como series de trabajo
  if (!aj('cal') || !W || !usaPeso(x) || x.asist || ['banda', 'corporal'].includes(x.e)) return [];
  const b = barraDe(x), PL = pila(x), red = p => PL ? PL.filter(q => q <= W * p + 1e-6).pop() || 0 : calza(x, W * p), fu = it.a <= 6, L = [];
  for (const [p, n] of b ? [[0, 10], [.5, 5], [.7, 3], ...(fu ? [[.85, 1]] : [])] : [[.5, 10], [.7, 5], ...(fu ? [[.85, 2]] : [])]) { const w = red(p); if (w > (L[L.length - 1]?.[0] || 0) && w < W * .93) L.push([w, n]); }
  return L;
}
function calH() {
  const s = S.ses[ui.sid], it = itA(), x = E(it.e), e = ui.ed; if (s.f || it.s.length) return '';
  const L = calienta(x, e.w, it), ab = ui.cal === it.e, ya = s.it.some((q, i) => i !== ui.i && q.s.length && gm(E(q.e).m) === gm(x.m)), h = it.c || [];
  if (!L.length) return '';
  return `<div class="cal2"><button class="cln" data-a="calA" aria-expanded="${ab}"><span class="g"><b class="s">Calentamiento${h.length ? `, ${Math.min(h.length, L.length)} de ${L.length}` : ''}</b> <span class="m s">${L.map(([w, n]) => `${fmt(w)} × ${n}`).join(', ')}${ya ? '. Opcional: ya entraste en calor' : ''}</span></span><svg class="ico m" viewBox="0 0 24 24" style="transform:rotate(${ab ? 180 : 0}deg)">${P.min}</svg></button>${ab ? L.map(([w, n], k) => `<button class="sw" role="checkbox" aria-checked="${h.some(q => q.k === k)}" data-a="calS" data-k="${k}"><span class="g"><b class="n">${fmt(w)} ${U()} × ${n}</b><span class="m s">${conDiscos(x) ? textoCarga(x, w) : k ? 'Más pesado, sin cansarte' : 'Suave y controlado'}</span></span><i class="ck"><svg viewBox="0 0 24 24">${P.ok}</svg></i></button>`).join('') + '<p class="m s">No cuentan en tus series, récords ni recuperación.</p>' : ''}</div>`;
}
const itA = () => S.ses[ui.sid].it[ui.i];
const salto = (x, w, d) => pila(x) ? 'placa' : fmt(Math.abs(mueve(x, w, d) - w) || inc(x));
function pintaCarga() {
  const x = E(itA().e), w = ui.ed.w, T = (q, t) => { const e = $(q); if (e) e.textContent = t; }, d = $('#dib'), c = $('#cal'); T('#pasm', salto(x, w, -1)); T('#pasp', salto(x, w, 1)); T('#carga', textoCarga(x, w)); if (d) d.innerHTML = dibujo(x, w); if (c) cambia(c, calH(), 1); pintaP();
}
/* ---------- corregir una serie ya hecha ----------
   Cada cambio se guarda al instante, sin botón: se cierra tocando fuera u otra serie, y el aviso deja deshacer todo lo corregido. ui.ob: la serie como estaba al abrirla */
const EDZ = '.f.ac,.ul,.rib,.edb,.peso,.rie,.nr,.hb,.sb,.sc,.ops,#carga,#pie,#desc,#toast,#nav,#sheet,label', rMax = x => x.u === 'min' ? 1440 : x.u === 'seg' ? 14400 : 300;
const armaS = (it, x, e, ya, t) => { const o = ui.ob?.k === e.k ? ui.ob.q : ya, w0 = q => q && vis(q.w) === e.w, q = {w: !pideP(x) ? 0 : x.e === 'banda' ? e.w : w0(o) ? o.w : w0(ya) ? ya.w : aKg(it.e, e.w), r: x.u ? e.r : Math.round(e.r || 0), t}; if (!x.u && e.i != null) q.i = e.i; const km = $('#pkm') ? Math.min(500, Math.round(num($('#pkm').value) * 100) / 100) : 0; if (km) q.km = km; if (conZ(x) && e.z != null) q.z = e.z; return q; };
function autoS() {
  const e = ui.ed, s = S.ses[ui.sid]; if (ui.k == null || !e || !s || ui.v !== 'ses') return; const it = itA(), x = E(it.e), ya = it.s[e.k]; if (!ya) return;
  const q = armaS(it, x, e, ya, tSer(s, ya)); if (!(q.r > 0) || q.r > rMax(x) || !(q.w >= 0) || q.w > 1500 || (pideP(x) && $('#pw') && !$('#pw').value.trim())) return false;
  if (!mismo({...ya, t: q.t}, q)) modS(s => { s.it[ui.i].s[e.k] = q; }); return true;
}
/* al salir de un campo: si quedó vacío o con algo imposible, vuelve lo que había */
function campoS(el) {
  if (ui.k == null || !ui.ed || autoS() !== false) return; const e = ui.ed, x = E(itA().e), ya = itA().s[e.k]; if (el.value.trim() && num(el.value)) aviso(el.id === 'pw' ? 'Revisa el peso' : x.u ? 'Revisa el tiempo' : 'Revisa las repeticiones');
  e.w = visE(x, ya.w); e.r = ya.r; if ($('#pw')) $('#pw').value = sinP(e.w); $('#pr').value = sinP(e.r); $('#prl').classList.remove('falta'); pintaCarga();
}
function cierraE() { // termina la corrección, sin redibujar
  if (ui.k == null) return; autoS(); const o = ui.ob; ui.k = null; ui.ed = null; ui.extra = 0; ui.ob = null; const ya = o && S.ses[o.id]?.it[o.i]?.s[o.k]; if (!ya || mismo(ya, o.q)) return;
  aviso('Serie actualizada', () => { const s = clone(S.ses[o.id]); if (!s?.it[o.i]?.s[o.k]) return; s.it[o.i].s[o.k] = o.q; save('ses', o.id, s); ui.ed = null; });
}
document.addEventListener('visibilitychange', () => { if (document.hidden) autoS(); });
const pintaP = () => { const e = $('#dif'); if (e) e.innerHTML = difH(E(itA().e), ui.ed); if (ui.k == null) document.querySelectorAll('.tb [data-p]').forEach(e => { e.textContent = fmt(e.dataset.p === 'w' ? ui.ed.w : ui.ed.r ?? ui.ed.base); }); }; // lo que viene copia a la serie que toca
let audio = null, alarma = null, reloj = 0;
function descanso(seg) {
  try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch {}
  ui.d = {de: Date.now(), fin: Date.now() + seg * 1000, s: ui.sid, i: ui.i}; sonar(); tic();
}
const otraS = () => { if (ui.d && ui.d.fin > Date.now()) sonar(); }; // lo que se cambia en Ajustes vale también para el descanso en curso
function sonar() {
  try { ui.d ? localStorage.setItem('urdesc', JSON.stringify({s: ui.d.s, i: ui.d.i, f: ui.d.fin, de: ui.d.de})) : localStorage.removeItem('urdesc'); } catch {}
  if (window.UT) { let t = ''; try { const k = ui.d.i, I = S.ses[ui.d.s].it, f = q => q.s.length < q.n, it = f(I[k]) ? I[k] : I.slice(k + 1).find(f) || I.find(f); if (it) t = `Sigue: ${E(it.e).n}, serie ${Math.min(it.s.length + 1, Math.max(it.n, it.s.length + 1))} de ${Math.max(it.n, it.s.length + 1)}`; } catch {} UT.aviso(ui.d ? Math.max(1, ui.d.fin - Date.now()) : 0, !!aj('son'), !!aj('vib'), !!aj('not'), aj('vol'), t); return; } // en la app suena el teléfono, no la página
  try { alarma?.stop(); } catch {} alarma = null; if (!audio || !ui.d || !aj('son')) return;
  alarma = pita(ui.d.fin);
}
/* si la app se recargó en medio de un descanso, vuelve a la serie con el tiempo que quedaba; si estaba minimizado, solo sigue la cuenta */
function retoma() {
  let d; try { d = JSON.parse(localStorage.getItem('urdesc')); } catch {} const s = d && S.ses[d.s];
  if (!s || s.f || ui.d || ui.v !== 'hoy' || !s.it[d.i] || d.f < Date.now() - 2e4) return; const o = {sid: d.s, i: d.i, k: null, ed: null, d: {fin: d.f, de: d.de || d.f - 9e4, s: d.s, i: d.i}}, p = POS();
  if (p.s === d.s && p.m) { ui.d = o.d; return tic(); } Object.assign(ui, o, {v: 'ses'}); render();
}
function pita(fin) { // dos notas suaves, las mismas del celular
  try {
    const t = audio.currentTime + Math.max(0, (fin - Date.now()) / 1000), o = audio.createOscillator(), g = audio.createGain(), A = [.12, .24, .48][aj('vol') - 1] || .24, q = g.gain; o.connect(g); g.connect(audio.destination); q.setValueAtTime(0, 0);
    [[0, 659.26, .19, A * .2], [.2, 880, .85, A * .002]].forEach(([k, f, d, z]) => { o.frequency.setValueAtTime(f, t + k); q.setValueAtTime(k ? A * .2 : 0, t + k); q.linearRampToValueAtTime(A, t + k + .014); q.exponentialRampToValueAtTime(z, t + k + d); }); o.start(t); o.stop(t + 1.08); return o;
  } catch { return null; }
}
/* prueba el aviso sin tocar el del descanso en curso */
function toca(vib) {
  if (window.UT) return UT.prueba(1, !!aj('son'), !!vib, !!aj('not'), aj('vol'), '');
  if (aj('son')) try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); pita(Date.now()); } catch {} if (vib) try { navigator.vibrate?.([200, 100, 200]); } catch {}
}
/* el reloj corre solo si hay algo que mostrar: el descanso en la pantalla de entreno o el botón del centro */
function tic() {
  const b = $('#desc'), a = activa(); if (ui.d && !(ui.d.s ? S.ses[ui.d.s] && !S.ses[ui.d.s].f : a)) { ui.d = null; sonar(); }
  const q = ui.d ? Math.ceil((ui.d.fin - Date.now()) / 1000) : 0; if (ui.d && q < -20) ui.d = null;
  const v = ui.d && ui.v === 'ses'; if (!document.hidden && (v || (a && !$('#nav').hidden))) reloj ||= setInterval(tic, 500); else { clearInterval(reloj); reloj = 0; }
  if (ui.d && q <= 0 && !ui.d.v) { ui.d.v = 1; if (aj('vib') && !window.UT) try { navigator.vibrate?.([200, 100, 200]); } catch {} }
  pintaB(a, q); if (!v) { b.hidden = true; return; }
  if (b.hidden || !b.firstChild) { b.innerHTML = '<div class="w"><b class="n" id="dt"></b><span class="g" id="dl"></span><button class="b q" data-a="d15" data-d="-1" aria-label="Quitar 15 segundos">−15</button><button class="b q" data-a="d15" data-d="1" aria-label="Sumar 15 segundos">+15</button><button class="b" data-a="dx">Saltar</button></div>'; b.hidden = false; }
  $('#dt').textContent = q > 0 ? mmss(q) : '0:00'; $('#dl').textContent = q > 0 ? 'Descanso' : '¡A la siguiente!'; b.classList.toggle('fin', q <= 0);
}
const vuelve = () => { // al volver de otra app el sonido se había detenido: se programa de nuevo
  if (document.hidden || !audio || audio.state === 'closed') return; try { alarma?.stop(); } catch {} alarma = null; const z = () => { if (ui.d && ui.d.fin > Date.now() && aj('son')) sonar(); };
  audio.state === 'running' ? z() : audio.resume().then(z, () => {}); };
document.addEventListener('visibilitychange', () => { vuelve(); tic(); }); document.addEventListener('click', () => { if (audio && audio.state !== 'running') vuelve(); });
/* ---------- botón del centro: elegir rutina, tiempo del entreno o cuenta del descanso ---------- */
const crono = ms => { const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, d = n => String(n).padStart(2, '0'); return h > 23 ? '+24 h' : h ? `${h}:${d(m)}:${d(s % 60)}` : `${m}:${d(s % 60)}`; };
function pintaB(a, q) {
  const b = $('#be'), e = !a ? 'no' : ui.d && q > 0 ? 'de' : 'on', pon = (n, t) => { if (n.textContent !== t) n.textContent = t; }; if ($('#nav').hidden) { b._o = 1; return; }
  if (b._o) { b._o = 0; if (b.dataset.e !== e && !quieta()) { b._h = Date.now() + 300; setTimeout(tic, 310); } } // al volver a la barra se alcanza a ver cómo cambia
  if (Date.now() < (b._h || 0)) return; const t = e === 'on' ? crono(tem(a)) : e === 'de' ? mmss(q) : '';
  if (b.dataset.e !== e) b.dataset.e = e; b.classList.toggle('lar', t.length > 5); if (t) { const n = t.replace(/[^\d]/g, '').length, m = `${n * .6 + (t.length - n) * .27}em`, k = $('#bt'); pon(k, t); if (k.style.minWidth !== m) k.style.minWidth = m; } if (e === 'de') $('#bq').style.transform = `scaleX(${Math.max(0, Math.min(1, (ui.d.fin - Date.now()) / Math.max(1, ui.d.fin - (ui.d.de || 0))))})`;
  pon($('#bl'), e === 'no' ? 'Entrenar' : e === 'de' ? 'Descanso' : ui.d ? '¡Sigue!' : enPau(a) ? 'En pausa' : 'En curso'); pon($('#bv'), e === 'no' ? ', elegir rutina' : `${e === 'on' ? ', ' + pl(Math.floor(tem(a) / 6e4), 'minuto', 'minutos') : ''}, volver al entreno`); // para el lector de pantalla, sin repetir cada segundo
}

/* ---------- movimiento ----------
   Un cambio en la misma pantalla no la redibuja entera: cambia() compara y toca solo lo distinto. Así interruptores, barras y colores
   pasan de un estado al otro, lo que aparece se despliega y lo que se va se pliega. Con "quitar animaciones" en el teléfono, todo es inmediato. */
const SUA = 'cubic-bezier(.2,.8,.2,1)', quieta = () => calma.matches, PLIE = '.bar,.sw,.li,.mu,.pn,.blk,.cal2,.row,.peso,.ley,p,#dib,label', AJENO = new Set(['graf', 'gpeso']);
const DK = ['a', 'm', 'k', 'id', 'i', 'v', 'd', 'x'].map(k => 'data-' + k);
const lla = n => n.nodeType !== 1 ? [n.nodeName, ''] : [n.nodeName + '|' + (n.id || DK.map(k => n.getAttribute(k) || '').join('|')), n.hasAttribute('data-a') ? '' : n.classList[0] || ''];
const mismoN = (a, b) => a[0] === b[0] && (!a[1] || !b[1] || a[1] === b[1]);
function empareja(a, b, M) { // hijos de a -> hijos de b, conservando los nodos que siguen
  const X = [...a.childNodes].filter(n => !n._va), Y = [...b.childNodes], par = [], P = X.map(lla), Q = Y.map(lla); let i = 0, x = X.length, y = Y.length;
  while (i < x && i < y && mismoN(P[i], Q[i])) { par[i] = X[i]; i++; } while (x > i && y > i && mismoN(P[x - 1], Q[y - 1])) par[--y] = X[--x];
  const n = x - i, m = y - i;
  if (n && m && n * m < 3e5) { // la subsecuencia común más larga: lo que no cambió de lugar no se toca
    const T = Array.from({length: n + 1}, () => new Uint16Array(m + 1)); for (let p = n - 1; p >= 0; p--) for (let q = m - 1; q >= 0; q--) T[p][q] = mismoN(P[i + p], Q[i + q]) ? T[p + 1][q + 1] + 1 : Math.max(T[p + 1][q], T[p][q + 1]);
    for (let p = 0, q = 0; p < n && q < m;) if (mismoN(P[i + p], Q[i + q])) par[i + q++] = X[i + p++]; else if (T[p + 1][q] >= T[p][q + 1]) p++; else q++;
  }
  const queda = new Set(par.filter(Boolean)); X.forEach(q => queda.has(q) || M.sal.push(q)); let ref = a.firstChild;
  Y.forEach((q, k) => { const p = par[k]; if (p) { iguala(p, q, M); ref = p.nextSibling; } else { a.insertBefore(q, ref); M.ent.push(q); } });
}
function iguala(a, b, M) {
  if (a.nodeType !== 1) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
  if (a.classList.contains('v3') || (a.nodeName === 'svg' && a.isEqualNode(b))) return; // en v3 vive la animación 3D
  for (const t of [...a.attributes]) if (!b.hasAttribute(t.name)) a.removeAttribute(t.name);
  for (const t of b.attributes) if (a.getAttribute(t.name) !== t.value) a.setAttribute(t.name, t.value);
  if (!AJENO.has(a.id)) empareja(a, b, M);
  if (/^(INPUT|SELECT|TEXTAREA)$/.test(a.nodeName)) { if (a.value !== b.value) a.value = b.value; if (a.checked !== b.checked) a.checked = b.checked; }
}
function cambia(a, html, seco) {
  const t = document.createElement('template'), M = {ent: [], sal: []}; t.innerHTML = html; empareja(a, t.content, M);
  const de1 = L => L.filter(e => e instanceof HTMLElement), // los trazos del dibujo se cambian sin más
    va = !seco && !quieta() && de1(M.ent).length + de1(M.sal).length <= 24;
  M.sal.forEach(e => va && e instanceof HTMLElement && enCol(e) ? pliega(e, 1) : e.remove()); if (!va) return;
  de1(M.ent).forEach(e => enCol(e) ? pliega(e) : e.animate([{opacity: 0}, {opacity: 1}], 240));
}
const enCol = e => { if (!e.matches(PLIE) || !e.offsetHeight) return false; const c = getComputedStyle(e.parentNode); return !(c.display.includes('flex') && c.flexDirection === 'row') && !(c.display.includes('grid') && c.gridTemplateColumns.trim().split(/\s+/).length > 1); };
function pliega(e, sale) {
  const c = getComputedStyle(e), k = getComputedStyle(e.parentNode), g = /grid|flex/.test(k.display) ? parseFloat(k.rowGap) || 0 : 0, L = ['paddingTop', 'paddingBottom', 'marginTop', 'marginBottom', 'borderTopWidth', 'borderBottomWidth'];
  const F = [{...Object.fromEntries(L.map(q => [q, '0px'])), marginBottom: -g + 'px', height: '0px', minHeight: 0, opacity: 0, overflow: 'hidden'}, {...Object.fromEntries(L.map(q => [q, c[q]])), height: e.offsetHeight + 'px', minHeight: 0, opacity: 1, overflow: 'hidden'}];
  if (!sale) return e.animate(F, {duration: 340, easing: SUA});
  e._va = 1; e.inert = true; [e, ...e.querySelectorAll('[id],[data-a]')].forEach(q => { q.removeAttribute('id'); q.removeAttribute('data-a'); });
  e.animate(F.reverse(), {duration: 240, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards'}); setTimeout(() => e.remove(), 235);
}
/* mientras algo se despliega, la pantalla lo acompaña para que quede a la vista; si tocas, te deja el control */
let guia = 0; ['touchstart', 'wheel'].forEach(n => addEventListener(n, () => { guia++; }, {passive: true}));
function sigue(e) {
  if (!e) return; const id = ++guia, t0 = performance.now();
  const paso = t => { if (id !== guia || !e.isConnected) return; const r = e.getBoundingClientRect(), d = Math.min(r.bottom - innerHeight + (ui.v === 'ses' ? 170 : 108), r.top - 76); if (d > .5) scrollBy(0, quieta() ? d : Math.max(1, d * .2)); if (t - t0 < 800 && !quieta()) requestAnimationFrame(paso); };
  requestAnimationFrame(paso);
}
/* dos vecinos que cambian de lugar se cruzan */
function cruza(sel, i, j) {
  if (quieta()) return; const L = document.querySelectorAll(sel), a = L[i], b = L[j]; if (!a || !b || a === b) return; const d = a.getBoundingClientRect().top - b.getBoundingClientRect().top;
  [[a, -d, 0], [b, d, 1]].forEach(([e, y, z]) => e.animate([{transform: `translateY(${y}px)`, position: 'relative', zIndex: z}, {transform: 'none', position: 'relative', zIndex: z}], {duration: 360, easing: SUA}));
}
/* al cambiar de pantalla, la nueva entra desde el lado hacia donde vas */
const ORD = {hoy: 0, rut: 1, ej: 2, pro: 3}, lugar = () => ({v: ui.v, h: ui.v in ORD || ui.v === 'ini' ? 0 : ui.v === 'pick' || (ui.v === 'mus' && ui.mz.de === 'rec') ? 2 : 1, n: ORD[ui.v] ?? (ui.v === 'ini' ? ui.ob?.p : ui.v === 'ses' ? ui.i : 0) ?? 0});
function entra(e, a, b) {
  if (!e || quieta() || (a && a.v === b.v && a.n === b.n)) return; const s = a ? Math.sign(b.h - a.h || b.n - a.n) : 0;
  e.animate([{opacity: 0, transform: `translate(${s * 22}px,${s ? 0 : 8}px)`}, {opacity: 1, transform: 'none'}], {duration: 300, easing: SUA});
}

/* ---------- hojas y avisos ---------- */
let foco = null;
function hoja(h, m) { // m: es un menú
  if (!m) mn = null;
  const s = $('#sheet'), p = s.firstElementChild, on = s.classList.contains('on'), t = document.createElement('template'), tx = q => q.querySelector('h2')?.textContent; t.innerHTML = h;
  clearTimeout(s._t); s.classList.remove('va'); p.style.transform = ''; if (!on) foco = document.activeElement;
  if (on && tx(p) && tx(p) === tx(t.content)) cambia(p, h);
  else {
    const a = p.offsetHeight; p.innerHTML = h;
    if (on && !quieta()) { p.animate([{height: a + 'px'}, {height: p.offsetHeight + 'px'}], {duration: 320, easing: SUA}); [...p.children].forEach(e => e.animate([{opacity: 0}, {opacity: 1}], 260)); }
  }
  s.classList.add('on'); s.setAttribute('aria-label', tx(p) || 'Detalle'); fondo(true); p.scrollTop = 0; if (!p.contains(document.activeElement)) p.focus({preventScroll: true}); pon3();
}
const fondo = si => ['#v', '#nav', '#desc', '#pie'].forEach(q => { $(q).inert = si; }); // con una hoja abierta, lo de atrás no se alcanza ni con teclado ni con lector
function cierra() {
  if (mn?.pad) return vuelveM(); mn = null;
  const f = document.activeElement, s = $('#sheet'), p = s.firstElementChild, on = s.classList.contains('on'), fin = () => { s.classList.remove('va'); p.innerHTML = ''; p.style.transform = ''; p.style.removeProperty('--y'); };
  if (f?.closest?.('#sheet') && f.matches('input,select,textarea')) f.blur(); if (sucio) setTimeout(() => sucio && render(true));
  s.classList.remove('on'); fondo(false); if (on && !quieta()) { s.classList.add('va'); clearTimeout(s._t); s._t = setTimeout(fin, 230); } else if (!s.classList.contains('va')) fin();
  foco?.isConnected && foco.focus({preventScroll: true}); pon3(); if (actu) setTimeout(ofrece, 700);
}
/* ---------- menús propios, en vez de los del teléfono ----------
   Un menú abierto desde otra hoja no la borra: guarda sus nodos con lo que ya escribiste y los devuelve al elegir o al cerrar */
const campo = (k, t, v, d = '') => `<button class="sl" id="${k}" value="${esc(v)}" data-a="menu" data-k="${k}" ${d}><span class="g"><small>${t}</small><b>${esc(nomM(k, v))}</b></span>${CHE}</button>`;
const nomM = (k, v) => k === 'ar' ? 'Elegir rutina' : k === 'nm' || k === 'ns' ? v ? may(v) : 'Ninguno' : k === 'ne' ? EQ[v] : k === 'np' ? PAT[v] : k === 'rme' && !v ? 'Escribir los datos a mano' : E(v).n;
const deE = (L, f = () => '') => L.map(x => [x.id, x.n, f(x), foto(x, 'th ch')]);
const MEN = {
  fm: {t: '¿Qué músculo?', k: 'mus', cero: 'Todos', ok: 'Ver'}, nm: {t: 'Músculo principal', k: 'mus', ok: 'Elegir'}, ns: {t: 'Músculo secundario', k: 'mus', cero: 'Ninguno', ok: 'Elegir'},
  fr: {t: '¿De qué rutina?', L: () => { const n = v => pl(enR(v).size, 'ejercicio', 'ejercicios'), R = ruts().filter(r => r.it.length); return [['', 'Todo el catálogo', ''], ...(R.length ? [['*', 'En mis rutinas', n('*')], ...(R.length > 1 ? R.map(r => [r.id, r.n, n(r.id), '', chicaF(musR(r.it).w)]) : [])] : [['*', 'En mis rutinas', 'Todavía no tienes ejercicios en tus rutinas', '', '', 1]])]; }},
  fe: {t: '¿Qué equipo?', k: 'eq', cero: 'Todos'}, ne: {t: 'Equipo', k: 'eq'}, fp: {t: '¿Qué movimiento?', k: 'pat', cero: 'Todos los movimientos'}, np: {t: 'Movimiento', k: 'pat'},
  rme: {t: 'Mis mejores series', L: () => [['', 'Escribir los datos a mano', '', ''], ...mejores().map(m => [m.x.id, m.x.n, sr(m.x, m.q), foto(m.x, 'th ch')])]},
  pe: {t: '¿Qué ejercicio?', L: () => { const n = vecesE(); return deE(Object.keys(n).sort((a, b) => n[b] - n[a]).map(E), x => pl(n[x.id], 'entreno', 'entrenos')); }},
  ce: {t: '¿Qué hiciste?', L: () => deE(todos().filter(q => q.u === 'min'))},
  mfe: {t: 'Elige el ejercicio', L: () => { const M = marcas(); return deE((ui.mfL || []).map(E), x => { const b = M.find(q => q.x.id === x.id); return b ? `Tu peso más alto: ${sr(x, b.w)}` : 'Aún sin series'; }); }},
  ar: {t: '¿A qué rutina?', L: () => { const e = $('#ar')?.dataset.id || mn.id; return ruts().map(r => { const ya = r.it.some(q => q.e === e); return [r.id, r.n, ya ? 'Ya lo tiene' : r.it.length ? datoR(r.it) : 'Sin ejercicios', '', r.it.length ? chicaF(musR(r.it).w) : '', ya]; }); }}
};
let mn = null; // el menú abierto: su clave, lo elegido y la hoja que quedó debajo
function abreM(k, b) {
  const s = $('#sheet'), p = s.firstElementChild; mn = {k, v: b.value, id: b.dataset.id, pad: s.classList.contains('on') ? {n: [...p.childNodes], y: p.scrollTop} : null}; pintaMn();
}
function pintaMn() {
  const m = mn, o = MEN[m.k], y = $('#sheet>div').scrollTop, si = v => `data-a="mnV" data-v="${esc(v)}" aria-pressed="${v === m.v}"`, ok = `<svg class="ico si" viewBox="0 0 24 24">${P.ok}</svg>`; let h;
  if (o.k === 'mus') h = `${figura(q => `fill="${m.v && esM(q, m.v) ? 'var(--red)' : 'color-mix(in srgb,var(--mid) 42%,var(--card))'}"`, m.v, 'm')}<div class="fij" style="margin-top:0"><i style="background:${m.v ? 'var(--red)' : 'var(--line)'}"></i><p class="g" aria-live="polite"><b>${m.v ? may(m.v) : 'Toca un músculo'}</b><span class="m s">${m.v ? pl(todos().filter(x => x.m === m.v || x.s.includes(m.v)).length, 'ejercicio', 'ejercicios') : 'En la figura o en los botones de abajo.'}</span></p><button class="b y" data-a="mnV" data-v="${esc(m.v)}" ${m.v ? '' : 'disabled'}>${o.ok}</button></div>
    <div class="row wrap">${MUS.filter(q => !CUE.some(c => c.m === q)).map(q => `<button class="tag nada" data-a="mnM" data-m="${q}" aria-pressed="${q === m.v}">${may(q)}</button>`).join('')}${o.cero ? `<button class="tag nada" data-a="mnV" data-v="">${o.cero}</button>` : ''}</div>`;
  else if (o.k === 'eq') h = `<div class="geq">${EQO.map(e => `<button ${si(e)}>${eqi(e)}${EQ[e]}</button>`).join('')}${o.cero ? `<button ${si('')}><span class="eqt nin"><svg viewBox="0 0 24 24"><path d="M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z"/></svg></span>${o.cero}</button>` : ''}</div>`;
  else if (o.k === 'pat') h = `<div class="lme">${o.cero ? `<button ${si('')}><span class="g"><b>${o.cero}</b></span>${m.v ? '' : ok}</button>` : ''}${ZON.map(([t, L]) => `<h3>${t}</h3>${Object.entries(L).map(([k, e]) => `<button ${si(k)}><span class="g"><b>${PAT[k]}</b><small>${e}</small></span>${k === m.v ? ok : ''}</button>`).join('')}`).join('')}</div>`;
  else { const L = o.L(); h = `${L.length > 12 ? '<input type="search" data-n="mq" placeholder="Buscar" aria-label="Buscar en la lista">' : ''}<div class="lme">${L.map(([v, t, q, f, d, no]) => `<button ${si(v)} ${no ? 'disabled' : ''}>${f || ''}<span class="g"><b>${esc(t)}</b>${q ? `<small>${q}</small>` : ''}</span>${d || ''}${v === m.v && m.k !== 'ar' ? ok : ''}</button>`).join('')}</div>`; }
  hoja(tit(o.t) + h, 1); $('#sheet>div').scrollTop = y;
}
/* cierra el menú; si venía de otra hoja, vuelve a ella tal como estaba */
function vuelveM() {
  const m = mn, s = $('#sheet'), p = s.firstElementChild; mn = null; if (!m?.pad) return cierra(); const a = p.offsetHeight;
  p.style.transform = ''; p.style.removeProperty('--y'); p.replaceChildren(...m.pad.n); p.scrollTop = m.pad.y; s.setAttribute('aria-label', p.querySelector('h2')?.textContent || 'Detalle');
  if (!quieta()) p.animate([{height: a + 'px'}, {height: p.offsetHeight + 'px'}], {duration: 280, easing: SUA}); $('#' + m.k)?.focus({preventScroll: true}); pon3();
}
function eligeM(v) {
  const {k, id} = mn; vuelveM(); const b = $('#' + k); if (k[0] === 'f') { C.fil(v, {k: k[1]}); return cambia($('.fil'), filtros(), 1); }
  if (k === 'ar') return C.aRut(v, {id}); if (b) { b.value = v; b.querySelector('b').textContent = nomM(k, v); } C[k]?.(v);
}
const enR = v => v === '*' ? new Set(ruts().flatMap(r => r.it.map(i => i.e))) : S.rut[v] ? new Set(S.rut[v].it.map(i => i.e)) : null; // ejercicios de todas mis rutinas o de una
const filtros = () => { const f = ui.f; if (f.r && !enR(f.r)) f.r = ''; return [['r', 'Rutina', v => v === '*' ? 'En mis rutinas' : esc(S.rut[v].n)], ['m', 'Músculo', may], ['p', 'Movimiento', v => PAT[v]], ['e', 'Equipo', v => EQ[v]]].map(([k, t, n]) => `<button class="fs${f[k] ? ' si' : ''}" id="f${k}" value="${esc(f[k] || '')}" data-a="menu" data-k="f${k}"><span>${f[k] ? `<span class="vo">${t}: </span>${n(f[k])}` : t}</span>${CHE}</button>`).join(''); };
/* hoja con una lista de acciones, para los tres puntos */
const OPI = {dis: '<rect x="4" y="4" width="16" height="6.500" rx="2"/><rect x="4" y="13.500" width="16" height="6.500" rx="2"/>', play: '<path d="M8 5.500v13l10.500-6.500z"/>', ed: '<path d="M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4"/>', du: '<rect x="9" y="9" width="11" height="11" rx="2.500"/><path d="M15 9V6.500A2.500 2.500 0 0 0 12.500 4h-6A2.500 2.500 0 0 0 4 6.500v6A2.500 2.500 0 0 0 6.500 15H9"/>', or: '<path d="M8 20V5M4.500 8.500 8 5l3.500 3.500M16 4v15M12.500 15.500 16 19l3.500-3.500"/>', bo: '<path d="M4.500 7h15M9.500 7V4.500h5V7M6.500 7l1 13h9l1-13M10 11v5.500M14 11v5.500"/>', cam: P.cam, up: P.up, dn: P.dn, hoy: '<path d="M4.500 6h15v14h-15zM4.500 10.500h15M8.500 3.500v4M15.500 3.500v4M9 15.200l2.200 2.200 4-4"/>', aj: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>', ss: '<path d="M9.500 14.500l5-5M8 11l-2.500 2.500a3.900 3.900 0 0 0 5.500 5.500L13.500 16.500M10.500 7.500 13 5a3.900 3.900 0 0 1 5.500 5.500L16 13"/>', no: '<path d="M5 4h14v11l-5 5H5zM14 20v-5h5M8.500 9h7M8.500 13h3.500"/>'};
const opcM = (t, L) => hoja(`${tit(t)}<div class="opm">${L.filter(Boolean).map(([i, n, a, d = '']) => `<button ${i === 'bo' ? 'class="bo" ' : ''}data-a="${a}" ${d}><svg viewBox="0 0 24 24">${OPI[i]}</svg>${n}</button>`).join('')}</div>`);
/* arrastrar la hoja hacia abajo la cierra */
{ const p = $('#sheet').firstElementChild; let q = null;
  p.addEventListener('touchstart', e => { const t = e.touches[0]; q = e.touches.length === 1 && p.scrollTop <= 0 && !e.target.closest('input,select,textarea,.v3') ? {x: t.clientX, y: t.clientY, t: e.timeStamp, d: 0} : null; }, {passive: true});
  p.addEventListener('touchmove', e => {
    if (!q) return; const t = e.touches[0], d = t.clientY - q.y;
    if (!q.on) { if (d < -4 || Math.abs(t.clientX - q.x) > Math.max(8, d) || !e.cancelable) { q = null; return; } if (d < 8) return; q.on = 1; }
    e.preventDefault(); q.d = Math.max(0, d - 8); p.style.transform = `translateY(${q.d}px)`;
  }, {passive: false});
  const suelta = e => {
    const r = q; q = null; if (!r?.on) return;
    if (e.type === 'touchend' && (r.d > 120 || (r.d > 24 && r.d / (e.timeStamp - r.t) > .5))) { p.style.setProperty('--y', r.d + 'px'); return cierra(); }
    p.style.transform = ''; if (!quieta()) p.animate([{transform: `translateY(${r.d}px)`}, {transform: 'none'}], {duration: 280, easing: SUA});
  };
  p.addEventListener('touchend', suelta); p.addEventListener('touchcancel', suelta); }
const tit = (t, b = '') => `<div class="row"><h2 class="g">${t}</h2>${b}${ic('x', 'cierra', '', 'Cerrar')}</div>`;
let deshaz = null, tt = 0;
function aviso(t, f) { deshaz = f || null; const b = $('#toast'); b.innerHTML = `<span>${esc(t)}</span>${f ? '<button data-a="deshacer">Deshacer</button>' : ''}`; b.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => { b.classList.remove('on'); tt = setTimeout(() => { b.innerHTML = ''; }, 250); }, f ? 9000 : 3500); }
function ficha(id) {
  const x = E(id), u = anterior(id, Infinity);
  hoja(`${tit(esc(x.n), S.ejs[id] || IDX[id] ? estre(x) : '')}${x.foto ? `<div>${viva(x, 'gr', 1)}<div class="ops r3" style="margin-top:8px"><button data-a="pausa3">Pausar</button><button data-a="lento3" aria-pressed="false">Lento</button><button data-a="vista3">Vista inicial</button></div><p class="m s" style="text-align:center;margin-top:6px">Arrastra para girar. Junta o separa dos dedos para acercar.</p></div>` : ''}<div class="bxs"><div class="bx">${eqi(x.e)}<p><span class="m s">Equipo</span><b>${EQ[x.e]}</b></p></div>
  ${musF(x)}
  <div class="bx"><p><span class="m s">Movimiento</span><b>${PAT[x.p]}</b><span class="s">${PEX[x.p]}</span></p></div></div>${x.t.length ? `<div><h3 style="margin-bottom:6px">Técnica</h3><ol>${x.t.map(t => `<li>${esc(t)}</li>`).join('')}</ol></div>` : ''}${x.x ? `<div><h3>Error común</h3><p>${esc(x.x)}.</p></div>` : ''}
  ${u ? `<p class="m">Última vez, ${hace(u.t)}: ${u.s.map(q => serieT(x, q)).join(' / ')}</p>` : ''}
  ${(m => m ? `<div class="row pn lila" style="margin:0"><p class="g">1RM estimado<br><b style="font-size:calc(26px*var(--f))">${fmt(medio(e1(x, m.q) * fac()))} ${U()}</b></p><button class="b" style="background:#ffffff26;color:inherit" data-a="rmDe" data-id="${esc(id)}">Calcular pesos</button></div>` : '')(ui.v !== 'pick' && mejores().find(m => m.x.id === id))}
  ${ui.v === 'ej' && ruts().length ? `${campo('ar', 'Agregar a una rutina', '', `data-id="${esc(id)}"`)}` : ''}
  ${x.mio ? `<div class="row"><button class="b g" data-a="nuevoE" data-id="${esc(id)}">Editar</button><button class="b g" data-a="borraE" data-id="${esc(id)}">Borrar</button></div>` : ''}`);
}
function resumen(id) {
  const s = S.ses[id]; hoja(`${tit(esc(s.n))}<p class="m">${fecha(s.t)}, ${solo(s) ? '' : `${Math.round(dura(s))} min, `}${datoS(s)}</p>${s.au?.t > Date.now() - DIA && !activa() ? `<div class="pn lila" style="margin:0"><b>Este entreno se cerró solo</b><p class="s" style="margin-block:4px 12px">Pasó mucho rato sin anotar series, así que quedó con la hora de la última.</p><button class="b" style="background:#ffffff26;color:inherit" data-a="segS" data-id="${esc(id)}">Retomar entreno</button></div>` : ''}${sFz(s) ? `<div class="pn" style="background:var(--soft);margin:0"><p class="row"><b class="g">Volumen de la sesión</b><b class="n">${pl(sFz(s), 'serie', 'series')}</b></p>${barrasM(conS(volumen([s])))}<p class="m s">${txApoyo()}</p></div>` : ''}${s.it.filter(i => i.s.length).map(i => `<div><h3>${esc(E(i.e).n)}</h3><p class="n">${i.s.map(q => serieT(E(i.e), q) + (q.z != null ? `<br><span class="m s">Intensidad ${ESF[q.z].toLowerCase()}</span>` : '')).join('<br>')}</p>${i.c?.length ? `<p class="m s">Calentamiento: ${i.c.map(q => `${pn(q.w)} ${U()} × ${q.r}`).join(', ')}</p>` : ''}${i.o ? `<p class="m s">${esc(i.o)}</p>` : ''}</div>`).join('')}<div class="row"><button class="b g" data-a="abrir" data-id="${id}">Editar</button><button class="b g" data-a="borraSes" data-id="${id}">Borrar</button></div>`);
}
function grafico() {
  const g = $('#graf'); if (!g) return; const x = E(ui.pe), D = [];
  sess().filter(s => s.f).reverse().forEach(s => { const i = s.it.find(i => i.e === ui.pe && i.s.length); if (!i) return; const reps = !usaPeso(x) || x.asist || (x.e === 'corporal' && !i.s.some(q => q.w)); const b = i.s.reduce((a, q) => (reps ? q.r > a.r : e1(x, q) > e1(x, a)) ? q : a); D.push({t: s.t, b, v: reps ? b.r : e1(x, b) * fac(), reps}); });
  const reps = D.every(d => d.reps), A = reps ? D : D.filter(d => !d.reps); if (!A.length) return;
  const m = A.reduce((a, d) => d.v > a.v ? d : a), un = x.u || 'reps';
  g.innerHTML = `<p><b style="font-size:calc(34px*var(--f));letter-spacing:-.03em">${reps ? `${fmt(m.v)} ${un}` : `${fmt(medio(m.v))} ${U()}`}</b><br><span class="m s">${reps ? 'es tu mejor serie' : 'es tu 1RM estimado'}. Mejor serie: ${serieT(x, m.b)}, ${hace(m.t)}.</span></p><div></div>`;
  linea(g.lastChild, A, 'Avance en ' + x.n);
}
const medio = v => Math.round(v * 2) / 2;
function linea(g, A, tit, meta) {
  const W = Math.max(240, g.clientWidth), H = 190, vs = A.map(d => d.v).concat(meta || []), lo = Math.min(...vs), hi = Math.max(...vs), r = hi - lo || hi * .04 || 1, t0 = A[0].t, t1 = A[A.length - 1].t, por = t1 - t0 > 2 * 864e5;
  const X = (d, i) => A.length === 1 ? W / 2 : 12 + (por ? (d.t - t0) / (t1 - t0) : i / (A.length - 1)) * (W - 62), Y = v => 22 + (hi - v) / r * (H - 66), pt = A.map((d, i) => `${X(d, i)} ${Y(d.v)}`), u = A[A.length - 1];
  const ey = v => `<text x="${W}" y="${Y(v) + 5}" text-anchor="end" font-size="13" font-weight="700" fill="var(--mid)">${fmt(Math.round(v * 10) / 10)}</text>`, ejes = [...new Set([hi, lo])].filter(v => !meta || v === meta || Math.abs(Y(v) - Y(meta)) > 15);
  g.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(tit)}: de ${fmt(r1(A[0].v))} el ${fecha(t0)} a ${fmt(r1(u.v))} el ${fecha(t1)}" style="display:block;max-width:100%;margin-top:10px"><defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--red)" stop-opacity=".35"/><stop offset="1" stop-color="var(--red)" stop-opacity="0"/></linearGradient></defs>${ejes.map(v => (v === meta ? '' : `<path d="M0 ${Y(v)}H${W - 44}" stroke="var(--line)"/>`) + (v === meta ? '' : ey(v))).join('')}${meta ? `<path d="M0 ${Y(meta)}H${W - 44}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="3 5"/>${ey(meta)}<text x="2" y="${Y(meta) + (Y(meta) > H / 2 ? 17 : -7)}" font-size="13" font-weight="700" fill="var(--ink)">Objetivo</text>` : ''}${A.length > 1 ? `<path d="M${pt.join('L')}L${X(u, A.length - 1)} ${H - 24}L${X(A[0], 0)} ${H - 24}Z" fill="url(#gl)"/><path d="M${pt.join('L')}" fill="none" stroke="var(--red)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>` : ''}<circle cx="${X(u, A.length - 1)}" cy="${Y(u.v)}" r="7" fill="var(--red)" stroke="var(--card)" stroke-width="3"/><text x="0" y="${H - 4}" font-size="13" fill="var(--mid)">${fecha(t0)}</text>${A.length > 1 ? `<text x="${W}" y="${H - 4}" text-anchor="end" font-size="13" fill="var(--mid)">${fecha(t1)}</text>` : ''}</svg>`;
}

/* ---------- peso corporal y 1RM ---------- */
const iso = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
function estObj(u, c) {
  if (!c.obj || !u) return {p: 0, t: ''};
  const f = u.k - c.obj, ini = c.ini || pesos()[0]?.k || u.k, ll = Math.abs(f) < .05 || (ini - c.obj) * f < 0;
  return ll ? {p: 100, t: 'Llegaste a tu objetivo.'} : {p: Math.max(0, Math.min(100, ini === c.obj ? 0 : (ini - u.k) / (ini - c.obj) * 100)), t: `Te faltan ${fmt(r1(Math.abs(f) * facP()))} ${UP()}.`};
}
function graPeso() { const g = $('#gpeso'); if (!g) return; const n = ui.v === 'pro' ? 0 : ui.rp ?? 90, D = pesos(), A = n ? D.filter(p => p.t >= Date.now() - n * 864e5) : D; if (!A.length) { g.innerHTML = '<p class="m" style="padding-block:20px">Sin registros en este periodo.</p>'; return; } linea(g, A.map(p => ({t: p.t, v: p.k * facP()})), 'Tendencia de peso', (S.cfg.peso?.obj || 0) * facP()); }
function cuadroPeso() {
  const D = pesos(), u = D[D.length - 1], c = S.cfg.peso || {}, A = D.slice(-12); let sv = u ? '<small style="margin-top:auto">Con otro registro verás tu curva.</small>' : '';
  if (A.length > 1) { const v = A.map(p => p.k), a = Math.min(...v), r = Math.max(...v) - a || 1; sv = `<svg viewBox="0 0 140 50" aria-hidden="true"><path d="M${A.map((p, i) => `${4 + i * 132 / (A.length - 1)} ${43 - (p.k - a) / r * 36}`).join('L')}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`; }
  return `<button class="lila" data-a="tab" data-v="peso"><b>Mi peso</b>${u ? `<strong style="margin-top:8px">${pnP(u.k)}<span style="font-size:max(12px,calc(18px*var(--g)))"> ${UP()}</span></strong><small>${c.obj ? estObj(u, c).t : 'Ponte un objetivo'}</small>` : '<small>Registra tu peso y pon un objetivo</small>'}${sv}</button>`;
}
const mejores = guarda1(() => {
  const B = {}, n = {}; for (const s of sess()) for (const i of s.it) { const x = E(i.e); if (!usaPeso(x) || x.asist || x.e === 'banda' || x.e === 'corporal') continue; for (const q of i.s) if (q.w) { n[i.e] = (n[i.e] || 0) + 1; if (!B[i.e] || e1(x, q) > e1(x, B[i.e].q)) B[i.e] = {x, q}; } }
  return Object.values(B).sort((a, b) => n[b.x.id] - n[a.x.id]);
});
/* con barra se muestra el 1RM con sus discos; en máquinas, poleas y mancuernas, la mejor serie que de verdad se hizo, con su propio dibujo */
const elegRM = () => mejores().find(m => m.x.id === aj('rmE')) || mejores()[0], conBar = x => x.e === 'barra' || x.e === 'smith';
const COLB = {'url(#gAc)': 'none', 'url(#gDi)': 'none', '#8886': 'var(--red)', '#8a8e98': '#ffffffc4', '#3a3d45': '#ffffffb8', '#0006': 'var(--red)', '#0004': 'var(--red)', 'var(--line)': '#ffffff45', 'var(--bg)': 'var(--red)', '#fff6': 'var(--red)', '#6d727c': '#ffffffb8'};
const blanco = s => s.replace(/(fill|stroke)="([^"]+)"/g, (t, a, c) => c === 'none' ? t : `${a}="${COLB[c] || '#fff'}"`).replace(/<text[^>]*>/g, t => t.replace(/fill="[^"]+"/, 'fill="var(--red)"'));
function cuadroRM() {
  const m = elegRM(), u = `<span style="font-size:max(12px,calc(18px*var(--g)))"> ${U()}</span>`, ba = !m || conBar(m.x), n = m && medio(e1(m.x, m.q) * fac());
  return `<button class="nar" data-a="rmIr"><b>${ba ? '1RM' : 'Mejor serie'}</b>${m ? `<strong style="margin-top:8px">${ba ? fmt(n) : pn(m.q.w)}${u}</strong><small>${ba ? '' : `× ${fmt(m.q.r)}, `}${esc(m.x.n)}</small>` : '<small>Calcula tu máximo y tus pesos de trabajo</small>'}${blanco(m ? dibujo(m.x, ba ? calza(m.x, n) : vis(m.q.w)) : dibujo({id:'_', e:'barra', n:''}, lb() ? 225 : 100))}</button>`;
}
function salidaRM() {
  const q = ui.rm, m = rm1(q.w, q.r); if (!m) return '<p class="m" style="padding:16px">Escribe un peso y al menos una repetición.</p>';
  const x = q.e && conDiscos(E(q.e)) ? E(q.e) : {id:'_', e:'barra', n:''}, xr = q.e ? E(q.e) : x, bb = conDiscos(xr) ? barraDe(xr) : 0, bajo = p => m * p / 100 < bb - 1e-6, red = p => p === 100 ? medio(m) : calza(xr, m * p / 100), disc = !q.e || conDiscos(E(q.e)), T = [[100,1],[95,2],[90,3],[85,5],[80,8],[75,10],[70,13],[65,16],[60,20]];
  return `<div class="pn nar"><p style="font-weight:700">Tu 1RM estimado</p><p class="enorme n">${fmt(medio(m))} <small>${U()}</small></p>${q.r > 10 ? '<p style="margin-top:8px">Con más de 10 repeticiones el cálculo es menos preciso.</p>' : ''}</div>
  <div class="pn"><h2 class="t3">Pesos de trabajo</h2><p class="m s">${disc ? 'Toca un porcentaje para ver qué discos poner.' : 'Redondeados al salto de peso del ejercicio.'}</p>${disc ? `<div style="max-width:300px;margin:6px auto 0">${dibujo(x, red(q.p))}</div><p class="s" style="text-align:center;font-weight:700;margin-bottom:8px">${bajo(q.p) ? `${fmt(medio(m * q.p / 100))} ${U()} es menos que la barra sola (${fmt(bb)} ${U()}). Usa una barra más liviana o mancuernas.` : `${fmt(red(q.p))} ${U()}. ${textoCarga(x, red(q.p))}`}</p>` : ''}${T.map(([p, r]) => `<button class="pc" data-a="rmPc" data-p="${p}" aria-pressed="${p === q.p}"><b class="n">${p}%</b><span><i style="width:${p}%"></i></span><span class="n">${bajo(p) ? '<span class="m s">menos que la barra</span>' : `<b>${fmt(red(p))} ${U()}</b> <span class="m s">× ${r}</span>`}</span></button>`).join('')}</div>
  <p class="m s" style="padding-block:6px 14px">Es una estimación: promedia las fórmulas de Epley y Brzycki, y las repeticiones son aproximadas. Para probar un máximo real, calienta bien y usa seguros o alguien que te cuide.</p>`;
}
const pintaRM = () => { $('#rmo').innerHTML = salidaRM(); };

/* ---------- ajustes ---------- */
const IA = {car:'<path d="M12 20s-8-4.800-8-10.500A4.300 4.300 0 0 1 12 7.300a4.300 4.300 0 0 1 8 2.200C20 15.200 12 20 12 20zM4.500 12.500H9l1.500-2.500 2.500 4.500 1.500-2h4"/>',aj:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.600M12 18.600v2.600M2.800 12h2.600M18.600 12h2.600M5.500 5.500l1.800 1.800M16.700 16.700l1.800 1.800M18.500 5.500l-1.800 1.800M7.300 16.700l-1.800 1.800"/><circle cx="12" cy="12" r="6.600"/>',n:ICO.n,son:'<path d="M4 10v4h3l5 4V6L7 10zM16 9.500a4 4 0 0 1 0 5M18.500 7a7.500 7.500 0 0 1 0 10"/>',u:'<path d="M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z"/>',gim:'<path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',col:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',dat:'<path d="M12 3v11M7.500 10l4.500 4.500L16.500 10M4 17v3h16v-3"/>',bor:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',inf:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.700v.1"/>'};
IA.dis = '<rect x="4" y="4" width="16" height="6.500" rx="2"/><rect x="4" y="13.500" width="16" height="6.500" rx="2"/>'; IA.act = '<path d="M12 4v11M7 10.500l5 5 5-5M5 20h14"/>';
/* miniaturas de los diseños, con los colores del tema */
function miniD(k) {
  const R = (x, y, w, h, f, r = 3, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`, L = 'var(--line)', V = 'var(--red)', C = (x, y, r, f, s) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${s ? ` stroke="${s}" stroke-width="1.800"` : ''}/>`;
  const bar = R(34, 20.5, 72, 3, '#a3a6ae', 1.5) + [44, 50, 85, 91].map(x => R(x, 10, 5, 24, V, 1.5)).join('');
  return `<svg viewBox="0 0 140 118" aria-hidden="true">${bar}${k === 'tabla' ? [48, 69, 90].map((y, j) => (j === 1 ? R(12, y, 52, 14, L, 4) + R(69, y, 32, 14, L, 4) : R(24, y + 4.5, 28, 5, 'var(--mid)', 2.5, j ? .45 : 1) + R(78, y + 4.5, 14, 5, 'var(--mid)', 2.5, j ? .45 : 1)) + C(119, y + 7, 6.5, j ? 'none' : V, j > 1 ? L : V)).join('') : [54, 79].map(y => C(24, y, 9.5, L) + C(116, y, 9.5, L) + R(52, y - 6, 36, 12, 'var(--ink)', 4)).join('') + R(12, 97, 116, 13, V, 6.5)}</svg>`;
}
const icoA = k => `<svg class="ico" viewBox="0 0 24 24">${IA[k]}</svg>`, mmss = n => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
const TEMA = {sis: 'Automático', cla: 'Claro', osc: 'Oscuro'}, COLO = {rojo: ['Rojo','#e3141c','#c30f17','#ff8085','#8f1016','#3a0c10'], azul: ['Azul','#1f66e5','#1a56c4','#8ab4ff','#143f91','#0d1c3a'], verde: ['Verde','#15803d','#116932','#6ee7a0','#0f5a2c','#0b2516'], naranja: ['Naranja','#c94f0a','#a84108','#ffab73','#83370b','#33180a'], morado: ['Morado','#7c3aed','#6a2bd6','#c4a6ff','#4d2496','#1f1140']};
const LETR = {chi: ['Chica', .76, .9], med: ['Mediana', .84, .94], gra: ['Grande', 1, 1], xgr: ['Muy grande', 1.12, 1.16]};
let temaP = null, aspA = '', luzA = null; const oscuro = matchMedia('(prefers-color-scheme: dark)'); oscuro.addEventListener('change', () => aspecto());
function aspecto() {
  const id = [aj('tema'), aj('col'), aj('let'), oscuro.matches].join(); if (id === aspA) return; aspA = id;
  const R = document.documentElement, t = aj('tema'), c = COLO[aj('col')] || COLO.rojo, st = R.style;
  if (t !== 'sis') { if (temaP === null) temaP = R.dataset.theme || ''; R.dataset.theme = t === 'osc' ? 'dark' : 'light'; } else if (temaP !== null) { if (temaP) R.dataset.theme = temaP; else delete R.dataset.theme; temaP = null; }
  st.setProperty('--red', c[1]); st.setProperty('--yel', c[1]); st.setProperty('--blue', `var(--L,${c[2]}) var(--D,${c[3]})`); st.setProperty('--h1', c[4]); st.setProperty('--h2', c[5]);
  const l = LETR[aj('let')] || LETR.med; st.setProperty('--f', l[1]); st.setProperty('--g', l[2]);
  if (window.UT) try { UT.tema(t === 'osc' || (t === 'sis' && oscuro.matches)); } catch {}
}
// tiempo libre: deslizable y minutos y segundos escritos; k dice qué se está cambiando
const DMAX = 900, eligeT = (n, k) => `<div class="tie" data-k="${k}"><div class="row n" style="justify-content:center;gap:6px;margin-top:12px"><label><input inputmode="numeric" autocomplete="off" maxlength="2" data-n="tm" aria-label="Minutos" value="${Math.floor(n / 60)}"><small>min</small></label><b>:</b><label><input inputmode="numeric" autocomplete="off" maxlength="2" data-n="ts" aria-label="Segundos" value="${String(n % 60).padStart(2, '0')}"><small>seg</small></label></div><input type="range" min="10" max="600" step="5" value="${n}" data-n="tr" aria-label="Tiempo de descanso" aria-valuetext="${mmss(n)}" style="--v:${Math.min(100, (n - 10) / 5.9)}%"><div class="row m s"><span class="g">0:10</span><span>10:00</span></div></div>`;
function ponT(n, de) { const c = $('.tie'), R = c.querySelector('[data-n=tr]'); n = Math.max(0, Math.min(DMAX, Math.round(n))); ui.tt = n; if (de !== 'e') { c.querySelector('[data-n=tm]').value = Math.floor(n / 60); c.querySelector('[data-n=ts]').value = String(n % 60).padStart(2, '0'); } if (de !== 'r') R.value = n; R.style.setProperty('--v', Math.max(0, Math.min(100, (n - 10) / 5.9)) + '%'); R.setAttribute('aria-valuetext', mmss(n)); document.querySelectorAll('[data-tt]').forEach(q => q.textContent = mmss(n)); }
function guardaT() { const c = $('.tie'); if (!c || ui.tt == null) return; const n = ui.tt; ui.tt = null; if (c.dataset.k === 'dd') { ui.dd = Math.max(10, n); setAj('dd', ui.dd); ponT(ui.dd); ui.tt = null; } else { modR(r => { r.it[+c.dataset.k].d = n; }); } }
const sw = (k, t, d = '') => `<button class="sw" role="switch" aria-checked="${!!aj(k)}" data-a="ajT" data-k="${k}"><span class="g"><b>${t}</b>${d ? `<span class="m s">${d}</span>` : ''}</span><i></i></button>`;
const opA = (k, L, n = 3) => `<div class="ops" style="grid-template-columns:repeat(${n},1fr)">${L.map(([v, t]) => `<button data-a="ajO" data-k="${k}" data-v="${v}" aria-pressed="${String(aj(k)) === String(v)}" style="font-size:max(12px,calc(15px*var(--g)))">${t}</button>`).join('')}</div>`;
const opU = (a, v) => `<div class="ops" style="grid-template-columns:1fr 1fr">${[['kg', 'Kilos (kg)'], ['lb', 'Libras (lb)']].map(([k, t]) => `<button data-a="${a}" data-v="${k}" aria-pressed="${k === v}">${t}</button>`).join('')}</div>`;
const BORR = {ses: ['Entrenos', 'entreno', 'entrenos', 'Series, marcas, gráficos y recuperación'], pes: ['Peso corporal', 'registro', 'registros', 'Tu objetivo se mantiene'], rut: ['Rutinas', 'rutina', 'rutinas', ''], ejs: ['Ejercicios que creaste', 'ejercicio', 'ejercicios', 'Si los usaste, saldrán como "Ejercicio borrado"'], cfg: ['Ajustes y metas', '', '', 'Gimnasios, metas, objetivo de peso, unidades, favoritos y aspecto']};
const nB = c => Object.keys(S[c]).length, qB = () => [...ui.bo].filter(nB), txB = () => yLista(qB().map(c => c === 'cfg' ? 'tus ajustes y metas' : c === 'pes' ? pl(nB(c), 'registro de peso', 'registros de peso') : pl(nB(c), BORR[c][1], BORR[c][2])));

/* ---------- acciones ---------- */
const nuevoIt = id => { const x = E(id); return x.u === 'min' ? {e:id,n:1,a:10,b:20,i:0,d:60,...(conZ(x) ? {z: 1} : {})} : x.u === 'seg' ? {e:id,n:3,a:x.r?.[0] ?? 20,b:x.r?.[1] ?? 45,i:0,d:x.r ? 120 : 60} : {e:id,n:3,a:x.r?.[0] ?? 8,b:x.r?.[1] ?? 12,i:2,d:aj('dd') || (['EH','EV','TH','TV','SE','ZA','BI'].includes(x.p) ? 120 : 75)}; };
const modR = f => { const r = clone(S.rut[ui.rid]); f(r); save('rut', ui.rid, r); };
const modS = f => { const s = clone(S.ses[ui.sid]); f(s); save('ses', ui.sid, s); };
const ir = v => { cierraE(); const s = ui.v === 'ses' && !['ses', 'pick'].includes(v) && S.ses[ui.sid]; if (s && s.f && !sEnt(s)) { const id = ui.sid, c = clone(s); save('ses', id, null); aviso('Quedó sin series, así que se borró el entreno', () => save('ses', id, c)); } ui.v = v; ui.nl = 0; ui.oR = 0; ui.mu = null; mn = null; cierra(); render(); };
const TAB = {edit: 'rut', ejem: 'rut', rot: 'rut', peso: 'hoy', rm: 'hoy', rec: 'hoy', sem: 'hoy', aj: 'hoy', met: 'hoy'}, sec = v => v === 'mus' ? sec(ui.mz?.de || 'hoy') : TAB[v] || v; // a qué pestaña pertenece cada pantalla
const abre = (id, i = 0) => { if (sec(ui.v) in ORD) ui.de = sec(ui.v); ui.sid = id; ui.i = i; ui.k = null; ui.ed = null; ui.extra = 0; ir('ses'); };
const nueva = (n, r, it, ds, ro) => { if (activa()) return A.empezar({}); const id = uid(); save('ses', id, {n, r, t: Date.now(), it, ...(ds ? {d: 1} : {}), ...(ro ? {ro} : {})}); ui.d = null; abre(id); };
const conf = (t, p, b, a, d = '', mas = '') => hoja(`${tit(t)}<p>${p}</p><div class="row"><button class="b g" data-a="cierra">Volver</button><button class="b r g" data-a="${a}" ${d}>${b}</button></div>${mas}`);
const PREM = [[8, 'Suave'], [12, 'Media'], [16, 'Alta']];
const RAPC = [['trotar_calle', 'Trotar'], ['Rope_Jumping', 'Cuerda'], ['caminar_calle', 'Caminar'], ['Running_Treadmill', 'Trotadora'], ['Bicycling_Stationary', 'Bici fija'], ['bici_calle', 'Bici calle'], ['Elliptical_Trainer', 'Elíptica'], ['Rowing_Stationary', 'Remo'], ['natacion', 'Natación']];
const A = {
  menu(d, b) { abreM(d.k, b); }, mnV(d) { eligeM(d.v); }, mnM(d) { mn.v = d.m; pintaMn(); },
  pausa3(d, b) { if (M3) b.textContent = M3.pausa() ? 'Pausar' : 'Seguir'; }, lento3(d, b) { if (M3) b.setAttribute('aria-pressed', M3.lento()); }, vista3() { M3?.vista(); },
  obRir(d) { ui.ob.r = +d.k; render(true); },
  obU(d) { const o = ui.ob; if (o.u !== d.k) Object.assign(o, obU(d.k)); render(true); },
  obUp(d) { ui.ob.up = d.k; render(true); },
  obD(d) { const o = ui.ob, k = +d.k, L = o.disc.includes(k) ? o.disc.filter(q => q !== k) : [...o.disc, k]; if (!L.length) return aviso('Deja al menos uno'); o.disc = L; render(true); },
  obMas() { const o = ui.ob, k = Math.round(num($('#obd').value) * 100) / 100; if (!k || k > (o.u === 'lb' ? 130 : 60)) { $('#obd').focus(); return aviso('Revisa el peso del disco'); } if (!o.disc.includes(k)) o.disc.push(k); render(true); },
  obS(d) { ui.ob.s[d.k] = +d.q; render(true); },
  obP(d) {
    const o = ui.ob, p = o.p + +d.d; if (p < 0) return; if (o.p !== 2 || p < 2) { o.p = p; return render(); }
    if (!confir && !o.de) prov = [...new Set([...prov, 'cfg/aj', 'cfg/gym', 'cfg/ini'])];
    ponU(o.u); if (UP() !== o.up) setAj('up', o.up); if (S.cfg.aj?.rir !== +o.r) setAj('rir', +o.r);
    setGim(g => { g.n = o.n.trim() || 'Mi gimnasio'; g.disc = [...o.disc]; g.s = {...g.s, ...o.s}; }); save('cfg', 'ini', {t: Date.now()});
    if (ruts().length) { A.obFin(); return aviso('Tu gimnasio quedó configurado'); } o.p = 3; render();
  },
  obR(d) { ui.ob = null; ui.v = 'hoy'; if (d.i === 'n') return A.nuevaR(); A.usarP(d); ir('hoy'); },
  obFin() { const de = ui.ob?.de; ui.ob = null; ir(de || 'hoy'); },
  obNo() { if (!ui.ob.de) { if (!confir) prov = [...new Set([...prov, 'cfg/ini', 'cfg/aj'])]; if (S.cfg.aj?.rir == null) setAj('rir', +ui.ob.r); save('cfg', 'ini', {t: Date.now()}); aviso('Puedes configurarlo después en Ajustes'); } A.obFin(); }, obAj() { abreIni('aj'); }, obHoy() { abreIni('hoy'); }, noI() { const v = S.cfg.vis; save('cfg', 'vis', {...v, p: 1}); render(true); aviso('Listo, no los muestro más', () => save('cfg', 'vis', v || null)); },
  cardio() { const u = sess().find(solo); ui.c = {e: u ? solo(u).e : 'trotar_calle', r: u ? solo(u).s[0].r : 30, km: '', z: 1, f: ''}; A.pintaC(); },
  pintaC() {
    const c = ui.c, x = E(c.e), y = $('#sheet>div').scrollTop; hoja(`${tit('Registrar cardio')}<div class="ops r3">${RAPC.map(([e, t]) => `<button data-a="tipoC" data-e="${e}" aria-pressed="${e === c.e}">${t}</button>`).join('')}</div>
    ${campo('ce', 'Actividad', c.e)}
    <div><b>Tiempo</b><div class="peso" style="margin-top:6px"><button data-a="pasoC" data-d="-5" aria-label="5 minutos menos">−<small>5</small></button><label><input id="cr" inputmode="decimal" autocomplete="off" data-n="cr" value="${fmt(c.r)}" aria-label="Minutos"><b>min</b></label><button data-a="pasoC" data-d="5" aria-label="5 minutos más">+<small>5</small></button></div></div>
    ${conKm(x) ? `<label>Distancia en km (opcional)<input id="ck" inputmode="decimal" autocomplete="off" data-n="ck" placeholder="5" value="${c.km ? fmt(c.km) : ''}"></label><p id="crit" class="s" style="font-weight:700;min-height:20px">${txtC()}</p>` : ''}
    <div><b>Intensidad</b><div class="ops r3" style="margin-top:6px">${ESF.map((t, i) => `<button data-a="esfC" data-z="${i}" aria-pressed="${i === c.z}">${t}</button>`).join('')}</div></div>
    <label>Fecha, si no es hoy<input id="cf" type="date" max="${iso(Date.now())}" data-c="cf" value="${c.f}"></label><button class="b y big" data-a="guardaC">Guardar cardio</button>`); $('#sheet>div').scrollTop = y;
  },
  tipoC(d) { ui.c.e = d.e; A.pintaC(); }, esfC(d, b) { ui.c.z = +d.z; marca(b); }, pasoC(d) { ui.c.r = Math.max(1, Math.round(ui.c.r + +d.d)); $('#cr').value = fmt(ui.c.r); if ($('#crit')) $('#crit').textContent = txtC(); },
  guardaC() {
    const c = ui.c, x = E(c.e), f = c.f; if (!c.r || c.r > 1440) { $('#cr').focus(); return aviso('Revisa los minutos'); } if (c.km > 500) { $('#ck').focus(); return aviso('Revisa la distancia'); }
    const fin = f && f !== iso(Date.now()) ? new Date(f + 'T12:00').getTime() + c.r * 6e4 : Date.now(); if (f && f > iso(Date.now())) return aviso('Esa fecha todavía no llega');
    const id = uid(), q = {w: 0, r: Math.round(c.r * 100) / 100, t: fin, z: c.z}; if (c.km && conKm(x)) q.km = Math.round(c.km * 100) / 100;
    save('ses', id, {n: x.n, r: '', t: fin - c.r * 6e4, f: fin, it: [{e: c.e, n: 1, a: 10, b: 30, i: 0, d: 0, s: [q]}]}); cierra(); render(true); aviso(`Guardado: ${serieT(x, q)}`, () => save('ses', id, null));
  },
  calA() { const e = itA().e; ui.cal = ui.cal === e ? null : e; cambia($('#cal'), calH()); if (ui.cal) sigue($('#cal')); },
  calS(d) { const it = itA(), x = E(it.e), k = +d.k, [w, n] = calienta(x, ui.ed.w, it)[k]; modS(s => { const i = s.it[ui.i], c = i.c || []; i.c = c.some(q => q.k === k) ? c.filter(q => q.k !== k) : [...c, {k, w: deU(w), r: n}].sort((a, b) => a.k - b.k); }); cambia($('#cal'), calH()); },
  metas(d) { ui.mk = d.k; if (ui.v === 'met') render(true); else ir('met'); }, ordP(d) { ui.po = d.k; render(true); },
  edMet() { ui.em = {...metS()}; A.pintaM(); },
  pintaM() {
    const y = $('#sheet>div').scrollTop, m = ui.em; hoja(`${tit('Series por semana')}<p class="m s">Como guía, unas 10 o más series semanales por músculo suelen dar más crecimiento que pocas. Si estás partiendo, menos también funciona. En cardio, la OMS recomienda 150 a 300 minutos semanales de intensidad moderada.</p>
    <div class="ops r3">${PREM.map(([n, t]) => `<button data-a="preM" data-n="${n}">${t}<small style="display:block;font-weight:600">${n} series</small></button>`).join('')}</div>
    <div>${['cardio', ...MUM].map(q => `<div class="row" style="min-height:52px"><b class="g">${may(q)}</b><button class="ic" data-a="pasoM" data-m="${q}" data-d="-1" aria-label="Menos series de ${q}" ${m[q] ? '' : 'disabled'}><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button><b class="n" style="min-width:30px;text-align:center">${m[q] ? m[q] + (q === 'cardio' ? ' min' : '') : '–'}</b><button class="ic" data-a="pasoM" data-m="${q}" data-d="1" aria-label="Más series de ${q}"><svg viewBox="0 0 24 24">${P.mas}</svg></button></div>`).join('')}</div>
    <button class="b y big" data-a="guardaM">Guardar metas</button>${Object.keys(metS()).length ? '<button class="b" data-a="quitaM">Quitar todas</button>' : ''}`); $('#sheet>div').scrollTop = y;
  },
  preM(d) { ui.em = {...(ui.em.cardio ? {cardio: ui.em.cardio} : {}), ...Object.fromEntries(MUM.slice(0, 13).map(m => [m, +d.n]))}; A.pintaM(); },
  pasoM(d) { if (d.m === 'cardio') { const c = Math.min(900, Math.max(0, (ui.em.cardio ?? (d.d > 0 ? 60 : 0)) + d.d * 30)); if (c) ui.em.cardio = c; else delete ui.em.cardio; return A.pintaM(); } const n = Math.min(40, Math.max(0, (ui.em[d.m] ?? (d.d > 0 ? 7 : 0)) + +d.d)); if (n) ui.em[d.m] = n; else delete ui.em[d.m]; A.pintaM(); },
  guardaM() { save('cfg', 'met', Object.keys(ui.em).length ? {m: ui.em} : null); cierra(); render(true); aviso('Metas guardadas'); },
  quitaM() { const v = S.cfg.met; save('cfg', 'met', null); cierra(); render(true); aviso('Metas quitadas', () => save('cfg', 'met', v)); },
  metaF(d) {
    const g = metF().find(q => q.id === d.id), H = marcas().filter(b => conRM(b.x)).sort((a, b) => b.n - a.n), ids = [...new Set([...(g ? [g.e] : []), ...(d.e ? [d.e] : []), ...H.map(b => b.x.id), ...ruts().flatMap(q => q.it.map(i => i.e)), 'Barbell_Bench_Press_-_Medium_Grip', 'Barbell_Squat', 'Barbell_Deadlift', 'Standing_Military_Press'])].filter(i => conRM(E(i)));
    ui.mfL = ids; hoja(`${tit(g ? 'Meta de fuerza' : 'Nueva meta de fuerza')}${campo('mfe', 'Ejercicio', ids[0])}<p id="mfa" class="m s">${txtMF(ids[0])}</p>
    <div class="row" style="align-items:flex-end"><label class="g">Peso (${U()})<input id="mfw" inputmode="decimal" value="${g ? pn(g.w) : ''}" placeholder="${lb() ? 225 : 100}"></label><label class="g">Repeticiones<input id="mfr" inputmode="numeric" value="${g ? g.r : 1}"></label></div>
    <label>Fecha límite (opcional)<input id="mft" type="date" min="${iso(Date.now() + DIA)}" value="${g?.t ? iso(g.t) : ''}"></label><button class="b y big" data-a="guardaF" data-id="${g?.id || ''}">Guardar meta</button>${g ? `<button class="b" data-a="borraF" data-id="${g.id}">Borrar meta</button>` : ''}`);
  },
  guardaF(d) {
    const e = $('#mfe').value, w = num($('#mfw').value), rp = Math.round(num($('#mfr').value)), f = $('#mft').value, t = f ? new Date(f + 'T23:59').getTime() : 0, v = metF().find(q => q.id === d.id);
    if (!w || w > 700 * fac()) { $('#mfw').focus(); return aviso('Revisa el peso'); } if (rp < 1 || rp > 20) { $('#mfr').focus(); return aviso('Pon entre 1 y 20 repeticiones'); } if (t && t < Date.now() && t !== v?.t) return aviso('Elige una fecha futura');
    const x = E(e), b = marcas().find(q => q.x.id === e), misma = v && v.e === e, kg = v && pn(v.w) === fmt(w) ? v.w : deU(w), g = {id: v?.id || uid(), e, w: kg, r: rp, t, t0: misma ? v.t0 : Date.now(), v0: misma && v.v0 ? v.v0 : Math.max(0, ...(b?.L || []).filter(q => q.t > Date.now() - 90 * DIA).map(q => e1(x, q)))};
    save('cfg', 'fue', {L: v ? metF().map(q => q.id === v.id ? g : q) : [...metF(), g]}); cierra(); ui.mk = 'f'; if (ui.v === 'met') render(true); else ir('met'); aviso('Meta guardada');
  },
  borraF(d) { const v = S.cfg.fue; save('cfg', 'fue', {L: metF().filter(q => q.id !== d.id)}); cierra(); render(true); aviso('Meta borrada', () => save('cfg', 'fue', v)); },
  verPR(d) {
    const b = marcas().find(q => q.x.id === d.id); if (!b) return; const x = b.x, cr = conRM(x);
    const T = cr ? [1, 3, 5, 8, 10, 12].map(n => [n, b.L.filter(q => q.r >= n).reduce((a, q) => !a || q.w > a.w || (q.w === a.w && q.t < a.t) ? q : a, null)]).filter((q, i, L) => q[1]?.w && q[1] !== L[i + 1]?.[1]) : [];
    hoja(`${tit(esc(x.n))}<div class="pn nar" style="margin:0"><p style="font-weight:700">${x.u ? 'Tu mejor marca' : cr || b.w.w ? x.asist ? 'Menor ayuda' : 'Tu peso más alto' : 'Tu mejor serie'}</p><p class="enorme n">${cr || b.w.w ? `${pn(b.w.w)} <small>${U()} × ${b.w.r}</small>` : `${fmt(b.w.r)} <small>${x.u || 'reps'}</small>`}</p><p class="s" style="margin-top:4px">${fecha(b.w.t)}, ${hace(b.w.t)}</p></div>
    ${cr ? `<p><b>1RM estimado:</b> ${fmt(medio(e1(x, b.e) * fac()))} ${U()}, por ${sr(x, b.e)}.</p>` : ''}
    ${x.u === 'min' && b.L.some(q => q.km) ? (() => { const K = b.L.filter(q => q.km), l = K.reduce((a, q) => q.km > a.km ? q : a), v = K.filter(q => q.km >= 1 || x.id === 'natacion').reduce((a, q) => !a || q.km / q.r > a.km / a.r ? q : a, null); return `<div>${[['Más lejos', l], ['Mejor ritmo', v]].filter(q => q[1]).map(([t, q]) => `<div class="row n" style="min-height:40px"><b style="width:96px">${t}</b><span class="g">${sr(x, q)}</span><span class="m s">${fecha(q.t)}</span></div>`).join('')}</div>`; })() : ''}
    ${T.length ? `<div><h3>Lo más pesado según repeticiones</h3>${T.map(([n, q]) => `<div class="row n" style="min-height:38px"><span class="m" style="width:84px">${n === 1 ? '1 rep' : `${n} reps`}</span><b class="g">${sr(x, q)}</b><span class="m s">${fecha(q.t)}</span></div>`).join('')}</div>` : ''}
    ${b.H.length > 1 ? `<div><h3>Cómo fue subiendo</h3>${b.H.slice(-8).reverse().map(q => `<div class="row n" style="min-height:36px"><b class="g">${sr(x, q)}</b><span class="m s">${fecha(q.t)}</span></div>`).join('')}</div>` : ''}
    ${cr ? `<button class="b" data-a="metaF" data-e="${esc(x.id)}">Ponerme una meta aquí</button>` : ''}`);
  },
  hEnt() { ui.h = 'hEnt'; hoja(`${tit('Entreno')}${sw('desc', 'Cronómetro de descanso', 'Parte solo al guardar una serie')}
    <div><h3>Descanso para ejercicios nuevos</h3><p class="m s" style="margin-bottom:8px">Automático: 2:00 en básicos y 1:15 en aislamiento. Cada rutina guarda el suyo.</p>${opA('dd', [[0, 'Automático'], [aj('dd') || ui.dd || 120, 'Elegir tiempo']], 2)}${aj('dd') ? eligeT(aj('dd'), 'dd') : ''}</div>
    ${aj('dd') && ruts().some(r => r.it.length) ? `<button class="b" data-a="ddTodo">Usar <span data-tt>${mmss(aj('dd'))}</span> en todas mis rutinas</button>` : ''}
    ${sw('cal', 'Series de calentamiento', 'Te propone la subida hasta tu peso')}${sw('rir', 'Usar RIR', 'Repeticiones que te quedaban al terminar. Si lo apagas, no se pregunta ni aparece en tus rutinas')}${sw('sug', 'Sugerir peso', 'Te dice cuándo subir según tus entrenos anteriores')}${sw('pri', 'Contar solo el músculo principal', 'En tu volumen y tus metas, sin sumar los de apoyo')}${window.urLuzOk ? sw('luz', 'Pantalla encendida', 'No se apaga mientras entrenas') : ''}
    <div><h3>Si olvidas terminar</h3><p class="m s" style="margin-bottom:8px">El reloj se pausa a los 45 min de tu última serie. Después de este tiempo el entreno se cierra con la hora de esa serie, y puedes retomarlo.</p>${opA('cie', [[2, '2 h'], [3, '3 h'], [4, '4 h'], [0, 'Nunca']], 4)}</div><button class="b y big" data-a="cierraR">Listo</button>`); },
  hAvi() { ui.h = 'hAvi'; hoja(`${tit('Avisos del descanso')}${sw('son', 'Sonido', 'Suena sin pausar tu música')}${aj('son') ? `<div><h3 style="margin-bottom:8px">Volumen del aviso</h3>${opA('vol', [[1, 'Bajo'], [2, 'Medio'], [3, 'Alto']])}</div>` : ''}<p class="m s">Tiene que estar UrTrain abierta y el iPhone sin silenciar. Con la pantalla bloqueada o en otra app no avisa.</p>${window.UT ? sw('not', 'Notificación', 'Con la pantalla apagada o en otra app') : ''}${window.UT && aj('not') && !UT.permiso() ? '<p class="s" style="font-weight:700">Tu celular está bloqueando las notificaciones de UrTrain.</p><button class="b" data-a="permA">Permitir notificaciones</button>' : ''}<button class="b" data-a="pruebaA">Probar ahora</button>${window.UT ? '<button class="b" data-a="prueba5">Probar en 5 segundos con la pantalla apagada</button>' : ''}<button class="b y big" data-a="cierraR">Listo</button>`); },
  hUni() { const G = gims(); hoja(`${tit('Unidades')}<div><h3>Pesos del gimnasio</h3><p class="m s" style="margin-bottom:8px">Series, discos, lastre y 1RM${G.length > 1 ? `. Vale para ${esc(gim().n)}: cada gimnasio recuerda la suya` : ''}.</p>${opU('uniG', U())}</div><div><h3>Peso corporal</h3><p class="m s" style="margin-bottom:8px">Tus registros, el objetivo y la curva.</p>${opU('uniP', UP())}</div><p class="m s">Tu historial se convierte al mostrarlo, sin perder precisión. Los discos y saltos se guardan aparte para kilos y para libras.</p><button class="b" data-a="gimn">Revisar discos y saltos</button><button class="b y big" data-a="cierraR">Listo</button>`); },
  uniG(d) { if (d.v !== U()) ponU(d.v); render(true); A.hUni(); }, uniP(d) { setAj('up', d.v); render(true); A.hUni(); }, gimU(d) { if (d.v !== U()) ponU(d.v); render(true); A.gimn(); },
  hDis() { ui.h = 'hDis'; hoja(`${tit('Diseño del entreno')}<p class="m s">Cambia solo cómo anotas las series. Tus datos quedan igual.</p><div class="dg">${Object.entries(DIS).map(([k, [n, t]]) => `<button data-a="ajO" data-k="dis" data-v="${k}" aria-pressed="${dis() === k}">${miniD(k)}<b>${n}</b><span class="m s">${t}</span></button>`).join('')}</div><button class="b y big" data-a="cierraR">Listo</button>`); },
  hAsp() { ui.h = 'hAsp'; hoja(`${tit('Aspecto')}<div><h3 style="margin-bottom:8px">Tema</h3>${opA('tema', Object.entries(TEMA))}</div><div><h3 style="margin-bottom:8px">Color</h3><div class="ops r5">${Object.entries(COLO).map(([k, c]) => `<button data-a="ajO" data-k="col" data-v="${k}" aria-pressed="${aj('col') === k}" style="font-size:max(12px,calc(13px*var(--g)));padding:8px 2px"><i style="display:block;width:26px;height:26px;border-radius:50%;margin:0 auto 4px;background:${c[1]}"></i>${c[0]}</button>`).join('')}</div></div><div><h3 style="margin-bottom:8px">Tamaño de letra</h3>${opA('let', Object.entries(LETR).map(([k, l]) => [k, l[0]]), 2)}</div><p class="m s">El mapa de músculos mantiene sus colores para que se entienda igual.</p><button class="b y big" data-a="cierraR">Listo</button>`); },
  hDat() { hoja(`${tit('Respaldo y Excel')}<p class="m s">${'Tus datos viven solo en este iPhone. Guarda un respaldo cada cierto tiempo, y siempre antes de cambiar de teléfono o borrar el ícono: al borrarlo se pierden.'}</p><button class="b" data-a="respaldo">Guardar respaldo</button><button class="b" data-a="restaura">Restaurar respaldo</button><button class="b" data-a="excel">Descargar Excel</button>`); },
  actB() { aviso('Buscando…'); buscaAct(true); }, actD() { const u = actu?.u; cierra(); if (u) location.href = u; }, actN() { actu = null; cierra(); },
  hInf() { hoja(`${tit('Acerca de UrTrain')}<p><b>Desarrollado por Ricks</b><br>Versión ${VER} para iPhone<br>Your train, your progress</p><div><h3>Licencia</h3>${LICE.map(q => `<p class="m s" style="margin-top:6px">${q}</p>`).join('')}</div><div><h3>Créditos</h3><p class="m s" style="margin-top:6px">${CRED}</p></div>`); },
  ajT(d) { setAj(d.k, aj(d.k) ? 0 : 1); if (!aj('desc')) { ui.d = null; sonar(); } else if (/^(son|vib|not)$/.test(d.k)) otraS(); A[ui.h](); },
  ajO(d) { const y = $('#sheet>div').scrollTop; setAj(d.k, ['dd', 'vol'].includes(d.k) ? +d.v : d.v); if (d.k === 'vol') { otraS(); toca(0); } render(true); A[ui.h](); $('#sheet>div').scrollTop = y; },
  ddTodo() { guardaT(); const v = clone(S.rut), n = aj('dd'); guardaN(Object.entries(S.rut).map(([id, q]) => ['rut', id, {...q, it: q.it.map(i => ({...i, d: n}))}])); cierra(); render(true); aviso('Descanso cambiado en tus rutinas', () => guardaN(Object.entries(v).map(([id, q]) => ['rut', id, q]))); },
  permA() { UT.abrePermiso(); }, prueba5() { UT.prueba(5000, !!aj('son'), !!aj('vib'), !!aj('not'), aj('vol'), 'Así se verá el aviso'); aviso('Apaga la pantalla ahora'); },
  pruebaA() { if (!aj('son')) return aviso('Activa el sonido'); if (aj('son') && window.UT && UT.mudo()) aviso('Tu celular está en silencio'); toca(aj('vib')); },
  borrar() { ui.bo = new Set(); A.pintaB(); },
  pintaB() {
    const n = qB().length; hoja(`${tit('Borrar registros')}<p class="m s">Elige qué borrar. Para borrar un solo entreno, ábrelo desde el historial en Progreso.</p>${Object.entries(BORR).map(([c, [t, a, b, d]]) => `<button class="sw" role="checkbox" aria-checked="${ui.bo.has(c)}" data-a="marcaB" data-k="${c}" ${nB(c) ? '' : 'disabled'}><span class="g"><b>${t}</b><span class="m s">${nB(c) ? [c === 'cfg' ? '' : pl(nB(c), a, b), d].filter(Boolean).join('. ') : 'Nada que borrar'}</span></span><i class="ck"><svg viewBox="0 0 24 24">${P.ok}</svg></i></button>`).join('')}
    <button class="b" data-a="respaldo">Guardar respaldo antes</button><button class="b y big" style="background:#c8102e" data-a="confB" ${n ? '' : 'disabled'}>${n ? 'Borrar lo elegido' : 'Elige qué borrar'}</button>`);
  },
  marcaB(d) { const y = $('#sheet>div').scrollTop; ui.bo.has(d.k) ? ui.bo.delete(d.k) : ui.bo.add(d.k); A.pintaB(); $('#sheet>div').scrollTop = y; },
  confB() { conf('¿Borrar para siempre?', `Vas a borrar ${txB()}. ${activa() && ui.bo.has('ses') ? 'Incluye el entreno que tienes abierto. ' : ''}Solo podrás deshacerlo durante unos segundos, o con un respaldo.`, 'Sí, borrar', 'borraYa'); },
  borraYa() {
    const L = qB().flatMap(c => Object.keys(S[c]).map(id => [c, id, S[c][id]])); if (!L.length) return cierra();
    guardaN(L.map(([c, id]) => [c, id, null])); ui = {v: 'aj'}; sonar(); cierra(); render(); aviso('Registros borrados', () => guardaN(L));
  },
  tab: d => { if (d.v === 'rm') ui.rm = null; if (d.v === 'sem') ui.sem = 0; ir(d.v); }, cierra,
  mus(d) { if (d.d === 'm') { if (d.m) A.mnM(d); return; } const m = d.m || '', u = ui.mu; if (u?.d === d.d ? esM(u.m, m) || u.m === m : !m) return; ui.mu = m ? {m, d: d.d} : null; render(true); },
  verM(d) { const u = ui.mu, m = d.m || u?.m; if (!m) return; ui.mz = {m: !d.m && u.d === 'v' && /^hombro (ant|lat)/.test(m) ? 'hombro' : m, de: ui.v, y: scrollY, mu: u}; ir('mus'); },
  volverM() { const z = ui.mz; ir(z.de); if (z.mu) { ui.mu = z.mu; render(true); } scrollTo(0, z.y); }, rVol(d) { ui.vr = +d.k; render(true); }, masV() { ui.vm = !ui.vm; render(true); }, priT() { setAj('pri', aj('pri') ? 0 : 1); render(true); }, ejDe(d) { ui.f = {q:'', p:'', e:'', m: d.m}; ir('ej'); },
  siento(d) { const r = S.cfg.rec || {}, h = dkey(Date.now()); save('cfg', 'rec', {k: r.d && r.d !== h ? Math.min(1.25, Math.max(.8, (r.k || 1) + (r.v || 0) * .04)) : r.k || 1, d: h, v: +d.n}); render(true); aviso('Tiempos ajustados'); },
  ssR(d) { modR(r => alternaSS(r.it, +d.i)); render(true); }, ssS() { cierra(); modS(s => alternaSS(s.it, ui.i)); render(true); },
  mesC(d) { ui.cm = Math.min(0, (ui.cm || 0) + +d.d); render(true); }, gbM(d) { ui.gb = d.k; render(true); }, gaM(d) { ui.ga = d.k; render(true); },
  diaC(d) { const L = sess().filter(s => s.f && String(dkey(s.t)) === d.k); if (L.length === 1) return resumen(L[0].id); hoja(`${tit(fecha(L[0].t))}${L.map(s => `<button class="b row" data-a="verS" data-id="${s.id}"><span class="g" style="text-align:start">${esc(s.n)}</span><span>${pl(sEnt(s), 'serie', 'series')}</span></button>`).join('')}`); },
  resAnt() { save('cfg', 'vis', {...S.cfg.vis, s: dkey(mas(lunes(Date.now()), -7))}); ui.sem = -1; ir('sem'); },
  est(d) { const o = estancados().find(o => o.x.id === d.id); if (!o) return; hoja(`${tit(esc(o.x.n))}<div class="pn lila" style="margin:0"><p class="enorme n">${o.sem}</p><p style="font-weight:700">${o.sem === 1 ? 'semana' : 'semanas'} sin superar ${serieT(o.x, {...o.q, i: null})}</p><p class="s" style="margin-top:4px">Lo lograste el ${fecha(o.t)}. Desde entonces lo entrenaste ${pl(o.sin, 'vez', 'veces')}.</p></div><div><h3>Qué probar</h3><p>${CONS[o.c](o)}</p></div><p class="m s">También influyen el sueño, la comida y cuánto descansas entre series. Los estancamientos son normales.</p>${enDesc() ? '' : '<button class="b y big" data-a="confDesc">Hacer semana de descarga</button>'}<button class="b" data-a="varia" data-p="${o.x.p}">Ver variantes del mismo patrón</button>`); },
  varia(d) { ui.f = {q:'', p: d.p, e:'', m:''}; ir('ej'); },
  confDesc() { conf('¿Partir la descarga hoy?', `Durante 7 días tus rutinas empiezan con la mitad de las series, 10% menos de peso y ${conR() ? 'RIR\u00a03' : 'más holgura'}. No se cambia nada en tus rutinas guardadas y puedes terminarla antes.`, 'Partir', 'descarga'); },
  descarga() { save('cfg', 'des', {f: Date.now() + 7 * DIA}); ir('hoy'); aviso('Semana de descarga activada'); }, finDesc() { save('cfg', 'des', null); render(true); aviso('Descarga terminada'); },
  pasoP(d) { const i = $('#pk'); i.value = fmt(Math.max(0, Math.round((num(i.value) + d.d * .1) * 10) / 10)); },
  guardaP() {
    const k = deUP(Math.round(num($('#pk').value) * 100) / 100), f = $('#pf').value; if (k < 20 || k > 400) { $('#pk').focus(); return aviso(`Revisa el peso en ${lbP() ? 'libras' : 'kilos'}`); }
    const t = f && f !== iso(Date.now()) ? new Date(f + 'T12:00').getTime() : Date.now(); if (t > Date.now()) return aviso('Esa fecha todavía no llega');
    const id = String(dkey(t)), v = S.pes[id] && clone(S.pes[id]); save('pes', id, {k, t}); render(true); aviso(v ? 'Peso de ese día actualizado' : 'Peso guardado', () => save('pes', id, v || null));
  },
  borraP(d) { const v = clone(S.pes[d.id]); save('pes', d.id, null); render(true); aviso('Registro borrado', () => save('pes', d.id, v)); },
  rangoP(d, b) { ui.rp = +d.n; marca(b); graPeso(); }, masP() { ui.mp = (ui.mp || 14) + 30; render(true); },
  objetivo() { const c = S.cfg.peso || {}; hoja(`${tit('Peso objetivo')}<label>Quiero llegar a (${UP()})<input id="po" inputmode="decimal" value="${c.obj ? pnP(c.obj) : ''}" placeholder="${lbP() ? 165 : 75}"></label><p class="m s">Si buscas un cambio grande, conviene verlo con un nutricionista.</p><button class="b y big" data-a="guardaO">Guardar objetivo</button>${c.obj ? '<button class="b" data-a="quitaO">Quitar objetivo</button>' : ''}`); },
  guardaO() { const o = deUP(Math.round(num($('#po').value) * 10) / 10); if (o < 35 || o > 300) { $('#po').focus(); return aviso(`Revisa el peso en ${lbP() ? 'libras' : 'kilos'}`); } const D = pesos(), c = S.cfg.peso || {}; save('cfg', 'peso', {obj: o, ini: c.obj === o ? c.ini || 0 : D[D.length - 1]?.k || 0}); cierra(); render(true); aviso('Objetivo guardado'); },
  quitaO() { save('cfg', 'peso', null); cierra(); render(true); },
  rmP(d) { const q = ui.rm; q[d.k] = d.k === 'r' ? Math.min(30, Math.max(1, q.r + +d.d)) : Math.max(0, q.w + +d.d); $('#rm' + d.k).value = fmt(q[d.k]); pintaRM(); },
  rmIr() { ui.rm = null; ir('rm'); }, fijaRM() { const e = ui.rm.e; setAj('rmE', aj('rmE') === e ? '' : e); render(true); },
  rmPc(d) { ui.rm.p = +d.p; pintaRM(); }, rmDe(d) { const m = mejores().find(m => m.x.id === d.id); ui.rm = {w: vis(m.q.w), r: m.q.r, e: d.id, p: 100}; ir('rm'); }, deshacer() { const f = deshaz; deshaz = null; f?.(); unoSolo(); $('#toast').classList.remove('on'); render(true); },
  abrir(d) { abre(d.id, donde(d.id, S.ses[d.id])); },
  mini() { cierraE(); if (ui.ed && ui.k == null) (ui.bor ||= {})[ui.ed.key] = ui.ed; if (!S.ses[ui.sid]?.f) guardaPos(1); ir(ui.de || 'hoy'); },
  entreno() {
    const a = activa(); if (a) return A.abrir({id: a.id}); const R = ruts(), L = ordenR(R);
    hoja(`${tit(R.length ? '¿Qué entrenas hoy?' : 'Empieza a entrenar')}${R.length ? `<div>${L.map(([r, tg]) => { const u = sess().find(s => s.f && s.r === r.id), n = r.it.length; return `<button class="li row el" data-a="${n ? 'empezar' : 'editR'}" data-id="${r.id}"><span class="g">${tg ? `<span class="tag hoyT">${tg}</span>` : ''}<h3>${esc(r.n)}</h3><span class="m s">${n ? `${pl(n, 'ejercicio', 'ejercicios')}, ${u ? hace(u.t) : 'aún sin hacer'}` : 'Sin ejercicios. Toca para agregarlos'}</span></span>${n ? chicaF(musR(r.it).w) : ''}<svg class="ico" viewBox="0 0 24 24">${P.der}</svg></button>`; }).join('')}</div>` : '<p>Todavía no tienes rutinas. Crea una y te diré cuál toca cada día, o parte ahora sin rutina.</p>'}
    ${R.length ? '<div class="row"><button class="b g" data-a="libre">Entreno libre</button><button class="b g" data-a="nuevaR">Crear rutina</button></div>' : '<button class="b y big" data-a="nuevaR">Crear rutina</button><button class="b" data-a="libre">Entreno libre</button>'}`);
  },
  empezar(d) { const a = activa(); if (a) return conf('Ya tienes un entreno abierto', `"${esc(a.n)}" sigue sin terminar. Ciérralo o síguelo antes de empezar otro.`, 'Seguir ese', 'abrir', `data-id="${a.id}"`); const r = S.rut[d.id], ds = enDesc(), p = rotP(); let ro = d.ro;
    if (p && ro == null) { const j = p.L.findIndex((q, n) => p.L[(p.i + n) % p.L.length].r === d.id); if (!j) ro = p.q.k; else if (j > 0) return A.rotQ(p, j, d.id); }
    nueva(r.n, d.id, r.it.map(q => ({...q, ...(ds ? {n: Math.ceil(q.n / 2), i: Math.max(3, q.i)} : {}), s: []})), ds, ro); },
  libre() { const a = activa(); a ? A.empezar({}) : nueva('Entreno libre', '', []); },
  rotQ(p, j, id) { // eligió otra rutina del ciclo: adelantarla o hacerla solo hoy
    const n = p.L.length, x = p.L[(p.i + j) % n], T = [...Array(j)].map((_, k) => p.L[(p.i + k) % n]), nm = esc(S.rut[id].n), b = (ro, y, t, q) => `<button class="b ${y}" data-a="empezar" data-id="${id}" data-ro="${esc(ro)}"><b>${t}</b><span>${q}</span></button>`;
    hoja(`${tit(`${p.man ? 'Mañana' : 'Hoy'} toca ${esc(nomQ2(p.q))}`)}<p class="m">Elegiste ${nm}. ¿Qué hacemos con la rotación?</p><div class="elj">${b(x.k, 'y', T.length === 1 && !T[0].r ? `Adelantar ${nm}` : `Saltar a ${nm}`, `Te saltas ${T.length > 2 ? `${T.length} días` : yLista(T.map(q => q.r ? esc(nomQ(q)) : 'el descanso'))}. Mañana toca ${esc(nomQ2(p.L[(p.i + j + 1) % n]))}`)}${b('', '', 'Solo por hoy', `Mañana toca ${esc(nomQ2(p.man || p.q.r ? p.q : p.L[(p.i + 1) % n]))}`)}</div>`);
  },
  rotT() {
    const c = S.cfg.rot, p = rotP(), h = +dia0(Date.now()); if (p) { save('cfg', 'rot', {...c, on: 0, k: p.q.k, d: p.man ? +mas(dia0(h), 1) : h, t: Date.now()}); return render(true); }
    if (rotL().some(q => q.r)) { save('cfg', 'rot', {...c, on: 1, d: Math.max(c.d || h, h), t: Date.now()}); return render(true); }
    const R = ruts(), L = R.slice(0, MAXR).map(r => ({k: uid(), r: r.id})); if (!L.length) return; save('cfg', 'rot', {on: 1, L, k: (L[sigueR(R)] || L[0]).k, d: h, t: Date.now()}); ir('rot'); aviso('Agrega tus descansos y ordena el ciclo');
  },
  rotD(d) {
    const p = rotP(), i = p.L.findIndex(q => q.k === d.k), q = p.L[i], k = `data-k="${esc(d.k)}"`; if (!q) return;
    opcM(`Día ${i + 1}: ${esc(nomQ2(q))}`, [(i !== p.i || p.man) && ['hoy', 'Hoy toca este día', 'rotH', k], ['cam', 'Cambiar', 'rotE', k], i && ['up', 'Subir', 'rotM', `${k} data-d="-1"`], i < p.L.length - 1 && ['dn', 'Bajar', 'rotM', `${k} data-d="1"`], ['bo', 'Quitar del ciclo', 'rotX', k]]);
  },
  rotH(d) { const v = S.cfg.rot; ponRot(rotL(), d.k); cierra(); render(true); aviso(`Hoy toca ${nomQ2(rotP().q)}`, () => { save('cfg', 'rot', v); }); },
  rotM(d) { const L = rotL(), i = L.findIndex(q => q.k === d.k), j = d.j != null ? d.j : i + +d.d; if (i < 0 || !L[j] || i === j) return; L.splice(j, 0, L.splice(i, 1)[0]); ponRot(L); if (d.d) cierra(); render(true); if (d.d) cruza('#rol .rl', i, j); },
  rotE(d) {
    const p = rotP(); if (!d.k && p.L.length >= MAXR) return aviso(`El ciclo llega hasta ${MAXR} días`); if (d.r != null) return A.rotG(d);
    const k = d.k ? `data-k="${esc(d.k)}"` : '', a = d.k && p.L.find(q => q.k === d.k).r;
    hoja(`${tit(d.k ? '¿Qué toca ese día?' : '¿Qué rutina agregas?')}<div class="lme">${ruts().map(r => `<button data-a="rotG" data-r="${r.id}" ${k}><span class="g"><b class="${a === r.id ? 'si' : ''}">${esc(r.n)}</b><small>${r.it.length ? datoR(r.it) : 'Sin ejercicios'}</small></span>${chicaF(musR(r.it).w)}</button>`).join('')}${d.k ? `<button data-a="rotG" data-r="0" ${k}><span class="g"><b class="${a ? '' : 'si'}">Descanso</b></span>${luna}</button>` : ''}</div>`);
  },
  rotG(d) { // agrega un día al final, o cambia el que se tocó
    const L = clone(rotL()), x = d.k && L.find(q => q.k === d.k), r = d.r === '0' ? 0 : d.r; if (x) { x.r = r; if (!L.some(q => q.r)) return aviso('Deja al menos una rutina en el ciclo'); } else L.push({k: uid(), r});
    ponRot(L); cierra(); render(true); if (!x) document.querySelector('.dos')?.scrollIntoView({block: 'center', behavior: quieta() ? 'auto' : 'smooth'});
  },
  rotX(d) {
    const v = S.cfg.rot, p = rotP(), i = p.L.findIndex(q => q.k === d.k), L = p.L.filter(q => q.k !== d.k); if (!L.some(q => q.r)) return aviso('Deja al menos una rutina en el ciclo');
    if (i === p.i) save('cfg', 'rot', {on: 1, L, k: p.L[(i + 1) % p.L.length].k, d: +(p.man ? mas(dia0(Date.now()), 1) : dia0(Date.now())), t: Date.now()}); else ponRot(L); cierra(); render(true); aviso('Día quitado', () => save('cfg', 'rot', v));
  },
  nuevaR() { const id = uid(); save('rut', id, {n: 'Rutina ' + (ruts().length + 1), o: Math.max(0, ...ruts().map(r => r.o || 0)) + 1, it: []}); ui.rid = id; ir('edit'); },
  editR(d) { ui.rid = d.id; ir('edit'); },
  moverR(d) { const R = ruts(), i = R.findIndex(r => r.id === d.id), j = i + +d.d; if (!R[j]) return; [R[i], R[j]] = [R[j], R[i]]; R.forEach(({id, ...r}, k) => r.o !== k + 1 && save('rut', id, {...r, o: k + 1})); render(true); cruza('#v .li', i, j); }, ordR() { cierra(); ui.oR = !ui.oR; $('#v').innerHTML = V.rut(); },
  usarP(d) { let o = Math.max(0, ...ruts().map(r => r.o || 0)); const p = PLANT[d.i]; guardaN(p.r.map(([n, l]) => ['rut', uid(), {n, o: ++o, it: itP(l), de: p.k}])); cierra(); aviso(`Agregué ${pl(p.r.length, 'rutina', 'rutinas')} a tu lista`); render(true); },
  verP(d) { const p = PLANT[d.i]; hoja(`${tit(p.n)}<p class="m">${p.d}</p>${p.r.map(([n, l]) => `<div><h3>${n}</h3><div class="lme">${itP(l).map(q => { const x = E(q.e); return `<div>${foto(x, 'th ch')}<span class="g"><b>${esc(x.n)}</b><small>${q.n} series de ${q.a} a ${q.b}${x.u ? ' segundos' : ''}</small></span></div>`; }).join('')}</div></div>`).join('')}${deP(p).length ? '<b class="ya">Ya está en tu lista</b>' : `<button class="b y big" data-a="usarP" data-i="${d.i}">Agregar a mis rutinas</button>`}`); },
  quitaP(d) { const L = deP(PLANT[d.i]); conf('¿Quitar de tu lista?', `Se ${L.length > 1 ? 'borran las rutinas' : 'borra la rutina'} ${esc(yLista(L.map(r => r.n)))}, con los cambios que les hayas hecho. Tus entrenos anteriores se mantienen.`, 'Quitar', 'quitaPs', `data-i="${d.i}"`); },
  quitaPs(d) { const L = deP(PLANT[d.i]).map(({id, ...q}) => ['rut', id, q]); cierra(); guardaN(L.map(q => ['rut', q[1], null])); render(true); aviso('Rutinas quitadas', () => guardaN(L)); },
  menuR(d) { const r = S.rut[d.id], id = `data-id="${d.id}"`, n = r.it.length; opcM(esc(r.n), [n && ['play', 'Entrenar', 'empezar', id], ['ed', n ? 'Ver y editar' : 'Agregar ejercicios', 'editR', id], ['du', 'Duplicar', 'dupR', id], ruts().length > 1 && ['or', 'Cambiar el orden', 'ordR'], ['bo', 'Borrar rutina', 'borraR', id]]); },
  dupR(d) { const r = clone(S.rut[d.id || ui.rid]), id = uid(); r.n += ' (copia)'; delete r.de; r.o = Math.max(...ruts().map(q => q.o || 0)) + 1; cierra(); save('rut', id, r); if (d.id) render(true); else { ui.rid = id; render(); } aviso('Copia creada'); },
  borraR(d) { const id = d.id || ui.rid, r = S.rut[id]; if (d.id) { cierra(); save('rut', id, null); render(true); } else { save('rut', id, null); ir('rut'); } aviso('Rutina borrada', () => save('rut', id, r)); },
  moverE(d) { const i = +d.i, j = i + +d.d; modR(r => { [r.it[i], r.it[j]] = [r.it[j], r.it[i]]; }); render(true); cruza('#v .li', i, j); },
  zR(d) { modR(r => { r.it[+d.i].z = +d.k; }); render(true); }, zS(d, b) { ui.ed.z = +d.k; marca(b); autoS(); },
  quitaE(d) { const id = ui.rid, v = clone(S.rut[id]); modR(r => r.it.splice(+d.i, 1)); render(true); aviso('Ejercicio quitado', () => save('rut', id, v)); },
  pick(d) { ui.pick = {k: d.k, i: +d.i || 0}; if (d.k === 'cambR') filtraPor(S.rut[ui.rid].it[+d.i].e); else if (d.k === 'cambS') filtraPor(itA().e); else ui.f = null; ir('pick'); },
  volverPick() { ir(ui.pick.k.endsWith('R') ? 'edit' : 'ses'); },
  elige(d) {
    const {k, i} = ui.pick, id = d.id;
    if (k === 'addR') { modR(r => { const j = r.it.findIndex(q => q.e === id); j >= 0 ? r.it.splice(j, 1) : r.it.push(nuevoIt(id)); }); return relista(); }
    if (k === 'cambR') modR(r => { r.it[i] = !E(id).u === !E(r.it[i].e).u ? {...r.it[i], e: id} : nuevoIt(id); });
    if (k === 'addS') { modS(s => s.it.push({...nuevoIt(id), s: []})); ui.i = S.ses[ui.sid].it.length - 1; ui.k = null; ui.extra = 0; }
    if (k === 'cambS') { modS(s => { const o = s.it[ui.i], n = {...(!E(id).u === !E(o.e).u ? o : nuevoIt(id)), e: id, s: [], o: ''}; delete n.c; if (o.s.length) { s.it.splice(ui.i + 1, 0, {...n, n: Math.max(1, o.n - o.s.length)}); o.n = o.s.length; ui.i++; } else s.it[ui.i] = n; }); ui.k = null; ui.extra = 0; }
    A.volverPick();
  },
  fav(d, b) { const L = favs(), si = !L.includes(d.id); save('cfg', 'fav', {L: si ? [...L, d.id] : L.filter(q => q !== d.id)}); b.setAttribute('aria-pressed', si); if (ui.f?.v && !$('#sheet.on')) relista(); }, filF(d, b) { ui.f.v = ui.f.v ? 0 : 1; ui.nl = 0; b.setAttribute('aria-pressed', !!ui.f.v); relista(); },
  ver: d => ficha(d.id), masL() { ui.nl = (ui.nl || 40) + 60; relista(); },
  nuevoE(d) {
    const x = d.id ? E(d.id) : {n: ui.f?.q || '', e:'placas', p:'EH', m:'pecho', s:[], t:[]};
    hoja(`${tit(d.id ? 'Editar ejercicio' : 'Nuevo ejercicio')}<label>Nombre<input id="nn" value="${esc(x.n)}" placeholder="Remo en máquina X"></label>${campo('ne', 'Equipo', x.e)}${campo('np', 'Movimiento', x.p)}${campo('nm', 'Músculo principal', x.m)}${campo('ns', 'Músculo secundario', x.s[0] || '')}<div><b class="s">Se mide en</b><input type="hidden" id="nu" value="${x.u || ''}"><div class="ops r3" style="margin-top:6px">${[['', 'Peso y reps'], ['seg', 'Segundos'], ['min', 'Minutos']].map(([v, t]) => `<button data-a="midE" data-v="${v}" aria-pressed="${v === (x.u || '')}">${t}</button>`).join('')}</div></div><label>Técnica, un paso por línea<textarea id="nt" rows="4">${esc(x.t.join('\n'))}</textarea></label><button class="b y big" data-a="guardaE" data-id="${esc(d.id || '')}">Guardar ejercicio</button>`);
  },
  midE(d, b) { $('#nu').value = d.v; marca(b); },
  guardaE(d) {
    const g = i => $('#' + i).value.trim(); if (!g('nn')) { $('#nn').focus(); return aviso('Ponle un nombre'); }
    const o = {n: g('nn').slice(0, 90), e: g('ne'), p: g('np'), m: g('nm'), s: g('ns') && g('ns') !== g('nm') ? [g('ns')] : [], t: g('nt').split('\n').map(q => q.trim()).filter(Boolean).slice(0, 12), x: ''}; const u = g('nu') || (o.e === 'cardio' ? 'min' : ''); if (u) o.u = u;
    save('ejs', d.id || 'm' + uid(), o); cierra(); aviso('Ejercicio guardado'); if (!d.id) ui.f = {q: o.n, p:'', e:'', m:''}; render();
  },
  borraE(d) { const x = clone(S.ejs[d.id]); if (Object.values(S.rut).some(r => r.it.some(q => q.e === d.id)) || Object.values(S.ses).some(s => s.it.some(q => q.e === d.id))) return aviso('Está en tus rutinas o en tu historial, así que no se borra.'); save('ejs', d.id, null); cierra(); render(true); aviso('Ejercicio borrado', () => save('ejs', d.id, x)); },
  masS(d) { const i = +d.i, n = Math.min(20, Math.max(1, S.ses[ui.sid].it[i].s.length, +d.n + +d.d)); modS(s => { s.it[i].n = n; }); if (i === ui.i && +d.d < 0) ui.extra = 0; render(true); if ($('#sheet.on')) A.orden(); },
  mueveS(d) {
    const id = ui.sid, v = clone(S.ses[id]), i0 = ui.i, L = clone(v.it), act = L[ui.i], ss = L.filter(q => q.g).length, b = reordena(L, +d.i, +d.b); if (b === +d.i && L.every((q, i) => q.e === v.it[i].e)) return;
    const pon = i => { const k = ui.ed && ui.sid + ui.i + S.ses[id].it[ui.i].e + '_'; if (k && ui.ed.key.startsWith(k)) ui.ed.key = ui.sid + i + S.ses[id].it[ui.i].e + '_' + ui.ed.k; ui.i = i; }; // no perder lo que ya escribió
    pon(L.indexOf(act)); modS(s => { s.it = L; }); if (!aj('mov')) setAj('mov', 1); render(true);
    if ($('#sheet.on')) { A.orden(); cruza('#sheet .ord', +d.i, b); } else aviso(L.filter(q => q.g).length < ss ? 'Orden cambiado. Se separó la superserie.' : 'Orden cambiado', () => { if (ui.sid === id) pon(i0); save('ses', id, v); });
  },
  orden() {
    const s = S.ses[ui.sid], y = $('#sheet>div').scrollTop, r = comoHoy(s), U = s.it.length - 1;
    hoja(`${tit('Orden y series de hoy')}<div>${s.it.map((q, i) => `<div class="ord"><span class="card">${foto(E(q.e), 'th ch')}<span class="g"><b>${esc(E(q.e).n)}</b><br><span class="m s">${q.s.length ? `${q.s.length} de ${q.n} hechas` : 'Sin empezar'}${grupo(s.it, i).length > 1 ? ', en superserie' : ''}</span></span></span><div class="row">${ic('up', 'mueveS', `data-i="${i}" data-b="${i - 1}" ${i ? '' : 'disabled'}`, 'Subir')}${ic('dn', 'mueveS', `data-i="${i}" data-b="${i + 1}" ${i < U ? '' : 'disabled'}`, 'Bajar')}<span class="g"></span>${cuantas(i, q.n, q.s.length)}</div></div>`).join('')}</div>${r ? `<div class="blk" style="margin:0"><p class="m s">Estos cambios son solo para hoy.</p><button class="b" data-a="aRutina">Guardarlos en la rutina ${esc(r.n)}</button></div>` : ''}<button class="b y big" data-a="cierra">Listo</button>`); $('#sheet>div').scrollTop = y;
  },
  aRutina() { const s = S.ses[ui.sid], v = clone(S.rut[s.r]), n = comoHoy(s), id = s.r; if (!n) return; save('rut', id, n); cierra(); aviso('Guardado en ' + v.n, () => save('rut', id, v)); },
  irE(d) { cierraE(); if (ui.ed && ui.k == null) (ui.bor ||= {})[ui.ed.key] = ui.ed; ui.i = +d.i; ui.k = null; ui.extra = 0; render(); },
  paso(d) { const x = E(itA().e), e = ui.ed; e.w = mueve(x, e.w, +d.d); $('#pw').value = fmt(e.w).replace(/\./g, ''); pintaCarga(); autoS(); },
  pasoT(d) { const e = ui.ed, k = pasoR(E(itA().e)); e.r = e.r == null ? e.base : Math.max(k > 1 ? 0 : 1, e.r + d.d * k); $('#pr').value = fmt(e.r).replace(/\./g, ''); $('#prl').classList.remove('falta'); pintaP(); autoS(); },
  sinR() { ui.ed.i = null; setAj('rir', 0); render(true); aviso('Listo, sin RIR. Lo prendes en Ajustes, Entreno.', () => setAj('rir', 1)); },
  rir(d, b) { const no = ui.ed.i === +d.r; ui.ed.i = no ? null : +d.r; autoS(); if (enT(E(itA().e))) { ui.ra = ''; return render(true); } marca(b, no); $('#rirt').textContent = no ? usoR() ? '' : RIRN : RIRT[+d.r]; },
  rirA() { ui.ra = ui.ra === ui.ed.key ? '' : ui.ed.key; render(true); }, pend() { if (ui.k != null) return A.cancS(); aviso(`Primero marca la serie ${ui.ed.k + 1}`); },
  /* quitar el visto: la última serie vuelve a quedar por hacer, con lo que tenía. Las de antes, y las de un entreno terminado, se abren para editarlas */
  desm(d) {
    const id = ui.sid, i = ui.i, it = itA(), k = +d.k, x = E(it.e), v = clone(S.ses[id]), q = it.s[k]; if (S.ses[id].f || ui.k != null || k < it.s.length - 1) return A.edS(d);
    modS(s => { sinP2(s, s.it[i].s.pop()?.t); }); if (ui.d?.s === id && ui.d.i === i) { ui.d = null; sonar(); } ui.extra = k >= it.n ? 1 : 0;
    ui.ed = {key: id + i + it.e + '_' + k, k, w: visE(x, q.w), r: q.r, base: q.r, i: q.i == null ? null : Math.min(4, q.i), z: q.z}; render(true); aviso(`Serie ${k + 1} desmarcada`, () => { save('ses', id, v); ui.ed = null; ui.extra = 0; });
  },
  hecha() {
    if (ui.k != null) return A.cancS(); const e = ui.ed, it = itA(), x = E(it.e), nuevaS = true, q = armaS(it, x, e, null, tNueva(S.ses[ui.sid]));
    if (!q.r) { $('#prl').classList.add('falta'); return aviso(x.u ? 'Anota cuánto tiempo hiciste' : 'Anota cuántas repeticiones hiciste'); }
    if (q.r > rMax(x)) return aviso(x.u ? 'Revisa el tiempo' : 'Revisa las repeticiones');
    const mx = Math.max(0, ...Object.values(S.ses).flatMap(s => s.it.flatMap(i => i.e === it.e ? i.s.map(p => p.w) : []))); if (pideP(x) && !x.asist && x.e !== 'banda' && !e.alto && (q.w > 500 || (mx && q.w > mx * 3 && q.w - mx > 60))) { e.alto = 1; return aviso(`¿${fmt(e.w)} ${U()}? ${mx ? `Tu peso más alto es ${pn(mx)} ${U()}. ` : ''}Toca de nuevo si está bien.`); }
    if (!q.w && usaPeso(x) && !['corporal','banda'].includes(x.e) && !x.asist && !e.cero) { e.cero = 1; return aviso(`Está en 0 ${U()}. Pon el peso, o toca de nuevo para guardarla así.`); }
    const bp = marcas().find(b => b.x.id === it.e), pr = nuevaS && bp && bp.H.some(p => dkey(p.t) !== dkey(q.t)) && masQ(x, q, bp.w);
    modS(s => { sumaP(s, x, q); s.it[ui.i].s[e.k] = q; }); if (ui.bor) delete ui.bor[e.key]; ui.k = null; ui.ed = null; ui.extra = 0;
    const I = S.ses[ui.sid].it, pend = I.some(i => i.s.length < i.n), yo = I[ui.i].s.length, V0 = nuevaS && !S.ses[ui.sid].f ? grupo(I, ui.i).filter(k => I[k].s.length < I[k].n) : [];
    const de = ui.i; let pausa = true; if (grupo(I, ui.i).length > 1 && V0.length) { const min = Math.min(...V0.map(k => I[k].s.length)), C0 = V0.filter(k => I[k].s.length === min), sg = C0.find(k => k > ui.i) ?? C0[0]; pausa = min >= yo; if (sg !== ui.i) { ui.i = sg; aviso(`${pausa ? 'Descansa y sigue' : 'Sin descanso'}: ${E(I[sg].e).n}`); } if (!pausa) { ui.d = null; sonar(); } }
    if (nuevaS && !S.ses[ui.sid].f && pend && it.d && pausa && aj('desc')) descanso(it.d); else if (nuevaS && !pend && ui.d) { ui.d = null; sonar(); }
    const mc = metF().find(g => g.e === it.e && q.w >= g.w - 1e-3 && q.r >= g.r && !E(g.e).asist && progF(g).ok === q.t); if (mc) aviso(`¡Meta cumplida! ${sr(x, q)}`); else if (pr) aviso(`Nuevo PR, ${x.u ? 'tu mejor marca' : igual(q.w, bp.w.w) ? 'más repeticiones' + (q.w ? ' con ese peso' : '') : x.asist ? 'con menos ayuda' : 'tu peso más alto'}: ${sr(x, q)}`); render(ui.i === de);
  },
  extra() { ui.extra = 1; render(true); }, edS(d) { cierraE(); const q = itA().s[+d.k]; if (!q) return; ui.k = +d.k; ui.ob = {id: ui.sid, i: ui.i, k: +d.k, q: clone(q)}; ui.ed = null; ui.extra = 1; render(true); if (enT(E(itA().e))) sigue($('.f.ac')?.nextElementSibling); else scrollTo({top: 0, behavior: quieta() ? 'auto' : 'smooth'}); }, cancS() { cierraE(); render(true); },
  borraS() { const id = ui.sid, v = clone(S.ses[id]), o = ui.ob, k = ui.k; if (k == null) return; if (o && v.it[o.i]?.s[o.k]) v.it[o.i].s[o.k] = o.q; ui.k = null; ui.ed = null; ui.extra = 0; ui.ob = null; modS(s => { const q = s.it[ui.i].s.splice(k, 1)[0]; sinP2(s, q?.t); }); render(true); aviso('Serie borrada', () => { save('ses', id, v); ui.ed = null; }); },
  menuS() {
    const s = S.ses[ui.sid], i = ui.i, it = s.it[i], x = E(it.e); opcM(esc(x.n), [['cam', 'Cambiar ejercicio', 'pick', 'data-k="cambS"'], pideP(x) && ['aj', conDiscos(x) ? 'Ajustar barra, discos y salto' : x.e === 'placas' || x.e === 'polea' ? 'Editar los pesos de esta máquina' : 'Cambiar el salto de peso', 'ajuste'], ['no', it.o ? 'Cambiar la nota' : 'Escribir una nota', 'notaS'], i < s.it.length - 1 && ['ss', junto(s.it, i) ? 'Separar superserie' : 'Superserie con el siguiente', 'ssS'], !s.f && s.it.length > 1 && ['or', 'Orden y series', 'orden'], ['dis', 'Cambiar el diseño', 'hDis'], ['bo', 'Quitar ejercicio de hoy', 'quitaS']]);
  },
  notaS() { const it = itA(); hoja(`${tit('Nota')}<label>${esc(E(it.e).n)}<textarea id="nota" data-c="nota" rows="3" maxlength="200" placeholder="Asiento en 4, agarre ancho…">${esc(it.o || '')}</textarea></label><button class="b y big" data-a="cierraR">Listo</button>`); },
  quitaS() { cierra(); const id = ui.sid, v = clone(S.ses[id]); modS(s => s.it.splice(ui.i, 1)); ui.k = null; ui.ed = null; render(); aviso('Ejercicio quitado de hoy', () => { save('ses', id, v); ui.ed = null; }); },
  ajuste() {
    const x = E(itA().e), pq = x.e === 'placas' || x.e === 'polea', n = (k, l, v) => `<label>${l}<input id="aj${k}" inputmode="decimal" data-c="aj" data-k="${k}" value="${fmt(v)}"></label>`;
    hoja(`${tit(conDiscos(x) ? 'Barra, discos y salto' : pq ? 'Pesos de la máquina' : 'Salto de peso')}<p class="m s">${esc(x.n)}. Se guarda para este ejercicio en ${esc(gim().n)}.</p>${n('inc', (pq ? 'Cuánto sube cada placa' : 'Cuánto sube o baja cada toque') + ` (${U()})`, inc(x))}<div class="ops">${(lb() ? [1,2.5,5,10,15,20] : [1,1.25,2.5,5,7.5,10]).map(k => `<button data-a="ajIn" data-k="${k}" aria-pressed="${inc(x) === k}">${fmt(k)}</button>`).join('')}</div>
    ${pq ? `<label>Pesos exactos, si los saltos no son iguales<input id="ajpl" data-c="ajpl" inputmode="text" placeholder="5 10 17,5 25 32" value="${(pila(x) || []).map(q => String(q).replace('.', ',')).join(' ')}"></label><p class="m s">Escribe los números de las placas separados por espacios. Déjalo vacío para usar el salto de arriba.</p>` : ''}
    ${conDiscos(x) ? n('b', 'Peso de la barra o carro (0 si no lo cuentas)', barraDe(x)) + `<div><b class="s">Dónde van los discos</b><div class="ops" style="grid-template-columns:1fr 1fr;margin-top:6px">${[[2, 'Los dos lados'], [1, 'Un solo extremo']].map(([v, t]) => `<button data-a="ajL" data-v="${v}" aria-pressed="${v === lados(x)}">${t}</button>`).join('')}</div></div>` : ''}<button class="b" data-a="gimn">Discos y saltos de mi gimnasio</button><button class="b y big" data-a="cierraR">Listo</button>`);
  },
  ajL(d, b) { setCfgE(itA().e, {l: +d.v}); marca(b); }, ajIn(d, b) { $('#ajinc').value = fmt(+d.k); setCfgE(itA().e, {inc: +d.k}); marca(b); },
  cierraR() { guardaT(); cierra(); render(true); }, pausa(d) { const q = S.rut[ui.rid].it[+d.i]; ui.tt = null; hoja(`${tit('Descanso entre series')}<p class="m">${esc(E(q.e).n)}</p>${eligeT(q.d, d.i)}<p class="m s">Con 0:00 no parte el cronómetro.</p><button class="b y big" data-a="cierraR">Listo</button>`); },
  gimn() {
    const G = gims(), g = gim(), T = [...new Set([...DISU(), ...g.disc])].sort((a, b) => b - a), n = (k, l, v) => `<label>${l}<input id="gs${k}" inputmode="decimal" data-c="gs" data-k="${k}" value="${fmt(v)}"></label>`, y = $('#sheet>div').scrollTop;
    hoja(`${tit('Mi gimnasio')}${G.length > 1 ? `<div class="ops r3">${G.map(q => `<button data-a="gimUsa" data-id="${esc(q.id)}" aria-pressed="${q.id === g.id}" style="overflow-wrap:anywhere;padding:6px">${esc(q.n)}<small style="display:block;font-weight:600">${(q.u || aj('u')) === 'lb' ? 'libras' : 'kilos'}</small></button>`).join('')}</div>` : ''}
    <label>Nombre<input id="gn" data-c="gn" maxlength="30" value="${esc(g.n)}"></label>
    <div><h3 style="margin-bottom:8px">¿En qué vienen los pesos?</h3>${opU('gimU', U())}</div>
    <div><h3>Discos que hay</h3><p class="m s" style="margin-bottom:8px">Con los marcados se calcula qué poner por lado.</p><div class="ops">${T.map(k => `<button data-a="togD" data-k="${k}" aria-pressed="${g.disc.includes(k)}">${fmt(k)}</button>`).join('')}</div></div>
    <div class="row" style="align-items:flex-end"><label class="g">Agregar otro disco (${U()})<input id="gd" inputmode="decimal" placeholder="${lb() ? 15 : '7,5'}"></label><button class="b" data-a="masD">Agregar</button></div>
    <div><h3>Saltos de peso</h3><p class="m s" style="margin-bottom:8px">En ${lb() ? 'libras' : 'kilos'}, por placa o par. También puedes ajustarlo en cada ejercicio.</p><div class="st">${n('polea', 'Poleas', g.s?.polea || INCU().polea)}${n('placas', 'Máquinas', g.s?.placas || INCU().placas)}${n('mancuerna', 'Mancuernas', g.s?.mancuerna || INCU().mancuerna)}${n('discos', 'Con discos', g.s?.discos || INCU().discos)}${n('barra', 'Barra recta (peso)', g.s?.barra ?? BAR()[0])}${n('barraZ', 'Barra Z (peso)', g.s?.barraZ ?? BAR()[1])}</div></div>
    <button class="b y big" data-a="cierraR">Listo</button><button class="b" data-a="gimNuevo">Agregar otro gimnasio</button>${G.length > 1 ? '<button class="b" data-a="gimBorra">Borrar este gimnasio</button>' : ''}`); $('#sheet>div').scrollTop = y;
  },
  gimUsa(d) { save('cfg', 'gym', {a: d.id, L: clone(gims())}); otraU(); A.gimn(); },
  gimNuevo() { const L = clone(gims()), id = uid(); L.push({...clone(gimR()), id, n: 'Gimnasio ' + (L.length + 1), ej: {}, ...(gimR().lb ? {lb: {...clone(gimR().lb), ej: {}}} : {})}); save('cfg', 'gym', {a: id, L}); otraU(); $('#sheet>div').scrollTop = 0; A.gimn(); aviso('Gimnasio creado. Cambia lo que sea distinto.'); },
  gimBorra() { const v = clone(S.cfg.gym), L = clone(gims()).filter(q => q.id !== gim().id); save('cfg', 'gym', {a: L[0].id, L}); otraU(); A.gimn(); aviso('Gimnasio borrado', () => { save('cfg', 'gym', v); otraU(); if ($('#sheet.on')) A.gimn(); }); },
  togD(d) { const k = +d.k, M = misDiscos(), n = M.includes(k) ? M.filter(q => q !== k) : [...M, k]; if (!n.length) return aviso('Deja al menos uno'); setGim(g => { g.disc = n; }); A.gimn(); },
  masD() { const k = Math.round(num($('#gd').value) * 100) / 100; if (!k || k > (lb() ? 130 : 60)) { $('#gd').focus(); return aviso('Revisa el peso del disco'); } setGim(g => { if (!g.disc.includes(k)) g.disc.push(k); }); A.gimn(); },
  d15(d) { if (!ui.d) return; const v = +d.d || 1; if (v < 0 && ui.d.fin - Date.now() <= 15000) return A.dx(); ui.d.fin = Math.max(Date.now(), ui.d.fin) + v * 15000; ui.d.v = 0; sonar(); tic(); }, dx() { ui.d = null; sonar(); tic(); },
  terminar() {
    const s = S.ses[ui.sid]; if (s.f) return ir('pro');
    if (!sEnt(s)) return conf('No anotaste series', 'Si cierras ahora, este entreno se descarta.', 'Descartar', 'descarta');
    const f = s.it.reduce((a, i) => a + Math.max(0, i.n - i.s.length), 0); if (f) return conf('¿Terminar el entreno?', `Te ${f === 1 ? 'queda 1 serie' : `quedan ${f} series`} por hacer. Lo que anotaste se guarda igual.`, 'Terminar', 'fin', '', '<button class="b pel" data-a="confDes">Descartar entreno</button>'); A.fin();
  },
  confDes() { const n = sEnt(S.ses[ui.sid]); conf('¿Descartar este entreno?', `Se ${n === 1 ? 'borra la serie que anotaste' : `borran las ${n} series que anotaste`} y no queda en tu historial.`, 'Descartar', 'descarta'); },
  descarta() {
    const id = ui.sid, v = clone(S.ses[id]), n = sEnt(v); save('ses', id, null); ui.d = null; sonar(); ir('hoy');
    if (n) aviso('Entreno descartado', () => { if (activa()) return aviso('Ya tienes otro entreno abierto'); save('ses', id, v); render(true); });
  },
  fin() { const id = ui.sid; modS(s => { ponF(s); s.it = s.it.filter(i => i.s.length); }); ui.d = null; sonar(); ir('hoy'); if (finHoy()?.id !== id) resumen(id); },
  segS(d) { // retoma un entreno que se cerró solo: vuelven los ejercicios que faltaban y no cuenta el rato cerrado
    if (activa()) return A.empezar({}); const id = d.id, s = clone(S.ses[id]), n = Date.now(); if (!s?.f) return; masP(s, n, n - s.f); s.re = n; (s.au?.L || []).forEach(([k, q]) => s.it.splice(Math.min(k, s.it.length), 0, q)); delete s.f; delete s.au; save('ses', id, s); cierra(); abre(id, donde(id, s));
  },
  verS: d => resumen(d.id),
  borraSes(d) { const s = clone(S.ses[d.id]); save('ses', d.id, null); cierra(); render(true); aviso('Entreno borrado', () => save('ses', d.id, s)); },
  sem(d) { ui.sem = Math.min(0, (ui.sem || 0) + +d.d); render(true); }, mas() { ui.mas = (ui.mas || 12) + 24; render(true); },
  reint() { $('#v').innerHTML = cab('Cargando…'); inicio(); },
  async respaldo() {
    try { const dl = await window.claude?.use?.('downloads'); if (!dl) return aviso('Aquí no se pueden descargar archivos.'); await dl.save({filename: `UrTrain-respaldo-${iso(Date.now())}.json`, data: new Blob([JSON.stringify({app: 'UrTrain', v: 1, t: Date.now(), S})])}); if (window.UT) aviso('Respaldo guardado'); }
    catch (e) { if (e?.code !== 'declined') aviso('No se pudo guardar el respaldo'); }
  },
  restaura() {
    const f = document.createElement('input'); f.type = 'file'; f.accept = '.json,application/json';
    f.onchange = async () => {
      let d; try { d = JSON.parse(await f.files[0].text()); } catch {} if (d?.app !== 'UrTrain' || !d.S) return aviso('Ese archivo no es un respaldo de UrTrain');
      const n = c => Object.keys(d.S[c] || {}).length; A._r = d.S; conf('¿Restaurar este respaldo?', `Tiene ${pl(n('rut'), 'rutina', 'rutinas')} y ${pl(n('ses'), 'entreno', 'entrenos')}. Se suma a lo que tienes y reemplaza lo que se repita.`, 'Restaurar', 'restauraYa');
    }; f.click();
  },
  restauraYa() { const d = A._r; guardaN(COL.flatMap(c => Object.keys(d[c] || {}).filter(id => /^[\w-]{1,120}$/.test(id)).map(id => [c, id, sanea(c, d[c][id])]).filter(q => q[2]))); A._r = null; ui.ed = null; if (ui.v === 'ini') { ui = {v: 'hoy'}; if (!S.cfg.ini) save('cfg', 'ini', {t: Date.now()}); } unoSolo(); cierra(); render(); aviso('Respaldo restaurado'); },
  async excel() {
    try {
      const dl = await window.claude?.use?.('downloads'); if (!dl) return aviso('Aquí no se pueden descargar archivos. Ábrela en claude.ai.');
      if (!window.XLSX) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'xlsx.min.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
      const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(filas()), 'Series'); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['Rutina','Orden','Ejercicio','Series','Mínimo','Máximo','RIR','Descanso (s)'], ...ruts().flatMap(r => r.it.map((q, i) => [r.n, i + 1, E(q.e).n, q.n, q.a, q.b, E(q.e).u ? '' : q.i, q.d]))]), 'Rutinas'); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['Ejercicio',`Peso más alto (${U()})`,'Repeticiones','Fecha',`1RM estimado (${U()})`], ...marcas().filter(b => conRM(b.x)).map(b => [b.x.n, pv(b.w.w), b.w.r, corta(b.w.t), medio(e1(b.x, b.e) * fac())])]), 'Récords'); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['Fecha',`Peso (${UP()})`], ...pesos().map(p => [corta(p.t), pvP(p.k)])]), 'Peso corporal');
      await dl.save({filename: 'entrenamientos.xlsx', data: new Blob([XLSX.write(wb, {type: 'array', bookType: 'xlsx'})])});
    } catch (e) { if (e?.code !== 'declined') aviso('No se pudo descargar. Intenta de nuevo con conexión.'); }
  }
};
const filas = () => [['Fecha','Rutina','Ejercicio','Músculo','Patrón','Serie',`Peso (${U()})`,'Repeticiones','RIR','Segundos','Minutos','Km','Nota'], ...sess().filter(s => s.f).reverse().flatMap(s => s.it.flatMap(i => { const x = E(i.e); return i.s.map((q, k) => [corta(s.t), s.n, x.n, x.m, PAT[x.p], k + 1, pideP(x) ? x.e === 'banda' ? q.w : pv(q.w) : '', x.u ? '' : q.r, q.i ?? '', x.u === 'seg' ? q.r : '', x.u === 'min' ? q.r : '', q.km || '', i.o || '']); }))];
/* un respaldo puede venir editado o cortado: se revisa cada dato antes de guardarlo. Devuelve null si no sirve */
function sanea(c, o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return null; const n = (v, d = 0) => { v = +v; return isFinite(v) ? v : d; }, t = (v, k = 200) => String(v ?? '').slice(0, k), idv = v => /^[\w-]{1,120}$/.test(v ?? ''), zz = v => Math.min(2, Math.max(0, Math.round(n(v, 1)))), nums = (q, K) => { for (const k of K) if (q[k] != null) q[k] = n(q[k]); return q; };
  if (c === 'pes') return n(o.k) > 0 && n(o.t) > 0 ? {k: n(o.k), t: n(o.t)} : null;
  if (c === 'ejs') { const m = q => MUS.includes(q); return o.n && EQ[o.e] && PAT[o.p] && (m(o.m) || !o.m) ? {n: t(o.n, 90), e: o.e, p: o.p, m: o.m || 'pecho', s: (Array.isArray(o.s) ? o.s : []).filter(m), t: (Array.isArray(o.t) ? o.t : []).map(q => t(q, 400)).slice(0, 12), x: t(o.x), ...(['min', 'seg'].includes(o.u) ? {u: o.u} : {})} : null; }
  if (c === 'ses' || c === 'rut') {
    if (!Array.isArray(o.it) || !o.it.every(i => idv(i?.e) && (c === 'rut' || Array.isArray(i.s))) || (c === 'ses' && !(n(o.t) > 0))) return null;
    const r = nums({...clone(o), n: t(o.n, 90) || 'Entreno'}, ['t', 'f', 'o', 'p', 're']); delete r.au; delete r.ph; if (r.r && !idv(r.r)) r.r = ''; if (r.ro && !idv(r.ro)) delete r.ro; if (r.de && !idv(r.de)) delete r.de;
    r.it = r.it.map(i => { nums(i, ['n', 'a', 'b', 'i', 'd']); if (i.z != null) i.z = zz(i.z); i.n ||= 1; if (i.o != null) i.o = t(i.o); if (i.g && !idv(i.g)) delete i.g; if (i.s) i.s = i.s.filter(q => q && n(q.r) > 0).map(q => nums({...q, w: n(q.w)}, ['w', 'r', 't', 'i', 'km', 'z'])).map(q => q.z == null ? q : {...q, z: zz(q.z)}); return i; }); return r;
  }
  return /[<>]/.test(JSON.stringify(o)) ? JSON.parse(JSON.stringify(o).replace(/[<>]/g, '')) : o;
}
const filtraPor = id => { ui.f = {q:'', p: E(id).p, e:'', m:''}; };
const marca = (b, no) => b.parentNode.querySelectorAll('button').forEach(q => q.setAttribute('aria-pressed', !no && q === b));
const txtC = () => { const c = ui.c, t = ritmo(E(c.e), c.r, c.km); return t ? `Ritmo: ${t}` : ''; };
const txtMF = e => { const b = marcas().find(q => q.x.id === e); return b ? `Tu peso más alto: ${sr(b.x, b.w)}. 1RM estimado: ${fmt(medio(e1(b.x, b.e) * fac()))} ${U()}.` : 'Todavía no tienes series de este ejercicio.'; };
const C = {
  obn(v) { ui.ob.n = v; }, obs(v, d) { const o = ui.ob, n = Math.round(num(v) * 100) / 100; if (v.trim() && (n < .25 || n > (o.u === 'lb' ? 220 : 100) * (d.k === 'barra' ? .6 : 1))) aviso('Revisa ese número'); else if (n) o.s[d.k] = n; const el = document.querySelector(`input[data-c=obs][data-k=${d.k}]`); el.value = OBS[o.u][d.k].includes(o.s[d.k]) ? '' : fmt(o.s[d.k]); el.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === o.s[d.k])); },
  ce(v) { ui.c.e = v; A.pintaC(); }, cf(v) { ui.c.f = v; },
  mfe(v) { $('#mfa').textContent = txtMF(v); },
  rme(v) { const m = mejores().find(m => m.x.id === v), q = ui.rm; q.e = v; if (m) { q.w = vis(m.q.w); q.r = m.q.r; } render(true); },
  nomR: v => modR(r => { r.n = v.trim().slice(0, 60) || 'Mi rutina'; }),
  par(v, d, el) {
    const L = {n:[1,20],a:[1,600],b:[1,600],i:[0,5],d:[0,900]}[d.k], n = Math.min(L[1], Math.max(L[0], Math.round(num(v)))); let q;
    modR(r => { q = r.it[+d.i]; if (d.k === 'b') { q.b = v.trim() ? Math.max(q.a, n) : q.a; return; } const uno = !(q.b > q.a); q[d.k] = n; if (d.k === 'a' && (uno || q.b <= n)) q.b = n; });
    if (d.k === 'b' && v.trim() && n < q.a) aviso(`"Hasta" tiene que ser más que ${q.a}`);
    el.value = n; $(`#p${d.i}b`).value = q.b > q.a ? q.b : ''; $(`#p${d.i}t`).textContent = regla(q);
  },
  fil(v, d) { ui.f[d.k] = v; ui.nl = 0; relista(); }, pe(v) { ui.pe = v; grafico(); }, nota: v => modS(s => { s.it[ui.i].o = v.trim().slice(0, 200); }),
  aj(v, d, el) { const x = E(itA().e); let n = Math.round(num(v) * 100) / 100; if (d.k === 'inc' && (n < .25 || n > 100 * fac())) { n = inc(x); aviso('Revisa ese salto'); } if (d.k === 'b') n = Math.min(lb() ? 440 : 200, n); el.value = fmt(n); setCfgE(x.id, {[d.k]: n}); },
  ajpl(v, d, el) { const L = [...new Set(v.split(/[\s;]+/).map(num).filter(q => q > 0 && q <= 500 * fac()))].sort((a, b) => a - b).slice(0, 40); el.value = L.map(q => String(q).replace('.', ',')).join(' '); setCfgE(itA().e, {pl: L.length > 1 ? L : []}); if (L.length === 1) aviso('Escribe al menos dos pesos'); },
  gn(v) { setGim(g => { g.n = v.trim() || 'Mi gimnasio'; }); },
  gs(v, d, el) { let n = Math.round(num(v) * 100) / 100; const ba = d.k.startsWith('barra'); if (ba ? n > 60 * fac() : n < .25 || n > 100 * fac()) { aviso('Revisa ese número'); n = ba ? BAR()[d.k === 'barra' ? 0 : 1] : INCU()[d.k]; } el.value = fmt(n); setGim(g => { (g.s ||= {})[d.k] = n; }); }, aRut(v, d) { if (!v) return; const r = clone(S.rut[v]); r.it.push(nuevoIt(d.id)); save('rut', v, r); cierra(); aviso('Agregado a ' + r.n); }
};

window.urAtras = () => { if ($('#sheet.on')) { cierra(); return true; } if (ui.v === 'hoy') return false; if (ui.v === 'ini') { if (ui.ob.p > 0 && ui.ob.p < 3) { A.obP({d: -1}); return true; } if (!ui.ob.de && ui.ob.p < 3) return false; A.obFin(); return true; } if (ui.v === 'pick') A.volverPick(); else if (ui.v === 'ses') ui.k != null ? A.cancS() : A.mini(); else if (ui.v === 'mus') A.volverM(); else ir(TAB[ui.v] === 'rut' ? 'rut' : 'hoy'); return true; };
function render(quieto) {
  sucio = 0; document.body.dataset.v = ui.v; aspecto(); { const l = ui.v === 'ses' && !!aj('luz'); if (l !== luzA) window.urLuz?.(luzA = l); }
  pieH = ''; const y = scrollY, v = $('#v'), h = V[ui.v](), de = v._l, a = v._l = lugar(), mis = de?.v === a.v && (quieto || a.v === 'ses');
  if (mis) cambia(v, h, !quieto); else v.innerHTML = h; if (!quieto) entra(mis ? v.querySelector('.en2,.pn') : v, de, a); { const q = $('#pie'); q.hidden = !pieH; cambia(q, pieH, 1); }
  $('#nav').hidden = ui.v === 'ini' || ui.v === 'ses' || ui.v === 'pick'; const act = sec(ui.v);
  $('#nav').querySelectorAll('[data-v]').forEach(b => b.dataset.v === act ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')); $('#nav').style.setProperty('--n', ORD[act] ?? 0); $('#nav').style.setProperty('--m', ORD[act] > 1 ? 1 : 0); if (ui.v === 'ses' && !S.ses[ui.sid]?.f) guardaPos(0);
  if (!quieto && de && de.v !== a.v && document.activeElement === document.body) { const t = v.querySelector('h1'); if (t) { t.tabIndex = -1; t.focus({preventScroll: true}); } }
  scrollTo(0, quieto ? y : 0); if (ui.v === 'pro') { grafico(); graPeso(); const a = $('#act'); if (a) a.scrollLeft = 9999; } if (ui.v === 'peso') graPeso(); if (ui.v === 'ses') { const c = $('#chips [aria-current]'); const q = $('#chips'); if (c) q.scrollTo({left: c.offsetLeft - 120, behavior: mis && !quieta() ? 'smooth' : 'auto'}); if (q && !q._t) { q._t = 1; q.addEventListener('touchmove', e => { if (dr?.on && e.cancelable) e.preventDefault(); }, {passive: false}); } } tic();
  pon3(); if (actu) setTimeout(ofrece, 900);
}
/* ---------- mover los ejercicios de arriba: mantener apretado y arrastrar ---------- */
let dr = null, sinClic = 0;
function tomaD() {
  if (!dr?.b.isConnected) { dr = null; return; }
  const c = dr.b.parentNode; dr.L = [...c.querySelectorAll('[data-i]')]; dr.on = 1; dr.a = dr.k = +dr.b.dataset.i; dr.c = c; dr.sl = c.scrollLeft; dr.paso = dr.L[1] ? dr.L[1].offsetLeft - dr.L[0].offsetLeft : 0;
  c.classList.add('mov'); dr.b.classList.add('va'); try { navigator.vibrate?.(15); } catch {} pintaD(); orilla();
}
function pintaD() {
  const x = Math.min((dr.L.length - 1 - dr.a) * dr.paso + 12, Math.max(-dr.a * dr.paso - 12, dr.x1 - dr.x + dr.c.scrollLeft - dr.sl));
  dr.k = Math.min(dr.L.length - 1, Math.max(0, Math.round(dr.a + x / dr.paso)));
  dr.L.forEach((q, i) => { q.style.transform = i === dr.a ? `translateX(${x}px) scale(1.12)` : i > dr.a && i <= dr.k ? `translateX(${-dr.paso}px)` : i < dr.a && i >= dr.k ? `translateX(${dr.paso}px)` : ''; });
}
function orilla() { // al llegar al borde, la fila avanza sola
  if (!dr?.on) return; const q = dr.c.getBoundingClientRect(), v = dr.x1 < q.left + 44 ? -1 : dr.x1 > q.right - 44 ? 1 : 0, t = performance.now(), px = Math.min(40, (t - (dr.t0 || t)) * .42), u = Math.max(0, dr.L[dr.L.length - 1].offsetLeft + dr.paso - dr.c.clientWidth);
  dr.t0 = t; if (v) { dr.c.scrollLeft = Math.max(0, Math.min(Math.max(u, dr.sl), dr.c.scrollLeft + v * px)); pintaD(); } requestAnimationFrame(orilla);
}
function sueltaD(ok) {
  if (!dr) return; clearTimeout(dr.t); const q = dr; dr = null; if (!q.on) return;
  sinClic = Date.now() + 400; q.c.classList.remove('mov'); q.b.classList.remove('va'); q.L.forEach(p => { p.style.transform = ''; });
  if (ok && q.k !== q.a && q.b.isConnected) A.mueveS({i: q.a, b: q.k});
}
/* ---------- mover los días de la rotación: arrastrar desde las tres líneas ---------- */
let dv = null;
function pintaV() {
  const {T, a, y0} = dv, x = dv.y - y0 + scrollY - dv.sy, c = T[a].t + T[a].h / 2 + x, u = T.length - 1; let k = a; for (let i = 0; i <= u; i++) { const m = T[i].t + T[i].h / 2; if (i > a && c > m) k = i; if (i < a && c < m) { k = i; break; } } dv.k = k;
  dv.L.forEach((q, i) => { q.style.transform = i === a ? `translateY(${Math.max(T[0].t - T[a].t - 12, Math.min(T[u].t + T[u].h - T[a].t - T[a].h + 12, x))}px)` : i > a && i <= k ? `translateY(${-dv.p}px)` : i < a && i >= k ? `translateY(${dv.p}px)` : ''; });
}
function orillaV() { if (!dv?.on) return; const v = dv.y < 90 ? -1 : dv.y > innerHeight - 130 ? 1 : 0; if (v) { scrollBy(0, v * 7); pintaV(); } requestAnimationFrame(orillaV); }
function sueltaV(ok) { if (!dv) return; const q = dv; dv = null; if (!q.on) return; sinClic = Date.now() + 400; q.c.classList.remove('mov'); q.b.classList.remove('va'); q.L.forEach(p => { p.style.transform = ''; }); if (ok && q.k !== q.a && q.b.isConnected) A.rotM({k: q.key, j: q.k}); }
document.addEventListener('pointerdown', e => { sueltaV(); const h = e.target.closest?.('.rl .asa'); if (!h || e.button || !e.isPrimary) return; const b = h.closest('.rl'), c = b.parentNode, L = [...c.children]; if (L.length < 2) return; dv = {b, c, L, id: e.pointerId, a: L.indexOf(b), k: L.indexOf(b), key: h.dataset.k, y0: e.clientY, y: e.clientY, sy: scrollY, T: L.map(q => ({t: q.offsetTop, h: q.offsetHeight})), p: b.offsetHeight + (L[1].offsetTop - L[0].offsetTop - L[0].offsetHeight)}; });
document.addEventListener('pointermove', e => { if (!dv || e.pointerId !== dv.id) return; dv.y = e.clientY; if (!dv.on) { if (Math.abs(dv.y - dv.y0) < 5) return; dv.on = 1; dv.c.classList.add('mov'); dv.b.classList.add('va'); try { navigator.vibrate?.(15); } catch {} orillaV(); } pintaV(); });
document.addEventListener('pointerup', e => { if (dv && e.pointerId === dv.id) sueltaV(1); }); document.addEventListener('pointercancel', () => sueltaV());
document.addEventListener('pointerdown', e => { sinClic = 0; const b = e.target.closest?.('#chips [data-i]'); sueltaD(); if (!b || e.button || !e.isPrimary || S.ses[ui.sid]?.f || S.ses[ui.sid]?.it.length < 2) return; dr = {b, id: e.pointerId, x: e.clientX, x1: e.clientX, y: e.clientY, raton: e.pointerType === 'mouse'}; if (!dr.raton) dr.t = setTimeout(tomaD, 320); });
document.addEventListener('pointermove', e => { if (!dr || e.pointerId !== dr.id) return; dr.x1 = e.clientX; if (dr.on) return pintaD(); if (Math.hypot(e.clientX - dr.x, e.clientY - dr.y) > (dr.raton ? 6 : 10)) dr.raton ? tomaD() : sueltaD(); });
document.addEventListener('pointerup', e => { if (dr && e.pointerId === dr.id) sueltaD(1); });
document.addEventListener('pointercancel', () => sueltaD());
document.addEventListener('contextmenu', e => { if (e.target.closest?.('#chips')) e.preventDefault(); });
document.addEventListener('dragstart', e => { if (e.target.closest?.('#chips')) e.preventDefault(); });
document.addEventListener('click', e => { if (Date.now() < sinClic) { sinClic = 0; e.preventDefault(); e.stopPropagation(); } }, true);
document.addEventListener('click', e => { if (e.target.id === 'sheet') return cierra(); const cu = e.target.closest('.cu[data-d]'); if (cu) return A.mus({d: cu.dataset.d, m: e.target.closest('[data-m]')?.dataset.m || musEn(cu, e.clientX, e.clientY)}); const b = e.target.closest('[data-a]');
  if (ui.k != null && ui.v === 'ses' && !$('#sheet.on') && !e.target.closest(EDZ)) { if (b && ['desm', 'edS'].includes(b.dataset.a)) return A.edS(b.dataset); cierraE(); if (!b || b.dataset.a === 'pend') return render(true); if (!b.disabled) A[b.dataset.a](b.dataset, b); if (ui.v === 'ses' && !ui.ed) $('#sheet.on') ? sucio = 1 : render(true); return; }
  if (b && !b.disabled) A[b.dataset.a](b.dataset, b); });
document.addEventListener('change', e => { if (e.target.closest?.('.tie')) guardaT(); if (['pw', 'pr', 'pkm'].includes(e.target.id)) campoS(e.target); const c = e.target.dataset?.c; if (c) C[c](e.target.value, e.target.dataset, e.target); });
document.addEventListener('input', e => { const n = e.target.dataset?.n; if (n === 'mq') { const q = palabras(e.target.value); $('#sheet').querySelectorAll('.lme>button').forEach(b => { b.hidden = q.length > 0 && !q.every(w => calzaB(' ' + norm(b.textContent), w)); }); } if (n === 'q') { ui.f.q = e.target.value; ui.nl = 0; relista(); } if (n === 'tr') ponT(+e.target.value, 'r'); if (n === 'tm' || n === 'ts') { const c = e.target.closest('.tie'), g = k => num(c.querySelector(`[data-n=${k}]`).value); ponT(Math.round(g('tm')) * 60 + Math.min(59, Math.round(g('ts'))), 'e'); } if (n === 'w') { ui.ed.w = num(e.target.value); pintaCarga(); } if (n === 'r') { ui.ed.r = e.target.value.trim() ? num(e.target.value) : null; $('#prl').classList.remove('falta'); pintaP(); } if (n === 'cr' || n === 'ck') { ui.c[n === 'cr' ? 'r' : 'km'] = num(e.target.value); if ($('#crit')) $('#crit').textContent = txtC(); } if (n === 'rmw') { ui.rm.w = num(e.target.value); pintaRM(); } if (n === 'rmr') { ui.rm.r = Math.min(30, Math.round(num(e.target.value))); pintaRM(); } });
document.addEventListener('focusin', e => { if (['w','rmw','rmr','cr','tm','ts'].includes(e.target.dataset?.n) || e.target.id === 'pk' || e.target.dataset?.n === 'r' || e.target.dataset?.c === 'par') e.target.select(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#sheet.on')) cierra(); if (e.key === 'Enter' && e.target.tagName === 'INPUT') e.target.blur(); });
let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { grafico(); graPeso(); }, 150); });

async function inicio(g) {
  if (g?.v) ui = g;
  for (let i = 0; i < 3 && !CAT.length; i++) try { CAT = await (await fetch('ejercicios.json')).json(); } catch { await new Promise(r => setTimeout(r, 800)); }
  if (!CAT.length) { $('#v').innerHTML = cab('Sin conexión', 'No se pudo cargar el catálogo. Revisa tu señal.', '<button class="b y big" data-a="reint">Reintentar</button>'); return; }
  for (let i = 0; i < 3 && !CUE.length; i++) try { CUE = await (await fetch('cuerpo.json')).json(); } catch { await new Promise(r => setTimeout(r, 400)); }
  CAT.forEach(x => IDX[x.id] = x); armaMF(); vS++; if (!V[ui.v] || (ui.v === 'ini' && !ui.ob) || (ui.v === 'mus' && !ui.mz)) ui.v = 'hoy'; render(); retoma(); conecta(); if (window.UT) { const v = () => { if (!document.hidden) setTimeout(buscaAct, 2500); }; v(); document.addEventListener('visibilitychange', v); }
}
const hot = window.claude?.hot; hot?.snapshot?.(() => clone({...ui, ed: ui.ed || null}));
hot?.ready ? hot.ready(inicio) : inicio(hot?.data);
}
