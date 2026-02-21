import { useState, useRef } from "react";
import Card from "./Card";

export default function Column({ id, label, cards, onAdd, onEdit, onDelete, onDrop }) {
  const [dragOver, setDragOver] = useState(false);
  const listRef = useRef(null);

  const getBeforeId = (y) => {
    const els = [...listRef.current.querySelectorAll(".kanban-card:not(.dragging)")];
    let closest = null;
    let closestOffset = Number.NEGATIVE_INFINITY;

    for (const el of els) {
      const box = el.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closestOffset) {
        closestOffset = offset;
        closest = el;
      }
    }
    return closest?.dataset.id || null;
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setDragOver(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const cardId = e.dataTransfer.getData("text/plain");
    if (!cardId) return;
    const beforeId = getBeforeId(e.clientY);
    onDrop(cardId, id, beforeId);
  };

  return (
    <div
      className={`flex-shrink-0 w-80 bg-white dark:bg-slate-800 rounded-xl p-4 flex flex-col max-h-[calc(100vh-110px)] shadow-sm dark:shadow-none transition-all ${
        dragOver ? "outline-2 outline-dashed outline-indigo-500 bg-gray-50 dark:bg-slate-800/60" : ""
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-200 dark:border-slate-700">
        <h2 className="text-sm font-semibold uppercase tracking-wide">{label}</h2>
        <span className="bg-gray-200 text-gray-500 dark:bg-slate-700 dark:text-slate-400 text-xs font-semibold px-2 py-0.5 rounded-full">
          {cards.length}
        </span>
      </div>

      <div ref={listRef} className="flex-1 overflow-y-auto flex flex-col gap-2.5 min-h-[60px] p-0.5">
        {cards.map((card) => (
          <Card key={card.id} card={card} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>

      <button
        onClick={onAdd}
        className="mt-3 border border-dashed border-gray-300 dark:border-slate-700 rounded-lg text-gray-400 dark:text-slate-500 py-2.5 text-sm hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-gray-700 dark:hover:text-slate-200 hover:border-gray-400 dark:hover:border-slate-600 transition-all cursor-pointer"
      >
        + Add Card
      </button>
    </div>
  );
}
