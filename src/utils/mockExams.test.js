import { buildMockExam, MOCK_COUNT } from './mockExams';
import { CERTS } from '../certs';
import ctfl from '../data/questions.json';
import tae from '../data/questions_tae.json';

describe.each([['ctfl', ctfl], ['tae', tae]])('simulacros %s', (key, bank) => {
  const cert = CERTS[key];
  test('cada simulacro tiene las preguntas del examen real y sin repetidas', () => {
    for (let m = 1; m <= MOCK_COUNT; m++) {
      const exam = buildMockExam(bank, cert, m);
      expect(exam.length).toBe(cert.exam.questions);
      expect(new Set(exam.map((q) => q.id)).size).toBe(exam.length);
    }
  });
  test('siempre salen las mismas preguntas', () => {
    expect(buildMockExam(bank, cert, 2).map((q) => q.id)).toEqual(buildMockExam(bank, cert, 2).map((q) => q.id));
  });
  test('el reparto por capítulos coincide con el del examen', () => {
    const exam = buildMockExam(bank, cert, 1);
    Object.entries(cert.examBlueprint).forEach(([ch, n]) => {
      expect(exam.filter((q) => String(q.chapter) === ch).length).toBe(n);
    });
  });
});
