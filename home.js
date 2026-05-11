/* =====================================================
   home.js — JavaScript for index.html (Home page)
   ===================================================== */

/* =====================================================
   1. LIVE CLOCK & GREETING
   ===================================================== */

/**
 * updateClock
 * -----------
 * Called every second via setInterval.
 * Updates the time display, date display, and greeting message.
 */
function updateClock() {
  const now = new Date();  // get the current date & time

  /* --- Format the time as HH:MM:SS --- */
  // padStart(2, '0') ensures single digits get a leading zero (e.g. "9" → "09")
  const hours   = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  document.getElementById('live-clock').textContent = `${hours}:${minutes}:${seconds}`;

  /* --- Format the date (e.g. "Monday, 5 May 2025") --- */
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    day:     'numeric',
    month:   'long',
    year:    'numeric'
  });
  document.getElementById('live-date').textContent = dateStr;

  /* --- Dynamic greeting based on hour --- */
const hour = now.getHours();
let greeting = '';

if (hour >= 5 && hour < 12) {
    greeting = 'Good Morning 🌞';
}
else if (hour >= 12 && hour < 17) {
    greeting = 'Good Afternoon ☀️';
}
else if (hour >= 17 && hour < 21) {
    greeting = 'Good Evening 🌙';
}
else {
    greeting = 'Good Night 🌌';
}

document.getElementById('greeting-text').textContent = greeting;
}
// Run immediately so the clock shows at once (no 1-second blank delay)
updateClock();

// Then repeat every 1000 milliseconds (1 second)
setInterval(updateClock, 1000);

/* =====================================================
   2. QUICK STATS (reads counts from localStorage)
   ===================================================== */

/**
 * updateStats
 * -----------
 * Reads the saved tasks and notes arrays from localStorage
 * and displays their counts in the stat cards on the home page.
 *
 * localStorage stores everything as text (strings), so we use
 * JSON.parse() to convert the stored text back into an array.
 * If nothing is saved yet, we default to an empty array [].
 */
function updateStats() {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  const notes = JSON.parse(localStorage.getItem('notes') || '[]');

  document.getElementById('stat-tasks').textContent = tasks.length;
  document.getElementById('stat-notes').textContent = notes.length;
}

// Run stats update on page load
updateStats();
