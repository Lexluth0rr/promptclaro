import { useState } from "react";
import FlashcodeLanding from "./FlashcodeLanding";
import PromptClaroApp from "./PromptClaroApp";

export default function App() {
  const [view, setView] = useState<"flashcode" | "app">("flashcode");

  const openAppAndScrollToDemo = () => {
    setView("app");
    requestAnimationFrame(() => {
      document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
    });
  };

  if (view === "flashcode") {
    return (
      <FlashcodeLanding
        onStartClick={openAppAndScrollToDemo}
        onTryFreeClick={openAppAndScrollToDemo}
        onDemoClick={openAppAndScrollToDemo}
        onTerminalClick={openAppAndScrollToDemo}
      />
    );
  }

  return (
    <div>
      <div className="sticky top-0 z-50 flex items-center justify-between px-4 py-2 bg-[#160c28] text-[#f6f4fb] border-b border-white/15 text-xs">
        <span className="font-semibold tracking-wide">FLASHCODE · PromptClaro</span>
        <button
          type="button"
          onClick={() => setView("flashcode")}
          className="px-3 py-1 rounded-md bg-[#18d88a] text-[#071b13] font-semibold hover:opacity-90"
        >
          Volver a FLASHCODE
        </button>
      </div>
      <PromptClaroApp />
    </div>
  );
}
