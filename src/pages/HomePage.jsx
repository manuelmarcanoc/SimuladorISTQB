import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CERT_LIST, TOTAL_QUESTIONS, CERTS } from '../certs';
import { SITE } from '../site.config';
import { chaptersOf } from '../notes';
import { FAQ } from '../data/faq_data';
import { ARTICLES } from '../data/articles';
import { Illus } from '../components/Illustrations';

const TOTAL_CHAPTERS = CERT_LIST.reduce((acc, c) => acc + chaptersOf(c.key).length, 0);
const LETTERS = ['A', 'B', 'C', 'D'];

/* ── Pregunta de muestra (se puede contestar en la portada) ── */
const SAMPLE = {
  options: ['3 y 12', '2, 3, 12 y 13', '2, 3, 4, 11, 12 y 13', '0, 2, 3, 12 y 13'],
  correct: 1,
};

const SampleQuestion = () => {
  const [picked, setPicked] = useState(null);
  const answered = picked !== null;
  return (
    <div className="piece qcard">
      <span className="piece tag-pink mini-label">Cap. 4 — Valores límite</span>
      <p className="qcard-head mini-label"><span>Ficha nº 1096</span><span>CTFL · Cap. 4</span></p>
      <p className="qcard-q">
        Billete gratis de 0 a 2 años, mitad de 3 a 12, completo desde 13. Con valores límite de 2
        valores, ¿qué pruebas para la partición de 3 a 12?
      </p>
      <div className="bubbles" role="group" aria-label="Opciones de respuesta">
        {SAMPLE.options.map((text, i) => {
          let state = '';
          if (answered && i === SAMPLE.correct) state = ' ok';
          else if (answered && i === picked) state = ' ko';
          return (
            <button key={text} type="button" className={`bubble${state}`} disabled={answered} onClick={() => setPicked(i)}>
              <i aria-hidden="true">{LETTERS[i]}</i>
              <span>{text}</span>
            </button>
          );
        })}
      </div>
      <p className="qfeedback" role="status">
        {!answered && 'Marca una burbuja para ver la explicación.'}
        {answered && picked === SAMPLE.correct && 'Correcta. Con 2 valores pruebas cada límite y su vecino: 2 y 3 abajo, 12 y 13 arriba.'}
        {answered && picked !== SAMPLE.correct && 'No es esa. La buena es la B: cada límite y su vecino, 2 y 3 abajo, 12 y 13 arriba.'}
      </p>
      {answered && <Link className="qcard-more" to="/simulador">Practicar más preguntas como esta <span className="arrow" aria-hidden="true">→</span></Link>}
      <span className="qcard-pencil" aria-hidden="true"><Illus name="pencil" /></span>
    </div>
  );
};

/* ── Destacados ─────────────────────────────────────────── */
const findArticle = (id) => ARTICLES.find((a) => a.id === id);

const BvaArt = () => (
  <svg className="ill" viewBox="0 0 170 90" aria-hidden="true">
    <rect x="10" y="34" width="150" height="22" fill="#fff" stroke="#1B1B1A" strokeWidth="1.5" />
    <rect x="58" y="34" width="54" height="22" fill="#7DBE7A" stroke="#1B1B1A" strokeWidth="1.5" />
    <path d="M58 24v42M112 24v42" stroke="#1B1B1A" strokeWidth="2" />
    <g fontFamily="IBM Plex Mono,monospace" fontSize="10" fill="#1B1B1A"><text x="44" y="80">2</text><text x="60" y="80">3</text><text x="98" y="80">12</text><text x="114" y="80">13</text></g>
    <circle cx="50" cy="45" r="3" fill="#E2583A" /><circle cx="64" cy="45" r="3" fill="#1B1B1A" /><circle cx="106" cy="45" r="3" fill="#1B1B1A" /><circle cx="120" cy="45" r="3" fill="#E2583A" />
  </svg>
);
const LevelsArt = () => (
  <svg className="ill" viewBox="0 0 150 100" aria-hidden="true">
    <g stroke="#1B1B1A" strokeWidth="1.5"><rect x="20" y="74" width="110" height="16" fill="#4A86D8" /><rect x="34" y="56" width="82" height="16" fill="#7DBE7A" /><rect x="48" y="38" width="54" height="16" fill="#E9B43A" /><rect x="62" y="20" width="26" height="16" fill="#EE9DB8" /></g>
  </svg>
);
const GtaaArt = () => (
  <svg className="ill" viewBox="0 0 150 100" aria-hidden="true">
    <g stroke="#1B1B1A" strokeWidth="1.5" fill="#fff"><rect x="25" y="8" width="100" height="18" /><rect x="25" y="30" width="100" height="18" /><rect x="25" y="52" width="100" height="18" /><rect x="25" y="74" width="100" height="18" /></g>
    <g fontFamily="IBM Plex Mono,monospace" fontSize="8.5" fill="#1B1B1A"><text x="32" y="20">GENERACIÓN</text><text x="32" y="42">DEFINICIÓN</text><text x="32" y="64">EJECUCIÓN</text><text x="32" y="86">ADAPTACIÓN</text></g>
  </svg>
);

