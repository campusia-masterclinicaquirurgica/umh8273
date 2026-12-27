/* ══ umh8273 · «Ruta ERAS», «Mis casos clínicos» y «Test de respuesta múltiple». La guía evalúa online: casos clínicos 70 %, test 20 % (sin penalización) y foro 10 %.
   Un caso por tipo (colorrectal, páncreas, cardiaca y paciente frágil). Se guarda en este navegador; las comprobaciones son de forma y la nota la pone el profesorado. ══ */
const TIPOS_CASO = {
  ccr: {n: _('Cirugía colorrectal', 'Colorectal surgery', 'Cirurgia colorretal'),
    fict: _('Hombre de 72 años, fumador, con adenocarcinoma de sigma programado para sigmoidectomía laparoscópica en 4 semanas. Hb 11,2 g/dL, ferritina 18 ng/mL. Ha perdido un 7 % de peso en 2 meses. Camina 330 m en 6 minutos (170 cm, 74 kg). Caso ficticio.', 'A 72-year-old male smoker with sigmoid adenocarcinoma scheduled for laparoscopic sigmoidectomy in 4 weeks. Hb 11.2 g/dL, ferritin 18 ng/mL. He has lost 7% of his weight in 2 months. He walks 330 m in 6 minutes (170 cm, 74 kg). Fictional case.', 'Homem de 72 anos, fumador, com adenocarcinoma do sigmoide programado para sigmoidectomia laparoscópica dentro de 4 semanas. Hb 11,2 g/dL, ferritina 18 ng/mL. Perdeu 7 % do peso em 2 meses. Caminha 330 m em 6 minutos (170 cm, 74 kg). Caso fictício.')},
  pan: {n: _('Cirugía pancreática', 'Pancreatic surgery', 'Cirurgia pancreática'),
    fict: _('Mujer de 64 años con adenocarcinoma de cabeza de páncreas e ictericia drenada, candidata a duodenopancreatectomía cefálica. Diabetes tipo 2. Come la mitad de lo habitual y ha perdido un 10 % de peso en 3 meses. No fumadora; vomitó tras una colecistectomía previa. Caso ficticio.', 'A 64-year-old woman with pancreatic head adenocarcinoma and drained jaundice, a candidate for pancreatoduodenectomy. Type 2 diabetes. She eats half her usual intake and has lost 10% of her weight in 3 months. Non-smoker; she vomited after a previous cholecystectomy. Fictional case.', 'Mulher de 64 anos com adenocarcinoma da cabeça do pâncreas e icterícia drenada, candidata a duodenopancreatectomia cefálica. Diabetes tipo 2. Come metade do habitual e perdeu 10 % do peso em 3 meses. Não fumadora; vomitou após uma colecistectomia prévia. Caso fictício.')},
  car: {n: _('Cirugía cardiaca', 'Cardiac surgery', 'Cirurgia cardíaca'),
    fict: _('Hombre de 69 años con estenosis aórtica grave y enfermedad coronaria de tres vasos, programado para recambio valvular y revascularización en 6 semanas. Hb 12,4 g/dL, ferritina 60 ng/mL, saturación de transferrina 14 %. Sedentario, ansioso por la cirugía. Caso ficticio.', 'A 69-year-old man with severe aortic stenosis and three-vessel coronary disease, scheduled for valve replacement and bypass in 6 weeks. Hb 12.4 g/dL, ferritin 60 ng/mL, transferrin saturation 14%. Sedentary and anxious about the surgery. Fictional case.', 'Homem de 69 anos com estenose aórtica grave e doença coronária de três vasos, programado para substituição valvular e revascularização dentro de 6 semanas. Hb 12,4 g/dL, ferritina 60 ng/mL, saturação da transferrina 14 %. Sedentário e ansioso com a cirurgia. Caso fictício.')},
  fra: {n: _('Paciente frágil', 'Frail patient', 'Doente frágil'),
    fict: _('Mujer de 83 años, viuda, que vive sola, con hernia incisional gigante sintomática. Usa bastón, se cansa con un piso de escaleras y camina 210 m en 6 minutos (155 cm, 62 kg). Toma 5 fármacos al día. Caso ficticio.', 'An 83-year-old widow who lives alone, with a giant symptomatic incisional hernia. She uses a stick, tires after one flight of stairs and walks 210 m in 6 minutes (155 cm, 62 kg). She takes 5 medicines a day. Fictional case.', 'Mulher de 83 anos, viúva, que vive sozinha, com hérnia incisional gigante sintomática. Usa bengala, cansa-se com um lanço de escadas e caminha 210 m em 6 minutos (155 cm, 62 kg). Toma 5 fármacos por dia. Caso fictício.')}
};
const SECC_CASO = [
  ['pres', 'Presentación del caso', 'Edad, enfermedad, cirugía prevista, plazo y hallazgos que importan para prepararlo.', 40],
  ['diag', 'Valoración preoperatoria', 'Reserva funcional, anemia, estado nutricional y otros riesgos: qué pides y cómo lo interpretas.', 40],
  ['estadio', 'Prehabilitación y optimización', 'Ejercicio, nutrición, apoyo psicológico, hierro, tabaco: qué haces y en cuántas semanas.', 40],
  ['comite', 'Preoperatorio inmediato e intraoperatorio', 'Ayuno y carga de hidratos, profilaxis, anestesia, náuseas y vómitos, fluidos y temperatura.', 60],
  ['seg', 'Postoperatorio y alta', 'Analgesia multimodal, movilización y dieta precoces, retirada de sondas, criterios de alta y cómo medirías las complicaciones.', 40],
  ['refs', 'Bibliografía', 'Una referencia por línea: guías y ensayos que apoyan tu plan.', 0]
];
function chkCaso(X) {
  const refs = String(X.refs || '').split('\n').filter(l => l.trim().length > 15).length;
  return [...SECC_CASO.filter(s => s[3]).map(([k, n, , m]) => [wcnt(X[k]) >= m, t('{0}: al menos {1} palabras', t(n), m)]), [refs >= 2, t('Al menos dos referencias')]];
}
function pintaCasos() {
  const S0 = S.casos || (S.casos = {tipo: 'ccr', d: {ccr: {}, pan: {}, car: {}, fra: {}}}), box = $('casoBox'), X = S0.d[S0.tipo], TC = TIPOS_CASO[S0.tipo];
    box.innerHTML = `<p>${esc(t('Los casos clínicos son el 70 % de la nota. Prepara aquí un caso de cada tipo, de la valoración preoperatoria al alta.'))}</p>
    <div class="fa-ctl"><span>${esc(t('Tipo de caso'))}</span>${segB('tipo', Object.keys(TIPOS_CASO).map(k => [k, L(TIPOS_CASO[k].n)]), S0.tipo, t('Tipo de caso'))}</div>
    <details class="fa-det"><summary>${esc(t('¿Aún no tienes caso? Practica con uno ficticio'))}</summary><p class="fa-pre-w">${esc(L(TC.fict))}</p><button class="btn btn-ghost btn-sm" type="button" id="csFict">${esc(t('Usar este caso para practicar'))}</button></details>
    ${SECC_CASO.map(([k, n, ayuda]) => `<div class="field"><label for="cs-${k}">${esc(t(n))}</label><p class="help">${esc(t(ayuda))}</p><textarea class="fa-ta" id="cs-${k}" data-f="${k}" rows="${k === 'comite' ? 6 : 3}">${esc(X[k] || '')}</textarea></div>`).join('')}
    <div id="csChk" role="status"></div><div class="actions"><button class="btn btn-primary" type="button" id="csWord">${ico('download')}${esc(t('Descargar los cuatro casos en Word'))}</button></div>
    <p class="help">${esc(t('Las comprobaciones son de forma. Los casos ficticios sirven para practicar: la nota la pone el profesorado con los casos que proponga.'))}</p>`;
  const chk = () => { const C = chkCaso(X); $('csChk').innerHTML = `<p class="help">${esc(t('{0} de {1} comprobaciones', C.filter(c => c[0]).length, C.length))}</p><ul class="fa-tareas">${C.map(([ok, txt]) => `<li class="${ok ? 'v-bien' : ''}">${ok ? '✓' : '○'} ${esc(txt)}</li>`).join('')}</ul>`; }; chk();
  box.querySelectorAll('button[data-k="tipo"]').forEach(b => b.onclick = () => { S0.tipo = b.dataset.v; guarda(); pintaCasos(); box.querySelector(`button[data-k="tipo"][data-v="${S0.tipo}"]`).focus(); });
  box.querySelectorAll('[data-f]').forEach(i => i.oninput = () => { X[i.dataset.f] = i.value; guarda(); chk(); });
  $('csFict').onclick = () => { if (String(X.pres || '').trim()) return toast(t('La presentación ya tiene texto: bórrala si quieres usar el caso ficticio.'), 6000); X.pres = L(TC.fict); $('cs-pres').value = X.pres; guarda(); chk(); toast(t('Caso ficticio puesto como presentación')); };
  $('csWord').onclick = async () => {
    const pend = '*' + t('Pendiente') + '*', md0 = Object.keys(TIPOS_CASO).map(k => { const Y = S0.d[k]; return `## ${t('Caso')} ${L(TIPOS_CASO[k].n).toLowerCase()}\n\n` + SECC_CASO.map(([s, n]) => `### ${t(n)}\n\n${String(Y[s] || '').trim() || pend}`).join('\n\n'); }).join('\n\n');
    dl('umh8273_casos_clinicos.docx', await wordDeMarkdown(md0, {titulo: t('Casos clínicos'), kicker: 'UMH 8273', pie: 'umh8273 · UMH 8273'}), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    registro({v: 'casos', n: Object.values(S0.d).filter(Y => chkCaso(Y).every(c => c[0])).length});
  };
}

/* ── TEST DE RESPUESTA MÚLTIPLE: 20 preguntas de los ocho laboratorios; acierto +1, fallo y en blanco 0 (la guía: «No hay penalización»); nota sobre 10 ── */
const N_SIM = 20;
function preguntasSimulacro(seed) {
  const r = prng(seed), pool = [];
  MISIONES.forEach(m => ['pre', ...PLANTILLAS[m.id]].forEach(pl => pool.push([m.id, pl])));
  const out = []; let k = 0;
  while (out.length < N_SIM && k < 400) { const [lab, pl] = pool[Math.floor(r() * pool.length)], q = nuevoReto(lab, pl, Math.floor(r() * 1e9)); k++;
    if ((q.tipo === 'om' || q.tipo === 'vf') && !out.some(x => x.pl === q.pl && JSON.stringify(x.a) === JSON.stringify(q.a))) out.push(q); }
  return out;
}
const puntoSim = (q, resp) => resp === undefined || resp === null ? 0 : (q.tipo === 'vf' ? resp === q.ok : resp === q.ok) ? 1 : 0;
function notaSimulacro(qs, R) { const ac = qs.filter((q, i) => puntoSim(q, R[i]) === 1).length, resp = qs.filter((q, i) => R[i] !== undefined && R[i] !== null).length; return {ac, fa: resp - ac, bl: qs.length - resp, nota: ac / qs.length * 10}; }
function pintaSimulacro() {
  const X = S.simul || (S.simul = {seed: 0, R: {}, fin: false}), box = $('simBox');
  if (!X.seed) { box.innerHTML = `<p>${esc(t('20 preguntas de los ocho laboratorios. Cada acierto suma 1; los fallos no restan, como dice la guía. Nota sobre 10.'))}</p><p class="help">${esc(t('En la asignatura, el test es el 20 % de la nota; el resto, casos clínicos (70 %) y foro (10 %).'))}</p><div class="actions"><button class="btn btn-primary" type="button" id="simEmp">${esc(t('Empezar un test'))}</button></div>`;
    $('simEmp').onclick = () => { X.seed = Math.floor(Math.random() * 1e9) + 1; X.R = {}; X.fin = false; guarda(); pintaSimulacro(); }; return; }
  const qs = preguntasSimulacro(X.seed), V = LABS.meta.vf;
  const ops = (q, i) => q.tipo === 'vf' ? [[true, V.v], [false, V.f]] : q.opc.map((o, j) => [j, o]);
  box.innerHTML = `${X.fin ? (() => { const n = notaSimulacro(qs, X.R); return `<div class="fa-big" style="--c:${n.nota >= 5 ? '#2B7157' : '#BD2A34'}" aria-live="polite">${esc(t('Nota: {0} sobre 10', dec(n.nota, 2)))}</div><p class="help">${esc(t('{0} aciertos, {1} fallos y {2} en blanco.', n.ac, n.fa, n.bl))}</p>`; })() : `<p class="help">${esc(t('Contestadas: {0} de {1}', Object.keys(X.R).length, qs.length))}</p>`}
    <ol class="fa-sim">${qs.map((q, i) => `<li><p>${esc(enunciado(q))}</p><div class="fa-opc" role="group" aria-label="${esc(t('Pregunta {0}', i + 1))}">${ops(q, i).map(([v, o], j) => { const sel = X.R[i] === v, bien = X.fin && v === q.ok; return `<button type="button" data-q="${i}" data-v="${v}" aria-pressed="${sel}" ${X.fin ? 'disabled' : ''} class="${bien ? 'fa-bien' : X.fin && sel ? 'fa-mal' : ''}"><span class="fa-let">${'ABCDE'[j]}</span><span>${esc(cap(rt(o)))}</span></button>`; }).join('')}</div>${X.fin ? `<p class="help">${esc(solucion(q))}</p>` : ''}</li>`).join('')}</ol>
    <div class="actions">${X.fin ? `<button class="btn btn-primary" type="button" id="simOtro">${esc(t('Hacer otro test'))}</button>` : `<button class="btn btn-primary" type="button" id="simFin">${esc(t('Terminar y corregir'))}</button>`}</div>`;
  box.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const i = +b.dataset.q, v = b.dataset.v === 'true' ? true : b.dataset.v === 'false' ? false : +b.dataset.v; X.R[i] = X.R[i] === v ? null : v; if (X.R[i] === null) delete X.R[i]; guarda(); pintaSimulacro(); box.querySelector(`[data-q="${i}"][data-v="${b.dataset.v}"]`).focus(); });
  if ($('simFin')) $('simFin').onclick = () => { X.fin = true; guarda(); registro({v: 'simulacro', n: Math.round(notaSimulacro(qs, X.R).nota * 100) / 100}); pintaSimulacro(); window.scrollTo(0, 0); };
  if ($('simOtro')) $('simOtro').onclick = () => { X.seed = Math.floor(Math.random() * 1e9) + 1; X.R = {}; X.fin = false; guarda(); pintaSimulacro(); };
}

