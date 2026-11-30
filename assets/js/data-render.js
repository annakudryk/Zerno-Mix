const MIX_CARD_CLASSES =
  "flex h-full flex-col gap-4 rounded-[20px] border border-[#6B5446]/25 bg-white p-6 shadow-[0_4px_16px_rgba(59,36,22,0.08)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_16px_rgba(200,117,43,0.3)] dark:border-[#F5EBDD]/20 dark:bg-[#3B2416]";
const REVIEW_CARD_CLASSES =
  "review-card transition-colors duration-200 dark:border dark:border-[#F5EBDD]/20 dark:bg-[#3B2416]";

async function loadJson(path) {
  try {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Не вдалося завантажити ${path}.`, error);
    throw error;
  }
}

function showStatus(container, message, options) {
  const status = document.createElement("div");
  status.className = options.isMixes
    ? "swiper-slide h-auto flex flex-col items-center justify-center gap-4 py-10"
    : "col-span-full flex flex-col items-center justify-center gap-4 py-10";

  const text = document.createElement("p");
  text.className = "text-sm text-[#6B5446]";
  text.textContent = message;
  status.append(text);

  if (options.retry) {
    const retryButton = document.createElement("button");
    retryButton.className = "button";
    retryButton.type = "button";
    retryButton.textContent = "Спробувати ще раз";
    retryButton.addEventListener("click", options.retry);
    status.append(retryButton);
  }

  container.replaceChildren(status);
}

function validateMixes(mixes) {
  if (!Array.isArray(mixes)) {
    throw new TypeError("Mix data must be an array.");
  }

  for (const mix of mixes) {
    if (
      !mix ||
      typeof mix.id !== "string" ||
      typeof mix.name !== "string" ||
      typeof mix.description !== "string" ||
      !Number.isInteger(mix.arabica) ||
      !Number.isInteger(mix.robusta) ||
      mix.arabica + mix.robusta !== 100 ||
      !Number.isFinite(mix.weight) ||
      typeof mix.roast !== "string" ||
      !Number.isFinite(mix.price)
    ) {
      throw new TypeError("Mix data has an invalid shape.");
    }
  }
}

function validateReviews(reviews) {
  if (!Array.isArray(reviews)) {
    throw new TypeError("Review data must be an array.");
  }

  for (const review of reviews) {
    if (
      !review ||
      typeof review.id !== "string" ||
      typeof review.name !== "string" ||
      !Number.isInteger(review.rating) ||
      review.rating < 1 ||
      review.rating > 5 ||
      typeof review.text !== "string"
    ) {
      throw new TypeError("Review data has an invalid shape.");
    }
  }
}

function createTextElement(tagName, className, value) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = value;
  return element;
}

function renderMixes(mixes) {
  validateMixes(mixes);

  const container = document.querySelector("[data-mixes-container]");
  const slider = document.querySelector(".mixes-swiper");
  if (!container || !slider) {
    throw new Error("Mixes container is missing.");
  }

  if (mixes.length === 0) {
    showStatus(container, "Поки що тут порожньо", { isMixes: true });
    return;
  }

  const slides = mixes.map((mix) => {
    const slide = document.createElement("div");
    slide.className = "swiper-slide h-auto";
    slide.dataset.mixId = mix.id;

    const card = document.createElement("article");
    card.className = MIX_CARD_CLASSES;
    card.append(
      createTextElement("p", "eyebrow", "Готовий мікс"),
      createTextElement("h3", "text-2xl", mix.name),
      createTextElement("p", "text-sm text-[#6B5446]", mix.description),
      createTextElement(
        "p",
        "text-sm text-[#6B5446] mix-composition",
        `Арабіка ${mix.arabica}% · Робуста ${mix.robusta}%`,
      ),
      createTextElement(
        "p",
        "text-sm text-[#6B5446]",
        `${mix.weight} г · ${mix.roast}`,
      ),
      createTextElement("p", "text-sm font-bold", `${mix.price} грн`),
    );

    const orderLink = document.createElement("a");
    orderLink.className = "button mt-auto";
    orderLink.href = "contacts.html#feedbackForm";
    orderLink.setAttribute(
      "aria-label",
      `Замовити готовий мікс: ${mix.name}`,
    );
    orderLink.textContent = "Замовити";
    card.append(orderLink);
    slide.append(card);
    return slide;
  });

  container.replaceChildren(...slides);

  if (typeof Swiper === "function") {
    new Swiper(slider, {
      loop: mixes.length > 3,
      spaceBetween: 24,
      slidesPerView: 1,
      autoplay:
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? false
          : {
              delay: 3500,
              pauseOnMouseEnter: true,
              disableOnInteraction: false,
            },
      pagination: {
        el: ".mixes-pagination",
        clickable: true,
      },
      navigation: {
        prevEl: ".mixes-prev",
        nextEl: ".mixes-next",
      },
      a11y: {
        wrapperLiveRegion: false,
        prevSlideMessage: "Попередній мікс",
        nextSlideMessage: "Наступний мікс",
        paginationBulletMessage: "Перейти до слайда {{index}}",
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 3,
        },
      },
    });
    container.setAttribute("aria-live", "polite");
  } else {
    console.error("Swiper не завантажився; мікси показано без слайдера.");
  }
}

function renderReviews(reviews) {
  validateReviews(reviews);

  const container = document.querySelector("[data-reviews-container]");
  if (!container) {
    throw new Error("Reviews container is missing.");
  }

  if (reviews.length === 0) {
    showStatus(container, "Поки що тут порожньо", { isMixes: false });
    return;
  }

  const cards = reviews.map((review) => {
    const card = document.createElement("article");
    card.className = REVIEW_CARD_CLASSES;
    card.dataset.reviewId = review.id;

    const stars = createTextElement(
      "div",
      "review-stars",
      "★".repeat(review.rating),
    );
    stars.setAttribute("role", "img");
    stars.setAttribute("aria-label", `${review.rating} з 5 зірок`);

    card.append(
      stars,
      createTextElement("h3", "mb-3 text-xl", review.name),
      createTextElement("p", "", review.text),
    );
    return card;
  });

  container.replaceChildren(...cards);
}

async function loadMixes() {
  const container = document.querySelector("[data-mixes-container]");
  if (!container) {
    return;
  }

  showStatus(container, "Завантажуємо...", { isMixes: true });
  try {
    renderMixes(await loadJson("data/mixes.json"));
  } catch (error) {
    console.error("Не вдалося відобразити каталог міксів.", error);
    showStatus(container, "Не вдалося завантажити дані", {
      isMixes: true,
      retry: loadMixes,
    });
  }
}

async function loadReviews() {
  const container = document.querySelector("[data-reviews-container]");
  if (!container) {
    return;
  }

  showStatus(container, "Завантажуємо...", { isMixes: false });
  try {
    renderReviews(await loadJson("data/reviews.json"));
  } catch (error) {
    console.error("Не вдалося відобразити відгуки.", error);
    showStatus(container, "Не вдалося завантажити дані", {
      isMixes: false,
      retry: loadReviews,
    });
  }
}

if (document.querySelector("[data-mixes-container]")) {
  loadMixes();
}

if (document.querySelector("[data-reviews-container]")) {
  loadReviews();
}
