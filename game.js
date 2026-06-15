'use strict';

// ── GAME STATE ──────────────────────────────────────────────────────────────
const G = {
  screen: 'title',
  playerName: '',
  hp: 100, maxHp: 100,
  mp: 30, maxMp: 30,
  potions: 3,
  score: 0,
  completedDomains: [],

  // Battle
  domainIdx: 0,
  domain: null,
  queue: [],        // shuffled questions for this battle
  qIdx: 0,         // current question index in queue
  results: [],     // 'correct'|'wrong' per question
  enemyHp: 0,
  enemyMaxHp: 0,
  phase: 'menu',   // menu|question|hint|result|done
  hintUsed: false,
};

const QUESTIONS_PER_BATTLE = 5;
const ENEMY_HP_NORMAL = 80;
const ENEMY_HP_BOSS = 120;
const DMG_CORRECT = 22;
const DMG_CORRECT_BOSS = 18;
const DMG_WRONG = 18;
const DMG_WRONG_BOSS = 24;
const HINT_MP_COST = 10;
const RUN_DAMAGE = 12;
const POTION_HEAL = 40;

// ── HELPERS ─────────────────────────────────────────────────────────────────
function $(id) { return document.getElementById(id); }
function gc() { return $('game-container'); }

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

function hpColor(pct) {
  if (pct > 0.5) return '#44ff44';
  if (pct > 0.25) return '#ffaa00';
  return '#ff3333';
}

function barClass(pct) {
  if (pct > 0.5) return 'bar-hp';
  if (pct > 0.25) return 'bar-hp mid';
  return 'bar-hp low';
}

// Web Audio beeps
let audioCtx = null;
function beep(freq, dur, type = 'square', vol = 0.15) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

function sfxSelect()  { beep(440, 0.05); }
function sfxCorrect() { beep(523, 0.1); setTimeout(() => beep(659, 0.1), 100); setTimeout(() => beep(784, 0.2), 200); }
function sfxWrong()   { beep(200, 0.1, 'sawtooth'); setTimeout(() => beep(150, 0.2, 'sawtooth'), 120); }
function sfxPotion()  { beep(600, 0.08); setTimeout(() => beep(800, 0.08), 90); setTimeout(() => beep(1000, 0.15), 180); }
function sfxVictory() {
  const melody = [523,659,784,1047];
  melody.forEach((f, i) => setTimeout(() => beep(f, 0.15), i * 150));
}

// LocalStorage save/load
function saveGame() {
  try {
    localStorage.setItem('tq_save', JSON.stringify({
      playerName: G.playerName,
      hp: G.hp, maxHp: G.maxHp,
      mp: G.mp, maxMp: G.maxMp,
      potions: G.potions,
      score: G.score,
      completedDomains: G.completedDomains,
    }));
  } catch (e) {}
}

function loadGame() {
  try {
    const raw = localStorage.getItem('tq_save');
    if (!raw) return false;
    const s = JSON.parse(raw);
    Object.assign(G, s);
    return true;
  } catch (e) { return false; }
}

function resetGame() {
  G.playerName = '';
  G.hp = 100; G.maxHp = 100;
  G.mp = 30; G.maxMp = 30;
  G.potions = 3;
  G.score = 0;
  G.completedDomains = [];
  try { localStorage.removeItem('tq_save'); } catch(e) {}
}

// ── RENDER DISPATCHER ────────────────────────────────────────────────────────
function render() {
  const c = gc();
  c.innerHTML = '';
  switch (G.screen) {
    case 'title':    renderTitle(c);    break;
    case 'nameEntry': renderNameEntry(c); break;
    case 'worldMap': renderWorldMap(c); break;
    case 'battle':   renderBattle(c);   break;
    case 'victory':  renderVictory(c);  break;
    case 'defeat':   renderDefeat(c);   break;
    case 'gameClear': renderGameClear(c); break;
    case 'gameOver': renderGameOver(c); break;
  }
}

function showScreen(name) {
  G.screen = name;
  render();
}

