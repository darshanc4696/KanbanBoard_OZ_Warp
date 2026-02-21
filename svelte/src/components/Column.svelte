<script>
  import { createEventDispatcher } from "svelte";
  import Card from "./Card.svelte";

  export let id;
  export let label;
  export let cards;

  const dispatch = createEventDispatcher();

  let dragOver = false;
  let listEl;

  function getBeforeId(y) {
    const els = [...listEl.querySelectorAll(".card:not(.dragging)")];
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
    dragOver = true;
  }

  function handleDragLeave(e) {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      dragOver = false;
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    dragOver = false;
    const cardId = e.dataTransfer.getData("text/plain");
    if (!cardId) return;
    const beforeId = getBeforeId(e.clientY);
    dispatch("drop", { cardId, status: id, beforeId });
  }
</script>

<div
  class="column"
  class:drag-over={dragOver}
  on:dragover={handleDragOver}
  on:dragleave={handleDragLeave}
  on:drop={handleDrop}
  role="list"
>
  <div class="column-header">
    <h2>{label}</h2>
    <span class="count">{cards.length}</span>
  </div>

  <div class="card-list" bind:this={listEl}>
    {#each cards as card (card.id)}
      <Card
        {card}
        on:edit
        on:delete
      />
    {/each}
  </div>

  <button class="add-btn" on:click={() => dispatch("add")}>+ Add Card</button>
</div>

<style>
  .column {
    flex: 0 0 320px;
    background: #1e293b;
    border-radius: 12px;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    max-height: calc(100vh - 110px);
    transition: outline 0.15s, background 0.15s;
  }
  .column.drag-over {
    outline: 2px dashed #6366f1;
    outline-offset: -2px;
    background: rgba(30, 41, 59, 0.6);
  }
  .column-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.75rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid #334155;
  }
  .column-header h2 {
    font-size: 0.95rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .count {
    background: #334155;
    color: #94a3b8;
    font-size: 0.75rem;
    font-weight: 600;
    padding: 0.15rem 0.55rem;
    border-radius: 999px;
  }
  .card-list {
    flex: 1;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    min-height: 60px;
    padding: 2px;
  }
  .add-btn {
    background: transparent;
    border: 1px dashed #334155;
    border-radius: 8px;
    color: #64748b;
    padding: 0.6rem;
    cursor: pointer;
    font-size: 0.85rem;
    margin-top: 0.5rem;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
  }
  .add-btn:hover {
    background: #334155;
    color: #e2e8f0;
    border-color: #475569;
  }
</style>
