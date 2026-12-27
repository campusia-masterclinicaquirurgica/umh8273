/* ══ Retos de los 8 laboratorios de umh8273: se GENERAN y se CORRIGEN por código (lógica pura, sin DOM; se prueba en Node: tests/retos_test.cjs).
   Un reto guarda DATOS, no frases: el enunciado es una referencia a LABS[lab].retos[plantilla] y sus huecos ({0}, {1}…) son números,
   textos {es,en,pt} o plantillas anidadas {t, a}. La interfaz lo traduce al pintar, en el idioma del momento.
   Misma semilla → mismo reto (el profesorado puede reproducir cualquier variante). ══ */

/* semilla a partir de un texto (FNV-1a de 32 bits) */
function hashStr(s) { let h = 0x811c9dc5; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
const elige = (r, a) => a[Math.floor(r() * a.length)];
function mezcla(a, r) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
/* opción múltiple: la correcta y los distractores, mezclados; devuelve {opc, ok} */
function om(r, buena, malas) { const o = mezcla([buena, ...malas], r); return {opc: o, ok: o.indexOf(buena)}; }
const entre = (r, a, b, paso = 1) => a + Math.floor(r() * (Math.floor((b - a) / paso) + 1)) * paso;

/* formato de números dentro de los retos: cadenas ya con la coma o el punto de cada idioma, para que la interfaz no redondee */
const fx = (x, d = 1) => { const s = Number(x).toFixed(d); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };
const nfr = (x, d = 1) => Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) : fx(x, d);
const num2 = x => { const s = String(+Number(x).toPrecision(6)); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };

/* plantillas de post-test de cada laboratorio (la «pre» es el reto de predicción, siempre el primero) */
const PLANTILLAS = {prehab: ['pred', 'cap', 'afirma'], anemia: ['ferro', 'ganz', 'via', 'afirma'], nutricion: ['grado', 'nrs', 'afirma'], ayuno: ['apto', 'horas', 'afirma'],
  nvpo: ['riesgo', 'profi', 'afirma'], fluidos: ['mant', 'bal', 'olig', 'afirma'], analgesia: ['mme', 'factor', 'afirma'], auditoria: ['grado', 'cci', 'cumpl', 'afirma']};
/* tema del programa que trabaja cada plantilla */
const _T = (lab, tema) => Object.fromEntries(['pre', ...PLANTILLAS[lab]].map(p => [p, tema]));
const TEMA_PL = {prehab: _T('prehab', '1.1'), anemia: _T('anemia', '1.2'), nutricion: _T('nutricion', '1.3'), ayuno: _T('ayuno', '2.1'), nvpo: _T('nvpo', '3.1'), fluidos: _T('fluidos', '3.2'), analgesia: _T('analgesia', '4.1'), auditoria: _T('auditoria', '5.1')};

const tpl = (t, ...a) => ({t, a});                        // plantilla anidada: se rellena al pintar
const VF = v => v ? LABS.meta.vf.v : LABS.meta.vf.f;
function deBanco(r, banco, cats, n = 4, por = null) {
  const x = elige(r, banco), otras = mezcla(Object.keys(cats).filter(k => k !== x.k), r).slice(0, n - 1);
  return {tipo: 'om', ...om(r, cats[x.k], otras.map(k => cats[k])), a: [x.txt], solA: [x.txt, cats[x.k], por ? x[por] : ''], clave: [cats[x.k]], data: {i: banco.indexOf(x), k: x.k}};
}
const deAfirma = (r, lista) => { const x = elige(r, lista); return {tipo: 'vf', ok: x.v, a: [x.txt], solA: [x.txt, VF(x.v), x.por], clave: [], data: {i: lista.indexOf(x)}}; };
const deDic = (r, dic, k, n = 4) => ({tipo: 'om', ...om(r, dic[k], mezcla(Object.keys(dic).filter(x => String(x) !== String(k)), r).slice(0, n - 1).map(x => dic[x])), clave: [dic[k]]});