// ── TITLE SCREEN ─────────────────────────────────────────────────────────────
function renderTitle(c) {
  const hasSave = (() => { try { return !!localStorage.getItem('tq_save'); } catch(e) { return false; } })();

  c.innerHTML = `
    <div class="title-screen">
      <div class="title-stars">⭐ ☆ ⭐ ☆ ⭐</div>
      <div class="title-logo">TERRAFORM QUEST</div>
      <div class="title-sub">～ テラフォームの伝説 ～</div>
      <div class="title-badge">HashiCorp Certified: Terraform Associate 2026</div>
      <div style="font-size:9px;color:#888;margin-top:4px;line-height:2">
        8つのダンジョンを制覇して<br>
        Terraform の達人を目指せ！
      </div>
      <div style="display:flex;flex-direction:column;gap:12px;align-items:center;margin-top:16px">
        <button class="btn" id="btn-new">⚔️ はじめから</button>
        ${hasSave ? '<button class="btn" id="btn-cont">▶ つづきから</button>' : ''}
      </div>
      <div class="title-press" style="margin-top:16px">Press ENTER to Start</div>
    </div>`;

  $('btn-new').onclick = () => { sfxSelect(); resetGame(); showScreen('nameEntry'); };
  if (hasSave) {
    $('btn-cont').onclick = () => { sfxSelect(); loadGame(); showScreen('worldMap'); };
  }
  document.onkeydown = (e) => {
    if (e.key === 'Enter') { sfxSelect(); resetGame(); showScreen('nameEntry'); }
  };
}

// ── NAME ENTRY ───────────────────────────────────────────────────────────────
function renderNameEntry(c) {
  c.innerHTML = `
    <div class="name-screen">
      <div class="panel" style="padding:32px;text-align:center;max-width:480px;width:100%">
        <div style="font-size:11px;color:#aaf;margin-bottom:24px;line-height:2">
          あなたの名前を入力してください
        </div>
        <div class="name-input-wrap" style="justify-content:center">
          <span style="font-size:10px;color:#ffdd44">▶</span>
          <input id="name-input" type="text" maxlength="8" placeholder="HERO" autocomplete="off" />
        </div>
        <div style="font-size:7px;color:#666;margin-top:12px">最大8文字</div>
        <div style="margin-top:24px">
          <button class="btn" id="btn-start">決定 →</button>
        </div>
      </div>
    </div>`;

  const inp = $('name-input');
  inp.focus();

  function confirm() {
    const name = inp.value.trim() || 'HERO';
    G.playerName = name.slice(0, 8);
    sfxSelect();
    showScreen('worldMap');
  }

  $('btn-start').onclick = confirm;
  inp.onkeydown = (e) => { if (e.key === 'Enter') confirm(); };
  document.onkeydown = null;
}

// ── WORLD MAP ────────────────────────────────────────────────────────────────
function renderWorldMap(c) {
  document.onkeydown = null;
  const hpPct = G.hp / G.maxHp;
  const hpColor2 = hpColor(hpPct);

  const dungeons = DOMAINS.map((d, i) => {
    const cleared = G.completedDomains.includes(d.id);
    const locked = i > 0 && !G.completedDomains.includes(DOMAINS[i - 1].id);
    return { d, i, cleared, locked };
  });

  c.innerHTML = `
    <div class="world-map panel">
      <div class="map-title">🗺️ ワールドマップ</div>
      <div class="map-subtitle">HashiCorp Certified: Terraform Associate 2026</div>
      <div class="map-stats">
        <span>👤 ${G.playerName}</span>
        <span style="color:${hpColor2}">❤️ HP: ${G.hp}/${G.maxHp}</span>
        <span style="color:#4488ff">🔮 MP: ${G.mp}/${G.maxMp}</span>
        <span>🧪 ポーション: ${G.potions}</span>
        <span style="color:#ffdd44">⭐ スコア: ${G.score}</span>
      </div>
      <div class="map-grid">
        ${dungeons.map(({ d, i, cleared, locked }) => `
          <div class="dungeon-btn ${locked ? 'locked' : ''} ${cleared ? 'cleared' : ''}"
               id="dng-${d.id}" data-idx="${i}"
               style="${cleared ? 'border-color:#44ff88' : ''}">
            <div class="dungeon-emoji">${locked ? '🔒' : d.enemyEmoji}</div>
            <div class="dungeon-name">${d.name}</div>
            <div class="dungeon-sub">${d.subtitle}</div>
            ${cleared ? '<div style="font-size:7px;color:#44ff88;margin-top:2px">クリア済み</div>' : ''}
            ${locked ? '<div style="font-size:7px;color:#888;margin-top:2px">ロック中</div>' : ''}
          </div>
        `).join('')}
      </div>
      <div style="margin-top:14px;font-size:7px;color:#666;text-align:center">
        ${G.completedDomains.length}/8 ダンジョンクリア
        ${G.completedDomains.length === 8 ? '　<span style="color:#ffdd44">🎉 全クリア！</span>' : ''}
      </div>
    </div>`;

  dungeons.forEach(({ d, i, locked }) => {
    const el = $(`dng-${d.id}`);
    if (!el || locked) return;
    el.onclick = () => {
      sfxSelect();
      startBattle(i);
    };
  });

  if (G.completedDomains.length === 8) {
    setTimeout(() => { sfxVictory(); showScreen('gameClear'); }, 300);
  }
}

