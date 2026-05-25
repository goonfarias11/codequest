import React, { useEffect, useMemo, useState } from 'react';
import { niveles } from './data/niveles';
import VisualArea from './components/VisualArea';
import CodeEditor from './components/CodeEditor';
import FeedbackPanel from './components/FeedbackPanel';
import TutorialModal from './components/TutorialModal';
import WelcomeModal from './components/WelcomeModal';
import LearningPanel from './components/LearningPanel';
import CourseRoadmap from './components/CourseRoadmap';

const STORAGE_KEY = 'code_quest_nivel_actual';
const WELCOME_KEY = 'code_quest_bienvenida_vista';
const LANGUAGE_KEY = 'code_quest_lenguaje_activo';
const MENSAJE_INICIAL = 'SISTEMA ONLINE // Esperando inyeccion de codigo...';
const lenguajesDisponibles = [...new Set(niveles.map((nivel) => nivel.lenguaje))];

const getProgressKey = (lenguaje) => `${STORAGE_KEY}_${lenguaje}`;

const clampNivelGuardado = (valor, totalNiveles = niveles.length) => {
  if (totalNiveles <= 0) {
    return 0;
  }

  const numero = Number.parseInt(valor, 10);

  if (Number.isNaN(numero)) {
    return 0;
  }

  return Math.min(Math.max(numero, 0), totalNiveles - 1);
};

