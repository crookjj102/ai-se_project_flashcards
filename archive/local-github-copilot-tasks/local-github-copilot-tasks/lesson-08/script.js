document.getElementById("check-btn").addEventListener("click", () => {
  const resultEl = document.getElementById("result");
  const issues = [];

  const buttons = document.querySelectorAll(".card__button");
  const cards = document.querySelectorAll(".card");

  if (buttons.length >= 2 && buttons.length === cards.length) {
    const distances = Array.from(buttons).map((btn, i) => {
      const cardBottom = cards[i].getBoundingClientRect().bottom;
      const btnBottom = btn.getBoundingClientRect().bottom;
      return Math.round(cardBottom - btnBottom);
    });
    const allAligned = distances.every((d) => Math.abs(d - distances[0]) <= 5);
    if (!allAligned) {
      issues.push(
        "button alignment — the buttons are at different heights on each card",
      );
    }
  }

  function rot13(str) {
    return str.replace(/[a-zA-Z]/g, (char) => {
      const base = char >= "a" ? 97 : 65;
      return String.fromCharCode(
        ((char.charCodeAt(0) - base + 13) % 26) + base,
      );
    });
  }

  const uniqueIssues = [...new Set(issues)];

  if (uniqueIssues.length === 0) {
    const _code = rot13(
      [66, 79, 88, 77, 79, 68, 69, 76]
        .map((c) => String.fromCharCode(c))
        .join(""),
    );
    resultEl.textContent = `Good work! Your verification code is: ${_code}`;
    resultEl.style.background = "#e8f5e9";
    resultEl.style.color = "#2e7d32";
  } else {
    resultEl.textContent = `Still needs work: ${uniqueIssues[0]}.`;
    resultEl.style.background = "#ffebee";
    resultEl.style.color = "#c62828";
  }
});
