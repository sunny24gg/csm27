/* ============================================================
   CSM 2K23-27  |  script.js
   - Renders student grid with regd-number image files
   - Clicking the regd number label opens an ID card modal
   ============================================================ */

/* ---- Phone number lookup ---- */
const phoneMap = {
  '23331A4201': null,         '23331A4202': null,
  '23331A4203': '9515125289', '23331A4204': '8919660105',
  '23331A4205': '8985792447', '23331A4206': '7671915859',
  '23331A4207': '8328185775', '23331A4208': '9177708257',
  '23331A4209': '9908102763', '23331A4210': null,
  '23331A4211': null,         '23331A4212': '6281882897',
  '23331A4213': '8121244998', '23331A4214': '9849310278',
  '23331A4215': null,         '23331A4216': '9247571098',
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
  '23331A4237': null,         '23331A4238': '9063950719',
  '23331A4239': '9988496667', '23331A4240': '8885299167',
  '23331A4241': null,         '23331A4242': '9652560237',
  '23331A4243': '7382532222', '23331A4244': '8121394559',
  '23331A4245': '8019133542', '23331A4246': null,
  '23331A4247': '9490228123', '23331A4248': '8297378447',
  '23331A4249': '8341772975', '23331A4250': '9492453492',
  '23331A4251': null,         '23331A4252': '7993196818',
  '23331A4253': '6281488742', '23331A4254': '8074946633',
  '23331A4255': '8886141683', '23331A4256': null,
  '23331A4257': null,         '23331A4258': '9666924187',
  '23331A4259': '9182229336', '23331A4260': null,
  '23331A4261': '9014643729', '23331A4262': '9848064732',
  '23331A4263': '9581108812', '23331A4264': '6304282760',
  '23331A4265': '6304241884', '23331A4266': '9121860750',
  '24335A4201': '9014834753', '24335A4202': null,
  '24335A4203': '9182520895', '24335A4204': '9652761152',
  '24335A4205': '6301886017', '24335A4206': null,
};

