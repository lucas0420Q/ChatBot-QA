

const types = [
  'Functional', 'Regression', 'Smoke', 'Sanity', 'Integration', 'E2E', 'Performance', 'Security', 'Accessibility', 'Compatibility', 'Exploratory', 'UAT'
];

export default function QAPanelModal({ open, onClose, onGeneratePrompt }: {
  open: boolean;
  onClose: () => void;
  onGeneratePrompt: (type: string) => void;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
      aria-modal="true"
      role="dialog"
    >
      <div className="bg-gray-900 rounded-2xl p-6 w-full max-w-2xl mx-4 border border-gray-800">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-100">Advanced QA Panel</h2>
          <button
            className="rounded-full bg-gray-800 hover:bg-gray-700 text-gray-300 w-8 h-8 flex items-center justify-center"
            aria-label="Close"
            onClick={onClose}
          >✕</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {types.map(type => (
            <div key={type} className="bg-gray-800 rounded-xl p-4 border border-gray-700 flex flex-col items-center text-center">
              <div className="font-semibold text-gray-100 mb-3 text-sm">{type}</div>
              <button
                className="rounded-lg bg-blue-600 hover:bg-blue-500 text-white px-3 py-2 text-sm transition-all"
                aria-label={`Generate ${type} Prompt`}
                onClick={() => onGeneratePrompt(type)}
              >
                Generate Prompt
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
