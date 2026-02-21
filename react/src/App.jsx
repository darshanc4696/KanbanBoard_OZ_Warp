import { useState } from "react";
import { useBoard } from "./hooks/useBoard";
import { useTheme } from "./hooks/useTheme";
import Column from "./components/Column";
import Modal from "./components/Modal";

const COLUMNS = [
  { id: "todo", label: "To Do" },
  { id: "in-progress", label: "In Progress" },
  { id: "done", label: "Done" },
];

export default function App() {
  const { cards, addCard, updateCard, deleteCard, moveCard } = useBoard();
  const { dark, toggle } = useTheme();
  const [modal, setModal] = useState(null); // { status } for add, { id, title, desc } for edit

  const openAdd = (status) => setModal({ status, title: "", desc: "" });
  const openEdit = (card) => setModal({ id: card.id, title: card.title, desc: card.desc });
  const closeModal = () => setModal(null);

  const handleSave = (title, desc) => {
    if (modal.id) {
      updateCard(modal.id, title, desc);
    } else {
      addCard(title, desc, modal.status);
    }
    closeModal();
  };

  return (
    <>
      <header className="px-8 py-5 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 transition-colors">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">📋 Kanban Board</h1>
          <button
            onClick={toggle}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 transition-colors cursor-pointer text-lg"
            title={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </header>

      <main className="flex gap-5 p-6 overflow-x-auto min-h-[calc(100vh-70px)] transition-colors">
        {COLUMNS.map((col) => (
          <Column
            key={col.id}
            id={col.id}
            label={col.label}
            cards={cards.filter((c) => c.status === col.id)}
            onAdd={() => openAdd(col.id)}
            onEdit={openEdit}
            onDelete={deleteCard}
            onDrop={moveCard}
          />
        ))}
      </main>

      {modal && (
        <Modal
          title={modal.id ? "Edit Card" : "New Card"}
          initialTitle={modal.title}
          initialDesc={modal.desc}
          onSave={handleSave}
          onClose={closeModal}
        />
      )}
    </>
  );
}
