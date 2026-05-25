import React from 'react';

const temas = {
  python: {
    fondo: 'linear-gradient(145deg, #121824 0%, #101525 55%, #1d1023 100%)',
    texto: '#94a3b8',
    activo: '#00ff66',
    bloqueado: '#ff0055',
    pista: '#00f0ff',
    sombraActiva: '0 0 24px rgba(0, 255, 102, 0.28)',
    sombraBloqueada: '0 0 24px rgba(255, 0, 85, 0.24)'
  },
  javascript: {
    fondo: 'linear-gradient(145deg, #070707 0%, #111111 58%, #2b2505 100%)',
    texto: '#f8fafc',
    activo: '#f7df1e',
    bloqueado: '#ff3b3b',
    pista: '#facc15',
    sombraActiva: '0 0 24px rgba(247, 223, 30, 0.32)',
    sombraBloqueada: '0 0 24px rgba(255, 59, 59, 0.22)'
  }
};

function HeroRunner() {
  return (
    <div className="hero-runner">
      <span className="hero-head"></span>
      <span className="hero-body"></span>
      <span className="hero-arm hero-arm-left"></span>
      <span className="hero-arm hero-arm-right"></span>
      <span className="hero-leg hero-leg-left"></span>
      <span className="hero-leg hero-leg-right"></span>
    </div>
  );
}

function EstadoPuerta({ completado, tema, lenguaje }) {
  const esJavascript = lenguaje === 'javascript';

  return (
    <div className="door-scene-wrap">
      <div className={`door-scene ${completado ? 'is-open' : 'is-closed'}`}>
        <div className="scene-floor"></div>
        <HeroRunner />
        <div className="stone-wall">
          <div className="door-light"></div>
          <div
            className="drawn-door"
            style={{
              borderColor: completado ? tema.activo : tema.bloqueado,
              boxShadow: completado ? `0 0 18px ${tema.activo}` : `0 0 18px ${tema.bloqueado}`
            }}
          >
            <span className="door-panel-line"></span>
            <span className="door-knob"></span>
          </div>
          {!completado && (
            <>
              <span className="lock-bar"></span>
              <span className="drawn-lock">
                <span className="lock-shackle"></span>
                <span className="lock-body"></span>
              </span>
            </>
          )}
          {completado && <span className="open-path"></span>}
        </div>
      </div>
      <p style={{ color: completado ? tema.activo : tema.bloqueado, fontWeight: 'bold' }}>
        {completado
          ? 'PUERTA ABIERTA: YA PUEDES AVANZAR'
          : esJavascript
            ? 'PUERTA JS BLOQUEADA: FALTA LA CLAVE CORRECTA'
            : 'PUERTA DE PIEDRA BLOQUEADA: NECESITA ENERGIA'}
      </p>
    </div>
  );
}

function EstadoPuente({ completado, tema }) {
  return (
    <div className="story-scene-wrap">
      <div className={`bridge-scene ${completado ? 'is-complete' : ''}`}>
        <div className="bridge-grid"></div>
        <span className="bot-unit">BOT</span>
        <span className="bridge-tile tile-1"></span>
        <span className="bridge-tile tile-2"></span>
        <span className="bridge-tile tile-3"></span>
        <span className="exit-beacon">EXIT</span>
      </div>
      <p style={{ color: completado ? tema.activo : tema.bloqueado, fontWeight: 'bold' }}>
        {completado ? 'RUTA SEGURA: EL ROBOT CRUZO LOS 3 TRAMOS' : 'PUENTE FRAGMENTADO: FALTAN 3 AVANCES'}
      </p>
    </div>
  );
}

function EstadoLlave({ completado, tema }) {
  return (
    <div className="story-scene-wrap">
      <div className={`key-scene ${completado ? 'is-complete' : ''}`}>
        <div className="terminal-tower">
          <span className="terminal-screen">{completado ? 'ACCESS OK' : 'KEY ?'}</span>
          <span className="terminal-slot"></span>
        </div>
        <div className="gold-key">
          <span className="key-head"></span>
          <span className="key-stem"></span>
          <span className="key-tooth tooth-a"></span>
          <span className="key-tooth tooth-b"></span>
        </div>
        <span className="js-signal">JS</span>
      </div>
      <p style={{ color: completado ? tema.activo : tema.bloqueado, fontWeight: 'bold' }}>
        {completado ? 'LLAVE DORADA SINCRONIZADA' : 'TERMINAL JS: ESPERANDO LLAVE DORADA'}
      </p>
    </div>
  );
}

function EstadoNucleo({ completado, tema }) {
  return (
    <div className="story-scene-wrap">
      <div className={`core-scene ${completado ? 'is-complete' : ''}`}>
        <div className="core-ring">
          <span className="core-eye"></span>
        </div>
        <div className="condition-panel">
          <span>IF</span>
          <span>energia &gt;= 80</span>
          <span>abrirPuerta()</span>
        </div>
        <span className="core-gate gate-left"></span>
        <span className="core-gate gate-right"></span>
      </div>
      <p style={{ color: completado ? tema.activo : tema.bloqueado, fontWeight: 'bold' }}>
        {completado ? 'NUCLEO EXPUESTO: FLUJO AUTORIZADO' : 'COMPUERTA LOGICA: ESPERANDO DECISION'}
      </p>
    </div>
  );
}

function renderEscena(nivel, completado, tema) {
  if (nivel.escena === 'bridge') {
    return <EstadoPuente completado={completado} tema={tema} />;
  }

  if (nivel.escena === 'key-console') {
    return <EstadoLlave completado={completado} tema={tema} />;
  }

  if (nivel.escena === 'core') {
    return <EstadoNucleo completado={completado} tema={tema} />;
  }

  return <EstadoPuerta completado={completado} tema={tema} lenguaje={nivel.lenguaje} />;
}

function VisualArea({ completado, nivel }) {
  const tema = temas[nivel.lenguaje] || temas.python;

  return (
    <div
      className={`visual-area ${completado ? 'is-unlocked' : 'is-locked'}`}
      style={{
        background: tema.fondo,
        padding: '20px',
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        border: `2px solid ${completado ? tema.activo : tema.bloqueado}`,
        boxShadow: completado ? tema.sombraActiva : tema.sombraBloqueada,
        minHeight: '330px'
      }}
    >
      <h3 style={{ color: tema.texto, margin: '0 0 8px 0', fontSize: '14px', textTransform: 'uppercase' }}>
        MONITOR DE MISION ({nivel.lenguaje.toUpperCase()})
      </h3>
      <p className="story-chapter" style={{ color: tema.pista }}>{nivel.historia}</p>

      {renderEscena(nivel, completado, tema)}

      <p className="story-caption">
        {completado ? nivel.estadoCompletado : nivel.estadoInicial}
      </p>
    </div>
  );
}

export default VisualArea;
