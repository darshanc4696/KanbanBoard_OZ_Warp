import { ref, watch } from "vue";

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

// Singleton state shared across components
const cards = ref(loadCards());

watch(cards, (val) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(val));
}, { deep: true });

export function useBoard() {
  function addCard(title, desc, status) {
    cards.value.push({ id: crypto.randomUUID(), title, desc, status });
  }

  function updateCard(id, title, desc) {
    const card = cards.value.find((c) => c.id === id);
    if (card) {
      card.title = title;
      card.desc = desc;
    }
  }

  function deleteCard(id) {
    cards.value = cards.value.filter((c) => c.id !== id);
  }

  function moveCard(cardId, newStatus, beforeId) {
    const idx = cards.value.findIndex((c) => c.id === cardId);
    if (idx === -1) return;

    const [card] = cards.value.splice(idx, 1);
    card.status = newStatus;

    if (beforeId) {
      const beforeIdx = cards.value.findIndex((c) => c.id === beforeId);
      cards.value.splice(beforeIdx, 0, card);
    } else {
      const lastIdx = cards.value.reduce((acc, c, i) => (c.status === newStatus ? i : acc), -1);
      cards.value.splice(lastIdx + 1, 0, card);
    }
  }

  return { cards, addCard, updateCard, deleteCard, moveCard };
}
