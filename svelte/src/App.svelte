<script>
  import { board } from "./stores/board.js";
  import Column from "./components/Column.svelte";
  import Modal from "./components/Modal.svelte";

  const columns = [
    { id: "todo", label: "To Do" },
    { id: "in-progress", label: "In Progress" },
    { id: "done", label: "Done" },
  ];

  let modal = null;

  function openAdd(status) {
    modal = { status, title: "", desc: "" };
  }

  function openEdit(card) {
    modal = { id: card.id, title: card.title, desc: card.desc };
  }

  function handleSave(title, desc) {
    if (modal.id) {
      board.updateCard(modal.id, title, desc);
    } else {
      board.addCard(title, desc, modal.status);
    }
    modal = null;
  }

  function handleDelete(id) {
    board.deleteCard(id);
  }

  function handleDrop(cardId, newStatus, beforeId) {
    board.moveCard(cardId, newStatus, beforeId);
  }
</script>

<header>
  <h1>📋 Kanban Board</h1>
</header>

<main class="board">
  {#each columns as col (col.id)}
    <Column
      id={col.id}
      label={col.label}
      cards={$board.filter((c) => c.status === col.id)}
      on:add={() => openAdd(col.id)}
      on:edit={(e) => openEdit(e.detail)}
      on:delete={(e) => handleDelete(e.detail)}
      on:drop={(e) => handleDrop(e.detail.cardId, e.detail.status, e.detail.beforeId)}
    />
  {/each}
</main>

{#if modal}
  <Modal
    title={modal.id ? "Edit Card" : "New Card"}
    initialTitle={modal.title}
    initialDesc={modal.desc}
    on:save={(e) => handleSave(e.detail.title, e.detail.desc)}
    on:close={() => (modal = null)}
  />
{/if}

<style>
  header {
    padding: 1.25rem 2rem;
    background: #1e293b;
    border-bottom: 1px solid #334155;
  }
  header h1 {
    font-size: 1.4rem;
    font-weight: 600;
  }
  .board {
    display: flex;
    gap: 1.25rem;
    padding: 1.5rem 2rem;
    overflow-x: auto;
    min-height: calc(100vh - 70px);
  }
</style>
