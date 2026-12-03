/* ============================================================
   CSM 2K23-27 | accounts.js
   Batch Accounts Database & Authentication Handler
   (Universal UMD format: works on file://, http://, and node)
   ============================================================ */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.CSM_AUTH = factory();
  }
})(typeof window !== 'undefined' ? window : this, function () {

  var BATCH_ACCOUNTS = [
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

    /* ---- Lateral entry : 24335A42xx ---- */
    { no: 67, regd: "24335A4201", roll: "L01", name: "DARAPU VARSHINI",        shortName: "Varshini.d",   password: "l1-CSM_23" },
    { no: 68, regd: "24335A4202", roll: "L02", name: "ITHEMSETTI MYTHRI",       shortName: "Mythri.i",     password: "l2-CSM_23" },
    { no: 69, regd: "24335A4203", roll: "L03", name: "KOYYANA SAIYASWANTH",     shortName: "yaswanth.k",   password: "l3-CSM_23" },
    { no: 70, regd: "24335A4204", roll: "L04", name: "LOTLA MONIKA BEDI",       shortName: "Monika.l",     password: "l4-CSM_23" },
    { no: 71, regd: "24335A4205", roll: "L05", name: "SUTTI SOWMYA",            shortName: "Sowmya.s",     password: "l5-CSM_23" },
    { no: 72, regd: "24335A4206", roll: "L06", name: "CHUKKALA YASWANTH SAI",   shortName: "Yaswanth.ch",  password: "l6-CSM_23" }
  ];

  function clean(str) {
    return (str || '')
      .toString()
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]/g, '');
  }

  function checkPassword(inputPass, expectedPass) {
    var inNorm = clean(inputPass);
    var expNorm = clean(expectedPass);

    if (inNorm === expNorm) return true;

    // Handle lateral entry variants (e.g. l1, L1, 11, 01)
    if (expNorm.startsWith('l') && inNorm.replace(/^1/, 'l') === expNorm) return true;
    if (expNorm.startsWith('l') && inNorm.replace(/^0/, 'l') === expNorm) return true;
    if (inNorm.replace(/^11/, 'l1') === expNorm) return true;

    return false;
  }

  var ADMIN_REGD_NUMBERS = ['23331A4205', '23331A4224'];

  function isAdminUser(userOrRegd) {
    if (!userOrRegd) return false;
    var regd = typeof userOrRegd === 'string' ? userOrRegd : userOrRegd.regd;
    return ADMIN_REGD_NUMBERS.indexOf(regd) !== -1;
  }

  var CUSTOM_ACCOUNTS_KEY = 'csm_custom_accounts';

  function getCustomAccounts() {
    try {
      var raw = localStorage.getItem(CUSTOM_ACCOUNTS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function getEffectiveAccounts() {
    var custom = getCustomAccounts();
    return BATCH_ACCOUNTS.map(function(acc) {
      if (custom[acc.regd]) {
        return Object.assign({}, acc, custom[acc.regd]);
      }
      return acc;
    });
  }

  function updateAccount(regd, updates) {
    if (!regd || !updates) return false;
    var custom = getCustomAccounts();
    custom[regd] = Object.assign({}, custom[regd] || {}, updates);
    try {
      localStorage.setItem(CUSTOM_ACCOUNTS_KEY, JSON.stringify(custom));
    } catch (e) {
      console.warn('Failed to save custom account', e);
    }

    var current = getSessionUser();
    if (current && current.regd === regd) {
      var updatedUser = Object.assign({}, current, updates);
      setSessionUser(updatedUser);
    }
    return true;
  }

  function authenticateUser(userIdentifier, password) {
    if (!userIdentifier || !password) return null;

    var userClean = clean(userIdentifier);
    if (!userClean) return null;

    var effectiveList = getEffectiveAccounts();

    // Find account by matching regd, shortName, name, or roll number
    var account = null;

    for (var i = 0; i < effectiveList.length; i++) {
      var acc = effectiveList[i];
      var accRegdClean = clean(acc.regd);
      var accShortClean = clean(acc.shortName);
      var accNameClean = clean(acc.name);
      var accRollClean = clean(acc.roll);

      if (
        accRegdClean === userClean ||
        accShortClean === userClean ||
        accNameClean === userClean ||
        accRollClean === userClean ||
        // If user typed last 2 digits like "24"
        (userClean.length === 2 && acc.regd.slice(-2) === userClean) ||
        // If user typed roll number without leading zero like "4" -> matches "04"
        (parseInt(userClean, 10) > 0 && parseInt(userClean, 10) === parseInt(acc.roll, 10)) ||
        // Check partial string if longer than 3 chars
        (userClean.length >= 4 && (accRegdClean.indexOf(userClean) !== -1 || accNameClean.indexOf(userClean) !== -1))
      ) {
        account = acc;
        break;
      }
    }

    if (!account) return null;

    if (checkPassword(password, account.password)) {
      return account;
    }

    return null;
  }

  var AUTH_STORAGE_KEY = 'csm_batch_session_user';

  function getSessionUser() {
    try {
      var raw = localStorage.getItem(AUTH_STORAGE_KEY) || sessionStorage.getItem(AUTH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function setSessionUser(user, remember) {
    try {
      var serialized = JSON.stringify(user);
      if (remember !== false) {
        localStorage.setItem(AUTH_STORAGE_KEY, serialized);
      }
      sessionStorage.setItem(AUTH_STORAGE_KEY, serialized);
    } catch (e) {
      console.warn('Storage write failed', e);
    }
  }

  function clearSessionUser() {
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } catch (e) {}
  }

  return {
    BATCH_ACCOUNTS: BATCH_ACCOUNTS,
    authenticateUser: authenticateUser,
    getSessionUser: getSessionUser,
    setSessionUser: setSessionUser,
    clearSessionUser: clearSessionUser,
    updateAccount: updateAccount,
    getCustomAccounts: getCustomAccounts,
    getEffectiveAccounts: getEffectiveAccounts,
    ADMIN_REGD_NUMBERS: ADMIN_REGD_NUMBERS,
    isAdminUser: isAdminUser
  };
});
