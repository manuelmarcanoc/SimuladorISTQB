import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import { CERT_LIST } from '../certs';
import { chaptersOf, notesFor } from '../notes';
import { useSite } from '../App';
import { ct } from '../i18n_chrome';

const cleanTitle = (title) => title.replace(/^(Cap\.|Ch\.|Chap\.)\s*\d+\s*[—-]\s*/i, '');
const HOT = /\s*[—-]\s*(LO MÁS PREGUNTADO|MOST TESTED|LES PLUS TESTÉS|O MAIS COBRADO)\s*$/i;
const ACCENTS = ['mustard', 'pink', 'blue', 'green', 'tomato', 'stone'];

const ApuntesIndexPage = () => {
  const { lang, cert: currentCert } = useSite();
  const certs = CERT_LIST.filter((c) => c.key === currentCert);
  const visible = certs.length ? certs : CERT_LIST.slice(0, 1);
  return (
    <div className="page notes-index">
      <Breadcrumbs items={[{ name: 'Inicio', path: '/' }, { name: ct(lang, 'notesNav') }]} />

      <header className="page-header">
        <h1>{ct(lang, 'notesTitle')}</h1>
        <p className="page-lede">{ct(lang, 'notesLede')}</p>
      </header>

      {visible.map((cert) => {
        const notes = notesFor(cert.key, lang);
        const chapters = chaptersOf(cert.key, lang);
        return (
          <section className="notes-cert" key={cert.key}>
            <div className="notes-cert-head">
              <h2><Link to={`/certificaciones/${cert.slug}`}>{cert.label}</Link></h2>
              <span className="mini-label">{cert.level}</span>
            </div>

            <div className="chapter-tiles">
              {chapters.map((chapter, i) => (
                <Link className={`chapter-tile bg-${ACCENTS[i % ACCENTS.length]}`} key={chapter.id} to={`/apuntes/${cert.slug}/capitulo-${chapter.id}`}>
                  <span className="chapter-tile-num">{String(chapter.id).padStart(2, '0')}</span>
                  <h3>{cleanTitle(chapter.title)}</h3>
                  <ul>
                    {chapter.sections.slice(0, 3).map((section) => (
                      <li key={section.heading}>{section.heading.replace(HOT, '')}</li>
                    ))}
                    {chapter.sections.length > 3 && <li>{ct(lang, 'moreSections', { n: chapter.sections.length - 3 })}</li>}
                  </ul>
                  <span className="mini-label chapter-tile-go">
                    <span>{ct(lang, 'openChapter')}</span><span className="arrow" aria-hidden="true">→</span>
                  </span>
                </Link>
              ))}
            </div>

            <div className="notes-cert-foot">
              <div className="notes-exam-line">
                <h3>{ct(lang, 'examInOneLine', { cert: cert.code })}</h3>
                <p>{ct(lang, 'examLine', { q: cert.exam.questions, min: cert.exam.minutes, pass: cert.exam.passPoints, points: cert.exam.points, pct: cert.exam.passPct })}</p>
                <Link className="btn btn-secondary" to="/simulador">{ct(lang, 'practiceIn', { cert: cert.code })} <span className="arrow" aria-hidden="true">→</span></Link>
              </div>
              {notes.examOverview && (
                <div className="notes-keys">
                  <h3>{ct(lang, 'keysExamDay')}</h3>
                  <ul>
                    {notes.examOverview.map((tip, i) => <li key={i}>{tip}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default ApuntesIndexPage;
