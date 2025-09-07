import React, { useRef } from 'react';
import AttachmentChip from './AttachmentChip';
import type { Attachment } from '../types';

export default function ChatComposer({
  value, onChange, onSend, attachments, onAddAttachment
}: {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  attachments: Attachment[];
  onAddAttachment: (files: File[]) => void;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    onAddAttachment(files);
  };

  return (
    <div className="sticky bottom-0 bg-[#0b0e11] border-t border-white/10 py-3">
      <div className="flex items-end gap-2">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={e => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onDrop={handleDrop}
          onDragOver={e => e.preventDefault()}
          placeholder="Message QA Chatbot…"
          className="flex-1 h-16 rounded-xl bg-zinc-900/60 border border-white/10 p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 text-zinc-100 resize-none"
          aria-label="Message QA Chatbot"
        />
        <button
          aria-label="Send"
          onClick={onSend}
          className="h-10 w-10 rounded-full bg-blue-600 hover:bg-blue-500 text-white grid place-items-center transition-colors"
        >
          →
        </button>
      </div>
      {attachments.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {attachments.map(a => (
            <AttachmentChip key={a.id} file={a} />
          ))}
        </div>
      )}
    </div>
  );
}
