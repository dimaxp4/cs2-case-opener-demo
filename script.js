const cases = [
  {
    id: 'kilowatt',
    name: 'Kilowatt Case',
    icon: '📦',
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
    icon: '📦',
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
    name: 'Dreams & Nightmares',
    icon: '🌙',
    items: [
      { name: 'FAMAS | Rapid Eye Movement', rarity: 'common', chance: 79.92 },
      { name: 'MP9 | Starlight Protector', rarity: 'uncommon', chance: 15.98 },
      { name: 'AK-47 | Nightwish', rarity: 'rare', chance: 3.2 },
      { name: 'M4A1-S | Night Terror', rarity: 'mythical', chance: 0.64 },
      { name: 'AWP | Duality', rarity: 'legendary', chance: 0.26 },
      { name: '★ Sport Gloves | Nocts', rarity: 'gold', chance: 0.0026 }
    ]
  },
  {
    id: 'fracture',
    name: 'Fracture Case',
    icon: '💥',
    items: [
      { name: 'P250 | Cassette', rarity: 'common', chance: 79.92 },
      { name: 'Negev | Ultralight', rarity: 'uncommon', chance: 15.98 },
      { name: 'M4A4 | Tooth Fairy', rarity: 'rare', chance: 3.2 },
      { name: 'AK-47 | Legion of Anubis', rarity: 'mythical', chance: 0.64 },
      { name: 'Desert Eagle | Printstream', rarity: 'legendary', chance: 0.26 },
      { name: '★ Specialist Gloves | Tiger Strike', rarity: 'gold', chance: 0.0026 }
    ]
  },
  {
    id: 'recoil',
    name: 'Recoil Case',
    icon: '🔫',
    items: [
      { name: 'FAMAS | Meow 36', rarity: 'common', chance: 79.92 },
      { name: 'P90 | Vent Rush', rarity: 'uncommon', chance: 15.98 },
      { name: 'M4A4 | Poly Mag', rarity: 'rare', chance: 3.2 },
      { name: 'AK-47 | Ice Coaled', rarity: 'mythical', chance: 0.64 },
      { name: 'AWP | Chromatic Aberration', rarity: 'legendary', chance: 0.26 },
      { name: '★ Sport Gloves | Slingshot', rarity: 'gold', chance: 0.0026 }
    ]
  }
];

let balance = 5000;
let inventory = JSON.parse(localStorage.getItem('cs2inv') || '[]');
let currentCase = null;
let fastMode = false;
let spinning = false;

function updateBalance() {
  document.getElementById('balance').textContent = balance.toLocaleString();
}

function renderCases() {
  const list = document.getElementById('caseList');
  list.innerHTML = cases.map(c => `
    <div class="case-card" onclick="selectCase('${c.id}')">
      <div class="icon">${c.icon}</div>
      <h3>${c.name}</h3>
      <div class="price">Free demo</div>
    </div>
  `).join('');
}

function selectCase(id) {
  if (spinning) return;
  currentCase = cases.find(c => c.id === id);
  document.getElementById('caseTitle').textContent = currentCase.name;
  document.getElementById('opener').style.display = 'block';
  document.getElementById('result').textContent = '';
  generateTrack();
  document.getElementById('opener').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function closeOpener() {
  if (spinning) return;
  document.getElementById('opener').style.display = 'none';
}

function generateTrack() {
  const track = document.getElementById('track');
  track.style.transition = 'none';
  track.style.transform = 'translateX(0)';
  track.innerHTML = '';
  for (let i = 0; i < 70; i++) {
    const item = getRandomItem();
    const div = document.createElement('div');
    div.className = `item ${item.rarity}`;
    div.innerHTML = `<div class="icon">🔫</div><div class="name">${item.name}</div>`;
    track.appendChild(div);
  }
}

function getRandomItem() {
  const rand = Math.random() * 100;
  let sum = 0;
  for (const item of currentCase.items) {
    sum += item.chance;
    if (rand <= sum) return { ...item };
  }
  return { ...currentCase.items[0] };
}

function playTick() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 800 + Math.random() * 200;
    osc.type = 'square';
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    osc.start();
    osc.stop(ctx.currentTime + 0.06);
  } catch (e) {}
}

function openCase() {
  if (!currentCase || spinning) return;
  spinning = true;
  const btn = document.getElementById('openBtn');
  btn.disabled = true;

  const winner = getRandomItem();
  const track = document.getElementById('track');
  const items = Array.from(track.children);
  const winIndex = 48;

  items[winIndex].className = `item ${winner.rarity}`;
  items[winIndex].innerHTML = `<div class="icon">🔫</div><div class="name">${winner.name}</div>`;

  const duration = fastMode ? 1.2 : 5.5;
  const ease = fastMode ? 'cubic-bezier(0.25, 0.1, 0.25, 1)' : 'cubic-bezier(0.12, 0.85, 0.25, 1)';

  setTimeout(() => {
    track.style.transition = `transform ${duration}s ${ease}`;
    const containerWidth = track.parentElement.clientWidth;
    const offset = -(winIndex * 140) + (containerWidth / 2) - 70;
    track.style.transform = `translateX(${offset}px)`;

    if (!fastMode) {
      let ticks = 0;
      const tickInterval = setInterval(() => {
        playTick();
        ticks++;
        if (ticks > 25) clearInterval(tickInterval);
      }, 120);
    }
  }, 30);

  setTimeout(() => {
    inventory.unshift(winner);
    localStorage.setItem('cs2inv', JSON.stringify(inventory.slice(0, 100)));
    document.getElementById('result').innerHTML = `Выпало: <strong style="color:#ffd700">${winner.name}</strong>`;
    renderInventory();
    spinning = false;
    btn.disabled = false;
    generateTrack();
  }, duration * 1000 + 100);
}

function renderInventory() {
  const inv = document.getElementById('inventory');
  const count = document.getElementById('invCount');
  count.textContent = inventory.length ? `(${inventory.length})` : '';

  if (inventory.length === 0) {
    inv.innerHTML = '<p style="color:#8b949e;padding:1rem">Инвентарь пуст — открой кейсы!</p>';
    return;
  }

  inv.innerHTML = inventory.slice(0, 40).map(item => 
    `<div class="inv-item ${item.rarity}" title="${item.name}">${item.name}</div>`
  ).join('');
}

function resetAll() {
  if (confirm('Сбросить инвентарь и баланс?')) {
    inventory = [];
    localStorage.removeItem('cs2inv');
    balance = 5000;
    updateBalance();
    renderInventory();
  }
}

document.getElementById('openBtn').onclick = openCase;
document.getElementById('fastBtn').onclick = function() {
  fastMode = !fastMode;
  this.classList.toggle('active', fastMode);
  this.textContent = fastMode ? 'Быстро ✓' : 'Быстро';
};

renderCases();
updateBalance();
renderInventory();
