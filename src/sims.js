/* ══ umh8273 · los ocho simuladores. Dibujos en SVG a mano; los cálculos salen de src/nucleo.js ══ */
const SIM = {};
const CL = {rojo: '#BD2A34', rosa: '#E7A9AD', azul: '#1D6A9C', verde: '#2B7157', ambar: '#A66A00', gris: '#5F5759', tinta: '#1F1B1C', claro: '#E9E2E1', morado: '#6A4C93'};
const r1 = v => Math.round(v * 10) / 10;
const esc1 = (lo, hi, a, b) => v => a + (v - lo) / (hi - lo) * (b - a);
const dec = (v, d = 2) => isFinite(v) ? v.toLocaleString(locale(), {minimumFractionDigits: d, maximumFractionDigits: d}) : '∞';
const por = (v, d = 1) => dec(v * 100, d) + ' %';
const pval = p => p < 0.001 ? '< ' + dec(0.001, 3) : dec(p, 3);
const lectura = pares => `<div class="fa-read">${pares.map(([k, v]) => `<div><small>${esc(k)}</small><b>${v}</b></div>`).join('')}</div>`;
const sl = (id, k, v, min, max, step, lbl, unidad = '') => `<label>${esc(lbl)} <output id="o-${id}-${k}">${fmtN(v)} ${unidad}</output><input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${esc(lbl)}"></label>`;
const segB = (k, ops, val, et = '') => `<div class="seg" role="group"${et ? ` aria-label="${esc(et)}"` : ''}>${ops.map(([v, txt]) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${String(val) === String(v)}">${esc(txt)}</button>`).join('')}</div>`;
const svgT = (w, h, tit, dentro) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(tit)}"><title>${esc(tit)}</title>${dentro}</svg>`;
/* enlaza controles: los deslizadores repintan solo lo calculado; los botones, todo el simulador */
function enlaza(id, box, recalcula) {
  const Sm = lab(id).sim;
  box.querySelectorAll('input[type=range][data-k]').forEach(i => i.oninput = () => { Sm[i.dataset.k] = +i.value; recalcula(); experimento(id); });
  box.querySelectorAll('button[data-k][data-v]').forEach(b => b.onclick = () => { const {k, v} = b.dataset; Sm[k] = isNaN(+v) ? v : +v; experimento(id); pintaSim(id); const q = $('sim-' + id).querySelector(`[data-k="${k}"][data-v="${v}"]`); if (q) q.focus({preventScroll: true}); });
}
const salida = (id, k, v, u = '') => { const o = $('o-' + id + '-' + k); if (o) o.textContent = (typeof v === 'string' ? v : fmtN(v)) + (u ? ' ' + u : ''); };
const ini = (Sm, o) => { Object.keys(o).forEach(k => { if (Sm[k] === undefined) Sm[k] = o[k]; }); return Sm; };

const barra = (v, c, et) => `<div class="fa-bar" style="--c:${c}" role="img" aria-label="${esc(et + ': ' + por(v, 0))}"><span style="width:${Math.max(0.5, v * 100)}%"></span></div>`;
const sn = () => [[1, t('sí')], [0, t('no')]];
const fila = (Sm, et, k, ops) => `<div class="fa-ctl"><span>${esc(et)}</span>${segB(k, ops, Sm[k], et)}</div>`;
const big = (c, txt, id = '') => `<div class="fa-big" style="--c:${c}"${id ? ` id="${id}"` : ''} aria-live="polite">${esc(txt)}</div>`;

