import { useState } from "react";

export default function Card({ card, onEdit, onDelete }) {
  const [dragging, setDragging] = useState(false);

  const handleDragStart = (e) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", card.id);
    requestAnimationFrame(() => setDragging(true));
  };

  const handleDragEnd = () => setDragging(false);

  return (
    <div
      className={`kanban-card group relative bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg p-3 cursor-grab active:cursor-grabbing transition-all hover:border-indigo-500 hover:shadow-[0_2px_8px_rgba(99,102,241,0.15)] ${
        dragging ? "dragging opacity-40 scale-[0.96]" : ""
      }`}
      draggable
      data-id={card.id}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="hidden group-hover:flex absolute top-2 right-2 gap-1">
        <button
          onClick={() => onEdit(card)}
          className="w-6 h-6 bg-gray-200 dark:bg-slate-700 rounded text-gray-500 dark:text-slate-400 text-xs flex items-center justify-center hover:bg-indigo-500 hover:text-white transition-all"
          title="Edit"
        >
          ✏️
        </button>
        <button
          onClick={() => onDelete(card.id)}
          className="w-6 h-6 bg-gray-200 dark:bg-slate-700 rounded text-gray-500 dark:text-slate-400 text-xs flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"
          title="Delete"
        >
          🗑️
        </button>
      </div>

      <p className="text-sm font-medium break-words">{card.title}</p>
      {card.desc && <p className="text-xs text-gray-500 dark:text-slate-400 mt-1 break-words">{card.desc}</p>}
    </div>
  );
}
