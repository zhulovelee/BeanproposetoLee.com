const yearForm = document.querySelector("#year-form");
const yearInput = document.querySelector("#year-input");
const resultPanel = document.querySelector("#result-panel");
const resultIcon = document.querySelector("#result-icon");
const resultTitle = document.querySelector("#result-title");
const resultMessage = document.querySelector("#result-message");

function showResult(state, icon, title, message) {
  resultPanel.className = `result-panel ${state}`;
  resultIcon.textContent = icon;
  resultTitle.textContent = title;
  resultMessage.textContent = message;
}

function checkYear(event) {
  event.preventDefault();

  const rawYear = yearInput.value.trim();
  const year = Number(rawYear);

  if (!rawYear || !Number.isInteger(year) || year < 1) {
    showResult("is-error", "!", "输入有误", "请输入一个大于 0 的整数年份");
    yearInput.focus();
    return;
  }

  const isLeapYear = year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);

  if (isLeapYear) {
    showResult("is-leap", "✓", `${year} 年是闰年`, "这一年有 366 天，二月有 29 天。");
    return;
  }

  showResult("is-common", "✓", `${year} 年是平年`, "这一年有 365 天，二月有 28 天。");
}

yearForm.addEventListener("submit", checkYear);
