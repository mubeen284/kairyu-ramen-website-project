(function () {
  "use strict";

  const dishes = [
    {
      name: "Shiro Tori Paitan",
      japanese: "白鶏白湯",
      description: "Creamy chicken broth, tender noodles and fresh toppings.",
      price: "$16",
      image: "bowl-tonkotsu.png"
    },
    {
      name: "Midori Tori Paitan",
      japanese: "緑鶏白湯",
      description: "A rich chicken bowl with a fresh green finish.",
      price: "$17",
      image: "bowl-midori-paitan.png"
    },
    {
      name: "Tonkotsu Classic",
      japanese: "豚骨ラーメン",
      description: "Slow-cooked broth with a deep, savoury flavour.",
      price: "$18",
      image: "bowl-tonkotsu.png"
    },
    {
      name: "Aka Miso Fire",
      japanese: "赤味噌",
      description: "Bold miso broth with a warm spicy kick.",
      price: "$17",
      image: "bowl-spicy-miso.png"
    },
    {
      name: "Tokyo Shoyu",
      japanese: "東京醤油",
      description: "A classic soy-based broth with balanced flavour.",
      price: "$16",
      image: "bowl-shoyu.png"
    },
    {
      name: "Kuro Mayu Bowl",
      japanese: "黒マー油",
      description: "A rich ramen bowl finished with roasted garlic oil.",
      price: "$18",
      image: "bowl .png"
    }
  ];

  const menu = document.getElementById("signatureMenuList");

  function renderMenu() {
    if (!menu) {
      console.error("signatureMenuList was not found in HTML.");
      return;
    }

    menu.innerHTML = dishes.map((dish, index) => `
      <article class="mb-menu-item">
        <div class="mb-dotted-orb">
          <img
            class="mb-bowl-photo mb-scroll-plate"
            src="assets/${dish.image}"
            alt="${dish.name}"
            loading="lazy"
          >
        </div>

        <div class="mb-menu-copy">
          <span class="mb-dish-number">0${index + 1}</span>
          <span class="mb-dish-label">KAIRYU SIGNATURE</span>
          <div class="mb-dish-name-row">
            <span class="mb-dish-japanese">${dish.japanese}</span>
            <span class="mb-price-tag">${dish.price}</span>
          </div>
          <h3 class="mb-dish-title">${dish.name}</h3>
          <p class="mb-dish-description">${dish.description}</p>
          <button
            type="button"
            class="mb-customize-btn"
            data-customize-dish="${index}"
          >
            <span>Build this bowl</span><span>↗</span>
          </button>
        </div>
      </article>
    `).join("");

    setupScrollAnimation();
  }

  function setupScrollAnimation() {
    const rows = document.querySelectorAll(".mb-menu-item");

    if (!("IntersectionObserver" in window)) {
      rows.forEach(row => row.classList.add("is-in-view"));
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in-view");
        } else {
          entry.target.classList.remove("is-in-view");
        }
      });
    }, {
      threshold: 0.2
    });

    rows.forEach(row => observer.observe(row));
  }

  window.openModal = function (id) {
    const modal = document.getElementById(id);
    if (!modal) {
      console.error("Modal not found:", id);
      return;
    }

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("mb-modal-open");

    const firstInput = modal.querySelector("input, select, textarea, button");
    if (firstInput) firstInput.focus();
  };

  window.closeModal = function (modal) {
    if (typeof modal === "string") {
      modal = document.getElementById(modal);
    }

    if (!modal) return;

    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");

    if (!document.querySelector(".mb-modal:not([hidden])")) {
      document.body.classList.remove("mb-modal-open");
    }
  };

  document.addEventListener("click", function (event) {
    const openButton = event.target.closest("[data-open-modal]");
    if (openButton) {
      event.preventDefault();
      window.openModal(openButton.getAttribute("data-open-modal"));
      return;
    }

    const closeButton = event.target.closest("[data-modal-close]");
    if (closeButton) {
      window.closeModal(closeButton.closest(".mb-modal"));
      return;
    }

    if (event.target.classList.contains("mb-modal")) {
      window.closeModal(event.target);
      return;
    }

    const dishButton = event.target.closest("[data-customize-dish]");
    if (dishButton) {
      const dish = dishes[Number(dishButton.dataset.customizeDish)];

      const summary = document.getElementById("mbOrderSummary");
      if (summary && dish) {
        summary.textContent = dish.name + " — " + dish.price;
      }

      window.openModal("orderModal");
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      document.querySelectorAll(".mb-modal:not([hidden])").forEach(modal => {
        window.closeModal(modal);
      });
    }
  });

  const reserveDate = document.getElementById("mbReserveDate");
  if (reserveDate) {
    const today = new Date();
    const localDate = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    reserveDate.min = localDate;
  }

  function handleDemoForm(formId, message) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const feedback = form.querySelector(".mb-modal-feedback");
      if (feedback) feedback.textContent = message;

      form.reset();
    });
  }

  handleDemoForm(
    "mbReserveForm",
    "Your demo reservation request has been received!"
  );

  handleDemoForm(
    "mbOrderForm",
    "Your demo order has been received!"
  );

  renderMenu();

})();