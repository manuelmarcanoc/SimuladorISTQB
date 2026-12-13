// ============================================================
//  Simulacros fijos (Examen 1–4)
//  Cada simulacro tiene siempre las mismas preguntas, elegidas
//  respetando el reparto por capítulos del examen real. Así se
//  puede repetir y comparar la nota entre intentos.
// ============================================================

export const MOCK_COUNT = 4;

// Generador pseudoaleatorio con semilla (mulberry32)
function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const idKey = (id) => String(id);

/**
 * Devuelve las preguntas del simulacro `mockNumber` (1..4).
 * Dentro de cada capítulo las preguntas se ordenan con una semilla fija y
 * cada simulacro toma un bloque distinto, de modo que se repiten lo menos posible.
 */
export function buildMockExam(bank, certInfo, mockNumber) {
  const blueprint = certInfo.examBlueprint;
  const selected = [];
  Object.entries(blueprint).forEach(([chapter, n]) => {
    const pool = bank
      .filter((q) => String(q.chapter) === String(chapter))
      .sort((a, b) => idKey(a.id).localeCompare(idKey(b.id)));
    if (pool.length === 0) return;
    const random = seeded(Number(chapter) * 7919 + certInfo.key.length * 104729);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const start = ((mockNumber - 1) * n) % pool.length;
    for (let k = 0; k < Math.min(n, pool.length); k++) {
      selected.push(pool[(start + k) % pool.length]);
    }
  });
  return selected;
}

// ── Mejores notas de cada simulacro ─────────────────────────
const mockKey = (cert) => `istqb_mock_results_${cert || 'ctfl'}`;

export function loadMockResults(cert) {
  try {
    return JSON.parse(localStorage.getItem(mockKey(cert))) || {};
  } catch {
    return {};
  }
}

export function saveMockResult(cert, mockNumber, pct) {
  try {
    const all = loadMockResults(cert);
    const prev = all[mockNumber];
    all[mockNumber] = {
      best: Math.max(prev?.best ?? 0, pct),
      last: pct,
      attempts: (prev?.attempts || 0) + 1,
      date: new Date().toISOString(),
    };
    localStorage.setItem(mockKey(cert), JSON.stringify(all));
  } catch {}
}
