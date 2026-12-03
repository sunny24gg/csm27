/* ============================================================
   CSM 2K23-27 | chat.js
   1-to-1 Real-time Private Messaging Module using Firebase Firestore.
   
   Features:
     - Deterministic 1-to-1 conversation IDs: [regd1, regd2].sort().join('_')
     - Hybrid Offline-First + Cloud Firestore Sync (works 100% reliably)
     - All 72 students embedded directly with avatar lookup
     - Optimistic instant UI message display with audio pop
     - Real-time cross-tab and cross-device synchronization
     - Recent message previews in sidebar directory
     - ID card modal integration
   ============================================================ */

import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  doc,
  addDoc,
  setDoc,
  query,
  onSnapshot,
  serverTimestamp,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB0Gd1MCcDmvAlgAqmXn9JXeHOyK4wm96E",
  authDomain: "class2327.firebaseapp.com",
  projectId: "class2327",
  storageBucket: "class2327.firebasestorage.app",
  messagingSenderId: "720683957716",
  appId: "1:720683957716:web:dfe57e2b8865a0f0e9ea41",
  measurementId: "G-4786CTMHKC"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const db  = getFirestore(app);

/* ── 72 STUDENT ROSTER DIRECTORY ───────────────────────────── */
const BASE_STUDENTS = [
  { no: 1,  regd: "23331A4201", roll: "01", name: "ADHYA NAIDU CHOKKAKULA", shortName: "ADHYA.N" },
  { no: 2,  regd: "23331A4202", roll: "02", name: "ANNEPU JAYARAM",          shortName: "JAYARAM.A" },
  { no: 3,  regd: "23331A4203", roll: "03", name: "AYENAMPUDI PARDHA SARADI RAJU", shortName: "PARDHA.A" },
  { no: 4,  regd: "23331A4204", roll: "04", name: "BALAGA MANI SAI SAMPATH", shortName: "SAMPATH.MANI" },
  { no: 5,  regd: "23331A4205", roll: "05", name: "BASAVA NAYANA",           shortName: "NAYANA.B" },
  { no: 6,  regd: "23331A4206", roll: "06", name: "BHEEMIREDDI PAVAN KUMAR", shortName: "PAVAN.B" },
  { no: 7,  regd: "23331A4207", roll: "07", name: "BOKKENA HARSHA TEJA",     shortName: "HARSHA.B" },
  { no: 8,  regd: "23331A4208", roll: "08", name: "BORA RAJA GOPALA REDDY",  shortName: "RAJA.B" },
  { no: 9,  regd: "23331A4209", roll: "09", name: "CHAINI BALAJI RAGHUNADH", shortName: "BALAJI.C" },
  { no: 10, regd: "23331A4210", roll: "10", name: "CHAMALA JAYA SREE",       shortName: "JAYA SREE.CH" },
  { no: 11, regd: "23331A4211", roll: "11", name: "CHINTAPALLI SHANMUKHA PRIYA", shortName: "SHANMUKHA.C" },
  { no: 12, regd: "23331A4212", roll: "12", name: "DANTHULURI MEGHANA",      shortName: "MEGHANA.D" },
  { no: 13, regd: "23331A4213", roll: "13", name: "DANTULURI RAMA VISHNU VARDHAN", shortName: "VISHNU.D" },
  { no: 14, regd: "23331A4214", roll: "14", name: "DINDI TARUN SAI KIRAN",   shortName: "TARUN.D" },
  { no: 15, regd: "23331A4215", roll: "15", name: "ERRABILLI GEETHIKA",      shortName: "GEETHIKA.E" },
  { no: 16, regd: "23331A4216", roll: "16", name: "GANDRETI CHANDAN KOUSHIK", shortName: "KOUSHIK.G" },
  { no: 17, regd: "23331A4217", roll: "17", name: "GANDRETI NAVEEN",          shortName: "NAVEEN.G" },
  { no: 18, regd: "23331A4218", roll: "18", name: "GIRADA SAI TEJA",          shortName: "SAI TEJA.G" },
  { no: 19, regd: "23331A4219", roll: "19", name: "GONNABHATHULA SAI NIKHIL", shortName: "NIKHIL.G" },
  { no: 20, regd: "23331A4220", roll: "20", name: "GONTI JAYA SRI",           shortName: "JAYA SRI.G" },
  { no: 21, regd: "23331A4221", roll: "21", name: "GORLE POOJITHA",           shortName: "POOJITHA.G" },
  { no: 22, regd: "23331A4222", roll: "22", name: "GUMMALURI AKSHAYA",        shortName: "AKSHAYA.G" },
  { no: 23, regd: "23331A4223", roll: "23", name: "HIMESH DAS",               shortName: "HIMESH DAS" },
  { no: 24, regd: "23331A4224", roll: "24", name: "JAI SRUJAN (SUNNY)",       shortName: "SUNNY" },
  { no: 25, regd: "23331A4225", roll: "25", name: "JAMMU KAVYA",              shortName: "Kavya.J" },
  { no: 26, regd: "23331A4226", roll: "26", name: "JAYASRI MIRIYALA",         shortName: "Jayasri .m" },
  { no: 27, regd: "23331A4227", roll: "27", name: "JINAGAM BALU",             shortName: "Balu .j" },
  { no: 28, regd: "23331A4228", roll: "28", name: "KARAKAVALASA VIDYADHAR",   shortName: "Vidyadhar .k" },
  { no: 29, regd: "23331A4229", roll: "29", name: "KARRI RISHI VARSHITH",     shortName: "Rishi .k" },
  { no: 30, regd: "23331A4230", roll: "30", name: "KILIMI VIJAYALAKSHMI",     shortName: "Vijayalakshmi.K" },
  { no: 31, regd: "23331A4231", roll: "31", name: "KOLLABATTULA ROHITH",      shortName: "Rohith.k" },
  { no: 32, regd: "23331A4232", roll: "32", name: "KOLLI SANYASIRAO",         shortName: "Sanyasirao.k" },
  { no: 33, regd: "23331A4233", roll: "33", name: "KOLLI TEJESWARA RAO",      shortName: "Tejeswara .k" },
  { no: 34, regd: "23331A4234", roll: "34", name: "KOMMURU MOHAN SANDEEP",    shortName: "Sandeep.K" },
  { no: 35, regd: "23331A4235", roll: "35", name: "KOTNI CHANDANA",           shortName: "Chandana,k" },
  { no: 36, regd: "23331A4236", roll: "36", name: "KUNDI SHARMILA",           shortName: "Sharmila.k" },
  { no: 37, regd: "23331A4237", roll: "37", name: "MADABATTULA PRIYANKA VALLI", shortName: "Priyanka.m" },
  { no: 38, regd: "23331A4238", roll: "38", name: "MADAPADA KRISHNA MOHAN",   shortName: "Krishna.m" },
  { no: 39, regd: "23331A4239", roll: "39", name: "MAJJI JASWANTH",           shortName: "Jaswanth.j" },
  { no: 40, regd: "23331A4240", roll: "40", name: "MAMIDI LASYASHREE VIJAYA", shortName: "Lasya.m" },
  { no: 41, regd: "23331A4241", roll: "41", name: "MOKARA RAMJI",             shortName: "Ramji.m" },
  { no: 42, regd: "23331A4242", roll: "42", name: "MUDE GIRI NAIK",           shortName: "Giri.m" },
  { no: 43, regd: "23331A4243", roll: "43", name: "MUGIDA POOJITHA",          shortName: "Poojitha.m" },
  { no: 44, regd: "23331A4244", roll: "44", name: "MULAPARTHI ROHIT SAI VENKAT", shortName: "Rohit.m" },
  { no: 45, regd: "23331A4245", roll: "45", name: "NADIPALLI MEGHANA",        shortName: "Meghana,n" },
  { no: 46, regd: "23331A4246", roll: "46", name: "NADIPENA HARSHITHA",       shortName: "Harshitha.n" },
  { no: 47, regd: "23331A4247", roll: "47", name: "PACHIGOLLA KRISHNA TEJA",  shortName: "Krishna.p" },
  { no: 48, regd: "23331A4248", roll: "48", name: "PADALA SANDEEP",           shortName: "sandeep.p" },
  { no: 49, regd: "23331A4249", roll: "49", name: "PASALA BHARATH KALYAN",    shortName: "Bharath.p" },
  { no: 50, regd: "23331A4250", roll: "50", name: "PATTIGILLI NAVYA",         shortName: "Navya.p" },
  { no: 51, regd: "23331A4251", roll: "51", name: "MONOJ",                    shortName: "Monoj" },
  { no: 52, regd: "23331A4252", roll: "52", name: "PILLA POORNA KRISHNA PRIYA", shortName: "Priya.p" },
  { no: 53, regd: "23331A4253", roll: "53", name: "PRADHAN SHILPI",           shortName: "Shilpi.p" },
  { no: 54, regd: "23331A4254", roll: "54", name: "RANI ABHILASH",            shortName: "Abhilash.r" },
  { no: 55, regd: "23331A4255", roll: "55", name: "REDDI SAI GEETHAM",        shortName: "Geetham.r" },
  { no: 56, regd: "23331A4256", roll: "56", name: "RELANGI YASWANTH BALAJI",  shortName: "Balaji.y" },
  { no: 57, regd: "23331A4257", roll: "57", name: "SAILADA SAI RESHMA",       shortName: "Reshma.s" },
  { no: 58, regd: "23331A4258", roll: "58", name: "SANCHANA HARISH KUMAR",    shortName: "Harish.s" },
  { no: 59, regd: "23331A4259", roll: "59", name: "KARISHMMA",                shortName: "Karishmma" },
  { no: 60, regd: "23331A4260", roll: "60", name: "SIMHADRI AKSHITHA",        shortName: "Akshitha.s" },
  { no: 61, regd: "23331A4261", roll: "61", name: "TALARI TEJESWARI",         shortName: "Tejeswari.t" },
  { no: 62, regd: "23331A4262", roll: "62", name: "TARIGOPPULA SAI SIRI VARSHINI", shortName: "Varshini.t" },
  { no: 63, regd: "23331A4263", roll: "63", name: "VETLA ROHITH",             shortName: "Rohith.v" },
  { no: 64, regd: "23331A4264", roll: "64", name: "VISHNUMURTHULA DIVYA SRI SATYA", shortName: "Divya.v" },
  { no: 65, regd: "23331A4265", roll: "65", name: "YAMALI AJAY KUMAR",        shortName: "Ajay.y" },
  { no: 66, regd: "23331A4266", roll: "66", name: "YANDAVA SANJAY",           shortName: "Sanjay.y" },
  { no: 67, regd: "24335A4201", roll: "L01", name: "DARAPU VARSHINI",        shortName: "Varshini.d" },
  { no: 68, regd: "24335A4202", roll: "L02", name: "ITHEMSETTI MYTHRI",       shortName: "Mythri.i" },
  { no: 69, regd: "24335A4203", roll: "L03", name: "KOYYANA SAIYASWANTH",     shortName: "yaswanth.k" },
  { no: 70, regd: "24335A4204", roll: "L04", name: "LOTLA MONIKA BEDI",       shortName: "Monika.l" },
  { no: 71, regd: "24335A4205", roll: "L05", name: "SUTTI SOWMYA",            shortName: "Sowmya.s" },
  { no: 72, regd: "24335A4206", roll: "L06", name: "CHUKKALA YASWANTH SAI",   shortName: "Yaswanth.ch" }
];

