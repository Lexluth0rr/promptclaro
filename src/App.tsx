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
        aria-label="Generador de prompts PromptClaro"
        className="scroll-mt-24 border-t-4 border-purple-500 bg-[#0d0718] px-4 py-12"
      >
        <div className="mx-auto max-w-6xl">
          <PromptClaroApp />
        </div>
      </section>
    </div>
  );
}
