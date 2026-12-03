/* ============================================================
   CSM 2K23-27 | firebase-db.js
   Firestore sync module — stores student account data
   (username / password / phone / bio / name) in Firebase Firestore.

   Collection structure:
     accounts/{regd}  →  {
       no, regd, roll, name, shortName, password, phone, bio, updatedAt
     }

   This module is an ES Module. Include it via:
     <script type="module" src="firebase-db.js"></script>
   ============================================================ */

import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  doc,
  getDoc,
  getDocs,
  setDoc,
  collection,
  serverTimestamp,
  writeBatch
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

// Re-use existing app if already initialized (avoid duplicate-app error)
const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApps()[0];

const db = getFirestore(app);

/* ── PHONE NUMBERS DIRECTORY FOR SEEDING ──────────────────── */
const INITIAL_PHONE_MAP = {
  '23331A4201': '',           '23331A4202': '',
  '23331A4203': '9515125289', '23331A4204': '8919660105',
  '23331A4205': '8985792447', '23331A4206': '7671915859',
  '23331A4207': '8328185775', '23331A4208': '9177708257',
  '23331A4209': '9908102763', '23331A4210': '',
  '23331A4211': '',           '23331A4212': '6281882897',
  '23331A4213': '8121244998', '23331A4214': '9849310278',
  '23331A4215': '',           '23331A4216': '9247571098',
  '23331A4217': '9014973916', '23331A4218': '9492372887',
  '23331A4219': '9014094509', '23331A4220': '6305989150',
  '23331A4221': '9550126041', '23331A4222': '9182868690',
  '23331A4223': '7793964528', '23331A4224': '8106904433',
  '23331A4225': '9392573390', '23331A4226': '9182387771',
  '23331A4227': '6304958006', '23331A4228': '9993065656',
  '23331A4229': '9390173410', '23331A4230': '9573917326',
  '23331A4231': '7416214022', '23331A4232': '8978763310',
  '23331A4233': '9346368467', '23331A4234': '7095900195',
  '23331A4235': '7981643292', '23331A4236': '8019653738',
  '23331A4237': '',           '23331A4238': '9063950719',
  '23331A4239': '9988496667', '23331A4240': '8885299167',
  '23331A4241': '',           '23331A4242': '9652560237',
  '23331A4243': '7382532222', '23331A4244': '8121394559',
  '23331A4245': '8019133542', '23331A4246': '',
  '23331A4247': '9490228123', '23331A4248': '8297378447',
  '23331A4249': '8341772975', '23331A4250': '9492453492',
  '23331A4251': '',           '23331A4252': '7993196818',
  '23331A4253': '6281488742', '23331A4254': '8074946633',
  '23331A4255': '8886141683', '23331A4256': '',
  '23331A4257': '',           '23331A4258': '9666924187',
  '23331A4259': '9182229336', '23331A4260': '',
  '23331A4261': '9014643729', '23331A4262': '9848064732',
  '23331A4263': '9581108812', '23331A4264': '6304282760',
  '23331A4265': '6304241884', '23331A4266': '9121860750',
  '24335A4201': '9014834753', '24335A4202': '',
  '24335A4203': '9182520895', '24335A4204': '9652761152',
  '24335A4205': '6301886017', '24335A4206': ''
};

