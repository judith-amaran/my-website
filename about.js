// Journey timeline
const timeline = document.getElementById("timeline");
const timelineStory = document.getElementById("timeline-story");

if (timeline) {
  timeline.addEventListener("click", (event) => {
    const stage = event.target.closest(".timeline-stage");
    if (!stage) return;

    timeline
      .querySelectorAll(".timeline-stage")
      .forEach((el) => el.classList.remove("active"));
    stage.classList.add("active");

    timelineStory.textContent = stage.dataset.story;
  });
}

// Beyond the CV reveals
const beyondGrid = document.getElementById("beyond-grid");
const beyondReveal = document.getElementById("beyond-reveal");

if (beyondGrid) {
  beyondGrid.addEventListener("click", (event) => {
    const icon = event.target.closest(".beyond-icon");
    if (!icon) return;

    beyondGrid
      .querySelectorAll(".beyond-icon")
      .forEach((el) => el.classList.remove("active"));
    icon.classList.add("active");

    beyondReveal.textContent = icon.dataset.favorite;
  });
}

// Guestbook (stored locally in this browser only)
const GUESTBOOK_KEY = "judith-guestbook-entries";
const guestbookForm = document.getElementById("guestbook-form");
const guestbookEntries = document.getElementById("guestbook-entries");
const nameInput = document.getElementById("guestbook-name");
const messageInput = document.getElementById("guestbook-message");

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function loadEntries() {
  try {
    return JSON.parse(localStorage.getItem(GUESTBOOK_KEY)) || [];
  } catch {
    return [];
  }
}

function saveEntries(entries) {
  localStorage.setItem(GUESTBOOK_KEY, JSON.stringify(entries));
}

function renderEntries() {
  const entries = loadEntries();
  guestbookEntries.innerHTML = entries
    .slice()
    .reverse()
    .map(
      (entry) => `
        <div class="guestbook-entry">
          <p class="guestbook-message">${escapeHtml(entry.message)}</p>
          <p class="guestbook-name">— ${escapeHtml(entry.name)}</p>
        </div>
      `
    )
    .join("");
}

if (guestbookForm) {
  guestbookForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();
    if (!name || !message) return;

    const entries = loadEntries();
    entries.push({ name, message });
    saveEntries(entries);

    nameInput.value = "";
    messageInput.value = "";
    renderEntries();
  });

  renderEntries();
}
