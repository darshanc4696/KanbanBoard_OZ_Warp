<script setup>
import { ref, onMounted } from "vue";

const props = defineProps({
  title: String,
  initialTitle: { type: String, default: "" },
  initialDesc: { type: String, default: "" },
});

const emit = defineEmits(["save", "close"]);

const cardTitle = ref(props.initialTitle);
const cardDesc = ref(props.initialDesc);
const inputEl = ref(null);

onMounted(() => inputEl.value?.focus());

function handleSave() {
  const trimmed = cardTitle.value.trim();
  if (!trimmed) return inputEl.value?.focus();
  emit("save", { title: trimmed, desc: cardDesc.value.trim() });
}

function handleKeydown(e) {
  if (e.key === "Escape") emit("close");
  if (e.key === "Enter" && e.target === inputEl.value) handleSave();
}
</script>

<template>
  <div
    class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center"
    @click.self="emit('close')"
    @keydown="handleKeydown"
  >
    <div class="bg-slate-800 border border-slate-700 rounded-xl p-6 w-[400px] max-w-[90vw] flex flex-col gap-4">
      <h3 class="text-lg font-semibold">{{ title }}</h3>

      <input
        ref="inputEl"
        type="text"
        placeholder="Card title"
        v-model="cardTitle"
        class="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-indigo-500 transition-colors"
      />

      <textarea
        placeholder="Description (optional)"
        rows="3"
        v-model="cardDesc"
        class="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-indigo-500 transition-colors resize-y font-[inherit]"
      />

      <div class="flex justify-end gap-2">
        <button
          class="px-4 py-2 bg-slate-700 rounded-lg text-sm font-medium hover:bg-slate-600 transition-colors cursor-pointer"
          @click="emit('close')"
        >
          Cancel
        </button>
        <button
          class="px-4 py-2 bg-indigo-500 rounded-lg text-sm font-medium text-white hover:bg-indigo-600 transition-colors cursor-pointer"
          @click="handleSave"
        >
          Save
        </button>
      </div>
    </div>
  </div>
</template>
