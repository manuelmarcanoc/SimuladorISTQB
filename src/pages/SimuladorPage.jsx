import React from 'react';
import { Link } from 'react-router-dom';
import Quiz from '../components/Quiz';
import Breadcrumbs from '../components/Breadcrumbs';
import { useSite } from '../App';
import { getCert } from '../certs';
import { ct } from '../i18n_chrome';


const SimuladorPage = () => {
  const { lang, cert } = useSite();
  const info = getCert(cert);

  return (
    <div className="page">
      <Breadcrumbs items={[{ name: 'Inicio', path: '/' }, { name: ct(lang, 'navSimulator') }]} />

      <header className="page-header">
        <h1>{ct(lang, 'simTitle', { cert: info.label })}</h1>
        <p className="page-lede">{ct(lang, 'simLede', { n: info.questionCount, q: info.exam.questions, min: info.exam.minutes, pct: info.exam.passPct })}</p>
      </header>

      {lang !== 'es' && !info.hasTranslations && (
        <p className="lang-notice-inline" role="note">{ct(lang, 'onlySpanishBank', { cert: info.code })}</p>
      )}

      <Quiz language={lang} cert={cert} />

      {lang === 'es' && (
      <section className="section section-quiet">
        <h2>Cómo sacarle partido</h2>
        <ul className="prose-list">
          <li>
            Empieza por capítulos sueltos de 10 preguntas mientras estudias los{' '}
            <Link to="/apuntes">apuntes</Link>: acertar con el material fresco fija mucho mejor que
            hacer simulacros completos desde el primer día.
          </li>
          <li>
            Lee la explicación también cuando aciertes. Buena parte del examen se decide en
            distinguir dos opciones parecidas, y ahí es donde está el matiz.
          </li>
          <li>
            Usa <em>repasar mis fallos</em> antes de cada sesión nueva. Reúne lo que has fallado en
            todas tus partidas y lo va quitando cuando lo aciertas.
          </li>
          <li>
            Deja los cuatro simulacros fijos para las últimas semanas y hazlos de una sentada, sin
            pausas: el cansancio de lectura es parte de lo que se entrena, y al repetirlos ves si tu
            nota sube.
          </li>
        </ul>
        <p>
          Si vas a por el {info.key === 'ctfl' ? 'Foundation Level' : 'nivel avanzado de automatización'}, en la{' '}
          <Link to={`/certificaciones/${info.slug}`}>guía del {info.code}</Link> tienes la
          estructura del examen, el temario capítulo por capítulo y un plan de estudio.
        </p>
      </section>
      )}
    </div>
  );
};

export default SimuladorPage;
