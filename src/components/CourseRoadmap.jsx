import React, { useMemo, useState } from 'react';
import { cursoCompleto } from '../data/curso';

function CourseRoadmap({ moduloActual = 0, lenguaje }) {
  const [expandido, setExpandido] = useState(false);

  const modulo = useMemo(
    () => cursoCompleto.find((item) => item.id === moduloActual) || cursoCompleto[0],
    [moduloActual]
  );

  const modulosVisibles = expandido
    ? cursoCompleto
    : cursoCompleto.filter((item) => item.id <= Math.max(moduloActual + 2, 3));

  return (
    <section className="course-roadmap">
      <div className="roadmap-header">
        <div>
          <span>MAPA DEL CURSO {lenguaje ? `// RUTA ${lenguaje.toUpperCase()}` : ''}</span>
          <h3>Nivel {modulo.id}: {modulo.titulo}</h3>
          <p>{modulo.objetivo}</p>
        </div>
        <button type="button" onClick={() => setExpandido((valor) => !valor)}>
          {expandido ? 'VER RUTA CORTA' : 'VER CURSO COMPLETO'}
        </button>
      </div>

      <div className="roadmap-track">
        {modulosVisibles.map((item) => {
          const estado = item.id < moduloActual ? 'is-done' : item.id === moduloActual ? 'is-current' : 'is-next';

          return (
            <article className={`roadmap-node ${estado}`} key={item.id}>
              <strong>{String(item.id).padStart(2, '0')}</strong>
              <h4>{item.titulo}</h4>
              <p>{item.temas.slice(0, 4).join(' / ')}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default CourseRoadmap;
