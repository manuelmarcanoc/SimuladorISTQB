import React from 'react';
import AdComponent from './AdComponent';
import { SITE } from '../site.config';
import { useSite } from '../App';
import { ct } from '../i18n_chrome';

/**
 * Hueco de anuncio con el espacio reservado (evita saltos de diseño al
 * cargar). variant: 'inline' dentro del texto, 'side' columna lateral fija.
 * Lleva la etiqueta «Publicidad» que pide la política de AdSense para que
 * no se confunda con el contenido.
 */
const AdSlot = ({ variant = 'inline' }) => {
  const { lang } = useSite();
  const label = ct(lang, 'adLabel');
  return (
  <aside className={`ad-slot ad-slot-${variant}`} aria-label={label}>
    <span className="ad-slot-label">{label}</span>
    <AdComponent
      adSlot={SITE.adSlot}
      format={variant === 'side' ? 'vertical' : 'auto'}
      style={{ minHeight: variant === 'side' ? '600px' : '250px', margin: 0 }}
    />
  </aside>
  );
};

export default AdSlot;
