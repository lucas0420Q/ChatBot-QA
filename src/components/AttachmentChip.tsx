import type { Attachment } from '../types';

export default function AttachmentChip({ file }: { file: Attachment }) {
  return (
    <span className="bg-gray-700 rounded-lg px-2 py-1 text-sm inline-flex items-center gap-2 text-gray-200">
      <span role="img" aria-label="attachment">📄</span>
      {file.name}
    </span>
  );
}