/* 1 · marcha de 6 minutos */
SIM.prehab = {pinta(box) {
  const P = LABS.prehab, Sm = ini(lab('prehab').sim, {sexo: 'h', edad: 70, talla: 170, peso: 78, d: 400});
  box.innerHTML = `<h3>${ico('users')} ${esc(t('Prueba de la marcha de 6 minutos'))}</h3>${fila(Sm, t('Sexo'), 'sexo', [['h', L(P.sexo.h)], ['m', L(P.sexo.m)]])}
    <div class="fa-ctl">${sl('prehab', 'edad', Sm.edad, 40, 90, 1, t('Edad'), t('años'))}</div><div class="fa-ctl">${sl('prehab', 'talla', Sm.talla, 145, 195, 1, t('Talla'), 'cm')}</div>
    <div class="fa-ctl">${sl('prehab', 'peso', Sm.peso, 45, 130, 1, t('Peso'), 'kg')}</div><div class="fa-ctl">${sl('prehab', 'd', Sm.d, 100, 750, 5, t('Distancia recorrida'), 'm')}</div><div id="ph-out"></div>
    <p class="help">${esc(t('Ecuaciones de Enright y Sherrill (1998) para adultos sanos de 40 a 80 años; fuera de ese rango, la referencia es menos fiable.'))}</p>`;
  const pinta = () => { const M = marcha6(Sm), c = capacidad6(Sm.d, M), W = 460, H = 70, X = esc1(0, 800, 20, W - 20);
    const dib = `<rect x="${X(0)}" y="28" width="${X(Math.max(0, M.lin)) - X(0)}" height="14" fill="${CL.rosa}"/><rect x="${X(Math.max(0, M.lin))}" y="28" width="${X(M.pred) - X(Math.max(0, M.lin))}" height="14" fill="#F3D9A4"/><rect x="${X(M.pred)}" y="28" width="${X(800) - X(M.pred)}" height="14" fill="#CDE6DA"/>
      <line x1="${X(Sm.d)}" x2="${X(Sm.d)}" y1="16" y2="54" stroke="${CL.tinta}" stroke-width="3"/>${[0, 200, 400, 600, 800].map(v => `<text x="${X(v)}" y="66" font-size="11" text-anchor="middle" fill="${CL.gris}">${v} m</text>`).join('')}`;
    $('ph-out').innerHTML = `<div class="fa-fig">${svgT(W, H, t('Distancia frente al límite inferior y al valor predicho'), dib)}</div>${lectura([[t('Predicho'), Math.round(M.pred) + ' m'], [t('Límite inferior'), Math.round(M.lin) + ' m'], [t('% del predicho'), por(Sm.d / M.pred, 0)]])}${big(c === 'baja' ? CL.rojo : c === 'limite' ? '#865300' : CL.verde, L(P.cap[c]))}`; };
  enlaza('prehab', box, () => { salida('prehab', 'edad', Sm.edad, t('años')); salida('prehab', 'talla', Sm.talla, 'cm'); salida('prehab', 'peso', Sm.peso, 'kg'); salida('prehab', 'd', Sm.d, 'm'); pinta(); }); pinta();
}};

