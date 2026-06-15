// =============================================
// TERRAFORM QUEST - game.js
// Final Fantasy-style RPG for Terraform study
// =============================================

// ---- Audio Context ----
let audioCtx = null;
function getAudio() {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) {}
  }
  return audioCtx;
}

function playBeep(freq, duration, startTime, type = 'square', vol = 0.15) {
  const ctx = getAudio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  gain.gain.setValueAtTime(vol, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  osc.start(startTime);
  osc.stop(startTime + duration);
}

function soundCorrect() {
  const ctx = getAudio(); if (!ctx) return;
  const t = ctx.currentTime;
  playBeep(523, 0.1, t);        // C5
  playBeep(659, 0.1, t + 0.1);  // E5
  playBeep(784, 0.1, t + 0.2);  // G5
  playBeep(1047, 0.2, t + 0.3); // C6
}

function soundWrong() {
  const ctx = getAudio(); if (!ctx) return;
  const t = ctx.currentTime;
  playBeep(200, 0.15, t, 'sawtooth', 0.2);
  playBeep(150, 0.2, t + 0.15, 'sawtooth', 0.15);
}

function soundMenuSelect() {
  const ctx = getAudio(); if (!ctx) return;
  playBeep(440, 0.05, ctx.currentTime, 'square', 0.08);
}

function soundVictory() {
  const ctx = getAudio(); if (!ctx) return;
  const t = ctx.currentTime;
  const melody = [523, 659, 784, 1047, 784, 1047, 1175];
  melody.forEach((f, i) => playBeep(f, 0.12, t + i * 0.12));
}

// ---- Global State ----
const G = {
  screen: 'title',
  playerName: '',
  hp: 100,
  maxHp: 100,
  mp: 30,
  maxMp: 30,
  potions: 3,
  score: 0,
  clearedDungeons: [],
  currentDomain: null,
  battleQuestions: [],
  currentQIndex: 0,
  enemyHp: 0,
  enemyMaxHp: 0,
  selectedMenu: 0,
  phase: 'menu',
  showingHint: false,
  wrongCount: 0,
  worldMapCursor: 0,
  currentEnemy: null,
  messageQueue: [],
  typewriterTimer: null,
};

// ---- Dungeon Definitions ----
const DUNGEONS = [
  { id: 'domain1', name: 'IaCの王国',       enemy: '🟢', enemyName: 'カオスブロブ',         enemyHp: 80,  color: '#00aa44' },
  { id: 'domain2', name: '目的の神殿',       enemy: '👻', enemyName: 'コンフューズドゴースト', enemyHp: 80,  color: '#8844aa' },
  { id: 'domain3', name: '基礎の迷宮',       enemy: '🧌', enemyName: 'プロバイダーオーク',    enemyHp: 80,  color: '#aa4400' },
  { id: 'domain4', name: 'ワークフローの砦', enemy: '👺', enemyName: 'エラーゴブリン',        enemyHp: 80,  color: '#aa2200' },
  { id: 'domain5', name: 'モジュールの山',   enemy: '🐍', enemyName: 'ネストサーペント',      enemyHp: 80,  color: '#006644' },
  { id: 'domain6', name: 'ステートの沼',     enemy: '🔐', enemyName: 'ロックゴーレム',        enemyHp: 80,  color: '#224466' },
  { id: 'domain7', name: 'HCLの高地',        enemy: '🧙', enemyName: 'シンタックスウィッチ',  enemyHp: 80,  color: '#664400' },
  { id: 'domain8', name: 'クラウドの城',     enemy: '👑', enemyName: 'クラウドエンペラー',    enemyHp: 120, color: '#884400' },
];

const BATTLE_MENU = ['⚔ FIGHT', '✨ MAGIC', '🧪 ITEM', '🏃 RUN'];

// ---- Utility ----
function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

function hpBarClass(current, max) {
  const pct = current / max;
  if (pct > 0.5) return 'green';
  if (pct > 0.25) return 'yellow';
  return 'red';
}

function hpBarWidth(current, max) {
  return clamp(Math.round((current / max) * 100), 0, 100) + '%';
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ---- localStorage ----
function saveProgress() {
  try {
    localStorage.setItem('tfquest_dungeons', JSON.stringify(G.clearedDungeons));
    localStorage.setItem('tfquest_score', String(G.score));
    localStorage.setItem('tfquest_name', G.playerName);
  } catch(e) {}
}

function loadProgress() {
  try {
    const d = localStorage.getItem('tfquest_dungeons');
    const s = localStorage.getItem('tfquest_score');
    const n = localStorage.getItem('tfquest_name');
    if (d) G.clearedDungeons = JSON.parse(d);
    if (s) G.score = parseInt(s, 10) || 0;
    if (n) G.playerName = n;
  } catch(e) {}
}

// ---- Typewriter ----
let typewriterTimer = null;

function typewriterWrite(elementId, text, callback) {
  if (typewriterTimer) { clearTimeout(typewriterTimer); typewriterTimer = null; }
  const el = document.getElementById(elementId);
  if (!el) { if (callback) callback(); return; }
  let i = 0;
  el.textContent = '';
  function tick() {
    if (i < text.length) {
      el.textContent += text[i++];
      typewriterTimer = setTimeout(tick, 28);
    } else {
      typewriterTimer = null;
      if (callback) callback();
    }
  }
  tick();
}

function setMessage(text) {
  if (typewriterTimer) { clearTimeout(typewriterTimer); typewriterTimer = null; }
  const el = document.getElementById('msg-text');
  if (el) {
    let i = 0;
    el.textContent = '';
    function tick() {
      if (i < text.length) {
        el.textContent += text[i++];
        typewriterTimer = setTimeout(tick, 28);
      } else {
        typewriterTimer = null;
      }
    }
    tick();
  }
}

function setMessageInstant(text) {
  if (typewriterTimer) { clearTimeout(typewriterTimer); typewriterTimer = null; }
  const el = document.getElementById('msg-text');
  if (el) el.textContent = text;
}

// ---- Animation helpers ----
function shakeEnemy() {
  const el = document.getElementById('enemy-sprite');
  if (!el) return;
  el.classList.remove('shake');
  void el.offsetWidth;
  el.classList.add('shake');
  setTimeout(() => el.classList.remove('shake'), 600);
}

function flashPlayerStats() {
  const el = document.getElementById('player-stats-panel');
  if (!el) return;
  el.classList.remove('damage-flash');
  void el.offsetWidth;
  el.classList.add('damage-flash');
  setTimeout(() => el.classList.remove('damage-flash'), 700);
}

// ---- Render ----
function render() {
  const root = document.getElementById('game');
  if (!root) return;
  switch (G.screen) {
    case 'title':    root.innerHTML = renderTitle();    bindTitle();    break;
    case 'nameEntry': root.innerHTML = renderNameEntry(); bindNameEntry(); break;
    case 'worldMap': root.innerHTML = renderWorldMap(); bindWorldMap(); break;
    case 'battle':   root.innerHTML = renderBattle();   bindBattle();   break;
    case 'gameClear': root.innerHTML = renderGameClear(); bindGameClear(); break;
    case 'gameOver':  root.innerHTML = renderGameOver();  bindGameOver();  break;
  }
}

// ---- Title Screen ----
function renderTitle() {
  const bestScore = G.score > 0 ? `BEST SCORE: ${G.score}` : '';
  return `
<div class="game-screen title-screen">
  <div class="title-decoration">🗡️ ⚡ 🗡️</div>
  <div class="title-main">TERRAFORM<br>QUEST</div>
  <div class="title-sub">～テラフォームの伝説～</div>
  <div class="title-version">HashiCorp Certified: Terraform Associate 2026</div>
  <div class="title-press-enter">PRESS ENTER TO START</div>
  ${bestScore ? `<div class="title-score-display">${escapeHtml(bestScore)}</div>` : ''}
</div>`;
}

function bindTitle() {
  // keyboard handled globally
}

// ---- Name Entry Screen ----
function renderNameEntry() {
  return `
<div class="game-screen name-entry-screen">
  <div class="title-decoration">👤</div>
  <div class="name-entry-title">TERRAFORM QUEST</div>
  <div class="name-entry-prompt">勇者の名前を入力せよ</div>
  <div class="name-input-wrapper">
    <input type="text" id="name-input" class="name-input" maxlength="12"
      placeholder="名前を入力..." value="${escapeHtml(G.playerName)}" autocomplete="off" spellcheck="false">
  </div>
  <div class="name-confirm-hint">Enterキーで決定</div>
</div>`;
}

function bindNameEntry() {
  const inp = document.getElementById('name-input');
  if (inp) {
    inp.focus();
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const name = inp.value.trim();
        if (name.length > 0) {
          G.playerName = name;
          G.screen = 'worldMap';
          G.worldMapCursor = 0;
          render();
        }
      }
    });
    inp.addEventListener('input', (e) => {
      G.playerName = e.target.value;
    });
  }
}

