import { writable } from "svelte/store";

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

function createBoardStore() {
  const { subscribe, set, update } = writable(loadCards());

  // Auto-save on every change
  subscribe((cards) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  });

  return {
    subscribe,

    addCard(title, desc, status) {
      update((cards) => [...cards, { id: crypto.randomUUID(), title, desc, status }]);
    },

    updateCard(id, title, desc) {
      update((cards) => cards.map((c) => (c.id === id ? { ...c, title, desc } : c)));
    },

    deleteCard(id) {
      update((cards) => cards.filter((c) => c.id !== id));
    },

    moveCard(cardId, newStatus, beforeId) {
      update((cards) => {
        const card = cards.find((c) => c.id === cardId);
        if (!card) return cards;

        const without = cards.filter((c) => c.id !== cardId);
        const updated = { ...card, status: newStatus };

        if (beforeId) {
          const idx = without.findIndex((c) => c.id === beforeId);
          without.splice(idx, 0, updated);
        } else {
          const lastIdx = without.reduce((acc, c, i) => (c.status === newStatus ? i : acc), -1);
          without.splice(lastIdx + 1, 0, updated);
        }

        return without;
      });
    },
  };
}

export const board = createBoardStore();
