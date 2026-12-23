const cases = [
  {
    id: 'kilowatt',
    name: 'Kilowatt Case',
    price: 0,
    items: [
      { name: 'MP7 | Just Smile', rarity: 'common', chance: 79.92 },
      { name: 'Glock-18 | Block-18', rarity: 'uncommon', chance: 15.98 },
      { name: 'M4A1-S | Black Lotus', rarity: 'rare', chance: 3.2 },
      { name: 'AK-47 | Inheritance', rarity: 'mythical', chance: 0.64 },
      { name: 'AWP | Chrome Cannon', rarity: 'legendary', chance: 0.26 },
      { name: '★ Specialist Gloves | Crimson Kimono', rarity: 'gold', chance: 0.0026 }
    ]
  },
  {
    id: 'revolution',
    name: 'Revolution Case',
    price: 0,
    items: [
      { name: 'MAG-7 | Insomnia', rarity: 'common', chance: 79.92 },
      { name: 'P2000 | Wicked Sick', rarity: 'uncommon', chance: 15.98 },
      { name: 'M4A4 | Temukau', rarity: 'rare', chance: 3.2 },
      { name: 'AK-47 | Head Shot', rarity: 'mythical', chance: 0.64 },
      { name: 'AWP | Duality', rarity: 'legendary', chance: 0.26 },
      { name: '★ Driver Gloves | Imperial Plaid', rarity: 'gold', chance: 0.0026 }
    ]
  },
  {
    id: 'dreams',
    name: 'Dreams & Nightmares Case',
    price: 0,
    items: [
      { name: 'FAMAS | Rapid Eye Movement', rarity: 'common', chance: 79.92 },
      { name: 'MP9 | Starlight Protector', rarity: 'uncommon', chance: 15.98 },
      { name: 'AK-47 | Nightwish', rarity: 'rare', chance: 3.2 },
      { name: 'M4A1-S | Night Terror', rarity: 'mythical', chance: 0.64 },
      { name: 'AWP | Duality', rarity: 'legendary', chance: 0.26 },
      { name: '★ Sport Gloves | Nocts', rarity: 'gold', chance: 0.0026 }
    ]
  }
];

let balance = 1000;
let inventory = [];
let currentCase = null;

function updateBalance() {
  document.getElementById('balance').textContent = balance;
}

function renderCases() {
  const list = document.getElementById('caseList');
  list.innerHTML = cases.map(c => `
    <div class="case-card" onclick="selectCase('${c.id}')">
      <div class="icon">📦</div>
      <h3>${c.name}</h3>
      <p style="color:#8b949e;font-size:0.9rem;margin-top:0.3rem">Free demo</p>
    </div>
  `).join('');
}

function selectCase(id) {
  currentCase = cases.find(c => c.id === id);
  document.getElementById('caseTitle').textContent = currentCase.name;
  document.getElementById('opener').style.display = 'block';
  document.getElementById('result').textContent = '';
  generateTrack();
  document.getElementById('opener').scrollIntoView({ behavior: 'smooth' });
}

function generateTrack() {
  const track = document.getElementById('track');
  track.style.transition = 'none';
  track.style.transform = 'translateX(0)';
  track.innerHTML = '';
  for (let i = 0; i < 60; i++) {
    const item = getRandomItem();
    const div = document.createElement('div');
    div.className = `item ${item.rarity}`;
    div.innerHTML = `<div class="icon">🔫</div><small>${item.name}</small>`;
    track.appendChild(div);
  }
}

function getRandomItem() {
  const rand = Math.random() * 100;
  let sum = 0;
  for (const item of currentCase.items) {
    sum += item.chance;
    if (rand <= sum) return item;
  }
  return currentCase.items[0];
}

function openCase() {
  if (!currentCase) return;
  const btn = document.getElementById('openBtn');
  btn.disabled = true;
  const winner = getRandomItem();
  const track = document.getElementById('track');
  const items = Array.from(track.children);
  const winIndex = 42;
  items[winIndex].className = `item ${winner.rarity}`;
  items[winIndex].innerHTML = `<div class="icon">🔫</div><small>${winner.name}</small>`;
  
  setTimeout(() => {
    track.style.transition = 'transform 5s cubic-bezier(0.15, 0.8, 0.3, 1)';
    const containerWidth = track.parentElement.clientWidth;
    const offset = -(winIndex * 130) + (containerWidth / 2) - 65;
    track.style.transform = `translateX(${offset}px)`;
  }, 50);

  setTimeout(() => {
    inventory.unshift(winner);
    document.getElementById('result').innerHTML = `Выпало: <strong style="color:#ffd700">${winner.name}</strong>`;
    renderInventory();
    btn.disabled = false;
    generateTrack();
  }, 5200);
}

function renderInventory() {
  const inv = document.getElementById('inventory');
  if (inventory.length === 0) {
    inv.innerHTML = '<p style="color:#8b949e">Пусто — открой кейсы!</p>';
    return;
  }
  inv.innerHTML = inventory.slice(0, 30).map(item => 
    `<div class="inv-item ${item.rarity}" title="${item.name}">${item.name}</div>`
  ).join('');
}

document.getElementById('openBtn').onclick = openCase;
renderCases();
updateBalance();
renderInventory();
