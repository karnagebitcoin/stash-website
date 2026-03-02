const revealItems = document.querySelectorAll(".reveal");
const immediateRevealSection = document.querySelector(".library-preview.reveal");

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

revealItems.forEach((item, index) => {
  if (item === immediateRevealSection) {
    item.classList.add("is-visible");
    return;
  }
  item.style.transitionDelay = `${Math.min(index * 90, 360)}ms`;
  observer.observe(item);
});

const filterChips = document.querySelectorAll(".library-chip[data-filter]");
const previewCards = document.querySelectorAll(".stash-card[data-topics]");

function applyFilter(filter) {
  previewCards.forEach((card, index) => {
    const topics = (card.dataset.topics || "").split(/\s+/).filter(Boolean);
    const matches = filter === "all" || topics.includes(filter);
    card.classList.toggle("is-hidden", !matches);
    if (matches) {
      card.classList.remove("is-entering");
      card.style.animationDelay = `${Math.min(index * 35, 220)}ms`;
      requestAnimationFrame(() => card.classList.add("is-entering"));
    }
  });
}

if (filterChips.length && previewCards.length) {
  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const filter = chip.dataset.filter || "all";
      filterChips.forEach((item) => {
        const isActive = item === chip;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
      applyFilter(filter);
    });
  });
}