/* 2 · anemia y hierro */
SIM.anemia = {pinta(box) {
  const A = LABS.anemia, Sm = ini(lab('anemia').sim, {hb: 11.5, fer: 20, ist: 15, pcr: 3, peso: 70, sem: 3});
  box.innerHTML = `<h3>${ico('layers')} ${esc(t('Analítica preoperatoria'))}</h3><div class="fa-ctl">${sl('anemia', 'hb', Sm.hb, 7, 16, 0.1, t('Hemoglobina'), 'g/dL')}</div>
    <div class="fa-ctl">${sl('anemia', 'fer', Sm.fer, 5, 400, 1, t('Ferritina'), 'ng/mL')}</div><div class="fa-ctl">${sl('anemia', 'ist', Sm.ist, 5, 50, 1, t('Saturación de transferrina'), '%')}</div>
    <div class="fa-ctl">${sl('anemia', 'pcr', Sm.pcr, 0, 50, 1, t('PCR'), 'mg/L')}</div><div class="fa-ctl">${sl('anemia', 'peso', Sm.peso, 40, 130, 1, t('Peso'), 'kg')}</div>
    <div class="fa-ctl">${sl('anemia', 'sem', Sm.sem, 1, 12, 1, t('Semanas hasta la cirugía'))}</div><div id="an-out" aria-live="polite"></div>`;
  const pinta = () => { const an = anemiaPreop(Sm.hb), f = ferropenia({ferritina: Sm.fer, ist: Sm.ist, pcr: Sm.pcr}), v = viaHierro(Sm.sem);
    const plan = an && f !== 'no' ? tpl(_('{0}: unos {1} mg (Ganzoni, Hb objetivo 15).', '{0}: about {1} mg (Ganzoni, target Hb 15).', '{0}: cerca de {1} mg (Ganzoni, Hb objetivo 15).'), A.via[v], Math.round(ganzoni(Sm.peso, Sm.hb))) : an ? _('Anemia sin ferropenia: busca otra causa (renal, vitamina B12, folato, inflamación).', 'Anaemia without iron deficiency: look for another cause (renal, vitamin B12, folate, inflammation).', 'Anemia sem ferropenia: procure outra causa (renal, vitamina B12, folato, inflamação).') : f !== 'no' ? _('Ferropenia sin anemia: también se suele tratar antes de una cirugía con sangrado esperable.', 'Iron deficiency without anaemia: it is also usually treated before surgery with expected blood loss.', 'Ferropenia sem anemia: também se costuma tratar antes de uma cirurgia com hemorragia esperada.') : _('Sin anemia ni ferropenia.', 'No anaemia or iron deficiency.', 'Sem anemia nem ferropenia.');
    $('an-out').innerHTML = `${lectura([[t('Anemia (Hb < 13)'), an ? t('sí') : t('no')], [t('Hierro'), esc(L(A.ferro[f]))]])}<div class="fa-fb ${an || f !== 'no' ? 'no' : 'ok'}">${esc(rt(plan))}</div>`; };
  enlaza('anemia', box, () => { [['hb', 'g/dL'], ['fer', 'ng/mL'], ['ist', '%'], ['pcr', 'mg/L'], ['peso', 'kg'], ['sem', '']].forEach(([k, u]) => salida('anemia', k, Sm[k], u)); pinta(); }); pinta();
}};

/* 3 · NRS-2002 */
SIM.nutricion = {pinta(box) {
  const N = LABS.nutricion, Sm = ini(lab('nutricion').sim, {perdida: 6, meses: 3, imc: 22, ingesta: 80, grav: 2, edad: 66});
  box.innerHTML = `<h3>${ico('chart')} ${esc(t('NRS-2002'))}</h3><div class="fa-ctl">${sl('nutricion', 'perdida', Sm.perdida, 0, 20, 1, t('Pérdida de peso'), '%')}</div>
    ${fila(Sm, t('En cuántos meses'), 'meses', [[1, '1'], [2, '2'], [3, '3']])}<div class="fa-ctl">${sl('nutricion', 'imc', Sm.imc, 15, 35, 0.5, t('IMC'), 'kg/m²')}</div>
    <div class="fa-ctl">${sl('nutricion', 'ingesta', Sm.ingesta, 0, 100, 5, t('Ingesta respecto a lo habitual'), '%')}</div>
    ${fila(Sm, t('Gravedad de la enfermedad'), 'grav', [0, 1, 2, 3].map(g => [g, String(g)]))}<p class="help">${esc(L(N.grav[Sm.grav]))}</p>
    <div class="fa-ctl">${sl('nutricion', 'edad', Sm.edad, 18, 95, 1, t('Edad'), t('años'))}</div><div id="nu-out" aria-live="polite"></div><p class="help">${esc(L(N.nota))}</p>`;
  const pinta = () => { const g = gradoNut(Sm), n = nrs2002({nut: g, grav: Sm.grav, edad: Sm.edad});
    $('nu-out').innerHTML = `${lectura([[t('Estado nutricional'), g + ' / 3'], [t('Gravedad'), Sm.grav + ' / 3'], [t('Edad ≥ 70'), Sm.edad >= 70 ? '+1' : '0']])}${big(riesgoNut(n) ? CL.rojo : CL.verde, t('NRS-2002: {0} / 7', n) + ' · ' + (riesgoNut(n) ? t('riesgo nutricional: plan de soporte') : t('sin riesgo: repetir el cribado si cambia')))}`; };
  enlaza('nutricion', box, () => { [['perdida', '%'], ['imc', 'kg/m²'], ['ingesta', '%'], ['edad', t('años')]].forEach(([k, u]) => salida('nutricion', k, Sm[k], u)); pinta(); }); pinta();
}};

