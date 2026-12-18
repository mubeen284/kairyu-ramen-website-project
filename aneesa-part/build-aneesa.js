const BASE_PRICE = 12;

const BROTH_CONFIG = {
  shio:     { label: 'SHIO 塩',       color: '#f5efe0' },
  midori:   { label: 'MIDORI 緑',     color: '#b5c98a' },
  tonkotsu: { label: 'TONKOTSU 豚骨', color: '#ebe3d0' },
  miso:     { label: 'MISO 味噌',     color: '#d99b52' },
  shoyu:    { label: 'SHOYU 醤油',    color: '#8c4a27' },
  kuro:     { label: 'KURO 黒',       color: '#3b2c25' }
};

const TOPPING_MENU = {
  chashu:   { name: 'CHASHU',   jp: 'チャーシュー', price: 4 },
  egg:      { name: 'AJITAMA',  jp: '味玉',       price: 2 },
  naruto:   { name: 'NARUTO',   jp: 'なると',     price: 2 },
  scallion: { name: 'NEGI',     jp: 'ネギ',       price: 1 },
  mushroom: { name: 'KIKURAGE', jp: 'きくらげ',   price: 2 },
  corn:     { name: 'CORN',     jp: 'コーン',     price: 1 }
};

// 1. GLOBAL STATE OBJECT (For Mubashra's 'Customize Bowl' menu buttons)
window.bowlState = {
  broth: 'shio',
  toppings: []
};

// 2. CENTRAL RENDER FUNCTION (Updates bowl, board plates, & receipt)
window.renderBowlAndReceipt = function () {
  const brothKey = (window.bowlState.broth || 'shio').toLowerCase();
  const brothData = BROTH_CONFIG[brothKey] || BROTH_CONFIG.shio;

  // Update broth color in bowl & active button
  const brothEl = document.getElementById('broth');
  if (brothEl) brothEl.style.backgroundColor = brothData.color;

  document.querySelectorAll('.broth-bar button').forEach(btn => {
    const btnKey = btn.textContent.trim().toLowerCase();
    btn.classList.toggle('active', btnKey === brothKey);
  });

  // Update receipt broth name
  const receiptBrothEl = document.getElementById('receipt-broth');
  if (receiptBrothEl) receiptBrothEl.textContent = brothData.label;

  // Render all toppings inside the bowl from bowlState.toppings
  const bowl = document.querySelector('.bowl-wrapper');
  if (bowl) {
    bowl.querySelectorAll('.topping-clone').forEach(el => el.remove());

    const counts = {};
    window.bowlState.toppings.forEach((id, index) => {
      const template = document.getElementById(id);
      if (!template) return;

      const countSoFar = counts[id] || 0;
      counts[id] = countSoFar + 1;

      const clone = template.cloneNode(true);
      clone.removeAttribute('id');
      clone.dataset.type = id;
      clone.classList.add('topping-clone');
      clone.style.display = 'block';
      clone.style.pointerEvents = 'auto';
      clone.style.cursor = 'pointer';
      clone.title = 'Click to remove';

      const baseTop = parseFloat(template.style.top) || 35;
      const baseLeft = parseFloat(template.style.left) || 35;
      const shift = countSoFar * 4;

      clone.style.top = `${baseTop + shift}%`;
      clone.style.left = `${baseLeft + shift}%`;

      // Click a topping inside the bowl to remove it
      clone.onclick = () => {
        window.bowlState.toppings.splice(index, 1);
        window.renderBowlAndReceipt();
      };

      bowl.appendChild(clone);
    });
  }

  // Highlight selected plates on left & right wooden boards
  document.querySelectorAll('.topping').forEach(card => {
    const id = card.dataset.id;
    card.classList.toggle('selected', window.bowlState.toppings.includes(id));
  });

  // Update live receipt list & total price
  const list = document.getElementById('receipt-items');
  const totalEl = document.getElementById('receipt-total');
  if (list && totalEl) {
    list.innerHTML = '';
    let total = BASE_PRICE;

    Object.keys(TOPPING_MENU).forEach(id => {
      const count = window.bowlState.toppings.filter(t => t === id).length;
      if (count > 0) {
        const item = TOPPING_MENU[id];
        const itemTotal = item.price * count;
        total += itemTotal;

        const qtyText = count > 1 ? ` ×${count}` : '';
        const li = document.createElement('li');
        li.innerHTML = `
          <span>${item.name} <small>${item.jp}${qtyText}</small></span>
          <span class="dots"></span>
          <span>+$${itemTotal}</span>
        `;
        list.appendChild(li);
      }
    });

    totalEl.textContent = `$${total}`;
  }
};

function setBroth(color, btn) {
  const key = btn.textContent.trim().toLowerCase();
  window.bowlState.broth = BROTH_CONFIG[key] ? key : 'shio';
  window.renderBowlAndReceipt();
}

function toggle(id) {
  if (!TOPPING_MENU[id]) return;
  window.bowlState.toppings.push(id);
  window.renderBowlAndReceipt();
}

function undoTopping() {
  if (window.bowlState.toppings.length === 0) return;
  window.bowlState.toppings.pop();
  window.renderBowlAndReceipt();
}

function resetBowl() {
  window.bowlState.toppings = [];
  window.renderBowlAndReceipt();
}

function submitBowlOrder() {
  localStorage.setItem('kairyuCustomBowl', JSON.stringify({
    orderNumber: document.getElementById('order-num')?.textContent || '6318',
    state: window.bowlState,
    total: document.getElementById('receipt-total')?.textContent || '$12'
  }));
  window.location.href = 'index.html#visit';
}

window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const brothParam = params.get('broth');
  const toppingsParam = params.get('toppings');
  const savedPreset = localStorage.getItem('kairyuPresetBowl');

  if (brothParam || toppingsParam) {
    if (brothParam && BROTH_CONFIG[brothParam.toLowerCase()]) {
      window.bowlState.broth = brothParam.toLowerCase();
    }
    if (toppingsParam) {
      window.bowlState.toppings = toppingsParam
        .split(',')
        .map(t => t.trim().toLowerCase())
        .filter(t => TOPPING_MENU[t]);
    }
  } else if (savedPreset) {
    try {
      const parsed = JSON.parse(savedPreset);
      if (parsed.broth && BROTH_CONFIG[parsed.broth.toLowerCase()]) {
        window.bowlState.broth = parsed.broth.toLowerCase();
      }
      if (Array.isArray(parsed.toppings)) {
        window.bowlState.toppings = parsed.toppings.filter(t => TOPPING_MENU[t]);
      }
      localStorage.removeItem('kairyuPresetBowl');
    } catch (e) {
      console.error('Invalid preset bowl data', e);
    }
  }

  window.renderBowlAndReceipt();
});