const BASE_STUDENTS = [
  { no: 1,  regd: "23331A4201", roll: "01", name: "ADHYA NAIDU CHOKKAKULA", shortName: "ADHYA.N",       password: "01-CSM-23" },
  { no: 2,  regd: "23331A4202", roll: "02", name: "ANNEPU JAYARAM",          shortName: "JAYARAM.A",     password: "02-CSM-23" },
  { no: 3,  regd: "23331A4203", roll: "03", name: "AYENAMPUDI PARDHA SARADI RAJU", shortName: "PARDHA.A", password: "03-CSM_23" },
  { no: 4,  regd: "23331A4204", roll: "04", name: "BALAGA MANI SAI SAMPATH", shortName: "SAMPATH.MANI", password: "04-CSM_23" },
  { no: 5,  regd: "23331A4205", roll: "05", name: "BASAVA NAYANA",           shortName: "NAYANA.B",      password: "05-CSM_23" },
  { no: 6,  regd: "23331A4206", roll: "06", name: "BHEEMIREDDI PAVAN KUMAR", shortName: "PAVAN.B",       password: "06-CSM_23" },
  { no: 7,  regd: "23331A4207", roll: "07", name: "BOKKENA HARSHA TEJA",     shortName: "HARSHA.B",      password: "07-CSM_23" },
  { no: 8,  regd: "23331A4208", roll: "08", name: "BORA RAJA GOPALA REDDY",  shortName: "RAJA.B",        password: "08-CSM_23" },
  { no: 9,  regd: "23331A4209", roll: "09", name: "CHAINI BALAJI RAGHUNADH", shortName: "BALAJI.C",      password: "09-CSM_23" },
  { no: 10, regd: "23331A4210", roll: "10", name: "CHAMALA JAYA SREE",       shortName: "JAYA SREE.CH",  password: "10-CSM_23" },
  { no: 11, regd: "23331A4211", roll: "11", name: "CHINTAPALLI SHANMUKHA PRIYA", shortName: "SHANMUKHA.C", password: "11-CSM_23" },
  { no: 12, regd: "23331A4212", roll: "12", name: "DANTHULURI MEGHANA",      shortName: "MEGHANA.D",     password: "12-CSM_23" },
  { no: 13, regd: "23331A4213", roll: "13", name: "DANTULURI RAMA VISHNU VARDHAN", shortName: "VISHNU.D", password: "13-CSM_23" },
  { no: 14, regd: "23331A4214", roll: "14", name: "DINDI TARUN SAI KIRAN",   shortName: "TARUN.D",       password: "14-CSM_23" },
  { no: 15, regd: "23331A4215", roll: "15", name: "ERRABILLI GEETHIKA",      shortName: "GEETHIKA.E",    password: "15-CSM_23" },
  { no: 16, regd: "23331A4216", roll: "16", name: "GANDRETI CHANDAN KOUSHIK", shortName: "KOUSHIK.G",   password: "16-CSM_23" },
  { no: 17, regd: "23331A4217", roll: "17", name: "GANDRETI NAVEEN",          shortName: "NAVEEN.G",     password: "17-CSM_23" },
  { no: 18, regd: "23331A4218", roll: "18", name: "GIRADA SAI TEJA",          shortName: "SAI TEJA.G",   password: "18-CSM_23" },
  { no: 19, regd: "23331A4219", roll: "19", name: "GONNABHATHULA SAI NIKHIL", shortName: "NIKHIL.G",     password: "19-CSM_23" },
  { no: 20, regd: "23331A4220", roll: "20", name: "GONTI JAYA SRI",           shortName: "JAYA SRI.G",   password: "20-CSM_23" },
  { no: 21, regd: "23331A4221", roll: "21", name: "GORLE POOJITHA",           shortName: "POOJITHA.G",   password: "21-CSM_23" },
  { no: 22, regd: "23331A4222", roll: "22", name: "GUMMALURI AKSHAYA",        shortName: "AKSHAYA.G",    password: "22-CSM_23" },
  { no: 23, regd: "23331A4223", roll: "23", name: "HIMESH DAS",               shortName: "HIMESH DAS",   password: "23-CSM_23" },
  { no: 24, regd: "23331A4224", roll: "24", name: "JAI SRUJAN (SUNNY)",       shortName: "SUNNY",        password: "24-CSM_23" },
  { no: 25, regd: "23331A4225", roll: "25", name: "JAMMU KAVYA",              shortName: "Kavya.J",      password: "25-CSM_23" },
  { no: 26, regd: "23331A4226", roll: "26", name: "JAYASRI MIRIYALA",         shortName: "Jayasri .m",   password: "26-CSM_23" },
  { no: 27, regd: "23331A4227", roll: "27", name: "JINAGAM BALU",             shortName: "Balu .j",      password: "27-CSM_23" },
  { no: 28, regd: "23331A4228", roll: "28", name: "KARAKAVALASA VIDYADHAR",   shortName: "Vidyadhar .k", password: "28-CSM_23" },
  { no: 29, regd: "23331A4229", roll: "29", name: "KARRI RISHI VARSHITH",     shortName: "Rishi .k",     password: "29-CSM_23" },
  { no: 30, regd: "23331A4230", roll: "30", name: "KILIMI VIJAYALAKSHMI",     shortName: "Vijayalakshmi.K", password: "30-CSM_23" },
  { no: 31, regd: "23331A4231", roll: "31", name: "KOLLABATTULA ROHITH",      shortName: "Rohith.k",     password: "31-CSM_23" },
  { no: 32, regd: "23331A4232", roll: "32", name: "KOLLI SANYASIRAO",         shortName: "Sanyasirao.k", password: "32-CSM_23" },
  { no: 33, regd: "23331A4233", roll: "33", name: "KOLLI TEJESWARA RAO",      shortName: "Tejeswara .k", password: "33-CSM_23" },
  { no: 34, regd: "23331A4234", roll: "34", name: "KOMMURU MOHAN SANDEEP",    shortName: "Sandeep.K",    password: "34-CSM_23" },
  { no: 35, regd: "23331A4235", roll: "35", name: "KOTNI CHANDANA",           shortName: "Chandana,k",   password: "35-CSM_23" },
  { no: 36, regd: "23331A4236", roll: "36", name: "KUNDI SHARMILA",           shortName: "Sharmila.k",   password: "36-CSM_23" },
  { no: 37, regd: "23331A4237", roll: "37", name: "MADABATTULA PRIYANKA VALLI", shortName: "Priyanka.m", password: "37-CSM_23" },
  { no: 38, regd: "23331A4238", roll: "38", name: "MADAPADA KRISHNA MOHAN",   shortName: "Krishna.m",    password: "38-CSM_23" },
  { no: 39, regd: "23331A4239", roll: "39", name: "MAJJI JASWANTH",           shortName: "Jaswanth.j",   password: "39-CSM_23" },
  { no: 40, regd: "23331A4240", roll: "40", name: "MAMIDI LASYASHREE VIJAYA", shortName: "Lasya.m",      password: "40-CSM_23" },
  { no: 41, regd: "23331A4241", roll: "41", name: "MOKARA RAMJI",             shortName: "Ramji.m",      password: "41-CSM_23" },
  { no: 42, regd: "23331A4242", roll: "42", name: "MUDE GIRI NAIK",           shortName: "Giri.m",       password: "42-CSM_23" },
  { no: 43, regd: "23331A4243", roll: "43", name: "MUGIDA POOJITHA",          shortName: "Poojitha.m",   password: "43-CSM_23" },
  { no: 44, regd: "23331A4244", roll: "44", name: "MULAPARTHI ROHIT SAI VENKAT", shortName: "Rohit.m",   password: "44-CSM_23" },
  { no: 45, regd: "23331A4245", roll: "45", name: "NADIPALLI MEGHANA",        shortName: "Meghana,n",    password: "45-CSM_23" },
  { no: 46, regd: "23331A4246", roll: "46", name: "NADIPENA HARSHITHA",       shortName: "Harshitha.n",  password: "46-CSM_23" },
  { no: 47, regd: "23331A4247", roll: "47", name: "PACHIGOLLA KRISHNA TEJA",  shortName: "Krishna.p",    password: "47-CSM_23" },
  { no: 48, regd: "23331A4248", roll: "48", name: "PADALA SANDEEP",           shortName: "sandeep.p",    password: "48-CSM_23" },
  { no: 49, regd: "23331A4249", roll: "49", name: "PASALA BHARATH KALYAN",    shortName: "Bharath.p",    password: "49-CSM_23" },
  { no: 50, regd: "23331A4250", roll: "50", name: "PATTIGILLI NAVYA",         shortName: "Navya.p",      password: "50-CSM_23" },
  { no: 51, regd: "23331A4251", roll: "51", name: "MONOJ",                    shortName: "Monoj",        password: "51-CSM_23" },
  { no: 52, regd: "23331A4252", roll: "52", name: "PILLA POORNA KRISHNA PRIYA", shortName: "Priya.p",    password: "52-CSM_23" },
  { no: 53, regd: "23331A4253", roll: "53", name: "PRADHAN SHILPI",           shortName: "Shilpi.p",     password: "53-CSM_23" },
  { no: 54, regd: "23331A4254", roll: "54", name: "RANI ABHILASH",            shortName: "Abhilash.r",   password: "54-CSM_23" },
  { no: 55, regd: "23331A4255", roll: "55", name: "REDDI SAI GEETHAM",        shortName: "Geetham.r",    password: "55-CSM_23" },
  { no: 56, regd: "23331A4256", roll: "56", name: "RELANGI YASWANTH BALAJI",  shortName: "Balaji.y",     password: "56-CSM_23" },
  { no: 57, regd: "23331A4257", roll: "57", name: "SAILADA SAI RESHMA",       shortName: "Reshma.s",     password: "57-CSM_23" },
  { no: 58, regd: "23331A4258", roll: "58", name: "SANCHANA HARISH KUMAR",    shortName: "Harish.s",     password: "58-CSM_23" },
  { no: 59, regd: "23331A4259", roll: "59", name: "KARISHMMA",                shortName: "Karishmma",    password: "59-CSM_23" },
  { no: 60, regd: "23331A4260", roll: "60", name: "SIMHADRI AKSHITHA",        shortName: "Akshitha.s",   password: "60-CSM_23" },
  { no: 61, regd: "23331A4261", roll: "61", name: "TALARI TEJESWARI",         shortName: "Tejeswari.t",  password: "61-CSM_23" },
  { no: 62, regd: "23331A4262", roll: "62", name: "TARIGOPPULA SAI SIRI VARSHINI", shortName: "Varshini.t", password: "62-CSM_23" },
  { no: 63, regd: "23331A4263", roll: "63", name: "VETLA ROHITH",             shortName: "Rohith.v",     password: "63-CSM_23" },
  { no: 64, regd: "23331A4264", roll: "64", name: "VISHNUMURTHULA DIVYA SRI SATYA", shortName: "Divya.v", password: "64-CSM_23" },
  { no: 65, regd: "23331A4265", roll: "65", name: "YAMALI AJAY KUMAR",        shortName: "Ajay.y",       password: "65-CSM_23" },
  { no: 66, regd: "23331A4266", roll: "66", name: "YANDAVA SANJAY",           shortName: "Sanjay.y",     password: "66-CSM_23" },
  { no: 67, regd: "24335A4201", roll: "L01", name: "DARAPU VARSHINI",        shortName: "Varshini.d",   password: "l1-CSM_23" },
  { no: 68, regd: "24335A4202", roll: "L02", name: "ITHEMSETTI MYTHRI",       shortName: "Mythri.i",     password: "l2-CSM_23" },
  { no: 69, regd: "24335A4203", roll: "L03", name: "KOYYANA SAIYASWANTH",     shortName: "yaswanth.k",   password: "l3-CSM_23" },
  { no: 70, regd: "24335A4204", roll: "L04", name: "LOTLA MONIKA BEDI",       shortName: "Monika.l",     password: "l4-CSM_23" },
  { no: 71, regd: "24335A4205", roll: "L05", name: "SUTTI SOWMYA",            shortName: "Sowmya.s",     password: "l5-CSM_23" },
  { no: 72, regd: "24335A4206", roll: "L06", name: "CHUKKALA YASWANTH SAI",   shortName: "Yaswanth.ch",  password: "l6-CSM_23" }
];