// ---- World Map Screen ----
function isDungeonUnlocked(index) {
  if (index === 0) return true;
  return G.clearedDungeons.includes(DUNGEONS[index - 1].id);
}

function renderWorldMap() {
  const cleared = G.clearedDungeons.length;
  const pct = Math.round((cleared / DUNGEONS.length) * 100);

  let dungeonBtns = '';
  DUNGEONS.forEach((d, i) => {
    const unlocked = isDungeonUnlocked(i);
    const isCleared = G.clearedDungeons.includes(d.id);
    const isSel = G.worldMapCursor === i;

    let cls = 'dungeon-btn';
    if (!unlocked) cls += ' locked';
    else if (isCleared) cls += ' cleared';
    if (isSel && unlocked) cls += ' selected';

    const statusText = !unlocked ? '🔒 LOCKED'
      : isCleared ? '✅ CLEARED'
      : '⚔ 挑戦可能';

    dungeonBtns += `
<button class="${cls}" data-index="${i}" ${!unlocked ? 'disabled' : ''}>
  <span class="dungeon-number">DOMAIN ${i + 1}</span>
  <span class="dungeon-btn-name">${escapeHtml(d.name)}</span>
  <span class="dungeon-btn-status">${statusText}</span>
</button>`;
  });

  return `
<div class="game-screen world-map-screen">
  <div class="world-map-header">
    <div class="world-map-title">🗺 WORLD MAP</div>
    <div class="world-map-stats">
      ${escapeHtml(G.playerName)} の冒険<br>
      SCORE: ${G.score}<br>
      HP: ${G.hp}/${G.maxHp}
    </div>
  </div>
  <div class="world-map-subtitle">矢印キーで選択 / Enterで決定</div>
  <div class="dungeon-grid" id="dungeon-grid">
    ${dungeonBtns}
  </div>
  <div class="world-map-progress">
    進捗: ${cleared}/${DUNGEONS.length} ダンジョン攻略済み (${pct}%)
    <div class="progress-bar-outer"><div class="progress-bar-inner" style="width:${pct}%"></div></div>
  </div>
</div>`;
}