// ── BATTLE START ─────────────────────────────────────────────────────────────
function startBattle(idx) {
  const domain = DOMAINS[idx];
  G.domainIdx = idx;
  G.domain = domain;
  G.enemyMaxHp = domain.isFinalBoss ? ENEMY_HP_BOSS : ENEMY_HP_NORMAL;
  G.enemyHp = G.enemyMaxHp;
  G.queue = shuffle(domain.questions).slice(0, QUESTIONS_PER_BATTLE);
  G.qIdx = 0;
  G.results = [];
  G.phase = 'menu';
  G.hintUsed = false;
  showScreen('battle');
}

// ── BATTLE RENDER ─────────────────────────────────────────────────────────────
function renderBattle(c) {
  const d = G.domain;
  const hpPct = G.hp / G.maxHp;
  const mpPct = G.mp / G.maxMp;
  const eHpPct = G.enemyHp / G.enemyMaxHp;
  const currentQ = G.queue[G.qIdx] || null;
  const isBoss = !!d.isFinalBoss;

  const progressDots = Array.from({ length: QUESTIONS_PER_BATTLE }, (_, i) => {
    if (i < G.results.length) {
      return `<div class="progress-dot ${G.results[i]}"></div>`;
    }
    if (i === G.qIdx) return `<div class="progress-dot current"></div>`;
    return `<div class="progress-dot"></div>`;
  }).join('');

  const msgText = getPhaseMessage(currentQ);

  const menuDisabled = G.phase !== 'menu';
  const fightDisabled = menuDisabled || !currentQ;
  const magicDisabled = menuDisabled || G.mp < HINT_MP_COST || G.hintUsed || !currentQ;
  const itemDisabled = menuDisabled || G.potions <= 0 || G.hp >= G.maxHp;
  const runDisabled = menuDisabled || !currentQ;

  c.innerHTML = `
    <div class="battle-screen" id="battle-main" style="position:relative">
      <div class="battle-top">
        <div class="enemy-side" id="enemy-side">
          <div id="enemy-sprite" class="enemy-sprite">${d.enemyEmoji}</div>
          <div class="enemy-name">${d.enemyName}${isBoss ? ' 👑 BOSS' : ''}</div>
          <div class="enemy-domain">${d.subtitle}</div>
          <div class="enemy-hp-row">
            <span class="stat-label" style="font-size:7px">HP</span>
            <div class="bar-outer" style="max-width:160px">
              <div class="bar-inner ${barClass(eHpPct)}" id="enemy-hp-bar"
                   style="width:${Math.max(0, eHpPct * 100).toFixed(1)}%;background:${hpColor(eHpPct)}"></div>
            </div>
            <span class="stat-num" style="font-size:7px;min-width:60px">${G.enemyHp}/${G.enemyMaxHp}</span>
          </div>
        </div>

        <div class="player-side" id="player-side">
          <div class="player-name-row">🧙 ${G.playerName}</div>
          <div class="stat-row" style="margin-top:8px">
            <span class="stat-label">HP</span>
            <div class="bar-outer">
              <div class="bar-inner ${barClass(hpPct)}" id="player-hp-bar"
                   style="width:${Math.max(0, hpPct * 100).toFixed(1)}%"></div>
            </div>
            <span class="stat-num" id="player-hp-num">${G.hp}/${G.maxHp}</span>
          </div>
          <div class="stat-row">
            <span class="stat-label">MP</span>
            <div class="bar-outer">
              <div class="bar-inner bar-mp" style="width:${Math.max(0, mpPct * 100).toFixed(1)}%"></div>
            </div>
            <span class="stat-num">${G.mp}/${G.maxMp}</span>
          </div>
          <div style="font-size:7px;color:#888;margin-top:6px">🧪 ポーション: ${G.potions}</div>
          <div style="font-size:7px;color:#ffdd44;margin-top:2px">⭐ スコア: ${G.score}</div>
        </div>
      </div>

      <div class="battle-progress">
        ${progressDots}
        <span class="progress-label">Q${G.qIdx + 1}/${QUESTIONS_PER_BATTLE}</span>
      </div>

      <div class="message-box" id="battle-msg">${msgText}</div>

      <div class="battle-menu">
        <button class="menu-btn" id="btn-fight" ${fightDisabled ? 'disabled' : ''}>
          <span class="cmd">⚔️ FIGHT</span>
          <span class="sub">問題に挑戦</span>
        </button>
        <button class="menu-btn" id="btn-magic" ${magicDisabled ? 'disabled' : ''}>
          <span class="cmd">🔮 MAGIC</span>
          <span class="sub">ヒント (${HINT_MP_COST}MP)${G.hintUsed ? ' 使用済み' : ''}</span>
        </button>
        <button class="menu-btn" id="btn-item" ${itemDisabled ? 'disabled' : ''}>
          <span class="cmd">🧪 ITEM</span>
          <span class="sub">ポーション (+${POTION_HEAL}HP) 残${G.potions}個</span>
        </button>
        <button class="menu-btn btn-red" id="btn-run" ${runDisabled ? 'disabled' : ''}>
          <span class="cmd">🏃 RUN</span>
          <span class="sub">スキップ (-${RUN_DAMAGE}HP)</span>
        </button>
      </div>

      <div id="question-overlay" style="display:none;position:absolute;inset:0;background:rgba(0,0,20,0.95);
           display:none;flex-direction:column;padding:16px;gap:10px;z-index:10"></div>
    </div>`;

  if (!fightDisabled)  $('btn-fight').onclick = () => { sfxSelect(); handleFight(); };
  if (!magicDisabled) $('btn-magic').onclick = () => { sfxSelect(); handleMagic(); };
  if (!itemDisabled)  $('btn-item').onclick  = () => { sfxSelect(); handleItem(); };
  if (!runDisabled)   $('btn-run').onclick   = () => { sfxSelect(); handleRun(); };
}

