if (
  document.querySelector("[data-fancybox='coffee-gallery']") &&
  typeof Fancybox !== "undefined"
) {
  Fancybox.bind("[data-fancybox='coffee-gallery']", {
    Carousel: {
      Transition: "fade",
    },
    Images: {
      Panzoom: {
        maxScale: 3,
      },
    },
  });
}

if (document.getElementById("typed-text") && typeof Typed === "function") {
  new Typed("#typed-text", {
    strings: [
      "Створи свій ідеальний кавовий мікс.",
      "Обирай пропорції сортів.",
      "Свіжа кава з доставкою до дверей.",
    ],
    typeSpeed: 50,
    backSpeed: 30,
    backDelay: 1500,
    loop: true,
  });
}