const students = [
  /* ---- Main batch : 23331A42xx ---- */
  { regd:'23331A4201', ext:'jpeg', name:'ADHYA NAIDU CHOKKAKULA' },
  { regd:'23331A4202', ext:'jpeg', name:'ANNEPU JAYARAM' },
  { regd:'23331A4203', ext:'jpeg', name:'AYENAMPUDI PARDHA SARADI RAJU' },
  { regd:'23331A4204', ext:'jpeg', name:'BALAGA MANI SAI SAMPATH' },
  { regd:'23331A4205', ext:'jpeg', name:'BASAVA NAYANA' },
  { regd:'23331A4206', ext:'jpeg', name:'BHEEMIREDDI PAVAN KUMAR' },
  { regd:'23331A4207', ext:'jpeg', name:'BOKKENA HARSHA TEJA' },
  { regd:'23331A4208', ext:'png',  name:'BORA RAJA GOPALA REDDY' },
  { regd:'23331A4209', ext:'png',  name:'CHAINI BALAJI RAGHUNADH' },
  { regd:'23331A4210', ext:'jpeg', name:'CHAMALA JAYA SREE' },
  { regd:'23331A4211', ext:'jpeg', name:'CHINTAPALLI SHANMUKHA PRIYA' },
  { regd:'23331A4212', ext:'jpeg', name:'DANTHULURI MEGHANA' },
  { regd:'23331A4213', ext:'jpeg', name:'DANTULURI RAMA VISHNU VARDHAN' },
  { regd:'23331A4214', ext:'jpeg', name:'DINDI TARUN SAI KIRAN' },
  { regd:'23331A4215', ext:'jpeg', name:'ERRABILLI GEETHIKA' },
  { regd:'23331A4216', ext:'jpeg', name:'GANDRETI CHANDAN KOUSHIK' },
  { regd:'23331A4217', ext:'jpeg', name:'GANDRETI NAVEEN' },
  { regd:'23331A4218', ext:'jpeg', name:'GIRADA SAI TEJA' },
  { regd:'23331A4219', ext:'jpeg', name:'GONNABHATHULA SAI NIKHIL' },
  { regd:'23331A4220', ext:'jpeg', name:'GONTI JAYA SRI' },
  { regd:'23331A4221', ext:'jpeg', name:'GORLE POOJITHA' },
  { regd:'23331A4222', ext:'jpeg', name:'GUMMALURI AKSHAYA' },
  { regd:'23331A4223', ext:'jpeg', name:'HIMESH DAS' },
  { regd:'23331A4224', ext:'png',  name:'JAI SRUJAN' },
  { regd:'23331A4225', ext:'jpeg', name:'JAMMU KAVYA' },
  { regd:'23331A4226', ext:'jpeg', name:'JAYASRI MIRIYALA' },
  { regd:'23331A4227', ext:'jpeg', name:'JINAGAM BALU' },
  { regd:'23331A4228', ext:'png',  name:'KARAKAVALASA VIDYADHAR' },
  { regd:'23331A4229', ext:'jpeg', name:'KARRI RISHI VARSHITH' },
  { regd:'23331A4230', ext:'jpeg', name:'KILIMI VIJAYALAKSHMI' },
  { regd:'23331A4231', ext:'jpeg', name:'KOLLABATTULA ROHITH' },
  { regd:'23331A4232', ext:'jpeg', name:'KOLLI SANYASIRAO' },
  { regd:'23331A4233', ext:'jpeg', name:'KOLLI TEJESWARA RAO' },
  { regd:'23331A4234', ext:'jpeg', name:'KOMMURU MOHAN SANDEEP' },
  { regd:'23331A4235', ext:'jpeg', name:'KOTNI CHANDANA' },
  { regd:'23331A4236', ext:'jpeg', name:'KUNDI SHARMILA' },
  { regd:'23331A4237', ext:'jpeg', name:'MADABATTULA PRIYANKA VALLI' },
  { regd:'23331A4238', ext:'jpeg', name:'MADAPADA KRISHNA MOHAN' },
  { regd:'23331A4239', ext:'jpeg', name:'MAJJI JASWANTH' },
  { regd:'23331A4240', ext:'jpeg', name:'MAMIDI LASYASHREE VIJAYA' },
  { regd:'23331A4241', ext:'jpeg', name:'MOKARA RAMJI' },
  { regd:'23331A4242', ext:'jpeg', name:'MUDE GIRI NAIK' },
  { regd:'23331A4243', ext:'jpeg', name:'MUGIDA POOJITHA' },
  { regd:'23331A4244', ext:'jpeg', name:'MULAPARTHI ROHIT SAI VENKAT' },
  { regd:'23331A4245', ext:'png',  name:'NADIPALLI MEGHANA' },
  { regd:'23331A4246', ext:'png',  name:'NADIPENA HARSHITHA' },
  { regd:'23331A4247', ext:'jpeg', name:'PACHIGOLLA KRISHNA TEJA' },
  { regd:'23331A4248', ext:'jpeg', name:'PADALA SANDEEP' },
  { regd:'23331A4249', ext:'jpg',  name:'PASALA BHARATH KALYAN' },
  { regd:'23331A4250', ext:'jpeg', name:'PATTIGILLI NAVYA' },
  { regd:'23331A4251', ext:'jpeg', name:'MONOJ' },
  { regd:'23331A4252', ext:'jpeg', name:'PILLA POORNA KRISHNA PRIYA' },
  { regd:'23331A4253', ext:'jpeg', name:'PRADHAN SHILPI' },
  { regd:'23331A4254', ext:'jpeg', name:'RANI ABHILASH' },
  { regd:'23331A4255', ext:'jpeg', name:'REDDI SAI GEETHAM' },
  { regd:'23331A4256', ext:'jpeg', name:'RELANGI YASWANTH BALAJI' },
  { regd:'23331A4257', ext:'jpeg', name:'SAILADA SAI RESHMA' },
  { regd:'23331A4258', ext:'png',  name:'SANCHANA HARISH KUMAR' },
  { regd:'23331A4259', ext:'jpeg', name:'KARISHMMA' },
  { regd:'23331A4260', ext:'jpeg', name:'SIMHADRI AKSHITHA' },
  { regd:'23331A4261', ext:'jpeg', name:'TALARI TEJESWARI' },
  { regd:'23331A4262', ext:'jpeg', name:'TARIGOPPULA SAI SIRI VARSHINI' },
  { regd:'23331A4263', ext:'jpeg', name:'VETLA ROHITH' },
  { regd:'23331A4264', ext:'jpeg', name:'VISHNUMURTHULA DIVYA SRI SATYA' },
  { regd:'23331A4265', ext:'jpeg', name:'YAMALI AJAY KUMAR' },
  { regd:'23331A4266', ext:'jpeg', name:'YANDAVA SANJAY' },

  /* ---- Lateral entry : 24335A42xx ---- */
  { regd:'24335A4201', ext:'jpeg', name:'DARAPU VARSHINI' },
  { regd:'24335A4202', ext:'jpeg', name:'ITHEMSETTI MYTHRI' },
  { regd:'24335A4203', ext:'jpeg', name:'KOYYANA SAIYASWANTH' },
  { regd:'24335A4204', ext:'jpeg', name:'LOTLA MONIKA BEDI' },
  { regd:'24335A4205', ext:'png',  name:'SUTTI SOWMYA' },
  { regd:'24335A4206', ext:'jpeg', name:'CHUKKALA YASWANTH SAI' },
].map(s => {
  // Determine CSM widget image path
  let csmWidget = null;
  if (s.regd.startsWith('23331A42')) {
    csmWidget = `assets/csm/${s.regd.slice(-2)}.png`;
  } else if (s.regd.startsWith('24335A42')) {
    csmWidget = `assets/csm/l-${s.regd.slice(-2)}.png`;
  }

  let customOverrides = {};
  try {
    const raw = localStorage.getItem('csm_custom_accounts');
    if (raw) customOverrides = JSON.parse(raw);
  } catch (e) {}

  const override = customOverrides[s.regd] || {};

  return {
    regd:      s.regd,
    img:       `assets/data/${s.regd}.${s.ext}`,
    csmWidget: csmWidget,
    label:     s.regd,
    name:      (override.name || s.name).trim(),
    shortName: override.shortName || null,
    phone:     (override.phone !== undefined && override.phone !== '') ? override.phone : (phoneMap[s.regd] || null)
  };
});

