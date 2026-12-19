const teamMembers = [
  { name: "Alice Chen", role: "Designer" },
  { name: "Bob Rivera", role: "Developer" },
  {
    name: [66, 76, 85, 69, 80, 82, 73, 78, 84]
      .map((c) => String.fromCharCode(c))
      .join(""),
    role: "Manager",
  },
];

function renderCards() {
  const container = document.querySelector(".cards");

  teamMembers.forEach((member) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const nameEl = document.createElement("p");
    nameEl.classList.add("card__name");
    nameEl.textContent = member.name;

    const roleEl = document.createElement("p");
    roleEl.classList.add("card__role");
    roleEl.textContent = member.role;

    card.append(nameEl);
    card.append(roleEl);
    container.append(card);
  });
}

function checkCards() {
  const names = document.querySelectorAll(".card__name");
  const allCorrect = Array.from(names).every(
    (el) => el.textContent && !el.textContent.includes("undefined"),
  );

  const statusEl = document.querySelector("#status");

  if (allCorrect && names.length === 3) {
    statusEl.textContent =
      "All cards rendered correctly! Submit the Manager's name as your verification code.";
    statusEl.style.background = "#e8f5e9";
    statusEl.style.color = "#2e7d32";
  }
}

renderCards();
checkCards();

