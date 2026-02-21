<script setup>
import { ref, computed } from "vue";
import { useBoard } from "./composables/useBoard";
import KanbanColumn from "./components/KanbanColumn.vue";
import CardModal from "./components/CardModal.vue";

const { cards, addCard, updateCard, deleteCard, moveCard } = useBoard();

const columns = [
  { id: "todo", label: "To Do" },
  { id: "in-progress", label: "In Progress" },
  { id: "done", label: "Done" },
];

const modal = ref(null);

function openAdd(status) {
  modal.value = { status, title: "", desc: "" };
}

function openEdit(card) {
  modal.value = { id: card.id, title: card.title, desc: card.desc };
}

function handleSave(title, desc) {
  if (modal.value.id) {
    updateCard(modal.value.id, title, desc);
  } else {
    addCard(title, desc, modal.value.status);
  }
  modal.value = null;
}

function columnCards(status) {
  return cards.value.filter((c) => c.status === status);
}
</script>

<template>
  <header class="px-8 py-5 bg-slate-800 border-b border-slate-700">
    <h1 class="text-xl font-semibold">📋 Kanban Board</h1>
  </header>

  <main class="flex gap-5 p-6 overflow-x-auto min-h-[calc(100vh-70px)]">
    <KanbanColumn
      v-for="col in columns"
      :key="col.id"
      :id="col.id"
      :label="col.label"
      :cards="columnCards(col.id)"
      @add="openAdd(col.id)"
      @edit="openEdit"
      @delete="deleteCard"
      @drop="(payload) => moveCard(payload.cardId, payload.status, payload.beforeId)"
    />
  </main>

  <CardModal
    v-if="modal"
    :title="modal.id ? 'Edit Card' : 'New Card'"
    :initial-title="modal.title"
    :initial-desc="modal.desc"
    @save="(p) => handleSave(p.title, p.desc)"
    @close="modal = null"
  />
</template>