function bindWorldMap() {
  document.querySelectorAll('.dungeon-btn[data-index]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.dataset.index, 10);
      if (isDungeonUnlocked(i)) {
        G.worldMapCursor = i;
        startBattle(i);
      }
    });
    btn.addEventListener('mouseenter', () => {
      const i = parseInt(btn.dataset.index, 10);
      if (isDungeonUnlocked(i)) {
        G.worldMapCursor = i;
        renderWorldMapCursor();
      }
    });
  });
}

function renderWorldMapCursor() {
  document.querySelectorAll('.dungeon-btn[data-index]').forEach(btn => {
    const i = parseInt(btn.dataset.index, 10);
    const unlocked = isDungeonUnlocked(i);
    const isCleared = G.clearedDungeons.includes(DUNGEONS[i].id);
    btn.classList.toggle('selected', G.worldMapCursor === i && unlocked);
  });
}

// ---- Start Battle ----
function startBattle(dungeonIndex) {
  soundMenuSelect();
  const dungeon = DUNGEONS[dungeonIndex];
  G.currentDomain = dungeon.id;
  G.currentEnemy = dungeon;

  const pool = window.QUESTIONS[dungeon.id] || [];
  G.battleQuestions = shuffle(pool).slice(0, 5);
  G.currentQIndex = 0;
  G.enemyMaxHp = dungeon.enemyHp;
  G.enemyHp = dungeon.enemyHp;
  G.selectedMenu = 0;
  G.phase = 'menu';
  G.showingHint = false;
  G.wrongCount = 0;
  G.screen = 'battle';
  render();

  setTimeout(() => {
    setMessage(`${dungeon.enemy} ${dungeon.enemyName}が現れた！\n戦いの準備をせよ！`);
  }, 100);
}

