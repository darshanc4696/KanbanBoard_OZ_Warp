(() => {
  "use strict";

  // ── State ──
  const STORAGE_KEY = "kanban-board";

  function loadBoard() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (data && data.cards) return data;
    } catch {}
    return {
      cards: [
        { id: genId(), title: "Design wireframes", desc: "Sketch the main screens", status: "todo" },
        { id: genId(), title: "Set up project repo", desc: "", status: "todo" },
        { id: genId(), title: "Build API endpoints", desc: "REST API for CRUD operations", status: "in-progress" },
        { id: genId(), title: "Write unit tests", desc: "", status: "done" },
      ],
    };
  }

  function saveBoard() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
  }

  function genId() {
    return crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2, 11);
  }

  let board = loadBoard();

  // ── DOM refs ──
  const modalOverlay = document.getElementById("modal-overlay");
  const modalTitle = document.getElementById("modal-title");
  const titleInput = document.getElementById("card-title-input");
  const descInput = document.getElementById("card-desc-input");
  const saveBtn = document.getElementById("modal-save");
  const cancelBtn = document.getElementById("modal-cancel");

  let editingCardId = null;
  let addingToStatus = null;
  let draggedCardId = null;

  // ── Render ──
  function render() {
    const statuses = ["todo", "in-progress", "done"];
    statuses.forEach((status) => {
      const list = document.getElementById(status);
      const count = document.querySelector(`[data-count="${status}"]`);
      const cards = board.cards.filter((c) => c.status === status);
      count.textContent = cards.length;

      list.innerHTML = "";
      cards.forEach((card) => {
        list.appendChild(createCardEl(card));
      });
    });
  }

  function createCardEl(card) {
    const el = document.createElement("div");
    el.className = "card";
    el.draggable = true;
    el.dataset.id = card.id;

    el.innerHTML = `
      <div class="card-actions">
        <button class="edit-btn" title="Edit">✏️</button>
        <button class="delete-btn" title="Delete">🗑️</button>
      </div>
      <div class="card-title">${escapeHtml(card.title)}</div>
      ${card.desc ? `<div class="card-desc">${escapeHtml(card.desc)}</div>` : ""}
    `;

    // Drag events
    el.addEventListener("dragstart", onDragStart);
    el.addEventListener("dragend", onDragEnd);

    // Edit / Delete
    el.querySelector(".edit-btn").addEventListener("click", () => openEditModal(card.id));
    el.querySelector(".delete-btn").addEventListener("click", () => deleteCard(card.id));

    return el;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // ── Drag & Drop ──
  function onDragStart(e) {
    draggedCardId = e.currentTarget.dataset.id;
    e.currentTarget.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", draggedCardId);

    // Slight delay so the drag image shows the card normally
    requestAnimationFrame(() => {
      e.currentTarget.classList.add("dragging");
    });
  }

  function onDragEnd(e) {
    e.currentTarget.classList.remove("dragging");
    draggedCardId = null;
    clearDropIndicators();
    document.querySelectorAll(".column").forEach((col) => col.classList.remove("drag-over"));
  }

  function clearDropIndicators() {
    document.querySelectorAll(".drop-indicator").forEach((el) => el.remove());
  }

  function getDropPosition(list, y) {
    const cards = [...list.querySelectorAll(".card:not(.dragging)")];
    let closest = null;
    let closestOffset = Number.NEGATIVE_INFINITY;

    cards.forEach((card) => {
      const box = card.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closestOffset) {
        closestOffset = offset;
        closest = card;
      }
    });

    return closest; // null means append at the end
  }

  // Attach drop-zone events to each card-list
  document.querySelectorAll(".card-list").forEach((list) => {
    list.addEventListener("dragover", (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";

      const column = list.closest(".column");
      column.classList.add("drag-over");

      clearDropIndicators();
      const afterEl = getDropPosition(list, e.clientY);
      const indicator = document.createElement("div");
      indicator.className = "drop-indicator";

      if (afterEl) {
        list.insertBefore(indicator, afterEl);
      } else {
        list.appendChild(indicator);
      }
    });

    list.addEventListener("dragleave", (e) => {
      // Only remove if leaving the column entirely
      if (!list.contains(e.relatedTarget)) {
        list.closest(".column").classList.remove("drag-over");
        clearDropIndicators();
      }
    });

    list.addEventListener("drop", (e) => {
      e.preventDefault();
      const column = list.closest(".column");
      column.classList.remove("drag-over");
      clearDropIndicators();

      const cardId = e.dataTransfer.getData("text/plain");
      if (!cardId) return;

      const newStatus = column.dataset.status;
      const afterEl = getDropPosition(list, e.clientY);

      // Update card status
      const card = board.cards.find((c) => c.id === cardId);
      if (!card) return;

      // Remove from array
      board.cards = board.cards.filter((c) => c.id !== cardId);

      // Determine insert index
      const cardsInColumn = board.cards.filter((c) => c.status === newStatus);
      let insertIndex;

      if (afterEl) {
        const afterId = afterEl.dataset.id;
        insertIndex = board.cards.findIndex((c) => c.id === afterId);
      } else {
        // Find position after the last card in this column
        const lastInCol = cardsInColumn[cardsInColumn.length - 1];
        insertIndex = lastInCol ? board.cards.indexOf(lastInCol) + 1 : board.cards.length;
      }

      card.status = newStatus;
      board.cards.splice(insertIndex, 0, card);
      saveBoard();
      render();
    });
  });

  // ── Modal ──
  function openAddModal(status) {
    editingCardId = null;
    addingToStatus = status;
    modalTitle.textContent = "New Card";
    titleInput.value = "";
    descInput.value = "";
    modalOverlay.classList.add("active");
    setTimeout(() => titleInput.focus(), 50);
  }

  function openEditModal(cardId) {
    const card = board.cards.find((c) => c.id === cardId);
    if (!card) return;
    editingCardId = cardId;
    addingToStatus = null;
    modalTitle.textContent = "Edit Card";
    titleInput.value = card.title;
    descInput.value = card.desc;
    modalOverlay.classList.add("active");
    setTimeout(() => titleInput.focus(), 50);
  }

  function closeModal() {
    modalOverlay.classList.remove("active");
    editingCardId = null;
    addingToStatus = null;
  }

  function handleSave() {
    const title = titleInput.value.trim();
    if (!title) {
      titleInput.focus();
      return;
    }

    if (editingCardId) {
      const card = board.cards.find((c) => c.id === editingCardId);
      if (card) {
        card.title = title;
        card.desc = descInput.value.trim();
      }
    } else if (addingToStatus) {
      board.cards.push({
        id: genId(),
        title,
        desc: descInput.value.trim(),
        status: addingToStatus,
      });
    }

    saveBoard();
    render();
    closeModal();
  }

  function deleteCard(cardId) {
    board.cards = board.cards.filter((c) => c.id !== cardId);
    saveBoard();
    render();
  }

  // ── Event listeners ──
  document.querySelectorAll(".add-card-btn").forEach((btn) => {
    btn.addEventListener("click", () => openAddModal(btn.dataset.status));
  });

  saveBtn.addEventListener("click", handleSave);
  cancelBtn.addEventListener("click", closeModal);

  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Keyboard: Enter to save, Escape to close
  document.addEventListener("keydown", (e) => {
    if (!modalOverlay.classList.contains("active")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "Enter" && e.target === titleInput) handleSave();
  });

  // ── Init ──
  render();
})();
