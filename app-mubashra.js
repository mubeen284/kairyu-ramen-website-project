(function () {
  "use strict";

  const signatureDishes = [
    {
      id: "shiro-tori-paitan",
      number: "01",
      name: "Shiro Tori Paitan",
      japanese: "白鶏白湯",
      description: "A silky white chicken broth, slowly simmered for a delicate, rich finish with springy noodles and tender chashu.",
      price: 18,
      broth: "White Chicken Paitan",
      note: "Silky house broth",
      image: "bowl-tonkotsu.png"
    },
    {
      id: "midori-tori-paitan",
      number: "02",
      name: "Midori Tori Paitan",
      japanese: "緑鶏白湯",
      description: "A fragrant green chicken paitan with fresh greens, tender chashu and a soft marinated egg.",
      price: 18,
      broth: "Green Chicken Paitan",
      note: "Fresh & mellow",
      image: "bowl-midori-paitan.png"
    },
    {
      id: "tonkotsu-classic",
      number: "03",
      name: "Tonkotsu Classic",
      japanese: "豚骨クラシック",
      description: "A rich, slow-cooked pork bone broth with springy noodles, chashu, scallions and a bright ginger finish.",
      price: 19,
      broth: "Rich Tonkotsu",
      note: "The timeless classic",
      image: "bowl-tonkotsu.png"
    },
    {
      id: "aka-miso-fire",
      number: "04",
      name: "Aka Miso Fire",
      japanese: "赤味噌火",
      description: "A warming red miso bowl layered with roasted chilli tare, toasted garlic oil and a slow-building heat.",
      price: 19,
      broth: "Spicy Red Miso",
      note: "A little heat",
      image: "bowl-spicy-miso.png"
    },
    {
      id: "tokyo-shoyu",
      number: "05",
      name: "Tokyo Shoyu",
      japanese: "東京醤油",
      description: "A clean soy-based classic with savoury depth, delicate noodles, scallions and a bright finish.",
      price: 17,
      broth: "Classic Soy Shoyu",
      note: "Tokyo classic",
      image: "bowl-shoyu.png"
    },
    {
      id: "kuro-mayu-tonkotsu",
      number: "06",
      name: "Kuro Mayu Tonkotsu",
      japanese: "黒マー油豚骨",
      description: "Deep tonkotsu finished with aromatic black garlic oil, tender pork and a bold, savoury finish.",
      price: 20,
      broth: "Black Garlic Tonkotsu",
      note: "Deep & savoury",
      image: "bowl-kuro-mayu.png"
    }
  ];

  let lastFocusedElement = null;
  let toastTimer = null;

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[character];
    });
  }

  /* MENU RENDER */

  function renderSignatureMenu() {
    const container = document.getElementById("signatureMenuList");

    if (!container) {
      console.error("Signature menu container not found.");
      return;
    }

    container.classList.add("mb-menu-list");

    container.innerHTML = signatureDishes.map(function (dish) {
      return `
        <article class="mb-menu-item" data-dish-id="${escapeHTML(dish.id)}">

          <div class="mb-dotted-orb">
            <img
              class="mb-bowl-photo mb-scroll-plate"
              src="assets/${escapeHTML(dish.image)}"
              alt="${escapeHTML(dish.name)} ramen bowl"
              loading="lazy"
            >
          </div>

          <div class="mb-menu-copy">

            <div class="mb-dish-heading">
              <span class="mb-dish-number">${escapeHTML(dish.number)}.</span>
              <span class="mb-dish-rule"></span>
              <span class="mb-dish-label">SIGNATURE BOWL · KAIRYU</span>
            </div>

            <div class="mb-dish-name-row">
              <span class="mb-dish-japanese" lang="ja">
                ${escapeHTML(dish.japanese)}
              </span>
              <h3 class="mb-dish-title">
                ${escapeHTML(dish.name)}
              </h3>
            </div>

            <p class="mb-dish-description">
              ${escapeHTML(dish.description)}
            </p>

            <div class="mb-dish-meta">
              <span class="mb-price-tag">$${dish.price.toFixed(2)}</span>
              <span class="mb-dish-note">${escapeHTML(dish.note)}</span>
            </div>

            <button
              class="mb-customize-btn"
              type="button"
              data-customize-dish="${escapeHTML(dish.id)}"
            >
              <span>Customize Bowl</span>
              <span aria-hidden="true">↗</span>
            </button>

          </div>
        </article>
      `;
    }).join("");
    function initMenuBowlAnimations() {
      const rows = document.querySelectorAll('#signatureMenuList .menu-item-row');
      if (!rows.length) return;

      if (!('IntersectionObserver' in window)) {
        rows.forEach((row) => row.classList.add('is-visible'));
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.2, rootMargin: '0px 0px -40px 0px' }
      );

      rows.forEach((row) => observer.observe(row));
    }






    /* SCROLL REVEAL — ONLY ONE OBSERVER */

    const plates = container.querySelectorAll(".mb-scroll-plate");

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries, currentObserver) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in-view");
              currentObserver.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.18,
          rootMargin: "0px 0px -8% 0px"
        }
      );

      plates.forEach(function (plate) {
        observer.observe(plate);
      });
    } else {
      plates.forEach(function (plate) {
        plate.classList.add("is-in-view");
      });
    }
  }

  /* TOAST */

  function showToast(message) {
    const toast = document.getElementById("mbToast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("is-visible");

    window.clearTimeout(toastTimer);

    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 3600);
  }

  function findDish(dishId) {
    return signatureDishes.find(function (dish) {
      return dish.id === dishId;
    }) || null;
  }

  /* BUILDER CONNECTION */

  function updateBuilderState(dish) {
    window.dispatchEvent(new CustomEvent("kairyu:load-dish", {
      detail: {
        id: dish.id,
        name: dish.name,
        broth: dish.broth,
        price: dish.price
      }
    }));

    const state = window.bowlState;

    if (!state || typeof state !== "object") {
      return false;
    }

    const brothKeys = [
      "broth",
      "selectedBroth",
      "activeBroth",
      "brothName",
      "selectedBrothName"
    ];

    const priceKeys = [
      "basePrice",
      "brothPrice",
      "selectedBrothPrice",
      "price"
    ];

    const brothKey = brothKeys.find(function (key) {
      return Object.prototype.hasOwnProperty.call(state, key);
    }) || "broth";

    const oldBrothValue = state[brothKey];

    if (
      oldBrothValue &&
      typeof oldBrothValue === "object" &&
      !Array.isArray(oldBrothValue)
    ) {
      oldBrothValue.name = dish.broth;
      oldBrothValue.price = dish.price;
    } else {
      state[brothKey] = dish.broth;
    }

    if (Object.prototype.hasOwnProperty.call(state, "brothName")) {
      state.brothName = dish.broth;
    }

    const priceKey = priceKeys.find(function (key) {
      return Object.prototype.hasOwnProperty.call(state, key);
    }) || "basePrice";

    state[priceKey] = dish.price;

    if (typeof window.renderBowlAndReceipt === "function") {
      window.renderBowlAndReceipt();
    }

    return true;
  }

  function loadDishIntoBuilder(dishId) {
    const dish = findDish(dishId);

    if (!dish) {
      showToast("Sorry, this menu dish could not be found.");
      return;
    }

    const builder = document.getElementById("builder");
    const stateUpdated = updateBuilderState(dish);

    if (builder) {
      builder.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      showToast(
        stateUpdated
          ? dish.name + " selected — your bowl preset has been sent to the builder."
          : "Menu selected. The bowl builder still needs to be connected."
      );
    } else {
      showToast("Your menu choice is ready. Connect the bowl builder to continue.");
    }
  }

  /* MODAL CONTROLS */

  function getFocusableElements(panel) {
    return Array.from(panel.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(function (element) {
      return !element.hasAttribute("hidden") &&
        element.getAttribute("aria-hidden") !== "true";
    });
  }

  function openModal(modalId) {
    const modal = document.getElementById(modalId);

    if (!modal || !modal.classList.contains("mb-modal")) return;

    lastFocusedElement = document.activeElement;

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("mb-modal-open");

    if (modalId === "orderModal") {
      updateOrderSummary();
    }

    modal.querySelectorAll(".mb-modal-feedback").forEach(function (item) {
      item.textContent = "";
    });

    const panel = modal.querySelector(".mb-modal-panel");
    const focusable = panel ? getFocusableElements(panel) : [];

    if (focusable.length) {
      focusable[0].focus();
    }
  }

  function closeModal(modalId) {
    const modal = typeof modalId === "string"
      ? document.getElementById(modalId)
      : modalId;

    if (!modal || !modal.classList.contains("mb-modal")) return;

    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");

    const anyOpen = Array.from(
      document.querySelectorAll(".mb-modal")
    ).some(function (item) {
      return !item.hidden;
    });

    if (!anyOpen) {
      document.body.classList.remove("mb-modal-open");
    }

    if (lastFocusedElement && lastFocusedElement.focus) {
      lastFocusedElement.focus();
    }
  }

  /* ORDER SUMMARY */

  function updateOrderSummary() {
    const summary = document.getElementById("mbOrderSummary");

    if (!summary) return;

    const state = window.bowlState;

    if (!state || typeof state !== "object") {
      summary.innerHTML =
        "<strong>Your custom bowl</strong> Your bowl details will appear here after the builder is connected.";
      return;
    }

    const brothValue =
      state.broth ||
      state.selectedBroth ||
      state.activeBroth ||
      state.brothName ||
      "Selected broth";

    const broth = brothValue && typeof brothValue === "object"
      ? brothValue.name || brothValue.label || "Selected broth"
      : brothValue;

    const toppings = Array.isArray(state.toppings)
      ? state.toppings
      : Array.isArray(state.selectedToppings)
        ? state.selectedToppings
        : [];

    const toppingNames = toppings.map(function (item) {
      if (typeof item === "string") return item;

      if (item && typeof item === "object") {
        return item.name || item.label || item.id || "";
      }

      return "";
    }).filter(Boolean);

    const total = Number(
      state.total || state.price || state.basePrice || 0
    );

    const strong = document.createElement("strong");
    strong.textContent = "Your custom bowl";

    summary.textContent =
      "Broth: " + broth +
      " · Toppings: " +
      (toppingNames.length
        ? toppingNames.join(", ")
        : "No toppings listed yet") +
      (total > 0 ? " · Current total: $" + total.toFixed(2) : "");

    summary.prepend(strong);
  }

  /* DEMO FORMS */

  function handleDemoForm(form) {
    if (!form) return;

    const feedback = form.querySelector(".mb-modal-feedback");

    if (!feedback) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.reportValidity()) return;

      feedback.textContent = form.id === "mbReserveForm"
        ? "Your reservation request is confirmed in this demo. No real booking was sent."
        : "Your order confirmation is ready in this demo. No real order was sent.";

      form.reset();
    });
  }

  function initModalControls() {
    document.querySelectorAll(".mb-modal").forEach(function (modal) {
      modal.addEventListener("click", function (event) {
        if (
          event.target === modal ||
          event.target.closest("[data-modal-close]")
        ) {
          closeModal(modal);
        }
      });
    });

    document.addEventListener("keydown", function (event) {
      const openModals = Array.from(
        document.querySelectorAll(".mb-modal")
      ).filter(function (modal) {
        return !modal.hidden;
      });

      const modal = openModals[openModals.length - 1];

      if (!modal) return;

      if (event.key === "Escape") {
        closeModal(modal);
        return;
      }

      if (event.key === "Tab") {
        const panel = modal.querySelector(".mb-modal-panel");
        const focusable = panel ? getFocusableElements(panel) : [];

        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    handleDemoForm(document.getElementById("mbReserveForm"));
    handleDemoForm(document.getElementById("mbOrderForm"));
  }

  /* MENU BUTTONS */

  function initMenuControls() {
    const menu = document.getElementById("signatureMenuList");

    if (!menu) return;

    menu.addEventListener("click", function (event) {
      const button = event.target.closest("[data-customize-dish]");

      if (!button) return;

      loadDishIntoBuilder(
        button.getAttribute("data-customize-dish")
      );
    });
  }

  /* RESERVATION DATE */

  function setReservationMinDate() {
    const dateInput = document.getElementById("mbReserveDate");

    if (!dateInput) return;

    const now = new Date();

    const localDate = new Date(
      now.getTime() - now.getTimezoneOffset() * 60000
    ).toISOString().slice(0, 10);

    dateInput.min = localDate;
  }

  /* START */

  function init() {
    renderSignatureMenu();
    initMenuControls();
    initModalControls();
    setReservationMinDate();
  }

  window.openModal = openModal;
  window.closeModal = closeModal;
  window.loadDishIntoBuilder = loadDishIntoBuilder;
  window.kairyuSignatureDishes = signatureDishes;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }

})();
/* =========================================
   KAIRYU — REVERSE SCROLL BOWL ANIMATION
   ========================================= */

