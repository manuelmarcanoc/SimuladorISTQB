import React from 'react';
import { Link } from 'react-router-dom';
import { CERT_LIST, TOTAL_QUESTIONS } from '../certs';
import { ARTICLES } from '../data/articles';
import { SITE } from '../site.config';
import { chaptersOf } from '../notes';
import { FAQ } from '../data/faq_data';
import HeroQuestion from '../components/HeroQuestion';

const TOTAL_CHAPTERS = CERT_LIST.reduce((acc, c) => acc + chaptersOf(c.key).length, 0);

const HomePage = () => (
  <div className="page home">
    <section className="hero">
      <div className="hero-copy">
        <h1 className="hero-title">Practica el examen ISTQB hasta que aprobar sea lo normal</h1>
        <p className="hero-lede">
          {TOTAL_QUESTIONS} preguntas con la explicación de cada opción, apuntes de los{' '}
          {TOTAL_CHAPTERS} capítulos del syllabus y simulacros con el tiempo real del examen. Para el
          CTFL v4.0 y el CTAL-TAE v2.0, gratis y sin registrarte.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/simulador">Empezar un simulacro</Link>
          <Link className="btn btn-secondary" to="/apuntes">Ver los apuntes</Link>
        </div>
      </div>
      <HeroQuestion />
    </section>

    <section className="section">
      <h2>Elige tu certificación</h2>
      <div className="cert-cards">
        {CERT_LIST.map((cert) => (
          <article className="cert-card" key={cert.key}>
                        <h3>
              <Link to={`/certificaciones/${cert.slug}`}>{cert.label}</Link>
              <span className="cert-card-level">{cert.level}</span>
            </h3>
            <p className="cert-card-summary">{cert.summary}</p>
            <ul className="cert-card-facts">
              <li>
                <span>Examen</span>
                <strong className="tabular">{cert.exam.questions} preguntas en {cert.exam.minutes} min</strong>
              </li>
              <li>
                <span>Para aprobar</span>
                <strong className="tabular">{cert.exam.passPct}% ({cert.exam.passPoints}/{cert.exam.points} puntos)</strong>
              </li>
              <li>
                <span>Requisitos</span>
                <strong>{cert.key === 'ctfl' ? 'Ninguno' : 'CTFL + experiencia'}</strong>
              </li>
            </ul>
            <p className="cert-card-links">
              <Link to={`/certificaciones/${cert.slug}`}>Guía de la certificación</Link>
              <Link to="/simulador">Practicar ahora</Link>
            </p>
          </article>
        ))}
      </div>
    </section>

    <section className="section">
      <h2>Cómo se estudia aquí</h2>
      <ol className="steps">
        <li>
          <h3>Lee el capítulo</h3>
          <p>
            Los apuntes resumen cada sección del syllabus en frases accionables y cierran con un
            bloque <em>En el examen</em> que dice qué se pregunta de ahí y con qué trampas.
          </p>
        </li>
        <li>
          <h3>Practica ese capítulo</h3>
          <p>
            Filtra el simulador por capítulo y haz tandas cortas. Cada respuesta trae la
            justificación completa, así que un fallo se convierte en algo aprendido en el momento.
          </p>
        </li>
        <li>
          <h3>Repite lo que fallaste</h3>
          <p>
            <em>Repasar mis fallos</em> reúne las preguntas que has fallado en todas tus partidas y
            las va quitando a medida que las aciertas. Casi siempre son cuatro conceptos, no cuarenta.
          </p>
        </li>
        <li>
          <h3>Simula el examen completo</h3>
          <p>
            Los cuatro simulacros fijos tienen siempre las mismas 40 preguntas y el reparto por
            capítulos del examen real, así puedes repetirlos y ver si tu nota sube.
          </p>
        </li>
      </ol>
    </section>

    <section className="section">
      <h2>Guías recientes</h2>
      <div className="teaser-grid">
        {ARTICLES.slice(0, 3).map((article) => (
          <article className="teaser" key={article.id}>
            <h3><Link to={`/guias/${article.id}`}>{article.title}</Link></h3>
            <p>{article.description}</p>
            <p className="teaser-meta">{article.readTime} de lectura</p>
          </article>
        ))}
      </div>
      <p className="section-more"><Link to="/guias">Ver todas las guías</Link></p>
    </section>

    <section className="section">
      <h2>Preguntas frecuentes</h2>
      <div className="faq">
        {FAQ.map((item) => (
          <details className="faq-item" key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>

    <section className="section section-quiet">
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
