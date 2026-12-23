const cases = [
  {
    id: 'kilowatt',
    name: 'Kilowatt Case',
    icon: '📦',
    price: 100,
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
    price: 120,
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
    price: 150,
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
    price: 110,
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
    price: 180,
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
const rarityOrder = ['common','uncommon','rare','mythical','legendary','ancient','gold'];

let balance = parseInt(localStorage.getItem('cs2bal') || '5000');
let inventory = JSON.parse(localStorage.getItem('cs2inv') || '[]');
let history = JSON.parse(localStorage.getItem('cs2hist') || '[]');
let currentCase = null;
let fastMode = false;
let spinning = false;
let upgradeInput = null;
let upgradeTarget = null;
let contractSelected = [];

function save() {
  localStorage.setItem('cs2inv', JSON.stringify(inventory.slice(0, 200)));
  localStorage.setItem('cs2bal', balance);
  localStorage.setItem('cs2hist', JSON.stringify(history.slice(0, 100)));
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
      <div class="price">${c.price} 💰</div>
    </div>
  `).join('');
}

function selectCase(id) {
  if (spinning) return;
  currentCase = cases.find(c => c.id === id);
  if (balance < currentCase.price) {
    alert('Недостаточно средств!');
    return;
  }
  document.getElementById('caseTitle').textContent = currentCase.name + ' (' + currentCase.price + ' 💰)';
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
    osc.frequency.value = 650 + Math.random() * 350;
    osc.type = 'square';
    gain.gain.setValueAtTime(0.035, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  } catch (e) {}
}

function playRare() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.setValueAtTime(400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.3);
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
    osc.start();
    osc.stop(ctx.currentTime + 0.45);
  } catch (e) {}
}

function openCase() {
  if (!currentCase || spinning) return;
  if (balance < currentCase.price) {
    alert('Недостаточно средств!');
    return;
  }
  balance -= currentCase.price;
  updateBalance();
  spinning = true;
  const btn = document.getElementById('openBtn');
  btn.disabled = true;

  const winner = getRandomItem();
  const track = document.getElementById('track');
  const items = Array.from(track.children);
  const winIndex = 48;

  items[winIndex].className = `item ${winner.rarity}`;
  items[winIndex].innerHTML = `<div class="icon">🔫</div><div class="name">${winner.name}</div>`;

  const duration = fastMode ? 1.0 : 5.0;
  const ease = fastMode ? 'cubic-bezier(0.25, 0.1, 0.25, 1)' : 'cubic-bezier(0.08, 0.85, 0.15, 1)';

  setTimeout(() => {
    track.style.transition = `transform ${duration}s ${ease}`;
    const containerWidth = track.parentElement.clientWidth;
    const offset = -(winIndex * 125) + (containerWidth / 2) - 62;
    track.style.transform = `translateX(${offset}px)`;

    if (!fastMode) {
      let ticks = 0;
      const tickInterval = setInterval(() => {
        playTick();
        ticks++;
        if (ticks > 20) clearInterval(tickInterval);
      }, 150);
    }
  }, 30);

  setTimeout(() => {
    inventory.unshift(winner);
    history.unshift({ ...winner, time: Date.now(), case: currentCase.name });
    save();
    const color = winner.rarity === 'gold' ? '#ffd700' : winner.rarity === 'legendary' ? '#d32ce6' : '#58a6ff';
    document.getElementById('result').innerHTML = `Выпало: <strong style="color:${color}">${winner.name}</strong> (${winner.value}💰)`;
    if (['gold','legendary','mythical'].includes(winner.rarity)) playRare();
    renderInventory();
    renderHistory();
    spinning = false;
    btn.disabled = false;
    generateTrack();
  }, duration * 1000 + 70);
}

function renderInventory() {
  const inv = document.getElementById('inventory');
  const count = document.getElementById('invCount');
  count.textContent = inventory.length ? `(${inventory.length})` : '';

  if (inventory.length === 0) {
    inv.innerHTML = '<p style="color:#8b949e;padding:1rem">Инвентарь пуст</p>';
    return;
  }

  inv.innerHTML = inventory.slice(0, 60).map((item, i) => 
    `<div class="inv-item ${item.rarity}" title="${item.name} — продать за ${item.value}💰 / для апгрейда и контракта" onclick="itemAction(${i})">${item.name}<br><small>${item.value}💰</small></div>`
  ).join('');
}

function itemAction(index) {
  const item = inventory[index];
  const action = confirm(`Предмет: ${item.name}\nПродать за ${item.value}💰?\n\nOK = Продать\nОтмена = Выбрать для апгрейда/контракта`);
  if (action) {
    balance += item.value;
    inventory.splice(index, 1);
    save();
    updateBalance();
    renderInventory();
  } else {
    // for upgrade or contract
    if (document.querySelector('.nav-btn.active').dataset.tab === 'contracts') {
      if (contractSelected.length < 10 && !contractSelected.includes(index)) {
        contractSelected.push(index);
        updateContract();
      }
    } else {
      upgradeInput = item;
      document.getElementById('upgradeInput').innerHTML = `<strong>${item.name}</strong><br><small>${item.value}💰</small>`;
      document.getElementById('upgradeInput').classList.add('filled');
      updateUpgradeChance();
      document.querySelector('[data-tab="upgrader"]').click();
    }
  }
}

function sellAll() {
  if (!inventory.length || !confirm('Продать все предметы?')) return;
  const total = inventory.reduce((s, i) => s + (i.value || 0), 0);
  balance += total;
  inventory = [];
  save();
  updateBalance();
  renderInventory();
}

function renderHistory() {
  const h = document.getElementById('history');
  if (!history.length) {
    h.innerHTML = '<p style="color:#8b949e;padding:1rem">История пуста</p>';
    return;
  }
  h.innerHTML = history.slice(0, 40).map(item => 
    `<div class="hist-item ${item.rarity}" title="${item.case}">${item.name}</div>`
  ).join('');
}

function updateUpgradeChance() {
  if (!upgradeInput || !upgradeTarget) {
    document.getElementById('upgradeChance').textContent = '0%';
    document.getElementById('upgradeBtn').disabled = true;
    return;
  }
  const base = (upgradeInput.value / upgradeTarget.value) * 100 * 0.9;
  const slider = parseInt(document.getElementById('chanceSlider').value);
  const chance = Math.min(95, Math.max(5, base * (slider / 50)));
  document.getElementById('upgradeChance').textContent = chance.toFixed(1) + '%';
  document.getElementById('upgradeBtn').disabled = false;
}

function doUpgrade() {
  if (!upgradeInput || !upgradeTarget) return;
  const base = (upgradeInput.value / upgradeTarget.value) * 100 * 0.9;
  const slider = parseInt(document.getElementById('chanceSlider').value);
  const chance = Math.min(95, Math.max(5, base * (slider / 50)));
  const success = Math.random() * 100 < chance;

  const idx = inventory.findIndex(i => i.name === upgradeInput.name && i.value === upgradeInput.value);
  if (idx !== -1) inventory.splice(idx, 1);

  if (success) {
    inventory.unshift(upgradeTarget);
    document.getElementById('upgradeResult').innerHTML = `<span style="color:#2ea043">Успех! ${upgradeTarget.name}</span>`;
    playRare();
  } else {
    document.getElementById('upgradeResult').innerHTML = `<span style="color:#eb4b4b">Неудача</span>`;
  }

  upgradeInput = null;
  upgradeTarget = null;
  document.getElementById('upgradeInput').textContent = 'Выбери из инвентаря';
  document.getElementById('upgradeInput').classList.remove('filled');
  document.getElementById('upgradeTarget').textContent = 'Выбери цель';
  document.getElementById('upgradeTarget').classList.remove('filled');
  document.getElementById('upgradeBtn').disabled = true;
  document.getElementById('upgradeChance').textContent = '0%';
  save();
  renderInventory();
}

function updateContract() {
  const btn = document.getElementById('contractBtn');
  btn.textContent = `Сделать контракт (${contractSelected.length}/10)`;
  btn.disabled = contractSelected.length !== 10;
  const sel = document.getElementById('contractSelected');
  sel.innerHTML = contractSelected.map(i => `<div class="inv-item ${inventory[i].rarity}">${inventory[i].name}</div>`).join('');
}

function doContract() {
  if (contractSelected.length !== 10) return;
  const items = contractSelected.map(i => inventory[i]);
  const avgValue = items.reduce((s, i) => s + i.value, 0) / 10;
  const higher = allItems.filter(it => it.value > avgValue * 1.5 && it.rarity !== 'common').sort((a,b) => a.value - b.value);
  const result = higher[Math.floor(Math.random() * Math.min(5, higher.length))] || allItems[Math.floor(Math.random() * allItems.length)];

  // remove selected (from end to start)
  contractSelected.sort((a,b) => b - a).forEach(i => inventory.splice(i, 1));
  inventory.unshift(result);
  document.getElementById('contractResult').innerHTML = `Получено: <strong style="color:#ffd700">${result.name}</strong>`;
  contractSelected = [];
  updateContract();
  save();
  renderInventory();
  playRare();
}

function resetAll() {
  if (confirm('Сбросить всё?')) {
    inventory = [];
    history = [];
    balance = 5000;
    localStorage.clear();
    updateBalance();
    renderInventory();
    renderHistory();
    document.getElementById('upgradeResult').textContent = '';
    document.getElementById('contractResult').textContent = '';
    contractSelected = [];
    updateContract();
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

// Upgrade target
document.getElementById('upgradeTarget').onclick = () => {
  const targets = allItems.filter(i => i.value > 100).sort((a, b) => b.value - a.value);
  const pick = targets[Math.floor(Math.random() * Math.min(10, targets.length))];
  upgradeTarget = { ...pick };
  document.getElementById('upgradeTarget').innerHTML = `<strong>${upgradeTarget.name}</strong><br><small>${upgradeTarget.value}💰</small>`;
  document.getElementById('upgradeTarget').classList.add('filled');
  updateUpgradeChance();
};

document.getElementById('chanceSlider').oninput = function() {
  document.getElementById('chanceValue').textContent = this.value + '%';
  updateUpgradeChance();
};

document.getElementById('openBtn').onclick = openCase;
document.getElementById('upgradeBtn').onclick = doUpgrade;
document.getElementById('contractBtn').onclick = doContract;
document.getElementById('fastBtn').onclick = function() {
  fastMode = !fastMode;
  this.classList.toggle('active', fastMode);
  this.textContent = fastMode ? 'Быстро ✓' : 'Быстро';
};

renderCases();
updateBalance();
renderInventory();
renderHistory();
updateContract();