const preDe = lab => r => { const O = LABS[lab].preOp; return {tipo: 'om', ...om(r, O[0], O.slice(1)), clave: [O[0]]}; };
const facLista = f => APFEL.filter(k => f[k]).length ? {j: APFEL.filter(k => f[k]).map(k => LABS.nvpo.fac[k])} : LABS.nvpo.sinFac;
const sorteaFac = r => Object.fromEntries(APFEL.map(k => [k, r() < 0.5]));
const GEN = {
  prehab: {
    pre: preDe('prehab'),
    pred: r => { const P = LABS.prehab, sexo = elige(r, ['h', 'm']), edad = entre(r, 50, 85), talla = sexo === 'h' ? entre(r, 160, 185) : entre(r, 150, 172), peso = entre(r, 55, 100), M = marcha6({sexo, edad, talla, peso}), v = Math.round(M.pred);
      const q = tpl(P.quien, P.sexo[sexo], edad, talla, peso);
      return {tipo: 'num', ok: v, tolAbs: 5, unidad: 'm', a: [q], solA: [q, v], numeros: [v], data: {sexo, edad, talla, peso}}; },
    cap: r => { const P = LABS.prehab, sexo = elige(r, ['h', 'm']), edad = entre(r, 55, 85), talla = sexo === 'h' ? entre(r, 160, 185) : entre(r, 150, 172), peso = entre(r, 55, 100), M = marcha6({sexo, edad, talla, peso});
      const k = elige(r, ['baja', 'limite', 'buena']), d = Math.round(k === 'baja' ? M.lin - entre(r, 20, 80) : k === 'limite' ? (M.lin + M.pred) / 2 + entre(r, -20, 20) : M.pred + entre(r, 10, 60)), c = capacidad6(d, M);
      const q = tpl(P.quien, P.sexo[sexo], edad, talla, peso);
      return {...deDic(r, P.cap, c, 3), a: [q, d], solA: [q, d, Math.round(M.pred), Math.round(M.lin), P.cap[c]], data: {sexo, edad, talla, peso, d}}; },
    afirma: r => deAfirma(r, LABS.prehab.afirma)
  },
  anemia: {
    pre: preDe('anemia'),
    ferro: r => { const A = LABS.anemia, k = elige(r, ['absoluta', 'funcional', 'no']), ferritina = k === 'absoluta' ? entre(r, 5, 28) : k === 'funcional' ? entre(r, 35, 95) : entre(r, 110, 300);
      const inf = k === 'funcional' ? elige(r, ['ist', 'pcr']) : '', ist = inf === 'ist' ? entre(r, 8, 18) : entre(r, 22, 40), pcr = inf === 'pcr' ? entre(r, 8, 40) : entre(r, 1, 4), f = ferropenia({ferritina, ist, pcr});
      return {...deDic(r, A.ferro, f, 3), a: [ferritina, ist, pcr], solA: [ferritina, ist, pcr, A.ferro[f]], data: {ferritina, ist, pcr}}; },
    ganz: r => { const peso = entre(r, 50, 95), hb = elige(r, [9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5]), v = Math.round(ganzoni(peso, hb));
      return {tipo: 'num', ok: v, tolAbs: 10, unidad: 'mg', a: [peso, nfr(hb)], solA: [peso, nfr(hb), v], numeros: [v], data: {peso, hb}}; },
    via: r => { const A = LABS.anemia, sem = elige(r, [2, 3, 4, 5, 6, 8, 10, 12]), k = viaHierro(sem);
      return {...deDic(r, A.via, k, 3), a: [sem], solA: [sem, A.via[k]], data: {sem}}; },
    afirma: r => deAfirma(r, LABS.anemia.afirma)
  },
  nutricion: {
    pre: preDe('nutricion'),
    grado: r => { const N = LABS.nutricion, perdida = elige(r, [0, 2, 4, 6, 8, 12]), meses = elige(r, [1, 2, 3]), imc = elige(r, [17.5, 19, 21, 24, 27]), ingesta = elige(r, [20, 50, 70, 100]), g = gradoNut({perdida, meses, imc, ingesta});
      const q = tpl(N.pac, perdida, meses, nfr(imc), ingesta);
      return {...deDic(r, {0: '0', 1: '1', 2: '2', 3: '3'}, g, 4), a: [q], solA: [q, g], data: {perdida, meses, imc, ingesta}}; },
    nrs: r => { const N = LABS.nutricion, nut = entre(r, 0, 3), grav = entre(r, 0, 3), edad = entre(r, 45, 88), v = nrs2002({nut, grav, edad});
      return {tipo: 'num', ok: v, tolAbs: 0.01, unidad: '', a: [nut, tpl(_('{0} ({1})', '{0} ({1})', '{0} ({1})'), grav, N.grav[grav]), edad], solA: [nut, grav, edad, v], numeros: [v], data: {nut, grav, edad}}; },
    afirma: r => deAfirma(r, LABS.nutricion.afirma)
  },
  ayuno: {
    pre: preDe('ayuno'),
    apto: r => { const A = LABS.ayuno, solido = elige(r, ['ligera', 'grasa']), hS = elige(r, [4, 5, 6, 7, 8, 9, 12]), hL = elige(r, [1, 1.5, 2, 3, 4]), x = ayuno({solido, hS, hL});
      const k = x.ok ? 'ok' : x.fS && x.fL ? 'ambos' : x.fS ? 'solidos' : 'liquidos';
      return {...deDic(r, A.res, k, 4), a: [A.solido[solido], nfr(hS), nfr(hL)], solA: [A.solido[solido], nfr(hS), nfr(hL), A.res[k]], data: {solido, hS, hL}}; },
    horas: r => { const A = LABS.ayuno, k = elige(r, ['ligera', 'grasa', 'claros']), v = AYUNO[k];
      return {tipo: 'num', ok: v, tolAbs: 0.01, unidad: 'h', a: [A.tomaN[k]], solA: [A.tomaN[k], v], numeros: [v], data: {k}}; },
    afirma: r => deAfirma(r, LABS.ayuno.afirma)
  },
  nvpo: {
    pre: preDe('nvpo'),
    riesgo: r => { const f = sorteaFac(r), n = apfel(f), D = Object.fromEntries(RIESGO_APFEL.map(x => [x, x + ' %']));
      return {...deDic(r, D, RIESGO_APFEL[n], 4), a: [facLista(f)], solA: [facLista(f), n, RIESGO_APFEL[n]], data: f}; },
    profi: r => { const N = LABS.nvpo, f = sorteaFac(r), n = apfel(f), k = nAntiemeticos(n);
      return {...deDic(r, N.nAnti, k, 3), a: [facLista(f)], solA: [facLista(f), n, N.nAnti[k]], data: f}; },
    afirma: r => deAfirma(r, LABS.nvpo.afirma)
  },
  fluidos: {
    pre: preDe('fluidos'),
    mant: r => { const peso = entre(r, 8, 110), v = mant421(peso);
      return {tipo: 'num', ok: v, tolAbs: 0.5, unidad: 'mL/h', a: [peso], solA: [peso, v], numeros: [v], data: {peso}}; },
    bal: r => { const ent = entre(r, 1800, 4500, 100), ori = entre(r, 800, 2200, 50), dre = entre(r, 0, 400, 50), ins = entre(r, 500, 900, 100), v = balance([ent], [ori, dre, ins]);
      return {tipo: 'num', ok: v, tolAbs: 0.5, unidad: 'mL', a: [ent, ori, dre, ins], solA: [ent, ori, dre, ins, v], numeros: [v], data: {ent, ori, dre, ins}}; },
    olig: r => { const F = LABS.fluidos, peso = entre(r, 50, 100), h = elige(r, [4, 6, 8, 12]), d = elige(r, [0.2, 0.3, 0.4, 0.6, 0.8, 1]), ml = Math.round(d * h * peso / 10) * 10, x = diuresisKgH(ml, h, peso), k = x < 0.5 ? 'si' : 'no';
      return {tipo: 'num', ok: redondea(x, 2), tolAbs: 0.011, unidad: 'mL/kg/h', a: [peso, ml, h], solA: [peso, ml, h, fx(x, 2), F.olig[k]], numeros: [redondea(x, 2)], data: {peso, ml, h}}; },
    afirma: r => deAfirma(r, LABS.fluidos.afirma)
  },
  analgesia: {
    pre: preDe('analgesia'),
    mme: r => { const A = LABS.analgesia, ops = mezcla(['morfina', 'oxicodona', 'hidromorfona', 'tapentadol', 'tramadol', 'codeina'], r).slice(0, entre(r, 1, 2));
      const DOS = {morfina: [20, 30, 40, 60], oxicodona: [10, 20, 30, 40], hidromorfona: [4, 8, 12], tapentadol: [100, 150, 200, 300], tramadol: [100, 200, 300, 400], codeina: [60, 120, 180, 240]};
      const L2 = ops.map(f => [f, elige(r, DOS[f])]), v = redondea(mme(L2), 1), lista = L2.map(([f, d]) => tpl(A.dosis, d, A.farm[f]));
      return {tipo: 'num', ok: v, tolAbs: 0.6, unidad: 'MME', a: [{j: lista}], solA: [{j: lista}, nfr(v)], numeros: [v], data: {L2}}; },
    factor: r => { const A = LABS.analgesia, f = elige(r, ['oxicodona', 'hidromorfona', 'tapentadol', 'tramadol', 'codeina']), D = Object.fromEntries(Object.entries(MME_F).filter(([k]) => k !== 'fentanilo' && k !== 'morfina').map(([k, x]) => [k, num2(x)]));
      return {...deDic(r, D, f, 4), a: [A.farm[f]], solA: [A.farm[f], num2(MME_F[f])], data: {f}}; },
    afirma: r => deAfirma(r, LABS.analgesia.afirma)
  },
  auditoria: {
    pre: preDe('auditoria'),
    grado: r => deBanco(r, LABS.auditoria.casos, LABS.auditoria.grado, 4, 'por'),
    cci: r => { const A = LABS.auditoria, n = entre(r, 1, 3), gr = Array.from({length: n}, () => elige(r, ['I', 'I', 'II', 'II', 'IIIa', 'IIIb', 'IVa'])), v = redondea(cci(gr), 1);
      const lista = gr.map(g => tpl(_('{0} ({1})', '{0} ({1})', '{0} ({1})'), A.grado[g], A.gradoD[g]));
      return {tipo: 'num', ok: v, tolAbs: 0.15, unidad: '', a: [{j: lista}], solA: [{j: lista}, nfr(v)], numeros: [v], data: {gr}}; },
    cumpl: r => { const tot = elige(r, [16, 18, 20, 22, 24]), h = entre(r, Math.round(tot * 0.4), tot), v = redondea(cumplimiento(h, tot) * 100, 1);
      return {tipo: 'num', ok: v, tolAbs: 0.15, unidad: '%', a: [h, tot], solA: [h, tot, nfr(v)], numeros: [v], data: {h, tot}}; },
    afirma: r => deAfirma(r, LABS.auditoria.afirma)
  }
};

