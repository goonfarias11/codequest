import React, { useMemo, useState } from 'react';

function TutorialModal({ tutorial = [], lenguaje, onFinalizar }) {
  const [indice, setIndice] = useState(0);
  const mensajes = tutorial.length > 0 ? tutorial : ['Inicializando protocolo de ayuda...'];
  const esUltimo = indice === mensajes.length - 1;

  const tema = useMemo(() => {
    if (lenguaje === 'javascript') {
      return {
        borde: '#f7df1e',
        texto: '#facc15',
        sombra: 'rgba(247, 223, 30, 0.34)',
        avatar: '#0a0e17',
        avatarTexto: '#f7df1e'
      };
    }

    return {
      borde: '#00f0ff',
      texto: '#00ff66',
      sombra: 'rgba(0, 240, 255, 0.34)',
      avatar: '#08111f',
      avatarTexto: '#00f0ff'
    };
  }, [lenguaje]);

  const avanzar = () => {
    if (esUltimo) {
      onFinalizar();
      return;
    }

    setIndice((actual) => actual + 1);
  };

  return (
    <div className="tutorial-overlay" aria-live="polite">
      <div
        className="tutorial-modal"
        style={{
          borderColor: tema.borde,
          boxShadow: `0 0 22px ${tema.sombra}`
        }}
      >
        <div className="tutorial-header">
          <div
            className="mentor-avatar"
            style={{
              background: tema.avatar,
              borderColor: tema.borde,
              color: tema.avatarTexto
            }}
          >
            AI
          </div>
          <div>
            <p style={{ color: tema.borde, margin: 0, fontWeight: 'bold' }}>M.E.N.T.O.R &gt;</p>
            <p style={{ color: '#94a3b8', margin: '4px 0 0 0', fontSize: '12px' }}>
              TRANSMISION CIFRADA // {lenguaje.toUpperCase()}
            </p>
          </div>
        </div>

        <div className="tutorial-body">
          <p style={{ color: tema.texto }}>{mensajes[indice]}</p>
          <span className="cursor-blink" style={{ color: tema.borde }}>_</span>
        </div>

        <div className="tutorial-footer">
          <span style={{ color: '#64748b' }}>
            {String(indice + 1).padStart(2, '0')} / {String(mensajes.length).padStart(2, '0')}
          </span>
          <div className="tutorial-actions">
            {!esUltimo && (
              <button className="tutorial-skip" type="button" onClick={avanzar}>
                SIGUIENTE &gt;
              </button>
            )}
            <button
              type="button"
              className="tutorial-button"
              onClick={onFinalizar}
              style={{
                color: tema.borde,
                borderColor: tema.borde,
                boxShadow: `0 0 12px ${tema.sombra}`
              }}
            >
              INICIAR HACKEO
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TutorialModal;
