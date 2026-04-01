const pricingData = {
  paper: {
    name: "Newspaper bundle",
    price: "Rs 18/kg",
    note: "Best for newspapers, notebooks, cartons. Prices update with market movement and pickup zone.",
    fill: "56%",
  },
  plastic: {
    name: "Mixed rigid plastic",
    price: "Rs 14/kg",
    note: "Works for bottles, containers, and clean household plastic sorted by type.",
    fill: "44%",
  },
  metal: {
    name: "Household metal mix",
    price: "Rs 32/kg",
    note: "Aluminium, steel, and iron tend to rate higher when sorted before pickup.",
    fill: "72%",
  },
  ewaste: {
    name: "Small electronics lot",
    price: "Up to Rs 120/kg",
    note: "For chargers, cables, accessories, and other lightweight e-waste categories.",
    fill: "84%",
  },
};

const pills = document.querySelectorAll(".material-pill");
const nameTarget = document.querySelector(".material-name");
const priceTarget = document.querySelector(".material-price");
const noteTarget = document.querySelector(".material-note");
const meter = document.querySelector(".rate-meter span");
const revealItems = document.querySelectorAll(".reveal");

function updateBoard(material) {
  const selected = pricingData[material];
  if (!selected) return;

  pills.forEach((pill) => {
    const active = pill.dataset.material === material;
    pill.classList.toggle("is-active", active);
    pill.setAttribute("aria-selected", String(active));
  });

  nameTarget.textContent = selected.name;
  priceTarget.textContent = selected.price;
  noteTarget.textContent = selected.note;
  meter.style.width = selected.fill;
}

pills.forEach((pill) => {
  pill.addEventListener("click", () => updateBoard(pill.dataset.material));
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => observer.observe(item));
updateBoard("paper");
