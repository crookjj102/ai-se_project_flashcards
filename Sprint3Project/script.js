const cards = [
  {
    name: "Jacques Cousteau",
    role: "Explorer",
    joinDate: new Date("2021-03-10"),
    color: "#1a73e8",
  },
  {
    name: "Ada Lovelace",
    role: "Mathematician",
    joinDate: new Date("2020-11-22"),
    color: "#34a853",
  },
  {
    name: "Marie Curie",
    role: "Physicist",
    joinDate: new Date("2022-07-01"),
    color: "#ea4335",
  },
];

function hexToString(hexValue) {
  const match = /^#([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hexValue);
  if (!match) return null;
  const [, r, g, b] = match;
  return `rgb(${parseInt(r, 16)}, ${parseInt(g, 16)}, ${parseInt(b, 16)})`;
}

// Converts a Date object to a human-readable string like 'Jan 15, 2024'.
function formatDate(date) {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function renderCard(card) {
  const container = document.querySelector(".cards");

  const cardEl = document.createElement("div");
  cardEl.className = "card";

  const badge = document.createElement("span");
  badge.className = "card__badge";
  badge.style.backgroundColor = hexToString(card.color) ?? "#ccc";

  const name = document.createElement("h2");
  name.className = "card__name";
  name.textContent = card.name;

  const role = document.createElement("p");
  role.className = "card__role";
  role.textContent = card.role;

  const date = document.createElement("p");
  date.className = "card__date";
  date.textContent = `Joined: ${formatDate(card.joinDate)}`;

  const likeBtn = document.createElement("button");
  likeBtn.className = "card__like-button";
  likeBtn.textContent = "♥";
  likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("card__like-button_active");
  });

  cardEl.append(badge, name, role, date, likeBtn);
  container.append(cardEl);
}

function renderSubtitle() {
  const subtitle = document.querySelector(".page__subtitle");
  subtitle.textContent = `Last updated: ${formatDate(new Date())}`;
}

const sortedCards = [...cards].sort((a, b) => a.joinDate - b.joinDate);
const earliestLabel = `Earliest member joined ${formatDate(
  sortedCards[0].joinDate,
)}`;
// console.log(earliestLabel);

cards.forEach((card) => renderCard(card));
renderSubtitle();

document.lastElementChild;