function getPhaseMessage(q) {
  if (G.phase === 'menu') {
    if (!q) return '全ての問題が終わりました！';
    return `${G.domain.enemyName}が立ちはだかっている！<br>コマンドを選べ！`;
  }
  return '';
}

// ── BATTLE ACTIONS ────────────────────────────────────────────────────────────
function handleFight() {
  G.phase = 'question';
  const q = G.queue[G.qIdx];
  showQuestionOverlay(q);
}

function showQuestionOverlay(q) {
  const c = gc();
  let html = `
    <div class="battle-screen" id="battle-main" style="position:relative;display:flex;flex-direction:column">
      <div style="padding:12px;border-bottom:2px solid #444;display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:8px;color:#aaf">Q${G.qIdx + 1}/${QUESTIONS_PER_BATTLE} — ${G.domain.enemyName}</span>
        <span style="font-size:8px;color:#ffdd44">${G.playerName} HP:${G.hp}/${G.maxHp}</span>
      </div>
      <div class="question-text anim-fade-in">${q.text}</div>`;

  if (G.hintUsed) {
    html += `<div class="hint-box anim-fade-in">💡 ヒント: ${q.hint}</div>`;
  }

  html += `<div class="options-list">
    ${q.options.map((opt, i) => `
      <button class="option-btn" id="opt-${i}" data-i="${i}">
        <span class="option-label">${'ABCD'[i]}.</span>
        <span>${opt}</span>
      </button>`).join('')}
  </div></div>`;

  c.innerHTML = html;

  q.options.forEach((_, i) => {
    const btn = $(`opt-${i}`);
    if (btn) btn.onclick = () => handleAnswer(i);
  });
}

