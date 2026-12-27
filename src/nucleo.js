/* ══ Núcleo de umh4391: lógica pura, sin DOM. Se prueba en tests/retos_test.cjs.
   Corpus de artículos FICTICIOS con descriptores MeSH reales, analizador de ecuaciones al estilo de PubMed, cienciometría y coherencia del proyecto,
   más el motor de aprendizaje común con umh617 (BKT, Leitner). ══ */

/* PRNG reproducible (mulberry32): misma semilla → mismos datos, mismos retos */
function prng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
}
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const redondea = (x, d = 2) => { const f = 10 ** d; return Math.round(x * f) / f; };

/* ── 1. Distribuciones: normal, t de Student y ji cuadrado (sin librerías; precisión ≈ 1e-12) ── */
const _LG = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
function lgamma(x) {
  if (x < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - lgamma(1 - x);
  x -= 1; let a = _LG[0]; const t = x + 7.5; for (let i = 1; i < 9; i++) a += _LG[i] / (x + i);
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
}
function gammp(a, x) {                                   // gamma incompleta regularizada inferior P(a, x)
  if (x <= 0) return 0;
  const g = Math.exp(-x + a * Math.log(x) - lgamma(a));
  if (x < a + 1) { let ap = a, sum = 1 / a, del = sum; for (let n = 0; n < 1000; n++) { ap++; del *= x / ap; sum += del; if (Math.abs(del) < Math.abs(sum) * 1e-16) break; } return sum * g; }
  let b = x + 1 - a, c = 1e300, d = 1 / b, h = d;
  for (let i = 1; i < 1000; i++) { const an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300; c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 1e-16) break; }
  return 1 - g * h;
}
const erf = x => x < 0 ? -gammp(0.5, x * x) : gammp(0.5, x * x);
const normCdf = z => 0.5 * (1 + erf(z / Math.SQRT2));
function normInv(p) {                                    // bisección sobre normCdf
  if (!(p > 0 && p < 1)) return p <= 0 ? -Infinity : Infinity;
  let lo = -12, hi = 12; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (normCdf(m) < p) lo = m; else hi = m; } return (lo + hi) / 2;
}
function betacf(a, b, x) {
  const FP = 1e-300; let c = 1, d = 1 - (a + b) * x / (a + 1); if (Math.abs(d) < FP) d = FP; d = 1 / d; let h = d;
  for (let m = 1; m <= 500; m++) {
    const m2 = 2 * m; let aa = m * (b - m) * x / ((a - 1 + m2) * (a + m2));
    d = 1 + aa * d; if (Math.abs(d) < FP) d = FP; c = 1 + aa / c; if (Math.abs(c) < FP) c = FP; d = 1 / d; h *= d * c;
    aa = -(a + m) * (a + b + m) * x / ((a + m2) * (a + 1 + m2));
    d = 1 + aa * d; if (Math.abs(d) < FP) d = FP; c = 1 + aa / c; if (Math.abs(c) < FP) c = FP; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 1e-16) break;
  }
  return h;
}
function betai(x, a, b) {                                // beta incompleta regularizada I_x(a, b)
  if (x <= 0) return 0; if (x >= 1) return 1;
  const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b;
}
const tCdf = (t, df) => { const p = 0.5 * betai(df / (df + t * t), df / 2, 0.5); return t > 0 ? 1 - p : p; };
const pT2 = (t, df) => betai(df / (df + t * t), df / 2, 0.5);        // p-valor bilateral
function tInv(p, df) { let lo = -1e5, hi = 1e5; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (tCdf(m, df) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
const tCrit = (df, nivel = 0.95) => tInv(1 - (1 - nivel) / 2, df);
const chi2Cdf = (x, df) => gammp(df / 2, x / 2);

/* ── 2. Estadística descriptiva (cuantiles como el tipo 7 de R, que es el valor por defecto de quantile()) ── */
const suma = a => a.reduce((x, y) => x + y, 0);
const media = a => a.length ? suma(a) / a.length : NaN;
const varianza = a => { const m = media(a); return a.length > 1 ? suma(a.map(x => (x - m) ** 2)) / (a.length - 1) : NaN; };
const dt = a => Math.sqrt(varianza(a));
function cuantil(a, p) { const b = a.slice().sort((x, y) => x - y), h = (b.length - 1) * p, i = Math.floor(h); return b[i] + (h - i) * ((i + 1 < b.length ? b[i + 1] : b[i]) - b[i]); }
const mediana = a => cuantil(a, 0.5);
function normal(r) { let u = 0; while (u === 0) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); }

/* ══ DOMINIO DE LA ASIGNATURA ══ */
const _el = (r, a) => a[Math.floor(r() * a.length)];

/* ── 1. Prehabilitación: prueba de la marcha de 6 minutos, ecuaciones de referencia de Enright y Sherrill (1998) ──
   talla en cm, peso en kg, edad en años; límite inferior de la normalidad (LIN) = predicho − 153 m (hombres) o − 139 m (mujeres) */
function marcha6({sexo = 'h', edad = 65, talla = 170, peso = 75}) {
  const pred = sexo === 'h' ? 7.57 * talla - 5.02 * edad - 1.76 * peso - 309 : 2.11 * talla - 2.29 * peso - 5.78 * edad + 667;
  return {pred, lin: pred - (sexo === 'h' ? 153 : 139)};
}
const capacidad6 = (d, M) => d < M.lin ? 'baja' : d < M.pred ? 'limite' : 'buena';

/* ── 2. Anemia preoperatoria y hierro (consenso internacional, Muñoz et al., 2017) ──
   Hb en g/dL: anemia si Hb < 13 en cualquier sexo antes de una cirugía mayor · ferropenia absoluta si ferritina < 30 ng/mL;
   probable (funcional, con inflamación) si ferritina 30–100 con IST < 20 % o PCR > 5 mg/L · déficit de hierro de Ganzoni, con 500 mg de depósitos */
const anemiaPreop = hb => hb < 13;
function ferropenia({ferritina = 50, ist = 25, pcr = 2}) { if (ferritina < 30) return 'absoluta'; if (ferritina <= 100 && (ist < 20 || pcr > 5)) return 'funcional'; return 'no'; }
const ganzoni = (peso, hb, obj = 15) => peso * Math.max(0, obj - hb) * 2.4 + 500;
const viaHierro = semanas => semanas >= 6 ? 'oral' : 'iv';

/* ── 3. Cribado nutricional NRS-2002 (Kondrup et al., 2003), versión simplificada para enseñar ──
   estado nutricional 0-3 (pérdida de peso, IMC, ingesta) + gravedad de la enfermedad 0-3 + 1 si 70 años o más; riesgo si ≥ 3 */
function gradoNut({perdida = 0, meses = 3, imc = 24, ingesta = 100}) {
  const pp = perdida > 5;
  if ((pp && meses <= 1) || imc < 18.5 || ingesta <= 25) return 3;
  if ((pp && meses <= 2) || imc < 20.5 || ingesta <= 60) return 2;
  if ((pp && meses <= 3) || ingesta <= 75) return 1;
  return 0;
}
const nrs2002 = ({nut = 0, grav = 0, edad = 60}) => clamp(nut, 0, 3) + clamp(grav, 0, 3) + (edad >= 70 ? 1 : 0);
const riesgoNut = n => n >= 3;

/* ── 4. Ayuno preoperatorio (ASA, 2017): sólidos ligeros 6 h, comida grasa o carne 8 h, líquidos claros 2 h ──
   horas desde la última toma hasta la inducción; la carga de hidratos (bebida clara) cuenta como líquido claro */
const AYUNO = {ligera: 6, grasa: 8, claros: 2};
function ayuno({solido = 'ligera', hS = 8, hL = 3}) {
  const fS = Math.max(0, AYUNO[solido] - hS), fL = Math.max(0, AYUNO.claros - hL);
  return {ok: fS === 0 && fL === 0, fS, fL, largo: hL > 6};
}

/* ── 5. Náuseas y vómitos postoperatorios: escala de Apfel (1999) y número de antieméticos (consenso de Gan et al., 2020) ──
   factores: mujer, no fumador, NVPO o cinetosis previas, opioides postoperatorios */
const APFEL = ['mujer', 'noFuma', 'previa', 'opioides'];
const RIESGO_APFEL = [10, 21, 39, 61, 79];
const apfel = f => APFEL.filter(k => f[k]).length;
const nAntiemeticos = n => n === 0 ? 0 : n <= 2 ? 2 : 3;

/* ── 6. Fluidoterapia: regla 4-2-1 de mantenimiento (Holliday y Segar, 1957), balance y diuresis ── */
const mant421 = peso => 4 * Math.min(peso, 10) + 2 * clamp(peso - 10, 0, 10) + Math.max(0, peso - 20);
const balance = (entradas, salidas) => suma(entradas) - suma(salidas);
const diuresisKgH = (ml, horas, peso) => ml / horas / peso;
const oliguria = (ml, horas, peso) => diuresisKgH(ml, horas, peso) < 0.5;

/* ── 7. Analgesia: equivalentes de morfina oral al día (MME), factores de la guía de los CDC (Dowell et al., 2022) ──
   mg/día por vía oral; fentanilo transdérmico en µg/h */
const MME_F = {morfina: 1, oxicodona: 1.5, hidromorfona: 5, tapentadol: 0.4, tramadol: 0.2, codeina: 0.15, fentanilo: 2.4};
const mme = lista => suma(lista.map(([f, d]) => (MME_F[f] || 0) * d));

/* ── 8. Auditoría de un programa ERAS: cumplimiento del protocolo y Comprehensive Complication Index (Slankamenac et al., 2013) ──
   CCI = √(Σ pesos) / 2, con los pesos de cada grado de Clavien-Dindo (Dindo et al., 2004); una muerte (grado V) da 100 */
const CCI_W = {I: 300, II: 1750, IIIa: 2750, IIIb: 4550, IVa: 7200, IVb: 8550};
const GRADOS = ['I', 'II', 'IIIa', 'IIIb', 'IVa', 'IVb', 'V'];
const cci = gr => gr.includes('V') ? 100 : Math.min(100, Math.sqrt(suma(gr.map(g => CCI_W[g] || 0))) / 2);
const cumplimiento = (hechos, aplicables) => aplicables > 0 ? hechos / aplicables : 0;

/* ── 9. Ruta ERAS: elementos de la guía de cirugía colorrectal electiva (Gustafsson et al., 2019); rec = si se recomienda de rutina ── */
const RUTA = [
  ['pre', 'info', true], ['pre', 'prehab', true], ['pre', 'nutri', true], ['pre', 'anemia', true], ['pre', 'tabaco', true], ['pre', 'prepMec', false],
  ['pre', 'ayuno', true], ['pre', 'hidratos', true], ['pre', 'sedante', false], ['pre', 'tromb', true], ['pre', 'antib', true],
  ['intra', 'anestCorta', true], ['intra', 'nvpo', true], ['intra', 'lapa', true], ['intra', 'sng', false], ['intra', 'drenaje', false], ['intra', 'normoterm', true], ['intra', 'fluidos', true],
  ['post', 'multimodal', true], ['post', 'sonda', true], ['post', 'dieta', true], ['post', 'movil', true], ['post', 'glucemia', true], ['post', 'pca', false]
].map(([fase, k, rec]) => ({fase, k, rec}));
function evaluaRuta(sel) {
  const err = RUTA.filter(x => !!sel[x.k] !== x.rec);
  return {aciertos: RUTA.length - err.length, total: RUTA.length, sobran: err.filter(x => !x.rec).map(x => x.k), faltan: err.filter(x => x.rec).map(x => x.k)};
}

/* ── páginas estimadas de un texto (Word, 11 pt, una cara ≈ 500 palabras) ── */
const wcnt = s => (String(s || '').trim().match(/\S+/g) || []).length;
const caras = s => wcnt(s) / 500;
/* la pregunta del informe debe estar en forma de pregunta (criterio A del informe de búsqueda) */
const esPregunta = s => { const x = String(s || '').trim(); return /\?$/.test(x) && x.length >= 20; };


/* ── 14. Puntuación de los retos ──
   V/F: +1 acierto, −1 error, 0 sin responder. Opción múltiple con n opciones: +1, −1/(n−1), 0 (como los exámenes de opción múltiple con penalización).
   Emparejar: +1 / 0. «num» (respuesta numérica con tolerancia): +1 / 0. «pos»: +1 / 0. */
const nOpc = item => Array.isArray(item.opc) ? item.opc.length : item.opc && item.opc.es ? item.opc.es.length : 0;
function numOk(item, resp) {
  const v = typeof resp === 'number' ? resp : parseFloat(String(resp).replace(',', '.'));
  if (!isFinite(v)) return false;
  const tol = item.tolAbs !== undefined ? item.tolAbs : Math.abs(item.ok) * (item.tolRel !== undefined ? item.tolRel : 0.05);
  return Math.abs(v - item.ok) <= tol + 1e-9;
}
function puntuaItem(item, resp) {
  if (resp === null || resp === undefined || resp === '') return 0;
  if (item.tipo === 'vf') return resp === item.ok ? 1 : -1;
  if (item.tipo === 'om') return resp === item.ok ? 1 : -1 / (nOpc(item) - 1);
  if (item.tipo === 'emp') { const tot = item.pares.length, bien = item.pares.filter((p, i) => resp[i] === i).length; return bien === tot ? 1 : 0; }
  if (item.tipo === 'comp' || item.tipo === 'pos') return resp === item.ok ? 1 : 0;
  if (item.tipo === 'num') return numOk(item, resp) ? 1 : 0;
  return 0;
}
const esCorrecta = (item, resp) => puntuaItem(item, resp) === 1;

/* ── 15. Modelo de dominio por tema: BKT simplificado con olvido ──
   p = probabilidad de dominio. Acierto/fallo actualizan con deslizamiento (S) y adivinanza (G) del tipo de ítem; luego aprendizaje (T).
   Olvido: con el paso de los días p decae hacia el valor inicial (semivida de 14 días). */
const BKT = {p0: 0.2, T: 0.15, S: 0.1, semivida: 14};
const adivina = item => item.tipo === 'vf' ? 0.5 : item.tipo === 'om' ? 1 / nOpc(item) : item.tipo === 'pos' ? 1 / 8 : item.tipo === 'num' ? 0.02 : 0.1;
function bkt(p, ok, G) {
  const S = BKT.S, post = ok ? p * (1 - S) / (p * (1 - S) + (1 - p) * G) : p * S / (p * S + (1 - p) * (1 - G));
  return clamp(post + (1 - post) * BKT.T, 0.01, 0.99);
}
function conOlvido(p, dias) { if (!(dias > 0)) return p; const f = 0.5 ** (dias / BKT.semivida); return BKT.p0 + (p - BKT.p0) * f; }
/* dominio actual de cada tema a partir del historial de respuestas [{tema, ok, G, ts}] (ordenado por ts) */
function dominios(hist, temas, ahora = Date.now()) {
  const d = {}; temas.forEach(t => d[t] = {p: BKT.p0, n: 0, ultimo: 0});
  for (const h of hist) { const x = d[h.tema]; if (!x) continue; if (x.ultimo) x.p = conOlvido(x.p, (h.ts - x.ultimo) / 864e5); x.p = bkt(x.p, h.ok, h.G); x.n++; x.ultimo = h.ts; }
  for (const k in d) if (d[k].ultimo) d[k].p = conOlvido(d[k].p, (ahora - d[k].ultimo) / 864e5);
  return d;
}
/* siguiente misión: la del tema con menos dominio entre las no completadas; si todas están hechas, la de dominio más bajo (repaso espaciado).
   Devuelve el motivo para enseñárselo al estudiante. */
function siguienteMision(misiones, dom, hechas) {
  const pend = misiones.filter(m => !hechas.includes(m.id)), base = pend.length ? pend : misiones;
  const conP = base.map(m => ({m, p: Math.min(...m.temas.map(t => dom[t] ? dom[t].p : BKT.p0))})).sort((a, b) => a.p - b.p || misiones.indexOf(a.m) - misiones.indexOf(b.m));
  if (!conP.length) return null;
  return {id: conP[0].m.id, p: conP[0].p, motivo: pend.length ? 'pendiente_menor_dominio' : 'repaso_menor_dominio'};
}
/* reparto Leitner para el entrenador: caja 1..5, intervalos en días */
const LEITNER = [0, 1, 2, 4, 8, 16];
function cajaNueva(caja, ok) { return ok ? Math.min(5, (caja || 1) + 1) : 1; }
function tocaRepasar(c, ahora = Date.now()) { return !c || (ahora - c.ts) / 864e5 >= LEITNER[c.caja]; }

/* ── 16. Tutor: filtro de chivatazos. Se eliminan las frases que contengan la respuesta (término o cifra) ── */
const _n = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function filtraChivatazo(texto, prohibidos = [], numeros = []) {
  const frases = String(texto || '').split(/(?<=[.!?¿¡\n])\s+/);
  let quitadas = 0;
  const ok = frases.filter(f => {
    const nf = _n(f);
    const malT = prohibidos.some(p => p && _n(p).length > 2 && nf.includes(_n(p)));
    const malN = numeros.some(x => { const v = Number(x); if (!isFinite(v) || v === 0) return false; return (f.match(/\d+(?:[.,]\d+)?/g) || []).some(m => Math.abs(parseFloat(m.replace(',', '.')) - v) / Math.abs(v) < 0.02); });
    const malO = /\b(opci[oó]n|option|op[cç][aã]o)\s*[a-e1-5]\b|\b(la|the|a)\s+respuesta\s+(correcta\s+)?es\b|\bthe\s+(correct\s+)?answer\s+is\b|\ba\s+resposta\s+(correta\s+)?[eé]\b/i.test(f);
    if (malT || malN || malO) { quitadas++; return false; } return true;
  });
  return {texto: ok.join(' ').trim(), quitadas};
}

/* ── 17. Ganancia de aprendizaje normalizada (Hake): g = (post − pre) / (máx − pre) ── */
function gananciaNorm(pre, post, max) { if (max - pre <= 0) return null; return redondea((post - pre) / (max - pre), 2); }

if (typeof module !== 'undefined') module.exports = {prng, clamp, redondea, normCdf, normInv, tCdf, tInv, suma, media, varianza, dt, cuantil, mediana, normal, marcha6, capacidad6, anemiaPreop, ferropenia, ganzoni, viaHierro, gradoNut, nrs2002, riesgoNut, AYUNO, ayuno, APFEL, RIESGO_APFEL, apfel, nAntiemeticos, mant421, balance, diuresisKgH, oliguria, MME_F, mme, CCI_W, GRADOS, cci, cumplimiento, RUTA, evaluaRuta, wcnt, caras, esPregunta, nOpc, numOk, puntuaItem, esCorrecta, BKT, adivina, bkt, conOlvido, dominios, siguienteMision, LEITNER, cajaNueva, tocaRepasar, filtraChivatazo, gananciaNorm};