/* ── INTERNAL HELPERS ─────────────────────────────────────── */

const LS_KEY = 'csm_custom_accounts';

function readLocalOverrides() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function writeLocalOverrides(obj) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(obj));
  } catch (e) {}
}

/* ── PUBLIC API ───────────────────────────────────────────── */

/**
 * Save one student's account data/override to Firestore AND localStorage.
 * @param {string} regd  - Registration number (doc ID)
 * @param {object} data  - Fields to update (shortName, password, phone, bio, name …)
 */
async function saveAccountOverride(regd, data) {
  if (!regd || !data) return false;

  const payload = Object.assign({}, data, {
    regd: regd,
    updatedAt: serverTimestamp()
  });

  // Remove undefined / null values so Firestore doesn't reject
  Object.keys(payload).forEach(k => {
    if (payload[k] === undefined || payload[k] === null) delete payload[k];
  });

  try {
    await setDoc(doc(db, 'accounts', regd), payload, { merge: true });
    console.log('[CSM-DB] Saved account to Firestore:', regd);
  } catch (err) {
    console.warn('[CSM-DB] Firestore write failed, saved locally only:', err.message);
  }

  // Always mirror to localStorage as cache
  const local = readLocalOverrides();
  local[regd] = Object.assign({}, local[regd] || {}, data);
  writeLocalOverrides(local);

  // Notify listeners across windows / tabs
  window.dispatchEvent(new CustomEvent('csm-account-updated', { detail: { regd, data } }));
  return true;
}

