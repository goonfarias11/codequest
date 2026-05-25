import React, { useEffect, useMemo, useRef, useState } from 'react';

const mezclar = (items) => {
  const copia = [...items];

  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }

  return copia;
};

function CodeEditor({ codigoInicial, alEjecutar, lenguaje, bloqueado = false, comandoGuiado = [] }) {
  const [input, setInput] = useState(codigoInicial);
  const [fragmentosOrdenados, setFragmentosOrdenados] = useState([]);
  const [cantidadVisible, setCantidadVisible] = useState(1);
  const textareaRef = useRef(null);

  const tema = useMemo(() => {
    if (lenguaje === 'javascript') {
      return {
        titulo: '#f7df1e',
        texto: '#facc15',
        boton: '#f7df1e',
        sombra: 'rgba(247, 223, 30, 0.35)'
      };
    }

    return {
      titulo: '#00f0ff',
      texto: '#00ff66',
      boton: '#00f0ff',
      sombra: 'rgba(0, 240, 255, 0.3)'
    };
  }, [lenguaje]);

  useEffect(() => {
    setInput(codigoInicial);
    setFragmentosOrdenados(mezclar(comandoGuiado));
    setCantidadVisible(comandoGuiado.length > 0 ? 1 : 0);
  }, [codigoInicial, comandoGuiado]);

  const fragmentosVisibles = fragmentosOrdenados.slice(0, cantidadVisible);
  const quedanFragmentos = cantidadVisible < fragmentosOrdenados.length;

  const revelarFragmento = () => {
    setCantidadVisible((actual) => Math.min(actual + 1, fragmentosOrdenados.length));
  };

  const insertarFragmento = (fragmento) => {
    const textarea = textareaRef.current;
    const valor = fragmento.insertar ?? fragmento.label ?? fragmento;

    if (!textarea) {
      setInput((actual) => `${actual}${valor}`);
      return;
    }

    const inicio = textarea.selectionStart;
    const fin = textarea.selectionEnd;
    const nuevoCodigo = `${input.slice(0, inicio)}${valor}${input.slice(fin)}`;

    setInput(nuevoCodigo);

    requestAnimationFrame(() => {
      textarea.focus();
      const cursor = inicio + valor.length;
      textarea.setSelectionRange(cursor, cursor);
    });
  };

  return (
    <div
      className={bloqueado ? 'code-editor is-locked' : 'code-editor'}
      style={{ background: '#121824', padding: '25px', borderRadius: '8px', color: '#fff', border: '1px solid #1e293b' }}
    >
      <h3 style={{ color: tema.titulo, margin: '0 0 15px 0', fontSize: '14px' }}>
        CONSOLA DE CODIGO <span className="cursor-blink">_</span>
      </h3>
      <textarea
        ref={textareaRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows="10"
        spellCheck="false"
        disabled={bloqueado}
        style={{
          width: '100%',
          backgroundColor: '#0a0e17',
          color: tema.texto,
          fontFamily: 'monospace',
          fontSize: '14px',
          padding: '12px',
          boxSizing: 'border-box',
          border: '1px solid #1e293b',
          borderRadius: '4px',
          outline: 'none',
          resize: 'none',
          transition: 'border-color 0.25s ease, box-shadow 0.25s ease'
        }}
      />

      {comandoGuiado.length > 0 && (
        <div className="command-helper">
          <div className="command-helper-head">
            <span style={{ color: tema.titulo }}>FRAGMENTOS DEL COMANDO</span>
            <button
              type="button"
              className="fragment-reveal-button"
              onClick={revelarFragmento}
              disabled={bloqueado || !quedanFragmentos}
            >
              {quedanFragmentos ? 'REVELAR PIEZA' : 'TODAS VISIBLES'}
            </button>
          </div>

          <div className="fragment-tray">
            {fragmentosVisibles.map((fragmento, index) => (
              <button
                key={`${fragmento.label}-${index}`}
                type="button"
                className="fragment-chip"
                onClick={() => insertarFragmento(fragmento)}
                disabled={bloqueado}
                style={{
                  color: tema.texto,
                  borderColor: tema.titulo
                }}
              >
                {fragmento.label}
              </button>
            ))}
          </div>

          <p className="command-helper-hint">
            Las piezas aparecen al azar. Haz click en una pieza para insertarla donde este el cursor.
          </p>
        </div>
      )}

      <button
        className="run-button"
        onClick={() => alEjecutar(input)}
        disabled={bloqueado}
        style={{
          marginTop: '15px',
          padding: '10px 20px',
          backgroundColor: tema.boton,
          color: '#0a0e17',
          border: 'none',
          fontFamily: 'inherit',
          fontWeight: 'bold',
          cursor: 'pointer',
          borderRadius: '4px',
          boxShadow: `0 0 10px ${tema.sombra}`,
          transition: 'transform 0.2s ease, box-shadow 0.2s ease'
        }}
      >
        Ejecutar Codigo
      </button>
    </div>
  );
}

export default CodeEditor;
