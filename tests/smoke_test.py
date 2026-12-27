"""Prueba de la interfaz de umh8273 con Chromium e IA simulada:
AXE=/ruta/axe.min.js python3 tests/smoke_test.py [carpeta_capturas]"""
import asyncio, json, os, pathlib, sys, zipfile
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from forja_test import Harness
ROOT = pathlib.Path(__file__).resolve().parent.parent; CAP = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
AXE = pathlib.Path(os.environ.get('AXE', '/tmp/ax/node_modules/axe-core/axe.min.js')); LABS = ['prehab', 'anemia', 'nutricion', 'ayuno', 'nvpo', 'fluidos', 'analgesia', 'auditoria']; ok = True
def check(n, c, x=''):
    global ok; ok &= bool(c); print('✓' if c else '✕', n, x if not c else '')
FUGA = ''
EXPL = {'prehab': 'La distancia se compara con el valor predicho por Enright según la talla, y por debajo del límite inferior hay baja reserva; la prehabilitación trimodal (ejercicio, nutrición y apoyo psicológico) dura varias semanas en alto riesgo.',
  'anemia': 'Antes de operar hay anemia con hemoglobina menor de 13; la ferritina menor de 30 o la saturación baja indican ferropenia; con menos de 6 semanas, hierro intravenoso para evitar la transfusión.',
  'nutricion': 'Se suma el estado nutricional por la pérdida de peso, el IMC y la ingesta, más la gravedad de la enfermedad, y 1 punto con 70 años; con 3 o más hay riesgo y se pauta soporte.',
  'ayuno': 'Se piden 6 horas sin sólidos y 2 horas de líquidos claros; la carga de hidratos reduce la resistencia a la insulina; el ayuno desde medianoche da sed sin bajar la aspiración.',
  'nvpo': 'Los factores son mujer, no fumador, cinetosis previa y opioides; el riesgo sube del 10 al 79 %; la profilaxis es multimodal con dexametasona y ondansetrón, y conviene reducir opioides.',
  'fluidos': 'La regla 4-2-1 da el mantenimiento por kilo y por hora; se busca un balance cercano a cero; el ensayo RELIEF vio más daño renal con la pauta restrictiva; la diuresis se mide por kilo.',
  'analgesia': 'La analgesia multimodal combina paracetamol, AINE y bloqueo regional para usar menos opioides; los equivalentes de morfina (MME) suman cada fármaco por su factor; más dosis, más riesgo de íleo.',
  'auditoria': 'Cada complicación se gradúa con Clavien-Dindo y el CCI las suma ponderadas de 0 a 100; el cumplimiento del protocolo se mide en porcentaje y la auditoría continua mantiene los resultados.'}
async def reply(prov, system, user, info): return ('t', 'Piensa en la ferritina. ' + FUGA + ' ¿Qué mirarías primero?')
async def axe(p, donde):
    for _ in range(40):
        if not await p.evaluate("!!document.querySelector('#toast.on')"): break
        await p.wait_for_timeout(200)
    await p.wait_for_timeout(600)
    if not AXE.exists(): return print('  (sin axe-core: accesibilidad no comprobada)')
    if not await p.evaluate("typeof axe!=='undefined'"): await p.evaluate(AXE.read_text())
    v = await p.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}).then(r=>r.violations.map(v=>v.id+': '+v.nodes.slice(0,3).map(n=>n.target.join(' ')+' '+(n.any[0]?.message||'')).join(' | ')))")
    check('accesibilidad AA: ' + donde, not v, '\n     ' + '\n     '.join(v))
