import type { Message } from '../types';
import AttachmentChip from './AttachmentChip';

export default function ChatTimeline({ messages, onExportCSV }: { messages: Message[]; onExportCSV: () => void }) {
  return (
    <div className="h-[68vh] overflow-y-auto space-y-4 py-3">
      {messages.map(msg => (
        <div
          key={msg.id}
          className={
            msg.role === 'user'
              ? 'ml-auto max-w-[80%] rounded-2xl bg-zinc-800/80 border border-white/10 px-4 py-3'
              : 'max-w-[80%] rounded-2xl bg-zinc-900/70 border border-white/10 px-4 py-3'
          }
        >
          <p className="whitespace-pre-wrap leading-relaxed text-zinc-100">{msg.content}</p>
          {msg.attachments?.length ? (
            <div className="mt-2 flex flex-wrap gap-1">
              {msg.attachments.map(a => <AttachmentChip key={a.id} file={a} />)}
            </div>
          ) : null}
          {msg.content.includes('Export as CSV') && (
            <button
              className="mt-2 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1 text-sm transition-colors"
              aria-label="Export as CSV"
              onClick={onExportCSV}
            >
              Export as CSV
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
