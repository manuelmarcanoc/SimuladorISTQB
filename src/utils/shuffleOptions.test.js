import { prepareQuestion, remapLetters, stripPrefix, hasCrossReferences } from './shuffleOptions';
import questionsEs from '../data/questions.json';
import questionsEn from '../data/questions_en.json';
import questionsFr from '../data/questions_fr.json';
import questionsPt from '../data/questions_pt.json';
import questionsTae from '../data/questions_tae.json';

const BANKS = { es: questionsEs, en: questionsEn, fr: questionsFr, pt: questionsPt, tae: questionsTae };
const LETTERS = 'ABCDE';

// Generador pseudoaleatorio con semilla, para que el test sea reproducible
const seeded = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

// "La opción C) es la respuesta correcta" y sus equivalentes
const CORRECT_CLAIM = /(?:opci[oó]n|option|opção)\s+([A-E])\)?\s+(?:es la respuesta correcta|is the correct answer|est la (?:bonne )?réponse correcte|é a resposta correta)/i;

describe('remapLetters', () => {
  test('cambia letras de opción y respeta nombres de exámenes de muestra', () => {
    const text = 'La opción C) es la respuesta correcta según la Muestra A. A. No es correcta. B) tampoco.';
    // A→D, B→C, C→A, D→B
    expect(remapLetters(text, [3, 2, 0, 1])).toBe(
      'La opción A) es la respuesta correcta según la Muestra A. D. No es correcta. C) tampoco.',
    );
  });

  test('con el orden original no cambia nada', () => {
    Object.values(BANKS).forEach((bank) => bank.forEach((q) => {
      expect(remapLetters(q.explanation, [0, 1, 2, 3, 4])).toBe(q.explanation);
    }));
  });
});

describe.each(Object.entries(BANKS))('barajado del banco %s', (_, bank) => {
  test('la opción correcta sigue siendo la misma tras barajar', () => {
    const random = seeded(42);
    bank.forEach((q) => {
      const p = prepareQuestion(q, random);
      expect(p.options[p.correctAnswer]).toBe(stripPrefix(q.options[q.correctAnswer]));
      expect([...p.options].sort()).toEqual(q.options.map(stripPrefix).sort());
    });
  });

  test('la explicación nombra la letra nueva de la respuesta correcta', () => {
    const random = seeded(7);
    bank.forEach((q) => {
      const p = prepareQuestion(q, random);
      const claim = p.explanation.match(CORRECT_CLAIM);
      if (claim) expect(claim[1]).toBe(LETTERS[p.correctAnswer]);
    });
  });

  test('volver a barajar una pregunta ya barajada parte del original', () => {
    const random = seeded(3);
    bank.slice(0, 30).forEach((q) => {
      const twice = prepareQuestion(prepareQuestion(q, random), random);
      expect(twice.options[twice.correctAnswer]).toBe(stripPrefix(q.options[q.correctAnswer]));
      expect(twice.original).toBe(q);
    });
  });
});

test('las preguntas con opciones tipo "A y B" no se barajan', () => {
  expect(hasCrossReferences(['A) Uno', 'B) Dos', 'C) A y B', 'D) Ninguna'])).toBe(true);
  const q = { options: ['Uno', 'Dos', 'Todas las anteriores', 'Ninguna'], correctAnswer: 2, explanation: 'C) correcta' };
  const p = prepareQuestion(q, () => 0);
  expect(p.options).toEqual(q.options);
  expect(p.correctAnswer).toBe(2);
});
