<script>
  import { createEventDispatcher, onMount } from "svelte";

  export let title;
  export let initialTitle = "";
  export let initialDesc = "";

  const dispatch = createEventDispatcher();

  let cardTitle = initialTitle;
  let cardDesc = initialDesc;
  let inputEl;

  onMount(() => inputEl?.focus());

  function handleSave() {
    const trimmed = cardTitle.trim();
    if (!trimmed) return inputEl?.focus();
    dispatch("save", { title: trimmed, desc: cardDesc.trim() });
  }

  function handleKeydown(e) {
    if (e.key === "Escape") dispatch("close");
    if (e.key === "Enter" && e.target === inputEl) handleSave();
  }
</script>

<svelte:window on:keydown={handleKeydown} />

<div class="overlay" on:click|self={() => dispatch("close")} role="dialog">
  <div class="modal">
    <h3>{title}</h3>
    <input
      bind:this={inputEl}
      type="text"
      placeholder="Card title"
      bind:value={cardTitle}
    />
    <textarea
      placeholder="Description (optional)"
      rows="3"
      bind:value={cardDesc}
    ></textarea>
    <div class="actions">
      <button class="btn cancel" on:click={() => dispatch("close")}>Cancel</button>
      <button class="btn save" on:click={handleSave}>Save</button>
    </div>
  </div>
</div>

<style>
  .overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.6);
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .modal {
    background: #1e293b;
    border: 1px solid #334155;
    border-radius: 12px;
    padding: 1.5rem;
    width: 400px;
    max-width: 90vw;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  h3 {
    font-size: 1.1rem;
    font-weight: 600;
  }
  input,
  textarea {
    background: #0f172a;
    border: 1px solid #334155;
    border-radius: 8px;
    padding: 0.65rem 0.85rem;
    color: #e2e8f0;
    font-size: 0.9rem;
    font-family: inherit;
    outline: none;
    transition: border-color 0.15s;
    resize: vertical;
  }
  input:focus,
  textarea:focus {
    border-color: #6366f1;
  }
  .actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
  }
  .btn {
    padding: 0.5rem 1.1rem;
    border: none;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.15s;
  }
  .cancel {
    background: #334155;
    color: #e2e8f0;
  }
  .cancel:hover {
    background: #475569;
  }
  .save {
    background: #6366f1;
    color: #fff;
  }
  .save:hover {
    background: #4f46e5;
  }
</style>