/**
 * Load one student's account from Firestore.
 * Falls back to localStorage if offline or network error.
 * @param {string} regd
 * @returns {object} override fields or empty {}
 */
async function loadAccountOverride(regd) {
  if (!regd) return {};
  try {
    const snap = await getDoc(doc(db, 'accounts', regd));
    if (snap.exists()) {
      const data = snap.data();
      const local = readLocalOverrides();
      local[regd] = Object.assign({}, local[regd] || {}, data);
      writeLocalOverrides(local);
      return data;
    }
  } catch (err) {
    console.warn('[CSM-DB] Firestore read failed, using local cache:', err.message);
  }
  return readLocalOverrides()[regd] || {};
}

/**
 * Load ALL student accounts from Firestore at once.
 * Returns a map: { [regd]: { ...accountFields } }
 * Merges into localStorage for instant offline access.
 */
async function loadAllAccountOverrides() {
  try {
    const snap = await getDocs(collection(db, 'accounts'));
    const result = {};
    snap.forEach(docSnap => {
      result[docSnap.id] = docSnap.data();
    });

    if (Object.keys(result).length > 0) {
      const local = readLocalOverrides();
      const merged = Object.assign({}, local, result);
      writeLocalOverrides(merged);
    }

    return result;
  } catch (err) {
    console.warn('[CSM-DB] Firestore bulk read error:', err.message);
    return readLocalOverrides();
  }
}