const FEATURED = [
  { cat: ['tae'], to: '/simulador', bg: 'green', tag: 'Banco nuevo', art: <Illus name="laptop" />, title: `${CERTS.tae.questionCount} preguntas del CTAL-TAE`, text: 'Repartidas por los 8 capítulos según su peso en el syllabus, con más escenarios difíciles de 3 puntos.', meta: 'Diciembre 2026 · Avanzado' },
  { cat: ['ctfl', 'tae'], to: '/simulador', bg: 'mustard', tag: 'Simulacro', art: <Illus name="watch" />, title: 'Simulacros fijos 1–4', text: 'Siempre las mismas 40 preguntas con el reparto por capítulos del examen real. Repítelos y mira si tu nota sube.', meta: '40 preguntas · con reloj' },
  { cat: ['ctfl', 'guia'], to: '/guias/ejercicios-valores-limite-particiones', bg: 'pink', tag: 'Guía práctica', art: <BvaArt />, article: 'ejercicios-valores-limite-particiones' },
  { cat: ['ctfl', 'guia'], to: '/guias/niveles-y-tipos-de-prueba', bg: 'stone', tag: 'Guía', art: <LevelsArt />, article: 'niveles-y-tipos-de-prueba' },
  { cat: ['tae'], to: '/apuntes/ctal-tae/capitulo-3', bg: 'blue', tag: 'Apuntes', art: <GtaaArt />, title: 'La gTAA en una página', text: 'Las cuatro capas de la arquitectura de automatización y qué cambia en cada una cuando cambia el SUT.', meta: 'Apuntes · Cap. 3' },
  { cat: ['tae', 'guia'], to: '/guias/tests-flaky-como-eliminarlos', bg: 'tomato', tag: 'Guía', art: <Illus name="magnifier" />, article: 'tests-flaky-como-eliminarlos' },
].map((f) => {
  if (!f.article) return f;
  const a = findArticle(f.article);
  return a ? { ...f, title: a.title, text: a.description, meta: `Guía · ${a.readTime}` } : f;
});

const FILTERS = [
  { key: 'all', label: 'Todo' },
  { key: 'ctfl', label: 'CTFL' },
  { key: 'tae', label: 'TAE' },
  { key: 'guia', label: 'Guías' },
];

