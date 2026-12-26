import FlashcodeLanding from "./FlashcodeLanding";
import PromptClaroApp from "./PromptClaroApp";

export default function App() {
  const scrollToGenerator = () => {
    const el = document.getElementById("generador");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0718] text-slate-50">
      <FlashcodeLanding onStart={scrollToGenerator} />

      <section
        id="generador"
        aria-label="Generador de prompts"
        className="scroll-mt-24 bg-[#0d0718] px-4 pb-16 pt-6"
      >
        <div className="mx-auto max-w-6xl">
          {/* 4 beneficios con iconos pixel art (sin recuadros exagerados) */}
          <div className="mb-8 grid gap-6 border-b border-purple-500/25 pb-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-3">
              <img
                src={`${import.meta.env.BASE_URL}icons/01-limpieza.svg`}
                alt="Limpieza"
                className="pixel-art h-9 w-9 shrink-0"
              />
              <div>
                <h3 className="font-pixel text-[10px] text-purple-300">Sin relleno</h3>
                <p className="mt-1 text-sm text-slate-300">Quita saludos y texto sobrante.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <img
                src={`${import.meta.env.BASE_URL}icons/02-estructuracion.svg`}
                alt="Estructuración"
                className="pixel-art h-9 w-9 shrink-0"
              />
              <div>
                <h3 className="font-pixel text-[10px] text-sky-400">Estructurado</h3>
                <p className="mt-1 text-sm text-slate-300">Bloques claros para la IA.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <img
                src={`${import.meta.env.BASE_URL}icons/03-privacidad.svg`}
                alt="Privacidad"
                className="pixel-art h-9 w-9 shrink-0"
              />
              <div>
                <h3 className="font-pixel text-[10px] text-green-400">100% Privado</h3>
                <p className="mt-1 text-sm text-slate-300">Funciona local en tu navegador.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <img
                src={`${import.meta.env.BASE_URL}icons/04-ahorro.svg`}
                alt="Ahorro"
                className="pixel-art h-9 w-9 shrink-0"
              />
              <div>
                <h3 className="font-pixel text-[10px] text-orange-400">Rendimiento</h3>
                <p className="mt-1 text-sm text-slate-300">Menos tokens, mejor respuesta.</p>
              </div>
            </div>
          </div>

          {/* 3 pasos con iconos pixel art */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-purple-500/25 pb-6">
            <div className="flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}icons/05-paso-1.svg`}
                alt="Paso 1"
                className="pixel-art h-8 w-8 shrink-0"
              />
              <span className="text-base text-slate-200">Escribe tu idea normal</span>
            </div>
            <div className="flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}icons/06-paso-2.svg`}
                alt="Paso 2"
                className="pixel-art h-8 w-8 shrink-0"
              />
              <span className="text-base text-slate-200">Ajusta reglas y perfil</span>
            </div>
            <div className="flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}icons/07-paso-3.svg`}
                alt="Paso 3"
                className="pixel-art h-8 w-8 shrink-0"
              />
              <span className="text-base text-slate-200">Copia desde la terminal</span>
            </div>
          </div>

          <PromptClaroApp />
        </div>
      </section>
    </div>
  );
}
