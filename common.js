/* =====================================================
   common.js — Shared JavaScript for all pages
   Personal Productivity Dashboard
   ===================================================== */

/**
 * highlightActiveNav
 * ------------------
 * Looks at the current page filename and adds the
 * "active" class to the matching navbar link.
 *
 * How it works:
 *  1. Get the full URL path (e.g. "/dashboard/tasks.html")
 *  2. Split by "/" and grab the last part ("tasks.html")
 *  3. Find the <a> in the navbar whose href ends with that filename
 *  4. Add the "active" class so it gets highlighted styling
 */
function highlightActiveNav() {
  // e.g. "tasks.html" or "index.html"
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';

  // Select every link inside the navbar
  const navLinks = document.querySelectorAll('.navbar-links a');

  navLinks.forEach(function(link) {
    // Get just the filename part of the href (e.g. "tasks.html")
    const linkFile = link.getAttribute('href').split('/').pop();

    if (linkFile === currentFile) {
      link.classList.add('active');          // highlight this link
      link.setAttribute('aria-current', 'page'); // accessibility
    }
  });
}

/**
 * escapeHTML
 * ----------
 * Converts special characters in a string so they display
 * safely in HTML without being interpreted as HTML tags.
 * This prevents XSS (cross-site scripting) attacks.
 *
 * Example: '<script>' becomes '&lt;script&gt;'
 */
function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Run highlightActiveNav as soon as the script loads
highlightActiveNav();
