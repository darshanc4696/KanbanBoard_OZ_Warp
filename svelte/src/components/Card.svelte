<script>
  import { createEventDispatcher } from "svelte";

  export let card;
  const dispatch = createEventDispatcher();

  let dragging = false;

  function handleDragStart(e) {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", card.id);
    requestAnimationFrame(() => (dragging = true));
  }

  function handleDragEnd() {
    dragging = false;
  }
</script>

<div
  class="card"
  class:dragging
  draggable="true"
  data-id={card.id}
  on:dragstart={handleDragStart}
  on:dragend={handleDragEnd}
  role="listitem"
>
  <div class="actions">
    <button on:click={() => dispatch("edit", card)} title="Edit">✏️</button>
    <button class="delete" on:click={() => dispatch("delete", card.id)} title="Delete">🗑️</button>
  </div>
  <p class="title">{card.title}</p>
  {#if card.desc}
    <p class="desc">{card.desc}</p>
  {/if}
</div>

<style>
  .card {
    background: #0f172a;
    border: 1px solid #334155;
    border-radius: 8px;
    padding: 0.75rem;
    cursor: grab;
    transition: transform 0.15s, box-shadow 0.15s, opacity 0.15s;
    position: relative;
  }
  .card:hover {
    border-color: #6366f1;
    box-shadow: 0 2px 8px rgba(99, 102, 241, 0.15);
  }
  .card:active {
    cursor: grabbing;
  }
  .card.dragging {
    opacity: 0.4;
    transform: scale(0.96);
  }
  .title {
    font-size: 0.9rem;
    font-weight: 500;
    word-break: break-word;
  }
  .desc {
    font-size: 0.8rem;
    color: #94a3b8;
    margin-top: 0.25rem;
    word-break: break-word;
  }
  .actions {
    display: none;
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    gap: 0.25rem;
  }
  .card:hover .actions {
    display: flex;
  }
  .actions button {
    background: #334155;
    border: none;
    color: #94a3b8;
    width: 26px;
    height: 26px;
    border-radius: 6px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8rem;
    transition: background 0.15s, color 0.15s;
  }
  .actions button:hover {
    background: #6366f1;
    color: #fff;
  }
  .actions .delete:hover {
    background: #ef4444;
  }
</style>
