<script setup>
import { ref } from "vue";
import KanbanCard from "./KanbanCard.vue";

const props = defineProps({
  id: String,
  label: String,
  cards: Array,
});

const emit = defineEmits(["add", "edit", "delete", "drop"]);

const dragOver = ref(false);
const listEl = ref(null);

function getBeforeId(y) {
  const els = [...listEl.value.querySelectorAll(".kanban-card:not(.dragging)")];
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
}

function handleDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = "move";
  dragOver.value = true;
}

function handleDragLeave(e) {
  if (!e.currentTarget.contains(e.relatedTarget)) {
    dragOver.value = false;
  }
}

function handleDrop(e) {
  e.preventDefault();
  dragOver.value = false;
  const cardId = e.dataTransfer.getData("text/plain");
  if (!cardId) return;
  const beforeId = getBeforeId(e.clientY);
  emit("drop", { cardId, status: props.id, beforeId });
}
</script>

<template>
  <div
    :class="[
      'flex-shrink-0 w-80 bg-slate-800 rounded-xl p-4 flex flex-col max-h-[calc(100vh-110px)] transition-all',
      dragOver ? 'outline-2 outline-dashed outline-indigo-500 bg-slate-800/60' : '',
    ]"
    @dragover="handleDragOver"
    @dragleave="handleDragLeave"
    @drop="handleDrop"
  >
    <div class="flex items-center justify-between mb-3 pb-3 border-b border-slate-700">
      <h2 class="text-sm font-semibold uppercase tracking-wide">{{ label }}</h2>
      <span class="bg-slate-700 text-slate-400 text-xs font-semibold px-2 py-0.5 rounded-full">
        {{ cards.length }}
      </span>
    </div>

    <div ref="listEl" class="flex-1 overflow-y-auto flex flex-col gap-2.5 min-h-[60px] p-0.5">
      <KanbanCard
        v-for="card in cards"
        :key="card.id"
        :card="card"
        @edit="emit('edit', $event)"
        @delete="emit('delete', $event)"
      />
    </div>

    <button
      class="mt-3 border border-dashed border-slate-700 rounded-lg text-slate-500 py-2.5 text-sm hover:bg-slate-700 hover:text-slate-200 hover:border-slate-600 transition-all cursor-pointer"
      @click="emit('add')"
    >
      + Add Card
    </button>
  </div>
</template>
