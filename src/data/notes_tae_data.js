// ============================================================
//  ISTQB CT-TAE (CTAL-TAE v2.0) — Apuntes de estudio (es / en / fr / pt-BR)
//  Certificación: Certified Tester Advanced Level
//                 Test Automation Engineering v2.0
//  Examen: 40 preguntas · 66 puntos · 43 para aprobar (65%) · 90 min
//  Idiomas: es  (en | fr | pt hacen fallback a es hasta traducirse)
// ============================================================

const notesTaeData = {

  // ─────────────────────────────────────────────────────────────
  //  ESPAÑOL
  // ─────────────────────────────────────────────────────────────
  es: {
    examOverview: [
      '40 preguntas de opción múltiple, 90 minutos, 66 puntos totales y 43 puntos para aprobar (65%).',
      'Las preguntas valen 1, 2 o 3 puntos según su nivel cognitivo: mira siempre la puntuación antes de invertir tiempo.',
      'Niveles K2 (comprender), K3 (aplicar) y K4 (analizar). Los capítulos 2, 4, 6 y 8 son K4: esperan análisis, no memoria.',
      'Prerrequisito: CTFL v4.0 (o anterior) y experiencia práctica real en automatización.',
      'Los capítulos 3 (arquitectura, 210 min) y 8 (mejora continua, 210 min) son los que más tiempo de estudio piden.',
      'Muchas preguntas son escenarios: primero identifica el problema real (mantenibilidad, flakiness, arquitectura, datos) y luego busca la opción que lo ataca.',
    ],
    emptyState: 'Selecciona un capítulo para ver los apuntes del syllabus CT-TAE v2.0.',
    emptyStateSub: 'Cada sección incluye los conceptos clave y un bloque "En el examen" con lo que más suele evaluarse.',
    examLabel: 'En el examen:',
    chapters: [
      // ══════════════════════════════════════════════════════════
      {
        id: 1,
        title: 'Cap. 1 — Introducción y objetivos de la automatización',
        subtitle: '45 min · K2 · ~3 preguntas',
        color: '#1d4ed8',
        sections: [
          {
            heading: 'Qué es (y qué no es) la automatización de pruebas',
            items: [
              'Automatizar pruebas es usar software para ejecutar o dar soporte a actividades de prueba: ejecución, comparación de resultados, preparación de datos, informes y monitorización.',
              'La automatización NO es una actividad de testing por sí misma: no diseña pruebas ni sustituye al pensamiento crítico ni a las pruebas exploratorias.',
              'El código de automatización es software real: se diseña, se revisa, se versiona y se mantiene con los mismos estándares que el código de producción.',
              'Se automatiza para obtener repetibilidad, feedback rápido y cobertura sostenida, no para "ahorrar testers".',
              'Términos clave: SUT (System Under Test), TAS (Test Automation Solution), TAA (Test Automation Architecture), TAF (Test Automation Framework), testware.',
            ],
            exam: 'Distingue TAA (el diseño), TAF (el entorno/framework reutilizable) y TAS (TAA + framework + testware ya implementado y desplegado).',
          },
          {
            heading: 'Ventajas, desventajas y límites',
            items: [
              'Ventajas: ejecuta más pruebas en menos tiempo, elimina el error humano en tareas repetitivas, permite pruebas imposibles a mano (carga, concurrencia), da feedback temprano en CI y libera a las personas para pruebas de mayor valor.',
              'Desventajas: coste inicial alto, coste de mantenimiento permanente, dependencia de herramientas y de habilidades de programación, riesgo de falsos negativos que erosionan la confianza.',
              'Límite fundamental: la automatización comprueba lo que se le dijo que comprobara. No detecta problemas que nadie previó ni evalúa usabilidad o experiencia de usuario.',
              'Automatizar una prueba mala solo consigue ejecutar más rápido una prueba mala.',
              'El ROI aparece cuando el ahorro acumulado por ejecución supera el coste de desarrollo + mantenimiento; una prueba que se ejecuta dos veces al año rara vez lo alcanza.',
            ],
            exam: 'Pregunta clásica: identificar cuál NO es un beneficio de automatizar. Suelen colar "encontrar más defectos nuevos" o "mejorar la calidad del producto por sí misma".',
          },
          {
            heading: 'La automatización a lo largo del SDLC',
            items: [
              'Modelos secuenciales: la automatización llega tarde, se centra en regresión de sistema y suele sufrir por requisitos ya congelados.',
              'Modelos iterativos/ágiles: la automatización acompaña a cada incremento; se necesita testware que soporte cambios frecuentes de la interfaz.',
              'DevOps y CI/CD: la automatización es el mecanismo de control de calidad de la pipeline; los tiempos de ejecución y la estabilidad pasan a ser requisitos duros.',
              'Shift-left: automatizar unitarias, de componente, de API y de contrato antes que la interfaz de usuario.',
              'Shift-right: monitorización, pruebas en producción, canary releases y observabilidad como complemento, no como sustituto.',
            ],
            exam: 'Relaciona modelo de ciclo de vida con el nivel de test que conviene automatizar primero y con la frecuencia de ejecución esperada.',
          },
          {
            heading: 'Impacto de la arquitectura del SUT en la elección de herramientas',
            items: [
              'La tecnología del SUT condiciona la herramienta: web, móvil nativo, escritorio, embebido, mainframe, API, colas de mensajes o sistemas distribuidos requieren capacidades distintas.',
              'Monolito: pocos puntos de integración pero entornos pesados y despliegues lentos. Microservicios: muchos interfaces, ideal para pruebas de API y de contrato.',
              'Sistemas con interfaces propietarias o sin identificadores estables obligan a wrappers/adaptadores propios o a reconocimiento por imagen (frágil).',
              'Si el SUT no expone puntos de control y observación, la automatización acabará dependiendo de la GUI, la capa más cara y frágil.',
              'La decisión de herramienta debe considerar también el entorno de despliegue: contenedores, cloud, dispositivos reales frente a emuladores.',
            ],
            exam: 'Ante un escenario, la respuesta correcta suele ser la que ataca el interfaz más estable disponible (API/servicio) en lugar de la GUI.',
          },
        ],
      },

      // ══════════════════════════════════════════════════════════
      {
        id: 2,
        title: 'Cap. 2 — Preparación para la automatización',
        subtitle: '180 min · K4 · capítulo con más peso analítico',
        color: '#0f766e',
        sections: [
          {
            heading: 'Factores del SUT que condicionan la automatización',
            items: [
              'Interfaces disponibles: GUI, API/REST, línea de comandos, base de datos, colas de mensajes, ficheros. Cuantos más interfaces estables, mejor.',
              'Estabilidad del SUT: si la interfaz cambia cada sprint, la automatización de GUI se convierte en deuda desde el día uno.',
              'Datos de prueba: disponibilidad, volumen, anonimización, restauración del estado inicial y aislamiento entre ejecuciones.',
              'Dependencias externas: servicios de terceros, pasarelas de pago, hardware. Se resuelven con stubs, mocks o virtualización de servicios.',
              'Tamaño y complejidad: sistemas heredados sin documentación exigen una fase de exploración técnica previa.',
            ],
            exam: 'K4: te darán un contexto y tendrás que decidir qué factor bloquea la automatización y qué medida lo resuelve.',
          },
          {
            heading: 'Diseño para la testabilidad (SUT testability)',
            items: [
              'Observabilidad: poder ver el estado interno — logs estructurados, endpoints de salud, trazas, eventos, códigos de error significativos.',
              'Controlabilidad: poder llevar el sistema a un estado concreto — APIs de setup, creación de datos por servicio, feature flags, inyección de configuración.',
              'Identificadores estables: atributos como data-testid o id propios para automatización, nunca XPaths posicionales dependientes del maquetado.',
              'Test hooks: puntos de enganche pensados para pruebas, acordados con desarrollo y desactivables en producción.',
              'La testabilidad se negocia con el equipo de desarrollo antes de escribir el primer script: es un requisito no funcional del producto.',
            ],
            exam: 'Observabilidad = ver lo que pasa dentro. Controlabilidad = provocar el estado que quieres. Es una distinción muy preguntada.',
          },
          {
            heading: 'Entornos y datos de prueba',
            items: [
              'El entorno de automatización debe ser reproducible: infraestructura como código, contenedores y versiones fijadas.',
              'Aislamiento: cada ejecución debe partir de un estado conocido; los tests que dependen del orden o de residuos previos son una fuente clásica de flakiness.',
              'Estrategias de datos: datos fijos (fixtures), generados, extraídos de producción anonimizados o creados vía API en el propio test.',
              'Los datos sensibles requieren anonimización o sintetización por cumplimiento legal (RGPD).',
              'Un entorno compartido con pruebas manuales o con otros equipos degrada la fiabilidad: conviene entorno dedicado o efímero.',
            ],
            exam: 'Si el escenario menciona resultados distintos en cada ejecución sin cambios en el código, sospecha del entorno o de los datos, no del script.',
          },
          {
            heading: 'Selección y evaluación de herramientas',
            items: [
              'Criterios técnicos: compatibilidad con la tecnología del SUT, soporte de los interfaces necesarios, integración con CI/CD, capacidades de informe, ejecución paralela y multiplataforma.',
              'Criterios organizativos: coste total (licencia, formación, mantenimiento), habilidades del equipo, soporte y comunidad, madurez, vendor lock-in y estrategia de salida.',
              'Comercial frente a open source: la comparación relevante es coste total de propiedad y encaje, no el precio de la licencia.',
              'Prueba de concepto (PoC) o piloto sobre un caso representativo antes de comprometerse: es la única evidencia fiable.',
              'Considerar el ecosistema completo: gestión de casos, reporting, gestión de datos, dispositivos, virtualización de servicios.',
            ],
            exam: 'La opción correcta casi nunca es "la herramienta más popular", sino la que encaja con la tecnología del SUT y las capacidades del equipo.',
          },
          {
            heading: 'Análisis coste-beneficio y expectativas',
            items: [
              'Estimar coste de creación, coste de mantenimiento por cambio y ahorro por ejecución para calcular el punto de equilibrio.',
              'Priorizar por riesgo, frecuencia de ejecución y estabilidad del área del SUT; no por facilidad de automatizar.',
              'Gestionar expectativas de dirección: la automatización no elimina defectos, no sustituye pruebas exploratorias y no da resultados el primer mes.',
              'Objetivos medibles y acordados desde el inicio (tiempo de feedback, cobertura de regresión, tasa de flakiness) evitan la decepción posterior.',
              'Malas métricas de partida — por ejemplo "porcentaje de casos automatizados" — incentivan automatizar lo fácil, no lo valioso.',
            ],
            exam: 'K4: elegir qué casos automatizar primero. Regla: alto riesgo + alta frecuencia de ejecución + zona estable del SUT.',
          },
        ],
      },

      // ══════════════════════════════════════════════════════════
      {
        id: 3,
        title: 'Cap. 3 — Arquitectura de automatización (gTAA)',
        subtitle: '210 min · K3 · el capítulo más extenso',
        color: '#7c3aed',
        sections: [
          {
            heading: 'La gTAA y sus capas',
            items: [
              'La gTAA (generic Test Automation Architecture) es un modelo de referencia en capas para diseñar una solución de automatización mantenible.',
              'Capa de generación de pruebas (Test Generation): da soporte al diseño manual o automático de casos de prueba.',
              'Capa de definición de pruebas (Test Definition): define casos, datos y librerías de forma independiente del SUT y de la herramienta.',
              'Capa de ejecución de pruebas (Test Execution): ejecuta, registra el log y compara resultados esperados y obtenidos.',
              'Capa de adaptación (Test Adaptation): conecta la solución con los interfaces reales del SUT (GUI, API, servicios, hardware) mediante adaptadores.',
              'Transversalmente: gestión de configuración, gestión del proyecto de automatización y reporting.',
            ],
            exam: 'Saber qué responsabilidad vive en cada capa es pregunta segura. Los adaptadores aíslan el cambio tecnológico del SUT.',
          },
          {
            heading: 'Enfoques de scripting',
            items: [
              'Lineal / capture-replay: rápido de crear, imposible de mantener; sirve solo para demos o pruebas de un solo uso.',
              'Estructurado: introduce control de flujo y funciones reutilizables; primer nivel de mantenibilidad.',
              'Data-driven: separa datos de la lógica; un mismo script cubre muchos casos cambiando la tabla de datos.',
              'Keyword-driven: separa además las acciones en palabras clave; permite que personas no programadoras definan casos.',
              'Process-driven / model-based: los casos se derivan de flujos de negocio o de un modelo formal del comportamiento.',
              'BDD: escenarios en lenguaje natural (Gherkin) vinculados a código; su valor real es la conversación y la comprensión compartida, no la sintaxis.',
            ],
            exam: 'Escenario típico: muchos casos iguales con datos distintos → data-driven. Testers de negocio que definen casos sin programar → keyword-driven.',
          },
          {
            heading: 'Principios de diseño aplicados al testware',
            items: [
              'Separación de responsabilidades: casos de prueba, datos, localizadores, acciones de negocio y utilidades técnicas viven en sitios distintos.',
              'DRY: la duplicación de lógica multiplica el coste de cada cambio del SUT.',
              'Abstracción por capas: el caso de prueba habla el lenguaje del negocio ("iniciar sesión"), no el de la herramienta ("click en #btn-submit").',
              'KISS y legibilidad: un test debe leerse como una especificación; la astucia técnica se paga en mantenimiento.',
              'Un test, un objetivo: aserciones claras y fallo con un mensaje que explique qué se esperaba y qué ocurrió.',
              'Sin dependencias entre tests y sin estado compartido: cada test se prepara y se limpia solo.',
            ],
            exam: 'Cuando el escenario habla de "cambió un botón y hubo que tocar 200 scripts", la respuesta es abstracción/POM y eliminación de duplicación.',
          },
          {
            heading: 'Patrones de diseño en automatización',
            items: [
              'Page Object Model: cada pantalla se encapsula en una clase que expone acciones de negocio y oculta los localizadores.',
              'Screenplay / Actor: modela actores, tareas y preguntas; escala mejor que POM en suites grandes y muy reutilizables.',
              'Facade y Adapter: ocultan APIs complejas o cambiantes tras una interfaz estable propia.',
              'Factory y Builder: crean datos y objetos de prueba con valores por defecto sensatos y variaciones explícitas.',
              'Wrappers sobre la herramienta: aislar la librería (driver, cliente HTTP) permite cambiarla sin reescribir la suite.',
              'Fluent interfaces para mejorar la legibilidad de los pasos encadenados.',
            ],
            exam: 'POM = mantenibilidad frente a cambios de interfaz. Adapter/Wrapper = independencia de la herramienta.',
          },
          {
            heading: 'Requisitos de calidad de la solución (TAS)',
            items: [
              'Mantenibilidad: el criterio dominante; determina el coste a lo largo de toda la vida de la suite.',
              'Fiabilidad: resultados deterministas; sincronización explícita en lugar de esperas fijas (sleep).',
              'Rendimiento: tiempo de ejecución compatible con la pipeline; paralelización y selección de pruebas.',
              'Portabilidad: ejecutable en local, en CI y en distintos entornos sin cambios de código.',
              'Seguridad: credenciales fuera del repositorio, en gestores de secretos; nunca datos reales sensibles en logs.',
              'Reusabilidad y escalabilidad: librerías compartidas, convenios de nombres y estructura por dominios.',
            ],
            exam: 'Ante flakiness por tiempos, la respuesta correcta es espera explícita basada en condición, nunca aumentar el sleep.',
          },
        ],
      },

      // ══════════════════════════════════════════════════════════
      {
        id: 4,
        title: 'Cap. 4 — Implementación de la automatización',
        subtitle: '150 min · K4',
        color: '#b45309',
        sections: [
          {
            heading: 'Proyecto piloto',
            items: [
              'El piloto valida herramienta, arquitectura y proceso sobre un alcance pequeño, representativo y con valor real.',
              'Debe tener objetivos medibles, duración acotada y criterios de éxito definidos antes de empezar.',
              'Un buen piloto entrega también la infraestructura mínima: repositorio, integración con CI, informes y convenciones.',
              'Al terminar se decide con datos: continuar, ajustar la arquitectura o cambiar de herramienta.',
              'Elegir un área estable y conocida evita confundir problemas del SUT con problemas de la automatización.',
            ],
            exam: 'El piloto no busca cobertura, busca evidencia. Objetivos y criterios de salida definidos son la clave.',
          },
          {
            heading: 'Despliegue, riesgos y contingencias',
            items: [
              'Despliegue incremental por áreas o equipos; el "big bang" concentra todos los riesgos en un punto.',
              'Riesgos habituales: expectativas irreales, falta de habilidades, entorno inestable, mantenimiento no presupuestado, dependencia de una sola persona.',
              'Contingencias: formación y pairing, documentación, propiedad compartida del código, revisión por pares, presupuesto explícito de mantenimiento.',
              'Gestión del cambio: el equipo debe adoptar la suite; una suite que solo entiende su autor muere con su marcha.',
              'Definir desde el principio quién arregla un test roto y en qué plazo — sin eso, la suite se ignora en semanas.',
            ],
            exam: 'La causa más citada de fracaso no es técnica: expectativas mal gestionadas y mantenimiento sin presupuesto.',
          },
          {
            heading: 'Mantenibilidad del código de automatización',
            items: [
              'Aplicar al testware las prácticas de ingeniería: control de versiones, revisión de código, estándares, análisis estático y refactorización periódica.',
              'Convenciones de nombres consistentes y estructura de carpetas por dominio funcional, no por tipo de fichero.',
              'Documentar el "por qué" (decisiones de arquitectura, workarounds), no el "qué" que ya dice el código.',
              'Evitar la duplicación de localizadores y de datos; centralizar en un único punto de cambio.',
              'Medir y vigilar la deuda técnica del testware igual que la del producto.',
            ],
            exam: 'K4: dado un fragmento o descripción de una suite, identificar qué práctica falta para reducir el coste de mantenimiento.',
          },
          {
            heading: 'Tratamiento del flakiness',
            items: [
              'Un test inestable (flaky) es el que pasa y falla sin cambios en el SUT; destruye la confianza más rápido que un fallo real.',
              'Causas frecuentes: sincronización, datos compartidos, dependencias entre tests, orden de ejecución, entorno y servicios externos.',
              'Medidas: esperas explícitas por condición, aislamiento de datos, reintentos controlados y trazados, cuarentena temporal con fecha límite.',
              'Reintentar sin investigar oculta defectos reales del producto: el reintento es una medida temporal, no la solución.',
              'Medir la tasa de flakiness por test y tratarla como un defecto con prioridad, no como ruido aceptable.',
            ],
            exam: 'Cuarentena + análisis de causa raíz es la respuesta correcta; "aumentar el número de reintentos" casi nunca lo es.',
          },
        ],
      },

      // ══════════════════════════════════════════════════════════
      {
        id: 5,
        title: 'Cap. 5 — Estrategias de implementación y despliegue',
        subtitle: '90 min · K3',
        color: '#be123c',
        sections: [
          {
            heading: 'Integración en CI/CD',
            items: [
              'La pipeline organiza las pruebas por velocidad: unitarias y de componente en cada commit; integración/API después; E2E y no funcionales en etapas más lentas o nocturnas.',
              'Criterios de entrada/salida (quality gates) que detienen la promoción de un artefacto cuando fallan pruebas relevantes.',
              'Feedback rápido: si la primera etapa tarda más de unos minutos, los desarrolladores dejan de esperarla.',
              'Ejecución en paralelo, sharding y selección de pruebas por impacto para mantener los tiempos.',
              'Los resultados deben publicarse de forma automática y accesible: informes, artefactos, capturas y logs asociados a cada ejecución.',
            ],
            exam: 'Ordenar etapas por coste y velocidad es pregunta típica: lo barato y rápido primero, lo caro y lento después.',
          },
          {
            heading: 'Automatización por niveles de prueba',
            items: [
              'Pirámide de pruebas: muchas unitarias, menos de integración/API, pocas E2E de interfaz.',
              'El antipatrón "cono de helado" (mayoría de E2E) produce suites lentas, frágiles y caras.',
              'Cada nivel responde una pregunta distinta; duplicar la misma comprobación en varios niveles es desperdicio.',
              'Las pruebas de API y de contrato dan la mejor relación valor/coste en arquitecturas de microservicios.',
              'Las pruebas de interfaz se reservan para flujos críticos de negocio de extremo a extremo.',
            ],
            exam: 'Si la suite E2E es enorme y lenta, la respuesta correcta es bajar comprobaciones de nivel, no comprar más máquinas.',
          },
          {
            heading: 'Gestión de la configuración del testware',
            items: [
              'El testware se versiona junto al código del producto o en un repositorio con trazabilidad clara de versiones compatibles.',
              'Ramas, etiquetas y artefactos versionados permiten reproducir una ejecución antigua exactamente.',
              'Configuración por entorno externalizada (variables, ficheros de configuración), nunca embebida en los scripts.',
              'Gestión de dependencias con versiones fijadas para evitar que una actualización silenciosa rompa la suite.',
              'Los datos y los scripts deben mantenerse sincronizados con la versión del SUT que prueban.',
            ],
            exam: 'Trazabilidad: versión del SUT ↔ versión del testware ↔ resultados de la ejecución.',
          },
          {
            heading: 'Dependencias, stubs, mocks y contract testing',
            items: [
              'Stub: devuelve respuestas predefinidas. Mock: además verifica las interacciones esperadas. Virtualización de servicios: simula un servicio completo con comportamiento y latencia.',
              'Sustituir dependencias externas hace las pruebas deterministas, rápidas y ejecutables sin terceros.',
              'Riesgo: el doble de prueba puede divergir del servicio real y ocultar incompatibilidades.',
              'Contract testing (dirigido por el consumidor) verifica que proveedor y consumidor comparten el mismo contrato sin levantar todo el sistema.',
              'Los contratos se ejecutan en la pipeline de ambos lados: rompe quien cambia el contrato, no quien lo consume.',
            ],
            exam: 'Microservicios con equipos independientes → contract testing. Servicio de terceros caro o inestable → virtualización.',
          },
        ],
      },

      // ══════════════════════════════════════════════════════════
      {
        id: 6,
        title: 'Cap. 6 — Informes y métricas',
        subtitle: '150 min · K4',
        color: '#0369a1',
        sections: [
          {
            heading: 'Recogida de datos durante la ejecución',
            items: [
              'Registrar por ejecución: identificador, versión del SUT, entorno, datos usados, duración, resultado y evidencias.',
              'Evidencias útiles ante fallo: log estructurado, captura de pantalla, vídeo o traza, petición y respuesta en pruebas de API.',
              'Niveles de log adecuados: demasiado log oculta la señal, muy poco impide diagnosticar.',
              'La recogida debe ser automática y uniforme: si depende de que alguien la active, no existe.',
              'Nunca registrar credenciales ni datos personales en claro.',
            ],
            exam: 'Un fallo sin evidencia suficiente para diagnosticarlo cuesta más que el propio defecto: la trazabilidad es parte del diseño.',
          },
          {
            heading: 'Métricas de automatización',
            items: [
              'De progreso: número de casos automatizados, cobertura de requisitos o de riesgos cubierta por la suite.',
              'De calidad de la suite: tasa de fallos falsos, tasa de flakiness, tiempo medio de reparación de un test roto.',
              'De eficiencia: duración total y por etapa, tiempo hasta el primer feedback, coste por ejecución.',
              'De eficacia: defectos detectados por la suite, defectos escapados a producción, cobertura de código o de ramas cuando aplica.',
              'Métricas vanidosas a evitar: "porcentaje de casos automatizados" o "número de scripts" sin relación con riesgo ni con valor.',
            ],
            exam: 'K4: elegir la métrica que responde a la pregunta del interesado. Dirección quiere valor y riesgo; el equipo quiere estabilidad y tiempos.',
          },
          {
            heading: 'Análisis de fallos y de logs',
            items: [
              'Triaje: clasificar cada fallo como defecto del SUT, defecto del test, problema de entorno, problema de datos o inestabilidad.',
              'El análisis de causa raíz evita el parche repetido; sin él, la suite acumula workarounds.',
              'Agrupar fallos con la misma causa reduce drásticamente el trabajo de análisis en suites grandes.',
              'Técnicas asistidas por IA/ML: agrupación automática de fallos similares, detección de anomalías en los logs y priorización de pruebas.',
              'La IA sugiere; la decisión y la responsabilidad siguen siendo del ingeniero de automatización.',
            ],
            exam: 'Recuerda el uso de IA/ML en el análisis de logs: aparece explícitamente en el syllabus v2.0.',
          },
          {
            heading: 'Comunicación con los interesados',
            items: [
              'Informe adaptado a la audiencia: dirección quiere tendencia y riesgo; el equipo quiere detalle y evidencias.',
              'Dashboards con tendencia temporal, no solo la foto de la última ejecución.',
              'Publicación automática tras cada ejecución en el canal donde la gente ya trabaja.',
              'Un informe debe permitir responder: ¿podemos liberar? ¿qué riesgo asumimos? ¿qué está degradándose?',
              'Los gráficos deben ser honestos: incluir contexto (versión, alcance, entorno) y no ocultar pruebas excluidas o en cuarentena.',
            ],
            exam: 'La opción correcta es la que ajusta el contenido y el nivel de detalle al destinatario del informe.',
          },
        ],
      },

      // ══════════════════════════════════════════════════════════
      {
        id: 7,
        title: 'Cap. 7 — Verificación de la solución (TAS)',
        subtitle: '135 min · K3',
        color: '#4d7c0f',
        sections: [
          {
            heading: 'Verificar el entorno y la infraestructura',
            items: [
              'Antes de confiar en los resultados hay que verificar la propia solución de automatización: entorno, herramientas, versiones y conectividad.',
              'Comprobaciones de arranque (smoke de la infraestructura): SUT accesible, servicios levantados, datos base cargados, credenciales válidas.',
              'Verificar que la instalación y configuración se reproducen desde cero, no solo en la máquina donde funcionó.',
              'Los cambios de versión de navegador, driver, SO o dependencias son causa habitual de fallos masivos.',
              'Un fallo del entorno debe distinguirse del fallo del SUT en el informe: no son el mismo problema.',
            ],
            exam: 'Si toda la suite falla a la vez, la primera hipótesis es entorno o configuración, no un defecto del producto.',
          },
          {
            heading: 'Verificar el comportamiento de los tests',
            items: [
              'Verificar que un test falla cuando debe fallar: una prueba que nunca falla puede no estar comprobando nada.',
              'Falso positivo (falsa alarma): el test falla sin defecto real. Falso negativo: el test pasa habiendo defecto.',
              'Ejecuciones en seco (dry run), pruebas del propio testware y mutación controlada del SUT para validar la capacidad de detección.',
              'Revisar que las aserciones comprueban el resultado esperado y no un efecto colateral trivial.',
              'Comprobar el comportamiento en ejecución paralela y en entornos distintos antes de darlo por válido.',
            ],
            exam: 'Distinción falso positivo / falso negativo: se pregunta con frecuencia y con enunciados enrevesados.',
          },
          {
            heading: 'Análisis estático y revisión del testware',
            items: [
              'Aplicar linters, análisis estático y métricas de complejidad al código de automatización.',
              'Revisión por pares de los scripts, con la misma exigencia que el código de producción.',
              'Detectar código muerto, duplicado, esperas fijas y aserciones ausentes o demasiado débiles.',
              'Ejecutar el análisis en la pipeline para que la calidad del testware no dependa de la disciplina individual.',
              'Cobertura de la propia suite: qué requisitos o riesgos quedan sin cubrir tras el análisis.',
            ],
            exam: 'Verificar la TAS incluye analizar el código de automatización, no solo ejecutar los tests y mirar el resultado.',
          },
        ],
      },

      // ══════════════════════════════════════════════════════════
      {
        id: 8,
        title: 'Cap. 8 — Mejora continua',
        subtitle: '210 min · K4 · máximo tiempo de estudio',
        color: '#9333ea',
        sections: [
          {
            heading: 'Identificar oportunidades de mejora',
            items: [
              'Las mejoras se identifican con datos: métricas de duración, flakiness, fallos por causa y coste de mantenimiento.',
              'Fuentes de mejora: retrospectivas, análisis de defectos escapados, revisión de la suite y feedback de los desarrolladores.',
              'Priorizar por impacto: primero lo que bloquea la pipeline o lo que consume más tiempo de análisis.',
              'La mejora continua es una actividad planificada con tiempo asignado, no un hueco entre sprints.',
              'Cada cambio de mejora debe poder medirse antes y después para saber si funcionó.',
            ],
            exam: 'K4: dado un conjunto de métricas, decidir qué mejora aporta más y por qué.',
          },
          {
            heading: 'Mejorar los casos de prueba automatizados',
            items: [
              'Eliminar casos redundantes, obsoletos o que nunca han detectado nada relevante.',
              'Reforzar aserciones débiles y dividir tests que comprueban demasiadas cosas a la vez.',
              'Reducir el tiempo de ejecución: preparar estado por API en lugar de por interfaz, evitar pasos innecesarios, reutilizar sesiones.',
              'Revisar la cobertura frente a los riesgos actuales del producto, no frente a los de hace dos años.',
              'Borrar tests también es mejorar: una suite más pequeña y fiable vale más que una grande e ignorada.',
            ],
            exam: 'Prepara el estado por la vía más barata y prueba por la interfaz que realmente quieres validar.',
          },
          {
            heading: 'Mejorar la arquitectura y el código',
            items: [
              'Refactorizar hacia capas y patrones cuando el coste de cada cambio del SUT se dispara.',
              'Consolidar librerías y utilidades duplicadas entre equipos en componentes compartidos y versionados.',
              'Actualizar herramientas y dependencias de forma planificada: el retraso acumulado convierte la actualización en un proyecto.',
              'Migrar o sustituir herramientas cuando dejan de encajar; planificar la coexistencia temporal de ambas soluciones.',
              'Reestructurar el testware para permitir paralelización y ejecución selectiva.',
            ],
            exam: 'Consolidar automatización dispersa entre equipos es un tema explícito del capítulo 8.',
          },
          {
            heading: 'Ampliar el alcance de la automatización',
            items: [
              'Usar herramientas para tareas más allá de la ejecución: generación de datos, preparación de entornos, monitorización, análisis de resultados.',
              'Automatizar la gestión del propio proceso: creación de defectos, publicación de informes, etiquetado de ejecuciones.',
              'Incorporar nuevos tipos de prueba: rendimiento, accesibilidad, seguridad básica, pruebas de contrato.',
              'Extender la automatización a nuevos niveles o áreas solo cuando la base existente es estable.',
              'Compartir conocimiento y estándares entre equipos para que la mejora sea organizativa y no local.',
            ],
            exam: 'La automatización de soporte (datos, entornos, informes) suele dar más ahorro que añadir más scripts de ejecución.',
          },
        ],
      },
    ],
  },
  en: {
    "examOverview": [
      "40 multiple-choice questions, 90 minutes, 66 points in total and 43 points to pass (65%).",
      "Questions are worth 1, 2 or 3 points depending on their cognitive level: always check the points before spending time.",
      "Levels K2 (understand), K3 (apply) and K4 (analyse). Chapters 2, 4, 6 and 8 are K4: they expect analysis, not memory.",
      "Prerequisite: CTFL v4.0 (or earlier) and real hands-on experience in automation.",
      "Chapters 3 (architecture, 210 min) and 8 (continuous improvement, 210 min) need the most study time.",
      "Many questions are scenarios: first identify the real problem (maintainability, flakiness, architecture, data) and then look for the option that tackles it."
    ],
    "emptyState": "Pick a chapter to see the CT-TAE v2.0 syllabus notes.",
    "emptyStateSub": "Each section includes the key concepts and an \"In the exam\" block with what usually gets tested.",
    "examLabel": "In the exam:",
    "chapters": [
      {
        "id": 1,
        "title": "Ch. 1 — Introduction and objectives of test automation",
        "subtitle": "45 min · K2 · ~3 questions",
        "color": "#1d4ed8",
        "sections": [
          {
            "heading": "What test automation is (and is not)",
            "items": [
              "Test automation means using software to run or support test activities: execution, result comparison, data preparation, reporting and monitoring.",
              "Automation is NOT a testing activity in itself: it does not design tests or replace critical thinking and exploratory testing.",
              "Automation code is real software: it is designed, reviewed, versioned and maintained to the same standards as production code.",
              "You automate to get repeatability, fast feedback and sustained coverage, not to \"save testers\".",
              "Key terms: SUT (System Under Test), TAS (Test Automation Solution), TAA (Test Automation Architecture), TAF (Test Automation Framework), testware."
            ],
            "exam": "Tell TAA (the design), TAF (the reusable environment/framework) and TAS (TAA + framework + testware already implemented and deployed) apart."
          },
          {
            "heading": "Advantages, disadvantages and limits",
            "items": [
              "Advantages: runs more tests in less time, removes human error in repetitive tasks, enables tests impossible by hand (load, concurrency), gives early feedback in CI and frees people for higher-value testing.",
              "Disadvantages: high initial cost, permanent maintenance cost, dependence on tools and programming skills, risk of false negatives that erode trust.",
              "Fundamental limit: automation checks what it was told to check. It does not detect problems nobody foresaw and does not evaluate usability or user experience.",
              "Automating a bad test only runs a bad test faster.",
              "ROI appears when the savings accumulated per run exceed development + maintenance cost; a test run twice a year rarely gets there."
            ],
            "exam": "Classic question: identify which one is NOT a benefit of automation. Expect distractors like \"finding more new defects\" or \"improving product quality by itself\"."
          },
          {
            "heading": "Automation across the SDLC",
            "items": [
              "Sequential models: automation arrives late, focuses on system regression and often suffers from requirements that are already frozen.",
              "Iterative/agile models: automation follows every increment; you need testware that copes with frequent interface changes.",
              "DevOps and CI/CD: automation is the pipeline's quality control mechanism; execution time and stability become hard requirements.",
              "Shift-left: automate unit, component, API and contract tests before the user interface.",
              "Shift-right: monitoring, testing in production, canary releases and observability as a complement, not a substitute."
            ],
            "exam": "Link the lifecycle model with the test level worth automating first and with the expected run frequency."
          },
          {
            "heading": "Impact of the SUT architecture on tool choice",
            "items": [
              "The SUT technology drives the tool: web, native mobile, desktop, embedded, mainframe, API, message queues or distributed systems need different capabilities.",
              "Monolith: few integration points but heavy environments and slow deployments. Microservices: many interfaces, ideal for API and contract testing.",
              "Systems with proprietary interfaces or no stable identifiers force you into custom wrappers/adapters or image recognition (fragile).",
              "If the SUT exposes no control and observation points, automation will end up depending on the GUI, the most expensive and fragile layer.",
              "The tool decision must also consider the deployment environment: containers, cloud, real devices versus emulators."
            ],
            "exam": "In a scenario, the right answer is usually the one that targets the most stable interface available (API/service) rather than the GUI."
          }
        ]
      },
      {
        "id": 2,
        "title": "Ch. 2 — Preparing for test automation",
        "subtitle": "180 min · K4 · the most analytical chapter",
        "color": "#0f766e",
        "sections": [
          {
            "heading": "SUT factors that shape automation",
            "items": [
              "Available interfaces: GUI, API/REST, command line, database, message queues, files. The more stable interfaces, the better.",
              "SUT stability: if the interface changes every sprint, GUI automation becomes debt from day one.",
              "Test data: availability, volume, anonymisation, restoring the initial state and isolation between runs.",
              "External dependencies: third-party services, payment gateways, hardware. Solved with stubs, mocks or service virtualisation.",
              "Size and complexity: undocumented legacy systems require a prior technical exploration phase."
            ],
            "exam": "K4: you will get a context and must decide which factor blocks automation and which measure solves it."
          },
          {
            "heading": "Design for testability (SUT testability)",
            "items": [
              "Observability: being able to see the internal state — structured logs, health endpoints, traces, events, meaningful error codes.",
              "Controllability: being able to put the system into a specific state — setup APIs, data creation via services, feature flags, configuration injection.",
              "Stable identifiers: attributes such as data-testid or dedicated ids for automation, never positional XPaths tied to the layout.",
              "Test hooks: entry points designed for testing, agreed with development and disabled in production.",
              "Testability is negotiated with the development team before the first script is written: it is a non-functional requirement of the product."
            ],
            "exam": "Observability = see what happens inside. Controllability = cause the state you want. A very frequently tested distinction."
          },
          {
            "heading": "Test environments and data",
            "items": [
              "The automation environment must be reproducible: infrastructure as code, containers and pinned versions.",
              "Isolation: every run must start from a known state; tests that depend on order or on leftovers are a classic source of flakiness.",
              "Data strategies: fixed data (fixtures), generated data, anonymised production extracts or data created via API inside the test itself.",
              "Sensitive data needs anonymisation or synthetic data for legal compliance (GDPR).",
              "An environment shared with manual testing or other teams degrades reliability: a dedicated or ephemeral environment is better."
            ],
            "exam": "If the scenario mentions different results on every run with no code changes, suspect the environment or the data, not the script."
          },
          {
            "heading": "Tool selection and evaluation",
            "items": [
              "Technical criteria: compatibility with the SUT technology, support for the required interfaces, CI/CD integration, reporting, parallel and cross-platform execution.",
              "Organisational criteria: total cost (licence, training, maintenance), team skills, support and community, maturity, vendor lock-in and exit strategy.",
              "Commercial versus open source: the relevant comparison is total cost of ownership and fit, not the licence price.",
              "A proof of concept (PoC) or pilot on a representative case before committing: it is the only reliable evidence.",
              "Consider the whole ecosystem: test case management, reporting, data management, devices, service virtualisation."
            ],
            "exam": "The right option is almost never \"the most popular tool\" but the one that fits the SUT technology and the team's skills."
          },
          {
            "heading": "Cost-benefit analysis and expectations",
            "items": [
              "Estimate creation cost, maintenance cost per change and savings per run to work out the break-even point.",
              "Prioritise by risk, run frequency and stability of the SUT area; not by how easy it is to automate.",
              "Manage management's expectations: automation does not remove defects, does not replace exploratory testing and does not pay off in the first month.",
              "Measurable objectives agreed from the start (feedback time, regression coverage, flakiness rate) prevent disappointment later.",
              "Bad starting metrics — for example \"percentage of automated test cases\" — reward automating what is easy, not what is valuable."
            ],
            "exam": "K4: choose which cases to automate first. Rule: high risk + high run frequency + stable area of the SUT."
          }
        ]
      },
      {
        "id": 3,
        "title": "Ch. 3 — Test automation architecture (gTAA)",
        "subtitle": "210 min · K3 · the longest chapter",
        "color": "#7c3aed",
        "sections": [
          {
            "heading": "The gTAA and its layers",
            "items": [
              "The gTAA (generic Test Automation Architecture) is a layered reference model for designing a maintainable automation solution.",
              "Test generation layer: supports the manual or automatic design of test cases.",
              "Test definition layer: defines cases, data and libraries independently of the SUT and the tool.",
              "Test execution layer: runs the tests, logs and compares expected and actual results.",
              "Test adaptation layer: connects the solution to the real SUT interfaces (GUI, API, services, hardware) through adapters.",
              "Across all layers: configuration management, automation project management and reporting."
            ],
            "exam": "Knowing which responsibility lives in each layer is a sure question. Adapters isolate the SUT's technology changes."
          },
          {
            "heading": "Scripting approaches",
            "items": [
              "Linear / capture-replay: quick to create, impossible to maintain; only useful for demos or one-off tests.",
              "Structured: adds control flow and reusable functions; the first level of maintainability.",
              "Data-driven: separates data from logic; one script covers many cases by changing the data table.",
              "Keyword-driven: also separates actions into keywords; lets non-programmers define test cases.",
              "Process-driven / model-based: cases are derived from business flows or from a formal model of the behaviour.",
              "BDD: natural-language scenarios (Gherkin) linked to code; its real value is the conversation and shared understanding, not the syntax."
            ],
            "exam": "Typical scenario: many identical cases with different data → data-driven. Business testers defining cases without programming → keyword-driven."
          },
          {
            "heading": "Design principles applied to testware",
            "items": [
              "Separation of concerns: test cases, data, locators, business actions and technical utilities live in different places.",
              "DRY: duplicated logic multiplies the cost of every SUT change.",
              "Layered abstraction: the test case speaks the business language (\"log in\"), not the tool's (\"click #btn-submit\").",
              "KISS and readability: a test should read like a specification; technical cleverness is paid for in maintenance.",
              "One test, one goal: clear assertions and a failure message that explains what was expected and what happened.",
              "No dependencies between tests and no shared state: each test sets itself up and cleans up after itself."
            ],
            "exam": "When the scenario says \"a button changed and 200 scripts had to be edited\", the answer is abstraction/POM and removing duplication."
          },
          {
            "heading": "Design patterns in automation",
            "items": [
              "Page Object Model: each screen is wrapped in a class that exposes business actions and hides the locators.",
              "Screenplay / Actor: models actors, tasks and questions; scales better than POM in large, highly reusable suites.",
              "Facade and Adapter: hide complex or changing APIs behind a stable interface of your own.",
              "Factory and Builder: create test data and objects with sensible defaults and explicit variations.",
              "Wrappers around the tool: isolating the library (driver, HTTP client) lets you replace it without rewriting the suite.",
              "Fluent interfaces to make chained steps easier to read."
            ],
            "exam": "POM = maintainability against interface changes. Adapter/Wrapper = independence from the tool."
          },
          {
            "heading": "Quality requirements of the solution (TAS)",
            "items": [
              "Maintainability: the dominant criterion; it determines the cost over the whole life of the suite.",
              "Reliability: deterministic results; explicit synchronisation instead of fixed waits (sleep).",
              "Performance: execution time compatible with the pipeline; parallelisation and test selection.",
              "Portability: runs locally, in CI and in different environments without code changes.",
              "Security: credentials kept out of the repository, in secret managers; never real sensitive data in logs.",
              "Reusability and scalability: shared libraries, naming conventions and a domain-based structure."
            ],
            "exam": "For timing-related flakiness, the right answer is a condition-based explicit wait, never a longer sleep."
          }
        ]
      },
      {
        "id": 4,
        "title": "Ch. 4 — Implementing test automation",
        "subtitle": "150 min · K4",
        "color": "#b45309",
        "sections": [
          {
            "heading": "Pilot project",
            "items": [
              "The pilot validates tool, architecture and process on a small, representative scope with real value.",
              "It must have measurable objectives, a limited duration and success criteria defined before it starts.",
              "A good pilot also delivers the minimum infrastructure: repository, CI integration, reporting and conventions.",
              "At the end you decide with data: continue, adjust the architecture or change tool.",
              "Choosing a stable, well-known area avoids confusing SUT problems with automation problems."
            ],
            "exam": "The pilot is not after coverage, it is after evidence. Defined objectives and exit criteria are the key."
          },
          {
            "heading": "Deployment, risks and contingencies",
            "items": [
              "Incremental deployment by area or team; a \"big bang\" concentrates every risk in one point.",
              "Common risks: unrealistic expectations, lack of skills, unstable environment, unbudgeted maintenance, dependence on a single person.",
              "Contingencies: training and pairing, documentation, shared code ownership, peer review, an explicit maintenance budget.",
              "Change management: the team must adopt the suite; a suite only its author understands dies when they leave.",
              "Define from the start who fixes a broken test and how fast — without that, the suite gets ignored within weeks."
            ],
            "exam": "The most cited cause of failure is not technical: badly managed expectations and unbudgeted maintenance."
          },
          {
            "heading": "Maintainability of automation code",
            "items": [
              "Apply engineering practices to testware: version control, code review, standards, static analysis and regular refactoring.",
              "Consistent naming conventions and a folder structure by functional domain, not by file type.",
              "Document the \"why\" (architecture decisions, workarounds), not the \"what\" the code already says.",
              "Avoid duplicated locators and data; centralise them in a single point of change.",
              "Measure and watch testware technical debt just like product debt."
            ],
            "exam": "K4: given a snippet or a description of a suite, identify which practice is missing to cut maintenance cost."
          },
          {
            "heading": "Dealing with flakiness",
            "items": [
              "A flaky test passes and fails with no change in the SUT; it destroys trust faster than a real failure.",
              "Frequent causes: synchronisation, shared data, dependencies between tests, execution order, environment and external services.",
              "Measures: explicit condition-based waits, data isolation, controlled and logged retries, temporary quarantine with a deadline.",
              "Retrying without investigating hides real product defects: retries are a temporary measure, not the solution.",
              "Measure the flakiness rate per test and treat it as a prioritised defect, not as acceptable noise."
            ],
            "exam": "Quarantine + root-cause analysis is the right answer; \"increase the number of retries\" almost never is."
          }
        ]
      },
      {
        "id": 5,
        "title": "Ch. 5 — Implementation and deployment strategies",
        "subtitle": "90 min · K3",
        "color": "#be123c",
        "sections": [
          {
            "heading": "Integration in CI/CD",
            "items": [
              "The pipeline orders tests by speed: unit and component tests on every commit; integration/API afterwards; E2E and non-functional tests in slower or nightly stages.",
              "Entry/exit criteria (quality gates) that stop an artefact from being promoted when relevant tests fail.",
              "Fast feedback: if the first stage takes more than a few minutes, developers stop waiting for it.",
              "Parallel execution, sharding and impact-based test selection to keep times under control.",
              "Results must be published automatically and accessibly: reports, artefacts, screenshots and logs linked to each run."
            ],
            "exam": "Ordering stages by cost and speed is a typical question: cheap and fast first, expensive and slow later."
          },
          {
            "heading": "Automation by test level",
            "items": [
              "Test pyramid: many unit tests, fewer integration/API tests, few E2E UI tests.",
              "The \"ice-cream cone\" anti-pattern (mostly E2E) produces slow, fragile and expensive suites.",
              "Each level answers a different question; repeating the same check at several levels is waste.",
              "API and contract tests give the best value/cost ratio in microservice architectures.",
              "UI tests are kept for critical end-to-end business flows."
            ],
            "exam": "If the E2E suite is huge and slow, the right answer is to push checks down a level, not to buy more machines."
          },
          {
            "heading": "Testware configuration management",
            "items": [
              "Testware is versioned alongside the product code or in a repository with clear traceability of compatible versions.",
              "Branches, tags and versioned artefacts let you reproduce an old run exactly.",
              "Per-environment configuration is externalised (variables, configuration files), never embedded in scripts.",
              "Dependency management with pinned versions so that a silent update does not break the suite.",
              "Data and scripts must stay in sync with the SUT version they test."
            ],
            "exam": "Traceability: SUT version ↔ testware version ↔ run results."
          },
          {
            "heading": "Dependencies, stubs, mocks and contract testing",
            "items": [
              "Stub: returns predefined responses. Mock: also verifies the expected interactions. Service virtualisation: simulates a whole service with behaviour and latency.",
              "Replacing external dependencies makes tests deterministic, fast and runnable without third parties.",
              "Risk: the test double can drift from the real service and hide incompatibilities.",
              "Contract testing (consumer-driven) checks that provider and consumer share the same contract without spinning up the whole system.",
              "Contracts run in both sides' pipelines: whoever changes the contract breaks, not whoever consumes it."
            ],
            "exam": "Microservices with independent teams → contract testing. Expensive or unstable third-party service → virtualisation."
          }
        ]
      },
      {
        "id": 6,
        "title": "Ch. 6 — Reporting and metrics",
        "subtitle": "150 min · K4",
        "color": "#0369a1",
        "sections": [
          {
            "heading": "Collecting data during execution",
            "items": [
              "Log per run: identifier, SUT version, environment, data used, duration, result and evidence.",
              "Useful evidence on failure: structured log, screenshot, video or trace, request and response in API tests.",
              "Appropriate log levels: too much logging hides the signal, too little makes diagnosis impossible.",
              "Collection must be automatic and uniform: if it depends on someone switching it on, it does not exist.",
              "Never log credentials or personal data in plain text."
            ],
            "exam": "A failure without enough evidence to diagnose it costs more than the defect itself: traceability is part of the design."
          },
          {
            "heading": "Automation metrics",
            "items": [
              "Progress: number of automated cases, requirement or risk coverage achieved by the suite.",
              "Suite quality: false failure rate, flakiness rate, mean time to repair a broken test.",
              "Efficiency: total and per-stage duration, time to first feedback, cost per run.",
              "Effectiveness: defects found by the suite, defects escaped to production, code or branch coverage where it applies.",
              "Vanity metrics to avoid: \"percentage of automated cases\" or \"number of scripts\" with no link to risk or value."
            ],
            "exam": "K4: choose the metric that answers the stakeholder's question. Management wants value and risk; the team wants stability and times."
          },
          {
            "heading": "Failure and log analysis",
            "items": [
              "Triage: classify each failure as an SUT defect, a test defect, an environment problem, a data problem or instability.",
              "Root-cause analysis avoids repeated patching; without it the suite piles up workarounds.",
              "Grouping failures with the same cause drastically cuts the analysis work in large suites.",
              "AI/ML-assisted techniques: automatic grouping of similar failures, anomaly detection in logs and test prioritisation.",
              "AI suggests; the decision and the responsibility remain with the automation engineer."
            ],
            "exam": "Remember the use of AI/ML in log analysis: it appears explicitly in the v2.0 syllabus."
          },
          {
            "heading": "Communicating with stakeholders",
            "items": [
              "A report adapted to the audience: management wants trends and risk; the team wants detail and evidence.",
              "Dashboards with a time trend, not just a snapshot of the last run.",
              "Automatic publication after each run in the channel where people already work.",
              "A report must let you answer: can we release? What risk are we taking? What is degrading?",
              "Charts must be honest: include context (version, scope, environment) and do not hide excluded or quarantined tests."
            ],
            "exam": "The right option is the one that matches content and level of detail to the report's audience."
          }
        ]
      },
      {
        "id": 7,
        "title": "Ch. 7 — Verifying the test automation solution (TAS)",
        "subtitle": "135 min · K3",
        "color": "#4d7c0f",
        "sections": [
          {
            "heading": "Verifying the environment and infrastructure",
            "items": [
              "Before trusting the results you have to verify the automation solution itself: environment, tools, versions and connectivity.",
              "Start-up checks (infrastructure smoke): SUT reachable, services up, base data loaded, valid credentials.",
              "Check that installation and configuration can be reproduced from scratch, not only on the machine where it worked.",
              "Browser, driver, OS or dependency version changes are a common cause of mass failures.",
              "An environment failure must be told apart from an SUT failure in the report: they are not the same problem."
            ],
            "exam": "If the whole suite fails at once, the first hypothesis is environment or configuration, not a product defect."
          },
          {
            "heading": "Verifying test behaviour",
            "items": [
              "Check that a test fails when it should fail: a test that never fails may not be checking anything.",
              "False positive (false alarm): the test fails with no real defect. False negative: the test passes although there is a defect.",
              "Dry runs, tests of the testware itself and controlled mutation of the SUT to validate detection capability.",
              "Review that assertions check the expected result and not a trivial side effect.",
              "Check behaviour in parallel execution and in different environments before accepting it as valid."
            ],
            "exam": "False positive / false negative distinction: asked often and with convoluted wording."
          },
          {
            "heading": "Static analysis and testware review",
            "items": [
              "Apply linters, static analysis and complexity metrics to the automation code.",
              "Peer review of scripts, with the same rigour as production code.",
              "Detect dead or duplicated code, fixed waits and missing or overly weak assertions.",
              "Run the analysis in the pipeline so testware quality does not depend on individual discipline.",
              "Coverage of the suite itself: which requirements or risks remain uncovered after the analysis."
            ],
            "exam": "Verifying the TAS includes analysing the automation code, not just running the tests and looking at the result."
          }
        ]
      },
      {
        "id": 8,
        "title": "Ch. 8 — Continuous improvement",
        "subtitle": "210 min · K4 · most study time",
        "color": "#9333ea",
        "sections": [
          {
            "heading": "Identifying improvement opportunities",
            "items": [
              "Improvements are identified with data: duration metrics, flakiness, failures by cause and maintenance cost.",
              "Sources of improvement: retrospectives, analysis of escaped defects, suite reviews and developer feedback.",
              "Prioritise by impact: first whatever blocks the pipeline or consumes the most analysis time.",
              "Continuous improvement is a planned activity with allocated time, not a gap between sprints.",
              "Every improvement must be measurable before and after so you know whether it worked."
            ],
            "exam": "K4: given a set of metrics, decide which improvement brings the most value and why."
          },
          {
            "heading": "Improving automated test cases",
            "items": [
              "Remove redundant or obsolete cases, or those that have never detected anything relevant.",
              "Strengthen weak assertions and split tests that check too many things at once.",
              "Cut execution time: set up state through the API instead of the UI, avoid unnecessary steps, reuse sessions.",
              "Review coverage against the product's current risks, not against those of two years ago.",
              "Deleting tests is also improvement: a smaller, reliable suite is worth more than a large, ignored one."
            ],
            "exam": "Set up state through the cheapest route and test through the interface you actually want to validate."
          },
          {
            "heading": "Improving architecture and code",
            "items": [
              "Refactor towards layers and patterns when the cost of each SUT change shoots up.",
              "Consolidate libraries and utilities duplicated across teams into shared, versioned components.",
              "Update tools and dependencies in a planned way: accumulated delay turns the update into a project.",
              "Migrate or replace tools when they stop fitting; plan for both solutions to coexist for a while.",
              "Restructure testware to allow parallelisation and selective execution."
            ],
            "exam": "Consolidating automation scattered across teams is an explicit topic of chapter 8."
          },
          {
            "heading": "Extending the scope of automation",
            "items": [
              "Use tools for tasks beyond execution: data generation, environment preparation, monitoring, result analysis.",
              "Automate the management of the process itself: defect creation, report publishing, run tagging.",
              "Add new test types: performance, accessibility, basic security, contract testing.",
              "Extend automation to new levels or areas only when the existing base is stable.",
              "Share knowledge and standards between teams so improvement is organisational, not local."
            ],
            "exam": "Support automation (data, environments, reports) often saves more than adding more execution scripts."
          }
        ]
      }
    ]
  },
  fr: {
    "examOverview": [
      "40 questions à choix multiples, 90 minutes, 66 points au total et 43 points pour réussir (65 %).",
      "Les questions valent 1, 2 ou 3 points selon leur niveau cognitif : regardez toujours les points avant d’y passer du temps.",
      "Niveaux K2 (comprendre), K3 (appliquer) et K4 (analyser). Les chapitres 2, 4, 6 et 8 sont en K4 : ils demandent de l’analyse, pas de la mémoire.",
      "Prérequis : CTFL v4.0 (ou antérieur) et une vraie expérience pratique en automatisation.",
      "Les chapitres 3 (architecture, 210 min) et 8 (amélioration continue, 210 min) demandent le plus de temps d’étude.",
      "Beaucoup de questions sont des scénarios : identifiez d’abord le vrai problème (maintenabilité, instabilité, architecture, données), puis cherchez l’option qui le traite."
    ],
    "emptyState": "Choisissez un chapitre pour voir les notes du syllabus CT-TAE v2.0.",
    "emptyStateSub": "Chaque section reprend les concepts clés et un bloc « À l’examen » avec ce qui est le plus souvent évalué.",
    "examLabel": "À l'examen :",
    "chapters": [
      {
        "id": 1,
        "title": "Chap. 1 — Introduction et objectifs de l’automatisation des tests",
        "subtitle": "45 min · K2 · ~3 questions",
        "color": "#1d4ed8",
        "sections": [
          {
            "heading": "Ce qu’est (et n’est pas) l’automatisation des tests",
            "items": [
              "Automatiser les tests, c’est utiliser un logiciel pour exécuter ou soutenir des activités de test : exécution, comparaison des résultats, préparation des données, rapports et surveillance.",
              "L’automatisation n’est PAS une activité de test en soi : elle ne conçoit pas les tests et ne remplace ni l’esprit critique ni les tests exploratoires.",
              "Le code d’automatisation est un vrai logiciel : il se conçoit, se relit, se versionne et se maintient avec les mêmes exigences que le code de production.",
              "On automatise pour obtenir répétabilité, retour rapide et couverture durable, pas pour « économiser des testeurs ».",
              "Termes clés : SUT (System Under Test), TAS (Test Automation Solution), TAA (Test Automation Architecture), TAF (Test Automation Framework), testware."
            ],
            "exam": "Distinguez la TAA (la conception), le TAF (l’environnement/framework réutilisable) et la TAS (TAA + framework + testware déjà implémentés et déployés)."
          },
          {
            "heading": "Avantages, inconvénients et limites",
            "items": [
              "Avantages : exécute plus de tests en moins de temps, élimine l’erreur humaine dans les tâches répétitives, permet des tests impossibles à la main (charge, concurrence), donne un retour précoce en CI et libère les personnes pour des tests à plus forte valeur.",
              "Inconvénients : coût initial élevé, coût de maintenance permanent, dépendance aux outils et aux compétences en programmation, risque de faux négatifs qui sapent la confiance.",
              "Limite fondamentale : l’automatisation vérifie ce qu’on lui a demandé de vérifier. Elle ne détecte pas les problèmes que personne n’a prévus et n’évalue ni l’utilisabilité ni l’expérience utilisateur.",
              "Automatiser un mauvais test revient seulement à exécuter plus vite un mauvais test.",
              "Le ROI apparaît quand l’économie cumulée par exécution dépasse le coût de développement + maintenance ; un test exécuté deux fois par an y arrive rarement."
            ],
            "exam": "Question classique : identifier ce qui n’est PAS un avantage de l’automatisation. On glisse souvent « trouver plus de nouveaux défauts » ou « améliorer à elle seule la qualité du produit »."
          },
          {
            "heading": "L’automatisation tout au long du SDLC",
            "items": [
              "Modèles séquentiels : l’automatisation arrive tard, se concentre sur la régression système et souffre souvent d’exigences déjà figées.",
              "Modèles itératifs/agiles : l’automatisation accompagne chaque incrément ; il faut un testware qui supporte des changements fréquents d’interface.",
              "DevOps et CI/CD : l’automatisation est le mécanisme de contrôle qualité du pipeline ; la durée d’exécution et la stabilité deviennent des exigences fermes.",
              "Shift-left : automatiser les tests unitaires, de composant, d’API et de contrat avant l’interface utilisateur.",
              "Shift-right : surveillance, tests en production, déploiements canary et observabilité en complément, pas en remplacement."
            ],
            "exam": "Reliez le modèle de cycle de vie au niveau de test à automatiser en premier et à la fréquence d’exécution attendue."
          },
          {
            "heading": "Impact de l’architecture du SUT sur le choix des outils",
            "items": [
              "La technologie du SUT conditionne l’outil : web, mobile natif, bureau, embarqué, mainframe, API, files de messages ou systèmes distribués demandent des capacités différentes.",
              "Monolithe : peu de points d’intégration mais environnements lourds et déploiements lents. Microservices : beaucoup d’interfaces, idéal pour les tests d’API et de contrat.",
              "Les systèmes aux interfaces propriétaires ou sans identifiants stables obligent à écrire des wrappers/adaptateurs maison ou à utiliser la reconnaissance d’image (fragile).",
              "Si le SUT n’expose pas de points de contrôle et d’observation, l’automatisation finira par dépendre de l’IHM, la couche la plus chère et la plus fragile.",
              "Le choix de l’outil doit aussi tenir compte de l’environnement de déploiement : conteneurs, cloud, appareils réels ou émulateurs."
            ],
            "exam": "Dans un scénario, la bonne réponse est généralement celle qui cible l’interface la plus stable disponible (API/service) plutôt que l’IHM."
          }
        ]
      },
      {
        "id": 2,
        "title": "Chap. 2 — Préparer l’automatisation",
        "subtitle": "180 min · K4 · le chapitre le plus analytique",
        "color": "#0f766e",
        "sections": [
          {
            "heading": "Facteurs du SUT qui conditionnent l’automatisation",
            "items": [
              "Interfaces disponibles : IHM, API/REST, ligne de commande, base de données, files de messages, fichiers. Plus il y a d’interfaces stables, mieux c’est.",
              "Stabilité du SUT : si l’interface change à chaque sprint, l’automatisation de l’IHM devient de la dette dès le premier jour.",
              "Données de test : disponibilité, volume, anonymisation, restauration de l’état initial et isolation entre exécutions.",
              "Dépendances externes : services tiers, passerelles de paiement, matériel. On les traite avec des stubs, des mocks ou de la virtualisation de services.",
              "Taille et complexité : les systèmes hérités sans documentation exigent une phase préalable d’exploration technique."
            ],
            "exam": "K4 : on vous donne un contexte et vous devez dire quel facteur bloque l’automatisation et quelle mesure le résout."
          },
          {
            "heading": "Concevoir pour la testabilité (testabilité du SUT)",
            "items": [
              "Observabilité : pouvoir voir l’état interne — logs structurés, endpoints de santé, traces, événements, codes d’erreur explicites.",
              "Contrôlabilité : pouvoir amener le système dans un état précis — API de préparation, création de données par service, feature flags, injection de configuration.",
              "Identifiants stables : attributs comme data-testid ou id dédiés à l’automatisation, jamais des XPath positionnels liés à la mise en page.",
              "Test hooks : points d’accroche pensés pour les tests, convenus avec le développement et désactivables en production.",
              "La testabilité se négocie avec l’équipe de développement avant d’écrire le premier script : c’est une exigence non fonctionnelle du produit."
            ],
            "exam": "Observabilité = voir ce qui se passe à l’intérieur. Contrôlabilité = provoquer l’état voulu. Distinction très souvent demandée."
          },
          {
            "heading": "Environnements et données de test",
            "items": [
              "L’environnement d’automatisation doit être reproductible : infrastructure as code, conteneurs et versions figées.",
              "Isolation : chaque exécution doit partir d’un état connu ; les tests qui dépendent de l’ordre ou de restes précédents sont une source classique d’instabilité.",
              "Stratégies de données : données fixes (fixtures), générées, extraites de la production et anonymisées, ou créées via API dans le test lui-même.",
              "Les données sensibles exigent anonymisation ou données synthétiques pour respecter la loi (RGPD).",
              "Un environnement partagé avec les tests manuels ou d’autres équipes dégrade la fiabilité : mieux vaut un environnement dédié ou éphémère."
            ],
            "exam": "Si le scénario parle de résultats différents à chaque exécution sans changement de code, soupçonnez l’environnement ou les données, pas le script."
          },
          {
            "heading": "Sélection et évaluation des outils",
            "items": [
              "Critères techniques : compatibilité avec la technologie du SUT, prise en charge des interfaces nécessaires, intégration CI/CD, rapports, exécution parallèle et multiplateforme.",
              "Critères organisationnels : coût total (licence, formation, maintenance), compétences de l’équipe, support et communauté, maturité, dépendance au fournisseur et stratégie de sortie.",
              "Commercial ou open source : la comparaison pertinente est le coût total de possession et l’adéquation, pas le prix de la licence.",
              "Preuve de concept (PoC) ou pilote sur un cas représentatif avant de s’engager : c’est la seule preuve fiable.",
              "Considérer l’écosystème complet : gestion des cas, rapports, gestion des données, appareils, virtualisation de services."
            ],
            "exam": "La bonne option n’est presque jamais « l’outil le plus populaire », mais celui qui colle à la technologie du SUT et aux compétences de l’équipe."
          },
          {
            "heading": "Analyse coût-bénéfice et attentes",
            "items": [
              "Estimer le coût de création, le coût de maintenance par changement et l’économie par exécution pour calculer le point d’équilibre.",
              "Prioriser par risque, fréquence d’exécution et stabilité de la zone du SUT ; pas par facilité d’automatisation.",
              "Gérer les attentes de la direction : l’automatisation n’élimine pas les défauts, ne remplace pas les tests exploratoires et ne rapporte rien le premier mois.",
              "Des objectifs mesurables et convenus dès le départ (délai de retour, couverture de régression, taux d’instabilité) évitent les déceptions.",
              "De mauvaises métriques de départ — par exemple « pourcentage de cas automatisés » — poussent à automatiser ce qui est facile, pas ce qui a de la valeur."
            ],
            "exam": "K4 : choisir quels cas automatiser d’abord. Règle : risque élevé + fréquence d’exécution élevée + zone stable du SUT."
          }
        ]
      },
      {
        "id": 3,
        "title": "Chap. 3 — Architecture d’automatisation (gTAA)",
        "subtitle": "210 min · K3 · le chapitre le plus long",
        "color": "#7c3aed",
        "sections": [
          {
            "heading": "La gTAA et ses couches",
            "items": [
              "La gTAA (generic Test Automation Architecture) est un modèle de référence en couches pour concevoir une solution d’automatisation maintenable.",
              "Couche de génération des tests : soutient la conception manuelle ou automatique des cas de test.",
              "Couche de définition des tests : définit cas, données et bibliothèques indépendamment du SUT et de l’outil.",
              "Couche d’exécution des tests : exécute, journalise et compare résultats attendus et obtenus.",
              "Couche d’adaptation : relie la solution aux interfaces réelles du SUT (IHM, API, services, matériel) au moyen d’adaptateurs.",
              "De façon transversale : gestion de configuration, gestion du projet d’automatisation et rapports."
            ],
            "exam": "Savoir quelle responsabilité vit dans chaque couche est une question assurée. Les adaptateurs isolent les changements technologiques du SUT."
          },
          {
            "heading": "Approches de scripting",
            "items": [
              "Linéaire / capture-replay : rapide à créer, impossible à maintenir ; ne sert que pour des démos ou des tests à usage unique.",
              "Structuré : ajoute du contrôle de flux et des fonctions réutilisables ; premier niveau de maintenabilité.",
              "Data-driven : sépare les données de la logique ; un même script couvre de nombreux cas en changeant la table de données.",
              "Keyword-driven : sépare en plus les actions en mots-clés ; permet à des non-programmeurs de définir des cas.",
              "Process-driven / model-based : les cas sont dérivés de flux métier ou d’un modèle formel du comportement.",
              "BDD : scénarios en langage naturel (Gherkin) liés à du code ; sa vraie valeur est la conversation et la compréhension partagée, pas la syntaxe."
            ],
            "exam": "Scénario typique : beaucoup de cas identiques avec des données différentes → data-driven. Testeurs métier qui définissent des cas sans programmer → keyword-driven."
          },
          {
            "heading": "Principes de conception appliqués au testware",
            "items": [
              "Séparation des responsabilités : cas de test, données, localisateurs, actions métier et utilitaires techniques vivent à des endroits différents.",
              "DRY : la duplication de logique multiplie le coût de chaque changement du SUT.",
              "Abstraction en couches : le cas de test parle le langage du métier (« se connecter »), pas celui de l’outil (« clic sur #btn-submit »).",
              "KISS et lisibilité : un test doit se lire comme une spécification ; l’astuce technique se paie en maintenance.",
              "Un test, un objectif : assertions claires et échec avec un message qui explique ce qui était attendu et ce qui s’est passé.",
              "Pas de dépendances entre tests ni d’état partagé : chaque test se prépare et se nettoie seul."
            ],
            "exam": "Quand le scénario dit « un bouton a changé et il a fallu modifier 200 scripts », la réponse est abstraction/POM et suppression de la duplication."
          },
          {
            "heading": "Patrons de conception en automatisation",
            "items": [
              "Page Object Model : chaque écran est encapsulé dans une classe qui expose des actions métier et cache les localisateurs.",
              "Screenplay / Actor : modélise acteurs, tâches et questions ; passe mieux à l’échelle que le POM dans les grandes suites très réutilisables.",
              "Facade et Adapter : cachent des API complexes ou changeantes derrière une interface stable maison.",
              "Factory et Builder : créent données et objets de test avec des valeurs par défaut sensées et des variations explicites.",
              "Wrappers autour de l’outil : isoler la bibliothèque (driver, client HTTP) permet de la remplacer sans réécrire la suite.",
              "Interfaces fluides pour améliorer la lisibilité des étapes enchaînées."
            ],
            "exam": "POM = maintenabilité face aux changements d’interface. Adapter/Wrapper = indépendance vis-à-vis de l’outil."
          },
          {
            "heading": "Exigences de qualité de la solution (TAS)",
            "items": [
              "Maintenabilité : le critère dominant ; il détermine le coût sur toute la vie de la suite.",
              "Fiabilité : résultats déterministes ; synchronisation explicite au lieu d’attentes fixes (sleep).",
              "Performance : durée d’exécution compatible avec le pipeline ; parallélisation et sélection des tests.",
              "Portabilité : exécutable en local, en CI et dans différents environnements sans modifier le code.",
              "Sécurité : identifiants hors du dépôt, dans des gestionnaires de secrets ; jamais de vraies données sensibles dans les logs.",
              "Réutilisabilité et évolutivité : bibliothèques partagées, conventions de nommage et structure par domaine."
            ],
            "exam": "Face à une instabilité liée au temps, la bonne réponse est une attente explicite sur condition, jamais un sleep plus long."
          }
        ]
      },
      {
        "id": 4,
        "title": "Chap. 4 — Mettre en œuvre l’automatisation",
        "subtitle": "150 min · K4",
        "color": "#b45309",
        "sections": [
          {
            "heading": "Projet pilote",
            "items": [
              "Le pilote valide outil, architecture et processus sur un périmètre réduit, représentatif et ayant une vraie valeur.",
              "Il doit avoir des objectifs mesurables, une durée limitée et des critères de réussite définis avant de commencer.",
              "Un bon pilote livre aussi l’infrastructure minimale : dépôt, intégration CI, rapports et conventions.",
              "À la fin, on décide avec des données : continuer, ajuster l’architecture ou changer d’outil.",
              "Choisir une zone stable et bien connue évite de confondre les problèmes du SUT avec ceux de l’automatisation."
            ],
            "exam": "Le pilote ne cherche pas la couverture, il cherche des preuves. Objectifs et critères de sortie définis sont la clé."
          },
          {
            "heading": "Déploiement, risques et plans de secours",
            "items": [
              "Déploiement progressif par zone ou par équipe ; le « big bang » concentre tous les risques en un point.",
              "Risques fréquents : attentes irréalistes, manque de compétences, environnement instable, maintenance non budgétée, dépendance à une seule personne.",
              "Parades : formation et binômage, documentation, propriété partagée du code, revue par les pairs, budget de maintenance explicite.",
              "Conduite du changement : l’équipe doit adopter la suite ; une suite que seul son auteur comprend meurt quand il s’en va.",
              "Définir dès le départ qui répare un test cassé et sous quel délai — sans cela, la suite est ignorée en quelques semaines."
            ],
            "exam": "La cause d’échec la plus citée n’est pas technique : des attentes mal gérées et une maintenance non budgétée."
          },
          {
            "heading": "Maintenabilité du code d’automatisation",
            "items": [
              "Appliquer au testware les pratiques d’ingénierie : gestion de versions, revue de code, normes, analyse statique et refactorisation régulière.",
              "Conventions de nommage cohérentes et arborescence par domaine fonctionnel, pas par type de fichier.",
              "Documenter le « pourquoi » (décisions d’architecture, contournements), pas le « quoi » que le code dit déjà.",
              "Éviter la duplication des localisateurs et des données ; les centraliser en un point unique de modification.",
              "Mesurer et surveiller la dette technique du testware comme celle du produit."
            ],
            "exam": "K4 : à partir d’un extrait ou d’une description de suite, identifier la pratique qui manque pour réduire le coût de maintenance."
          },
          {
            "heading": "Traiter l’instabilité (flakiness)",
            "items": [
              "Un test instable (flaky) passe et échoue sans changement du SUT ; il détruit la confiance plus vite qu’un vrai échec.",
              "Causes fréquentes : synchronisation, données partagées, dépendances entre tests, ordre d’exécution, environnement et services externes.",
              "Mesures : attentes explicites sur condition, isolation des données, nouvelles tentatives contrôlées et tracées, quarantaine temporaire avec date limite.",
              "Relancer sans enquêter cache de vrais défauts du produit : la relance est une mesure temporaire, pas la solution.",
              "Mesurer le taux d’instabilité par test et le traiter comme un défaut prioritaire, pas comme un bruit acceptable."
            ],
            "exam": "Quarantaine + analyse de la cause racine est la bonne réponse ; « augmenter le nombre de relances » ne l’est presque jamais."
          }
        ]
      },
      {
        "id": 5,
        "title": "Chap. 5 — Stratégies de mise en œuvre et de déploiement",
        "subtitle": "90 min · K3",
        "color": "#be123c",
        "sections": [
          {
            "heading": "Intégration en CI/CD",
            "items": [
              "Le pipeline ordonne les tests par vitesse : unitaires et de composant à chaque commit ; intégration/API ensuite ; E2E et non fonctionnels dans des étapes plus lentes ou nocturnes.",
              "Critères d’entrée/sortie (quality gates) qui bloquent la promotion d’un artefact quand des tests pertinents échouent.",
              "Retour rapide : si la première étape dure plus de quelques minutes, les développeurs cessent de l’attendre.",
              "Exécution parallèle, sharding et sélection des tests par impact pour tenir les délais.",
              "Les résultats doivent être publiés automatiquement et de façon accessible : rapports, artefacts, captures et logs associés à chaque exécution."
            ],
            "exam": "Ordonner les étapes par coût et vitesse est une question typique : le bon marché et rapide d’abord, le cher et lent ensuite."
          },
          {
            "heading": "Automatisation par niveau de test",
            "items": [
              "Pyramide des tests : beaucoup de tests unitaires, moins de tests d’intégration/API, peu de tests E2E d’IHM.",
              "L’anti-patron du « cornet de glace » (surtout de l’E2E) produit des suites lentes, fragiles et chères.",
              "Chaque niveau répond à une question différente ; répéter la même vérification à plusieurs niveaux est du gaspillage.",
              "Les tests d’API et de contrat offrent le meilleur rapport valeur/coût dans les architectures microservices.",
              "Les tests d’IHM sont réservés aux flux métier critiques de bout en bout."
            ],
            "exam": "Si la suite E2E est énorme et lente, la bonne réponse est de descendre les vérifications d’un niveau, pas d’acheter plus de machines."
          },
          {
            "heading": "Gestion de configuration du testware",
            "items": [
              "Le testware se versionne avec le code du produit ou dans un dépôt avec une traçabilité claire des versions compatibles.",
              "Branches, étiquettes et artefacts versionnés permettent de reproduire exactement une ancienne exécution.",
              "Configuration par environnement externalisée (variables, fichiers de configuration), jamais intégrée aux scripts.",
              "Gestion des dépendances avec des versions figées pour qu’une mise à jour silencieuse ne casse pas la suite.",
              "Données et scripts doivent rester synchronisés avec la version du SUT qu’ils testent."
            ],
            "exam": "Traçabilité : version du SUT ↔ version du testware ↔ résultats de l’exécution."
          },
          {
            "heading": "Dépendances, stubs, mocks et tests de contrat",
            "items": [
              "Stub : renvoie des réponses prédéfinies. Mock : vérifie en plus les interactions attendues. Virtualisation de services : simule un service complet avec comportement et latence.",
              "Remplacer les dépendances externes rend les tests déterministes, rapides et exécutables sans tiers.",
              "Risque : la doublure de test peut s’écarter du vrai service et cacher des incompatibilités.",
              "Le test de contrat (piloté par le consommateur) vérifie que fournisseur et consommateur partagent le même contrat sans démarrer tout le système.",
              "Les contrats s’exécutent dans les pipelines des deux côtés : c’est celui qui modifie le contrat qui casse, pas celui qui le consomme."
            ],
            "exam": "Microservices avec équipes indépendantes → tests de contrat. Service tiers cher ou instable → virtualisation."
          }
        ]
      },
      {
        "id": 6,
        "title": "Chap. 6 — Rapports et métriques",
        "subtitle": "150 min · K4",
        "color": "#0369a1",
        "sections": [
          {
            "heading": "Collecte de données pendant l’exécution",
            "items": [
              "Enregistrer par exécution : identifiant, version du SUT, environnement, données utilisées, durée, résultat et preuves.",
              "Preuves utiles en cas d’échec : log structuré, capture d’écran, vidéo ou trace, requête et réponse pour les tests d’API.",
              "Niveaux de log adaptés : trop de logs masque le signal, trop peu empêche le diagnostic.",
              "La collecte doit être automatique et uniforme : si elle dépend de quelqu’un qui l’active, elle n’existe pas.",
              "Ne jamais journaliser d’identifiants ni de données personnelles en clair."
            ],
            "exam": "Un échec sans preuves suffisantes pour le diagnostiquer coûte plus cher que le défaut lui-même : la traçabilité fait partie de la conception."
          },
          {
            "heading": "Métriques d’automatisation",
            "items": [
              "D’avancement : nombre de cas automatisés, couverture des exigences ou des risques atteinte par la suite.",
              "De qualité de la suite : taux de faux échecs, taux d’instabilité, temps moyen de réparation d’un test cassé.",
              "D’efficience : durée totale et par étape, délai jusqu’au premier retour, coût par exécution.",
              "D’efficacité : défauts détectés par la suite, défauts échappés en production, couverture de code ou de branches quand elle s’applique.",
              "Métriques de vanité à éviter : « pourcentage de cas automatisés » ou « nombre de scripts » sans lien avec le risque ni la valeur."
            ],
            "exam": "K4 : choisir la métrique qui répond à la question de la partie prenante. La direction veut valeur et risque ; l’équipe veut stabilité et délais."
          },
          {
            "heading": "Analyse des échecs et des logs",
            "items": [
              "Tri : classer chaque échec en défaut du SUT, défaut du test, problème d’environnement, problème de données ou instabilité.",
              "L’analyse de la cause racine évite les correctifs répétés ; sans elle, la suite accumule les contournements.",
              "Regrouper les échecs de même cause réduit fortement le travail d’analyse dans les grandes suites.",
              "Techniques assistées par IA/ML : regroupement automatique d’échecs similaires, détection d’anomalies dans les logs et priorisation des tests.",
              "L’IA suggère ; la décision et la responsabilité restent à l’ingénieur d’automatisation."
            ],
            "exam": "Retenez l’usage de l’IA/ML dans l’analyse des logs : il figure explicitement dans le syllabus v2.0."
          },
          {
            "heading": "Communiquer avec les parties prenantes",
            "items": [
              "Rapport adapté au public : la direction veut tendances et risques ; l’équipe veut détail et preuves.",
              "Tableaux de bord avec une tendance dans le temps, pas seulement la photo de la dernière exécution.",
              "Publication automatique après chaque exécution dans le canal où les gens travaillent déjà.",
              "Un rapport doit permettre de répondre : pouvons-nous livrer ? Quel risque prenons-nous ? Qu’est-ce qui se dégrade ?",
              "Les graphiques doivent être honnêtes : inclure le contexte (version, périmètre, environnement) et ne pas cacher les tests exclus ou en quarantaine."
            ],
            "exam": "La bonne option est celle qui adapte le contenu et le niveau de détail au destinataire du rapport."
          }
        ]
      },
      {
        "id": 7,
        "title": "Chap. 7 — Vérifier la solution d’automatisation (TAS)",
        "subtitle": "135 min · K3",
        "color": "#4d7c0f",
        "sections": [
          {
            "heading": "Vérifier l’environnement et l’infrastructure",
            "items": [
              "Avant de se fier aux résultats, il faut vérifier la solution d’automatisation elle-même : environnement, outils, versions et connectivité.",
              "Vérifications de démarrage (smoke de l’infrastructure) : SUT accessible, services démarrés, données de base chargées, identifiants valides.",
              "Vérifier que l’installation et la configuration se reproduisent à partir de zéro, pas seulement sur la machine où cela a marché.",
              "Les changements de version de navigateur, de driver, d’OS ou de dépendances sont une cause fréquente d’échecs massifs.",
              "Un échec d’environnement doit se distinguer d’un échec du SUT dans le rapport : ce n’est pas le même problème."
            ],
            "exam": "Si toute la suite échoue d’un coup, la première hypothèse est l’environnement ou la configuration, pas un défaut du produit."
          },
          {
            "heading": "Vérifier le comportement des tests",
            "items": [
              "Vérifier qu’un test échoue quand il doit échouer : un test qui n’échoue jamais ne vérifie peut-être rien.",
              "Faux positif (fausse alarme) : le test échoue sans vrai défaut. Faux négatif : le test passe alors qu’il y a un défaut.",
              "Exécutions à blanc (dry run), tests du testware lui-même et mutation contrôlée du SUT pour valider la capacité de détection.",
              "Vérifier que les assertions contrôlent le résultat attendu et non un effet de bord trivial.",
              "Vérifier le comportement en exécution parallèle et dans différents environnements avant de le considérer comme valide."
            ],
            "exam": "Distinction faux positif / faux négatif : demandée souvent et avec des énoncés alambiqués."
          },
          {
            "heading": "Analyse statique et revue du testware",
            "items": [
              "Appliquer des linters, de l’analyse statique et des métriques de complexité au code d’automatisation.",
              "Revue par les pairs des scripts, avec la même exigence que pour le code de production.",
              "Détecter le code mort ou dupliqué, les attentes fixes et les assertions absentes ou trop faibles.",
              "Exécuter l’analyse dans le pipeline pour que la qualité du testware ne dépende pas de la discipline individuelle.",
              "Couverture de la suite elle-même : quelles exigences ou quels risques restent non couverts après l’analyse."
            ],
            "exam": "Vérifier la TAS inclut l’analyse du code d’automatisation, pas seulement l’exécution des tests et la lecture du résultat."
          }
        ]
      },
      {
        "id": 8,
        "title": "Chap. 8 — Amélioration continue",
        "subtitle": "210 min · K4 · le plus de temps d’étude",
        "color": "#9333ea",
        "sections": [
          {
            "heading": "Identifier les pistes d’amélioration",
            "items": [
              "Les améliorations s’identifient avec des données : métriques de durée, instabilité, échecs par cause et coût de maintenance.",
              "Sources d’amélioration : rétrospectives, analyse des défauts échappés, revue de la suite et retours des développeurs.",
              "Prioriser par impact : d’abord ce qui bloque le pipeline ou consomme le plus de temps d’analyse.",
              "L’amélioration continue est une activité planifiée avec du temps alloué, pas un trou entre deux sprints.",
              "Chaque amélioration doit pouvoir se mesurer avant et après pour savoir si elle a fonctionné."
            ],
            "exam": "K4 : à partir d’un ensemble de métriques, décider quelle amélioration apporte le plus et pourquoi."
          },
          {
            "heading": "Améliorer les cas de test automatisés",
            "items": [
              "Supprimer les cas redondants, obsolètes ou qui n’ont jamais rien détecté de pertinent.",
              "Renforcer les assertions faibles et découper les tests qui vérifient trop de choses à la fois.",
              "Réduire la durée d’exécution : préparer l’état par API plutôt que par l’IHM, éviter les étapes inutiles, réutiliser les sessions.",
              "Revoir la couverture par rapport aux risques actuels du produit, pas à ceux d’il y a deux ans.",
              "Supprimer des tests, c’est aussi améliorer : une suite plus petite et fiable vaut plus qu’une grande suite ignorée."
            ],
            "exam": "Préparez l’état par la voie la moins chère et testez par l’interface que vous voulez vraiment valider."
          },
          {
            "heading": "Améliorer l’architecture et le code",
            "items": [
              "Refactoriser vers des couches et des patrons quand le coût de chaque changement du SUT s’envole.",
              "Consolider les bibliothèques et utilitaires dupliqués entre équipes en composants partagés et versionnés.",
              "Mettre à jour outils et dépendances de façon planifiée : le retard accumulé transforme la mise à jour en projet.",
              "Migrer ou remplacer les outils quand ils ne conviennent plus ; prévoir une coexistence temporaire des deux solutions.",
              "Restructurer le testware pour permettre la parallélisation et l’exécution sélective."
            ],
            "exam": "Consolider une automatisation dispersée entre équipes est un thème explicite du chapitre 8."
          },
          {
            "heading": "Élargir le périmètre de l’automatisation",
            "items": [
              "Utiliser des outils pour des tâches au-delà de l’exécution : génération de données, préparation d’environnements, surveillance, analyse des résultats.",
              "Automatiser la gestion du processus lui-même : création de défauts, publication de rapports, étiquetage des exécutions.",
              "Ajouter de nouveaux types de tests : performance, accessibilité, sécurité de base, tests de contrat.",
              "Étendre l’automatisation à de nouveaux niveaux ou zones seulement quand la base existante est stable.",
              "Partager connaissances et normes entre équipes pour que l’amélioration soit organisationnelle et non locale."
            ],
            "exam": "L’automatisation de soutien (données, environnements, rapports) fait souvent gagner plus que l’ajout de scripts d’exécution."
          }
        ]
      }
    ]
  },
  pt: {
    "examOverview": [
      "40 questões de múltipla escolha, 90 minutos, 66 pontos no total e 43 pontos para passar (65%).",
      "As questões valem 1, 2 ou 3 pontos conforme o nível cognitivo: olhe sempre a pontuação antes de investir tempo.",
      "Níveis K2 (compreender), K3 (aplicar) e K4 (analisar). Os capítulos 2, 4, 6 e 8 são K4: exigem análise, não memória.",
      "Pré-requisito: CTFL v4.0 (ou anterior) e experiência prática real em automação.",
      "Os capítulos 3 (arquitetura, 210 min) e 8 (melhoria contínua, 210 min) são os que pedem mais tempo de estudo.",
      "Muitas questões são cenários: primeiro identifique o problema real (manutenibilidade, instabilidade, arquitetura, dados) e depois procure a opção que o resolve."
    ],
    "emptyState": "Escolha um capítulo para ver as anotações do syllabus CT-TAE v2.0.",
    "emptyStateSub": "Cada seção traz os conceitos-chave e um bloco \"Na prova\" com o que mais costuma ser cobrado.",
    "examLabel": "Na prova:",
    "chapters": [
      {
        "id": 1,
        "title": "Cap. 1 — Introdução e objetivos da automação de testes",
        "subtitle": "45 min · K2 · ~3 questões",
        "color": "#1d4ed8",
        "sections": [
          {
            "heading": "O que é (e o que não é) automação de testes",
            "items": [
              "Automatizar testes é usar software para executar ou apoiar atividades de teste: execução, comparação de resultados, preparação de dados, relatórios e monitoramento.",
              "A automação NÃO é uma atividade de teste por si só: não projeta testes nem substitui o pensamento crítico ou os testes exploratórios.",
              "O código de automação é software de verdade: é projetado, revisado, versionado e mantido com os mesmos padrões do código de produção.",
              "Automatiza-se para obter repetibilidade, feedback rápido e cobertura sustentada, não para \"economizar testadores\".",
              "Termos-chave: SUT (System Under Test), TAS (Test Automation Solution), TAA (Test Automation Architecture), TAF (Test Automation Framework), testware."
            ],
            "exam": "Diferencie a TAA (o projeto), o TAF (o ambiente/framework reutilizável) e a TAS (TAA + framework + testware já implementados e implantados)."
          },
          {
            "heading": "Vantagens, desvantagens e limites",
            "items": [
              "Vantagens: executa mais testes em menos tempo, elimina o erro humano em tarefas repetitivas, permite testes impossíveis à mão (carga, concorrência), dá feedback cedo na CI e libera as pessoas para testes de maior valor.",
              "Desvantagens: custo inicial alto, custo de manutenção permanente, dependência de ferramentas e de habilidades de programação, risco de falsos negativos que minam a confiança.",
              "Limite fundamental: a automação verifica o que mandaram verificar. Não detecta problemas que ninguém previu nem avalia usabilidade ou experiência do usuário.",
              "Automatizar um teste ruim só faz um teste ruim rodar mais rápido.",
              "O ROI aparece quando a economia acumulada por execução supera o custo de desenvolvimento + manutenção; um teste que roda duas vezes por ano raramente chega lá."
            ],
            "exam": "Questão clássica: identificar qual NÃO é um benefício de automatizar. Costumam aparecer \"encontrar mais defeitos novos\" ou \"melhorar sozinha a qualidade do produto\"."
          },
          {
            "heading": "A automação ao longo do SDLC",
            "items": [
              "Modelos sequenciais: a automação chega tarde, foca na regressão de sistema e costuma sofrer com requisitos já congelados.",
              "Modelos iterativos/ágeis: a automação acompanha cada incremento; é preciso testware que aguente mudanças frequentes de interface.",
              "DevOps e CI/CD: a automação é o mecanismo de controle de qualidade do pipeline; tempo de execução e estabilidade viram requisitos rígidos.",
              "Shift-left: automatizar testes unitários, de componente, de API e de contrato antes da interface de usuário.",
              "Shift-right: monitoramento, testes em produção, canary releases e observabilidade como complemento, não como substituto."
            ],
            "exam": "Relacione o modelo de ciclo de vida com o nível de teste que convém automatizar primeiro e com a frequência de execução esperada."
          },
          {
            "heading": "Impacto da arquitetura do SUT na escolha de ferramentas",
            "items": [
              "A tecnologia do SUT define a ferramenta: web, mobile nativo, desktop, embarcado, mainframe, API, filas de mensagens ou sistemas distribuídos exigem capacidades diferentes.",
              "Monólito: poucos pontos de integração, mas ambientes pesados e implantações lentas. Microsserviços: muitas interfaces, ideal para testes de API e de contrato.",
              "Sistemas com interfaces proprietárias ou sem identificadores estáveis obrigam a criar wrappers/adaptadores próprios ou usar reconhecimento por imagem (frágil).",
              "Se o SUT não expõe pontos de controle e observação, a automação vai acabar dependendo da GUI, a camada mais cara e frágil.",
              "A escolha da ferramenta deve considerar também o ambiente de implantação: contêineres, nuvem, dispositivos reais ou emuladores."
            ],
            "exam": "Diante de um cenário, a resposta certa costuma ser a que ataca a interface mais estável disponível (API/serviço) em vez da GUI."
          }
        ]
      },
      {
        "id": 2,
        "title": "Cap. 2 — Preparação para a automação",
        "subtitle": "180 min · K4 · o capítulo mais analítico",
        "color": "#0f766e",
        "sections": [
          {
            "heading": "Fatores do SUT que condicionam a automação",
            "items": [
              "Interfaces disponíveis: GUI, API/REST, linha de comando, banco de dados, filas de mensagens, arquivos. Quanto mais interfaces estáveis, melhor.",
              "Estabilidade do SUT: se a interface muda a cada sprint, a automação de GUI vira dívida desde o primeiro dia.",
              "Dados de teste: disponibilidade, volume, anonimização, restauração do estado inicial e isolamento entre execuções.",
              "Dependências externas: serviços de terceiros, gateways de pagamento, hardware. Resolvem-se com stubs, mocks ou virtualização de serviços.",
              "Tamanho e complexidade: sistemas legados sem documentação exigem uma fase prévia de exploração técnica."
            ],
            "exam": "K4: você recebe um contexto e precisa decidir qual fator bloqueia a automação e qual medida o resolve."
          },
          {
            "heading": "Projeto para testabilidade (testabilidade do SUT)",
            "items": [
              "Observabilidade: conseguir ver o estado interno — logs estruturados, endpoints de saúde, traces, eventos, códigos de erro significativos.",
              "Controlabilidade: conseguir levar o sistema a um estado específico — APIs de preparação, criação de dados por serviço, feature flags, injeção de configuração.",
              "Identificadores estáveis: atributos como data-testid ou ids próprios para automação, nunca XPaths posicionais que dependem do layout.",
              "Test hooks: pontos de acesso pensados para testes, combinados com o desenvolvimento e desativáveis em produção.",
              "A testabilidade é negociada com o time de desenvolvimento antes de escrever o primeiro script: é um requisito não funcional do produto."
            ],
            "exam": "Observabilidade = ver o que acontece por dentro. Controlabilidade = provocar o estado que você quer. Distinção muito cobrada."
          },
          {
            "heading": "Ambientes e dados de teste",
            "items": [
              "O ambiente de automação deve ser reproduzível: infraestrutura como código, contêineres e versões fixadas.",
              "Isolamento: cada execução deve partir de um estado conhecido; testes que dependem da ordem ou de resíduos anteriores são uma fonte clássica de instabilidade.",
              "Estratégias de dados: dados fixos (fixtures), gerados, extraídos de produção e anonimizados ou criados via API no próprio teste.",
              "Dados sensíveis exigem anonimização ou dados sintéticos por conformidade legal (LGPD/RGPD).",
              "Um ambiente compartilhado com testes manuais ou com outros times prejudica a confiabilidade: o ideal é um ambiente dedicado ou efêmero."
            ],
            "exam": "Se o cenário fala de resultados diferentes a cada execução sem mudança no código, suspeite do ambiente ou dos dados, não do script."
          },
          {
            "heading": "Seleção e avaliação de ferramentas",
            "items": [
              "Critérios técnicos: compatibilidade com a tecnologia do SUT, suporte às interfaces necessárias, integração com CI/CD, relatórios, execução paralela e multiplataforma.",
              "Critérios organizacionais: custo total (licença, treinamento, manutenção), habilidades do time, suporte e comunidade, maturidade, vendor lock-in e estratégia de saída.",
              "Comercial ou open source: a comparação relevante é o custo total de propriedade e a adequação, não o preço da licença.",
              "Prova de conceito (PoC) ou piloto em um caso representativo antes de se comprometer: é a única evidência confiável.",
              "Considerar o ecossistema completo: gestão de casos, relatórios, gestão de dados, dispositivos, virtualização de serviços."
            ],
            "exam": "A opção certa quase nunca é \"a ferramenta mais popular\", e sim a que combina com a tecnologia do SUT e as habilidades do time."
          },
          {
            "heading": "Análise de custo-benefício e expectativas",
            "items": [
              "Estimar custo de criação, custo de manutenção por mudança e economia por execução para calcular o ponto de equilíbrio.",
              "Priorizar por risco, frequência de execução e estabilidade da área do SUT; não pela facilidade de automatizar.",
              "Gerenciar as expectativas da diretoria: a automação não elimina defeitos, não substitui testes exploratórios e não dá resultado no primeiro mês.",
              "Objetivos mensuráveis e combinados desde o início (tempo de feedback, cobertura de regressão, taxa de instabilidade) evitam decepções depois.",
              "Métricas ruins de partida — por exemplo \"porcentagem de casos automatizados\" — incentivam automatizar o fácil, não o valioso."
            ],
            "exam": "K4: escolher quais casos automatizar primeiro. Regra: alto risco + alta frequência de execução + área estável do SUT."
          }
        ]
      },
      {
        "id": 3,
        "title": "Cap. 3 — Arquitetura de automação (gTAA)",
        "subtitle": "210 min · K3 · o capítulo mais extenso",
        "color": "#7c3aed",
        "sections": [
          {
            "heading": "A gTAA e suas camadas",
            "items": [
              "A gTAA (generic Test Automation Architecture) é um modelo de referência em camadas para projetar uma solução de automação de fácil manutenção.",
              "Camada de geração de testes: apoia o projeto manual ou automático de casos de teste.",
              "Camada de definição de testes: define casos, dados e bibliotecas de forma independente do SUT e da ferramenta.",
              "Camada de execução de testes: executa, registra o log e compara resultados esperados e obtidos.",
              "Camada de adaptação: conecta a solução às interfaces reais do SUT (GUI, API, serviços, hardware) por meio de adaptadores.",
              "De forma transversal: gestão de configuração, gestão do projeto de automação e relatórios."
            ],
            "exam": "Saber qual responsabilidade fica em cada camada é questão certa. Os adaptadores isolam as mudanças tecnológicas do SUT."
          },
          {
            "heading": "Abordagens de scripting",
            "items": [
              "Linear / capture-replay: rápido de criar, impossível de manter; serve só para demos ou testes de uso único.",
              "Estruturado: introduz controle de fluxo e funções reutilizáveis; primeiro nível de manutenibilidade.",
              "Data-driven: separa os dados da lógica; um mesmo script cobre muitos casos trocando a tabela de dados.",
              "Keyword-driven: separa também as ações em palavras-chave; permite que pessoas que não programam definam casos.",
              "Process-driven / model-based: os casos são derivados de fluxos de negócio ou de um modelo formal do comportamento.",
              "BDD: cenários em linguagem natural (Gherkin) ligados a código; o valor real é a conversa e o entendimento compartilhado, não a sintaxe."
            ],
            "exam": "Cenário típico: muitos casos iguais com dados diferentes → data-driven. Testadores de negócio que definem casos sem programar → keyword-driven."
          },
          {
            "heading": "Princípios de projeto aplicados ao testware",
            "items": [
              "Separação de responsabilidades: casos de teste, dados, localizadores, ações de negócio e utilitários técnicos ficam em lugares diferentes.",
              "DRY: a duplicação de lógica multiplica o custo de cada mudança do SUT.",
              "Abstração em camadas: o caso de teste fala a língua do negócio (\"fazer login\"), não a da ferramenta (\"clicar em #btn-submit\").",
              "KISS e legibilidade: um teste deve ser lido como uma especificação; a esperteza técnica se paga em manutenção.",
              "Um teste, um objetivo: asserções claras e falha com uma mensagem que explique o que se esperava e o que aconteceu.",
              "Sem dependências entre testes e sem estado compartilhado: cada teste se prepara e se limpa sozinho."
            ],
            "exam": "Quando o cenário diz \"mudou um botão e foi preciso mexer em 200 scripts\", a resposta é abstração/POM e eliminação de duplicação."
          },
          {
            "heading": "Padrões de projeto em automação",
            "items": [
              "Page Object Model: cada tela é encapsulada em uma classe que expõe ações de negócio e esconde os localizadores.",
              "Screenplay / Actor: modela atores, tarefas e perguntas; escala melhor que o POM em suítes grandes e muito reutilizáveis.",
              "Facade e Adapter: escondem APIs complexas ou instáveis atrás de uma interface estável própria.",
              "Factory e Builder: criam dados e objetos de teste com valores padrão sensatos e variações explícitas.",
              "Wrappers sobre a ferramenta: isolar a biblioteca (driver, cliente HTTP) permite trocá-la sem reescrever a suíte.",
              "Interfaces fluentes para melhorar a legibilidade dos passos encadeados."
            ],
            "exam": "POM = manutenibilidade diante de mudanças de interface. Adapter/Wrapper = independência da ferramenta."
          },
          {
            "heading": "Requisitos de qualidade da solução (TAS)",
            "items": [
              "Manutenibilidade: o critério dominante; determina o custo durante toda a vida da suíte.",
              "Confiabilidade: resultados determinísticos; sincronização explícita em vez de esperas fixas (sleep).",
              "Desempenho: tempo de execução compatível com o pipeline; paralelização e seleção de testes.",
              "Portabilidade: executável localmente, na CI e em ambientes diferentes sem mudar o código.",
              "Segurança: credenciais fora do repositório, em gerenciadores de segredos; nunca dados sensíveis reais nos logs.",
              "Reusabilidade e escalabilidade: bibliotecas compartilhadas, convenções de nomes e estrutura por domínio."
            ],
            "exam": "Diante de instabilidade por tempo, a resposta certa é uma espera explícita por condição, nunca aumentar o sleep."
          }
        ]
      },
      {
        "id": 4,
        "title": "Cap. 4 — Implementação da automação",
        "subtitle": "150 min · K4",
        "color": "#b45309",
        "sections": [
          {
            "heading": "Projeto piloto",
            "items": [
              "O piloto valida ferramenta, arquitetura e processo em um escopo pequeno, representativo e com valor real.",
              "Deve ter objetivos mensuráveis, duração limitada e critérios de sucesso definidos antes de começar.",
              "Um bom piloto entrega também a infraestrutura mínima: repositório, integração com a CI, relatórios e convenções.",
              "Ao final, decide-se com dados: continuar, ajustar a arquitetura ou trocar de ferramenta.",
              "Escolher uma área estável e conhecida evita confundir problemas do SUT com problemas da automação."
            ],
            "exam": "O piloto não busca cobertura, busca evidência. Objetivos e critérios de saída definidos são a chave."
          },
          {
            "heading": "Implantação, riscos e contingências",
            "items": [
              "Implantação incremental por área ou por time; o \"big bang\" concentra todos os riscos em um ponto.",
              "Riscos comuns: expectativas irreais, falta de habilidades, ambiente instável, manutenção sem orçamento, dependência de uma única pessoa.",
              "Contingências: treinamento e pareamento, documentação, propriedade compartilhada do código, revisão por pares, orçamento explícito de manutenção.",
              "Gestão da mudança: o time precisa adotar a suíte; uma suíte que só o autor entende morre quando ele sai.",
              "Definir desde o início quem conserta um teste quebrado e em quanto tempo — sem isso, a suíte é ignorada em semanas."
            ],
            "exam": "A causa de fracasso mais citada não é técnica: expectativas mal gerenciadas e manutenção sem orçamento."
          },
          {
            "heading": "Manutenibilidade do código de automação",
            "items": [
              "Aplicar ao testware as práticas de engenharia: controle de versão, revisão de código, padrões, análise estática e refatoração periódica.",
              "Convenções de nomes consistentes e estrutura de pastas por domínio funcional, não por tipo de arquivo.",
              "Documentar o \"porquê\" (decisões de arquitetura, contornos), não o \"quê\" que o código já diz.",
              "Evitar duplicação de localizadores e de dados; centralizá-los em um único ponto de mudança.",
              "Medir e acompanhar a dívida técnica do testware assim como a do produto."
            ],
            "exam": "K4: dado um trecho ou a descrição de uma suíte, identificar qual prática falta para reduzir o custo de manutenção."
          },
          {
            "heading": "Tratamento da instabilidade (flakiness)",
            "items": [
              "Um teste instável (flaky) passa e falha sem mudanças no SUT; destrói a confiança mais rápido do que uma falha real.",
              "Causas frequentes: sincronização, dados compartilhados, dependências entre testes, ordem de execução, ambiente e serviços externos.",
              "Medidas: esperas explícitas por condição, isolamento de dados, novas tentativas controladas e registradas, quarentena temporária com prazo.",
              "Reexecutar sem investigar esconde defeitos reais do produto: a nova tentativa é uma medida temporária, não a solução.",
              "Medir a taxa de instabilidade por teste e tratá-la como um defeito prioritário, não como ruído aceitável."
            ],
            "exam": "Quarentena + análise de causa raiz é a resposta certa; \"aumentar o número de novas tentativas\" quase nunca é."
          }
        ]
      },
      {
        "id": 5,
        "title": "Cap. 5 — Estratégias de implementação e implantação",
        "subtitle": "90 min · K3",
        "color": "#be123c",
        "sections": [
          {
            "heading": "Integração na CI/CD",
            "items": [
              "O pipeline organiza os testes por velocidade: unitários e de componente a cada commit; integração/API depois; E2E e não funcionais em etapas mais lentas ou noturnas.",
              "Critérios de entrada/saída (quality gates) que bloqueiam a promoção de um artefato quando testes relevantes falham.",
              "Feedback rápido: se a primeira etapa demora mais que alguns minutos, os desenvolvedores param de esperar por ela.",
              "Execução em paralelo, sharding e seleção de testes por impacto para manter os tempos.",
              "Os resultados devem ser publicados de forma automática e acessível: relatórios, artefatos, capturas e logs associados a cada execução."
            ],
            "exam": "Ordenar etapas por custo e velocidade é questão típica: o barato e rápido primeiro, o caro e lento depois."
          },
          {
            "heading": "Automação por níveis de teste",
            "items": [
              "Pirâmide de testes: muitos unitários, menos de integração/API, poucos E2E de interface.",
              "O antipadrão \"casquinha de sorvete\" (maioria E2E) gera suítes lentas, frágeis e caras.",
              "Cada nível responde a uma pergunta diferente; repetir a mesma verificação em vários níveis é desperdício.",
              "Os testes de API e de contrato têm a melhor relação valor/custo em arquiteturas de microsserviços.",
              "Os testes de interface ficam reservados para fluxos críticos de negócio de ponta a ponta."
            ],
            "exam": "Se a suíte E2E é enorme e lenta, a resposta certa é descer as verificações de nível, não comprar mais máquinas."
          },
          {
            "heading": "Gestão de configuração do testware",
            "items": [
              "O testware é versionado junto com o código do produto ou em um repositório com rastreabilidade clara das versões compatíveis.",
              "Branches, tags e artefatos versionados permitem reproduzir exatamente uma execução antiga.",
              "Configuração por ambiente externalizada (variáveis, arquivos de configuração), nunca embutida nos scripts.",
              "Gestão de dependências com versões fixadas para evitar que uma atualização silenciosa quebre a suíte.",
              "Dados e scripts devem ficar sincronizados com a versão do SUT que testam."
            ],
            "exam": "Rastreabilidade: versão do SUT ↔ versão do testware ↔ resultados da execução."
          },
          {
            "heading": "Dependências, stubs, mocks e testes de contrato",
            "items": [
              "Stub: devolve respostas predefinidas. Mock: além disso verifica as interações esperadas. Virtualização de serviços: simula um serviço completo com comportamento e latência.",
              "Substituir dependências externas torna os testes determinísticos, rápidos e executáveis sem terceiros.",
              "Risco: o dublê de teste pode divergir do serviço real e esconder incompatibilidades.",
              "O teste de contrato (dirigido pelo consumidor) verifica que provedor e consumidor compartilham o mesmo contrato sem subir o sistema inteiro.",
              "Os contratos rodam no pipeline dos dois lados: quebra quem muda o contrato, não quem o consome."
            ],
            "exam": "Microsserviços com times independentes → teste de contrato. Serviço de terceiros caro ou instável → virtualização."
          }
        ]
      },
      {
        "id": 6,
        "title": "Cap. 6 — Relatórios e métricas",
        "subtitle": "150 min · K4",
        "color": "#0369a1",
        "sections": [
          {
            "heading": "Coleta de dados durante a execução",
            "items": [
              "Registrar por execução: identificador, versão do SUT, ambiente, dados usados, duração, resultado e evidências.",
              "Evidências úteis em caso de falha: log estruturado, captura de tela, vídeo ou trace, requisição e resposta em testes de API.",
              "Níveis de log adequados: log demais esconde o sinal, log de menos impede o diagnóstico.",
              "A coleta deve ser automática e uniforme: se depende de alguém ativá-la, ela não existe.",
              "Nunca registrar credenciais nem dados pessoais em texto aberto."
            ],
            "exam": "Uma falha sem evidência suficiente para diagnosticá-la custa mais que o próprio defeito: a rastreabilidade faz parte do projeto."
          },
          {
            "heading": "Métricas de automação",
            "items": [
              "De progresso: número de casos automatizados, cobertura de requisitos ou de riscos alcançada pela suíte.",
              "De qualidade da suíte: taxa de falhas falsas, taxa de instabilidade, tempo médio para consertar um teste quebrado.",
              "De eficiência: duração total e por etapa, tempo até o primeiro feedback, custo por execução.",
              "De eficácia: defeitos encontrados pela suíte, defeitos que escaparam para produção, cobertura de código ou de ramos quando se aplica.",
              "Métricas de vaidade a evitar: \"porcentagem de casos automatizados\" ou \"número de scripts\" sem relação com risco ou valor."
            ],
            "exam": "K4: escolher a métrica que responde à pergunta da parte interessada. A diretoria quer valor e risco; o time quer estabilidade e tempos."
          },
          {
            "heading": "Análise de falhas e de logs",
            "items": [
              "Triagem: classificar cada falha como defeito do SUT, defeito do teste, problema de ambiente, problema de dados ou instabilidade.",
              "A análise de causa raiz evita o remendo repetido; sem ela, a suíte acumula contornos.",
              "Agrupar falhas com a mesma causa reduz muito o trabalho de análise em suítes grandes.",
              "Técnicas assistidas por IA/ML: agrupamento automático de falhas parecidas, detecção de anomalias nos logs e priorização de testes.",
              "A IA sugere; a decisão e a responsabilidade continuam sendo do engenheiro de automação."
            ],
            "exam": "Lembre do uso de IA/ML na análise de logs: aparece explicitamente no syllabus v2.0."
          },
          {
            "heading": "Comunicação com as partes interessadas",
            "items": [
              "Relatório adaptado ao público: a diretoria quer tendência e risco; o time quer detalhe e evidências.",
              "Dashboards com tendência ao longo do tempo, não só a foto da última execução.",
              "Publicação automática após cada execução no canal onde as pessoas já trabalham.",
              "Um relatório deve permitir responder: podemos liberar? Que risco estamos assumindo? O que está piorando?",
              "Os gráficos devem ser honestos: incluir contexto (versão, escopo, ambiente) e não esconder testes excluídos ou em quarentena."
            ],
            "exam": "A opção certa é a que ajusta o conteúdo e o nível de detalhe ao destinatário do relatório."
          }
        ]
      },
      {
        "id": 7,
        "title": "Cap. 7 — Verificação da solução de automação (TAS)",
        "subtitle": "135 min · K3",
        "color": "#4d7c0f",
        "sections": [
          {
            "heading": "Verificar o ambiente e a infraestrutura",
            "items": [
              "Antes de confiar nos resultados é preciso verificar a própria solução de automação: ambiente, ferramentas, versões e conectividade.",
              "Verificações de inicialização (smoke da infraestrutura): SUT acessível, serviços no ar, dados base carregados, credenciais válidas.",
              "Verificar que a instalação e a configuração se reproduzem do zero, não só na máquina onde funcionou.",
              "Mudanças de versão de navegador, driver, sistema operacional ou dependências são causa comum de falhas em massa.",
              "Uma falha de ambiente deve ser diferenciada de uma falha do SUT no relatório: não são o mesmo problema."
            ],
            "exam": "Se a suíte inteira falha de uma vez, a primeira hipótese é ambiente ou configuração, não um defeito do produto."
          },
          {
            "heading": "Verificar o comportamento dos testes",
            "items": [
              "Verificar que um teste falha quando deve falhar: um teste que nunca falha pode não estar verificando nada.",
              "Falso positivo (alarme falso): o teste falha sem defeito real. Falso negativo: o teste passa havendo defeito.",
              "Execuções a seco (dry run), testes do próprio testware e mutação controlada do SUT para validar a capacidade de detecção.",
              "Revisar se as asserções verificam o resultado esperado e não um efeito colateral trivial.",
              "Verificar o comportamento em execução paralela e em ambientes diferentes antes de considerá-lo válido."
            ],
            "exam": "Distinção falso positivo / falso negativo: cobrada com frequência e com enunciados complicados."
          },
          {
            "heading": "Análise estática e revisão do testware",
            "items": [
              "Aplicar linters, análise estática e métricas de complexidade ao código de automação.",
              "Revisão por pares dos scripts, com a mesma exigência do código de produção.",
              "Detectar código morto ou duplicado, esperas fixas e asserções ausentes ou fracas demais.",
              "Rodar a análise no pipeline para que a qualidade do testware não dependa da disciplina individual.",
              "Cobertura da própria suíte: quais requisitos ou riscos ficam sem cobertura após a análise."
            ],
            "exam": "Verificar a TAS inclui analisar o código de automação, não só executar os testes e olhar o resultado."
          }
        ]
      },
      {
        "id": 8,
        "title": "Cap. 8 — Melhoria contínua",
        "subtitle": "210 min · K4 · máximo tempo de estudo",
        "color": "#9333ea",
        "sections": [
          {
            "heading": "Identificar oportunidades de melhoria",
            "items": [
              "As melhorias são identificadas com dados: métricas de duração, instabilidade, falhas por causa e custo de manutenção.",
              "Fontes de melhoria: retrospectivas, análise de defeitos que escaparam, revisão da suíte e feedback dos desenvolvedores.",
              "Priorizar por impacto: primeiro o que bloqueia o pipeline ou consome mais tempo de análise.",
              "A melhoria contínua é uma atividade planejada com tempo reservado, não uma brecha entre sprints.",
              "Cada mudança de melhoria deve poder ser medida antes e depois para saber se funcionou."
            ],
            "exam": "K4: dado um conjunto de métricas, decidir qual melhoria traz mais valor e por quê."
          },
          {
            "heading": "Melhorar os casos de teste automatizados",
            "items": [
              "Eliminar casos redundantes, obsoletos ou que nunca detectaram nada relevante.",
              "Reforçar asserções fracas e dividir testes que verificam coisas demais ao mesmo tempo.",
              "Reduzir o tempo de execução: preparar o estado via API em vez de pela interface, evitar passos desnecessários, reutilizar sessões.",
              "Revisar a cobertura frente aos riscos atuais do produto, não frente aos de dois anos atrás.",
              "Apagar testes também é melhorar: uma suíte menor e confiável vale mais que uma grande e ignorada."
            ],
            "exam": "Prepare o estado pelo caminho mais barato e teste pela interface que você realmente quer validar."
          },
          {
            "heading": "Melhorar a arquitetura e o código",
            "items": [
              "Refatorar para camadas e padrões quando o custo de cada mudança do SUT dispara.",
              "Consolidar bibliotecas e utilitários duplicados entre times em componentes compartilhados e versionados.",
              "Atualizar ferramentas e dependências de forma planejada: o atraso acumulado transforma a atualização em um projeto.",
              "Migrar ou substituir ferramentas quando deixam de servir; planejar a convivência temporária das duas soluções.",
              "Reestruturar o testware para permitir paralelização e execução seletiva."
            ],
            "exam": "Consolidar automação espalhada entre times é um tema explícito do capítulo 8."
          },
          {
            "heading": "Ampliar o alcance da automação",
            "items": [
              "Usar ferramentas para tarefas além da execução: geração de dados, preparação de ambientes, monitoramento, análise de resultados.",
              "Automatizar a gestão do próprio processo: criação de defeitos, publicação de relatórios, marcação de execuções.",
              "Incorporar novos tipos de teste: desempenho, acessibilidade, segurança básica, testes de contrato.",
              "Estender a automação a novos níveis ou áreas só quando a base existente estiver estável.",
              "Compartilhar conhecimento e padrões entre times para que a melhoria seja da organização, não local."
            ],
            "exam": "A automação de apoio (dados, ambientes, relatórios) costuma economizar mais do que adicionar mais scripts de execução."
          }
        ]
      }
    ]
  },
};

export default notesTaeData;
