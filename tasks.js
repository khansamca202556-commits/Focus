/* =====================================================
   tasks.js — JavaScript for tasks.html
   ===================================================== */

/* =====================================================
   1. DATA HELPERS — Read & write tasks from localStorage
   ===================================================== */

/**
 * getTasks
 * --------
 * Reads the 'tasks' item from localStorage and converts
 * it from JSON text back into a JavaScript array.
 * Returns an empty array [] if no tasks have been saved yet.
 */
function getTasks() {
  return JSON.parse(localStorage.getItem('tasks') || '[]');
}

/**
 * saveTasks
 * ---------
 * Converts the tasks array to JSON text and saves it to
 * localStorage so it persists after the page is refreshed.
 */
function saveTasks(tasks) {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

/* =====================================================
   2. RENDER — Draw all tasks on the page
   ===================================================== */

/**
 * renderTasks
 * -----------
 * Clears the task list and redraws it from the saved data.
 * Also updates the progress bar.
 *
 * We always redraw from scratch (clear + rebuild) to keep
 * things simple and ensure the UI matches the data exactly.
 */
function renderTasks() {
  const tasks = getTasks();
  const list  = document.getElementById('task-list');
  list.innerHTML = '';  // clear everything

  /* --- Show empty state if no tasks --- */
  if (tasks.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">📋</span>
        No tasks yet — add your first one above!
      </div>`;
    updateProgress(0, 0);
    return;
  }

  /* --- Build one <li> element for each task --- */
  tasks.forEach(function(task, index) {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.done ? ' done' : '');

    // innerHTML builds the inner HTML for this list item
    // escapeHTML() (from common.js) makes it safe to display user text
    li.innerHTML = `
      <input
        type="checkbox"
        class="task-checkbox"
        ${task.done ? 'checked' : ''}
        onchange="toggleTask(${index})"
        aria-label="Mark task complete"
      />
      <span class="task-text">${escapeHTML(task.text)}</span>
      <button
        class="task-delete-btn"
        onclick="deleteTask(${index})"
        title="Delete task"
        aria-label="Delete task"
      >✕</button>
    `;

    list.appendChild(li);
  });

  /* --- Update progress bar --- */
  const doneCount = tasks.filter(function(t) { return t.done; }).length;
  updateProgress(doneCount, tasks.length);
}

/* =====================================================
   3. PROGRESS BAR
   ===================================================== */

/**
 * updateProgress
 * --------------
 * Calculates percentage of completed tasks and updates
 * the progress bar width and label text.
 */
function updateProgress(done, total) {
  const pct  = total === 0 ? 0 : Math.round((done / total) * 100);
  const fill  = document.getElementById('progress-fill');
  const label = document.getElementById('progress-label');

  fill.style.width        = pct + '%';
  label.textContent       = `${done} of ${total} done`;
}

/* =====================================================
   4. ADD TASK
   ===================================================== */

/**
 * addTask
 * -------
 * Reads the input field, validates it's not empty,
 * creates a new task object, adds it to the array,
 * saves it, and re-renders the list.
 */
function addTask() {
  const input = document.getElementById('task-input');
  const text  = input.value.trim();  // .trim() removes leading/trailing spaces

  if (!text) {
    // Briefly shake the input to indicate it's required
    input.style.borderColor = 'var(--clr-accent)';
    setTimeout(function() { input.style.borderColor = ''; }, 800);
    return;
  }

  const tasks = getTasks();

  // Push a new task object onto the array
  // Each task has: text (the task string) and done (completed boolean)
  tasks.push({ text: text, done: false });

  saveTasks(tasks);
  renderTasks();
  input.value = '';   // clear the field
  input.focus();      // keep focus so the user can type another task
}

/* =====================================================
   5. TOGGLE COMPLETE
   ===================================================== */

/**
 * toggleTask
 * ----------
 * Flips the done/not-done state of a task by its index.
 * The ! operator inverts a boolean: true → false, false → true.
 */
function toggleTask(index) {
  const tasks        = getTasks();
  tasks[index].done  = !tasks[index].done;
  saveTasks(tasks);
  renderTasks();
}

/* =====================================================
   6. DELETE TASK (with animation)
   ===================================================== */

/**
 * deleteTask
 * ----------
 * Adds the "removing" CSS class to trigger a slide-out
 * animation, then waits for it to finish before actually
 * removing the task from the data and re-rendering.
 */
function deleteTask(index) {
  // Get all rendered task items and find the one to delete
  const items = document.querySelectorAll('.task-item');
  const item  = items[index];

  if (!item) return;

  // Trigger the CSS animation (defined in tasks.css)
  item.classList.add('removing');

  // After 280ms (animation duration), remove from data and re-render
  setTimeout(function() {
    const tasks = getTasks();
    tasks.splice(index, 1);  // splice(start, deleteCount) removes 1 item
    saveTasks(tasks);
    renderTasks();
  }, 280);
}

/* =====================================================
   7. KEYBOARD SHORTCUT — press Enter to add task
   ===================================================== */

document.getElementById('task-input').addEventListener('keydown', function(event) {
  if (event.key === 'Enter') addTask();
});

/* =====================================================
   8. INIT — Run on page load
   ===================================================== */
renderTasks();
