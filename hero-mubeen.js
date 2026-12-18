// =========================================
// 1. PREMADE SNOWFALL (particles.js)
// =========================================
particlesJS("particles-js", {
  particles: {
    number: { value: 65 },
    color: { value: "#ffffff" },
    opacity: { value: 0.75 },
    size: { value: 4, random: true },
    line_linked: { enable: false },
    move: {
      enable: true,
      speed: 1.5,
      direction: "bottom",
      out_mode: "out"
    }
  }
});


// =========================================
// 2. DRAG-ONLY WOODEN TABLE ROTATION
// =========================================
const woodTable = document.getElementById("woodTable");
const dishes = document.querySelectorAll(".dish-item");

let tableAngle = -90; // Starts with the first bowl centered at the top
let isDragging = false;
let lastMouseAngle = 0;

// Place all dishes evenly around the circle and keep them upright
function updateTable() {
  woodTable.style.transform = `rotate(${tableAngle}deg)`;

  const angleStep = 360 / dishes.length;

  dishes.forEach((dish, index) => {
    const baseAngle = index * angleStep;
    dish.style.transform =
      `rotate(${baseAngle}deg) translateX(385px) rotate(${-baseAngle - tableAngle}deg)`;
  });
}

// Find the mouse angle from the center of the table
function getMouseAngle(e) {
  const rect = woodTable.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  return Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI);
}

// Only rotate when the user drags the table
woodTable.addEventListener("pointerdown", (e) => {
  isDragging = true;
  lastMouseAngle = getMouseAngle(e);
  woodTable.setPointerCapture(e.pointerId);
});

woodTable.addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  const currentAngle = getMouseAngle(e);
  tableAngle += currentAngle - lastMouseAngle;
  lastMouseAngle = currentAngle;
  updateTable();
});

woodTable.addEventListener("pointerup", () => { isDragging = false; });
woodTable.addEventListener("pointercancel", () => { isDragging = false; });

// Set initial dish positions on page load
updateTable();