/* 4 · ayuno */
SIM.ayuno = {pinta(box) {
  const A = LABS.ayuno, Sm = ini(lab('ayuno').sim, {solido: 'ligera', hS: 5, hL: 8});
  box.innerHTML = `<h3>${ico('route')} ${esc(t('Horas antes de la inducción'))}</h3>${fila(Sm, t('Última comida'), 'solido', [['ligera', L(A.solido.ligera)], ['grasa', L(A.solido.grasa)]])}
    <div class="fa-ctl">${sl('ayuno', 'hS', Sm.hS, 0, 14, 0.5, t('Horas desde la comida'), 'h')}</div><div class="fa-ctl">${sl('ayuno', 'hL', Sm.hL, 0, 14, 0.5, t('Horas desde la última bebida clara'), 'h')}</div><div id="ay-out" aria-live="polite"></div>`;
  const pinta = () => { const x = ayuno(Sm), k = x.ok ? 'ok' : x.fS && x.fL ? 'ambos' : x.fS ? 'solidos' : 'liquidos', W = 460, H = 110, X = esc1(14, 0, 20, W - 30);
    const barraH = (y, h, lim, c, et) => `<text x="20" y="${y - 6}" font-size="11" fill="${CL.tinta}">${esc(et)}</text><rect x="${X(14)}" y="${y}" width="${X(0) - X(14)}" height="14" fill="${CL.claro}"/><rect x="${X(h)}" y="${y}" width="${X(0) - X(h)}" height="14" fill="${c}"/><line x1="${X(lim)}" x2="${X(lim)}" y1="${y - 4}" y2="${y + 18}" stroke="${CL.tinta}" stroke-dasharray="3 2"/>`;
    const dib = barraH(22, Sm.hS, AYUNO[Sm.solido], x.fS ? CL.rosa : '#CDE6DA', t('Sólidos')) + barraH(64, Sm.hL, AYUNO.claros, x.fL ? CL.rosa : '#CDE6DA', t('Líquidos claros')) + `<text x="${X(0)}" y="104" font-size="11" text-anchor="end" fill="${CL.gris}">${esc(t('inducción'))}</text><text x="${X(14)}" y="104" font-size="11" fill="${CL.gris}">−14 h</text>`;
    $('ay-out').innerHTML = `<div class="fa-fig">${svgT(W, H, t('Tiempo de ayuno de sólidos y de líquidos frente al mínimo'), dib)}</div>${big(x.ok ? CL.verde : CL.rojo, L(A.res[k]))}${x.largo ? `<p class="help">${esc(L(A.largo))}</p>` : ''}`; };
  enlaza('ayuno', box, () => { salida('ayuno', 'hS', Sm.hS, 'h'); salida('ayuno', 'hL', Sm.hL, 'h'); pinta(); }); pinta();
}};

/* 5 · Apfel */
SIM.nvpo = {pinta(box) {
  const N = LABS.nvpo, Sm = ini(lab('nvpo').sim, {mujer: 1, noFuma: 1, previa: 0, opioides: 0});
  const n = apfel(Sm), k = nAntiemeticos(n), W = 460, H = 150, X = i => 40 + i * 90, Y = esc1(0, 100, H - 22, 10);
  const dib = RIESGO_APFEL.map((v, i) => `<rect x="${X(i)}" y="${Y(v)}" width="60" height="${Y(0) - Y(v)}" fill="${i === n ? CL.ambar : CL.claro}"/><text x="${X(i) + 30}" y="${Y(v) - 4}" font-size="12" text-anchor="middle" fill="${CL.tinta}">${v} %</text><text x="${X(i) + 30}" y="${H - 6}" font-size="11" text-anchor="middle" fill="${CL.gris}">${i}</text>`).join('');
  box.innerHTML = `<h3>${ico('target')} ${esc(t('Factores de Apfel'))}</h3>${APFEL.map(f => fila(Sm, cap(L(N.fac[f])), f, sn())).join('')}
    <div class="fa-fig">${svgT(W, H, t('Riesgo de náuseas y vómitos según el número de factores'), dib)}</div>${big(n >= 3 ? CL.rojo : n ? '#865300' : CL.verde, t('Factores: {0} · riesgo del {1} %', n, RIESGO_APFEL[n]) + ' · ' + L(N.nAnti[k]))}
    <p class="help">${esc(t('Propuesta según el consenso de Gan et al. (2020); además, reduce el riesgo basal: menos opioides, anestesia regional, propofol.'))}</p>`;
  enlaza('nvpo', box, () => {});
}};