function handleAnswer(chosen) {
  const q = G.queue[G.qIdx];
  const correct = chosen === q.correct;
  const isBoss = !!G.domain.isFinalBoss;

  // Disable all option buttons
  q.options.forEach((_, i) => {
    const btn = $(`opt-${i}`);
    if (!btn) return;
    btn.disabled = true;
    if (i === q.correct) btn.className = 'option-btn correct-ans';
    else if (i === chosen && !correct) btn.className = 'option-btn wrong-ans';
  });

  if (correct) {
    sfxCorrect();
    const dmg = isBoss ? DMG_CORRECT_BOSS : DMG_CORRECT;
    G.enemyHp = clamp(G.enemyHp - dmg, 0, G.enemyMaxHp);
    G.score += isBoss ? 30 : 20;
    G.results.push('correct');
    showAnswerFeedback(q, true, dmg, 0);
  } else {
    sfxWrong();
    const dmg = isBoss ? DMG_WRONG_BOSS : DMG_WRONG;
    G.hp = clamp(G.hp - dmg, 0, G.maxHp);
    G.results.push('wrong');
    showAnswerFeedback(q, false, 0, dmg);
  }

  G.qIdx++;
  G.hintUsed = false;
}

function showAnswerFeedback(q, correct, enemyDmg, playerDmg) {
  // Append explanation below options
  const existing = document.querySelector('.options-list');
  if (existing) {
    const expDiv = document.createElement('div');
    expDiv.className = 'explanation-box anim-fade-in';
    expDiv.style.margin = '0 0 8px 0';
    expDiv.innerHTML = correct
      ? `✅ <span style="color:#44ff88">正解！</span><br>${q.explanation}`
      : `❌ <span style="color:#ff4444">不正解。</span><br>正解: ${q.options[q.correct]}<br><br>${q.explanation}`;
    existing.after(expDiv);
  }

  // Show next button
  const btn = document.createElement('button');
  btn.className = 'btn';
  btn.style.cssText = 'margin:8px 16px 12px;width:calc(100% - 32px)';
  btn.textContent = isLastQuestion() ? '⚔️ バトル終了 →' : '▶ 次の問題へ';
  btn.onclick = () => {
    sfxSelect();
    if (G.hp <= 0) {
      showScreen('gameOver');
      return;
    }
    if (isLastQuestion()) {
      endBattle();
    } else {
      G.phase = 'menu';
      showScreen('battle');
    }
  };

  const battleMain = document.getElementById('battle-main');
  if (battleMain) battleMain.appendChild(btn);
}

function isLastQuestion() {
  return G.qIdx >= QUESTIONS_PER_BATTLE;
}

function handleMagic() {
  if (G.mp < HINT_MP_COST || G.hintUsed) return;
  G.mp -= HINT_MP_COST;
  G.hintUsed = true;

  const q = G.queue[G.qIdx];
  const msg = $('battle-msg');
  if (msg) {
    msg.innerHTML = `🔮 ヒント: <span style="color:#aaaaff">${q.hint}</span>`;
  }
  // Re-render to update MP display
  G.phase = 'menu';
  renderBattle(gc());
  // Show hint in message
  const msg2 = $('battle-msg');
  if (msg2) {
    msg2.innerHTML = `🔮 ヒント: <span style="color:#aaaaff">${q.hint}</span>`;
  }
}