/* reto completo a partir de laboratorio, plantilla y semilla */
function nuevoReto(lab, pl, seed) {
  const s = seed >>> 0, g = GEN[lab][pl](prng(s), s);
  return {id: `${lab}.${pl}#${s}`, lab, pl, seed: s, pre: pl === 'pre', tema: g.tema || TEMA_PL[lab][pl], tipo: g.tipo, a: g.a || [], opc: g.opc, ok: g.ok,
    tolAbs: g.tolAbs, tolRel: g.tolRel, unidad: g.unidad || '', pares: g.pares, orden: g.orden, pistaA: g.pistaA || g.a || [], solA: g.solA || g.a || [],
    clave: g.clave || [], numeros: g.numeros || [], data: g.data || {}};
}
/* corrección: el código decide; devuelve si es correcta y la puntuación con la penalización del programa (para el simulacro) */
function corrige(reto, resp) { const p = puntuaItem(reto, resp); return {ok: p === 1, p}; }

/* siguiente plantilla dentro de un laboratorio: primero las que tocan repaso (Leitner), luego la caja más baja y la más antigua;
   nunca la misma dos veces seguidas (práctica intercalada). Devuelve también el motivo, para enseñarlo. */
function eligePlantilla(lab, cajas, ultima, ahora = Date.now()) {
  const pls = PLANTILLAS[lab], est = pls.map((pl, i) => { const c = cajas[lab + '.' + pl]; return {pl, i, nueva: !c, toca: tocaRepasar(c, ahora), caja: c ? c.caja : 0, ts: c ? c.ts : 0}; });
  const cand = est.filter(e => e.pl !== ultima || pls.length === 1);
  cand.sort((a, b) => (b.toca - a.toca) || (a.caja - b.caja) || (a.ts - b.ts) || (a.i - b.i));
  const e = cand[0]; return {pl: e.pl, motivo: e.nueva ? 'nueva' : e.toca ? 'toca_repaso' : 'menor_caja'};
}
/* repasos pendientes en todos los laboratorios (plantillas ya vistas a las que les toca según su caja) */
const pendientesRepaso = (cajas, ahora = Date.now()) => Object.keys(cajas).filter(k => tocaRepasar(cajas[k], ahora)).sort((a, b) => cajas[a].caja - cajas[b].caja || cajas[a].ts - cajas[b].ts);