const quitarComentarios = (linea) => linea.replace(/#.*$/g, '').replace(/\/\/.*$/g, '');
const normalizarCodigo = (codigo) => codigo
  .split('\n')
  .map(quitarComentarios)
  .join('\n')
  .trim();

const compactarCodigo = (codigo) => normalizarCodigo(codigo).replace(/\s+/g, '');

const escaparRegex = (valor) => String(valor).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const validarNivel = (nivel, codigoUsuario) => {
  const codigo = normalizarCodigo(codigoUsuario);
  const compacto = compactarCodigo(codigoUsuario);

  if (nivel.tipo === 'variable') {
    const patron = new RegExp(`\\b${escaparRegex(nivel.variable)}\\s*=\\s*(-?\\d+)\\b`);
    const coincidencia = codigo.match(patron);

    if (!coincidencia) {
      return { ok: false, mensaje: nivel.errorGenerico };
    }

    const valor = Number.parseInt(coincidencia[1], 10);

    if (valor === nivel.valorEsperado) {
      return { ok: true, mensaje: nivel.exito };
    }

    return {
      ok: false,
      mensaje: typeof nivel.errorValor === 'function'
        ? nivel.errorValor(valor)
        : `>>> Valor incorrecto: se recibio ${valor}, se esperaba ${nivel.valorEsperado}.`
    };
  }

  if (nivel.tipo === 'python-for-range') {
    const patron = new RegExp(`for\\w+inrange\\(${nivel.repeticiones}\\):`);
    return patron.test(compacto)
      ? { ok: true, mensaje: nivel.exito }
      : { ok: false, mensaje: nivel.errorGenerico };
  }

  if (nivel.tipo === 'js-variable-string') {
    const patron = new RegExp(`\\b(?:const|let|var)\\s+${escaparRegex(nivel.variable)}\\s*=\\s*["']${escaparRegex(nivel.valorEsperado)}["']\\s*;?`);
    return patron.test(codigo)
      ? { ok: true, mensaje: nivel.exito }
      : { ok: false, mensaje: nivel.errorGenerico };
  }

  if (nivel.tipo === 'js-if-call') {
    const condicion = `${nivel.variable}${nivel.comparador}${nivel.valorEsperado}`;
    const llamada = `${nivel.llamada}();`;
    const tieneIf = compacto.includes(`if(${condicion})`) || compacto.includes(`if(${condicion}){`);
    const tieneLlamada = compacto.includes(llamada);

    return tieneIf && tieneLlamada
      ? { ok: true, mensaje: nivel.exito }
      : { ok: false, mensaje: nivel.errorGenerico };
  }

  return compacto.includes(nivel.solucion)
    ? { ok: true, mensaje: nivel.exito }
    : { ok: false, mensaje: nivel.errorGenerico };
};

function App() {
  const [lenguajeActivo, setLenguajeActivo] = useState(() => {
    const guardado = localStorage.getItem(LANGUAGE_KEY);
    return lenguajesDisponibles.includes(guardado) ? guardado : lenguajesDisponibles[0];
  });
  const nivelesDelLenguaje = useMemo(
    () => niveles.filter((nivel) => nivel.lenguaje === lenguajeActivo),
    [lenguajeActivo]
  );
  const [nivelActual, setNivelActual] = useState(() => {
    const lenguajeGuardado = localStorage.getItem(LANGUAGE_KEY);
    const lenguajeInicial = lenguajesDisponibles.includes(lenguajeGuardado)
      ? lenguajeGuardado
      : lenguajesDisponibles[0];
    const nivelesIniciales = niveles.filter((nivel) => nivel.lenguaje === lenguajeInicial);
    return clampNivelGuardado(localStorage.getItem(getProgressKey(lenguajeInicial)), nivelesIniciales.length);
  });
  const [completado, setCompletado] = useState(false);
  const [mensaje, setMensaje] = useState(MENSAJE_INICIAL);
  const [mostrarBienvenida, setMostrarBienvenida] = useState(() => localStorage.getItem(WELCOME_KEY) !== 'true');
  const [mostrarTutorial, setMostrarTutorial] = useState(true);

  const nivel = nivelesDelLenguaje[nivelActual] || nivelesDelLenguaje[0];
  const editorBloqueado = mostrarBienvenida || mostrarTutorial;

  const tema = useMemo(() => {
    if (nivel.lenguaje === 'javascript') {
      return {
        primario: '#f7df1e',
        secundario: '#0f172a',
        acento: '#facc15',
        exito: '#f7df1e',
        peligro: '#ff3b3b',
        borde: '#f7df1e'
      };
    }

    return {
      primario: '#00f0ff',
      secundario: '#121824',
      acento: '#ff0055',
      exito: '#00ff66',
      peligro: '#ff0055',
      borde: '#00f0ff'
    };
  }, [nivel.lenguaje]);

  useEffect(() => {
    localStorage.setItem(LANGUAGE_KEY, lenguajeActivo);
    localStorage.setItem(getProgressKey(lenguajeActivo), String(nivelActual));
    setMostrarTutorial(true);
  }, [lenguajeActivo, nivelActual]);

  const cambiarLenguaje = (lenguaje) => {
    if (lenguaje === lenguajeActivo) {
      return;
    }

    const nivelesDestino = niveles.filter((item) => item.lenguaje === lenguaje);
    const progresoDestino = clampNivelGuardado(localStorage.getItem(getProgressKey(lenguaje)), nivelesDestino.length);

    setLenguajeActivo(lenguaje);
    setNivelActual(progresoDestino);
    setCompletado(false);
    setMostrarTutorial(true);
    setMensaje(`>>> RUTA ${lenguaje.toUpperCase()} ACTIVADA. Cargando sector guardado...`);
  };

  const verificarCodigo = (codigoUsuario) => {
    if (editorBloqueado) {
      setMensaje('>>> M.E.N.T.O.R: Completa la transmision antes de ejecutar codigo.');
      return;
    }

    const resultado = validarNivel(nivel, codigoUsuario);

    setMensaje(resultado.mensaje);
    setCompletado(resultado.ok);
  };

  const finalizarBienvenida = () => {
    localStorage.setItem(WELCOME_KEY, 'true');
    setMostrarBienvenida(false);
    setMensaje('>>> M.E.N.T.O.R: Bienvenido al canal operativo. Revisa la mision del sector.');
  };

  const iniciarHackeo = () => {
    localStorage.setItem(WELCOME_KEY, 'true');
    setMostrarBienvenida(false);
    setMostrarTutorial(false);
    setMensaje('>>> M.E.N.T.O.R: Canal despejado. Puedes iniciar el hackeo.');
  };

  const siguienteNivel = () => {
    if (nivelActual < nivelesDelLenguaje.length - 1) {
      setNivelActual((actual) => actual + 1);
      setCompletado(false);
      setMensaje('>>> CARGANDO NUEVO SECTOR... Nucleo listo.');
      return;
    }

    setMensaje(`>>> CRITICAL SUCCESS: Completaste la ruta ${lenguajeActivo.toUpperCase()}.`);
  };

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ borderBottom: `2px solid ${tema.borde}`, paddingBottom: '10px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
        <h1 style={{ color: tema.primario, margin: 0, fontSize: '24px', letterSpacing: '2px' }}>CODE_QUEST v1.0</h1>
        <div style={{ color: tema.exito, fontWeight: 'bold' }}>RUTA {lenguajeActivo.toUpperCase()} // SECTOR: {nivelActual + 1} / {nivelesDelLenguaje.length}</div>
      </header>

      <div className="language-selector">
        {lenguajesDisponibles.map((lenguaje) => (
          <button
            key={lenguaje}
            type="button"
            className={lenguaje === lenguajeActivo ? 'is-active' : ''}
            onClick={() => cambiarLenguaje(lenguaje)}
          >
            {lenguaje.toUpperCase()}
          </button>
        ))}
      </div>

      <div style={{ background: tema.secundario, borderLeft: `4px solid ${tema.acento}`, padding: '15px', marginBottom: '25px', borderRadius: '0 8px 8px 0' }}>
        <h2 style={{ color: tema.acento, margin: '0 0 10px 0', fontSize: '18px' }}>{nivel.titulo}</h2>
        <p style={{ margin: 0, lineHeight: '1.5', color: '#cbd5e1' }}>{nivel.instrucciones}</p>
      </div>

      <LearningPanel nivel={nivel} />

      <CourseRoadmap moduloActual={nivel.moduloCurso ?? 0} lenguaje={lenguajeActivo} />

      <div className="quest-grid">
        <VisualArea completado={completado} nivel={nivel} />
        <div className="editor-shell">
          {mostrarBienvenida && (
            <WelcomeModal onFinalizar={finalizarBienvenida} />
          )}
          {!mostrarBienvenida && mostrarTutorial && (
            <TutorialModal
              key={nivel.id}
              tutorial={nivel.tutorial}
              lenguaje={nivel.lenguaje}
              onFinalizar={iniciarHackeo}
            />
          )}
          <CodeEditor
            key={nivel.id}
            codigoInicial={nivel.codigoInicial}
            alEjecutar={verificarCodigo}
            lenguaje={nivel.lenguaje}
            bloqueado={editorBloqueado}
            comandoGuiado={nivel.comandoGuiado}
          />
        </div>
      </div>

      <FeedbackPanel mensaje={mensaje} completado={completado} lenguaje={nivel.lenguaje} />

      {completado && (
        <div style={{ textAlign: 'right', marginTop: '20px' }}>
          <button
            className="advance-button"
            onClick={siguienteNivel}
            style={{
              padding: '12px 30px',
              backgroundColor: 'transparent',
              color: tema.exito,
              border: `2px solid ${tema.exito}`,
              fontFamily: 'inherit',
              fontWeight: 'bold',
              fontSize: '16px',
              cursor: 'pointer',
              borderRadius: '5px',
              boxShadow: `0 0 15px ${nivel.lenguaje === 'javascript' ? 'rgba(247, 223, 30, 0.35)' : 'rgba(0, 255, 102, 0.4)'}`,
              transition: 'all 0.3s ease'
            }}
          >
            AVANZAR SECTOR
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
