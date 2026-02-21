import { useState, useEffect, useRef } from "react";

export default function Modal({ title, initialTitle, initialDesc, onSave, onClose }) {
  const [cardTitle, setCardTitle] = useState(initialTitle || "");
  const [cardDesc, setCardDesc] = useState(initialDesc || "");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSave = () => {
    const trimmed = cardTitle.trim();
    if (!trimmed) return inputRef.current?.focus();
    onSave(trimmed, cardDesc.trim());
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") onClose();
    if (e.key === "Enter" && e.target === inputRef.current) handleSave();
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 dark:bg-black/60 z-50 flex items-center justify-center"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={handleKeyDown}
    >
      <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 w-[400px] max-w-[90vw] flex flex-col gap-4 shadow-xl">
        <h3 className="text-lg font-semibold">{title}</h3>

        <input
          ref={inputRef}
          type="text"
          placeholder="Card title"
          value={cardTitle}
          onChange={(e) => setCardTitle(e.target.value)}
          className="bg-gray-100 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 rounded-lg px-3 py-2.5 text-sm text-gray-800 dark:text-slate-200 outline-none focus:border-indigo-500 transition-colors"
        />

        <textarea
          placeholder="Description (optional)"
          rows={3}
          value={cardDesc}
          onChange={(e) => setCardDesc(e.target.value)}
          className="bg-gray-100 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 rounded-lg px-3 py-2.5 text-sm text-gray-800 dark:text-slate-200 outline-none focus:border-indigo-500 transition-colors resize-y font-[inherit]"
        />

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 dark:bg-slate-700 rounded-lg text-sm font-medium hover:bg-gray-300 dark:hover:bg-slate-600 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-indigo-500 rounded-lg text-sm font-medium text-white hover:bg-indigo-600 transition-colors cursor-pointer"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
