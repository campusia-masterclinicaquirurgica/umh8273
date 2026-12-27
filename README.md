# umh8273 · Prehabilitación, anestesia y preparación perioperatoria

App de aprendizaje para la asignatura 8273 (Prehabilitación, anestesia y preparación perioperatoria) del Máster Universitario en Investigación Clínica y Quirúrgica (UMH). Un solo `index.html`, en español, inglés y portugués, que funciona en el navegador sin cuenta y sin clave de IA.

**Abrir la app:** https://campusia-masterclinicaquirurgica.github.io/umh8273/

## Qué contiene
- **Ocho laboratorios** (predecir, experimentar, explicar y practicar): marcha de 6 minutos con las ecuaciones de Enright y Sherrill, anemia preoperatoria y hierro (Ganzoni), cribado nutricional NRS-2002, ayuno y carga de hidratos, náuseas y vómitos (Apfel), fluidos (regla 4-2-1, balance y diuresis), equivalentes de morfina (CDC 2022) y auditoría de ERAS (cumplimiento, Clavien-Dindo y CCI).
- **Ruta ERAS**: el estudiante elige los elementos para un paciente de cirugía colorrectal y el código los compara con la guía ERAS de 2018.
- **Mis casos clínicos** (70 % de la nota): cirugía colorrectal, pancreática, cardiaca y paciente frágil, con casos ficticios para practicar y descarga en Word.
- **Test de respuesta múltiple** (20 %): 20 preguntas de los laboratorios, sin penalización, como dice la guía.
- **Panel del profesorado** para corregir los textos (`labs.json`) y analizar registros anónimos.

## Autoría
- Fernando Borrás Rocher · Universidad Miguel Hernández de Elche · ORCID [0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)
- Luis Sánchez Guillén · Universidad Miguel Hernández de Elche · ORCID pendiente
- Antonio Arroyo Sebastián · Universidad Miguel Hernández de Elche · ORCID [0000-0003-0157-5175](https://orcid.org/0000-0003-0157-5175)
- Leticia Soriano Irigaray · Universidad Miguel Hernández de Elche · ORCID [0000-0002-1469-1178](https://orcid.org/0000-0002-1469-1178)
- Francisco López Rodríguez-Arias · Universidad Miguel Hernández de Elche · ORCID pendiente
- Laura Irene Armañanzas Ruiz · Universidad Miguel Hernández de Elche · ORCID pendiente
- Ana María Pérez Carbonell · Profesorado externo de la asignatura (UMH 8273) · ORCID pendiente
- José Luis Muñoz Rodes · Profesorado externo de la asignatura (UMH 8273) · ORCID pendiente

Fernando Borrás Rocher desarrolla la app; el profesorado de la asignatura (interno y externo, según la guía) figura como coautor. Antes de publicar hace falta la conformidad de cada coautor con la licencia MIT. Los ORCID pendientes se añadirán en una versión nueva.

## Límites
- Los objetivos son literales de la guía; el resto de textos docentes está pendiente de revisión por el profesorado.
- La guía no detalla los temas de cada unidad: los ocho laboratorios son una propuesta del equipo de desarrollo sobre las cinco unidades.
- Los pacientes y casos son ficticios. Las reglas de los simuladores (NRS-2002 simplificado, número de antieméticos, factores de conversión de opioides) son orientativas para enseñar y no son recomendaciones para pacientes reales.
- El foro (10 % de la nota) queda fuera de la app.
- El tutor de IA se ha probado con respuestas simuladas, no con una clave real. No se ha probado con estudiantes: no hay datos de su efecto en el aprendizaje.

## Desarrollo
```bash
python3 build.py                     # monta index.html
node tests/retos_test.cjs            # retos y cálculos del núcleo
AXE=… python3 tests/smoke_test.py    # interfaz, accesibilidad, sin red, idiomas y móvil
```
Licencia MIT.
