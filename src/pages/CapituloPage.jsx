import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import ChapterDiagram from '../components/ChapterDiagram';
import AdSlot from '../components/AdSlot';
import { Illus } from '../components/Illustrations';
import { getCert } from '../certs';
import { chaptersOf, chapterOf, notesFor } from '../notes';
import { SITE } from '../site.config';
import { useSite } from '../App';
import { ct } from '../i18n_chrome';

const cleanTitle = (title) => title.replace(/^(Cap\.|Ch\.|Chap\.)\s*\d+\s*[—-]\s*/i, '');
const HOT = /\s*[—-]\s*(LO MÁS PREGUNTADO|MOST TESTED|LES PLUS TESTÉS|O MAIS COBRADO)\s*$/i;
const ACCENTS = ['mustard', 'pink', 'blue', 'green', 'tomato'];

// Resalta el término antes de los dos puntos ("Término: explicación") y las flechas
function renderItem(text) {
  const colon = text.indexOf(':');
  let term = null;
  let rest = text;
  if (colon > 1 && colon < 70 && !/^\d+\./.test(text) && text.slice(0, colon).split(' ').length <= 8) {
    term = text.slice(0, colon + 1);
    rest = text.slice(colon + 1);
  }
  const withArrows = (s) => s.split(/(→|↔)/).map((part, i) => (part === '→' || part === '↔'
    ? <span className="note-arrow" key={i}>{part}</span> : part));
  return (
    <>
      {term && <strong className="note-term">{term}</strong>}
      {withArrows(rest)}
    </>
  );
}