// ---- Battle Screen ----
function renderBattle() {
  if (!G.currentEnemy) return '<div>Error</div>';
  const en = G.currentEnemy;
  const q = G.battleQuestions[G.currentQIndex];

  const enemyHpPct = hpBarWidth(G.enemyHp, G.enemyMaxHp);
  const enemyHpClass = hpBarClass(G.enemyHp, G.enemyMaxHp);
  const playerHpPct = hpBarWidth(G.hp, G.maxHp);
  const playerHpClass = hpBarClass(G.hp, G.maxHp);
  const playerMpPct = hpBarWidth(G.mp, G.maxMp);

  // Build content for message/question area and battle menu
  let messageAreaHtml = '';
  let battleMenuHtml = '';

  if (G.phase === 'question' && q) {
    messageAreaHtml = renderQuestionArea(q);
    battleMenuHtml = `<div class="battle-menu-area" id="battle-menu" style="display:none"></div>`;
  } else {
    messageAreaHtml = `
<div class="message-box" id="message-box">
  <div class="message-text" id="msg-text"></div>
</div>`;
    battleMenuHtml = `
<div class="battle-menu-area" id="battle-menu">
  ${BATTLE_MENU.map((label, i) => `
  <button class="btn${G.selectedMenu === i ? ' selected' : ''}" data-menu="${i}">${label}</button>`).join('')}
</div>`;
  }

  return `
<div class="game-screen battle-screen">
  <div class="enemy-area">
    <div class="enemy-name">${escapeHtml(en.enemyName)}</div>
    <div class="enemy-sprite" id="enemy-sprite">${escapeHtml(en.enemy)}</div>
    <div class="enemy-hp-label">HP: ${G.enemyHp} / ${G.enemyMaxHp}</div>
    <div class="hp-bar-outer" style="width:160px">
      <div class="hp-bar-inner ${enemyHpClass}" id="enemy-hp-bar" style="width:${enemyHpPct}"></div>
    </div>
    <div style="font-size:7px;color:#446688;margin-top:6px">問題 ${G.currentQIndex + 1}/5</div>
  </div>

  <div class="player-stats" id="player-stats-panel">
    <div class="player-name-display">👤 ${escapeHtml(G.playerName)}</div>
    <div class="stat-label">HP</div>
    <div class="stat-row">
      <span class="stat-value" style="font-size:7px">${G.hp}/${G.maxHp}</span>
      <div class="hp-bar-outer" style="flex:1">
        <div class="hp-bar-inner ${playerHpClass}" style="width:${playerHpPct}"></div>
      </div>
    </div>
    <div class="stat-label">MP</div>
    <div class="stat-row">
      <span class="stat-value" style="font-size:7px">${G.mp}/${G.maxMp}</span>
      <div class="hp-bar-outer" style="flex:1">
        <div class="mp-bar-inner" style="width:${playerMpPct}"></div>
      </div>
    </div>
    <div class="score-display">SCORE: ${G.score}</div>
    <div class="potions-display">🧪 ポーション: ${G.potions}本</div>
  </div>

  ${messageAreaHtml}
  ${battleMenuHtml}
</div>`;
}

function renderQuestionArea(q) {
  let optionsHtml = q.options.map((opt, i) => `
<button class="option-btn" data-opt="${i}" id="opt-${i}">
  ${i + 1}. ${escapeHtml(opt)}
</button>`).join('');

  return `
<div class="message-box" id="question-area" style="overflow-y:auto; padding:10px 14px;">
  <div class="question-text" id="question-text">${escapeHtml(q.q)}</div>
  <div class="question-options" id="question-options">
    ${optionsHtml}
  </div>
</div>`;
}

