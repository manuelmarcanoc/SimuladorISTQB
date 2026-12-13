// articles_practice.js — Guías prácticas con ejercicios resueltos (CTFL v4.0)
// Mismo formato de bloques tipados que articles_data.js (p, h3, ul, ol, tip, table, code)

export const PRACTICE_ARTICLES = [
  {
    id: 'ejercicios-valores-limite-particiones',
    emoji: '',
    title: 'Particiones de equivalencia y valores límite: ejercicios resueltos paso a paso',
    description:
      'Cinco ejercicios del tipo que cae en el CTFL v4.0, resueltos con el razonamiento completo: cómo identificar particiones, cuántos valores límite salen con 2 y 3 valores y las trampas más habituales.',
    date: '2026-12-13',
    readTime: '9 min',
    tag: 'CTFL · Capítulo 4',
    sections: [
      {
        heading: 'Por qué merece la pena practicarlo con números',
        content: [
          { type: 'p', text: 'Las particiones de equivalencia (EP) y el análisis de valores límite (BVA) son las técnicas que más preguntas de cálculo generan en el examen Foundation. La teoría cabe en un párrafo, pero las preguntas suelen esconder un detalle (un límite abierto, un valor decimal, una partición inválida) que cambia la respuesta. La única forma de no caer es hacer ejercicios hasta que el procedimiento salga solo.' },
          { type: 'p', text: 'El procedimiento siempre es el mismo: primero se identifican todas las particiones, válidas e inválidas; después se localizan sus fronteras; y solo al final se eligen los valores según la técnica que pida el enunciado.' },
          { type: 'tip', text: 'En el syllabus v4.0 hay dos variantes de BVA. Con 2 valores se prueba cada límite y su vecino de la partición contigua. Con 3 valores se prueba el límite y sus dos vecinos. Lee siempre cuál pide la pregunta.' },
        ],
      },
      {
        heading: 'Ejercicio 1: edad para abrir una cuenta',
        content: [
          { type: 'p', text: 'Un banco permite abrir una cuenta joven a personas de 18 a 30 años, ambos incluidos. La edad se introduce como número entero. ¿Cuántas particiones hay y qué valores salen con BVA de 2 valores?' },
          { type: 'h3', text: 'Solución' },
          {
            type: 'table',
            headers: ['Partición', 'Rango', '¿Válida?'],
            rows: [
              ['P1', '17 o menos', 'No'],
              ['P2', '18 a 30', 'Sí'],
              ['P3', '31 o más', 'No'],
            ],
          },
          { type: 'p', text: 'Hay tres particiones. Las fronteras están entre 17 y 18 y entre 30 y 31. Con BVA de 2 valores se prueban los dos valores de cada frontera: 17, 18, 30 y 31. Cuatro casos.' },
          { type: 'p', text: 'Con BVA de 3 valores, cada límite se prueba junto con sus dos vecinos: alrededor de 18 salen 17, 18 y 19; alrededor de 30 salen 29, 30 y 31. Seis casos distintos.' },
        ],
      },
      {
        heading: 'Ejercicio 2: el mínimo de casos para cubrir particiones',
        content: [
          { type: 'p', text: 'Un formulario tiene dos campos independientes: tipo de cliente (Particular, Autónomo o Empresa) y país (España o Resto del mundo). ¿Cuál es el número MÍNIMO de casos para cubrir todas las particiones válidas al 100%?' },
          { type: 'h3', text: 'Solución' },
          { type: 'p', text: 'La cobertura de particiones no exige combinar todas con todas: basta con que cada partición aparezca al menos una vez. El campo con más particiones manda. Tipo de cliente tiene tres y país dos, así que con tres casos se cubren todas: (Particular, España), (Autónomo, Resto del mundo) y (Empresa, España).' },
          { type: 'tip', text: 'Si la pregunta habla de "cobertura de particiones de equivalencia" y no de combinaciones, la respuesta es el número de particiones del campo que más tiene, no el producto. Es la trampa más repetida de este capítulo.' },
        ],
      },
      {
        heading: 'Ejercicio 3: tramos de envío con decimales',
        content: [
          { type: 'p', text: 'Una tienda cobra el envío según el importe del pedido, con precisión de céntimos: menos de 20 € paga 4,95 €; de 20 € a 49,99 € paga 2,95 €; 50 € o más es gratis. ¿Qué valores salen con BVA de 2 valores?' },
          { type: 'h3', text: 'Solución' },
          { type: 'p', text: 'La unidad mínima es el céntimo, así que los vecinos de cada límite están a 0,01 €. Fronteras: entre 19,99 y 20,00, y entre 49,99 y 50,00. Valores: 19,99; 20,00; 49,99; 50,00.' },
          { type: 'p', text: 'Si además el sistema no admite importes de 0 € o negativos, aparece otra partición inválida y otra frontera: 0,00 y 0,01. Vale la pena preguntarse siempre si hay un límite inferior implícito que el enunciado da por supuesto.' },
        ],
      },
      {
        heading: 'Ejercicio 4: contraseña con longitud',
        content: [
          { type: 'p', text: 'Una contraseña debe tener entre 8 y 64 caracteres. ¿Cuáles de estos conjuntos de pruebas consiguen el 100% de cobertura de BVA de 2 valores?' },
          {
            type: 'ul',
            items: [
              'a) 7, 8, 64, 65',
              'b) 8, 9, 63, 64',
              'c) 1, 8, 64, 100',
              'd) 7, 8, 9, 63, 64, 65',
            ],
          },
          { type: 'h3', text: 'Solución' },
          { type: 'p', text: 'Los valores límite con 2 valores son 7, 8, 64 y 65. El conjunto a) los contiene exactamente. El d) también consigue el 100% porque los incluye, aunque añade casos de más (sería la respuesta para BVA de 3 valores). El b) no prueba ningún valor inválido y el c) no prueba ni 7 ni 65.' },
          { type: 'tip', text: 'Cuando la pregunta dice "consiguen el 100%", un conjunto con casos de más también lo consigue. Cuando dice "el número MÍNIMO", solo vale el conjunto exacto.' },
        ],
      },
      {
        heading: 'Ejercicio 5: calcular el porcentaje de cobertura',
        content: [
          { type: 'p', text: 'Un campo acepta cantidades de 1 a 10 unidades. Se han ejecutado pruebas con los valores 0, 1, 5 y 10. ¿Qué cobertura de BVA de 2 valores se ha alcanzado?' },
          { type: 'h3', text: 'Solución' },
          { type: 'p', text: 'Los valores límite son 0, 1, 10 y 11: cuatro elementos de cobertura. Las pruebas ejercitan 0, 1 y 10 (el 5 no es un valor límite). Son 3 de 4, es decir, un 75%.' },
        ],
      },
      {
        heading: 'Resumen para el examen',
        content: [
          {
            type: 'ol',
            items: [
              'Identifica todas las particiones, también las inválidas que el enunciado no nombra.',
              'Fija la unidad mínima (enteros, céntimos, caracteres) para saber qué es "el vecino".',
              'Comprueba si te piden 2 o 3 valores.',
              'Distingue entre "consigue el 100%" y "número mínimo".',
              'Para calcular cobertura, cuenta solo los valores que son elementos de cobertura.',
            ],
          },
          { type: 'p', text: 'Puedes practicar este tipo de preguntas en el simulador filtrando por el capítulo 4 del CTFL. Las explicaciones de cada pregunta detallan el cálculo.' },
        ],
      },
    ],
  },

  {
    id: 'niveles-y-tipos-de-prueba',
    emoji: '',
    title: 'Niveles de prueba y tipos de prueba: diferencias claras y ejemplos reales',
    description:
      'Componente, integración, sistema y aceptación frente a pruebas funcionales, no funcionales, de caja negra y de caja blanca. Cómo encajan, qué es la regresión y qué es la confirmación, con ejemplos de un proyecto real.',
    date: '2026-12-13',
    readTime: '8 min',
    tag: 'CTFL · Capítulo 2',
    sections: [
      {
        heading: 'Dos ejes distintos que se suelen mezclar',
        content: [
          { type: 'p', text: 'Una de las confusiones más habituales al preparar el CTFL es tratar "nivel de prueba" y "tipo de prueba" como si fueran lo mismo. No lo son. El nivel responde a "¿qué parte del sistema estoy probando y en qué momento?". El tipo responde a "¿qué característica estoy evaluando?".' },
          { type: 'p', text: 'Son ejes independientes: en cualquier nivel se pueden hacer pruebas de cualquier tipo. Una prueba de rendimiento (tipo no funcional) puede hacerse sobre un componente aislado o sobre el sistema completo.' },
        ],
      },
      {
        heading: 'Los cinco niveles de prueba',
        content: [
          {
            type: 'table',
            headers: ['Nivel', 'Qué se prueba', 'Quién suele hacerlo', 'Ejemplo en una tienda online'],
            rows: [
              ['Componente', 'Unidades aisladas: funciones, clases, módulos', 'Desarrolladores', 'La función que calcula el IVA de un producto'],
              ['Integración de componentes', 'Interfaces e interacción entre componentes', 'Desarrolladores', 'El carrito llama correctamente al módulo de descuentos'],
              ['Sistema', 'El sistema completo frente a su especificación', 'Equipo de pruebas', 'Un pedido completo de principio a fin en un entorno similar al real'],
              ['Integración de sistemas', 'Interfaces con sistemas externos', 'Equipo de pruebas', 'La tienda envía el pago a la pasarela y recibe la confirmación'],
              ['Aceptación', 'Que el sistema sirve para el negocio y los usuarios', 'Usuarios, cliente, negocio', 'El equipo de atención al cliente valida que puede gestionar devoluciones'],
            ],
          },
          { type: 'tip', text: 'El syllabus v4.0 distingue integración de componentes de integración de sistemas. Si una pregunta habla de un servicio externo o de un sistema de terceros, es integración de sistemas.' },
        ],
      },
      {
        heading: 'Los tipos de prueba',
        content: [
          {
            type: 'ul',
            items: [
              'Pruebas funcionales: evalúan qué hace el sistema (por ejemplo, que el descuento se aplica bien).',
              'Pruebas no funcionales: evalúan cómo de bien lo hace: rendimiento, usabilidad, seguridad, fiabilidad, compatibilidad, mantenibilidad, portabilidad.',
              'Pruebas de caja negra: se basan en la especificación, sin mirar el código.',
              'Pruebas de caja blanca: se basan en la estructura interna (código, arquitectura, flujo).',
            ],
          },
          { type: 'p', text: 'Las de caja negra y caja blanca no son tipos en el mismo sentido que funcional o no funcional: describen de dónde salen los casos. Aun así, el syllabus los presenta juntos y el examen los pregunta como tales.' },
        ],
      },
      {
        heading: 'Confirmación y regresión: la pareja que más se confunde',
        content: [
          { type: 'p', text: 'Las dos aparecen después de un cambio, pero tienen objetivos distintos.' },
          {
            type: 'table',
            headers: ['', 'Prueba de confirmación', 'Prueba de regresión'],
            rows: [
              ['Pregunta que responde', '¿Se ha corregido el defecto?', '¿El cambio ha estropeado algo que antes funcionaba?'],
              ['Qué se ejecuta', 'Las pruebas que fallaron por ese defecto', 'Pruebas de las zonas que podrían verse afectadas'],
              ['Ejemplo', 'Se corrige el cálculo del IVA y se repite la prueba que fallaba', 'Tras corregir el IVA se comprueban facturas, devoluciones y descuentos'],
            ],
          },
          { type: 'p', text: 'La regresión es la candidata natural a automatizar, porque se repite en cada cambio y el conjunto crece con el producto.' },
        ],
      },
      {
        heading: 'Pruebas de mantenimiento',
        content: [
          { type: 'p', text: 'Cuando el sistema ya está en producción, cualquier cambio dispara pruebas de mantenimiento: correcciones, mejoras, cambios de entorno (una nueva versión del sistema operativo o de la base de datos), migraciones de datos o la retirada de una funcionalidad. El alcance depende del riesgo del cambio y del tamaño del sistema.' },
          { type: 'p', text: 'Un detalle que cae en el examen: la retirada de un sistema también requiere pruebas, por ejemplo para comprobar que los datos se archivan o migran correctamente.' },
        ],
      },
      {
        heading: 'Cómo reconocerlos en una pregunta',
        content: [
          {
            type: 'ol',
            items: [
              'Si el enunciado habla de quién prueba y de qué parte del sistema, te están preguntando por el nivel.',
              'Si habla de una característica (rapidez, seguridad, facilidad de uso), te están preguntando por el tipo.',
              'Si aparece un defecto corregido, decide si la prueba verifica la corrección (confirmación) o el entorno de la corrección (regresión).',
              'Si el sistema ya está en producción y cambia algo, piensa en pruebas de mantenimiento.',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'riesgo-producto-vs-riesgo-proyecto',
    emoji: '',
    title: 'Riesgo de producto y riesgo de proyecto: cómo distinguirlos y usarlos para priorizar',
    description:
      'Qué es un riesgo para el ISTQB, cómo se calcula su nivel con probabilidad e impacto, la diferencia entre riesgos de producto y de proyecto y cómo se traduce todo en una estrategia de pruebas basada en riesgos.',
    date: '2026-12-13',
    readTime: '7 min',
    tag: 'CTFL · Capítulo 5',
    sections: [
      {
        heading: 'Qué es un riesgo',
        content: [
          { type: 'p', text: 'Para el ISTQB, un riesgo es un factor que podría tener consecuencias negativas en el futuro. Se caracteriza por dos dimensiones: la probabilidad de que ocurra y el impacto si ocurre. El nivel de riesgo combina ambas, y en las preguntas suele calcularse multiplicándolas.' },
          { type: 'p', text: 'Las pruebas no eliminan riesgos: aportan información para reducirlos o para decidir con conocimiento de causa. Por eso el capítulo 5 dedica tanto espacio a usarlos para planificar.' },
        ],
      },
      {
        heading: 'Producto frente a proyecto',
        content: [
          {
            type: 'table',
            headers: ['', 'Riesgo de producto', 'Riesgo de proyecto'],
            rows: [
              ['Afecta a', 'La calidad del software', 'La gestión y el control del proyecto'],
              ['Pregunta clave', '¿Puede el producto fallar o no cumplir lo esperado?', '¿Puede el proyecto retrasarse, encarecerse o no completarse?'],
              ['Ejemplos', 'Cálculos erróneos, lentitud con carga, fallos de seguridad, mala usabilidad', 'Retrasos de un proveedor, falta de personal, entornos no disponibles, recortes de presupuesto'],
              ['Cómo se trata', 'Con pruebas y con mejoras del producto', 'Con medidas de gestión: planificación, contratos, recursos'],
            ],
          },
          { type: 'tip', text: 'Truco para el examen: si el problema se notaría usando el software, es de producto. Si se notaría en el calendario, el presupuesto o el equipo, es de proyecto.' },
        ],
      },
      {
        heading: 'Ejemplo: clasificar riesgos de una app de reservas',
        content: [
          {
            type: 'ul',
            items: [
              'La app permite reservar dos veces la misma mesa → producto.',
              'El proveedor de la pasarela de pago entrega su API con un mes de retraso → proyecto.',
              'La búsqueda tarda más de diez segundos con muchos usuarios → producto.',
              'La única persona que conoce el sistema de reservas se va de la empresa → proyecto.',
              'Los datos de tarjetas se guardan sin cifrar → producto.',
            ],
          },
        ],
      },
      {
        heading: 'De los riesgos a las pruebas',
        content: [
          { type: 'p', text: 'En las pruebas basadas en riesgos, el análisis de riesgos de producto decide el alcance, la profundidad y el orden de las pruebas. Un área con riesgo alto recibe más pruebas, técnicas más rigurosas, más independencia en quien prueba y se prueba antes.' },
          {
            type: 'table',
            headers: ['Funcionalidad', 'Probabilidad (1-5)', 'Impacto (1-5)', 'Nivel', 'Prioridad'],
            rows: [
              ['Pago con tarjeta', '3', '5', '15', '1'],
              ['Búsqueda de restaurantes', '4', '3', '12', '2'],
              ['Cambio de foto de perfil', '2', '1', '2', '3'],
            ],
          },
          { type: 'p', text: 'Fíjate en cómo está definida la escala. En algunas preguntas un número bajo significa riesgo alto. Antes de calcular, comprueba qué significa cada extremo.' },
        ],
      },
      {
        heading: 'Respuestas posibles ante un riesgo',
        content: [
          {
            type: 'ul',
            items: [
              'Mitigarlo: reducir su probabilidad o su impacto, por ejemplo con pruebas.',
              'Aceptarlo: asumirlo porque no compensa actuar.',
              'Transferirlo: pasarlo a otra parte, por ejemplo con un seguro o un contrato.',
              'Plan de contingencia: preparar qué hacer si ocurre.',
            ],
          },
          { type: 'p', text: 'En el examen, la mitigación mediante pruebas es la respuesta natural para riesgos de producto. Para riesgos de proyecto, la respuesta suele estar en la gestión, no en añadir más pruebas.' },
        ],
      },
    ],
  },
];