(function () {
  "use strict";

  function initPerRowScrollBowls() {

    const menu = document.getElementById("signatureMenuList");

    if (!menu) return;

    const rows = Array.from(
      menu.querySelectorAll(".mb-menu-item")
    );

    if (!rows.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rows.forEach(function (row) {
        row.style.setProperty("--bowl-progress", "1");
      });
      return;
    }

    let ticking = false;
    function updateBowls() {
      const viewportHeight = window.innerHeight;

      rows.forEach(function (row, index) {
        const rect = row.getBoundingClientRect();

        const start = viewportHeight * 1.15;
        const end = viewportHeight * 0.50;

        const bowlCenter = rect.top + rect.height * 0.5;

        let progress = (start - bowlCenter) / (start - end);

        progress = Math.max(0, Math.min(1, progress));

        const orb = row.querySelector(".mb-dotted-orb");
        const orbWidth = orb ? orb.offsetWidth : 0;

        const side = index % 2 === 0 ? -1 : 1;

        const finalOffset = side * orbWidth * 0.25;

        const startingOffset =
          side * (window.innerWidth + orbWidth);

        const currentOffset =
          startingOffset +
          (finalOffset - startingOffset) * progress;

        const yaw = side * (1 - progress) * 35;
        const tilt = side * (1 - progress) * 25;

        row.style.setProperty("--bowl-progress", progress);
        row.style.setProperty("--bowl-x", currentOffset + "px");
        row.style.setProperty("--bowl-yaw", yaw + "deg");
        row.style.setProperty("--bowl-tilt", tilt + "deg");
      });

      ticking = false;
    }

    function requestUpdate() {

      if (!ticking) {
        window.requestAnimationFrame(updateBowls);
        ticking = true;
      }
    }

    window.addEventListener(
      "scroll",
      requestUpdate,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      requestUpdate,
      { passive: true }
    );

    updateBowls();
  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initPerRowScrollBowls,
      { once: true }
    );

  } else {

    initPerRowScrollBowls();

  }

})();