function bindBattle() {
  // Battle menu buttons
  document.querySelectorAll('#battle-menu .btn[data-menu]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.dataset.menu, 10);
      G.selectedMenu = i;
      soundMenuSelect();
      handleMenuSelect(i);
    });
  });

  // Option buttons
  document.querySelectorAll('.option-btn[data-opt]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.dataset.opt, 10);
      handleAnswer(i);
    });
  });
}

// ---- Battle Menu Handling ----
function handleMenuSelect(index) {
  switch(index) {
    case 0: doFight();  break;
    case 1: doMagic();  break;
    case 2: doItem();   break;
    case 3: doRun();    break;
  }
}

function doFight() {
  const q = G.battleQuestions[G.currentQIndex];
  if (!q) return;
  G.phase = 'question';
  G.showingHint = false;
  G.wrongCount = 0;
  render();
}

function doMagic() {
  if (G.mp < 10) {
    G.phase = 'menu';
    render();
    setTimeout(() => setMessage('MPが足りない！\n（MAGICには10MP必要）'), 50);
    return;
  }
  G.mp -= 10;
  G.showingHint = true;
  const q = G.battleQuestions[G.currentQIndex];
  G.phase = 'menu';
  render();
  if (q) {
    setTimeout(() => setMessage('✨ ヒント！\n' + q.hint), 50);
  }
}

function doItem() {
  if (G.potions <= 0) {
    G.phase = 'menu';
    render();
    setTimeout(() => setMessage('ポーションがない！\nアイテムがありません。'), 50);
    return;
  }
  G.potions--;
  const heal = 35;
  G.hp = Math.min(G.hp + heal, G.maxHp);
  G.phase = 'menu';
  render();
  setTimeout(() => setMessage(`🧪 ポーションを飲んだ！\nHP +${heal} 回復！`), 50);
}

function doRun() {
  const damage = 10;
  G.hp -= damage;
  flashPlayerStats();
  soundWrong();
  G.phase = 'menu';

  if (G.hp <= 0) {
    G.hp = 0;
    render();
    setTimeout(() => {
      setMessage('逃げようとしたが…\nやられてしまった！');
      setTimeout(() => goGameOver(), 2000);
    }, 50);
    return;
  }

  G.currentQIndex++;
  render();

  if (G.currentQIndex >= G.battleQuestions.length) {
    setTimeout(() => endBattle(), 200);
  } else {
    setTimeout(() => setMessage(`逃げた！\n${damage}ダメージを受けた…\n次の問題へ進む。`), 50);
  }
}

// ---- Answer Handling ----
function handleAnswer(selected) {
  const q = G.battleQuestions[G.currentQIndex];
  if (!q || G.phase !== 'question') return;

  const correct = selected === q.answer;

  // Visual feedback on options
  const optBtns = document.querySelectorAll('.option-btn[data-opt]');
  optBtns.forEach(btn => {
    const i = parseInt(btn.dataset.opt, 10);
    if (i === q.answer) btn.classList.add('correct');
    else if (i === selected && !correct) btn.classList.add('wrong');
    btn.style.pointerEvents = 'none';
  });

  if (correct) {
    const baseDmg = 20 + Math.floor(Math.random() * 6);
    G.enemyHp = Math.max(0, G.enemyHp - baseDmg);
    const scoreGain = Math.max(20, 100 - G.wrongCount * 20);
    G.score += scoreGain;
    soundCorrect();
    shakeEnemy();
    G.phase = 'result';

    // Update HP bar visually
    const bar = document.getElementById('enemy-hp-bar');
    if (bar) {
      bar.style.width = hpBarWidth(G.enemyHp, G.enemyMaxHp);
      bar.className = `hp-bar-inner ${hpBarClass(G.enemyHp, G.enemyMaxHp)}`;
    }

    setTimeout(() => {
      G.currentQIndex++;
      G.phase = 'menu';
      G.wrongCount = 0;

      if (G.enemyHp <= 0) {
        render();
        setTimeout(() => {
          soundVictory();
          setMessage(`✅ 正解！ (+${scoreGain}点)\n${G.currentEnemy.enemyName}を倒した！\n勝利！！`);
          setTimeout(() => endBattle(), 2500);
        }, 50);
      } else if (G.currentQIndex >= G.battleQuestions.length) {
        render();
        setTimeout(() => endBattle(), 300);
      } else {
        render();
        setTimeout(() => setMessage(`✅ 正解！ (+${scoreGain}点)\n${baseDmg}ダメージ！`), 50);
      }
    }, 1500);

  } else {
    // Wrong answer
    G.wrongCount++;
    const dmg = 15 + Math.floor(Math.random() * 6);
    G.hp -= dmg;
    soundWrong();
    flashPlayerStats();
    G.phase = 'result';

    // Update player HP bar
    const bar = document.querySelector('#player-stats-panel .hp-bar-inner');
    if (bar) {
      bar.style.width = hpBarWidth(G.hp, G.maxHp);
      bar.className = `hp-bar-inner ${hpBarClass(G.hp, G.maxHp)}`;
    }

    if (G.hp <= 0) {
      G.hp = 0;
      setTimeout(() => {
        G.phase = 'menu';
        render();
        setTimeout(() => {
          setMessage(`❌ 不正解...\n${dmg}ダメージ！\n力尽きてしまった…`);
          setTimeout(() => goGameOver(), 2500);
        }, 50);
      }, 1500);
    } else {
      setTimeout(() => {
        G.currentQIndex++;
        G.phase = 'menu';
        render();

        if (G.currentQIndex >= G.battleQuestions.length) {
          setTimeout(() => endBattle(), 300);
        } else {
          setTimeout(() => setMessage(`❌ 不正解...\n${dmg}ダメージ！\n次の問題へ進む。`), 50);
        }
      }, 1500);
    }
  }
}