const CapituloPage = ({ certKey, chapterId }) => {
  const { lang } = useSite();
  const cert = getCert(certKey);
  const chapter = chapterOf(certKey, chapterId, lang);
  const notes = notesFor(certKey, lang);
  const all = chaptersOf(certKey, lang);

  if (!chapter) {
    return (
      <div className="page page-narrow">
        <h1>{ct(lang, 'chapterNotFound')}</h1>
        <p><Link to="/apuntes">{ct(lang, 'backToNotes')}</Link></p>
      </div>
    );
  }

  const index = all.findIndex((c) => c.id === chapter.id);
  const prev = index > 0 ? all[index - 1] : null;
  const next = index < all.length - 1 ? all[index + 1] : null;
  const hasQuestions = cert.chapters.includes(chapter.id);
  const words = chapter.sections.reduce((n, s) => n + [s.heading, ...s.items, s.exam || ''].join(' ').split(/\s+/).length, 0);
  const readMinutes = Math.max(2, Math.round(words / 180));
  const bank = cert.chapterCounts[chapter.id];
  const examLabel = (notes.examLabel || ct(lang, 'examTag')).replace(/\s*:\s*$/, '');

  return (
    <div className="page notes-page">
      <Breadcrumbs
        items={[
          { name: 'Inicio', path: '/' },
          { name: ct(lang, 'notesNav'), path: '/apuntes' },
          { name: cert.code, path: `/certificaciones/${cert.slug}` },
          { name: `${ct(lang, 'chapterWord')} ${chapter.id}` },
        ]}
      />

      <article>
        <header className="notes-hero">
          <div className="notes-hero-copy">
            <p className="mini-label">
              {cert.label} · {ct(lang, 'chapterWord')} {chapter.id} {ct(lang, 'ofWord')} {all.length}
            </p>
            <h1>{cleanTitle(chapter.title)}</h1>
            <ul className="notes-chips">
              <li>{chapter.sections.length} {ct(lang, 'blocksWord')}</li>
              <li>~{readMinutes} {ct(lang, 'readMin')}</li>
              {hasQuestions && bank ? <li>{bank} {ct(lang, 'bankQs')}</li> : null}
              {chapter.subtitle && <li>{chapter.subtitle}</li>}
            </ul>
          </div>
          <div className="notes-hero-art" aria-hidden="true">
            <span className="notes-hero-num">{String(chapter.id).padStart(2, '0')}</span>
            <Illus name="notebook" className="notes-hero-ill" />
          </div>
        </header>

        <div className="notes-layout">
          <nav className="notes-toc" aria-label={ct(lang, 'inThisChapter')}>
            <p className="mini-label">{ct(lang, 'inThisChapter')}</p>
            <ol>
              {chapter.sections.map((section, i) => (
                <li key={section.heading}>
                  <a href={`#bloque-${i + 1}`}>
                    <span className={`toc-dot bg-${ACCENTS[i % ACCENTS.length]}`}>{i + 1}</span>
                    {section.heading.replace(HOT, '')}
                  </a>
                </li>
              ))}
            </ol>
            {hasQuestions && (
              <Link className="btn btn-primary notes-toc-btn" to="/simulador">
                {ct(lang, 'practiceChapter')} <span className="arrow" aria-hidden="true">→</span>
              </Link>
            )}
          </nav>

          <div className="notes-body">
            {cert.hasDiagrams && (
              <div className="notes-diagram-wrap">
                <ChapterDiagram chapterId={chapter.id} color="var(--ink)" language={lang} />
              </div>
            )}

            {chapter.sections.map((section, i) => {
              const hot = HOT.test(section.heading);
              const accent = ACCENTS[i % ACCENTS.length];
              return (
                <React.Fragment key={section.heading}>
                  <section className={`note-block accent-${accent}`} id={`bloque-${i + 1}`}>
                    <div className="note-block-head">
                      <span className={`note-num bg-${accent}`}>{String(i + 1).padStart(2, '0')}</span>
                      <h2>{section.heading.replace(HOT, '')}</h2>
                      {hot && <span className="hot-tag">{ct(lang, 'hotTag')}</span>}
                    </div>
                    <ul className="note-items">
                      {section.items.map((item, j) => (
                        <li key={j} className={/^\d+\./.test(item) ? 'is-numbered' : ''}>
                          {/^\d+\./.test(item) ? (
                            <>
                              <span className="note-step">{item.match(/^(\d+)\./)[1]}</span>
                              <span>{renderItem(item.replace(/^\d+\.\s*/, ''))}</span>
                            </>
                          ) : renderItem(item)}
                        </li>
                      ))}
                    </ul>
                    {section.exam && (
                      <aside className="exam-note">
                        <span className="exam-note-label">{examLabel}</span>
                        <p>{section.exam}</p>
                      </aside>
                    )}
                  </section>
                  {i === 1 && chapter.sections.length > 3 && <AdSlot variant="inline" />}
                </React.Fragment>
              );
            })}

            <section className="notes-next">
              <h2>{ct(lang, 'nextStepTitle')}</h2>
              <p>{hasQuestions ? ct(lang, 'nextStepText', { ch: chapter.id }) : ct(lang, 'nextStepNoQs')}</p>
              <p className="notes-official">
                {ct(lang, 'officialLine', { cert: cert.code })}{' '}
                <a href={cert.syllabusUrl} target="_blank" rel="noopener noreferrer nofollow">istqb.org ↗</a>{' · '}
                <a href={SITE.official.glossary} target="_blank" rel="noopener noreferrer nofollow">glossary.istqb.org ↗</a>
              </p>
            </section>

            <nav className="notes-pager" aria-label={ct(lang, 'inThisChapter')}>
              {prev ? (
                <Link className="notes-pager-card" to={`/apuntes/${cert.slug}/capitulo-${prev.id}`}>
                  <span className="mini-label">← {ct(lang, 'prevChapter')}</span>
                  <strong>{prev.id}. {cleanTitle(prev.title)}</strong>
                </Link>
              ) : <span />}
              {next && (
                <Link className="notes-pager-card is-next" to={`/apuntes/${cert.slug}/capitulo-${next.id}`}>
                  <span className="mini-label">{ct(lang, 'nextChapter')} →</span>
                  <strong>{next.id}. {cleanTitle(next.title)}</strong>
                </Link>
              )}
            </nav>
          </div>

          <div className="notes-side-ad">
            <AdSlot variant="side" />
          </div>
        </div>
      </article>
    </div>
  );
};

export default CapituloPage;