function handleItem() {
  if (G.potions <= 0 || G.hp >= G.maxHp) return;
  G.potions--;
  const healed = Math.min(POTION_HEAL, G.maxHp - G.hp);
  G.hp = clamp(G.hp + POTION_HEAL, 0, G.maxHp);
  sfxPotion();
  G.phase = 'menu';
  renderBattle(gc());
  const msg = $('battle-msg');
  if (msg) msg.innerHTML = `🧪 ポーションを使った！ HP が <span style="color:#44ff88">+${healed}</span> 回復した！`;
}

function handleRun() {
  G.hp = clamp(G.hp - RUN_DAMAGE, 0, G.maxHp);
  G.results.push('wrong');
  G.qIdx++;
  G.hintUsed = false;

  if (G.hp <= 0) {
    showScreen('gameOver');
    return;
  }

  if (isLastQuestion()) {
    endBattle();
  } else {
    G.phase = 'menu';
    showScreen('battle');
    const msg = $('battle-msg');
    if (msg) msg.innerHTML = `🏃 問題をスキップした！ HP が <span style="color:#ff4444">-${RUN_DAMAGE}</span> 減った...`;
  }
}

// ── BATTLE END ────────────────────────────────────────────────────────────────
function endBattle() {
  const correct = G.results.filter(r => r === 'correct').length;
  const won = G.enemyHp === 0 || correct >= Math.ceil(QUESTIONS_PER_BATTLE / 2);

  if (won) {
    sfxVictory();
    if (!G.completedDomains.includes(G.domain.id)) {
      G.completedDomains.push(G.domain.id);
      G.score += 50; // dungeon clear bonus
    }
    // Partial heal after victory
    G.hp = clamp(G.hp + 20, 0, G.maxHp);
    G.mp = clamp(G.mp + 5, 0, G.maxMp);
    saveGame();
    showScreen('victory');
  } else {
    sfxWrong();
    showScreen('defeat');
  }
}

// ── VICTORY SCREEN ────────────────────────────────────────────────────────────
function renderVictory(c) {
  const correct = G.results.filter(r => r === 'correct').length;
  const d = G.domain;
  const isAllClear = G.completedDomains.length === 8;

  c.innerHTML = `
    <div class="result-screen">
      <div class="result-emoji">🎉</div>
      <div class="result-title" style="color:#ffdd44;font-size:18px">VICTORY!</div>
      <div class="panel" style="padding:20px;min-width:320px">
        <div style="font-size:9px;color:#ffdd44;margin-bottom:12px;text-align:center">
          ${d.name} クリア！
        </div>
        <div class="result-stats">
          正答数: <span style="color:#44ff88">${correct}/${QUESTIONS_PER_BATTLE}</span><br>
          敵HP残量: <span style="color:#ff8888">${G.enemyHp}/${G.enemyMaxHp}</span><br>
          現在HP: <span style="color:${hpColor(G.hp/G.maxHp)}">${G.hp}/${G.maxHp} (+20回復)</span><br>
          スコア: <span style="color:#ffdd44">${G.score}</span><br>
          クリア済み: <span style="color:#44ff88">${G.completedDomains.length}/8</span>
        </div>
      </div>
      ${isAllClear
        ? `<div style="font-size:10px;color:#ffdd44;animation:pulse 1s infinite">🏆 全ダンジョン制覇！</div>
           <button class="btn" id="btn-clear">エンディングへ →</button>`
        : `<button class="btn" id="btn-map">ワールドマップへ →</button>`
      }
    </div>`;

  if (isAllClear) {
    $('btn-clear').onclick = () => showScreen('gameClear');
  } else {
    $('btn-map').onclick = () => showScreen('worldMap');
  }
}

