/* ============================================================
   texthurt.js — TEXT HURT Multiplayer Game
   Firebase Firestore real-time | CSM 2K23-27
   ============================================================ */

import { initializeApp, getApps } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  getFirestore, doc, collection,
  setDoc, getDoc, updateDoc, addDoc,
  onSnapshot, serverTimestamp, query, orderBy, where
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

/* ── FIREBASE ─────────────────────────────────────────── */
const FB = {
  apiKey: "AIzaSyB0Gd1MCcDmvAlgAqmXn9JXeHOyK4wm96E",
  authDomain: "class2327.firebaseapp.com",
  projectId: "class2327",
  storageBucket: "class2327.firebasestorage.app",
  messagingSenderId: "720683957716",
  appId: "1:720683957716:web:dfe57e2b8865a0f0e9ea41"
};
const app = getApps().length ? getApps()[0] : initializeApp(FB);
const db  = getFirestore(app);

/* ── SESSION USER ─────────────────────────────────────── */
function getMe() {
  try {
    const r = localStorage.getItem('csm_batch_session_user') || sessionStorage.getItem('csm_batch_session_user');
    return r ? JSON.parse(r) : null;
  } catch(e) { return null; }
}

function getAvatarSrc(regd) {
  if (!regd) return '';
  const pngList = ['23331A4208','23331A4209','23331A4224','23331A4228','23331A4245','23331A4246','23331A4258','24335A4205'];
  const ext = pngList.includes(regd) ? 'png' : (regd === '23331A4249' ? 'jpg' : 'jpeg');
  return `assets/data/${regd}.${ext}`;
}

function avatarHTML(regd, name, size = 26) {
  const src = getAvatarSrc(regd);
  const letter = (name || regd || '?')[0].toUpperCase();
  return `
    <div class="th-chat-mini-avatar" style="width:${size}px;height:${size}px;">
      <img src="${src}" alt="${letter}" onerror="this.style.display='none';this.parentNode.textContent='${letter}'"/>
    </div>`;
}

/* ── STATE ────────────────────────────────────────────── */
let me = null;
let gameId = null;
let gameState = null;      // live Firestore game doc
let unsubGame = null;
let unsubChat = null;
let isHost = false;
let secretWordLocked = false;

/* ── HELPERS ──────────────────────────────────────────── */
function el(id) { return document.getElementById(id); }

function showScreen(name) {
  ['home','lobby','game','end'].forEach(s => {
    const sc = el(`screen-${s}`);
    if (sc) sc.classList.toggle('hidden', s !== name);
  });
}

function makeRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function ts() {
  const d = new Date();
  return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

function esc(s) {
  const d = document.createElement('div');
  d.textContent = s || '';
  return d.innerHTML;
}

/* ── FIRESTORE PATHS ──────────────────────────────────── */
function gameRef(gid)       { return doc(db, 'texthurt_games', gid || gameId); }
function chatCol(gid)       { return collection(db, 'texthurt_games', gid || gameId, 'chat'); }

/* ════════════════════════════════════════════════════════
   INIT
════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  me = getMe();
  if (!me) { window.location.replace('login.html'); return; }

  el('home-player-name').textContent = me.name || me.regd || 'Player';

  el('btn-create-room').onclick = createRoom;
  el('btn-join-room').onclick   = () => joinRoom(el('join-room-code').value.trim().toUpperCase());
  el('join-room-code').onkeydown = e => { if (e.key === 'Enter') el('btn-join-room').click(); };

  el('btn-copy-code').onclick   = copyCode;
  el('btn-invite-player').onclick = invitePlayer;
  el('btn-leave-lobby').onclick = leaveLobby;
  el('btn-start-game').onclick  = startGame;

  el('btn-set-secret').onclick  = lockSecret;
  el('secret-word-input').onkeydown = e => { if (e.key === 'Enter') lockSecret(); };

  el('btn-send-chat').onclick   = sendChat;
  el('game-chat-input').onkeydown = e => { if (e.key === 'Enter') sendChat(); };

  el('btn-end-game-host').onclick = endGame;
  el('btn-play-again').onclick = () => { showScreen('home'); };

  listenForInvites();
});

function listenForInvites() {
  const wrap = el('home-invites-wrap');
  if (!wrap || !me?.regd) return;

  try {
    const q = query(
      collection(db, 'texthurt_games'),
      where('invitedRegds', 'array-contains', me.regd)
    );
    onSnapshot(q, snap => {
      const activeInvites = [];
      snap.forEach(d => {
        const data = d.data();
        if (data.status === 'lobby') activeInvites.push(data);
      });

      if (activeInvites.length === 0) {
        wrap.style.display = 'none';
        wrap.innerHTML = '';
        return;
      }

      wrap.style.display = 'flex';
      wrap.innerHTML = activeInvites.map(g => {
        const host = g.players?.find(p => p.regd === g.hostRegd);
        const hostName = host?.name || g.hostRegd || 'A classmate';
        return `
          <div class="th-invite-card">
            <div class="th-invite-info">
              <div class="th-invite-title">🎮 Game Invite!</div>
              <div class="th-invite-sub"><strong>${esc(hostName)}</strong> invited you to Room <strong>${esc(g.code)}</strong></div>
            </div>
            <button type="button" class="th-btn-secondary" data-join-code="${esc(g.code)}">Join →</button>
          </div>`;
      }).join('');

      wrap.querySelectorAll('[data-join-code]').forEach(btn => {
        btn.onclick = () => joinRoom(btn.dataset.joinCode);
      });
    });
  } catch (e) {}
}

/* ════════════════════════════════════════════════════════
   CREATE ROOM
════════════════════════════════════════════════════════ */
async function createRoom() {
  const code = makeRoomCode();
  gameId = code;
  isHost = true;

  const playerEntry = {
    regd: me.regd,
    name: me.name || me.regd,
    score: 0,
    joinedAt: Date.now()
  };

  await setDoc(gameRef(code), {
    code,
    hostRegd: me.regd,
    status: 'lobby',
    players: [playerEntry],
    invited: [],
    invitedRegds: [],
    currentRound: 0,
    currentHintGiverIndex: 0,
    secretWord: '',
    secretSet: false,
    roundWinner: null,
    createdAt: serverTimestamp()
  });

  enterLobby(code);
}

/* ════════════════════════════════════════════════════════
   JOIN ROOM
════════════════════════════════════════════════════════ */
async function joinRoom(code) {
  if (!code || code.length < 4) { alert('Enter a valid room code!'); return; }

  const snap = await getDoc(gameRef(code));
  if (!snap.exists()) { alert('Room not found! Check the code.'); return; }

  const data = snap.data();
  if (data.status !== 'lobby') { alert('This game has already started!'); return; }
  if (data.players.length >= 8) { alert('Room is full (max 8 players)!'); return; }

  // Check already in
  const already = data.players.find(p => p.regd === me.regd);
  if (!already) {
    const updatedPlayers = [...data.players, {
      regd: me.regd,
      name: me.name || me.regd,
      score: 0,
      joinedAt: Date.now()
    }];
    const updatedInvited = (data.invited || []).filter(p => p.regd !== me.regd);
    const updatedInvitedRegds = (data.invitedRegds || []).filter(r => r !== me.regd);
    await updateDoc(gameRef(code), {
      players: updatedPlayers,
      invited: updatedInvited,
      invitedRegds: updatedInvitedRegds
    });
  }

  gameId = code;
  isHost = (data.hostRegd === me.regd);
  enterLobby(code);
}

/* ════════════════════════════════════════════════════════
   ENTER LOBBY
════════════════════════════════════════════════════════ */
function enterLobby(code) {
  el('lobby-room-code').textContent = code;
  showScreen('lobby');

  if (unsubGame) unsubGame();
  unsubGame = onSnapshot(gameRef(code), snap => {
    if (!snap.exists()) return;
    gameState = snap.data();

    const players = gameState.players || [];
    const invited = gameState.invited || [];
    renderLobbyPlayers(players, invited);
    el('lobby-player-count').textContent = players.length;

    // Host controls
    const isNowHost = (gameState.hostRegd === me.regd);
    const hasPending = invited.length > 0;
    el('lobby-host-controls').style.display = isNowHost ? 'block' : 'none';
    el('lobby-guest-msg').style.display     = isNowHost ? 'none'  : 'block';
    el('btn-start-game').disabled = (players.length < 2) || hasPending;

    const noteEl = el('lobby-start-note');
    if (noteEl) {
      if (hasPending) {
        const names = invited.map(p => p.name).join(', ');
        noteEl.textContent = `⏳ Waiting for ${names} to join before starting…`;
        noteEl.style.color = '#FCD34D';
      } else if (players.length < 2) {
        noteEl.textContent = 'Need at least 2 players to start';
        noteEl.style.color = '';
      } else {
        noteEl.textContent = '✅ All players ready! Click Start Game.';
        noteEl.style.color = '#86EFAC';
      }
    }

    // If host started game → go to game screen
    if (gameState.status === 'playing') {
      startGameScreen(gameState);
    }
    if (gameState.status === 'ended') {
      showEndScreen(gameState);
    }
  });
}

function renderLobbyPlayers(players, invited = []) {
  const grid = el('lobby-players-grid');
  if (!grid) return;
  const isNowHost = (gameState?.hostRegd === me.regd);

  const joinedHtml = players.map(p => {
    const isH = (p.regd === gameState?.hostRegd);
    const avatarSrc = getAvatarSrc(p.regd);
    const letter = (p.name || p.regd || '?')[0].toUpperCase();
    return `
      <div class="th-player-chip ${isH ? 'host-chip' : ''}">
        <div class="th-chip-avatar">
          <img src="${avatarSrc}" alt="${letter}" onerror="this.style.display='none';this.parentNode.textContent='${letter}'"/>
        </div>
        <span>${esc(p.name)}</span>
        ${isH ? '<span style="font-size:0.65rem;color:#F59E0B;">👑</span>' : ''}
      </div>`;
  }).join('');

  const pendingHtml = invited.map(p => {
    const avatarSrc = getAvatarSrc(p.regd);
    const letter = (p.name || p.regd || '?')[0].toUpperCase();
    return `
      <div class="th-player-chip pending-chip">
        <div class="th-chip-avatar">
          <img src="${avatarSrc}" alt="${letter}" onerror="this.style.display='none';this.parentNode.textContent='${letter}'"/>
        </div>
        <span>${esc(p.name)}</span>
        <span class="th-pending-badge">⏳ Waiting</span>
        ${isNowHost ? `<button type="button" class="th-cancel-invite" data-cancel-regd="${esc(p.regd)}" title="Cancel invite">✕</button>` : ''}
      </div>`;
  }).join('');

  grid.innerHTML = joinedHtml + pendingHtml;

  grid.querySelectorAll('[data-cancel-regd]').forEach(btn => {
    btn.onclick = () => cancelInvite(btn.dataset.cancelRegd);
  });
}

async function cancelInvite(regd) {
  const snap = await getDoc(gameRef());
  if (!snap.exists()) return;
  const data = snap.data();
  await updateDoc(gameRef(), {
    invited: (data.invited || []).filter(p => p.regd !== regd),
    invitedRegds: (data.invitedRegds || []).filter(r => r !== regd)
  });
}

function copyCode() {
  const code = el('lobby-room-code').textContent;
  navigator.clipboard.writeText(code).then(() => {
    el('btn-copy-code').textContent = '✅ Copied!';
    setTimeout(() => { el('btn-copy-code').textContent = '📋 Copy'; }, 2000);
  });
}

/* ════════════════════════════════════════════════════════
   INVITE PLAYER
════════════════════════════════════════════════════════ */
async function invitePlayer() {
  const regd = el('invite-regd-input').value.trim().toUpperCase();
  if (!regd) { el('invite-status').textContent = 'Enter a registration number.'; return; }
  if (regd === me.regd) { el('invite-status').textContent = "That's your own reg number!"; return; }

  const snap = await getDoc(gameRef());
  if (!snap.exists()) return;
  const data = snap.data();

  if ((data.players || []).find(p => p.regd === regd)) {
    el('invite-status').textContent = '✅ Player already joined the room!';
    return;
  }
  if ((data.invited || []).find(p => p.regd === regd)) {
    el('invite-status').textContent = '⏳ Already invited — waiting for them to join.';
    return;
  }
  if ((data.players.length + (data.invited || []).length) >= 8) {
    el('invite-status').textContent = '❌ Room is full (max 8).';
    return;
  }

  // Try to look up name from CSM accounts
  let playerName = regd;
  try {
    const accs = window.CSM_AUTH?.BATCH_ACCOUNTS || [];
    const found = accs.find(a => a.regd === regd);
    if (found) playerName = found.name || regd;
  } catch(e) {}

  const updatedInvited = [...(data.invited || []), {
    regd,
    name: playerName,
    invitedAt: Date.now()
  }];
  const updatedInvitedRegds = [...(data.invitedRegds || []), regd];

  await updateDoc(gameRef(), {
    invited: updatedInvited,
    invitedRegds: updatedInvitedRegds
  });
  el('invite-regd-input').value = '';
  el('invite-status').textContent = `📨 Invited ${playerName}! Waiting for them to join…`;
  setTimeout(() => { el('invite-status').textContent = ''; }, 4000);
}

/* ════════════════════════════════════════════════════════
   LEAVE LOBBY
════════════════════════════════════════════════════════ */
async function leaveLobby() {
  if (unsubGame) { unsubGame(); unsubGame = null; }
  if (gameId) {
    try {
      const snap = await getDoc(gameRef());
      if (snap.exists()) {
        const data = snap.data();
        const updated = data.players.filter(p => p.regd !== me.regd);
        if (updated.length === 0 || data.hostRegd === me.regd) {
          // If host leaves or no one left, delete game
          await updateDoc(gameRef(), { status: 'ended' });
        } else {
          await updateDoc(gameRef(), { players: updated });
        }
      }
    } catch(e) {}
  }
  gameId = null;
  showScreen('home');
}

/* ════════════════════════════════════════════════════════
   START GAME (host only)
════════════════════════════════════════════════════════ */
async function startGame() {
  const snap = await getDoc(gameRef());
  if (!snap.exists()) return;
  const data = snap.data();
  if (data.players.length < 2) { alert('Need at least 2 players!'); return; }
  if (data.invited && data.invited.length > 0) {
    alert('Waiting for invited player(s) to join before starting!');
    return;
  }

  await updateDoc(gameRef(), {
    status: 'playing',
    currentRound: 1,
    currentHintGiverIndex: 0,
    secretWord: '',
    secretSet: false,
    roundWinner: null
  });

  // Add system message
  await addDoc(chatCol(), {
    type: 'system',
    text: `🎮 Game started! ${data.players[0].name} is the first hint giver.`,
    createdAt: serverTimestamp(),
    createdAtMs: Date.now()
  });
}

/* ════════════════════════════════════════════════════════
   GAME SCREEN
════════════════════════════════════════════════════════ */
function startGameScreen(state) {
  showScreen('game');
  el('game-room-code-mini').textContent = gameId;
  el('btn-end-game-host').style.display = (state.hostRegd === me.regd) ? 'block' : 'none';

  if (unsubGame) unsubGame();
  unsubGame = onSnapshot(gameRef(), snap => {
    if (!snap.exists()) return;
    gameState = snap.data();
    if (gameState.status === 'ended') { showEndScreen(gameState); return; }
    renderGameState(gameState);
  });

  // Subscribe chat
  if (unsubChat) unsubChat();
  const q = query(chatCol(), orderBy('createdAtMs', 'asc'));
  unsubChat = onSnapshot(q, snap => {
    renderChat(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  });
}

function renderGameState(state) {
  const players = state.players || [];
  const giverIdx = state.currentHintGiverIndex || 0;
  const hintGiver = players[giverIdx % players.length];
  const amIGiver = hintGiver?.regd === me.regd;

  // Round info
  el('game-round-num').textContent = state.currentRound || 1;
  el('game-hintgiver-name').textContent = hintGiver?.name || '—';

  // Role banners
  el('role-banner-hintgiver').style.display = amIGiver ? 'flex' : 'none';
  el('role-banner-guesser').style.display   = amIGiver ? 'none'  : 'flex';

  // Secret word panel
  if (amIGiver) {
    if (!state.secretSet) {
      el('secret-word-wrap').style.display   = 'block';
      el('secret-locked-banner').style.display = 'none';
      secretWordLocked = false;
    } else {
      el('secret-word-wrap').style.display   = 'none';
      el('secret-locked-banner').style.display = 'flex';
      el('locked-word-display').textContent  = state.secretWord || '';
      secretWordLocked = true;
    }
  } else {
    el('secret-word-wrap').style.display   = 'none';
    el('secret-locked-banner').style.display = 'none';
  }

  // Chat placeholder
  const inp = el('game-chat-input');
  if (amIGiver) {
    inp.placeholder = state.secretSet
      ? '💬 Give a hint (don\'t say the word!)…'
      : '⏳ Lock in your secret word first…';
  } else {
    inp.placeholder = '🔍 Type your guess here…';
  }

  // Round winner flash
  const wFlash = el('round-winner-flash');
  if (state.roundWinner) {
    const winner = players.find(p => p.regd === state.roundWinner);
    wFlash.style.display = 'block';
    wFlash.textContent = winner
      ? `🎉 ${winner.name} guessed it right! +1 point`
      : '🎉 Correct guess!';
  } else {
    wFlash.style.display = 'none';
  }

  // Scoreboard
  renderScoreboard(players, hintGiver?.regd);
}

function renderScoreboard(players, hintGiverRegd) {
  const sorted = [...players].sort((a, b) => (b.score || 0) - (a.score || 0));
  const list = el('game-score-list');
  if (!list) return;
  list.innerHTML = sorted.map((p, i) => {
    const avatarSrc = getAvatarSrc(p.regd);
    const letter = (p.name || '?')[0].toUpperCase();
    const isActive = (p.regd === hintGiverRegd);
    return `
      <div class="th-score-item ${isActive ? 'active-turn' : ''}">
        <div class="th-score-avatar">
          <img src="${avatarSrc}" alt="${letter}" onerror="this.style.display='none';this.parentNode.textContent='${letter}'"/>
        </div>
        <span class="th-score-name" title="${esc(p.name)}">${esc(p.name)}</span>
        <span class="th-score-pts">${p.score || 0}</span>
        ${i === 0 ? '<span class="th-score-crown">👑</span>' : ''}
      </div>`;
  }).join('');
}

/* ════════════════════════════════════════════════════════
   LOCK SECRET WORD
════════════════════════════════════════════════════════ */
async function lockSecret() {
  const word = el('secret-word-input').value.trim();
  if (!word) { el('secret-status').textContent = 'Enter a word or phrase first!'; return; }

  el('btn-set-secret').disabled = true;
  el('secret-status').textContent = 'Locking in…';

  await updateDoc(gameRef(), {
    secretWord: word,
    secretSet: true,
    roundWinner: null
  });

  await addDoc(chatCol(), {
    type: 'system',
    text: `🔒 Secret word locked! Start guessing…`,
    createdAt: serverTimestamp(),
    createdAtMs: Date.now()
  });

  el('secret-word-input').value = '';
  el('btn-set-secret').disabled = false;
  el('secret-status').textContent = '';
}

/* ════════════════════════════════════════════════════════
   SEND CHAT / GUESS
════════════════════════════════════════════════════════ */
async function sendChat() {
  const inp = el('game-chat-input');
  const text = (inp.value || '').trim();
  if (!text || !gameState) return;

  inp.value = '';

  const players = gameState.players || [];
  const giverIdx = gameState.currentHintGiverIndex || 0;
  const hintGiver = players[giverIdx % players.length];
  const amIGiver = (hintGiver?.regd === me.regd);

  // Check correct guess
  let isCorrect = false;
  if (!amIGiver && gameState.secretSet && gameState.secretWord && !gameState.roundWinner) {
    const guess = text.toLowerCase().trim();
    const secret = (gameState.secretWord || '').toLowerCase().trim();
    if (guess === secret || secret.includes(guess) || guess.includes(secret)) {
      isCorrect = true;
    }
  }

  // Add chat message
  await addDoc(chatCol(), {
    type: isCorrect ? 'correct' : (amIGiver ? 'hint' : 'guess'),
    senderRegd: me.regd,
    senderName: me.name || me.regd,
    text,
    isCorrect,
    createdAt: serverTimestamp(),
    createdAtMs: Date.now()
  });

  if (isCorrect) {
    // Award point
    const updated = players.map(p =>
      p.regd === me.regd ? { ...p, score: (p.score || 0) + 1 } : p
    );

    await updateDoc(gameRef(), {
      roundWinner: me.regd,
      players: updated
    });

    // Add system message then advance round after 3s
    await addDoc(chatCol(), {
      type: 'system',
      text: `✅ ${me.name} guessed "${gameState.secretWord}" correctly! 🎉 +1 point`,
      createdAt: serverTimestamp(),
      createdAtMs: Date.now() + 1
    });

    // Advance round after 3s
    setTimeout(() => advanceRound(), 3000);
  }
}

/* ════════════════════════════════════════════════════════
   ADVANCE ROUND
════════════════════════════════════════════════════════ */
async function advanceRound() {
  const snap = await getDoc(gameRef());
  if (!snap.exists()) return;
  const data = snap.data();
  if (data.status !== 'playing' || !data.roundWinner) return;

  // Only proceed if still the same round winner (avoid double-advance)
  const nextIdx = ((data.currentHintGiverIndex || 0) + 1) % (data.players.length || 1);
  const nextGiver = data.players[nextIdx];
  const nextRound = (data.currentRound || 1) + 1;

  await updateDoc(gameRef(), {
    currentRound: nextRound,
    currentHintGiverIndex: nextIdx,
    secretWord: '',
    secretSet: false,
    roundWinner: null
  });

  await addDoc(chatCol(), {
    type: 'system',
    text: `🔄 Round ${nextRound} — ${nextGiver?.name || 'Next player'} is now the hint giver!`,
    createdAt: serverTimestamp(),
    createdAtMs: Date.now()
  });
}

/* ════════════════════════════════════════════════════════
   RENDER CHAT
════════════════════════════════════════════════════════ */
function renderChat(msgs) {
  const stream = el('game-chat-stream');
  if (!stream) return;

  stream.innerHTML = msgs.map(m => {
    if (m.type === 'system') {
      return `<div class="th-chat-system">${esc(m.text)}</div>`;
    }

    const isMe = (m.senderRegd === me.regd);
    const dir = isMe ? 'outgoing' : 'incoming';
    const correctClass = m.isCorrect ? 'correct-guess' : '';
    const avatarSrc = getAvatarSrc(m.senderRegd);
    const letter = (m.senderName || '?')[0].toUpperCase();
    const timeStr = m.createdAtMs
      ? new Date(m.createdAtMs).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
      : '';

    const avatarDiv = `
      <div class="th-chat-mini-avatar">
        <img src="${avatarSrc}" alt="${letter}" onerror="this.style.display='none';this.parentNode.textContent='${letter}'"/>
      </div>`;

    const typeLabel = m.type === 'hint' ? '💡 Hint' : (m.isCorrect ? '✅ CORRECT!' : '');

    return `
      <div class="th-chat-msg ${dir} ${correctClass}">
        ${!isMe ? avatarDiv : ''}
        <div class="th-chat-bubble-wrap">
          ${!isMe ? `<div class="th-chat-sender">${esc(m.senderName)} ${typeLabel ? `<span style="color:#FCD34D;font-size:0.65rem;">${typeLabel}</span>` : ''}</div>` : ''}
          <div class="th-chat-bubble">${esc(m.text)}</div>
          <div class="th-chat-time">${timeStr}</div>
        </div>
        ${isMe ? avatarDiv : ''}
      </div>`;
  }).join('');

  stream.scrollTop = stream.scrollHeight;
}

/* ════════════════════════════════════════════════════════
   END GAME
════════════════════════════════════════════════════════ */
async function endGame() {
  if (!confirm('End the game and show final scores?')) return;
  await updateDoc(gameRef(), { status: 'ended' });
  await addDoc(chatCol(), {
    type: 'system',
    text: '🏁 Game ended by the host! Check the final scores.',
    createdAt: serverTimestamp(),
    createdAtMs: Date.now()
  });
}

/* ════════════════════════════════════════════════════════
   END SCREEN
════════════════════════════════════════════════════════ */
function showEndScreen(state) {
  if (unsubGame) { unsubGame(); unsubGame = null; }
  if (unsubChat) { unsubChat(); unsubChat = null; }

  const players = [...(state.players || [])].sort((a, b) => (b.score || 0) - (a.score || 0));
  const rankEmoji = ['🥇','🥈','🥉'];

  el('final-scores-list').innerHTML = players.map((p, i) => `
    <div class="th-final-row ${i === 0 ? 'rank-1' : ''}">
      <span class="th-final-rank">${rankEmoji[i] || `#${i+1}`}</span>
      <span class="th-final-name">${esc(p.name)}</span>
      <span class="th-final-pts">${p.score || 0} pts</span>
    </div>`).join('');

  showScreen('end');
}