const Featured = () => {
  const [filter, setFilter] = useState('all');
  const items = FEATURED.filter((f) => filter === 'all' || f.cat.includes(filter));
  return (
    <section className="nb-sec" aria-labelledby="destacados">
      <div className="nb-head">
        <div>
          <p className="mini-label">Destacados del cuaderno</p>
          <h2 id="destacados">Lo último que ha entrado</h2>
          <p>Preguntas, guías y simulacros recientes. Filtra por certificación.</p>
        </div>
        <div className="filters" role="group" aria-label="Filtrar destacados">
          {FILTERS.map((f) => (
            <button key={f.key} type="button" className="filter" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>{f.label}</button>
          ))}
        </div>
      </div>
      <div className="nb-cards">
        {items.map((f) => (
          <Link className="nb-card" to={f.to} key={f.title}>
            <div className={`nb-card-art bg-${f.bg}`}><span className="mini-label nb-card-tag">{f.tag}</span>{f.art}</div>
            <div className="nb-card-body">
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <p className="nb-card-meta mini-label"><span>{f.meta}</span><span className="arrow" aria-hidden="true">→</span></p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

/* ── Cajones ────────────────────────────────────────────── */
const PILLARS = [
  { cls: 'p1', to: '/apuntes', kicker: 'Leer', count: `${TOTAL_CHAPTERS} caps.`, title: 'Fundamentos', text: 'Apuntes de cada capítulo con un bloque «En el examen» que dice qué se pregunta y con qué trampa.', ill: 'notebook', go: 'Ver apuntes' },
  { cls: 'p2', to: '/simulador', kicker: 'Practicar', count: `${TOTAL_QUESTIONS} preg.`, title: 'Práctica real', text: 'El simulador con opciones barajadas en cada partida, filtro por capítulo y explicación de cada respuesta.', ill: 'clipboard', go: 'Abrir simulador' },
  { cls: 'p3', to: '/guias', kicker: 'Aplicar', count: 'K3 · K4', title: 'Casos de examen', text: 'Escenarios con tablas, cálculos de riesgo y decisiones de automatización: lo que separa el 60% del 70%.', ill: 'magnifier', go: 'Ver casos resueltos' },
  { cls: 'p4', to: '/estadisticas', kicker: 'Medir', count: 'Tu progreso', title: 'Herramientas', text: 'Estadísticas por capítulo, tu capítulo más flojo y «Repasar mis fallos», que guarda lo fallado hasta que lo aciertas.', ill: 'laptop-stats', go: 'Mis estadísticas' },
  { cls: 'p5', to: '/guias', kicker: 'Ampliar', count: `${ARTICLES.length} guías`, title: 'Recursos', text: 'Guías largas, enlaces a los syllabus y al glosario oficial del ISTQB. Enlazamos las fuentes, no las copiamos.', ill: 'books', go: 'Leer guías' },
];

/* ── Nota adhesiva con casillas ─────────────────────────── */
const CHECKLIST = ['Leer el capítulo', 'Practicar ese capítulo', 'Repasar mis fallos', 'Simulacro con reloj', 'Repasar el glosario'];

const StickyNote = () => {
  const [done, setDone] = useState([true, true, false, false, false]);
  return (
    <div className="note">
      <p className="note-title">antes del examen:</p>
      {CHECKLIST.map((item, i) => (
        <label key={item}>
          <input type="checkbox" checked={done[i]} onChange={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))} />
          <span>{item}</span>
        </label>
      ))}
    </div>
  );
};

const LOG = [
  ['13 dic 2026', `+86 preguntas de CTAL-TAE`, true],
  ['13 dic 2026', 'Las opciones se barajan en cada partida'],
  ['13 dic 2026', 'Simulacros fijos 1–4 y repaso de fallos acumulado'],
  ['13 dic 2026', 'Tres guías prácticas del CTFL'],
  ['10 sep 2026', 'Rutas propias para apuntes y guías'],
];

const HomePage = () => (
  <div className="page home nb">
    {/* Portada */}
    <section className="nb-hero">
      <div className="nb-hero-copy">
        <p className="chip mini-label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" /></svg>
          Preparación ISTQB · ES EN FR PT
        </p>
        <h1 className="hero-title">
          Preguntas, apuntes, simulacros y fallos que por fin <span className="serif">entiendes</span>.
        </h1>
        <p className="hand"><b aria-hidden="true">+</b><span>leer el capítulo<br />practicarlo<br />repetir lo fallado</span></p>
        <p className="hero-lede">
          {TOTAL_QUESTIONS} preguntas con la explicación de cada opción, apuntes de los {TOTAL_CHAPTERS}{' '}
          capítulos del syllabus y cuatro simulacros fijos con el tiempo real del examen. Para el CTFL
          v4.0 y el CTAL-TAE v2.0, gratis, sin registro y hecho por un tester que también tuvo que
          aprobarlo.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/simulador">Hacer un simulacro <span className="arrow" aria-hidden="true">→</span></Link>
          <Link className="btn btn-secondary" to="/apuntes">Ver los apuntes</Link>
        </div>
      </div>

      <div className="board" aria-label="Piezas del cuaderno">
        <div className="illus ill-sheet" aria-hidden="true"><Illus name="sheet" /></div>
        <div className="illus ill-graded" aria-hidden="true"><Illus name="graded" /></div>
        <SampleQuestion />
        <div className="piece sticker">
          <Illus name="watch" className="sticker-watch" />
          <span className="mini-label">Modo examen</span>
          <strong>40 / 65</strong>
          <span className="mini-label">preg. · min</span>
        </div>
        <div className="piece weak">
          <span className="mini-label">Tu capítulo más flojo</span>
          <strong>Cap. 2 · Ciclo de vida</strong>
          <span className="weak-bar" aria-hidden="true"><span /></span>
          <span className="mini-label">38% de aciertos → repasar</span>
        </div>
      </div>
    </section>

    <Featured />

    {/* Cajones */}
    <section className="nb-sec" aria-labelledby="cajones">
      <div className="nb-head">
        <div>
          <p className="mini-label">Cómo está organizado</p>
          <h2 id="cajones">Cinco cajones del cuaderno</h2>
        </div>
        <p>Cada cajón responde a una pregunta del estudio: qué leo, qué practico, cómo se pregunta, cómo voy y dónde amplío.</p>
      </div>
      <div className="pillars">
        {PILLARS.map((p) => (
          <Link key={p.title} className={`pillar ${p.cls}`} to={p.to}>
            <span className="mini-label pillar-top"><span>{p.kicker}</span><span>{p.count}</span></span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <Illus name={p.ill} className="pillar-art" />
            <span className="mini-label pillar-go"><span>{p.go}</span><span className="arrow" aria-hidden="true">→</span></span>
          </Link>
        ))}
      </div>
    </section>

    {/* Enfoque */}
    <section className="nb-sec" aria-labelledby="enfoque">
      <div className="approach">
        <div><StickyNote /></div>
        <div>
          <p className="mini-label">El enfoque</p>
          <h2 id="enfoque" className="nb-h3">Esto no es un curso con promesas</h2>
          <ol className="principles">
            <li><strong>Una explicación vale más que un acierto.</strong><span>Cada opción, también las incorrectas, dice por qué es o no es la buena.</span></li>
            <li><strong>El examen se entrena con reloj.</strong><span>Simulacros con los 65 o 90 minutos reales y el mismo reparto por capítulos.</span></li>
            <li><strong>Tus fallos marcan el plan.</strong><span>Lo que fallas se queda en tu bolsa de repaso hasta que lo aciertas.</span></li>
            <li><strong>Sin registro y sin humo.</strong><span>Tu progreso se queda en tu navegador. Las fuentes oficiales, enlazadas en istqb.org.</span></li>
          </ol>
        </div>
        <div className="log">
          <div className="log-head">
            <div>
              <p className="mini-label">Diario del banco</p>
              <h2 className="nb-h3">Herramienta viva</h2>
            </div>
            <Illus name="terminal" className="log-ill" />
          </div>
          <ol>
            {LOG.map(([date, text, isNew]) => (
              <li key={text}><span className="mini-label">{date}</span><span>{text}{isNew && <span className="new-badge">Nuevo</span>}</span></li>
            ))}
          </ol>
        </div>
      </div>
    </section>

    {/* Certificaciones */}
    <section className="nb-sec nb-pad" aria-labelledby="certs">
      <p className="mini-label">Las dos certificaciones</p>
      <h2 id="certs">Elige tu certificación</h2>
      <div className="cert-cards">
        {CERT_LIST.map((cert) => (
          <article className="cert-card" key={cert.key}>
            <h3>
              <Link to={`/certificaciones/${cert.slug}`}>{cert.label}</Link>
              <span className="cert-card-level">{cert.level}</span>
            </h3>
            <p className="cert-card-summary">{cert.summary}</p>
            <ul className="cert-card-facts">
              <li><span>Examen</span><strong className="tabular">{cert.exam.questions} preguntas en {cert.exam.minutes} min</strong></li>
              <li><span>Para aprobar</span><strong className="tabular">{cert.exam.passPct}% ({cert.exam.passPoints}/{cert.exam.points} puntos)</strong></li>
              <li><span>Requisitos</span><strong>{cert.key === 'ctfl' ? 'Ninguno' : 'CTFL + experiencia'}</strong></li>
            </ul>
            <p className="cert-card-links">
              <Link to={`/certificaciones/${cert.slug}`}>Guía de la certificación</Link>
              <Link to="/simulador">Practicar ahora</Link>
            </p>
          </article>
        ))}
      </div>
    </section>

    {/* Preguntas frecuentes */}
    <section className="nb-sec nb-pad" aria-labelledby="faq">
      <p className="mini-label">Dudas habituales</p>
      <h2 id="faq">Preguntas frecuentes</h2>
      <div className="faq">
        {FAQ.map((item) => (
          <details className="faq-item" key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>

    <section className="nb-sec nb-pad nb-about">
      <h2>Sobre este proyecto</h2>
      <p>
        ISTQBeasy lo mantiene {SITE.author.name}, {SITE.author.role}. Nació de una preparación
        propia: había material de pago y bancos de preguntas dudosos, pero poca práctica gratuita,
        en español y con explicaciones que enseñaran algo. Puedes leer{' '}
        <Link to="/sobre">cómo se elabora el contenido</Link> o{' '}
        <Link to="/contacto">escribirme</Link> si encuentras un error.
      </p>
      <p className="disclaimer-inline">
        ISTQBeasy es independiente y no está afiliado al ISTQB®. Los syllabus oficiales y los
        exámenes de muestra se descargan gratuitamente desde{' '}
        <a href={SITE.official.istqb} target="_blank" rel="noopener noreferrer nofollow">istqb.org</a>.
      </p>
    </section>
  </div>
);

export default HomePage;