// ---- End Battle ----
function endBattle() {
  const healAmt = 20;
  G.hp = Math.min(G.hp + healAmt, G.maxHp);

  if (G.enemyHp <= 0) {
    // Victory
    if (!G.clearedDungeons.includes(G.currentDomain)) {
      G.clearedDungeons.push(G.currentDomain);
    }
    saveProgress();
    soundVictory();

    if (G.clearedDungeons.length >= DUNGEONS.length) {
      setTimeout(() => {
        G.screen = 'gameClear';
        render();
      }, 1000);
    } else {
      G.screen = 'battle';
      render();
      setTimeout(() => {
        setMessage(`✨ ダンジョン攻略！\nHP +${healAmt} 回復。\nワールドマップに戻る…`);
        setTimeout(() => {
          G.screen = 'worldMap';
          G.phase = 'menu';
          render();
        }, 2500);
      }, 100);
    }
  } else {
    // Questions exhausted, enemy survived
    G.screen = 'battle';
    render();
    setTimeout(() => {
      setMessage(`戦闘終了！\nHP +${healAmt} 回復。\nワールドマップに戻る…`);
      setTimeout(() => {
        G.screen = 'worldMap';
        G.phase = 'menu';
        render();
      }, 2500);
    }, 100);
  }
}

// ---- Game Over ----
function goGameOver() {
  G.screen = 'gameOver';
  render();
}

function renderGameOver() {
  return `
<div class="game-screen game-over-screen">
  <div class="game-over-emoji">💀</div>
  <div class="game-over-title">GAME OVER</div>
  <div class="game-over-sub">勇者は倒れた…</div>
  <div class="game-over-score">SCORE: ${G.score}</div>
  <div style="font-size:8px;color:#886666;margin-top:8px">
    攻略ダンジョン: ${G.clearedDungeons.length}/${DUNGEONS.length}
  </div>
  <button class="btn" id="retry-btn" style="margin-top:24px;font-size:9px">
    🔄 もう一度挑戦
  </button>
  <div style="font-size:7px;color:#664444;margin-top:8px">Enterキーでリトライ</div>
</div>`;
}

function bindGameOver() {
  const btn = document.getElementById('retry-btn');
  if (btn) {
    btn.addEventListener('click', () => restartGame());
  }
}

function restartGame() {
  G.hp = G.maxHp;
  G.mp = G.maxMp;
  G.potions = 3;
  G.screen = 'worldMap';
  G.phase = 'menu';
  G.worldMapCursor = 0;
  render();
}

