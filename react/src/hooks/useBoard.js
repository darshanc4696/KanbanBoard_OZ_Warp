import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "kanban-board";

const defaultCards = [
  { id: crypto.randomUUID(), title: "Design wireframes", desc: "Sketch the main screens", status: "todo" },
  { id: crypto.randomUUID(), title: "Set up project repo", desc: "", status: "todo" },
  { id: crypto.randomUUID(), title: "Build API endpoints", desc: "REST API for CRUD operations", status: "in-progress" },
  { id: crypto.randomUUID(), title: "Write unit tests", desc: "", status: "done" },
];

function loadCards() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(data)) return data;
  } catch {}
  return defaultCards;
}

export function useBoard() {
  const [cards, setCards] = useState(loadCards);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  }, [cards]);

  const addCard = useCallback((title, desc, status) => {
    setCards((prev) => [...prev, { id: crypto.randomUUID(), title, desc, status }]);
  }, []);

  const updateCard = useCallback((id, title, desc) => {
    setCards((prev) => prev.map((c) => (c.id === id ? { ...c, title, desc } : c)));
  }, []);

  const deleteCard = useCallback((id) => {
    setCards((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const moveCard = useCallback((cardId, newStatus, beforeId) => {
    setCards((prev) => {
      const card = prev.find((c) => c.id === cardId);
      if (!card) return prev;

      const without = prev.filter((c) => c.id !== cardId);
      const updated = { ...card, status: newStatus };

      if (beforeId) {
        const idx = without.findIndex((c) => c.id === beforeId);
        without.splice(idx, 0, updated);
      } else {
        // Append after last card in this column
        const lastIdx = without.reduce((acc, c, i) => (c.status === newStatus ? i : acc), -1);
        without.splice(lastIdx + 1, 0, updated);
      }

      return without;
    });
  }, []);

  return { cards, addCard, updateCard, deleteCard, moveCard };
}