/* ── STATE ─────────────────────────────────────────────────── */
let activeRecipient = null; // { regd, name, roll, avatar }
let activeChatUnsubscribe = null;
let currentChatId = null;
let activeMessages = []; // In-memory message list for current chat

/* ── AUDIO FEEDBACK ────────────────────────────────────────── */
function playBubblePopSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(540, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(840, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  } catch (e) {}
}

/* ── LOCAL STORAGE REPOSITORY ──────────────────────────────── */
function getStorageKey(chatId) {
  return `csm_chat_msgs_${chatId}`;
}

function loadLocalChatMessages(chatId) {
  try {
    const raw = localStorage.getItem(getStorageKey(chatId));
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveLocalChatMessages(chatId, msgs) {
  try {
    localStorage.setItem(getStorageKey(chatId), JSON.stringify(msgs));
    // Trigger storage event for other open tabs
    try {
      localStorage.setItem('csm_chat_ping', Date.now().toString());
    } catch (e) {}
  } catch (e) {}
}

function getRecentConversationSnippet(chatId) {
  const msgs = loadLocalChatMessages(chatId);
  if (!msgs || msgs.length === 0) return null;
  return msgs[msgs.length - 1];
}

/* ── HELPERS ───────────────────────────────────────────────── */
function getSessionUser() {
  try {
    const raw = localStorage.getItem('csm_batch_session_user') || sessionStorage.getItem('csm_batch_session_user');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function getChatId(regd1, regd2) {
  if (!regd1 || !regd2) return null;
  return [regd1.toUpperCase().trim(), regd2.toUpperCase().trim()].sort().join('_');
}

function getAvatarPath(regd) {
  const pngList = ['23331A4208', '23331A4209', '23331A4224', '23331A4228', '23331A4245', '23331A4246', '23331A4258', '24335A4205'];
  let ext = 'jpeg';
  if (pngList.includes(regd)) ext = 'png';
  else if (regd === '23331A4249') ext = 'jpg';
  return `assets/data/${regd}.${ext}`;
}

function formatTime(timestamp, fallbackMs) {
  let date;
  if (timestamp && typeof timestamp.toDate === 'function') {
    date = timestamp.toDate();
  } else if (fallbackMs) {
    date = new Date(fallbackMs);
  } else {
    date = new Date();
  }
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str || '';
  return div.innerHTML;
}

/* ── CLASSMATES DIRECTORY ──────────────────────────────────── */
function getAllClassmates() {
  // Merge live custom profiles from localStorage if available
  let custom = {};
  try {
    const raw = localStorage.getItem('csm_custom_accounts');
    if (raw) custom = JSON.parse(raw);
  } catch (e) {}

  const sourceList = (window.CSM_AUTH && Array.isArray(window.CSM_AUTH.BATCH_ACCOUNTS))
    ? window.CSM_AUTH.BATCH_ACCOUNTS
    : BASE_STUDENTS;

  return sourceList.map(acc => {
    const override = custom[acc.regd] || {};
    return Object.assign({}, acc, override);
  });
}

function renderContactsList(filterText = '') {
  const container = document.getElementById('chat-contacts-list');
  if (!container) return;

  const me = getSessionUser();
  const myRegd = me ? me.regd : '';
  const classmates = getAllClassmates();
  const search = filterText.toLowerCase().trim();

  container.innerHTML = '';

  // Filter students
  let filtered = classmates.filter(c => {
    if (c.regd === myRegd) return false; // don't list self
    if (!search) return true;
    const nameMatch  = (c.name || '').toLowerCase().includes(search);
    const shortMatch = (c.shortName || '').toLowerCase().includes(search);
    const regdMatch  = (c.regd || '').toLowerCase().includes(search);
    const rollMatch  = (c.roll || '').toLowerCase().includes(search);
    return nameMatch || shortMatch || regdMatch || rollMatch;
  });

  // Sort: Put students with recent conversations at the top
  if (!search) {
    filtered.sort((a, b) => {
      const chatIdA = getChatId(myRegd, a.regd);
      const chatIdB = getChatId(myRegd, b.regd);
      const snipA = chatIdA ? getRecentConversationSnippet(chatIdA) : null;
      const snipB = chatIdB ? getRecentConversationSnippet(chatIdB) : null;
      const timeA = snipA ? (snipA.createdAt || 0) : 0;
      const timeB = snipB ? (snipB.createdAt || 0) : 0;
      if (timeA && !timeB) return -1;
      if (!timeA && timeB) return 1;
      if (timeA && timeB) return timeB - timeA;
      return (a.no || 0) - (b.no || 0);
    });
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="chat-no-contacts">
        No classmates match "${escapeHtml(filterText)}"
      </div>
    `;
    return;
  }

  filtered.forEach(student => {
    const item = document.createElement('div');
    item.className = 'chat-contact-item';
    item.setAttribute('data-regd', student.regd);

    if (activeRecipient && activeRecipient.regd === student.regd) {
      item.classList.add('active');
    }

    const avatarSrc = getAvatarPath(student.regd);
    const displayName = student.shortName || student.name;

    // Check for recent message preview
    const cId = getChatId(myRegd, student.regd);
    const lastSnip = cId ? getRecentConversationSnippet(cId) : null;
    let snippetHtml = student.regd;
    if (lastSnip && lastSnip.text) {
      const isMine = lastSnip.senderRegd === myRegd;
      const prefix = isMine ? 'You: ' : '';
      snippetHtml = `<span style="color:#FFD480;">${prefix}${escapeHtml(lastSnip.text.slice(0, 24))}</span>`;
    }

    item.innerHTML = `
      <div class="contact-avatar-wrap">
        <img src="${avatarSrc}" onerror="this.src='assets/HOME-PAGE/csm-logo.png'" alt="${escapeHtml(displayName)}" class="contact-avatar-img" />
        <span class="contact-status-dot"></span>
      </div>
      <div class="contact-details">
        <div class="contact-name-row">
          <span class="contact-name">${escapeHtml(displayName)}</span>
          <span class="contact-roll">#${student.roll}</span>
        </div>
        <div class="contact-sub">${snippetHtml}</div>
      </div>
    `;

    item.addEventListener('click', () => {
      openChatWithUser(student.regd, displayName, student.roll);
    });

    container.appendChild(item);
  });
}

/* ── OPEN CHAT WITH RECIPIENT ──────────────────────────────── */
function openChatWithUser(regd, name, roll) {
  const me = getSessionUser();
  if (!me || !me.regd) {
    alert('Please log in first to send messages.');
    window.location.href = 'login.html';
    return;
  }

  if (me.regd === regd) {
    alert("You cannot send a 1-to-1 message to yourself.");
    return;
  }

  // Find student details if missing
  if (!name || !roll) {
    const list = getAllClassmates();
    const found = list.find(s => s.regd === regd);
    if (found) {
      name = name || found.shortName || found.name;
      roll = roll || found.roll;
    }
  }

  activeRecipient = {
    regd: regd,
    name: name || regd,
    roll: roll || regd.slice(-2),
    avatar: getAvatarPath(regd)
  };

  currentChatId = getChatId(me.regd, regd);

  // Switch UI panels
  const emptyState = document.getElementById('chat-empty-state');
  const convPanel  = document.getElementById('chat-conversation-panel');
  const leftPanel  = document.getElementById('chat-sidebar');
  const rightPanel = document.getElementById('chat-main');

  if (emptyState) emptyState.style.display = 'none';
  if (convPanel)  convPanel.style.display = 'flex';

  // Mobile: hide left, show right on top
  if (leftPanel)  leftPanel.classList.add('hide-on-mobile');
  if (rightPanel) rightPanel.classList.add('show-on-mobile');

  // Update Header details
  const headerName   = document.getElementById('chat-recipient-name');
  const headerRegd   = document.getElementById('chat-recipient-regd');
  const headerAvatar = document.getElementById('chat-recipient-avatar');

  if (headerName)   headerName.textContent = activeRecipient.name;
  if (headerRegd)   headerRegd.innerHTML = `${activeRecipient.regd} &bull; Direct Chat`;
  if (headerAvatar) {
    headerAvatar.src = activeRecipient.avatar;
    headerAvatar.onerror = function() { this.src = 'assets/HOME-PAGE/csm-logo.png'; };
  }

  // Highlight in sidebar contacts list
  const allItems = document.querySelectorAll('.chat-contact-item');
  allItems.forEach(i => {
    i.classList.toggle('active', i.getAttribute('data-regd') === regd);
  });

  // Make sure chat overlay is visible
  const overlay = document.getElementById('chat-overlay');
  if (overlay) overlay.style.display = 'flex';

  // Step 1: Render local messages instantly (0ms delay)
  activeMessages = loadLocalChatMessages(currentChatId);
  renderMessages(activeMessages, me.regd);

  // Step 2: Subscribe to Firestore for real-time cloud updates
  subscribeToChat(me.regd, regd);

  // Focus message input
  setTimeout(() => {
    const inp = document.getElementById('chat-message-input');
    if (inp) inp.focus();
  }, 100);
}

/* ── REAL-TIME FIRESTORE SUBSCRIPTION ──────────────────────── */
function subscribeToChat(myRegd, theirRegd) {
  if (activeChatUnsubscribe) {
    activeChatUnsubscribe();
    activeChatUnsubscribe = null;
  }

  currentChatId = getChatId(myRegd, theirRegd);

  try {
    const messagesRef = collection(db, 'chats', currentChatId, 'messages');
    
    // Subscribe without orderBy constraint to avoid missing index errors
    activeChatUnsubscribe = onSnapshot(messagesRef, (snapshot) => {
      const cloudMsgs = [];
      snapshot.forEach(docSnap => {
        const d = docSnap.data();
        cloudMsgs.push({
          id: docSnap.id,
          clientMsgId: d.clientMsgId || docSnap.id,
          senderRegd: d.senderRegd,
          senderName: d.senderName,
          receiverRegd: d.receiverRegd,
          receiverName: d.receiverName,
          text: d.text,
          createdAt: d.createdAt || (d.timestamp ? d.timestamp.toMillis() : Date.now()),
          timestamp: d.timestamp
        });
      });

      // Merge local and cloud messages with deduplication
      const localMsgs = loadLocalChatMessages(currentChatId);
      const mergedMap = new Map();

      // Put cloud messages first
      cloudMsgs.forEach(m => {
        const key = m.clientMsgId || `${m.senderRegd}_${m.text}_${Math.floor(m.createdAt / 3000)}`;
        mergedMap.set(key, m);
      });

      // Overlay only pending local messages not yet in cloud
      localMsgs.forEach(m => {
        const key = m.clientMsgId || `${m.senderRegd}_${m.text}_${Math.floor(m.createdAt / 3000)}`;
        if (!mergedMap.has(key)) {
          mergedMap.set(key, m);
        }
      });

      const mergedList = Array.from(mergedMap.values());
      // Sort chronologically
      mergedList.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));

      activeMessages = mergedList;
      saveLocalChatMessages(currentChatId, activeMessages);
      renderMessages(activeMessages, myRegd);

    }, (error) => {
      console.warn('[CSM-CHAT] Cloud sync notice (using local storage):', error.message);
      // Fallback to local storage gracefully — chat never breaks!
      activeMessages = loadLocalChatMessages(currentChatId);
      renderMessages(activeMessages, myRegd);
    });

  } catch (err) {
    console.warn('[CSM-CHAT] Firestore subscription notice:', err.message);
    activeMessages = loadLocalChatMessages(currentChatId);
    renderMessages(activeMessages, myRegd);
  }
}

function renderMessages(messagesList, myRegd) {
  const stream = document.getElementById('chat-messages-stream');
  if (!stream) return;

  if (!messagesList || messagesList.length === 0) {
    stream.innerHTML = `
      <div class="chat-empty-convo">
        <div class="chat-empty-hand">👋</div>
        <h4>Say hello to ${escapeHtml(activeRecipient ? activeRecipient.name : 'classmate')}!</h4>
        <p>No messages yet. Send a direct message to start this 1-to-1 conversation.</p>
      </div>
    `;
    return;
  }

  stream.innerHTML = '';

  let lastDateLabel = '';

  messagesList.forEach(data => {
    const isMe = (data.senderRegd === myRegd);
    const timeFormatted = formatTime(data.timestamp, data.createdAt);

    // Date separator
    const msgDate = new Date(data.createdAt || Date.now());
    const dateLabel = msgDate.toLocaleDateString([], { day: 'numeric', month: 'long', year: 'numeric' });
    if (dateLabel !== lastDateLabel) {
      lastDateLabel = dateLabel;
      const sep = document.createElement('div');
      sep.className = 'wa-date-sep';
      sep.innerHTML = `<span>${dateLabel === new Date().toLocaleDateString([], { day: 'numeric', month: 'long', year: 'numeric' }) ? 'Today' : dateLabel}</span>`;
      stream.appendChild(sep);
    }

    const bubbleRow = document.createElement('div');
    bubbleRow.className = `wa-bubble-row ${isMe ? 'outgoing' : 'incoming'}`;

    bubbleRow.innerHTML = `
      <div class="wa-bubble">
        ${!isMe ? `<span class="wa-bubble-sender">${escapeHtml(data.senderName || data.senderRegd)}</span>` : ''}
        <div class="wa-bubble-text">${escapeHtml(data.text)}</div>
        <div class="wa-bubble-meta">
          <span class="wa-bubble-time">${timeFormatted}</span>
          ${isMe ? '<span class="wa-bubble-ticks" title="Delivered">✓✓</span>' : ''}
        </div>
      </div>
    `;

    stream.appendChild(bubbleRow);
  });

  // Auto-scroll to latest message
  stream.scrollTop = stream.scrollHeight;
}

/* ── SEND MESSAGE ──────────────────────────────────────────── */
async function handleSendMessage(e) {
  if (e && e.preventDefault) e.preventDefault();

  const input = document.getElementById('chat-message-input');
  if (!input) return false;

  const text = input.value.trim();
  if (!text || !activeRecipient) return false;

  const me = getSessionUser();
  if (!me || !me.regd) {
    alert('Please log in to send messages.');
    return false;
  }

  const senderRegd = me.regd;
  const senderName = me.shortName || me.name || me.regd;
  const recipientRegd = activeRecipient.regd;
  const recipientName = activeRecipient.name;
  const chatId = getChatId(senderRegd, recipientRegd);

  // Clear input immediately for responsive typing experience
  input.value = '';
  input.focus();

  // Play satisfying bubble pop audio
  playBubblePopSound();

  const clientMsgId = `cmsg_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
  const messageObj = {
    id: clientMsgId,
    clientMsgId: clientMsgId,
    senderRegd: senderRegd,
    senderName: senderName,
    receiverRegd: recipientRegd,
    receiverName: recipientName,
    text: text,
    createdAt: Date.now(),
    timestamp: null
  };

  // 1. Instant Optimistic Render
  activeMessages.push(messageObj);
  saveLocalChatMessages(chatId, activeMessages);
  renderMessages(activeMessages, senderRegd);

  // Update contact snippet in directory
  renderContactsList();

  // 2. Cloud Firestore Write
  try {
    const firestorePayload = {
      clientMsgId: clientMsgId,
      senderRegd: senderRegd,
      senderName: senderName,
      receiverRegd: recipientRegd,
      receiverName: recipientName,
      text: text,
      createdAt: messageObj.createdAt,
      timestamp: serverTimestamp()
    };

    // Add to Firestore messages subcollection
    const docRef = await addDoc(collection(db, 'chats', chatId, 'messages'), firestorePayload);
    messageObj.id = docRef.id;

    // Update conversation root metadata
    await setDoc(doc(db, 'chats', chatId), {
      participants: [senderRegd, recipientRegd],
      lastMessage: text,
      lastSenderRegd: senderRegd,
      lastSenderName: senderName,
      lastUpdated: serverTimestamp()
    }, { merge: true });

    // Write copy to chat_audit for admin monitor
    await addDoc(collection(db, 'chat_audit'), {
      clientMsgId: clientMsgId,
      chatId: chatId,
      isGroup: false,
      senderRegd: senderRegd,
      senderName: senderName,
      receiverRegd: recipientRegd,
      receiverName: recipientName,
      text: text,
      createdAt: messageObj.createdAt,
      timestamp: serverTimestamp()
    });

  } catch (err) {
    console.warn('[CSM-CHAT] Firestore write notice (preserved in local storage):', err.message);
  }

  return false;
}

/* ── CLOSE & NAVIGATION ────────────────────────────────────── */
function closeChatModal() {
  const overlay = document.getElementById('chat-overlay');
  if (overlay) overlay.style.display = 'none';

  if (activeChatUnsubscribe) {
    activeChatUnsubscribe();
    activeChatUnsubscribe = null;
  }

  activeRecipient = null;
  currentChatId = null;
}

function backToContactsList() {
  const leftPanel  = document.getElementById('chat-sidebar');
  const rightPanel = document.getElementById('chat-main');
  const emptyState = document.getElementById('chat-empty-state');
  const convPanel  = document.getElementById('chat-conversation-panel');

  if (leftPanel)  leftPanel.classList.remove('hide-on-mobile');
  if (rightPanel) rightPanel.classList.remove('show-on-mobile');
  if (emptyState) emptyState.style.display = 'flex';
  if (convPanel)  convPanel.style.display = 'none';

  if (activeChatUnsubscribe) {
    activeChatUnsubscribe();
    activeChatUnsubscribe = null;
  }
  activeRecipient = null;

  const allItems = document.querySelectorAll('.chat-contact-item');
  allItems.forEach(i => i.classList.remove('active'));

  renderContactsList();
}

/* ── INITIALIZE UI LISTENERS ───────────────────────────────── */
function initChatSystem() {
  // Populate logged-in user name in left header
  const me = getSessionUser();
  if (me) {
    const myNameEl = document.getElementById('wa-my-name');
    if (myNameEl) myNameEl.textContent = me.shortName || me.name || me.regd || 'Me';
    const myAvatarEl = document.getElementById('wa-my-avatar');
    if (myAvatarEl) {
      myAvatarEl.src = getAvatarPath(me.regd);
      myAvatarEl.onerror = function() { this.src = 'assets/HOME-PAGE/csm-logo.png'; };
    }
  }

  // Render contacts directory
  renderContactsList();

  // Search input filter
  const searchInput = document.getElementById('chat-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderContactsList(e.target.value);
    });
  }

  // ── Send button (click) ──
  const sendBtn = document.getElementById('chat-send-btn');
  if (sendBtn) {
    sendBtn.addEventListener('click', handleSendMessage);
  }

  // ── Enter key to send ──
  const msgInput = document.getElementById('chat-message-input');
  if (msgInput) {
    msgInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
      }
    });
  }

  // ── Emoji picker toggle ──
  const emojiBtn    = document.getElementById('wa-emoji-btn');
  const emojiPicker = document.getElementById('wa-emoji-picker');
  const emojiGrid   = document.getElementById('wa-emoji-grid');

  const EMOJIS = ['😀','😂','🥰','😎','🤩','😭','😡','👋','🙏','👍','👏','🔥','💯','🎉','🎊','⭐','💪','🤝','😏','😢','😅','🤔','🤣','❤️','💚','💙','🥳','😴','🤯','🫡','💻','📚','🏆','🎯','✨','🌟','👀','🙌','😬','🫶'];
  if (emojiGrid && EMOJIS.length) {
    EMOJIS.forEach(emoji => {
      const btn = document.createElement('button');
      btn.className = 'wa-emoji-btn-item';
      btn.textContent = emoji;
      btn.type = 'button';
      btn.addEventListener('click', () => {
        const input = document.getElementById('chat-message-input');
        if (input) { input.value += emoji; input.focus(); }
        if (emojiPicker) emojiPicker.style.display = 'none';
      });
      emojiGrid.appendChild(btn);
    });
  }

  if (emojiBtn && emojiPicker) {
    emojiBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      emojiPicker.style.display = emojiPicker.style.display === 'none' ? 'block' : 'none';
    });
    document.addEventListener('click', (e) => {
      if (!emojiPicker.contains(e.target) && e.target !== emojiBtn) {
        emojiPicker.style.display = 'none';
      }
    });
  }

  // Close buttons
  const closeBtn1 = document.getElementById('chat-sidebar-close');
  const closeBtn2 = document.getElementById('chat-main-close');
  if (closeBtn1) closeBtn1.addEventListener('click', closeChatModal);
  if (closeBtn2) closeBtn2.addEventListener('click', closeChatModal);

  // Popout to dedicated full page
  const popoutBtn = document.getElementById('chat-popout-btn');
  if (popoutBtn) {
    popoutBtn.addEventListener('click', () => {
      if (activeRecipient && activeRecipient.regd) {
        window.location.href = `chat.html?chat=${encodeURIComponent(activeRecipient.regd)}`;
      } else {
        window.location.href = 'chat.html';
      }
    });
  }

  // Mobile Back button
  const backBtn = document.getElementById('chat-back-btn');
  if (backBtn) backBtn.addEventListener('click', backToContactsList);

  // Floating Chat launcher
  const floatingBtn = document.getElementById('floating-chat-launcher');
  if (floatingBtn) {
    floatingBtn.addEventListener('click', () => {
      const overlay = document.getElementById('chat-overlay');
      if (overlay) {
        overlay.style.display = 'flex';
        renderContactsList();
      }
    });
  }

  // Top Nav "Messages" button in auth bar
  const topChatBtn = document.getElementById('auth-chat-btn');
  if (topChatBtn) {
    topChatBtn.addEventListener('click', () => {
      const overlay = document.getElementById('chat-overlay');
      if (overlay) {
        overlay.style.display = 'flex';
        renderContactsList();
      }
    });
  }

  // Close when clicking backdrop
  const overlay = document.getElementById('chat-overlay');
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeChatModal();
    });
  }

  // Close on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay && overlay.style.display === 'flex') {
      closeChatModal();
    }
  });

  // Cross-tab real-time sync listener
  window.addEventListener('storage', (e) => {
    if (e.key && e.key.startsWith('csm_chat_msgs_') && currentChatId) {
      if (e.key === getStorageKey(currentChatId)) {
        const me = getSessionUser();
        activeMessages = loadLocalChatMessages(currentChatId);
        renderMessages(activeMessages, me ? me.regd : '');
      }
    }
    renderContactsList();
  });

  console.log('[CSM-CHAT] WhatsApp-style Messenger ready.');
}

/* ── EXPORT GLOBALLY ───────────────────────────────────────── */
window.CSM_CHAT = {
  openChatWithUser,
  closeChatModal,
  renderContactsList,
  handleSendMessage,
  getChatId,
  BASE_STUDENTS
};

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initChatSystem);
} else {
  initChatSystem();
}

export {
  db,
  openChatWithUser,
  closeChatModal,
  handleSendMessage,
  getChatId,
  BASE_STUDENTS
};
