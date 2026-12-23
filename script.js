const cases = [
  {
    id: 'kilowatt',
    name: 'Kilowatt Case',
    icon: '📦',
    items: [
      { name: 'MP7 | Just Smile', rarity: 'common', chance: 79.92, value: 5 },
      { name: 'Glock-18 | Block-18', rarity: 'uncommon', chance: 15.98, value: 15 },
      { name: 'M4A1-S | Black Lotus', rarity: 'rare', chance: 3.2, value: 80 },
      { name: 'AK-47 | Inheritance', rarity: 'mythical', chance: 0.64, value: 400 },
      { name: 'AWP | Chrome Cannon', rarity: 'legendary', chance: 0.26, value: 1200 },
      { name: '★ Specialist Gloves | Crimson Kimono', rarity: 'gold', chance: 0.0026, value: 8000 }
    ]
  },
  {
    id: 'revolution',
    name: 'Revolution Case',
    icon: '📦',
    items: [
      { name: 'MAG-7 | Insomnia', rarity: 'common', chance: 79.92, value: 4 },
      { name: 'P2000 | Wicked Sick', rarity: 'uncommon', chance: 15.98, value: 12 },
      { name: 'M4A4 | Temukau', rarity: 'rare', chance: 3.2, value: 70 },
      { name: 'AK-47 | Head Shot', rarity: 'mythical', chance: 0.64, value: 350 },
      { name: 'AWP | Duality', rarity: 'legendary', chance: 0.26, value: 900 },
      { name: '★ Driver Gloves | Imperial Plaid', rarity: 'gold', chance: 0.0026, value: 6000 }
    ]
  },
  {
    id: 'dreams',
    name: 'Dreams & Nightmares',
    icon: '🌙',
    items: [
      { name: 'FAMAS | Rapid Eye Movement', rarity: 'common', chance: 79.92, value: 5 },
      { name: 'MP9 | Starlight Protector', rarity: 'uncommon', chance: 15.98, value: 18 },
      { name: 'AK-47 | Nightwish', rarity: 'rare', chance: 3.2, value: 90 },
      { name: 'M4A1-S | Night Terror', rarity: 'mythical', chance: 0.64, value: 450 },
      { name: 'AWP | Duality', rarity: 'legendary', chance: 0.26, value: 1000 },
      { name: '★ Sport Gloves | Nocts', rarity: 'gold', chance: 0.0026, value: 7000 }
    ]
  },
  {
    id: 'fracture',
    name: 'Fracture Case',
    icon: '💥',
    items: [
      { name: 'P250 | Cassette', rarity: 'common', chance: 79.92, value: 3 },
      { name: 'Negev | Ultralight', rarity: 'uncommon', chance: 15.98, value: 10 },
      { name: 'M4A4 | Tooth Fairy', rarity: 'rare', chance: 3.2, value: 60 },
      { name: 'AK-47 | Legion of Anubis', rarity: 'mythical', chance: 0.64, value: 300 },
      { name: 'Desert Eagle | Printstream', rarity: 'legendary', chance: 0.26, value: 1500 },
      { name: '★ Specialist Gloves | Tiger Strike', rarity: 'gold', chance: 0.0026, value: 9000 }
    ]
  },
  {
    id: 'recoil',
    name: 'Recoil Case',
    icon: '🔫',
    items: [
      { name: 'FAMAS | Meow 36', rarity: 'common', chance: 79.92, value: 6 },
      { name: 'P90 | Vent Rush', rarity: 'uncommon', chance: 15.98, value: 20 },
      { name: 'M4A4 | Poly Mag', rarity: 'rare', chance: 3.2, value: 100 },
      { name: 'AK-47 | Ice Coaled', rarity: 'mythical', chance: 0.64, value: 500 },
      { name: 'AWP | Chromatic Aberration', rarity: 'legendary', chance: 0.26, value: 1800 },
      { name: '★ Sport Gloves | Slingshot', rarity: 'gold', chance: 0.0026, value: 10000 }
    ]
  }
];

const allItems = cases.flatMap(c => c.items);

let balance = parseInt(localStorage.getItem('cs2bal') || '5000');
let inventory = JSON.parse(localStorage.getItem('cs2inv') || '[]');
let currentCase = null;
let fastMode = false;
let spinning = false;
let upgradeInput = null;
let upgradeTarget = null;