/**
 * Seed all 72 base student accounts into Firestore database.
 * Preserves existing customized fields via merge: true.
 * @param {Function} [onProgress] - callback(current, total, regd)
 * @returns {Promise<{success: number, total: number}>}
 */
async function seedAllAccounts(onProgress) {
  const list = (window.CSM_AUTH && window.CSM_AUTH.BATCH_ACCOUNTS) || BASE_STUDENTS;
  const localOverrides = readLocalOverrides();
  let successCount = 0;

  for (let i = 0; i < list.length; i++) {
    const acc = list[i];
    const initialPhone = INITIAL_PHONE_MAP[acc.regd] || '';
    const custom = localOverrides[acc.regd] || {};

    const accountDoc = {
      no: acc.no,
      regd: acc.regd,
      roll: acc.roll,
      name: custom.name || acc.name,
      shortName: custom.shortName || acc.shortName,
      password: custom.password || acc.password,
      phone: custom.phone !== undefined ? custom.phone : (initialPhone || ''),
      bio: custom.bio || '',
      updatedAt: serverTimestamp()
    };

    try {
      await setDoc(doc(db, 'accounts', acc.regd), accountDoc, { merge: true });
      successCount++;
    } catch (e) {
      console.warn('[CSM-DB] Failed to seed ' + acc.regd + ':', e.message);
    }

    if (typeof onProgress === 'function') {
      onProgress(i + 1, list.length, acc.regd);
    }
  }

  // Refresh local cache from Firestore
  await loadAllAccountOverrides();
  return { success: successCount, total: list.length };
}

/**
 * Reset one student's custom override in Firestore AND localStorage.
 */
async function resetAccountOverride(regd) {
  if (!regd) return false;
  
  // Find default credentials
  const defaultAcc = BASE_STUDENTS.find(a => a.regd === regd);
  const defaultPhone = INITIAL_PHONE_MAP[regd] || '';

  if (defaultAcc) {
    const resetPayload = {
      name: defaultAcc.name,
      shortName: defaultAcc.shortName,
      password: defaultAcc.password,
      phone: defaultPhone,
      bio: '',
      _reset: true,
      updatedAt: serverTimestamp()
    };
    try {
      await setDoc(doc(db, 'accounts', regd), resetPayload, { merge: true });
    } catch (err) {
      console.warn('[CSM-DB] Firestore reset write failed:', err.message);
    }
  }

  // Remove override from localStorage
  const local = readLocalOverrides();
  delete local[regd];
  writeLocalOverrides(local);

  window.dispatchEvent(new CustomEvent('csm-account-updated', { detail: { regd, data: {} } }));
  return true;
}

/* ── EXPORT TO WINDOW FOR GLOBAL ACCESS ───────────────────── */
window.CSM_DB = {
  db,
  saveAccountOverride,
  loadAccountOverride,
  loadAllAccountOverrides,
  seedAllAccounts,
  resetAccountOverride,
  BASE_STUDENTS
};

// Also expose the Firestore db instance directly for admin audit access
window.firebaseDB = db;

export {
  db,
  saveAccountOverride,
  loadAccountOverride,
  loadAllAccountOverrides,
  seedAllAccounts,
  resetAccountOverride,
  BASE_STUDENTS
};

/* ── AUTOMATIC BACKGROUND SYNC & AUTO-SEED ────────────────── */
(async function initSync() {
  try {
    const remote = await loadAllAccountOverrides();
    const count = Object.keys(remote).length;
    console.log(`[CSM-DB] Connected to Firebase (class2327). Found ${count} account records.`);
    
    // If the database has 0 accounts, automatically seed all 72 base accounts!
    if (count === 0) {
      console.log('[CSM-DB] Firestore accounts collection is empty. Auto-seeding 72 students...');
      const res = await seedAllAccounts();
      console.log(`[CSM-DB] Auto-seed complete: ${res.success}/${res.total} accounts stored in Firestore.`);
    }
  } catch (err) {
    console.log('[CSM-DB] Background sync notice:', err.message);
  }
})();