// ---- Game Clear ----
function renderGameClear() {
  return `
<div class="game-screen game-clear-screen">
  <div class="game-clear-emoji">🏆</div>
  <div class="game-clear-title">GAME CLEAR!</div>
  <div class="game-clear-sub">テラフォームの伝説が完結した！</div>
  <div style="font-size:9px;color:#88ffaa;margin-top:8px">
    全8ダンジョンを攻略！
  </div>
  <div class="game-clear-score">FINAL SCORE: ${G.score}</div>
  <div style="font-size:8px;color:#998833;margin-top:8px">
    HashiCorp Certified: Terraform Associate<br>
    合格への準備が整った！
  </div>
  <button class="btn" id="clear-btn" style="margin-top:20px;font-size:9px;border-color:#ffff00;color:#ffff00">
    🔄 もう一度プレイ
  </button>
  <div style="font-size:7px;color:#664400;margin-top:8px">Enterキーでタイトルへ</div>
</div>`;
}

function bindGameClear() {
  const btn = document.getElementById('clear-btn');
  if (btn) {
    btn.addEventListener('click', () => goTitle());
  }
}

function goTitle() {
  G.screen = 'title';
  G.hp = G.maxHp;
  G.mp = G.maxMp;
  G.potions = 3;
  G.phase = 'menu';
  render();
}

// ---- Global Keyboard Handler ----
document.addEventListener('keydown', handleKey);

function handleKey(e) {
  // Prevent default for arrow keys to stop page scroll
  if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) {
    e.preventDefault();
  }

  switch(G.screen) {
    case 'title':
      if (e.key === 'Enter') {
        soundMenuSelect();
        G.screen = 'nameEntry';
        render();
      }
      break;

    case 'nameEntry':
      // Handled by input element
      break;

    case 'worldMap':
      handleWorldMapKey(e);
      break;

    case 'battle':
      handleBattleKey(e);
      break;

    case 'gameOver':
      if (e.key === 'Enter') restartGame();
      break;

    case 'gameClear':
      if (e.key === 'Enter') goTitle();
      break;
  }
}

function handleWorldMapKey(e) {
  const cols = 2;
  const rows = 4;
  let cur = G.worldMapCursor;

  switch(e.key) {
    case 'ArrowRight':
      if (cur % cols < cols - 1) cur++;
      break;
    case 'ArrowLeft':
      if (cur % cols > 0) cur--;
      break;
    case 'ArrowDown':
      if (cur + cols < DUNGEONS.length) cur += cols;
      break;
    case 'ArrowUp':
      if (cur - cols >= 0) cur -= cols;
      break;
    case 'Enter':
      if (isDungeonUnlocked(G.worldMapCursor)) {
        startBattle(G.worldMapCursor);
      }
      return;
    default:
      return;
  }

  soundMenuSelect();
  G.worldMapCursor = cur;
  renderWorldMapCursor();
}

function handleBattleKey(e) {
  if (G.phase === 'question') {
    // 1-4 keys for options
    const numKey = parseInt(e.key, 10);
    if (numKey >= 1 && numKey <= 4) {
      handleAnswer(numKey - 1);
    }
    return;
  }

  if (G.phase === 'result') return; // waiting for animation

  if (G.phase === 'menu') {
    // Navigate 2x2 battle menu
    let sel = G.selectedMenu;
    switch(e.key) {
      case 'ArrowLeft':
        if (sel % 2 === 1) sel--;
        break;
      case 'ArrowRight':
        if (sel % 2 === 0) sel++;
        break;
      case 'ArrowUp':
        if (sel >= 2) sel -= 2;
        break;
      case 'ArrowDown':
        if (sel < 2) sel += 2;
        break;
      case 'Enter':
        soundMenuSelect();
        handleMenuSelect(G.selectedMenu);
        return;
      default:
        return;
    }
    soundMenuSelect();
    G.selectedMenu = sel;
    // Re-render just the battle menu highlight
    document.querySelectorAll('#battle-menu .btn[data-menu]').forEach(btn => {
      const i = parseInt(btn.dataset.menu, 10);
      btn.classList.toggle('selected', i === G.selectedMenu);
    });
  }
}

// ---- Initialize ----
(function init() {
  loadProgress();
  render();
})();
