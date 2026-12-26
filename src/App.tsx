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
    <div className="min-h-screen bg-[#0B0B1A] text-[#E6E6F0]">
      <FlashcodeLanding onStart={scrollToGenerator} />

      <section
        id="generador"
        aria-label="Generador de prompts"
        className="scroll-mt-24 bg-[#0B0B1A] px-4 pb-16 pt-6"
      >
        <div className="mx-auto max-w-6xl">
          {/* 4 beneficios con iconos pixel art (sin recuadros exagerados) */}
          <div className="mb-8 grid gap-6 border-b border-[#6D3BF7]/40 pb-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-3">
              <img
                src={`${import.meta.env.BASE_URL}01-limpieza.svg`}
                alt="Limpieza"
                className="pc-icon"
              />
              <div>
                <h3 className="font-pixel text-[10px] text-[#A855F7]">Sin relleno</h3>
                <p className="mt-1 text-sm text-[#B8C0D0]">Quita saludos y texto sobrante.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <img
                src={`${import.meta.env.BASE_URL}02-estructuracion.svg`}
                alt="Estructuración"
                className="pc-icon"
              />
              <div>
                <h3 className="font-pixel text-[10px] text-[#00A6FF]">Estructurado</h3>
                <p className="mt-1 text-sm text-[#B8C0D0]">Bloques claros para la IA.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <img
                src={`${import.meta.env.BASE_URL}03-privacidad.svg`}
                alt="Privacidad"
                className="pc-icon"
              />
              <div>
                <h3 className="font-pixel text-[10px] text-[#00D9A0]">100% Privado</h3>
                <p className="mt-1 text-sm text-[#B8C0D0]">Funciona local en tu navegador.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <img
                src={`${import.meta.env.BASE_URL}04-ahorro.svg`}
                alt="Ahorro"
                className="pc-icon"
              />
              <div>
                <h3 className="font-pixel text-[10px] text-[#FF8B18]">Rendimiento</h3>
                <p className="mt-1 text-sm text-[#B8C0D0]">Menos tokens, mejor respuesta.</p>
              </div>
            </div>
          </div>

          {/* Indicador de progreso (3 etapas) */}
          <ol
            aria-label="Progreso"
            className="mb-8 flex flex-wrap items-center gap-4 border-b border-[#6D3BF7]/40 pb-6"
          >
            <li className="flex items-center gap-2 text-[#E6E6F0]">
              <img
                src={`${import.meta.env.BASE_URL}05-paso-1.svg`}
                alt="Paso 1"
                className="pc-icon"
              />
              <span>
                <strong>1.</strong> Escribe tu idea
              </span>
            </li>
            <span className="text-[#6D3BF7]" aria-hidden="true">
              →
            </span>
            <li className="flex items-center gap-2 text-[#B8C0D0]">
              <img
                src={`${import.meta.env.BASE_URL}06-paso-2.svg`}
                alt="Paso 2"
                className="pc-icon"
              />
              <span>
                <strong>2.</strong> Ajusta reglas
              </span>
            </li>
            <span className="text-[#6D3BF7]" aria-hidden="true">
              →
            </span>
            <li className="flex items-center gap-2 text-[#00D9A0]">
              <img
                src={`${import.meta.env.BASE_URL}07-paso-3.svg`}
                alt="Paso 3"
                className="pc-icon"
              />
              <span>
                <strong>3.</strong> Copia el prompt
              </span>
            </li>
          </ol>

          <PromptClaroApp />
        </div>
      </section>
    </div>
  );
}