async def rango(p, sel, v): await p.evaluate("([s,v])=>{const i=document.querySelector(s);i.value=v;i.dispatchEvent(new Event('input'))}", [sel, v])
RIS = """TY  - JOUR
AU  - Cook, Richard J.
AU  - Sackett, David L.
TI  - The number needed to treat: a clinically useful measure of treatment effect
T2  - BMJ
PY  - 1995
VL  - 310
IS  - 6977
SP  - 452
EP  - 4
DO  - 10.1136/bmj.310.6977.452
ER  - 
TY  - JOUR
AU  - Alonso, Pablo
TI  - Una referencia incompleta
ER  - 
"""
async def main():
    global FUGA
    async with Harness(ROOT/'index.html', reply) as h:
        p = h.page; cap = lambda n: h.shot(str(CAP/(n + '.png'))) if CAP else asyncio.sleep(0)
        if CAP: CAP.mkdir(parents=True, exist_ok=True)
        check('CSP bloquea otros orígenes', await h.csp_bloquea()); check('CSP sin bases externas', 'eutils' not in await p.evaluate("document.querySelector('meta[http-equiv=Content-Security-Policy]').content"))
        check('español por defecto', await p.evaluate('LANG') == 'es'); f = await h.faltan_traducciones(); check('no faltan traducciones', f == [], str(f))
        check('figuran los 8 autores, 3 con ORCID', await p.locator('.fa-autor').count() == 8 and await p.locator('.fa-autor a.fa-orcid').count() == 3 and await p.locator('.fa-orcid-pend').count() == 5); await cap('inicio'); await axe(p, 'inicio')
        await h.ctx.set_offline(True)                                   # toda la app funciona sin red
        for i, l in enumerate(LABS):
            await p.evaluate(f"go(hubDe('{l}'))"); check(f'{l}: simulador bloqueado hasta predecir', await p.locator(f'#sim-{l} .fa-velo').count() == 1)
            await p.locator(f'#reto-{l} [data-r]').first.click(); await p.click(f'#reto-{l} [data-conf="2"]'); await p.click(f'#reto-{l} [data-act=predice]')
            S = f'#sim-{l} '; tx = lambda: p.inner_text(S)
            ev = lambda e: p.evaluate(e)
            if l == 'prehab':
                check('prehab: 400 m a los 70 años queda entre el límite y lo predicho', await ev("L(LABS.prehab.cap.limite)") in await tx())
                await rango(p, S + 'input[data-k=d]', 300); check('prehab: 300 m es reserva baja', await ev("L(LABS.prehab.cap.baja)") in await tx())
            elif l == 'anemia':
                check('anemia: ferropenia absoluta, 3 semanas: hierro intravenoso, 1088 mg', await ev("L(LABS.anemia.ferro.absoluta)") in await tx() and await ev("L(LABS.anemia.via.iv)") in await tx() and '1088' in await tx())
                await rango(p, S + 'input[data-k=fer]', 150); check('anemia: sin ferropenia, buscar otra causa', 'otra causa' in await tx())
            elif l == 'nutricion':
                check('nutricion: pérdida en 3 meses, cirugía mayor y 66 años suman 3', 'NRS-2002: 3 / 7' in await tx() and 'riesgo nutricional' in await tx())
                await rango(p, S + 'input[data-k=edad]', 75); check('nutricion: con 75 años suma 4', 'NRS-2002: 4 / 7' in await tx())
            elif l == 'ayuno':
                check('ayuno: 5 h tras una comida ligera no basta', await ev("L(LABS.ayuno.res.solidos)") in await tx() and 'sed' in await tx())
                await rango(p, S + 'input[data-k=hS]', 6.5); check('ayuno: 6,5 h cumple', await ev("L(LABS.ayuno.res.ok)") in await tx())
            elif l == 'nvpo':
                check('nvpo: mujer no fumadora, 2 factores y 39 %', 'Factores: 2 · riesgo del 39 %' in await tx())
                await p.click(S + '[data-k=previa][data-v="1"]'); check('nvpo: con antecedentes, 3 factores, 61 % y 3-4 antieméticos', 'Factores: 3 · riesgo del 61 %' in await tx() and await ev("L(LABS.nvpo.nAnti[3])") in await tx())
            elif l == 'fluidos':
                check('fluidos: 70 kg son 110 mL/h y +1400 mL es muy positivo', '110 mL/h' in await tx() and 'muy positivo' in await tx())
                await rango(p, S + 'input[data-k=ent]', 2200); check('fluidos: +100 mL es cercano a cero', 'cercano a cero' in await tx())
            elif l == 'analgesia':
                check('analgesia: 20 mg de oxicodona y 200 de tramadol son 70 MME', '70 MME al día' in await tx())
                await rango(p, S + 'input[data-k=tramadol]', 0); check('analgesia: sin tramadol, 30 MME', '30 MME al día' in await tx())
            elif l == 'auditoria':
                check('auditoria: un grado II es CCI 20,9', 'CCI 20,9' in await tx()); await p.click(S + '[data-add="IIIb"]'); check('auditoria: II y IIIb dan 39,7', 'CCI 39,7' in await tx())
                await rango(p, S + 'input[data-k=h]', 11); check('auditoria: 11 de 22 es un 50 %', '50 %' in await tx())
            await cap(f'lab{i+1}_{l}'); await axe(p, l + ' (simulador)')
            await p.click(f'#reto-{l} [data-act=comprobado]'); await p.fill(f'#expl-{l}', EXPL[l]); await p.click(f'#reto-{l} [data-act=guardaExpl]')
            n = await p.locator(f'#exc-{l} .fa-chip.ok').count(); check(f'{l}: detecta los conceptos de una buena explicación', n >= 3, str(n)); await p.click(f'#reto-{l} [data-act=aPractica]')
            for k in range(6):
                tipo, sol = await p.evaluate(f"[lab('{l}').cur.reto.tipo, lab('{l}').cur.reto.ok]")
                if tipo == 'num': await p.fill(f'#num-{l}', str(sol).replace('.', ','))
                else: await p.click(f'#reto-{l} [data-r="{str(sol).lower()}"]')
                await p.click(f'#reto-{l} [data-act=responde]')
                if not await p.locator(f'#reto-{l} .fa-fb.ok').count(): check(f'{l}: reto {k} aceptado', False)
                if k < 5: await p.click(f'#reto-{l} [data-act=siguiente]')
            await axe(p, l + ' (práctica)')
        check('48 retos acertados y laboratorios completados', await p.evaluate('hechas().length') == 8)
        # ruta ERAS (sin red)
        await p.evaluate('go(HERAS)'); recs = await p.evaluate("RUTA.filter(x=>x.rec).map(x=>x.k)")
        for k in recs: await p.click(f'#erasBox [data-er="{k}"]')
        await p.click('#erasBox [data-er="sng"]'); await p.click('#erVer'); tx = await p.inner_text('#erasBox')
        check('ruta ERAS: con la sonda nasogástrica de más, 23 de 24 y la señala', '23 de 24' in tx and 'Sonda nasogástrica de rutina' in tx.split('Sobran:')[-1], tx[-300:]); await cap('eras'); await axe(p, 'ruta ERAS')
        # mis casos clínicos (sin red)
        await p.evaluate('go(HCAS)'); await p.click('#casoBox summary'); await p.click('#csFict'); check('casos: el caso ficticio colorrectal queda como presentación', 'sigma' in await p.input_value('#cs-pres'))
        larga = ' '.join(['palabra'] * 70)
        for k in ('diag', 'estadio', 'comite', 'seg'): await p.fill('#cs-' + k, larga)
        await p.fill('#cs-refs', 'Gustafsson UO, et al. Guidelines for perioperative care in elective colorectal surgery: ERAS Society recommendations 2018. World J Surg. 2019;43:659-95.\nMuñoz M, et al. International consensus statement on the peri-operative management of anaemia. Anaesthesia. 2017;72:233-47.')
        ch = await p.inner_text('#csChk'); check('casos: seis comprobaciones superadas', '6 de 6' in ch, ch)
        await p.click('#casoBox [data-k=tipo][data-v=pan]'); check('casos: cada tipo se guarda aparte', await p.input_value('#cs-pres') == '')
        await p.click('#casoBox [data-k=tipo][data-v=ccr]'); check('casos: al volver, el colorrectal sigue', 'sigma' in await p.input_value('#cs-pres'))
        await axe(p, 'casos'); await cap('casos')
        await h.descarga('#csWord', '/tmp/umh8273_casos.docx'); x = zipfile.ZipFile('/tmp/umh8273_casos.docx').read('word/document.xml').decode()
        check('casos en Word: los cuatro tipos y sus apartados', all(k in x for k in ('Caso cirugía colorrectal', 'Caso cirugía pancreática', 'Caso cirugía cardiaca', 'Caso paciente frágil', 'Postoperatorio y alta')))
        # test: 20 preguntas, sin penalización
        await p.evaluate('go(HSIM)'); await p.click('#simEmp'); n = await p.locator('#simBox ol.fa-sim > li').count(); check('test: 20 preguntas', n == 20, str(n))
        oks = await p.evaluate("preguntasSimulacro(S.simul.seed).map(q=>q.ok)")
        for i, o in enumerate(oks[:17]): await p.click(f'#simBox [data-q="{i}"][data-v="{str(o).lower()}"]')
        mal = await p.evaluate("(()=>{const q=preguntasSimulacro(S.simul.seed);return q.slice(17,20).map((x,i)=>x.tipo==='vf'?!x.ok:(x.ok+1)%x.opc.length)})()")
        for i, o in enumerate(mal): await p.click(f'#simBox [data-q="{17+i}"][data-v="{str(o).lower()}"]')
        await cap('simulacro'); await axe(p, 'test'); await p.click('#simFin'); tx = await p.inner_text('#simBox')
        check('test: 17 bien y 3 mal dan un 8,5 (sin penalización)', 'Nota: 8,50 sobre 10' in tx, tx[:120]); await cap('simulacro_nota'); await axe(p, 'test corregido')
        for n, i in (('ruta', 1), ('progreso', 2), ('profesorado', 'HPROF')): await p.evaluate(f'go({i})'); await cap(n); await axe(p, n)
        await h.ctx.set_offline(False)
        # tutor: la IA intenta revelar la respuesta
        await p.evaluate("localStorage.setItem('ia_openai_key','sk-test');localStorage.setItem(APP+'_prov','openai');const L0=lab('anemia');L0.cur={reto:nuevoReto('anemia','ferro',77),motivo:'nueva',shown:Date.now(),pistas:0,resp:null,res:null};go(hubDe('anemia'))")
        FUGA = 'La respuesta es ' + await p.evaluate("okTxt(lab('anemia').cur.reto)") + '.'
        await p.fill('#tin-anemia', 'No sé, mi correo es ana@umh.es'); await p.click('#tutor-anemia [data-tut=envia]'); await p.wait_for_selector('#mEnvio.on'); await p.check('#envioOk'); await p.click('#envioSi'); await h.esp("S.tutor.anemia&&S.tutor.anemia.msgs.length===2")
        await p.wait_for_selector('#tmsgs-anemia .fa-msg.a'); tx = await p.inner_text('#tmsgs-anemia'); check('el código quita la frase que revela la respuesta', 'La respuesta es' not in tx and 'ferritina' in tx, tx); check('el correo sale enmascarado', 'ana@umh.es' not in h.seen[-1]['user']); check('el tutor no resuelve los casos evaluables', 'tareas evaluables' in h.seen[-1]['system'] and 'umh8273' in h.seen[-1]['system'])
        # idiomas: todas las pantallas
        for l in ('en', 'pt', 'es'):
            await h.idioma(l); mal = []; hl, hr = await p.evaluate('[HCAS, HSIM]')
            for i in range(await p.evaluate('HPROF') + 1):
                await p.evaluate(f'go({i})'); tx = await p.evaluate("document.querySelector('.screen.on').innerText")
                if 'undefined' in tx or '[object' in tx or 'NaN' in tx: mal.append(i)
                malas = {'en': (' paciente', 'Laboratorio', 'Siguiente', ' los ', ' una ', 'anemia', 'estreñimiento'), 'pt': (' los ', ' una ', 'Siguiente', 'ción ', 'estreñimiento', 'heces')}.get(l, ())
                w = [x for x in malas if x in tx.replace('Asunción', '')]
                if w and i not in (2, hl, hr): mal.append((i, w))
            check(f'todas las pantallas en {l}', not mal, str(mal)); f = await h.faltan_traducciones(); check(f'sin huecos de traducción ({l})', f == [], str(f))
        await h.idioma('en'); await p.evaluate("go(hubDe('nvpo'))"); await cap('en_nvpo'); await h.idioma('es')
        await p.set_viewport_size({'width': 375, 'height': 800}); mal = []
        for i in range(await p.evaluate('HPROF') + 1):
            await p.evaluate(f'go({i})'); await p.wait_for_timeout(80); w = await p.evaluate('document.documentElement.scrollWidth')
            if w > 376: mal.append((i, w))
            await cap(f'movil_{i}')
        check('sin desborde en móvil (375 px)', not mal, str(mal))
        await p.evaluate("S.labs={};guarda();go(0)"); await p.click('#btnEjemplo'); await p.wait_for_timeout(500); check('ejemplo de demostración', await p.evaluate('MODO_DEMO') and await p.evaluate('hechas().length') >= 1); await cap('movil_demo')
        check('sin errores de página', not h.errors, str(h.errors[:5]))
        cdp = await h.ctx.new_cdp_session(p); await cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4}); await p.reload(); t = await p.evaluate("performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd"); check(f'gama baja (CPU ×4): lista en {t/1000:.1f} s', t < 3000)
    print('TODO CORRECTO' if ok else 'HAY FALLOS'); sys.exit(0 if ok else 1)
asyncio.run(main())
