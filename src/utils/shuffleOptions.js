// ============================================================
//  Barajado de opciones
//  Cada vez que se juega, el orden de las opciones cambia, así la
//  respuesta correcta no cae siempre en la misma letra. Las
//  explicaciones nombran letras ("La opción C) es correcta…"),
//  por eso se reescriben con la letra que le toca a cada opción
//  en el nuevo orden.
// ============================================================

const LETTERS = 'ABCDE';
const PREFIX = /^[A-Ea-e][).]\s*/;

// Opciones que se refieren a otras opciones ("A y B", "todas las
// anteriores"…): en esas preguntas el orden importa y no se baraja.
const CROSS_REF = new RegExp(
  [
    'todas las anteriores', 'ninguna de las anteriores',
    'all of the above', 'none of the above',
    'toutes les réponses', 'aucune des réponses', 'tout ce qui précède',
    'todas as anteriores', 'nenhuma das anteriores',
    '(?:^|[^A-Za-z])[A-D]\\)?\\s+(?:y|e|et|and|ou|o|or)\\s+[A-D](?![a-zA-Z])',
    '\\bambas\\b', '\\bboth\\b', '\\bles deux\\b',
  ].join('|'),
  'i',
);

// Nombres de exámenes de muestra ("Muestra A", "Sample Exam B"…): no son
// letras de opción y no se tocan.
const SET_NAME = /\b(Muestra|Sample(?: Exam)?|Exam(?:en|e)?|Échantillon|Amostra|Set|Série|Simulado|Modelo)\s+[A-D]\b/gi;

// Referencias a una opción dentro de una explicación:
//   "C)"  ·  "opción C" / "option C" / "opção C" / "respuesta C"…  ·  "C. Incorrecto"
const LETTER_REF = new RegExp(
  [
    '(?<![A-Za-z0-9])([A-E])\\)', // C)
    '\\b((?:opci[oó]n(?:es)?|options?|opção|opções|respuesta|answer|réponse|resposta|alternativa)\\s+)([A-E])\\b', // opción C
    '(?<![A-Za-z0-9])([A-E])\\.(?=\\s+(?:[A-ZÁÉÍÓÚÀÈÊÔ¿¡"«]|i{1,3}v?\\.))', // C. Incorrecto
    '\\(([a-e])\\)', // (a) en minúscula dentro de la explicación
  ].join('|'),
  'g',
);

export const stripPrefix = (option) => String(option).replace(PREFIX, '');

export const hasCrossReferences = (options) => options.some((o) => CROSS_REF.test(stripPrefix(o)));

/**
 * Cambia las letras que aparecen en un texto según el nuevo orden.
 * oldToNew[i] = posición nueva de la opción que originalmente estaba en i.
 */
export function remapLetters(text, oldToNew) {
  if (!text) return text;
  const protectedNames = [];
  const shielded = text.replace(SET_NAME, (m) => {
    protectedNames.push(m);
    return `\u0000${protectedNames.length - 1}\u0000`;
  });
  const swap = (letter) => {
    const oldIdx = LETTERS.indexOf(letter);
    const newIdx = oldToNew[oldIdx];
    return newIdx === undefined ? letter : LETTERS[newIdx];
  };
  const remapped = shielded.replace(LETTER_REF, (match, l1, word, l2, l3, l4) => {
    if (l1) return `${swap(l1)})`;
    if (l2) return `${word}${swap(l2)}`;
    if (l3) return `${swap(l3)}.`;
    if (l4) return `(${swap(l4.toUpperCase()).toLowerCase()})`;
    return match;
  });
  return remapped.replace(/\u0000(\d+)\u0000/g, (_, i) => protectedNames[Number(i)]);
}

function fisherYates(n, random) {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/**
 * Prepara una pregunta para jugarla: opciones sin prefijo de letra,
 * en orden aleatorio, con la explicación adaptada al nuevo orden.
 * Guarda la versión original en `original` para poder volver a barajarla
 * (repaso de fallos) o traducirla a mitad de partida.
 */
export function prepareQuestion(question, random = Math.random) {
  const base = question.original || question;
  const n = base.options.length;
  const order = hasCrossReferences(base.options) ? Array.from({ length: n }, (_, i) => i) : fisherYates(n, random);
  const oldToNew = [];
  order.forEach((origIdx, newIdx) => { oldToNew[origIdx] = newIdx; });

  return {
    ...base,
    original: base,
    options: order.map((i) => stripPrefix(base.options[i])),
    optionMapping: order,
    correctAnswer: oldToNew[base.correctAnswer],
    explanation: remapLetters(base.explanation, oldToNew),
  };
}

/** Aplica a otra versión (p. ej. otro idioma) el mismo orden ya sorteado. */
export function applyOrder(question, order) {
  const oldToNew = [];
  order.forEach((origIdx, newIdx) => { oldToNew[origIdx] = newIdx; });
  return {
    question: question.question,
    options: order.map((i) => stripPrefix(question.options[i])),
    explanation: remapLetters(question.explanation, oldToNew),
  };
}
