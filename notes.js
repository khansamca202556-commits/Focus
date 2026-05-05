/* =====================================================
   notes.js — JavaScript for notes.html
   ===================================================== */

/* =====================================================
   1. DATA HELPERS — Read & write notes from localStorage
   ===================================================== */

function getNotes() {
  return JSON.parse(localStorage.getItem('notes') || '[]');
}

function saveNotes(notes) {
  localStorage.setItem('notes', JSON.stringify(notes));
}

/* =====================================================
   2. CHARACTER COUNTER (for the textarea)
   ===================================================== */

/**
 * updateCharCount
 * ---------------
 * Shows how many characters the user has typed out of the 500 max.
 * Called every time the textarea content changes (oninput event).
 */
function updateCharCount() {
  const textarea  = document.getElementById('note-textarea');
  const counter   = document.getElementById('char-count');
  const remaining = 500 - textarea.value.length;
  counter.textContent = remaining + ' characters left';

  // Turn red when almost full (≤ 50 chars left)
  counter.style.color = remaining <= 50 ? '#e05252' : '';
}

/* =====================================================
   3. RENDER — Draw all notes as cards
   ===================================================== */

/**
 * renderNotes
 * -----------
 * Clears the notes grid and rebuilds it from saved data.
 * Newest notes appear first (we unshift when adding, so
 * index 0 is always the most recent).
 */
function renderNotes() {
  const notes = getNotes();
  const grid  = document.getElementById('notes-grid');
  grid.innerHTML = '';  // clear

  if (notes.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <span class="empty-icon">📝</span>
        No notes yet — write something above!
      </div>`;
    return;
  }

  notes.forEach(function(note, index) {
    const card = document.createElement('div');
    card.className = 'note-card';

    card.innerHTML = `
      <div class="note-body">${escapeHTML(note.text)}</div>
      <div class="note-footer">
        <span class="note-date">${note.date}</span>
        <button
          class="note-delete-btn"
          onclick="deleteNote(${index})"
          title="Delete note"
          aria-label="Delete note"
        >✕</button>
      </div>
    `;

    grid.appendChild(card);
  });
}

/* =====================================================
   4. ADD NOTE
   ===================================================== */

/**
 * addNote
 * -------
 * Reads the textarea, validates it, creates a note object
 * with today's date, and prepends it to the saved array
 * (using unshift so it appears first in the grid).
 */
function addNote() {
  const textarea = document.getElementById('note-textarea');
  const text     = textarea.value.trim();

  if (!text) {
    // Briefly highlight textarea border to indicate input is required
    textarea.style.borderColor = 'var(--clr-accent)';
    setTimeout(function() { textarea.style.borderColor = ''; }, 800);
    return;
  }

  const notes = getNotes();

  // Format today's date (e.g. "May 5, 2025")
  const dateStr = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day:   'numeric',
    year:  'numeric'
  });

  // unshift adds to the FRONT of the array (newest first)
  notes.unshift({ text: text, date: dateStr });

  saveNotes(notes);
  renderNotes();

  textarea.value = '';   // clear textarea
  updateCharCount();     // reset character counter
  textarea.focus();
}

/* =====================================================
   5. DELETE NOTE (with animation)
   ===================================================== */

/**
 * deleteNote
 * ----------
 * Triggers a CSS scale-out animation, then removes the
 * note from the data after the animation completes.
 */
function deleteNote(index) {
  const cards = document.querySelectorAll('.note-card');
  const card  = cards[index];

  if (!card) return;

  card.classList.add('removing');  // triggers CSS animation

  setTimeout(function() {
    const notes = getNotes();
    notes.splice(index, 1);
    saveNotes(notes);
    renderNotes();
  }, 280);
}

/* =====================================================
   6. KEYBOARD SHORTCUT — Ctrl + Enter to save note
   ===================================================== */

document.getElementById('note-textarea').addEventListener('keydown', function(event) {
  // Ctrl+Enter (or Cmd+Enter on Mac) submits the note
  if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
    addNote();
  }
});

/* =====================================================
   7. INIT — Run on page load
   ===================================================== */
renderNotes();
updateCharCount();  // initialise the counter display
