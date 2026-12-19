const dataset = [
  { k: "cherry", v: 83 },
  { k: "mushroom", v: 65 },
  { k: "lemon", v: 95 },
  { k: "grape", v: 45 },
  { k: "eggplant", v: 88 },
  { k: "avocado", v: 92 },
  { k: "kiwi", v: 71 },
  { k: "radish", v: 85 },
];

// Use Copilot to explain this function.
// What does it return when called with the dataset above?
function processData(d) {
  return d.reduce((a, c) => {
    return c.v > 80 ? a + c.k[0].toUpperCase() : a;
  }, "");
}

const answer = processData(dataset);

document.getElementById("check").addEventListener("click", () => {
  const input = document.getElementById("answer").value.trim().toUpperCase();
  const resultEl = document.getElementById("result");

  if (input === answer) {
    resultEl.textContent = `Correct! You understood the code. Verification code: ${answer}`;
    resultEl.style.background = "#e8f5e9";
    resultEl.style.color = "#2e7d32";
  } else {
    resultEl.textContent =
      "That's not right. Try using Copilot to explain the function step by step.";
    resultEl.style.background = "#ffebee";
    resultEl.style.color = "#c62828";
  }
});
