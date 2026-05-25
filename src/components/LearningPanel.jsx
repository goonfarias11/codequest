import React from 'react';

function LearningPanel({ nivel }) {
  if (!nivel.leccion) {
    return null;
  }

  const color = nivel.lenguaje === 'javascript' ? '#f7df1e' : '#00f0ff';

  return (
    <section className="learning-panel" style={{ borderColor: color }}>
      <div className="learning-main">
        <span className="learning-label" style={{ color }}>LECCION DEL SECTOR</span>
        <h3>{nivel.leccion.objetivo}</h3>
        <p>{nivel.leccion.concepto}</p>
      </div>

      <div className="learning-grid">
        <div>
          <span>SINTAXIS</span>
          <code>{nivel.leccion.sintaxis}</code>
        </div>
        <div>
          <span>EJEMPLO</span>
          <code>{nivel.leccion.ejemplo}</code>
        </div>
        <div>
          <span>PISTA</span>
          <p>{nivel.leccion.pista}</p>
        </div>
      </div>
    </section>
  );
}

export default LearningPanel;