// ── DEFEAT SCREEN ─────────────────────────────────────────────────────────────
function renderDefeat(c) {
  const correct = G.results.filter(r => r === 'correct').length;
  c.innerHTML = `
    <div class="result-screen">
      <div class="result-emoji">💀</div>
      <div style="font-size:18px;color:#ff4444">DEFEAT...</div>
      <div class="panel" style="padding:20px;min-width:320px">
        <div style="font-size:9px;color:#888;margin-bottom:12px;text-align:center">
          ${G.domain.name} 失敗
        </div>
        <div class="result-stats">
          正答数: <span style="color:#ff8888">${correct}/${QUESTIONS_PER_BATTLE}</span><br>
          現在HP: <span style="color:#ff4444">${G.hp}/${G.maxHp}</span>
        </div>
        <div style="font-size:7px;color:#888;margin-top:12px;line-height:2">
          ヒント: もう一度挑戦して<br>正解の解説を確認しよう！
        </div>
      </div>
      <div style="display:flex;gap:12px">
        <button class="btn" id="btn-retry">🔄 もう一度</button>
        <button class="btn" id="btn-map">🗺️ マップへ</button>
      </div>
    </div>`;

  $('btn-retry').onclick = () => { sfxSelect(); startBattle(G.domainIdx); };
  $('btn-map').onclick   = () => { sfxSelect(); showScreen('worldMap'); };
}

// ── GAME OVER ─────────────────────────────────────────────────────────────────
function renderGameOver(c) {
  c.innerHTML = `
    <div class="gameover-screen">
      <div class="gameover-title">GAME OVER</div>
      <div style="font-size:40px">💀</div>
      <div style="font-size:9px;color:#888;line-height:2.5;text-align:center">
        ${G.playerName} のHPが 0 になってしまった...<br>
        再挑戦してTerraformの知識を深めよう！<br>
        スコア: <span style="color:#ffdd44">${G.score}</span>
      </div>
      <div style="display:flex;gap:12px">
        <button class="btn" id="btn-retry2">🔄 同じダンジョンを再挑戦</button>
        <button class="btn btn-red" id="btn-title">タイトルへ</button>
      </div>
    </div>`;

  // Restore some HP for retry
  $('btn-retry2').onclick = () => {
    sfxSelect();
    G.hp = Math.max(30, Math.floor(G.maxHp * 0.3));
    startBattle(G.domainIdx);
  };
  $('btn-title').onclick = () => { sfxSelect(); resetGame(); showScreen('title'); };
}

// ── GAME CLEAR ────────────────────────────────────────────────────────────────
function renderGameClear(c) {
  c.innerHTML = `
    <div class="clear-screen">
      <div style="font-size:32px">🏆</div>
      <div class="clear-title">TERRAFORM QUEST<br>クリア！！</div>
      <div class="panel anim-victory" style="padding:24px;max-width:480px;text-align:center">
        <div style="font-size:10px;color:#ffdd44;line-height:2.5">
          🎉 全8ダンジョン制覇！<br>
          HashiCorp Terraform の達人への道を歩み始めた！
        </div>
        <div style="margin-top:16px;font-size:14px;color:#ffdd44">
          最終スコア: ${G.score}点
        </div>
        <div style="margin-top:12px;font-size:8px;color:#aaa;line-height:2.5">
          プレイヤー: ${G.playerName}<br>
          正解問題数: 〜 ${G.score >= 350 ? '素晴らしい！' : G.score >= 250 ? 'よくできました！' : 'もう一度挑戦しよう！'}
        </div>
      </div>
      <div style="font-size:8px;color:#aaf;line-height:2.5;max-width:480px;text-align:center">
        次のステップ:<br>
        📖 HashiCorp公式ドキュメント<br>
        🧪 実際にTerraformを使ってみよう<br>
        📝 HashiCorp Certified: Terraform Associate 試験に挑戦！
      </div>
      <div style="display:flex;gap:12px;margin-top:8px">
        <button class="btn" id="btn-replay">🔄 もう一度プレイ</button>
        <button class="btn" id="btn-map2">🗺️ マップへ</button>
      </div>
    </div>`;

  $('btn-replay').onclick = () => { sfxSelect(); resetGame(); showScreen('title'); };
  $('btn-map2').onclick   = () => { sfxSelect(); showScreen('worldMap'); };
}

// ── INIT ──────────────────────────────────────────────────────────────────────
window.onload = () => {
  render();
};