function save() {
  localStorage.setItem('cs2inv', JSON.stringify(inventory.slice(0, 150)));
  localStorage.setItem('cs2bal', balance);
}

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
    osc.frequency.value = 700 + Math.random() * 300;
    osc.type = 'square';
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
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

  const duration = fastMode ? 1.1 : 5.2;
  const ease = fastMode ? 'cubic-bezier(0.25, 0.1, 0.25, 1)' : 'cubic-bezier(0.1, 0.85, 0.2, 1)';

  setTimeout(() => {
    track.style.transition = `transform ${duration}s ${ease}`;
    const containerWidth = track.parentElement.clientWidth;
    const offset = -(winIndex * 130) + (containerWidth / 2) - 65;
    track.style.transform = `translateX(${offset}px)`;

    if (!fastMode) {
      let ticks = 0;
      const tickInterval = setInterval(() => {
        playTick();
        ticks++;
        if (ticks > 22) clearInterval(tickInterval);
      }, 140);
    }
  }, 30);

  setTimeout(() => {
    inventory.unshift(winner);
    save();
    const color = winner.rarity === 'gold' ? '#ffd700' : winner.rarity === 'legendary' ? '#d32ce6' : '#58a6ff';
    document.getElementById('result').innerHTML = `Выпало: <strong style="color:${color}">${winner.name}</strong>`;
    renderInventory();
    spinning = false;
    btn.disabled = false;
    generateTrack();
  }, duration * 1000 + 80);
}

function renderInventory() {
  const inv = document.getElementById('inventory');
  const count = document.getElementById('invCount');
  count.textContent = inventory.length ? `(${inventory.length})` : '';

  if (inventory.length === 0) {
    inv.innerHTML = '<p style="color:#8b949e;padding:1rem">Инвентарь пуст — открой кейсы!</p>';
    return;
  }

  inv.innerHTML = inventory.slice(0, 50).map((item, i) => 
    `<div class="inv-item ${item.rarity}" title="${item.name} (выбрать для апгрейда)" onclick="selectForUpgrade(${i})">${item.name}</div>`
  ).join('');
}

function selectForUpgrade(index) {
  upgradeInput = inventory[index];
  document.getElementById('upgradeInput').innerHTML = `<strong>${upgradeInput.name}</strong><br><small>${upgradeInput.value}💰</small>`;
  document.getElementById('upgradeInput').classList.add('filled');
  updateUpgradeChance();
  document.querySelector('[data-tab="upgrader"]').click();
}

function updateUpgradeChance() {
  if (!upgradeInput || !upgradeTarget) {
    document.getElementById('upgradeChance').textContent = '0%';
    document.getElementById('upgradeBtn').disabled = true;
    return;
  }
  const chance = Math.min(95, Math.max(5, (upgradeInput.value / upgradeTarget.value) * 100 * 0.85));
  document.getElementById('upgradeChance').textContent = chance.toFixed(1) + '%';
  document.getElementById('upgradeBtn').disabled = false;
}

function doUpgrade() {
  if (!upgradeInput || !upgradeTarget) return;
  const chance = Math.min(95, Math.max(5, (upgradeInput.value / upgradeTarget.value) * 100 * 0.85));
  const success = Math.random() * 100 < chance;

  const idx = inventory.indexOf(upgradeInput);
  if (idx !== -1) inventory.splice(idx, 1);

  if (success) {
    inventory.unshift(upgradeTarget);
    document.getElementById('upgradeResult').innerHTML = `<span style="color:#2ea043">Успех! Получен ${upgradeTarget.name}</span>`;
  } else {
    document.getElementById('upgradeResult').innerHTML = `<span style="color:#eb4b4b">Неудача. Предмет сгорел.</span>`;
  }

  upgradeInput = null;
  upgradeTarget = null;
  document.getElementById('upgradeInput').textContent = 'Выбери предмет из инвентаря';
  document.getElementById('upgradeInput').classList.remove('filled');
  document.getElementById('upgradeTarget').textContent = 'Выбери цель';
  document.getElementById('upgradeTarget').classList.remove('filled');
  document.getElementById('upgradeBtn').disabled = true;
  document.getElementById('upgradeChance').textContent = '0%';
  save();
  renderInventory();
}

function resetAll() {
  if (confirm('Сбросить инвентарь и баланс?')) {
    inventory = [];
    balance = 5000;
    localStorage.clear();
    updateBalance();
    renderInventory();
    document.getElementById('upgradeResult').textContent = '';
  }
}

// Tabs
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
  };
});

// Upgrade target selection (simple: pick higher value items)
document.getElementById('upgradeTarget').onclick = () => {
  const targets = allItems.filter(i => i.value > 50).sort((a, b) => b.value - a.value).slice(0, 8);
  const pick = targets[Math.floor(Math.random() * targets.length)];
  upgradeTarget = { ...pick };
  document.getElementById('upgradeTarget').innerHTML = `<strong>${upgradeTarget.name}</strong><br><small>${upgradeTarget.value}💰</small>`;
  document.getElementById('upgradeTarget').classList.add('filled');
  updateUpgradeChance();
};

document.getElementById('openBtn').onclick = openCase;
document.getElementById('upgradeBtn').onclick = doUpgrade;
document.getElementById('fastBtn').onclick = function() {
  fastMode = !fastMode;
  this.classList.toggle('active', fastMode);
  this.textContent = fastMode ? 'Быстро ✓' : 'Быстро';
};

renderCases();
updateBalance();
renderInventory();
