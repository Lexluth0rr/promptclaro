import React, { useState, useMemo, useEffect } from 'react';
import {
  generarPromptCompleto,
  Perfil,
  Intencion,
} from './utils/promptEngine';
import './PromptClaroApp.css';

const PERFILES: { id: Perfil; label: string }[] = [
  { id: 'general', label: 'General' },
  { id: 'estudiantil', label: 'Estudiantil' },
  { id: 'profesional', label: 'Profesional' },
];

const INTENCIONES: { id: Intencion; label: string }[] = [
  { id: 'auto', label: '✨ Automática' },
  { id: 'resumir', label: 'Resumir' },
  { id: 'explicar', label: 'Explicar' },
  { id: 'redactar', label: 'Redacta' },
  { id: 'analizar', label: 'Analizar' },
  { id: 'ideas', label: 'Ideas' },
];

const EJEMPLOS = [
  {
    titulo: 'Explicación sencilla',
    texto: 'Hola chatgpt por favor explícame qué es la computación cuántica para principiantes en 3 líneas muchas gracias',
    exclusiones: 'tecnicismos, fórmulas matemáticas',
  },
  {
    titulo: 'Resumen de texto',
    texto: 'Buenas, necesito que me resumas este correo de un cliente:\n\nEstimado equipo, tras revisar la propuesta del Q3 vemos que el presupuesto excede en un 15% lo acordado y los plazos de entrega en octubre chocan con nuestra auditoría interna. Necesitamos ajustar el alcance antes del viernes.',
    exclusiones: 'introducciones largas',
  },
  {
    titulo: 'Prompt en inglés',
    texto: 'Hi please help me brainstorm 5 marketing ideas for a local coffee shop for beginners',
    exclusiones: 'paid ads',
  },
];

