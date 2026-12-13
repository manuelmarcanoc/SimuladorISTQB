import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Pregunta de muestra de la portada: se puede contestar sin salir de la página.
const SAMPLE = {
  chapter: 'CTFL v4.0, capítulo 4',
  question:
    'Un sistema de reservas cobra el billete completo a partir de 13 años, la mitad de 3 a 12 y nada de 0 a 2. Con el análisis de valores límite de 2 valores, ¿qué valores hay que probar para la partición de 3 a 12 años?',
  options: ['3 y 12', '2, 3, 12 y 13', '2, 3, 4, 11, 12 y 13', '0, 2, 3, 12 y 13'],
  correct: 1,
  explanation:
    'Con 2 valores se prueba cada límite y su vecino de la partición de al lado: 2 y 3 en la frontera inferior, 12 y 13 en la superior. La opción con seis valores corresponde a la variante de 3 valores.',
};

const LETTERS = ['A', 'B', 'C', 'D'];

const HeroQuestion = () => {
  const [picked, setPicked] = useState(null);
  const answered = picked !== null;

  return (
    <aside className="sheet" aria-label="Pregunta de muestra">
      <p className="sheet-head">
        <span>Pregunta de muestra</span>
        <span>{SAMPLE.chapter}</span>
      </p>
      <p className="sheet-question">{SAMPLE.question}</p>
      <div className="sheet-options" role="group" aria-label="Opciones de respuesta">
        {SAMPLE.options.map((text, i) => {
          let state = '';
          if (answered && i === SAMPLE.correct) state = ' is-correct';
          else if (answered && i === picked) state = ' is-wrong';
          return (
            <button
              key={text}
              type="button"
              className={`option-btn${state}${answered ? '' : ''}`}
              onClick={() => setPicked(i)}
              disabled={answered}
              aria-pressed={picked === i}
            >
              <span className="option-letter" aria-hidden="true">{LETTERS[i]}</span>
              <span className="option-text">{text}</span>
            </button>
          );
        })}
      </div>
      {answered ? (
        <div className="sheet-result" role="status">
          <p className={picked === SAMPLE.correct ? 'sheet-verdict ok' : 'sheet-verdict ko'}>
            {picked === SAMPLE.correct ? 'Correcta.' : 'No es esa: la correcta es la B.'}
          </p>
          <p>{SAMPLE.explanation}</p>
          <Link to="/simulador">Practicar más preguntas como esta</Link>
        </div>
      ) : (
        <p className="sheet-hint">Elige una respuesta para ver la explicación.</p>
      )}
    </aside>
  );
};

export default HeroQuestion;
