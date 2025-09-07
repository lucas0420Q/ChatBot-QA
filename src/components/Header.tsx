

export default function Header({ onOpenPanel }: { onOpenPanel: () => void }) {
  return (
    <header className="sticky top-0 z-10 bg-[#0b0e11]/85 backdrop-blur">
      <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-zinc-100">QA Chatbot</h1>
        <button
          aria-label="Open Advanced QA Panel"
          className="rounded-xl border border-white/15 bg-zinc-800/60 hover:bg-zinc-800/80 px-4 py-2 text-zinc-100 transition-colors"
          onClick={onOpenPanel}
        >
          Advanced QA Panel
        </button>
      </div>
    </header>
  );
}