let allStudents      = [...students];
let filteredStudents = [...students];

/* ============================================================
   RENDER STUDENT GRID
   ============================================================ */
function renderStudents(list) {
  const grid = document.getElementById('students-grid');
  grid.innerHTML = '';

  if (list.length === 0) {
    grid.innerHTML = `
      <p style="color:#7B3A00;text-align:center;grid-column:1/-1;
                padding:40px;font-size:18px;font-family:'Outfit',sans-serif;">
        No students found.
      </p>`;
    return;
  }

  list.forEach(s => {
    const card  = document.createElement('div');
    card.className = 'student-card';

    const frame = document.createElement('div');
    frame.className = 'student-card-frame';

    const img = document.createElement('img');
    img.src     = s.img;
    img.alt     = s.name || s.label;
    img.loading = 'lazy';
    img.addEventListener('error', () => { card.style.display = 'none'; });

    /* Label area below photo */
    const labelArea = document.createElement('div');
    labelArea.className = 'student-label-area';

    /* Regd button — opens ID card */
    const btn = document.createElement('button');
    btn.className = 'student-name';
    btn.setAttribute('aria-label', `View ID card for ${s.name || s.label}`);

    /* CSM Widget inside button */
    if (s.csmWidget) {
      const widgetImg = document.createElement('img');
      widgetImg.src       = s.csmWidget;
      widgetImg.alt       = '';
      widgetImg.className = 'student-csm-widget';
      widgetImg.loading   = 'lazy';
      widgetImg.addEventListener('error', () => { widgetImg.remove(); });
      btn.appendChild(widgetImg);
    }

    const regdSpan = document.createElement('span');
    regdSpan.className   = 'student-regd-text';
    regdSpan.textContent = s.label;
    btn.appendChild(regdSpan);

    btn.addEventListener('click', () => openIDCard(s));

    /* Full name display (smaller, beneath regd) */
    if (s.name) {
      const nameSpan = document.createElement('span');
      nameSpan.className = 'student-fullname';
      // Convert ALL CAPS name to Title Case for display
      nameSpan.textContent = s.name.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
      labelArea.appendChild(btn);
      labelArea.appendChild(nameSpan);
    } else {
      labelArea.appendChild(btn);
    }

    frame.appendChild(img);
    card.appendChild(frame);
    card.appendChild(labelArea);
    grid.appendChild(card);
  });
}

/* ============================================================
   ID CARD MODAL
   ============================================================ */