/* pre/post por laboratorio: pre = reto de predicción; post = primeros 3 retos de práctica. Solo cuentan los laboratorios con los dos. */
function prePost(labs) {
  const pares = Object.keys(labs || {}).map(k => labs[k]).filter(l => l && l.pre && l.post && l.post.length).map(l => ({pre: l.pre.ok ? 1 : 0, post: media(l.post.slice(0, 3).map(x => x.ok ? 1 : 0))}));
  if (!pares.length) return {n: 0, pre: null, post: null, g: null};
  const pre = media(pares.map(x => x.pre)), post = media(pares.map(x => x.post));
  return {n: pares.length, pre: redondea(pre * 100, 0), post: redondea(post * 100, 0), g: gananciaNorm(pre * 100, post * 100, 100)};
}

/* ── registro exportado y panel del profesorado ── */
const ESQUEMA = 'umh8273-registro';
const DICCIONARIO = [
  ['esquema', 'texto', 'Siempre «umh8273-registro»'], ['version', 'entero', 'Versión del formato'], ['app', 'texto', 'Identificador de la app (umh8273)'],
  ['pid', 'texto', 'Seudónimo aleatorio creado en el navegador; no identifica a la persona'], ['dia', 'fecha', 'Día de la exportación (AAAA-MM-DD), sin hora'], ['idioma', 'texto', 'Idioma de la interfaz (es, en, pt)'],
  ['eventos[].t', 'entero', 'Segundos desde el primer evento registrado'], ['eventos[].v', 'texto', 'Tipo: respuesta, pista, solucion, tutor, explicacion, experimento, casos (descarga de los casos clínicos), simulacro (simulacro de test terminado)'],
  ['eventos[].lab', 'texto', 'Laboratorio (prehab, anemia, nutricion, ayuno, nvpo, fluidos, analgesia, auditoria)'], ['eventos[].pl', 'texto', 'Plantilla del reto (pre = predicción)'],
  ['eventos[].tema', 'texto', 'Tema del programa (1.1–5.1)'], ['eventos[].ok', 'lógico', 'Respuesta correcta (solo en «respuesta»)'], ['eventos[].pre', 'lógico', 'Es el reto de predicción (pre-test)'],
  ['eventos[].ms', 'entero', 'Milisegundos desde que se mostró el reto hasta la respuesta'], ['eventos[].pistas', 'entero', 'Pistas vistas antes de responder'],
  ['eventos[].conf', 'entero', 'Confianza declarada en la predicción (1 = poca, 3 = mucha)'], ['eventos[].conceptos', 'entero', 'Conceptos clave detectados en la explicación (no se exporta el texto salvo que la persona lo marque)'],
  ['eventos[].texto', 'texto', 'Solo si la persona lo autoriza: texto de su explicación'], ['eventos[].n', 'entero', 'En «busqueda», resultados que dio PubMed (no se exporta la ecuación); en «informe», ecuaciones incluidas; en «proyecto» e «importa617», apartados'], ['resumen.pre', 'número', '% de acierto en las predicciones (laboratorios con pre y post)'],
  ['resumen.post', 'número', '% de acierto en los 3 primeros retos de práctica de esos laboratorios'], ['resumen.g', 'número', 'Ganancia normalizada de Hake: (post − pre) / (100 − pre)'],
  ['resumen.dominio', 'objeto', 'Probabilidad de dominio (BKT con olvido) por tema al exportar']
];
function validaRegistro(j) { return !!(j && j.esquema === ESQUEMA && Array.isArray(j.eventos) && typeof j.pid === 'string'); }
const pearson = (x, y) => { const n = x.length; if (n < 3) return null; const mx = media(x), my = media(y); let sxy = 0, sx = 0, sy = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sx += (x[i] - mx) ** 2; sy += (y[i] - my) ** 2; } return sx && sy ? redondea(sxy / Math.sqrt(sx * sy), 2) : null; };
/* agrega los registros de varios estudiantes: dificultad (p) y discriminación (correlación ítem-resto) por plantilla, dominio por tema y propuestas */
function agrega(regs) {
  const ok = regs.filter(validaRegistro), por = {}, est = [];
  ok.forEach(j => { const resp = j.eventos.filter(e => e.v === 'respuesta'), m = {}; resp.forEach(e => { const k = e.lab + '.' + e.pl; (m[k] = m[k] || []).push(e.ok ? 1 : 0); }); est.push({m, todos: resp.map(e => e.ok ? 1 : 0)}); });
  const claves = [...new Set(est.flatMap(e => Object.keys(e.m)))].sort();
  claves.forEach(k => {
    const con = est.filter(e => e.m[k]), it = con.map(e => media(e.m[k])), resto = con.map(e => { const o = Object.keys(e.m).filter(x => x !== k).flatMap(x => e.m[x]); return o.length ? media(o) : null; });
    const v = it.map((x, i) => [x, resto[i]]).filter(x => x[1] !== null);
    por[k] = {n: con.length, intentos: con.reduce((s, e) => s + e.m[k].length, 0), p: con.length ? redondea(media(it), 2) : null, disc: pearson(v.map(x => x[0]), v.map(x => x[1]))};
  });
  const res = ok.map(j => j.resumen || {}), num = a => a.filter(x => typeof x === 'number');
  const dom = {}; ok.forEach(j => Object.entries((j.resumen || {}).dominio || {}).forEach(([t, p]) => (dom[t] = dom[t] || []).push(p)));
  const domM = {}; Object.keys(dom).sort().forEach(t => domM[t] = redondea(media(dom[t]), 2));
  const propuestas = [];
  Object.entries(por).forEach(([k, x]) => {
    if (x.n >= 3 && x.p !== null && x.p < 0.3) propuestas.push({tipo: 'dificil', k, v: x.p});
    if (x.n >= 5 && x.p !== null && x.p > 0.95) propuestas.push({tipo: 'facil', k, v: x.p});
    if (x.n >= 5 && x.disc !== null && x.disc < 0.1) propuestas.push({tipo: 'discrimina', k, v: x.disc});
  });
  Object.entries(domM).forEach(([t, p]) => { if (dom[t].length >= 3 && p < 0.4) propuestas.push({tipo: 'tema', k: t, v: p}); });
  const pre = num(res.map(x => x.pre)), post = num(res.map(x => x.post)), g = num(res.map(x => x.g));
  return {n: ok.length, descartados: regs.length - ok.length, pre: pre.length ? redondea(media(pre), 1) : null, post: post.length ? redondea(media(post), 1) : null,
    g: g.length ? redondea(media(g), 2) : null, nG: g.length, items: por, dominio: domM, propuestas};
}

