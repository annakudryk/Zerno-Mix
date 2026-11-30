(function () {
  const slider = document.querySelector(".mixes-swiper");
  if (!slider || !slider.isConnected) {
    return;
  }

  slider.addEventListener("click", function (event) {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    const orderLink = target.closest('a[href="contacts.html#feedbackForm"]');
    if (
      !orderLink ||
      !orderLink.isConnected ||
      !slider.contains(orderLink)
    ) {
      return;
    }

    const card = orderLink.closest("article");
    if (!card || !card.isConnected) {
      return;
    }

    const nameElement = card.querySelector("h3");
    const compositionElement = card.querySelector("p.mix-composition");
    const priceElement = card.querySelector("p.font-bold");
    const compositionText = compositionElement
      ? compositionElement.textContent.trim().replace(/\s+/g, " ")
      : "";
    const compositionMatch = compositionText.match(
      /^(Арабіка \d+% · Робуста \d+%)$/,
    );
    const detailText = Array.from(card.querySelectorAll("p"))
      .map(function (paragraph) {
        return paragraph.textContent.trim().replace(/\s+/g, " ");
      })
      .find(function (text) {
        return /^\d+\s*г\s*·/.test(text);
      });
    const detailMatch = detailText
      ? detailText.match(/^(\d+)\s*г\s*·\s*(.+)$/)
      : null;

    if (
      !nameElement ||
      !nameElement.isConnected ||
      !compositionElement ||
      !compositionElement.isConnected ||
      !compositionMatch ||
      !priceElement ||
      !priceElement.isConnected ||
      !detailMatch
    ) {
      return;
    }

    event.preventDefault();
    const orderText =
      "Хочу замовити готовий мікс: " +
      nameElement.textContent.trim().replace(/\s+/g, " ") +
      " · " +
      compositionMatch[1] +
      " · " +
      detailMatch[1] +
      " грам · " +
      detailMatch[2] +
      " · ×1. Разом " +
      priceElement.textContent.trim().replace(/\s+/g, " ");
    window.location.href =
      "contacts.html?order=" +
      encodeURIComponent(orderText) +
      "#feedbackForm";
  });
})();
