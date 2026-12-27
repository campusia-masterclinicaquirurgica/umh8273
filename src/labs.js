/* ══ Textos de los laboratorios: el «JSON del profesorado».
   Todo el texto docente de los 8 laboratorios vive aquí, en español, inglés y portugués. El profesorado puede descargarlo desde el panel
   («labs.json»), corregirlo y volver a cargarlo sin tocar el código: la app lo valida y lo guarda en este navegador.
   Huecos {0}, {1}…: los rellena el código con los datos de cada reto.
   Todo lo que no es literal de la guía UMH es una PROPUESTA pendiente de revisión por el profesorado (meta.aviso). Los pacientes y casos de los laboratorios son FICTICIOS. ══ */
const _ = (es, en, pt) => ({es, en, pt});
const _c = (id, txt, es, en, pt) => ({id, txt, sin: {es: es.split('|'), en: en.split('|'), pt: pt.split('|')}});
const _VF = {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Busca un ejemplo que contradiga la frase.', 'Look for an example that contradicts the statement.', 'Procure um exemplo que contradiga a frase.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')};
const _CL = (es, en, pt, pes, pen, ppt) => ({enun: _(es, en, pt), pistas: [_(pes, pen, ppt)], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')});
const LABS = {
  meta: {
    version: 1,
    aviso: _('Contenido docente propuesto por el equipo de desarrollo, pendiente de revisión por el profesorado. Los pacientes y casos de los laboratorios son ficticios.', 'Teaching content proposed by the development team, pending review by the teaching staff. The patients and cases in the labs are fictional.', 'Conteúdo didático proposto pela equipa de desenvolvimento, pendente de revisão pelos docentes. Os doentes e casos dos laboratórios são fictícios.'),
    modelo: _('Para aprender: no sustituye a las guías clínicas, a la valoración multidisciplinar ni al criterio de tu tutor.', 'For learning: it does not replace clinical guidelines, multidisciplinary assessment or your tutor’s judgement.', 'Para aprender: não substitui as guias clínicas, a avaliação multidisciplinar nem o critério do seu tutor.'),
    vf: {v: _('Verdadero', 'True', 'Verdadeiro'), f: _('Falso', 'False', 'Falso')}
  },

  /* ── 1 · Prehabilitación: marcha de 6 minutos ── */
  prehab: {
    ciclo: {
      experimenta: _('Cambia el sexo, la edad, la talla, el peso y la distancia recorrida, y mira dónde queda frente a lo esperable.', 'Change sex, age, height, weight and the distance walked, and see where it falls against what is expected.', 'Mude o sexo, a idade, a altura, o peso e a distância percorrida, e veja onde fica face ao esperado.'),
      explica: _('Explica cómo se interpreta una marcha de 6 minutos antes de operar y qué incluye un programa de prehabilitación.', 'Explain how a six-minute walk is interpreted before surgery and what a prehabilitation programme includes.', 'Explique como se interpreta uma marcha de 6 minutos antes de operar e o que inclui um programa de pré-habilitação.'),
      conceptos: [
        _c('pred', _('frente al valor predicho', 'against the predicted value', 'face ao valor previsto'), 'predicho|esperable|referencia|enright|talla', 'predicted|expected|reference|enright|height', 'previsto|esperado|referencia|enright|altura'),
        _c('lin', _('límite inferior de la normalidad', 'lower limit of normal', 'limite inferior do normal'), 'limite inferior|por debajo|lin|153|139', 'lower limit|below|lln|153|139', 'limite inferior|abaixo|lin|153|139'),
        _c('tri', _('trimodal: ejercicio, nutrición y apoyo psicológico', 'trimodal: exercise, nutrition and psychological support', 'trimodal: exercício, nutrição e apoio psicológico'), 'ejercicio|nutricion|psicolog|trimodal', 'exercise|nutrition|psycholog|trimodal', 'exercicio|nutricao|psicolog|trimodal'),
        _c('ventana', _('semanas antes y en alto riesgo', 'weeks before, in high risk', 'semanas antes e em alto risco'), 'semanas|alto riesgo|complicaciones|ventana', 'weeks|high risk|complications|window', 'semanas|alto risco|complicacoes|janela')
      ]
    },
    sexo: {h: _('hombre', 'man', 'homem'), m: _('mujer', 'woman', 'mulher')},
    cap: {baja: _('Por debajo del límite inferior: reserva funcional baja', 'Below the lower limit: low functional reserve', 'Abaixo do limite inferior: reserva funcional baixa'), limite: _('Entre el límite inferior y lo predicho', 'Between the lower limit and the predicted value', 'Entre o limite inferior e o previsto'), buena: _('En lo predicho o por encima', 'At or above the predicted value', 'No previsto ou acima')},
    quien: _('{0} de {1} años, {2} cm y {3} kg', '{0}, {1} years old, {2} cm and {3} kg', '{0} de {1} anos, {2} cm e {3} kg'),
    preOp: [_('Depende de su sexo, edad, talla y peso: hay que compararla con su valor predicho', 'It depends on sex, age, height and weight: compare it with the predicted value', 'Depende do sexo, idade, altura e peso: há que compará-la com o valor previsto'), _('Es normal: más de 300 m siempre lo es', 'It is normal: over 300 m always is', 'É normal: mais de 300 m é sempre normal'), _('Es baja: menos de 500 m siempre lo es', 'It is low: under 500 m always is', 'É baixa: menos de 500 m é sempre baixa'), _('La marcha de 6 minutos no sirve antes de operar', 'The six-minute walk is no use before surgery', 'A marcha de 6 minutos não serve antes de operar')],
    afirma: [
      {v: true, txt: _('La prehabilitación multimodal combina ejercicio, nutrición y apoyo psicológico.', 'Multimodal prehabilitation combines exercise, nutrition and psychological support.', 'A pré-habilitação multimodal combina exercício, nutrição e apoio psicológico.'), por: _('Por eso se llama también trimodal.', 'That is why it is also called trimodal.', 'Por isso se chama também trimodal.')},
      {v: false, txt: _('Prehabilitar es pedir al paciente que camine más la semana antes de operar.', 'Prehabilitating means asking the patient to walk more the week before surgery.', 'Pré-habilitar é pedir ao doente que caminhe mais na semana antes de operar.'), por: _('Es un programa de varias semanas, con ejercicio pautado, nutrición y apoyo psicológico.', 'It is a programme of several weeks, with prescribed exercise, nutrition and psychological support.', 'É um programa de várias semanas, com exercício prescrito, nutrição e apoio psicológico.')},
      {v: true, txt: _('En el ensayo de Barberan-Garcia (2018), la prehabilitación personalizada redujo las complicaciones en pacientes de alto riesgo.', 'In the Barberan-Garcia trial (2018), personalised prehabilitation reduced complications in high-risk patients.', 'No ensaio de Barberan-Garcia (2018), a pré-habilitação personalizada reduziu as complicações em doentes de alto risco.'), por: _('Cirugía abdominal mayor electiva.', 'Elective major abdominal surgery.', 'Cirurgia abdominal major eletiva.')},
      {v: false, txt: _('El ensayo PREHAB (2023) tuvo como resultado principal la mortalidad.', 'The main outcome of the PREHAB trial (2023) was mortality.', 'O resultado principal do ensaio PREHAB (2023) foi a mortalidade.'), por: _('Midió complicaciones graves y capacidad funcional.', 'It measured severe complications and functional capacity.', 'Mediu complicações graves e capacidade funcional.')}
    ],
    retos: {
      pre: {enun: _('Un hombre de 75 años camina 380 m en la prueba de 6 minutos. ¿Es una distancia baja?', 'A 75-year-old man walks 380 m in the six-minute test. Is that distance low?', 'Um homem de 75 anos caminha 380 m na prova de 6 minutos. É uma distância baixa?'),
        pistas: [_('No hay un número que valga para todos.', 'No single number works for everyone.', 'Não há um número que sirva para todos.')], sol: _('Depende: se compara con el valor predicho por las ecuaciones de Enright y Sherrill para su sexo, edad, talla y peso.', 'It depends: it is compared with the value predicted by the Enright and Sherrill equations for sex, age, height and weight.', 'Depende: compara-se com o valor previsto pelas equações de Enright e Sherrill para o sexo, idade, altura e peso.')},
      pred: {enun: _('Con las ecuaciones de Enright y Sherrill, ¿qué distancia (m) se predice para: {0}?', 'With the Enright and Sherrill equations, what distance (m) is predicted for: {0}?', 'Com as equações de Enright e Sherrill, que distância (m) se prevê para: {0}?'),
        pistas: [_('Hombres: 7,57 × talla − 5,02 × edad − 1,76 × peso − 309. Mujeres: 2,11 × talla − 2,29 × peso − 5,78 × edad + 667.', 'Men: 7.57 × height − 5.02 × age − 1.76 × weight − 309. Women: 2.11 × height − 2.29 × weight − 5.78 × age + 667.', 'Homens: 7,57 × altura − 5,02 × idade − 1,76 × peso − 309. Mulheres: 2,11 × altura − 2,29 × peso − 5,78 × idade + 667.')], sol: _('Unos {1} m.', 'About {1} m.', 'Cerca de {1} m.')},
      cap: {enun: _('{0} recorre {1} m. ¿Cómo está su reserva funcional?', '{0} walks {1} m. How is their functional reserve?', '{0} percorre {1} m. Como está a sua reserva funcional?'),
        pistas: [_('Compárala con lo predicho y con el límite inferior (153 m menos en hombres, 139 en mujeres).', 'Compare it with the predicted value and the lower limit (153 m less in men, 139 in women).', 'Compare-a com o previsto e com o limite inferior (153 m a menos nos homens, 139 nas mulheres).')], sol: _('Predicho {2} m, límite inferior {3} m: {4}.', 'Predicted {2} m, lower limit {3} m: {4}.', 'Previsto {2} m, limite inferior {3} m: {4}.')},
      afirma: _VF
    }
  },

  /* ── 2 · Anemia preoperatoria y hierro ── */
  anemia: {
    ciclo: {
      experimenta: _('Mueve la hemoglobina, la ferritina, el índice de saturación de transferrina, la PCR y las semanas hasta la cirugía.', 'Move haemoglobin, ferritin, transferrin saturation, CRP and the weeks until surgery.', 'Mova a hemoglobina, a ferritina, a saturação da transferrina, a PCR e as semanas até à cirurgia.'),
      explica: _('Explica cuándo hay anemia antes de una cirugía mayor, cómo se reconoce la ferropenia y qué hierro eliges según el tiempo que queda.', 'Explain when there is anaemia before major surgery, how iron deficiency is recognised and which iron you choose depending on the time left.', 'Explique quando há anemia antes de uma cirurgia major, como se reconhece a ferropenia e que ferro escolhe conforme o tempo que falta.'),
      conceptos: [
        _c('trece', _('Hb < 13 g/dL en ambos sexos', 'Hb < 13 g/dL in both sexes', 'Hb < 13 g/dL em ambos os sexos'), '13|hemoglobina|hb', '13|haemoglobin|hemoglobin|hb', '13|hemoglobina|hb'),
        _c('ferr', _('ferritina y saturación', 'ferritin and saturation', 'ferritina e saturação'), 'ferritina|30|100|saturacion|ist', 'ferritin|30|100|saturation|tsat', 'ferritina|30|100|saturacao|ist'),
        _c('iv', _('hierro intravenoso si hay poco tiempo', 'intravenous iron if time is short', 'ferro intravenoso se houver pouco tempo'), 'intravenoso|iv|semanas|oral', 'intravenous|iv|weeks|oral', 'intravenoso|iv|semanas|oral'),
        _c('transf', _('evitar transfusiones', 'avoiding transfusions', 'evitar transfusões'), 'transfusion|evitar|ahorro de sangre|patient blood', 'transfusion|avoid|blood management|patient blood', 'transfusao|evitar|gestao do sangue|patient blood')
      ]
    },
    ferro: {absoluta: _('Ferropenia absoluta', 'Absolute iron deficiency', 'Ferropenia absoluta'), funcional: _('Ferropenia probable con inflamación (funcional)', 'Probable iron deficiency with inflammation (functional)', 'Ferropenia provável com inflamação (funcional)'), no: _('Sin ferropenia', 'No iron deficiency', 'Sem ferropenia')},
    via: {oral: _('Hierro oral', 'Oral iron', 'Ferro oral'), iv: _('Hierro intravenoso', 'Intravenous iron', 'Ferro intravenoso'), transf: _('Transfusión antes de operar', 'Transfusion before surgery', 'Transfusão antes de operar')},
    preOp: [_('Hierro intravenoso ya', 'Intravenous iron now', 'Ferro intravenoso já'), _('Transfundir antes de operar', 'Transfuse before surgery', 'Transfundir antes de operar'), _('Hierro oral y operar sin más', 'Oral iron and operate as planned', 'Ferro oral e operar sem mais'), _('Nada: 11,5 es normal en una mujer', 'Nothing: 11.5 is normal in a woman', 'Nada: 11,5 é normal numa mulher')],
    afirma: [
      {v: true, txt: _('Antes de una cirugía mayor se considera anemia una Hb menor de 13 g/dL también en mujeres.', 'Before major surgery, Hb below 13 g/dL counts as anaemia in women too.', 'Antes de uma cirurgia major considera-se anemia uma Hb inferior a 13 g/dL também nas mulheres.'), por: _('Consenso internacional de 2017.', '2017 international consensus.', 'Consenso internacional de 2017.')},
      {v: false, txt: _('Una ferritina de 80 ng/mL descarta la ferropenia.', 'A ferritin of 80 ng/mL rules out iron deficiency.', 'Uma ferritina de 80 ng/mL exclui a ferropenia.'), por: _('Con saturación < 20 % o PCR > 5, entre 30 y 100 es probable una ferropenia.', 'With saturation < 20% or CRP > 5, 30 to 100 suggests probable iron deficiency.', 'Com saturação < 20 % ou PCR > 5, entre 30 e 100 é provável uma ferropenia.')},
      {v: true, txt: _('Con menos de 6 semanas hasta la cirugía suele preferirse el hierro intravenoso.', 'With under 6 weeks to surgery, intravenous iron is usually preferred.', 'Com menos de 6 semanas até à cirurgia prefere-se habitualmente o ferro intravenoso.'), por: _('El oral tarda más en subir la hemoglobina.', 'Oral iron takes longer to raise haemoglobin.', 'O oral demora mais a subir a hemoglobina.')},
      {v: false, txt: _('La transfusión es el tratamiento de elección de la anemia ferropénica preoperatoria.', 'Transfusion is the treatment of choice for preoperative iron-deficiency anaemia.', 'A transfusão é o tratamento de eleição da anemia ferropénica pré-operatória.'), por: _('Se trata con hierro; la transfusión se reserva y se intenta evitar.', 'It is treated with iron; transfusion is held back and avoided where possible.', 'Trata-se com ferro; a transfusão reserva-se e tenta-se evitar.')}
    ],
    retos: {
      pre: {enun: _('Una mujer con Hb de 11,5 g/dL y ferritina de 12 ng/mL se opera de cáncer de colon en 3 semanas. ¿Qué haces?', 'A woman with Hb 11.5 g/dL and ferritin 12 ng/mL has colon cancer surgery in 3 weeks. What do you do?', 'Uma mulher com Hb de 11,5 g/dL e ferritina de 12 ng/mL é operada a um cancro do cólon dentro de 3 semanas. O que faz?'),
        pistas: [_('Hay anemia, ferropenia y poco tiempo.', 'There is anaemia, iron deficiency and little time.', 'Há anemia, ferropenia e pouco tempo.')], sol: _('Hierro intravenoso ya: anemia ferropénica y menos de 6 semanas.', 'Intravenous iron now: iron-deficiency anaemia and under 6 weeks.', 'Ferro intravenoso já: anemia ferropénica e menos de 6 semanas.')},
      ferro: {enun: _('Ferritina {0} ng/mL, saturación de transferrina {1} % y PCR {2} mg/L. ¿Qué indica?', 'Ferritin {0} ng/mL, transferrin saturation {1}% and CRP {2} mg/L. What does it show?', 'Ferritina {0} ng/mL, saturação da transferrina {1} % e PCR {2} mg/L. O que indica?'),
        pistas: [_('Menos de 30 es absoluta; de 30 a 100, mira la saturación y la PCR.', 'Below 30 is absolute; from 30 to 100, look at saturation and CRP.', 'Abaixo de 30 é absoluta; de 30 a 100, veja a saturação e a PCR.')], sol: _('{3}.', '{3}.', '{3}.')},
      ganz: {enun: _('Con la fórmula de Ganzoni (Hb objetivo 15 g/dL y 500 mg de depósitos), ¿cuántos mg de hierro necesita un paciente de {0} kg con Hb de {1} g/dL?', 'With the Ganzoni formula (target Hb 15 g/dL and 500 mg of stores), how many mg of iron does a {0} kg patient with Hb {1} g/dL need?', 'Com a fórmula de Ganzoni (Hb objetivo 15 g/dL e 500 mg de reservas), quantos mg de ferro precisa um doente de {0} kg com Hb de {1} g/dL?'),
        pistas: [_('Peso × (15 − Hb) × 2,4 + 500.', 'Weight × (15 − Hb) × 2.4 + 500.', 'Peso × (15 − Hb) × 2,4 + 500.')], sol: _('{2} mg.', '{2} mg.', '{2} mg.')},
      via: {enun: _('Anemia ferropénica con {0} semanas hasta la cirugía. ¿Qué hierro?', 'Iron-deficiency anaemia with {0} weeks to surgery. Which iron?', 'Anemia ferropénica com {0} semanas até à cirurgia. Que ferro?'),
        pistas: [_('El oral necesita unas 6 semanas o más.', 'Oral iron needs about 6 weeks or more.', 'O oral precisa de cerca de 6 semanas ou mais.')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  },

  /* ── 3 · Cribado nutricional NRS-2002 ── */
  nutricion: {
    ciclo: {
      experimenta: _('Cambia la pérdida de peso y en cuánto tiempo, el IMC, la ingesta, la gravedad de la enfermedad y la edad.', 'Change weight loss and over what time, BMI, intake, disease severity and age.', 'Mude a perda de peso e em quanto tempo, o IMC, a ingestão, a gravidade da doença e a idade.'),
      explica: _('Explica qué suma el NRS-2002, a partir de qué puntuación hay riesgo y qué haces entonces antes de operar.', 'Explain what NRS-2002 adds up, from what score there is risk and what you do then before surgery.', 'Explique o que soma o NRS-2002, a partir de que pontuação há risco e o que faz então antes de operar.'),
      conceptos: [
        _c('estado', _('estado nutricional', 'nutritional status', 'estado nutricional'), 'perdida de peso|peso|imc|ingesta', 'weight loss|weight|bmi|intake', 'perda de peso|peso|imc|ingestao'),
        _c('grav', _('gravedad de la enfermedad', 'disease severity', 'gravidade da doença'), 'gravedad|enfermedad|cirugia mayor', 'severity|disease|major surgery', 'gravidade|doenca|cirurgia major'),
        _c('edad', _('70 años o más suma 1', '70 or over adds 1', '70 anos ou mais soma 1'), '70|edad|mayor', '70|age|older', '70|idade|idoso'),
        _c('tres', _('riesgo con 3 o más y soporte', 'risk at 3 or more, and support', 'risco com 3 ou mais e suporte'), '3|tres|riesgo|soporte', '3|three|risk|support', '3|tres|risco|suporte')
      ]
    },
    grav: {0: _('ninguna: estado basal', 'none: baseline', 'nenhuma: estado basal'), 1: _('leve: fractura de cadera o enfermedad crónica', 'mild: hip fracture or chronic disease', 'ligeira: fratura da anca ou doença crónica'), 2: _('moderada: cirugía abdominal mayor, ictus, neumonía grave', 'moderate: major abdominal surgery, stroke, severe pneumonia', 'moderada: cirurgia abdominal major, AVC, pneumonia grave'), 3: _('grave: traumatismo craneal, trasplante de médula o UCI', 'severe: head injury, bone marrow transplant or ICU', 'grave: traumatismo craniano, transplante de medula ou UCI')},
    pac: _('ha perdido un {0} % de peso en {1} meses, IMC {2}, come el {3} % de lo habitual', 'has lost {0}% of weight in {1} months, BMI {2}, eats {3}% of usual', 'perdeu {0} % do peso em {1} meses, IMC {2}, come {3} % do habitual'),
    nota: _('Versión simplificada para enseñar: en el NRS-2002 original, el IMC bajo puntúa junto a un mal estado general.', 'Simplified version for teaching: in the original NRS-2002, low BMI scores together with poor general condition.', 'Versão simplificada para ensinar: no NRS-2002 original, o IMC baixo pontua junto com mau estado geral.'),
    preOp: [_('3 o más', '3 or more', '3 ou mais'), _('1 o más', '1 or more', '1 ou mais'), _('5 o más', '5 or more', '5 ou mais'), _('Solo 7, el máximo', 'Only 7, the maximum', 'Só 7, o máximo')],
    afirma: [
      {v: true, txt: _('En el NRS-2002, tener 70 años o más suma un punto.', 'In NRS-2002, being 70 or older adds one point.', 'No NRS-2002, ter 70 anos ou mais soma um ponto.'), por: _('Es el ajuste por edad.', 'It is the age adjustment.', 'É o ajuste pela idade.')},
      {v: false, txt: _('Un IMC normal descarta la desnutrición.', 'A normal BMI rules out malnutrition.', 'Um IMC normal exclui a desnutrição.'), por: _('La pérdida de peso o una ingesta baja también puntúan.', 'Weight loss or low intake also score.', 'A perda de peso ou uma ingestão baixa também pontuam.')},
      {v: true, txt: _('La cirugía abdominal mayor puntúa 2 en gravedad de la enfermedad.', 'Major abdominal surgery scores 2 for disease severity.', 'A cirurgia abdominal major pontua 2 na gravidade da doença.'), por: _('Nivel moderado.', 'Moderate level.', 'Nível moderado.')},
      {v: false, txt: _('Con riesgo nutricional hay que retrasar siempre la cirugía.', 'With nutritional risk, surgery must always be delayed.', 'Com risco nutricional há que adiar sempre a cirurgia.'), por: _('Se pauta soporte nutricional; retrasar se decide caso a caso.', 'Nutritional support is prescribed; delay is decided case by case.', 'Prescreve-se suporte nutricional; adiar decide-se caso a caso.')}
    ],
    retos: {
      pre: {enun: _('¿A partir de qué puntuación del NRS-2002 hay riesgo nutricional?', 'From what NRS-2002 score is there nutritional risk?', 'A partir de que pontuação do NRS-2002 há risco nutricional?'),
        pistas: [_('La escala va de 0 a 7.', 'The scale runs from 0 to 7.', 'A escala vai de 0 a 7.')], sol: _('Con 3 o más.', 'At 3 or more.', 'Com 3 ou mais.')},
      grado: {enun: _('Un paciente {0}. ¿Qué puntuación tiene su estado nutricional (0-3)?', 'A patient {0}. What is their nutritional status score (0-3)?', 'Um doente {0}. Que pontuação tem o seu estado nutricional (0-3)?'),
        pistas: [_('Más de un 5 % en 1 mes, IMC < 18,5 o comer ≤ 25 % es 3.', 'Over 5% in 1 month, BMI < 18.5 or eating ≤ 25% is 3.', 'Mais de 5 % em 1 mês, IMC < 18,5 ou comer ≤ 25 % é 3.')], sol: _('{1}.', '{1}.', '{1}.')},
      nrs: {enun: _('Estado nutricional {0}, gravedad {1} y {2} años. ¿Cuánto suma el NRS-2002?', 'Nutritional status {0}, severity {1} and {2} years old. What does NRS-2002 add up to?', 'Estado nutricional {0}, gravidade {1} e {2} anos. Quanto soma o NRS-2002?'),
        pistas: [_('Suma los dos y añade 1 si tiene 70 años o más.', 'Add the two and add 1 if aged 70 or more.', 'Some os dois e acrescente 1 se tiver 70 anos ou mais.')], sol: _('{3}.', '{3}.', '{3}.')},
      afirma: _VF
    }
  },

  /* ── 4 · Ayuno y carga de hidratos ── */
  ayuno: {
    ciclo: {
      experimenta: _('Elige qué comió y cuántas horas antes de la inducción terminó de comer y de beber líquidos claros.', 'Choose what was eaten and how many hours before induction eating and clear drinks stopped.', 'Escolha o que comeu e quantas horas antes da indução acabou de comer e de beber líquidos claros.'),
      explica: _('Explica los tiempos de ayuno de sólidos y líquidos claros, qué es la carga de hidratos y por qué ya no se ayuna desde medianoche.', 'Explain the fasting times for solids and clear liquids, what carbohydrate loading is and why fasting from midnight is no longer used.', 'Explique os tempos de jejum de sólidos e líquidos claros, o que é a carga de hidratos e porque já não se faz jejum desde a meia-noite.'),
      conceptos: [
        _c('seis', _('6 h de sólidos', '6 h for solids', '6 h de sólidos'), '6 horas|seis|solidos|comida', '6 hours|six|solids|meal', '6 horas|seis|solidos|refeicao'),
        _c('dos', _('2 h de líquidos claros', '2 h for clear liquids', '2 h de líquidos claros'), '2 horas|dos|liquidos claros|agua', '2 hours|two|clear liquids|water', '2 horas|duas|liquidos claros|agua'),
        _c('hc', _('carga de hidratos', 'carbohydrate loading', 'carga de hidratos'), 'hidratos|carbohidratos|carga|insulina', 'carbohydrate|loading|insulin', 'hidratos|carboidratos|carga|insulina'),
        _c('noche', _('no desde medianoche', 'not from midnight', 'não desde a meia-noite'), 'medianoche|sed|aspiracion|prolongado', 'midnight|thirst|aspiration|prolonged', 'meia-noite|sede|aspiracao|prolongado')
      ]
    },
    solido: {ligera: _('una comida ligera (tostada)', 'a light meal (toast)', 'uma refeição ligeira (torrada)'), grasa: _('una comida grasa o con carne', 'a fatty meal or one with meat', 'uma refeição gorda ou com carne')},
    tomaN: {ligera: _('una comida ligera', 'a light meal', 'uma refeição ligeira'), grasa: _('una comida grasa', 'a fatty meal', 'uma refeição gorda'), claros: _('la última bebida clara', 'the last clear drink', 'a última bebida clara')},
    res: {ok: _('Puede entrar: cumple los dos ayunos', 'Can go in: both fasts are met', 'Pode entrar: cumpre os dois jejuns'), solidos: _('Aún no: falta ayuno de sólidos', 'Not yet: the solids fast is short', 'Ainda não: falta jejum de sólidos'), liquidos: _('Aún no: falta ayuno de líquidos claros', 'Not yet: the clear-liquid fast is short', 'Ainda não: falta jejum de líquidos claros'), ambos: _('Aún no: faltan los dos ayunos', 'Not yet: both fasts are short', 'Ainda não: faltam os dois jejuns')},
    largo: _('Más de 6 horas sin beber: sed y deshidratación innecesarias; ofrece la bebida de hidratos hasta 2 horas antes.', 'Over 6 hours without drinking: needless thirst and dehydration; offer the carbohydrate drink up to 2 hours before.', 'Mais de 6 horas sem beber: sede e desidratação desnecessárias; ofereça a bebida de hidratos até 2 horas antes.'),
    preOp: [_('Sí: cumple los dos ayunos', 'Yes: both fasts are met', 'Sim: cumpre os dois jejuns'), _('No: necesita 8 horas sin agua', 'No: 8 hours without water are needed', 'Não: precisa de 8 horas sem água'), _('No: el ayuno es desde medianoche', 'No: fasting starts at midnight', 'Não: o jejum é desde a meia-noite'), _('Solo con una sonda nasogástrica', 'Only with a nasogastric tube', 'Só com uma sonda nasogástrica')],
    afirma: [
      {v: true, txt: _('La bebida de carga de hidratos puede tomarse hasta 2 horas antes de la anestesia.', 'The carbohydrate drink can be taken up to 2 hours before anaesthesia.', 'A bebida de carga de hidratos pode tomar-se até 2 horas antes da anestesia.'), por: _('Es un líquido claro.', 'It is a clear liquid.', 'É um líquido claro.')},
      {v: false, txt: _('Ayunar desde medianoche es más seguro que la pauta de 6 y 2 horas.', 'Fasting from midnight is safer than the 6- and 2-hour rule.', 'O jejum desde a meia-noite é mais seguro do que a regra de 6 e 2 horas.'), por: _('No reduce la aspiración y aumenta la sed, el hambre y la resistencia a la insulina.', 'It does not reduce aspiration and increases thirst, hunger and insulin resistance.', 'Não reduz a aspiração e aumenta a sede, a fome e a resistência à insulina.')},
      {v: false, txt: _('La leche de vaca cuenta como líquido claro.', 'Cow’s milk counts as a clear liquid.', 'O leite de vaca conta como líquido claro.'), por: _('La guía la trata como un sólido ligero: 6 horas.', 'The guideline treats it like a light solid: 6 hours.', 'A guia trata-o como um sólido ligeiro: 6 horas.')},
      {v: true, txt: _('Tras una comida grasa o con carne se piden 8 horas de ayuno.', 'After a fatty meal or one with meat, 8 hours of fasting are required.', 'Após uma refeição gorda ou com carne pedem-se 8 horas de jejum.'), por: _('Se vacía más despacio.', 'It empties more slowly.', 'Esvazia mais devagar.')}
    ],
    retos: {
      pre: {enun: _('Un paciente bebió agua 3 horas antes de la inducción y tomó una tostada 7 horas antes. ¿Puede entrar?', 'A patient drank water 3 hours before induction and had toast 7 hours before. Can they go in?', 'Um doente bebeu água 3 horas antes da indução e comeu uma torrada 7 horas antes. Pode entrar?'),
        pistas: [_('Mira por separado los sólidos y los líquidos claros.', 'Look at solids and clear liquids separately.', 'Veja em separado os sólidos e os líquidos claros.')], sol: _('Sí: más de 6 horas de sólidos ligeros y más de 2 de líquidos claros.', 'Yes: over 6 hours for light solids and over 2 for clear liquids.', 'Sim: mais de 6 horas de sólidos ligeiros e mais de 2 de líquidos claros.')},
      apto: {enun: _('Terminó {0} {1} horas antes de la inducción y la última bebida clara {2} horas antes. ¿Puede entrar?', 'Finished {0} {1} hours before induction and the last clear drink {2} hours before. Can they go in?', 'Acabou {0} {1} horas antes da indução e a última bebida clara {2} horas antes. Pode entrar?'),
        pistas: [_('Ligera 6 h, grasa 8 h, líquidos claros 2 h.', 'Light 6 h, fatty 8 h, clear liquids 2 h.', 'Ligeira 6 h, gorda 8 h, líquidos claros 2 h.')], sol: _('{3}.', '{3}.', '{3}.')},
      horas: {enun: _('¿Cuántas horas antes de la inducción, como mínimo, debe terminar {0}?', 'At least how many hours before induction must {0} be finished?', 'Quantas horas antes da indução, no mínimo, deve terminar {0}?'),
        pistas: [_('Ligera 6, grasa 8, líquidos claros 2.', 'Light 6, fatty 8, clear liquids 2.', 'Ligeira 6, gorda 8, líquidos claros 2.')], sol: _('{1} horas.', '{1} hours.', '{1} horas.')},
      afirma: _VF
    }
  },

  /* ── 5 · Náuseas y vómitos: Apfel ── */
  nvpo: {
    ciclo: {
      experimenta: _('Marca los cuatro factores de la escala de Apfel y mira el riesgo y cuántos antieméticos tocan.', 'Tick the four Apfel factors and see the risk and how many antiemetics are due.', 'Marque os quatro fatores da escala de Apfel e veja o risco e quantos antieméticos cabem.'),
      explica: _('Explica los cuatro factores de Apfel, cómo sube el riesgo y cómo se ajusta la profilaxis.', 'Explain the four Apfel factors, how risk rises and how prophylaxis is adjusted.', 'Explique os quatro fatores de Apfel, como sobe o risco e como se ajusta a profilaxia.'),
      conceptos: [
        _c('cuatro', _('los cuatro factores', 'the four factors', 'os quatro fatores'), 'mujer|no fumador|cinetosis|opioides', 'female|non-smoker|motion sickness|opioids', 'mulher|nao fumador|cinetose|opioides'),
        _c('riesgo', _('el riesgo sube con cada factor', 'risk rises with each factor', 'o risco sobe com cada fator'), 'riesgo|10|21|39|61|79', 'risk|10|21|39|61|79', 'risco|10|21|39|61|79'),
        _c('multi', _('profilaxis multimodal', 'multimodal prophylaxis', 'profilaxia multimodal'), 'dos|combinar|varios antiemeticos|multimodal|dexametasona|ondansetron', 'two|combine|several antiemetics|multimodal|dexamethasone|ondansetron', 'dois|combinar|varios antiemeticos|multimodal|dexametasona|ondansetron'),
        _c('basal', _('reducir el riesgo basal', 'reducing baseline risk', 'reduzir o risco basal'), 'reducir opioides|regional|propofol|evitar', 'reduce opioids|regional|propofol|avoid', 'reduzir opioides|regional|propofol|evitar')
      ]
    },
    fac: {mujer: _('mujer', 'female', 'mulher'), noFuma: _('no fumador', 'non-smoker', 'não fumador'), previa: _('NVPO o cinetosis previas', 'previous PONV or motion sickness', 'NVPO ou cinetose prévias'), opioides: _('opioides postoperatorios', 'postoperative opioids', 'opioides pós-operatórios')},
    nAnti: {0: _('Ninguno de rutina', 'None routinely', 'Nenhum por rotina'), 2: _('Dos antieméticos', 'Two antiemetics', 'Dois antieméticos'), 3: _('Tres o cuatro antieméticos', 'Three or four antiemetics', 'Três ou quatro antieméticos')},
    sinFac: _('ningún factor', 'no factors', 'nenhum fator'),
    preOp: [_('Mujer no fumadora que se mareó en otra cirugía y llevará opioides', 'A non-smoking woman who was sick after another operation and will receive opioids', 'Mulher não fumadora que enjoou noutra cirurgia e vai receber opioides'), _('Hombre fumador sin antecedentes y sin opioides', 'A male smoker with no history and no opioids', 'Homem fumador sem antecedentes e sem opioides'), _('Mujer fumadora sin antecedentes y sin opioides', 'A female smoker with no history and no opioids', 'Mulher fumadora sem antecedentes e sem opioides'), _('Hombre no fumador sin antecedentes y sin opioides', 'A non-smoking man with no history and no opioids', 'Homem não fumador sem antecedentes e sem opioides')],
    afirma: [
      {v: true, txt: _('Con los cuatro factores de Apfel, el riesgo de náuseas y vómitos ronda el 80 %.', 'With all four Apfel factors, the risk of nausea and vomiting is around 80%.', 'Com os quatro fatores de Apfel, o risco de náuseas e vómitos ronda os 80 %.'), por: _('10, 21, 39, 61 y 79 % con 0 a 4 factores.', '10, 21, 39, 61 and 79% with 0 to 4 factors.', '10, 21, 39, 61 e 79 % com 0 a 4 fatores.')},
      {v: false, txt: _('Fumar aumenta el riesgo de náuseas postoperatorias.', 'Smoking increases the risk of postoperative nausea.', 'Fumar aumenta o risco de náuseas pós-operatórias.'), por: _('Lo reduce: el factor de riesgo es no fumar.', 'It reduces it: the risk factor is not smoking.', 'Reduz: o fator de risco é não fumar.')},
      {v: true, txt: _('Usar menos opioides en el postoperatorio baja el riesgo de náuseas.', 'Using fewer opioids after surgery lowers the risk of nausea.', 'Usar menos opioides no pós-operatório baixa o risco de náuseas.'), por: _('Es uno de los cuatro factores.', 'It is one of the four factors.', 'É um dos quatro fatores.')},
      {v: false, txt: _('La dexametasona no se usa en la profilaxis de náuseas y vómitos.', 'Dexamethasone is not used to prevent nausea and vomiting.', 'A dexametasona não se usa na profilaxia de náuseas e vómitos.'), por: _('Es uno de los antieméticos habituales de la profilaxis multimodal.', 'It is one of the usual antiemetics in multimodal prophylaxis.', 'É um dos antieméticos habituais da profilaxia multimodal.')}
    ],
    retos: {
      pre: {enun: _('¿Qué paciente tiene más riesgo de náuseas y vómitos tras la anestesia?', 'Which patient has the highest risk of nausea and vomiting after anaesthesia?', 'Que doente tem maior risco de náuseas e vómitos após a anestesia?'),
        pistas: [_('Cuenta los factores de Apfel de cada uno.', 'Count each one’s Apfel factors.', 'Conte os fatores de Apfel de cada um.')], sol: _('La mujer no fumadora con antecedentes y opioides: cuatro factores.', 'The non-smoking woman with a history and opioids: four factors.', 'A mulher não fumadora com antecedentes e opioides: quatro fatores.')},
      riesgo: {enun: _('Paciente con: {0}. ¿Qué riesgo de náuseas y vómitos predice la escala de Apfel?', 'Patient with: {0}. What risk of nausea and vomiting does the Apfel score predict?', 'Doente com: {0}. Que risco de náuseas e vómitos prevê a escala de Apfel?'),
        pistas: [_('0 factores 10 %, 1 21 %, 2 39 %, 3 61 %, 4 79 %.', '0 factors 10%, 1 21%, 2 39%, 3 61%, 4 79%.', '0 fatores 10 %, 1 21 %, 2 39 %, 3 61 %, 4 79 %.')], sol: _('Factores: {1}; riesgo del {2} %.', 'Factors: {1}; {2}% risk.', 'Fatores: {1}; risco de {2} %.')},
      profi: {enun: _('Paciente con: {0}. ¿Cuántos antieméticos de profilaxis propone el consenso de 2020?', 'Patient with: {0}. How many prophylactic antiemetics does the 2020 consensus suggest?', 'Doente com: {0}. Quantos antieméticos de profilaxia propõe o consenso de 2020?'),
        pistas: [_('Uno o dos factores, dos fármacos; más de dos, tres o cuatro.', 'One or two factors, two drugs; more than two, three or four.', 'Um ou dois fatores, dois fármacos; mais de dois, três ou quatro.')], sol: _('Factores: {1}; {2}.', 'Factors: {1}; {2}.', 'Fatores: {1}; {2}.')},
      afirma: _VF
    }
  },

  /* ── 6 · Fluidos: 4-2-1, balance y diuresis ── */
  fluidos: {
    ciclo: {
      experimenta: _('Cambia el peso y mira el mantenimiento por la regla 4-2-1. Después mueve lo que entra y sale en 24 horas.', 'Change the weight and see maintenance by the 4-2-1 rule. Then move what goes in and out over 24 hours.', 'Mude o peso e veja a manutenção pela regra 4-2-1. Depois mova o que entra e sai em 24 horas.'),
      explica: _('Explica cómo se calcula el mantenimiento, por qué se busca un balance cercano a cero y qué enseñó el ensayo RELIEF.', 'Explain how maintenance is calculated, why a near-zero balance is the aim and what the RELIEF trial taught.', 'Explique como se calcula a manutenção, porque se procura um balanço perto de zero e o que ensinou o ensaio RELIEF.'),
      conceptos: [
        _c('421', _('regla 4-2-1', '4-2-1 rule', 'regra 4-2-1'), '4-2-1|mantenimiento|kilo|por hora', '4-2-1|maintenance|kilo|per hour', '4-2-1|manutencao|quilo|por hora'),
        _c('cero', _('balance cercano a cero', 'near-zero balance', 'balanço perto de zero'), 'balance|cero|entradas|salidas|peso', 'balance|zero|input|output|weight', 'balanco|zero|entradas|saidas|peso'),
        _c('relief', _('RELIEF: ni restricción extrema', 'RELIEF: no extreme restriction', 'RELIEF: nem restrição extrema'), 'relief|restrictiv|liberal|renal', 'relief|restrictive|liberal|kidney|renal', 'relief|restritiv|liberal|renal'),
        _c('diur', _('diuresis por kilo y hora', 'urine output per kilo per hour', 'diurese por quilo e hora'), 'diuresis|0,5|orina', 'urine|0.5|output', 'diurese|0,5|urina')
      ]
    },
    olig: {si: _('oliguria (menos de 0,5 mL/kg/h)', 'oliguria (under 0.5 mL/kg/h)', 'oligúria (menos de 0,5 mL/kg/h)'), no: _('sin oliguria (0,5 mL/kg/h o más)', 'no oliguria (0.5 mL/kg/h or more)', 'sem oligúria (0,5 mL/kg/h ou mais)')},
    preOp: [_('110 mL/h', '110 mL/h', '110 mL/h'), _('70 mL/h', '70 mL/h', '70 mL/h'), _('280 mL/h', '280 mL/h', '280 mL/h'), _('40 mL/h', '40 mL/h', '40 mL/h')],
    afirma: [
      {v: true, txt: _('En el ensayo RELIEF, la pauta restrictiva se asoció con más lesión renal aguda.', 'In the RELIEF trial, the restrictive regimen was associated with more acute kidney injury.', 'No ensaio RELIEF, o regime restritivo associou-se a mais lesão renal aguda.'), por: _('Por eso se busca un balance cercano a cero, no la máxima restricción.', 'That is why a near-zero balance is sought, not maximum restriction.', 'Por isso procura-se um balanço perto de zero, não a máxima restrição.')},
      {v: false, txt: _('Cuanto menos fluido, mejor: lo ideal es restringir al máximo.', 'The less fluid the better: maximum restriction is ideal.', 'Quanto menos fluido, melhor: o ideal é restringir ao máximo.'), por: _('RELIEF mostró más lesión renal con la restricción.', 'RELIEF showed more kidney injury with restriction.', 'O RELIEF mostrou mais lesão renal com a restrição.')},
      {v: true, txt: _('Un kilo de peso ganado equivale aproximadamente a un litro de balance positivo.', 'One kilo of weight gained is roughly one litre of positive balance.', 'Um quilo de peso ganho equivale aproximadamente a um litro de balanço positivo.'), por: _('Por eso conviene pesar al paciente.', 'That is why weighing the patient helps.', 'Por isso convém pesar o doente.')},
      {v: false, txt: _('Una diuresis baja en las primeras horas obliga siempre a dar un bolo de fluidos.', 'Low urine output in the first hours always calls for a fluid bolus.', 'Uma diurese baixa nas primeiras horas obriga sempre a dar um bólus de fluidos.'), por: _('Es frecuente por la respuesta al estrés quirúrgico; se valora en conjunto.', 'It is common with the surgical stress response; it is judged as a whole.', 'É frequente pela resposta ao stress cirúrgico; avalia-se em conjunto.')}
    ],
    retos: {
      pre: {enun: _('¿Cuánto suero de mantenimiento necesita por hora un adulto de 70 kg según la regla 4-2-1?', 'How much maintenance fluid per hour does a 70 kg adult need by the 4-2-1 rule?', 'Quanto soro de manutenção precisa por hora um adulto de 70 kg segundo a regra 4-2-1?'),
        pistas: [_('4 mL/kg/h los primeros 10 kg, 2 los 10 siguientes y 1 el resto.', '4 mL/kg/h for the first 10 kg, 2 for the next 10 and 1 for the rest.', '4 mL/kg/h nos primeiros 10 kg, 2 nos 10 seguintes e 1 no resto.')], sol: _('110 mL/h: 40 + 20 + 50.', '110 mL/h: 40 + 20 + 50.', '110 mL/h: 40 + 20 + 50.')},
      mant: {enun: _('¿Cuántos mL/h de mantenimiento da la regla 4-2-1 para {0} kg?', 'How many mL/h of maintenance does the 4-2-1 rule give for {0} kg?', 'Quantos mL/h de manutenção dá a regra 4-2-1 para {0} kg?'),
        pistas: [_('40 por los primeros 10 kg, 20 por los 10 siguientes y 1 por cada kilo más.', '40 for the first 10 kg, 20 for the next 10 and 1 per extra kilo.', '40 pelos primeiros 10 kg, 20 pelos 10 seguintes e 1 por cada quilo a mais.')], sol: _('{1} mL/h.', '{1} mL/h.', '{1} mL/h.')},
      bal: {enun: _('En 24 horas recibe {0} mL y pierde {1} mL de orina, {2} mL por drenajes y unos {3} mL de pérdidas insensibles. ¿Cuál es el balance (mL)?', 'Over 24 hours they receive {0} mL and lose {1} mL of urine, {2} mL through drains and about {3} mL of insensible losses. What is the balance (mL)?', 'Em 24 horas recebe {0} mL e perde {1} mL de urina, {2} mL por drenos e cerca de {3} mL de perdas insensíveis. Qual é o balanço (mL)?'),
        pistas: [_('Lo que entra menos todo lo que sale.', 'What goes in minus everything that comes out.', 'O que entra menos tudo o que sai.')], sol: _('{4} mL.', '{4} mL.', '{4} mL.')},
      olig: {enun: _('Un paciente de {0} kg orina {1} mL en {2} horas. ¿Cuál es su diuresis en mL/kg/h?', 'A {0} kg patient passes {1} mL of urine in {2} hours. What is the urine output in mL/kg/h?', 'Um doente de {0} kg urina {1} mL em {2} horas. Qual é a sua diurese em mL/kg/h?'),
        pistas: [_('Divide por las horas y por el peso.', 'Divide by the hours and by the weight.', 'Divida pelas horas e pelo peso.')], sol: _('{3} mL/kg/h: {4}.', '{3} mL/kg/h: {4}.', '{3} mL/kg/h: {4}.')},
      afirma: _VF
    }
  },

  /* ── 7 · Analgesia: equivalentes de morfina ── */
  analgesia: {
    ciclo: {
      experimenta: _('Pon las dosis diarias de cada opioide y mira el total en miligramos de morfina oral. Después añade analgesia multimodal.', 'Set each opioid’s daily dose and see the total in milligrams of oral morphine. Then add multimodal analgesia.', 'Ponha as doses diárias de cada opioide e veja o total em miligramas de morfina oral. Depois acrescente analgesia multimodal.'),
      explica: _('Explica qué son los equivalentes de morfina, por qué la analgesia es multimodal y qué riesgos tiene subir la dosis de opioides.', 'Explain what morphine equivalents are, why analgesia is multimodal and what the risks of raising opioid doses are.', 'Explique o que são os equivalentes de morfina, porque a analgesia é multimodal e que riscos tem subir a dose de opioides.'),
      conceptos: [
        _c('multi', _('combinar analgésicos y técnicas', 'combining analgesics and techniques', 'combinar analgésicos e técnicas'), 'multimodal|paracetamol|aine|regional', 'multimodal|paracetamol|acetaminophen|nsaid|regional', 'multimodal|paracetamol|aine|regional'),
        _c('ahorro', _('ahorrar opioides', 'sparing opioids', 'poupar opioides'), 'ahorrador|menos opioides|ahorrar|reducir', 'sparing|fewer opioids|spare|reduce', 'poupador|menos opioides|poupar|reduzir'),
        _c('mme', _('equivalentes de morfina', 'morphine equivalents', 'equivalentes de morfina'), 'mme|equivalentes|morfina|factor', 'mme|equivalents|morphine|factor', 'mme|equivalentes|morfina|fator'),
        _c('riesgo', _('riesgos de los opioides', 'opioid risks', 'riscos dos opioides'), 'dosis|depresion respiratoria|ileo|nauseas|riesgo', 'dose|respiratory depression|ileus|nausea|risk', 'dose|depressao respiratoria|ileo|nauseas|risco')
      ]
    },
    farm: {morfina: _('morfina oral', 'oral morphine', 'morfina oral'), oxicodona: _('oxicodona oral', 'oral oxycodone', 'oxicodona oral'), hidromorfona: _('hidromorfona oral', 'oral hydromorphone', 'hidromorfona oral'), tapentadol: _('tapentadol', 'tapentadol', 'tapentadol'), tramadol: _('tramadol', 'tramadol', 'tramadol'), codeina: _('codeína', 'codeine', 'codeína'), fentanilo: _('fentanilo transdérmico (µg/h)', 'transdermal fentanyl (µg/h)', 'fentanilo transdérmico (µg/h)')},
    dosis: _('{0} mg de {1}', '{0} mg of {1}', '{0} mg de {1}'),
    alto: _('Muchas guías toman 50 MME al día como señal para revisar riesgos y beneficios antes de subir más.', 'Many guidelines take 50 MME a day as a signal to review risks and benefits before going higher.', 'Muitas guias tomam 50 MME por dia como sinal para rever riscos e benefícios antes de subir mais.'),
    preOp: [_('30 mg', '30 mg', '30 mg'), _('20 mg', '20 mg', '20 mg'), _('13 mg', '13 mg', '13 mg'), _('60 mg', '60 mg', '60 mg')],
    afirma: [
      {v: true, txt: _('La analgesia multimodal combina paracetamol, AINE y técnicas regionales para usar menos opioides.', 'Multimodal analgesia combines paracetamol, NSAIDs and regional techniques to use fewer opioids.', 'A analgesia multimodal combina paracetamol, AINE e técnicas regionais para usar menos opioides.'), por: _('Es la base del control del dolor en ERAS.', 'It is the basis of pain control in ERAS.', 'É a base do controlo da dor em ERAS.')},
      {v: false, txt: _('El tramadol tiene la misma potencia que la morfina oral.', 'Tramadol is as potent as oral morphine.', 'O tramadol tem a mesma potência que a morfina oral.'), por: _('Su factor es 0,2: 100 mg equivalen a 20 mg de morfina.', 'Its factor is 0.2: 100 mg equals 20 mg of morphine.', 'O seu fator é 0,2: 100 mg equivalem a 20 mg de morfina.')},
      {v: true, txt: _('Los opioides favorecen el íleo y las náuseas postoperatorias.', 'Opioids promote postoperative ileus and nausea.', 'Os opioides favorecem o íleo e as náuseas pós-operatórias.'), por: _('Por eso se intenta ahorrarlos.', 'That is why they are spared where possible.', 'Por isso tenta-se poupá-los.')},
      {v: false, txt: _('En cirugía colorrectal laparoscópica, la epidural torácica es de rutina.', 'In laparoscopic colorectal surgery, thoracic epidural is routine.', 'Na cirurgia colorretal laparoscópica, a epidural torácica é de rotina.'), por: _('La guía ERAS no la recomienda de rutina en laparoscopia.', 'The ERAS guideline does not recommend it routinely in laparoscopy.', 'A guia ERAS não a recomenda por rotina em laparoscopia.')}
    ],
    retos: {
      pre: {enun: _('¿Cuántos miligramos de morfina oral equivalen a 20 mg de oxicodona oral?', 'How many milligrams of oral morphine equal 20 mg of oral oxycodone?', 'Quantos miligramas de morfina oral equivalem a 20 mg de oxicodona oral?'),
        pistas: [_('La oxicodona es algo más potente que la morfina.', 'Oxycodone is somewhat more potent than morphine.', 'A oxicodona é um pouco mais potente que a morfina.')], sol: _('30 mg: el factor de la oxicodona es 1,5.', '30 mg: the oxycodone factor is 1.5.', '30 mg: o fator da oxicodona é 1,5.')},
      mme: {enun: _('Un paciente toma al día {0}. ¿Cuántos MME suma?', 'A patient takes {0} a day. How many MME is that?', 'Um doente toma por dia {0}. Quantos MME soma?'),
        pistas: [_('Morfina 1; oxicodona 1,5; hidromorfona 5; tapentadol 0,4; tramadol 0,2; codeína 0,15.', 'Morphine 1; oxycodone 1.5; hydromorphone 5; tapentadol 0.4; tramadol 0.2; codeine 0.15.', 'Morfina 1; oxicodona 1,5; hidromorfona 5; tapentadol 0,4; tramadol 0,2; codeína 0,15.')], sol: _('{1} MME.', '{1} MME.', '{1} MME.')},
      factor: {enun: _('¿Cuál es el factor de conversión a morfina oral de {0}?', 'What is the oral morphine conversion factor for {0}?', 'Qual é o fator de conversão em morfina oral de {0}?'),
        pistas: [_('Es lo que multiplica la dosis diaria.', 'It is what multiplies the daily dose.', 'É o que multiplica a dose diária.')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  },

  /* ── 8 · Auditoría ERAS: cumplimiento y CCI ── */
  auditoria: {
    ciclo: {
      experimenta: _('Añade complicaciones de un paciente y mira su CCI. Después cambia cuántos elementos del protocolo se cumplieron.', 'Add a patient’s complications and see their CCI. Then change how many protocol items were met.', 'Acrescente complicações de um doente e veja o seu CCI. Depois mude quantos elementos do protocolo se cumpriram.'),
      explica: _('Explica cómo se gradúa una complicación con Clavien-Dindo, qué añade el CCI y por qué hay que auditar el cumplimiento de ERAS.', 'Explain how a complication is graded with Clavien-Dindo, what the CCI adds and why ERAS compliance must be audited.', 'Explique como se gradua uma complicação com Clavien-Dindo, o que acrescenta o CCI e porque há que auditar o cumprimento de ERAS.'),
      conceptos: [
        _c('cd', _('grado de Clavien-Dindo', 'Clavien-Dindo grade', 'grau de Clavien-Dindo'), 'clavien|dindo|grado', 'clavien|dindo|grade', 'clavien|dindo|grau'),
        _c('cci', _('el CCI suma todas', 'the CCI adds them all', 'o CCI soma todas'), 'cci|comprehensive|suma|ponderad|0 a 100', 'cci|comprehensive|sum|weighted|0 to 100', 'cci|comprehensive|soma|ponderad|0 a 100'),
        _c('cumpl', _('cumplimiento del protocolo', 'protocol compliance', 'cumprimento do protocolo'), 'cumplimiento|adherencia|protocolo|porcentaje', 'compliance|adherence|protocol|percentage', 'cumprimento|adesao|protocolo|percentagem'),
        _c('audit', _('auditoría continua', 'continuous audit', 'auditoria contínua'), 'auditoria|continua|equipo|resultados', 'audit|continuous|team|outcomes', 'auditoria|continua|equipa|resultados')
      ]
    },
    grado: {I: _('Grado I', 'Grade I', 'Grau I'), II: _('Grado II', 'Grade II', 'Grau II'), IIIa: _('Grado IIIa', 'Grade IIIa', 'Grau IIIa'), IIIb: _('Grado IIIb', 'Grade IIIb', 'Grau IIIb'), IVa: _('Grado IVa', 'Grade IVa', 'Grau IVa'), IVb: _('Grado IVb', 'Grade IVb', 'Grau IVb'), V: _('Grado V', 'Grade V', 'Grau V')},
    gradoD: {I: _('desviación sin tratamiento especial (antieméticos, analgésicos, fisioterapia)', 'deviation without special treatment (antiemetics, analgesics, physiotherapy)', 'desvio sem tratamento especial (antieméticos, analgésicos, fisioterapia)'), II: _('necesita fármacos, transfusión o nutrición parenteral', 'needs drugs, transfusion or parenteral nutrition', 'precisa de fármacos, transfusão ou nutrição parentérica'), IIIa: _('intervención sin anestesia general', 'intervention without general anaesthesia', 'intervenção sem anestesia geral'), IIIb: _('intervención con anestesia general', 'intervention under general anaesthesia', 'intervenção com anestesia geral'), IVa: _('fallo de un órgano', 'single organ failure', 'falência de um órgão'), IVb: _('fallo multiorgánico', 'multiorgan failure', 'falência multiorgânica'), V: _('muerte', 'death', 'morte')},
    casos: [
      {k: 'I', txt: _('Fiebre de un día que cede con paracetamol.', 'One day of fever that settles with paracetamol.', 'Febre de um dia que cede com paracetamol.'), por: _('Solo antipiréticos.', 'Antipyretics only.', 'Só antipiréticos.')},
      {k: 'II', txt: _('Neumonía tratada con antibióticos en planta.', 'Pneumonia treated with antibiotics on the ward.', 'Pneumonia tratada com antibióticos na enfermaria.'), por: _('Necesita fármacos.', 'It needs drugs.', 'Precisa de fármacos.')},
      {k: 'IIIa', txt: _('Absceso drenado por radiología intervencionista con anestesia local.', 'Abscess drained by interventional radiology under local anaesthesia.', 'Abcesso drenado por radiologia de intervenção com anestesia local.'), por: _('Intervención sin anestesia general.', 'Intervention without general anaesthesia.', 'Intervenção sem anestesia geral.')},
      {k: 'IIIb', txt: _('Dehiscencia de anastomosis que obliga a reintervenir con anestesia general.', 'Anastomotic leak needing reoperation under general anaesthesia.', 'Deiscência anastomótica que obriga a reintervir com anestesia geral.'), por: _('Intervención con anestesia general.', 'Intervention under general anaesthesia.', 'Intervenção com anestesia geral.')},
      {k: 'IVa', txt: _('Fracaso renal agudo que necesita diálisis.', 'Acute kidney failure needing dialysis.', 'Insuficiência renal aguda que precisa de diálise.'), por: _('Fallo de un órgano.', 'Single organ failure.', 'Falência de um órgão.')},
      {k: 'IVb', txt: _('Shock séptico con fallo multiorgánico en la UCI.', 'Septic shock with multiorgan failure in the ICU.', 'Choque séptico com falência multiorgânica na UCI.'), por: _('Fallo multiorgánico.', 'Multiorgan failure.', 'Falência multiorgânica.')},
      {k: 'V', txt: _('El paciente fallece por una sepsis abdominal.', 'The patient dies of abdominal sepsis.', 'O doente morre por uma sépsis abdominal.'), por: _('Muerte.', 'Death.', 'Morte.')}
    ],
    preOp: [_('Grado II', 'Grade II', 'Grau II'), _('Grado I', 'Grade I', 'Grau I'), _('Grado IIIa', 'Grade IIIa', 'Grau IIIa'), _('Grado IIIb', 'Grade IIIb', 'Grau IIIb')],
    afirma: [
      {v: true, txt: _('El CCI de un paciente sin complicaciones es 0 y el de un paciente fallecido, 100.', 'The CCI of a patient with no complications is 0, and of a patient who died, 100.', 'O CCI de um doente sem complicações é 0 e o de um doente falecido, 100.'), por: _('Es una escala continua de 0 a 100.', 'It is a continuous scale from 0 to 100.', 'É uma escala contínua de 0 a 100.')},
      {v: false, txt: _('El CCI solo tiene en cuenta la complicación más grave.', 'The CCI only counts the most severe complication.', 'O CCI só tem em conta a complicação mais grave.'), por: _('Suma todas, ponderadas por su grado.', 'It adds them all, weighted by grade.', 'Soma todas, ponderadas pelo grau.')},
      {v: true, txt: _('En la serie de Gustafsson (2011), más cumplimiento del protocolo ERAS se asoció con mejores resultados.', 'In the Gustafsson series (2011), higher ERAS protocol compliance was associated with better outcomes.', 'Na série de Gustafsson (2011), mais cumprimento do protocolo ERAS associou-se a melhores resultados.'), por: _('Cirugía del cáncer colorrectal.', 'Colorectal cancer surgery.', 'Cirurgia do cancro colorretal.')},
      {v: false, txt: _('Un programa ERAS se implanta una vez y ya no necesita auditoría.', 'An ERAS programme is set up once and then needs no audit.', 'Um programa ERAS implanta-se uma vez e já não precisa de auditoria.'), por: _('Sin auditoría continua, el cumplimiento cae.', 'Without continuous audit, compliance drops.', 'Sem auditoria contínua, o cumprimento cai.')}
    ],
    retos: {
      pre: {enun: _('Un paciente tiene una infección de herida tratada con antibiótico. ¿Qué grado de Clavien-Dindo es?', 'A patient has a wound infection treated with antibiotics. What Clavien-Dindo grade is it?', 'Um doente tem uma infeção da ferida tratada com antibiótico. Que grau de Clavien-Dindo é?'),
        pistas: [_('Fíjate en qué tratamiento hizo falta.', 'Look at what treatment was needed.', 'Repare no tratamento que foi preciso.')], sol: _('Grado II: necesitó fármacos.', 'Grade II: it needed drugs.', 'Grau II: precisou de fármacos.')},
      grado: _CL('¿Qué grado de Clavien-Dindo es? {0}', 'What Clavien-Dindo grade is it? {0}', 'Que grau de Clavien-Dindo é? {0}', 'Fíjate en qué tratamiento hizo falta.', 'Look at what treatment was needed.', 'Repare no tratamento que foi preciso.'),
      cci: {enun: _('Un paciente tiene estas complicaciones: {0}. ¿Cuál es su CCI?', 'A patient has these complications: {0}. What is their CCI?', 'Um doente tem estas complicações: {0}. Qual é o seu CCI?'),
        pistas: [_('Pesos: I 300, II 1750, IIIa 2750, IIIb 4550, IVa 7200, IVb 8550. CCI = √(suma) / 2.', 'Weights: I 300, II 1750, IIIa 2750, IIIb 4550, IVa 7200, IVb 8550. CCI = √(sum) / 2.', 'Pesos: I 300, II 1750, IIIa 2750, IIIb 4550, IVa 7200, IVb 8550. CCI = √(soma) / 2.')], sol: _('CCI = {1}.', 'CCI = {1}.', 'CCI = {1}.')},
      cumpl: {enun: _('Se cumplieron {0} de los {1} elementos del protocolo aplicables. ¿Qué porcentaje de cumplimiento es?', '{0} of the {1} applicable protocol items were met. What compliance percentage is that?', 'Cumpriram-se {0} dos {1} elementos do protocolo aplicáveis. Que percentagem de cumprimento é?'),
        pistas: [_('Cumplidos entre aplicables, por 100.', 'Met divided by applicable, times 100.', 'Cumpridos a dividir pelos aplicáveis, vezes 100.')], sol: _('{2} %.', '{2}%.', '{2} %.')},
      afirma: _VF
    }
  }
};