/* ¿un labs.json cargado por el profesorado tiene la misma forma que el original? (mismas claves y textos en los tres idiomas) */
function validaLabs(nuevo, base = LABS) {
  const errores = [];
  const recorre = (a, b, ruta) => {
    if (errores.length > 20) return;
    if (b && typeof b === 'object' && !Array.isArray(b) && 'es' in b && typeof b.es === 'string') {
      ['es', 'en', 'pt'].forEach(l => { if (!a || typeof a[l] !== 'string' || !a[l].trim()) errores.push(ruta + '.' + l); });
      const hu = s => [...new Set(String(s).match(/\{\d+\}/g) || [])].sort().join();
      if (a && ['es', 'en', 'pt'].some(l => typeof a[l] === 'string' && a[l].trim() && hu(a[l]) !== hu(b.es))) errores.push(ruta + ' {n}'); return;
    }
    if (Array.isArray(b)) { if (!Array.isArray(a) || a.length !== b.length) { errores.push(ruta + '[]'); return; } b.forEach((x, i) => recorre(a[i], x, ruta + '[' + i + ']')); return; }
    if (b && typeof b === 'object') { if (!a || typeof a !== 'object') { errores.push(ruta); return; } Object.keys(b).forEach(k => recorre(a[k], b[k], ruta ? ruta + '.' + k : k)); return; }
    if (typeof a !== typeof b) errores.push(ruta);
  };
  recorre(nuevo, base, ''); return errores;
}

if (typeof module !== 'undefined') module.exports = {hashStr, mezcla, om, PLANTILLAS, TEMA_PL, GEN, nuevoReto, corrige, eligePlantilla, pendientesRepaso, prePost, ESQUEMA, DICCIONARIO, validaRegistro, agrega, validaLabs, pearson};
