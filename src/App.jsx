import React, { useState, useEffect, useMemo, useCallback, createContext, useContext } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { SITE } from './site.config';
import { CERT_LIST, DEFAULT_CERT } from './certs';
import { setLanguage, t } from './i18n';
import AdComponent from './components/AdComponent';
import CookieBanner from './components/CookieBanner';
import Seo from './components/Seo';
import { ct, LANGS } from './i18n_chrome';
import { IllustrationSprite, Illus } from './components/Illustrations';

/* ── Contexto del sitio ──────────────────────────────────── */

const SiteContext = createContext({ lang: 'es', cert: DEFAULT_CERT, darkMode: false });
export const useSite = () => useContext(SiteContext);

const readStored = (key, fallback) => {
  if (typeof window === 'undefined') return fallback;
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
};

const APP_PATHS = ['/simulador', '/apuntes', '/minijuego', '/estadisticas'];

// Solo mostramos anuncios en páginas de contenido editorial (portada, apuntes,
// guías y fichas de certificación). Nada en pantallas de la aplicación
// (simulador, minijuego, estadísticas), contacto, legales ni 404: AdSense no
// admite anuncios en pantallas sin contenido propio del editor.
const AD_PATHS = ['/apuntes', '/guias', '/certificaciones'];
export const showsAds = (pathname = '/') => {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return true;
  return AD_PATHS.some((p) => path === p || path.startsWith(`${p}/`));
};

/* ── Enlaces de navegación ───────────────────────────────── */

const NAV = [
  { to: '/simulador', key: 'navSimulator' },
  { to: '/apuntes', key: 'navNotes' },
  { to: '/guias', key: 'navGuides' },
  { to: '/minijuego', key: 'navMinigame' },
  { to: '/estadisticas', key: 'navStats' },
];