/* 6 · fluidos */
SIM.fluidos = {pinta(box) {
  const Sm = ini(lab('fluidos').sim, {peso: 70, ent: 3500, ori: 1200, dre: 200, ins: 700});
  box.innerHTML = `<h3>${ico('scale')} ${esc(t('Mantenimiento por la regla 4-2-1'))}</h3><div class="fa-ctl">${sl('fluidos', 'peso', Sm.peso, 5, 130, 1, t('Peso'), 'kg')}</div><div id="fl-m"></div>
    <h3>${ico('chart')} ${esc(t('Balance de 24 horas'))}</h3><div class="fa-ctl">${sl('fluidos', 'ent', Sm.ent, 500, 7000, 100, t('Entradas'), 'mL')}</div><div class="fa-ctl">${sl('fluidos', 'ori', Sm.ori, 0, 4000, 50, t('Diuresis'), 'mL')}</div>
    <div class="fa-ctl">${sl('fluidos', 'dre', Sm.dre, 0, 2000, 50, t('Drenajes y otras pérdidas'), 'mL')}</div><div class="fa-ctl">${sl('fluidos', 'ins', Sm.ins, 0, 1500, 50, t('Pérdidas insensibles'), 'mL')}</div><div id="fl-b" aria-live="polite"></div>`;
  const pinta = () => { const m = mant421(Sm.peso), b = balance([Sm.ent], [Sm.ori, Sm.dre, Sm.ins]), d = diuresisKgH(Sm.ori, 24, Sm.peso);
    $('fl-m').innerHTML = lectura([[t('Mantenimiento'), m + ' mL/h'], [t('En 24 horas'), m * 24 + ' mL']]);
    $('fl-b').innerHTML = `${lectura([[t('Balance'), (b > 0 ? '+' : '') + b + ' mL'], [t('Peso ganado aproximado'), dec(b / 1000, 1) + ' kg'], [t('Diuresis'), dec(d, 2) + ' mL/kg/h']])}${big(Math.abs(b) <= 1000 ? CL.verde : CL.rojo, Math.abs(b) <= 1000 ? t('Balance cercano a cero') : b > 0 ? t('Balance muy positivo: riesgo de sobrecarga') : t('Balance muy negativo: riesgo de hipovolemia'))}${d < 0.5 ? `<p class="help">${esc(t('Diuresis menor de 0,5 mL/kg/h: valóralo junto a la clínica, la tensión y la analítica.'))}</p>` : ''}`; };
  enlaza('fluidos', box, () => { salida('fluidos', 'peso', Sm.peso, 'kg'); ['ent', 'ori', 'dre', 'ins'].forEach(k => salida('fluidos', k, Sm[k], 'mL')); pinta(); }); pinta();
}};

