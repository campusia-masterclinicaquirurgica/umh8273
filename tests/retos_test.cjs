/* Pruebas de los retos, de los cálculos del núcleo, de las referencias y del panel:  node tests/retos_test.cjs */
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = ['curriculum.js', 'labs.js', 'nucleo.js', 'retos.js', 'casos.js'].map(f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8')).join('\n;\n');
const ctx = vm.createContext({module: {exports: {}}, Math, Number, String, JSON, Object, Array, Set, Date, isFinite, Infinity, NaN, parseFloat, Error, console});
vm.runInContext(src + '\n;globalThis.X = {LABS, MISIONES, TEMAS, RA, CURSO, REFS, PLANTILLAS, TEMA_PL, nuevoReto, corrige, esPregunta, validaLabs, agrega, prePost, ESQUEMA, marcha6, capacidad6, anemiaPreop, ferropenia, ganzoni, viaHierro, gradoNut, nrs2002, riesgoNut, ayuno, apfel, RIESGO_APFEL, nAntiemeticos, mant421, balance, diuresisKgH, oliguria, mme, cci, cumplimiento, RUTA, evaluaRuta, preguntasSimulacro, notaSimulacro, puntoSim};', ctx);
const X = ctx.X; let fallos = 0; const ok = (c, m) => { if (!c) fallos++; console.log(c ? '✓' : '✕', m); };
const rt = (x, l) => x === null || x === undefined ? '' : typeof x === 'number' ? String(x) : typeof x === 'string' ? x : Array.isArray(x) ? x.map(y => rt(y, l)).join(' · ') : x.j ? x.j.map(y => rt(y, l)).join('; ') : x.t ? fill(x.t[l], x.a, l) : x[l] !== undefined ? x[l] : JSON.stringify(x);
const fill = (s, a, l) => String(s).replace(/\{(\d+)\}/g, (m, i) => a && a[+i] !== undefined ? rt(a[+i], l) : m);
const labs = Object.keys(X.PLANTILLAS), temas = new Set(X.TEMAS.map(t => t.id)), P = [], N = 300; let total = 0;
ok(labs.length === 8 && labs.every(l => X.MISIONES.some(m => m.id === l)), 'ocho laboratorios, uno por misión');
for (const lab of labs) {
  ok(JSON.stringify(Object.keys(X.LABS[lab].retos).sort()) === JSON.stringify(['pre', ...X.PLANTILLAS[lab]].sort()), lab + ': cada plantilla tiene textos y viceversa');
  for (const pl of ['pre', ...X.PLANTILLAS[lab]]) for (let s = 1; s <= N; s++) {
    total++; const r = X.nuevoReto(lab, pl, s * 7919), T = X.LABS[lab].retos[pl], q = m => P.push(`${lab}.${pl}#${s} ${m}`);
    if (JSON.stringify(r) !== JSON.stringify(X.nuevoReto(lab, pl, s * 7919))) q('no determinista');
    if (!temas.has(r.tema) || !X.MISIONES.find(m => m.id === lab).temas.includes(r.tema)) q('tema ' + r.tema);
    for (const l of ['es', 'en', 'pt']) for (const tx of [fill(T.enun[l], r.a, l), fill(T.sol[l], r.solA, l), ...T.pistas.map(p => fill(p[l], r.pistaA, l)), ...(r.opc || []).map(o => rt(o, l))]) if (!tx || /\{\d\}|undefined|NaN|\[object/.test(tx)) q(l + ' hueco: ' + tx);
    if (r.tipo === 'om') { if (new Set(r.opc.map(o => rt(o, 'es'))).size !== r.opc.length) q('opciones repetidas'); if (r.opc.length < 3) q('pocas opciones'); if (!X.corrige(r, r.ok).ok) q('correcta no pasa'); r.opc.forEach((_o, i) => { if (i !== r.ok && X.corrige(r, i).ok) q('mala pasa'); }); }
    else if (r.tipo === 'vf') { if (!X.corrige(r, r.ok).ok || X.corrige(r, !r.ok).ok) q('vf'); }
    else if (!isFinite(r.ok) || !X.corrige(r, String(r.ok).replace('.', ',')).ok || X.corrige(r, r.ok * 1.2 + 3).ok) q('num ' + r.ok);
  }
}
ok(!P.length, `${total} retos generados: deterministas, sin huecos en 3 idiomas, la correcta pasa y las demás no`); P.slice(0, 12).forEach(x => console.log('   ', x));
/* la posición de la correcta no delata la respuesta */
const pos = [0, 0, 0, 0]; for (let s = 1; s < 800; s++) pos[X.nuevoReto('auditoria', 'grado', s * 31).ok]++; ok(Math.min(...pos) > 140, 'la correcta se reparte entre las cuatro posiciones: ' + pos);
/* cálculos del núcleo contra valores hechos a mano */
const M = X.marcha6({sexo: 'h', edad: 65, talla: 170, peso: 75}), Mm = X.marcha6({sexo: 'm', edad: 60, talla: 160, peso: 60});
ok(Math.abs(M.pred - 519.6) < 0.01 && Math.abs(M.lin - 366.6) < 0.01 && Math.abs(Mm.pred - 520.4) < 0.01 && Math.abs(Mm.lin - 381.4) < 0.01 && X.capacidad6(350, M) === 'baja' && X.capacidad6(400, M) === 'limite' && X.capacidad6(520, M) === 'buena', 'marcha de 6 minutos (Enright y Sherrill) y límite inferior');
ok(X.anemiaPreop(12.9) && !X.anemiaPreop(13) && X.ferropenia({ferritina: 29}) === 'absoluta' && X.ferropenia({ferritina: 80, ist: 15}) === 'funcional' && X.ferropenia({ferritina: 80, ist: 25, pcr: 8}) === 'funcional' && X.ferropenia({ferritina: 80, ist: 25, pcr: 2}) === 'no' && X.ferropenia({ferritina: 120, ist: 10}) === 'no', 'anemia (< 13) y ferropenia en los límites');
ok(Math.round(X.ganzoni(70, 11)) === 1172 && X.ganzoni(60, 16) === 500 && X.viaHierro(6) === 'oral' && X.viaHierro(5) === 'iv', 'Ganzoni y vía del hierro');
ok(X.gradoNut({}) === 0 && X.gradoNut({perdida: 6, meses: 3}) === 1 && X.gradoNut({perdida: 6, meses: 2}) === 2 && X.gradoNut({perdida: 6, meses: 1}) === 3 && X.gradoNut({imc: 18}) === 3 && X.gradoNut({imc: 20}) === 2 && X.gradoNut({ingesta: 50}) === 2 && X.gradoNut({ingesta: 70}) === 1 && X.nrs2002({nut: 1, grav: 2, edad: 70}) === 4 && X.riesgoNut(3) && !X.riesgoNut(2), 'NRS-2002 simplificado');
const AY = o => X.ayuno(o);
ok(AY({solido: 'ligera', hS: 6, hL: 2}).ok && !AY({solido: 'grasa', hS: 7, hL: 3}).ok && AY({solido: 'grasa', hS: 7, hL: 3}).fS === 1 && AY({hS: 8, hL: 1.5}).fL === 0.5 && AY({hS: 8, hL: 7}).largo, 'ayuno de 6, 8 y 2 horas');
ok(X.apfel({mujer: true, noFuma: true, previa: true, opioides: true}) === 4 && X.apfel({}) === 0 && X.RIESGO_APFEL.join() === '10,21,39,61,79' && [0, 1, 2, 3, 4].map(X.nAntiemeticos).join() === '0,2,2,3,3', 'Apfel y número de antieméticos');
ok(X.mant421(70) === 110 && X.mant421(8) === 32 && X.mant421(15) === 50 && X.mant421(20) === 60 && X.balance([3500], [1200, 200, 700]) === 1400 && Math.abs(X.diuresisKgH(840, 24, 70) - 0.5) < 1e-12 && X.oliguria(800, 24, 70) && !X.oliguria(840, 24, 70), 'regla 4-2-1, balance y oliguria');
ok(X.mme([['oxicodona', 20]]) === 30 && X.mme([['tramadol', 200], ['morfina', 30]]) === 70 && Math.abs(X.mme([['hidromorfona', 8], ['codeina', 120]]) - 58) < 1e-9 && X.mme([['fentanilo', 25]]) === 60, 'equivalentes de morfina (CDC 2022)');
ok(Math.abs(X.cci(['II']) - 20.9) < 0.05 && Math.abs(X.cci(['IIIb']) - 33.7) < 0.05 && X.cci([]) === 0 && X.cci(['II', 'V']) === 100 && Math.abs(X.cci(['I', 'II']) - 22.6) < 0.05 && Math.abs(X.cumplimiento(15, 20) - 0.75) < 1e-12, 'CCI de los grados de Clavien-Dindo y cumplimiento');
const todo = Object.fromEntries(X.RUTA.filter(x => x.rec).map(x => [x.k, true])), ER = X.evaluaRuta(todo), E0 = X.evaluaRuta({sng: true});
ok(X.RUTA.length === 24 && ER.aciertos === 24 && E0.sobran.join() === 'sng' && E0.faltan.length === X.RUTA.filter(x => x.rec).length, 'ruta ERAS: la de la guía acierta todo; lo no recomendado sobra');
const qs = X.preguntasSimulacro(12345), R = {}; qs.forEach((q, i) => { if (i < 15) R[i] = q.ok; else if (i < 18) R[i] = q.tipo === 'vf' ? !q.ok : (q.ok + 1) % q.opc.length; });
const n = X.notaSimulacro(qs, R);
ok(qs.length === 20 && qs.every(q => q.tipo === 'om' || q.tipo === 'vf') && JSON.stringify(X.preguntasSimulacro(12345).map(q => q.id)) === JSON.stringify(qs.map(q => q.id)) && n.ac === 15 && n.fa === 3 && n.bl === 2 && Math.abs(n.nota - 7.5) < 1e-9, 'test: 20 preguntas deterministas; 15 aciertos, 3 fallos y 2 en blanco dan un 7,5 (sin penalización)');
/* panel */
ok(X.validaLabs(JSON.parse(JSON.stringify(X.LABS))).length === 0, 'labs.json original válido'); const roto = JSON.parse(JSON.stringify(X.LABS)); roto.nvpo.retos.riesgo.enun.en = 'x'; ok(X.validaLabs(roto).length > 0, 'labs.json sin huecos se rechaza');
const reg = {esquema: X.ESQUEMA, pid: 'a', eventos: [{v: 'respuesta', lab: 'fuentes', pl: 'pre', ok: true}], resumen: {pre: 50, post: 80, g: 0.6, dominio: {'1.1': 0.5}}}; const A = X.agrega([reg, reg, {x: 1}]); ok(A.n === 2 && A.descartados === 1 && A.post === 80, 'agregación de registros');
ok(X.RA.length === 4 && X.RA.every(r => r.literal) && X.TEMAS.every(t => X.MISIONES.some(m => m.temas.includes(t.id))), 'los cuatro objetivos literales y todos los temas tienen laboratorio');
console.log(fallos ? fallos + ' FALLOS' : 'Todo correcto'); process.exit(fallos ? 1 : 0);