export default function PromptClaroApp() {
  const [textoCrudo, setTextoCrudo] = useState('');
  const [perfil, setPerfil] = useState<Perfil>('general');
  const [intencion, setIntencion] = useState<Intencion>('auto');
  const [exclusiones, setExclusiones] = useState('');
  const [copiado, setCopiado] = useState(false);
  const [mensajeAria, setMensajeAria] = useState('');
  const [temaOscuro, setTemaOscuro] = useState(() => {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', temaOscuro ? 'dark' : 'light');
  }, [temaOscuro]);

  const resultado = useMemo(() => {
    return generarPromptCompleto({
      textoCrudo,
      perfil,
      intencion,
      exclusiones,
    });
  }, [textoCrudo, perfil, intencion, exclusiones]);

  const handleCopiar = async () => {
    if (!resultado) return;
    try {
      await navigator.clipboard.writeText(resultado.promptFinal);
      setCopiado(true);
      setMensajeAria('Prompt estructurado copiado al portapapeles.');
      setTimeout(() => {
        setCopiado(false);
        setMensajeAria('');
      }, 2200);
    } catch {
      setMensajeAria('Error al copiar el texto. Selecciónalo manualmente.');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && resultado) {
      e.preventDefault();
      handleCopiar();
    }
  };

  const cargarEjemplo = (ej: typeof EJEMPLOS[0]) => {
    setTextoCrudo(ej.texto);
    setExclusiones(ej.exclusiones);
    setIntencion('auto');
    setMensajeAria(`Ejemplo "${ej.titulo}" cargado.`);
  };

  const limpiarTodo = () => {
    setTextoCrudo('');
    setExclusiones('');
    setIntencion('auto');
    setMensajeAria('Campos limpiados.');
  };

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div>
          <h1 className="app-title">PromptClaro</h1>
          <p className="app-subtitle">
            Convierte ideas en lenguaje natural en prompts estructurados. 100% local y privado.
          </p>
        </div>
        <button
          type="button"
          className="btn-theme"
          onClick={() => setTemaOscuro((prev) => !prev)}
          aria-label={temaOscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        >
          {temaOscuro ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
        </button>
      </header>

      {/* Barra de ejemplos rápidos */}
      <section className="examples-bar" aria-label="Ejemplos rápidos">
        <span className="examples-label">Probar ejemplo:</span>
        <div className="chip-group">
          {EJEMPLOS.map((ej) => (
            <button
              key={ej.titulo}
              type="button"
              className="chip chip-example"
              onClick={() => cargarEjemplo(ej)}
            >
              {ej.titulo}
            </button>
          ))}
        </div>
      </section>

      <main className="workspace-grid">
        {/* PANEL IZQUIERDO: ENTRADA */}
        <section className="panel" aria-labelledby="heading-entrada">
          <div className="panel-header">
            <h2 id="heading-entrada" className="panel-title">1. Tu idea original</h2>
            {textoCrudo && (
              <button type="button" className="btn-clear" onClick={limpiarTodo}>
                Limpiar
              </button>
            )}
          </div>

          <div className="control-block">
            <span className="field-label" id="label-perfil">Perfil de respuesta</span>
            <div className="chip-group" role="group" aria-labelledby="label-perfil">
              {PERFILES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="chip"
                  aria-pressed={perfil === p.id}
                  onClick={() => setPerfil(p.id)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-block">
            <span className="field-label" id="label-intencion">Intención</span>
            <div className="chip-group" role="group" aria-labelledby="label-intencion">
              {INTENCIONES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="chip"
                  aria-pressed={intencion === item.id}
                  onClick={() => setIntencion(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-block">
            <label htmlFor="input-idea" className="field-label">
              Escribe o pega tu petición (puedes incluir texto de referencia tras dos puntos o doble salto de línea)
            </label>
            <textarea
              id="input-idea"
              className="textarea-main"
              rows={6}
              value={textoCrudo}
              onChange={(e) => setTextoCrudo(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ej. Hola por favor explícame cómo funciona la inflación para principiantes en 3 líneas..."
            />
          </div>

          <div className="control-block">
            <label htmlFor="input-exclusiones" className="field-label">
              Exclusiones (¿Qué debe evitar la IA?)
            </label>
            <input
              id="input-exclusiones"
              type="text"
              className="text-input"
              value={exclusiones}
              onChange={(e) => setExclusiones(e.target.value)}
              placeholder="Ej. tecnicismos, introducciones largas, emojis..."
            />
            <div className="chip-group chip-group-tight">
              {['Sin tecnicismos', 'Sin introducciones', 'Sin listas', 'No inventar datos'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="chip chip-small"
                  onClick={() =>
                    setExclusiones((prev) =>
                      prev ? `${prev}, ${tag.toLowerCase()}` : tag.toLowerCase()
                    )
                  }
                >
                  + {tag}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* PANEL DERECHO: SALIDA */}
        <section className="panel panel-output" aria-labelledby="heading-salida">
          <div className="panel-header">
            <h2 id="heading-salida" className="panel-title">2. Prompt estructurado</h2>
            {resultado && (
              <div className="badges-row">
                <span className="badge">{resultado.idiomaDetectado.toUpperCase()}</span>
                <span className="badge badge-accent">{resultado.intencionDetectada}</span>
              </div>
            )}
          </div>

          {!resultado ? (
            <div className="empty-state">
              <p>Escribe tu idea a la izquierda o elige un ejemplo arriba para generar un prompt listo para cualquier IA.</p>
            </div>
          ) : (
            <>
              {/* Métricas de limpieza */}
              <div className="metrics-bar">
                <span>
                  🧹 <strong>{resultado.metricas.palabrasEliminadas}</strong> palabras de relleno eliminadas
                </span>
                <span>
                  🎯 <strong>{resultado.metricas.restriccionesDetectadas}</strong> restricciones aplicadas
                </span>
              </div>

              {/* Vista por bloques */}
              <div className="blocks-container">
                <div className="prompt-block">
                  <span className="prompt-block-label">Rol</span>
                  <p>{resultado.bloques.rol}</p>
                </div>

                <div className="prompt-block">
                  <span className="prompt-block-label">Objetivo</span>
                  <p>{resultado.bloques.objetivo}</p>
                </div>

                <div className="prompt-block">
                  <span className="prompt-block-label">Contexto</span>
                  <p className="context-preview">{resultado.bloques.contexto}</p>
                </div>

                <div className="prompt-block">
                  <span className="prompt-block-label">Reglas y restricciones</span>
                  <ul>
                    {resultado.bloques.reglas.map((regla, idx) => (
                      <li key={idx}>{regla}</li>
                    ))}
                  </ul>
                </div>

                <div className="prompt-block">
                  <span className="prompt-block-label">Formato de salida</span>
                  <p>{resultado.bloques.formato}</p>
                </div>
              </div>

              <button
                type="button"
                className={`btn-copy ${copiado ? 'copied' : ''}`}
                onClick={handleCopiar}
              >
                {copiado ? '✓ ¡Prompt copiado!' : 'Copiar prompt (Ctrl + Enter)'}
              </button>
            </>
          )}

          {/* Región accesible para lectores de pantalla */}
          <div className="sr-only" aria-live="polite" role="status">
            {mensajeAria}
          </div>
        </section>
      </main>
    </div>
  );
}

