import React from 'react';

function FeedbackPanel({ mensaje, completado, lenguaje }) {
  const colorActivo = lenguaje === 'javascript' ? '#f7df1e' : '#00ff66';
  const colorError = lenguaje === 'javascript' ? '#ff3b3b' : '#ff0055';
  const color = completado ? colorActivo : colorError;

  return (
    <div
      className="feedback-panel"
      style={{
        marginTop: '25px',
        padding: '15px 20px',
        background: '#121824',
        color,
        borderRadius: '8px',
        fontFamily: 'monospace',
        border: `1px solid ${completado ? colorActivo : colorError}`,
        fontSize: '14px'
      }}
    >
      <span style={{ color: '#94a3b8' }}>system_log$</span> <span className="terminal-text">{mensaje}</span>
    </div>
  );
}

export default FeedbackPanel;