const overlay      = document.getElementById('idcard-overlay');
const closeBtn     = document.getElementById('idcard-close');
const idPhoto      = document.getElementById('idcard-photo');
const idName       = document.getElementById('idcard-name');
const idRegd       = document.getElementById('idcard-regd');
const idWidget     = document.getElementById('idcard-widget');
const idPhoneBtn   = document.getElementById('idcard-phone-btn');

function openIDCard(student) {
  idPhoto.src = student.img;
  idPhoto.alt = student.name || student.label;

  /* Show actual name if available, else fall back to regd */
  idName.textContent = student.name
    ? student.name.toUpperCase()
    : student.label;

  idRegd.textContent = student.label;

  /* Widget badge in ID card */
  if (idWidget) {
    if (student.csmWidget) {
      idWidget.src = student.csmWidget;
      idWidget.style.display = 'inline-block';
    } else {
      idWidget.style.display = 'none';
    }
  }

  /* Phone button — copies number to clipboard + shows toast */
  if (student.phone) {
    idPhoneBtn.onclick = () => {
      /* Copy to clipboard */
      navigator.clipboard.writeText(student.phone).then(() => {
        showToast(`📋 Copied: ${student.phone}`);
      }).catch(() => {
        /* Fallback for older browsers */
        const ta = document.createElement('textarea');
        ta.value = student.phone;
        ta.style.position = 'fixed';
        ta.style.opacity  = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(`📋 Copied: ${student.phone}`);
      });
    };
    idPhoneBtn.style.opacity  = '1';
    idPhoneBtn.style.cursor   = 'pointer';
    idPhoneBtn.title          = `Copy ${student.phone}`;
  } else {
    idPhoneBtn.onclick        = null;
    idPhoneBtn.style.opacity  = '0.45';
    idPhoneBtn.style.cursor   = 'default';
    idPhoneBtn.title          = 'Phone number not yet added';
  }

  /* Message button — opens 1-to-1 chat with student */
  const idMsgBtn = document.getElementById('idcard-msg-btn');
  if (idMsgBtn) {
    idMsgBtn.onclick = (e) => {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      closeIDCard();
      const targetRegd = student.regd || student.label;
      window.location.href = `chat.html?chat=${encodeURIComponent(targetRegd)}`;
    };
  }

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeIDCard() {
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

/* ---- Toast notification ---- */
function showToast(message) {
  const existing = document.getElementById('copy-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'copy-toast';
  toast.textContent = message;
  Object.assign(toast.style, {
    position:     'fixed',
    bottom:       '32px',
    left:         '50%',
    transform:    'translateX(-50%) translateY(20px)',
    background:   'linear-gradient(135deg,#7B3A00,#D4781A)',
    color:        '#fff',
    padding:      '12px 24px',
    borderRadius: '50px',
    fontFamily:   "'Outfit',sans-serif",
    fontSize:     '15px',
    fontWeight:   '600',
    boxShadow:    '0 8px 24px rgba(0,0,0,0.35)',
    zIndex:       '99999',
    opacity:      '0',
    transition:   'opacity 0.25s ease, transform 0.25s ease',
    pointerEvents:'none',
    whiteSpace:   'nowrap',
  });
  document.body.appendChild(toast);

  /* Animate in */
  requestAnimationFrame(() => {
    toast.style.opacity   = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  /* Animate out after 2 s */
  setTimeout(() => {
    toast.style.opacity   = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

closeBtn.addEventListener('click', closeIDCard);
overlay.addEventListener('click', e => { if (e.target === overlay) closeIDCard(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeIDCard(); });

/* ============================================================
   SEARCH — filter by name OR regd number
   ============================================================ */
document.getElementById('search-input').addEventListener('input', function () {
  const q = this.value.trim().toLowerCase();
  filteredStudents = q
    ? allStudents.filter(s =>
        s.label.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q)
      )
    : [...allStudents];
  renderStudents(filteredStudents);
});

/* ============================================================
   THEATER SCREEN — Controls, ambient lighting & overlays
   ============================================================ */
const theaterSection = document.getElementById('theater');
const theaterVideo   = document.getElementById('csm-theater-video');
const playOverlay    = document.getElementById('screen-play-overlay');
const theaterModeBtn = document.getElementById('theater-mode-btn');
const theaterModeTxt = document.getElementById('theater-mode-text');

function setTheaterLights(off) {
  if (!theaterSection) return;
  if (off) {
    theaterSection.classList.add('lights-off');
    theaterSection.classList.add('lights-dimmed');
    if (theaterModeTxt) theaterModeTxt.textContent = 'Lights: OFF';
  } else {
    theaterSection.classList.remove('lights-off');
    theaterSection.classList.remove('lights-dimmed');
    if (theaterModeTxt) theaterModeTxt.textContent = 'Lights: ON';
  }
}

if (theaterVideo && playOverlay) {
  // Clicking custom play overlay starts playback
  playOverlay.addEventListener('click', () => {
    theaterVideo.play();
  });

  // Video state event listeners
  theaterVideo.addEventListener('play', () => {
    playOverlay.classList.add('hidden');
    setTheaterLights(true);
  });

  theaterVideo.addEventListener('pause', () => {
    playOverlay.classList.remove('hidden');
  });

  theaterVideo.addEventListener('ended', () => {
    playOverlay.classList.remove('hidden');
    setTheaterLights(false);
  });
}

if (theaterModeBtn && theaterSection) {
  theaterModeBtn.addEventListener('click', () => {
    const isCurrentlyOff = theaterSection.classList.contains('lights-off');
    setTheaterLights(!isCurrentlyOff);
  });
}

/* Video Switching (Class Video vs Memes Video) */
const videoTabs      = document.querySelectorAll('.video-tab-btn');
const screenRecText  = document.getElementById('screen-rec-text');
const screenBadge    = document.getElementById('screen-video-badge');
const playOverlayTxt = document.querySelector('.play-overlay-text');

function switchTheaterVideo(tabBtn, autoPlay = true) {
  if (!theaterVideo || !tabBtn) return;

  const videoSrc   = tabBtn.getAttribute('data-video');
  const badgeText  = tabBtn.getAttribute('data-badge') || '🎬 BATCH FILM';
  const titleText  = tabBtn.getAttribute('data-title') || 'CSM 4K CINEMA';
  const overlayTxt = tabBtn.getAttribute('data-btn-text') || 'WATCH VIDEO';

  // Update tabs active state
  videoTabs.forEach(btn => {
    btn.classList.remove('active');
    btn.setAttribute('aria-selected', 'false');
  });
  tabBtn.classList.add('active');
  tabBtn.setAttribute('aria-selected', 'true');

  // Update status indicators
  if (screenRecText) screenRecText.innerHTML = titleText;
  if (screenBadge)   screenBadge.innerHTML   = badgeText;
  if (playOverlayTxt) playOverlayTxt.textContent = overlayTxt;

  // Change video source if different
  const currentSrc = theaterVideo.getAttribute('src');
  if (currentSrc !== videoSrc) {
    theaterVideo.src = videoSrc;
    theaterVideo.load();
  }

  if (autoPlay) {
    const playPromise = theaterVideo.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (playOverlay) playOverlay.classList.add('hidden');
          setTheaterLights(true);
        })
        .catch(() => {
          // Autoplay was prevented by browser policy; reveal the play button
          if (playOverlay) playOverlay.classList.remove('hidden');
        });
    }
  } else {
    if (playOverlay) playOverlay.classList.remove('hidden');
  }
}

videoTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    switchTheaterVideo(tab, true);
  });
});

/* ============================================================
   USER SESSION & LOGOUT
   ============================================================ */
const ADMIN_REGD_LIST = ['23331A4205', '23331A4224'];

(function initUserSession() {
  try {
    const raw = localStorage.getItem('csm_batch_session_user') || sessionStorage.getItem('csm_batch_session_user');
    const user = raw ? JSON.parse(raw) : null;
    
    if (user && user.regd) {
      const nameEl = document.getElementById('auth-user-name');
      if (nameEl) {
        nameEl.textContent = `👋 ${user.shortName || user.name} (${user.regd})`;
      }

      // Show Admin Panel button only for admin users
      const adminBtn = document.getElementById('auth-admin-btn');
      if (adminBtn && ADMIN_REGD_LIST.indexOf(user.regd) !== -1) {
        adminBtn.style.display = 'inline-flex';
      }
    }
    
    const logoutBtn = document.getElementById('auth-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('csm_batch_session_user');
        sessionStorage.removeItem('csm_batch_session_user');
        window.location.href = 'login.html';
      });
    }
  } catch (err) {
    console.error('Session init error:', err);
  }
})();

/* ============================================================
   BOOT
   ============================================================ */
renderStudents(allStudents);


