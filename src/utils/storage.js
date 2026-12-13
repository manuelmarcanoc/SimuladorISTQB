// Shared localStorage helpers for wrong questions (to avoid circular imports)
// Las claves se separan por certificación: CTFL mantiene la clave histórica.
const WRONG_KEY = 'istqb_wrong_questions';

export function wrongKey(cert) {
  return !cert || cert === 'ctfl' ? WRONG_KEY : `${WRONG_KEY}_${cert}`;
}

export function saveWrongQuestions(questions, cert) {
  try {
    localStorage.setItem(wrongKey(cert), JSON.stringify(questions));
  } catch {}
}

export function loadWrongQuestions(cert) {
  try {
    const raw = localStorage.getItem(wrongKey(cert));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Bolsa de fallos acumulada entre partidas: se añaden las preguntas falladas
 * y se quitan las que se aciertan en una partida posterior. Así "Repasar mis
 * fallos" no depende solo del último examen.
 */
export function updateWrongPool(questions, answers, cert) {
  const pool = loadWrongQuestions(cert);
  const byId = new Map(pool.map((q) => [String(q.id), q]));
  questions.forEach((q, i) => {
    const a = answers[i];
    if (!a) return;
    const key = String(q.id);
    if (a.isCorrect) byId.delete(key);
    else byId.set(key, q.original || q);
  });
  const next = [...byId.values()].slice(-200); // límite razonable de almacenamiento
  saveWrongQuestions(next, cert);
  return next;
}
