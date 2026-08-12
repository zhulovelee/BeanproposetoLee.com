const titleInput = document.querySelector("#amazon-title");
const characterCount = document.querySelector("#character-count");
const statusMessage = document.querySelector("#status-message");
const resultPanel = document.querySelector("#result-panel");
const progressBar = document.querySelector("#progress-bar");

const CHARACTER_LIMIT = 125;

function updateTitleStatus() {
  const count = Array.from(titleInput.value).length;
  const isOverLimit = count > CHARACTER_LIMIT;
  const progress = Math.min((count / CHARACTER_LIMIT) * 100, 100);

  characterCount.textContent = count;
  progressBar.style.width = `${progress}%`;
  resultPanel.classList.toggle("is-over-limit", isOverLimit);
  statusMessage.classList.toggle("status-pass", !isOverLimit);
  statusMessage.classList.toggle("status-error", isOverLimit);

  if (isOverLimit) {
    const excess = count - CHARACTER_LIMIT;
    statusMessage.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 8v5M12 17h.01" />
        <circle cx="12" cy="12" r="9" />
      </svg>
      <span>Too long — remove ${excess} character${excess === 1 ? "" : "s"}.</span>
    `;
    return;
  }

  statusMessage.innerHTML = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 12 4.2 4.2L19 6.5" />
    </svg>
    <span>Looks good — your title is within the limit.</span>
  `;
}

titleInput.addEventListener("input", updateTitleStatus);
