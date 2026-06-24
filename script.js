const cardsContainer = document.querySelector(".cards");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

function updateActive() {
  document
    .querySelectorAll(".card")
    .forEach((card) => card.classList.remove("active"));

  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    card.classList.remove("left-card", "active", "right-card");
  });

  if (cards.length >= 3) {
    cards[0].classList.add("right-card");
    cards[1].classList.add("active");
    cards[2].classList.add("left-card");
  }
}

nextBtn.addEventListener("click", () => {
  const cardWidth = document.querySelector(".card").offsetWidth + 20;

  const cards = document.querySelectorAll(".card");
  cards.forEach((card) => card.classList.add("no-perspective"));

  cardsContainer.style.transition = "transform .5s ease";
  cardsContainer.style.transform = `translateX(-${cardWidth}px)`;

  cardsContainer.addEventListener(
    "transitionend",
    () => {
      cardsContainer.appendChild(cardsContainer.firstElementChild);

      cardsContainer.style.transition = "none";
      cardsContainer.style.transform = "translateX(0)";

      updateActive();
      requestAnimationFrame(() => {
        cardsContainer
          .querySelectorAll(".card")
          .forEach((card) => card.classList.remove("no-perspective"));
      });
    },
    { once: true },
  );
});

prevBtn.addEventListener("click", () => {
  const cardWidth = document.querySelector(".card").offsetWidth + 20;
  const cards = document.querySelectorAll(".card");
  cards.forEach((card) => card.classList.add("no-perspective"));

  cardsContainer.style.transition = "none";
  cardsContainer.prepend(cardsContainer.lastElementChild);
  cardsContainer.style.transform = `translateX(-${cardWidth}px)`;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      cardsContainer.style.transition = "transform .5s ease";
      cardsContainer.style.transform = "translateX(0)";
    });
  });

  cardsContainer.addEventListener(
    "transitionend",
    () => {
      updateActive();
      requestAnimationFrame(() => {
        cardsContainer
          .querySelectorAll(".card")
          .forEach((card) => card.classList.remove("no-perspective"));
      });
    },
    {
      once: true,
    },
  );
});

updateActive();
