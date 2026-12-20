const BASE_PRICE = 12;
const MAX_TOPPINGS = 3;

const BROTHS = {
  shio:     { label: 'SHIO 塩',       color: '#f5efe0' },
  midori:   { label: 'MIDORI 緑',     color: '#b5c98a' },
  tonkotsu: { label: 'TONKOTSU 豚骨', color: '#ebe3d0' },
  miso:     { label: 'MISO 味噌',     color: '#d99b52' },
  shoyu:    { label: 'SHOYU 醤油',    color: '#8c4a27' },
  kuro:     { label: 'KURO 黒',       color: '#3b2c25' }
};

const TOPPINGS = {
  chashu:   { name: 'CHASHU',   jp: 'チャーシュー', price: 4 },
  egg:      { name: 'AJITAMA',  jp: '味玉',       price: 2 },
  naruto:   { name: 'NARUTO',   jp: 'なると',     price: 2 },
  scallion: { name: 'NEGI',     jp: 'ネギ',       price: 1 },
  mushroom: { name: 'KIKURAGE', jp: 'きくらげ',   price: 2 },
  corn:     { name: 'CORN',     jp: 'コーン',     price: 1 }
};

// Evenly spaced ring around the bowl
const POSITIONS = {
  chashu:   { top: 18, left: 26 },
  egg:      { top: 18, left: 51 },
  mushroom: { top: 36, left: 17 },
  scallion: { top: 37, left: 38 },
  naruto:   { top: 51, left: 25 },
  corn:     { top: 51, left: 51 }
};

window.bowlState = { broth: 'shio', toppings: [] };

function setBroth(color, btn) {
  window.bowlState.broth = btn.textContent.trim().toLowerCase();
  updatePage();
}

function toggle(id) {
  const count = window.bowlState.toppings.filter(t => t === id).length;
  if (count >= MAX_TOPPINGS) {
    alert(`Max ${MAX_TOPPINGS} ${TOPPINGS[id].name}!`);
    return;
  }
  window.bowlState.toppings.push(id);
  updatePage();
}

function undoTopping() {
  window.bowlState.toppings.pop();
  updatePage();
}

function resetBowl() {
  window.bowlState.toppings = [];
  updatePage();
}

function submitBowlOrder() {
  localStorage.setItem('kairyuCustomBowl', JSON.stringify({
    orderNumber: document.getElementById('order-num')?.textContent || '6318',
    state: window.bowlState,
    total: document.getElementById('receipt-total')?.textContent || '$12'
  }));
  window.location.href = '../index.html#visit';
}

function updatePage() {
  const broth = BROTHS[window.bowlState.broth] || BROTHS.shio;

  // Broth & active button
  document.getElementById('broth').style.backgroundColor = broth.color;
  document.getElementById('receipt-broth').textContent = broth.label;
  document.querySelectorAll('.broth-bar button').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.trim().toLowerCase() === window.bowlState.broth);
  });

  // Toppings in bowl
  const bowl = document.querySelector('.bowl-wrapper');
  bowl.querySelectorAll('.topping-clone').forEach(el => el.remove());

  const seen = {};
  window.bowlState.toppings.forEach((id, index) => {
    const copy = seen[id] || 0;
    seen[id] = copy + 1;

    const img = document.getElementById(id).cloneNode(true);
    img.removeAttribute('id');
    img.classList.add('topping-clone');
    img.style.display = 'block';
    img.style.pointerEvents = 'auto';
    img.style.cursor = 'pointer';
    img.style.top = (POSITIONS[id].top + copy * 2.5) + '%';
    img.style.left = (POSITIONS[id].left + copy * 2.5) + '%';
    img.onclick = () => {
      window.bowlState.toppings.splice(index, 1);
      updatePage();
    };
    bowl.appendChild(img);
  });

  // Highlight wood board plates
  document.querySelectorAll('.topping').forEach(card => {
    card.classList.toggle('selected', window.bowlState.toppings.includes(card.dataset.id));
  });

  // Receipt & total
  const list = document.getElementById('receipt-items');
  list.innerHTML = '';
  let total = BASE_PRICE;

  for (const id in TOPPINGS) {
    const qty = window.bowlState.toppings.filter(t => t === id).length;
    if (qty > 0) {
      const item = TOPPINGS[id];
      const cost = item.price * qty;
      total += cost;
      list.innerHTML += `<li><span>${item.name} <small>${item.jp}${qty > 1 ? ` ×${qty}` : ''}</small></span><span class="dots"></span><span>+$${cost}</span></li>`;
    }
  }
  document.getElementById('receipt-total').textContent = `$${total}`;
}

window.renderBowlAndReceipt = updatePage;
window.addEventListener('DOMContentLoaded', updatePage);