/* ── RUTA ERAS: el estudiante elige qué elementos aplicaría a un paciente de cirugía colorrectal electiva y el código lo compara con la guía ERAS de 2018 ── */
const FASE_RUTA = {pre: _('Preoperatorio', 'Preoperative', 'Pré-operatório'), intra: _('Intraoperatorio', 'Intraoperative', 'Intraoperatório'), post: _('Postoperatorio', 'Postoperative', 'Pós-operatório')};
const RUTA_TXT = {
  info: [_('Información y asesoramiento preoperatorio', 'Preoperative information and counselling', 'Informação e aconselhamento pré-operatório'), _('Reduce la ansiedad y ayuda a cumplir la ruta.', 'It reduces anxiety and helps adherence.', 'Reduz a ansiedade e ajuda a cumprir a via.')],
  prehab: [_('Prehabilitación si hay baja reserva funcional', 'Prehabilitation if functional reserve is low', 'Pré-habilitação se a reserva funcional for baixa'), _('La guía la recoge con evidencia todavía limitada; tiene más sentido en alto riesgo.', 'The guideline includes it with still limited evidence; it makes most sense in high risk.', 'A guia inclui-a com evidência ainda limitada; faz mais sentido em alto risco.')],
  nutri: [_('Cribado y soporte nutricional', 'Nutritional screening and support', 'Rastreio e suporte nutricional'), _('La desnutrición aumenta las complicaciones.', 'Malnutrition increases complications.', 'A desnutrição aumenta as complicações.')],
  anemia: [_('Corregir la anemia antes de operar', 'Correct anaemia before surgery', 'Corrigir a anemia antes de operar'), _('Menos transfusiones y complicaciones.', 'Fewer transfusions and complications.', 'Menos transfusões e complicações.')],
  tabaco: [_('Dejar tabaco y alcohol 4 semanas antes', 'Stop smoking and alcohol 4 weeks before', 'Deixar tabaco e álcool 4 semanas antes'), _('Baja las complicaciones respiratorias y de herida.', 'It lowers respiratory and wound complications.', 'Baixa as complicações respiratórias e da ferida.')],
  prepMec: [_('Preparación mecánica del colon sola, de rutina', 'Routine mechanical bowel preparation alone', 'Preparação mecânica do cólon isolada, por rotina'), _('Sola no se recomienda de rutina; la guía admite combinarla con antibióticos orales.', 'Alone it is not recommended routinely; the guideline allows combining it with oral antibiotics.', 'Isolada não se recomenda por rotina; a guia admite combiná-la com antibióticos orais.')],
  ayuno: [_('Ayuno de 6 h para sólidos y 2 h para líquidos claros', 'Fasting 6 h for solids and 2 h for clear liquids', 'Jejum de 6 h para sólidos e 2 h para líquidos claros'), _('En lugar del ayuno desde medianoche.', 'Instead of fasting from midnight.', 'Em vez do jejum desde a meia-noite.')],
  hidratos: [_('Carga de hidratos de carbono', 'Carbohydrate loading', 'Carga de hidratos de carbono'), _('Reduce la resistencia a la insulina postoperatoria.', 'It reduces postoperative insulin resistance.', 'Reduz a resistência à insulina pós-operatória.')],
  sedante: [_('Sedante de acción larga como premedicación', 'Long-acting sedative premedication', 'Sedativo de ação longa como pré-medicação'), _('Retrasa la recuperación: no se recomienda de rutina.', 'It delays recovery: not recommended routinely.', 'Atrasa a recuperação: não se recomenda por rotina.')],
  tromb: [_('Profilaxis tromboembólica', 'Thromboembolism prophylaxis', 'Profilaxia tromboembólica'), _('Mecánica y farmacológica según el riesgo.', 'Mechanical and pharmacological according to risk.', 'Mecânica e farmacológica conforme o risco.')],
  antib: [_('Profilaxis antibiótica antes de la incisión', 'Antibiotic prophylaxis before incision', 'Profilaxia antibiótica antes da incisão'), _('En los 60 minutos previos.', 'In the previous 60 minutes.', 'Nos 60 minutos prévios.')],
  anestCorta: [_('Anestesia estandarizada con fármacos de acción corta', 'Standardised anaesthesia with short-acting drugs', 'Anestesia padronizada com fármacos de ação curta'), _('Despertar y movilización más rápidos.', 'Faster waking and mobilisation.', 'Despertar e mobilização mais rápidos.')],
  nvpo: [_('Profilaxis de náuseas y vómitos según el riesgo', 'Nausea and vomiting prophylaxis by risk', 'Profilaxia de náuseas e vómitos conforme o risco'), _('Multimodal si hay factores de Apfel.', 'Multimodal if Apfel factors are present.', 'Multimodal se houver fatores de Apfel.')],
  lapa: [_('Abordaje laparoscópico cuando sea posible', 'Laparoscopic approach when possible', 'Abordagem laparoscópica quando possível'), _('Menos dolor y estancia más corta.', 'Less pain and shorter stay.', 'Menos dor e internamento mais curto.')],
  sng: [_('Sonda nasogástrica de rutina', 'Routine nasogastric tube', 'Sonda nasogástrica por rotina'), _('No se recomienda: si se pone, se retira al acabar.', 'Not recommended: if placed, it is removed at the end.', 'Não se recomenda: se for colocada, retira-se no fim.')],
  drenaje: [_('Drenajes abdominales de rutina', 'Routine abdominal drains', 'Drenos abdominais por rotina'), _('No mejoran los resultados en cirugía de colon.', 'They do not improve outcomes in colon surgery.', 'Não melhoram os resultados na cirurgia do cólon.')],
  normoterm: [_('Mantener la normotermia', 'Maintain normothermia', 'Manter a normotermia'), _('La hipotermia aumenta la infección y el sangrado.', 'Hypothermia increases infection and bleeding.', 'A hipotermia aumenta a infeção e a hemorragia.')],
  fluidos: [_('Fluidos con balance cercano a cero', 'Fluids aiming at near-zero balance', 'Fluidos com balanço perto de zero'), _('Ni sobrecarga ni restricción extrema.', 'Neither overload nor extreme restriction.', 'Nem sobrecarga nem restrição extrema.')],
  multimodal: [_('Analgesia multimodal ahorradora de opioides', 'Opioid-sparing multimodal analgesia', 'Analgesia multimodal poupadora de opioides'), _('Menos íleo y náuseas.', 'Less ileus and nausea.', 'Menos íleo e náuseas.')],
  sonda: [_('Retirar pronto la sonda urinaria', 'Remove the urinary catheter early', 'Retirar cedo a sonda urinária'), _('Menos infección urinaria; antes de las 24-48 h en la mayoría.', 'Less urinary infection; within 24-48 h in most.', 'Menos infeção urinária; antes das 24-48 h na maioria.')],
  dieta: [_('Dieta oral precoz', 'Early oral diet', 'Dieta oral precoce'), _('En las primeras horas tras la cirugía.', 'In the first hours after surgery.', 'Nas primeiras horas após a cirurgia.')],
  movil: [_('Movilización precoz', 'Early mobilisation', 'Mobilização precoce'), _('Desde el día de la cirugía.', 'From the day of surgery.', 'Desde o dia da cirurgia.')],
  glucemia: [_('Control de la glucemia', 'Glucose control', 'Controlo da glicemia'), _('Evitar la hiperglucemia.', 'Avoid hyperglycaemia.', 'Evitar a hiperglicemia.')],
  pca: [_('Bomba de morfina intravenosa varios días como analgesia principal', 'Intravenous morphine pump for several days as main analgesia', 'Bomba de morfina intravenosa vários dias como analgesia principal'), _('Va en contra del ahorro de opioides.', 'It goes against opioid sparing.', 'Vai contra a poupança de opioides.')]
};
function pintaERAS() {
  const X = S.eras || (S.eras = {sel: {}, ver: false}), box = $('erasBox'), E = evaluaRuta(X.sel);
  box.innerHTML = `<p>${esc(t('Paciente ficticio: 68 años, cáncer de colon, sigmoidectomía laparoscópica programada. Marca qué incluirías en su ruta y compruébalo con la guía ERAS de cirugía colorrectal (2018).'))}</p>
    ${['pre', 'intra', 'post'].map(f => `<h3>${esc(L(FASE_RUTA[f]))}</h3><div class="fa-rut">${RUTA.filter(x => x.fase === f).map(x => { const on = !!X.sel[x.k], bien = X.ver && on === x.rec; return `<div class="fa-rit ${X.ver ? (bien ? 'v-bien' : 'v-mal') : ''}"><button type="button" class="fa-tog" data-er="${x.k}" aria-pressed="${on}">${on ? '✓' : '+'}</button><div><b>${esc(L(RUTA_TXT[x.k][0]))}</b>${X.ver ? `<small>${esc((x.rec ? t('Recomendado de rutina') : t('No recomendado de rutina')) + '. ' + L(RUTA_TXT[x.k][1]))}</small>` : ''}</div></div>`; }).join('')}</div>`).join('')}
    <div class="actions"><button class="btn btn-primary" type="button" id="erVer">${esc(X.ver ? t('Ocultar la comparación') : t('Comparar con la guía ERAS'))}</button><button class="btn btn-ghost" type="button" id="erBorra">${esc(t('Empezar de nuevo'))}</button></div>
    <div id="erRes" aria-live="polite">${X.ver ? `<div class="fa-big" style="--c:${E.aciertos === E.total ? '#2B7157' : '#865300'}">${esc(t('{0} de {1} decisiones coinciden con la guía', E.aciertos, E.total))}</div>${E.faltan.length ? `<p><b>${esc(t('Te faltan:'))}</b> ${esc(E.faltan.map(k => L(RUTA_TXT[k][0])).join('; '))}</p>` : ''}${E.sobran.length ? `<p><b>${esc(t('Sobran:'))}</b> ${esc(E.sobran.map(k => L(RUTA_TXT[k][0])).join('; '))}</p>` : ''}` : ''}</div>
    <p class="help">${esc(t('Es una lista simplificada para aprender: cada centro adapta su protocolo y cada paciente puede necesitar excepciones.'))}</p>`;
  box.querySelectorAll('[data-er]').forEach(b => b.onclick = () => { const k = b.dataset.er; X.sel[k] = !X.sel[k]; guarda(); pintaERAS(); box.querySelector(`[data-er="${k}"]`).focus(); });
  $('erVer').onclick = () => { X.ver = !X.ver; guarda(); if (X.ver) registro({v: 'ruta', n: E.aciertos}); pintaERAS(); };
  $('erBorra').onclick = () => { X.sel = {}; X.ver = false; guarda(); pintaERAS(); };
}
