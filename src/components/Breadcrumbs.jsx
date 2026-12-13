import React from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../App';
import { ct } from '../i18n_chrome';

/** Migas de pan. El JSON-LD equivalente lo inyecta el mapa de rutas. */
const Breadcrumbs = ({ items }) => {
  const { lang } = useSite();
  return (
  <nav className="breadcrumbs" aria-label="Ruta de navegación">
    <ol>
      {items.map((item, i) => (
        <li key={item.path || item.name}>
          {i < items.length - 1 && item.path ? (
            <Link to={item.path}>{item.path === '/' ? ct(lang, 'home') : item.name}</Link>
          ) : (
            <span aria-current="page">{item.name}</span>
          )}
        </li>
      ))}
    </ol>
  </nav>
  );
};

export default Breadcrumbs;