// Páginas que funcionan en los cuatro idiomas; el resto del contenido está en español
const MULTILINGUAL_PATHS = ['/simulador', '/minijuego', '/estadisticas', '/apuntes'];

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [lang, setLang] = useState(() => {
    const stored = readStored('istqb-lang', 'es');
    const initial = LANGS.includes(stored) ? stored : 'es';
    setLanguage(initial);
    return initial;
  });
  const [cert, setCert] = useState(() => readStored('istqb-cert', DEFAULT_CERT));
  const [darkMode, setDarkMode] = useState(() => readStored('istqb-dark', 'false') === 'true');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  // Al navegar: cerrar el menú móvil y subir al principio
  useEffect(() => {
    setMenuOpen(false);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  const toggleDark = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('istqb-dark', String(next));
      } catch {}
      return next;
    });
  }, []);

  const handleLanguageChange = useCallback((newLang) => {
    setLanguage(newLang);
    setLang(newLang);
    try {
      localStorage.setItem('istqb-lang', newLang);
    } catch {}
  }, []);

  const handleCertChange = useCallback((newCert) => {
    setCert(newCert);
    try {
      localStorage.setItem('istqb-cert', newCert);
    } catch {}
    // En un capítulo de apuntes, cambiar de certificación lleva al índice
    // de apuntes de la nueva (los capítulos no se corresponden entre sí).
    const m = location.pathname.match(/^\/apuntes\/([^/]+)/);
    const target = CERT_LIST.find((c) => c.key === newCert);
    if (m && target && m[1] !== target.slug) navigate('/apuntes');
  }, [location.pathname, navigate]);

  // Si se entra directamente a un capítulo, la pestaña de certificación
  // tiene que coincidir con la del enlace.
  useEffect(() => {
    const m = location.pathname.match(/^\/apuntes\/([^/]+)/);
    const fromUrl = m && CERT_LIST.find((c) => c.slug === m[1]);
    if (fromUrl) {
      setCert(fromUrl.key);
      try { localStorage.setItem('istqb-cert', fromUrl.key); } catch {}
    }
  }, [location.pathname]);

  const showCertBar = APP_PATHS.some((p) => location.pathname.startsWith(p));
  const ctx = useMemo(() => ({ lang, cert, darkMode, setCert: handleCertChange }), [lang, cert, darkMode, handleCertChange]);

  return (
    <SiteContext.Provider value={ctx}>
      <Seo />
      <div className={`app-container${darkMode ? ' dark-mode' : ''}`}>
        <IllustrationSprite />
        <a className="skip-link" href="#contenido">{ct(lang, 'skip')}</a>

        <header className="app-header">
          <Link to="/" className="app-title" title={SITE.name}>
            <span className="brand-mark" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="5 12.5 10 17.5 19 7" />
              </svg>
            </span>
            <span className="brand-text">ISTQB<span className="brand-accent">easy</span></span>
          </Link>

          <button
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="nav-principal"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="sr-only">{ct(lang, 'menu')}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
            </svg>
          </button>

          <nav id="nav-principal" className={`nav-links${menuOpen ? ' open' : ''}`} aria-label="Navegación principal">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-btn${isActive ? ' active' : ''}`}
              >
                {ct(lang, item.key)}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <div className="lang-selector" role="group" aria-label={ct(lang, 'langLabel')}>
              {LANGS.map((l) => (
                <button
                  key={l}
                  className={`lang-btn ${lang === l ? 'active' : ''}`}
                  aria-pressed={lang === l}
                  onClick={() => handleLanguageChange(l)}
                >
                  {l}
                </button>
              ))}
            </div>
            <button
              onClick={toggleDark}
              className="dark-toggle"
              aria-label={darkMode ? 'Activar modo claro' : 'Activar modo oscuro'}
              title={darkMode ? 'Modo claro' : 'Modo oscuro'}
            >
              {darkMode ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
          </div>
        </header>

        {showCertBar && (
          <div className="cert-bar" role="tablist" aria-label="Certificación">
            {CERT_LIST.map((c) => (
              <button
                key={c.key}
                role="tab"
                aria-selected={cert === c.key}
                className={`cert-btn ${cert === c.key ? 'active' : ''}`}
                onClick={() => handleCertChange(c.key)}
              >
                <span className="cert-code">{c.code}</span>
                <span className="cert-name">{c.name}</span>
              </button>
            ))}
          </div>
        )}

        {lang !== 'es' && !MULTILINGUAL_PATHS.some((p) => location.pathname.startsWith(p)) && (
          <div className="lang-notice" role="note" lang={lang}>
            <p>
              {ct(lang, 'spanishOnly')}{' '}
              <Link to="/simulador">{ct(lang, 'spanishOnlyLink')}</Link>
            </p>
          </div>
        )}

        <main className={`main-content${location.pathname === '/' ? ' main-wide' : ''}${/^\/(apuntes\/[^/]+\/capitulo-|guias\/.)/.test(location.pathname) ? ' main-reading' : ''}`} id="contenido">
          <Outlet />
        </main>

        {showsAds(location.pathname) && (
          <div className="ad-footer-slot">
            <AdComponent adSlot={SITE.adSlot} />
          </div>
        )}

        <footer className="site-footer">
          <div className="footer-top">
            <div className="footer-remember">
              <div>
                <p className="mini-label">{ct(lang, 'fRememberLabel')}</p>
                <p className="footer-remember-text" dangerouslySetInnerHTML={{ __html: ct(lang, 'fRemember') }} />
              </div>
              <Illus name="sheet" className="footer-remember-ill" />
            </div>
            <div className="footer-block">
              <div>
                <p className="footer-block-title">ISTQBeasy.com</p>
                <p>{ct(lang, 'fBlock')}</p>
                <Link className="btn btn-secondary" to="/contacto">{ct(lang, 'fReport')} <span className="arrow" aria-hidden="true">→</span></Link>
              </div>
              <Illus name="diploma" className="footer-block-ill" />
            </div>
          </div>
          <div className="footer-grid">
            <div className="footer-col">
              <h2 className="footer-title">{ct(lang, 'fStudy')}</h2>
              <Link to="/simulador">{ct(lang, 'fSimulator')}</Link>
              <Link to="/apuntes">{ct(lang, 'fNotes')}</Link>
              <Link to="/guias">{ct(lang, 'fGuides')}</Link>
              <Link to="/minijuego">{ct(lang, 'fMinigame')}</Link>
              <Link to="/estadisticas">{ct(lang, 'fStats')}</Link>
            </div>
            <div className="footer-col">
              <h2 className="footer-title">{ct(lang, 'fCerts')}</h2>
              {CERT_LIST.map((c) => (
                <Link key={c.key} to={`/certificaciones/${c.slug}`}>{c.label}</Link>
              ))}
              <a href={SITE.official.istqb} target="_blank" rel="noopener noreferrer nofollow">
                {ct(lang, 'fOfficial')} ↗
              </a>
              <a href={SITE.official.glossary} target="_blank" rel="noopener noreferrer nofollow">
                {ct(lang, 'fGlossary')} ↗
              </a>
            </div>
            <div className="footer-col">
              <h2 className="footer-title">{ct(lang, 'fProject')}</h2>
              <Link to="/sobre">{ct(lang, 'fAbout')}</Link>
              <Link to="/contacto">{ct(lang, 'fContact')}</Link>
              <a href={SITE.bmcUrl} target="_blank" rel="noopener noreferrer">{ct(lang, 'fCoffee')} ☕</a>
            </div>
            <div className="footer-col">
              <h2 className="footer-title">{ct(lang, 'fLegal')}</h2>
              <Link to="/aviso-legal">{ct(lang, 'fNotice')}</Link>
              <Link to="/privacidad">{ct(lang, 'fPrivacy')}</Link>
              <Link to="/cookies">{ct(lang, 'fCookies')}</Link>
              <button
                type="button"
                className="footer-linklike"
                onClick={() => document.dispatchEvent(new CustomEvent('open-consent'))}
              >
                {ct(lang, 'fCookieChange')}
              </button>
            </div>
          </div>

          <p className="footer-disclaimer">
            {ct(lang, 'fDisclaimer', { date: new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric' }).format(new Date(SITE.legal.lastUpdated)) })}
          </p>
          <p className="footer-copy">
            © {SITE.founded}{new Date().getFullYear() > Number(SITE.founded) ? `–${new Date().getFullYear()}` : ''} {SITE.name} · Creado por vibbelabs
          </p>
        </footer>

        <CookieBanner lang={lang} />
      </div>
    </SiteContext.Provider>
  );
}

export { t };
export default App;
