// Trailbound — small progressive enhancements (no dependencies)

// Fade-and-rise sections into view as you scroll.
document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(
    ".about, .hikes-head, .hike-card, .parks-head, .park-card"
  );

  targets.forEach((el) => el.classList.add("reveal"));

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // tiny stagger for cards in the same batch
          setTimeout(() => entry.target.classList.add("is-visible"), i * 60);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => io.observe(el));
});

// Open a park's trip log in a modal dialog. Cards with a .park-detail become clickable.
document.addEventListener("DOMContentLoaded", () => {
  const dialog = document.getElementById("park-dialog");
  if (!dialog) return;

  const modalBody = dialog.querySelector(".modal-body");
  const closeBtn = dialog.querySelector(".modal-close");

  const openFor = (card) => {
    const name = card.querySelector("h3")?.textContent || "";
    const state = card.querySelector(".park-state")?.textContent || "";
    const detail = card.querySelector(".park-detail");

    modalBody.innerHTML =
      `<p class="modal-eyebrow">${state}</p>` +
      `<h3 class="modal-title">${name}</h3>` +
      (detail ? detail.innerHTML : "");

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  };

  document.querySelectorAll(".park-card").forEach((card) => {
    if (!card.querySelector(".park-detail")) return;

    card.classList.add("is-expandable");
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");

    card.addEventListener("click", () => openFor(card));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openFor(card);
      }
    });
  });

  closeBtn?.addEventListener("click", () => dialog.close());
  // Click on the backdrop (outside the modal box) closes it.
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
});