/* 7 · equivalentes de morfina */
SIM.analgesia = {pinta(box) {
  const A = LABS.analgesia, F = ['morfina', 'oxicodona', 'tapentadol', 'tramadol', 'codeina', 'fentanilo'], MAX = {morfina: 120, oxicodona: 80, tapentadol: 500, tramadol: 400, codeina: 240, fentanilo: 50};
  const Sm = ini(lab('analgesia').sim, {morfina: 0, oxicodona: 20, tapentadol: 0, tramadol: 200, codeina: 0, fentanilo: 0, multi: 0});
  box.innerHTML = `<h3>${ico('help')} ${esc(t('Opioides del día'))}</h3>${F.map(f => `<div class="fa-ctl">${sl('analgesia', f, Sm[f], 0, MAX[f], f === 'fentanilo' ? 12.5 : 5, cap(L(A.farm[f])), f === 'fentanilo' ? 'µg/h' : 'mg')}</div>`).join('')}
    ${fila(Sm, t('Analgesia multimodal (paracetamol, AINE, bloqueo regional)'), 'multi', sn())}<div id="mm-out" aria-live="polite"></div>
    <p class="help">${esc(t('Factores de la guía de los CDC de 2022. Las conversiones son aproximadas: al rotar opioides se reduce la dosis por la tolerancia cruzada incompleta.'))}</p>`;
  const pinta = () => { const v = mme(F.map(f => [f, Sm[f]])), W = 460, H = 60, X = esc1(0, 200, 20, W - 20);
    const dib = `<rect x="${X(0)}" y="20" width="${X(Math.min(v, 200)) - X(0)}" height="18" fill="${v >= 50 ? CL.rojo : CL.azul}"/><line x1="${X(50)}" x2="${X(50)}" y1="12" y2="46" stroke="${CL.tinta}" stroke-dasharray="3 2"/><text x="${X(50)}" y="58" font-size="11" text-anchor="middle" fill="${CL.gris}">50 MME</text><text x="${X(200)}" y="58" font-size="11" text-anchor="end" fill="${CL.gris}">200</text>`;
    $('mm-out').innerHTML = `<div class="fa-fig">${svgT(W, H, t('Equivalentes de morfina oral al día'), dib)}</div>${big(v >= 50 ? CL.rojo : CL.azul, t('{0} MME al día', dec(v, 0)))}${v >= 50 ? `<p class="help">${esc(L(A.alto))}</p>` : ''}${Sm.multi ? `<div class="fa-fb ok">${esc(t('Con analgesia multimodal suelen hacer falta menos opioides: menos íleo, náuseas y sedación.'))}</div>` : ''}`; };
  enlaza('analgesia', box, () => { F.forEach(f => salida('analgesia', f, Sm[f], f === 'fentanilo' ? 'µg/h' : 'mg')); pinta(); }); pinta();
}};

/* 8 · auditoría: CCI y cumplimiento */
SIM.auditoria = {pinta(box) {
  const A = LABS.auditoria, Sm = ini(lab('auditoria').sim, {lista: ['II'], h: 16, tot: 22});
  const v = cci(Sm.lista);
  box.innerHTML = `<h3>${ico('chart')} ${esc(t('Complicaciones de un paciente'))}</h3><div class="actions">${GRADOS.map(g => `<button class="btn btn-ghost btn-sm" type="button" data-add="${g}">+ ${esc(L(A.grado[g]))}</button>`).join('')}<button class="btn btn-ghost btn-sm" type="button" data-add="">${esc(t('Vaciar'))}</button></div>
    <p>${Sm.lista.length ? Sm.lista.map(g => `<span class="fa-chip">${esc(L(A.grado[g]))}</span>`).join(' ') : esc(t('Sin complicaciones'))}</p>
    ${big(v >= 50 ? CL.rojo : v >= 20 ? '#865300' : CL.verde, t('CCI {0}', dec(v, 1)), 'au-cci')}
    <h3>${ico('route')} ${esc(t('Cumplimiento del protocolo'))}</h3><div class="fa-ctl">${sl('auditoria', 'tot', Sm.tot, 10, 25, 1, t('Elementos aplicables'))}</div><div class="fa-ctl">${sl('auditoria', 'h', Sm.h, 0, 25, 1, t('Elementos cumplidos'))}</div><div id="au-out" aria-live="polite"></div>`;
  box.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { const g = b.dataset.add; Sm.lista = g ? [...Sm.lista, g].slice(-8) : []; experimento('auditoria'); pintaSim('auditoria'); });
  const pinta = () => { const h = Math.min(Sm.h, Sm.tot), c = cumplimiento(h, Sm.tot);
    $('au-out').innerHTML = `${barra(c, c >= 0.7 ? CL.verde : CL.rojo, t('Cumplimiento'))}${lectura([[t('Cumplimiento'), por(c, 0)], [t('Cumplidos'), h + ' / ' + Sm.tot]])}`; };
  enlaza('auditoria', box, () => { salida('auditoria', 'tot', Sm.tot); salida('auditoria', 'h', Sm.h); pinta(); }); pinta();
}};
