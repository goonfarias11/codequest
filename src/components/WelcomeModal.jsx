import React, { useState } from 'react';

const mensajesBienvenida = [
  {
    titulo: 'Bienvenido a CODE_QUEST',
    texto: 'Estas entrando a un simulador de hacking educativo. Cada sector esta protegido por un desafio de programacion.'
  },
  {
    titulo: 'Quien es M.E.N.T.O.R',
    texto: 'M.E.N.T.O.R es una IA aliada. Te dara pistas cortas antes de cada mision, como una transmision tactica dentro del sistema.'
  },
  {
    titulo: 'Como se juega',
    texto: 'Lee la mision, escribe codigo en la consola y ejecutalo. Si tu solucion cumple la condicion, el monitor se desbloquea y avanzas.'
  },
  {
    titulo: 'Tu objetivo',
    texto: 'Aprender conceptos de programacion paso a paso: variables, bucles, JavaScript y control de flujo. Cada error tambien da informacion.'
  }
];

function WelcomeModal({ onFinalizar }) {
  const [indice, setIndice] = useState(0);
  const actual = mensajesBienvenida[indice];
  const esUltimo = indice === mensajesBienvenida.length - 1;

  const avanzar = () => {
    if (esUltimo) {
      onFinalizar();
      return;
    }

    setIndice((valor) => valor + 1);
  };

  return (
    <div className="welcome-overlay" aria-live="polite">
      <div className="welcome-modal">
        <div className="welcome-brand">
          <span className="welcome-sigil">CQ</span>
          <div>
            <p>CODE_QUEST v1.0</p>
            <span>PROTOCOLO DE INGRESO</span>
          </div>
        </div>

        <div className="welcome-transmission">
          <p className="welcome-speaker">M.E.N.T.O.R &gt; {actual.titulo}</p>
          <p>{actual.texto}</p>
          <span className="cursor-blink">_</span>
        </div>

        <div className="welcome-rules">
          <span>1. Leer transmision</span>
          <span>2. Escribir codigo</span>
          <span>3. Ejecutar y aprender</span>
        </div>

        <div className="welcome-footer">
          <span>{String(indice + 1).padStart(2, '0')} / {String(mensajesBienvenida.length).padStart(2, '0')}</span>
          <div className="welcome-actions">
            {!esUltimo && (
              <button className="welcome-skip" type="button" onClick={onFinalizar}>
                INICIAR HACKING
              </button>
            )}
            <button className="welcome-button" type="button" onClick={avanzar}>
              {esUltimo ? 'ENTRAR AL SISTEMA' : 'CONTINUAR >'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WelcomeModal;
