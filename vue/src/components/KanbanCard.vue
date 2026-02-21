<script setup>
import { ref } from "vue";

const props = defineProps({ card: Object });
const emit = defineEmits(["edit", "delete"]);

const dragging = ref(false);

function handleDragStart(e) {
  e.dataTransfer.effectAllowed = "move";
  e.dataTransfer.setData("text/plain", props.card.id);
  requestAnimationFrame(() => (dragging.value = true));
}

function handleDragEnd() {
  dragging.value = false;
}
</script>

<template>
  <div
    :class="[
      'kanban-card group relative bg-slate-900 border border-slate-700 rounded-lg p-3 cursor-grab active:cursor-grabbing transition-all hover:border-indigo-500 hover:shadow-[0_2px_8px_rgba(99,102,241,0.15)]',
      dragging ? 'dragging opacity-40 scale-[0.96]' : '',
    ]"
    draggable="true"
    :data-id="card.id"
    @dragstart="handleDragStart"
    @dragend="handleDragEnd"
  >
    <div class="hidden group-hover:flex absolute top-2 right-2 gap-1">
      <button
        class="w-6 h-6 bg-slate-700 rounded text-slate-400 text-xs flex items-center justify-center hover:bg-indigo-500 hover:text-white transition-all"
        title="Edit"
        @click="emit('edit', card)"
      >
        ✏️
      </button>
      <button
        class="w-6 h-6 bg-slate-700 rounded text-slate-400 text-xs flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"
        title="Delete"
        @click="emit('delete', card.id)"
      >
        🗑️
      </button>
    </div>

    <p class="text-sm font-medium break-words">{{ card.title }}</p>
    <p v-if="card.desc" class="text-xs text-slate-400 mt-1 break-words">{{ card.desc }}</p>
  </div>
</template>
