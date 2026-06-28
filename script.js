var currentPage = 1;
var TOTAL_PAGES = 29;

function goTo(n) {
  if (n < 1 || n > TOTAL_PAGES) return;
  document.querySelectorAll('.page').forEach(function(p){ p.classList.remove('active'); });
  var target = document.getElementById('page-' + n);
  if (target) {
    target.classList.add('active');
    currentPage = n;
    document.getElementById('pageProgress').textContent = 'Halaman ' + n + ' / ' + TOTAL_PAGES;
  }
  if (LAB_STEP_PAGES[n]) {
    initLabStep(LAB_STEP_PAGES[n]);
  }
}
function nextPage() { goTo(currentPage + 1); }
function prevPage() { goTo(currentPage - 1); }
document.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextPage();
  if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   prevPage();
});

function menuClick(e) { setTimeout(function(){ goTo(2); }, 180); }

/* =========================================================================
   LAB STEP DRAG & DROP — Halaman 15-19 (Pemotongan, Fiksasi, Pencucian,
   Hidrolisis, Pencucian kembali)

   PERBAIKAN UTAMA:
   Sebelumnya satu kali drop/klik di area kerja langsung menandai SELURUH
   langkah selesai, tidak peduli alat/bahan apa yang diseret. Sekarang
   setiap halaman punya `sequence`: daftar alat/bahan yang WAJIB diseret
   satu per satu, sesuai urutan. Item yang salah atau belum waktunya akan
   ditolak (area kerja "shake" + pesan), dan tombol LANJUT hanya aktif
   setelah seluruh urutan pada halaman tersebut selesai dengan benar.
   ========================================================================= */

var LAB_STEP_PAGES = { 15: 'dz15', 16: 'dz16', 17: 'dz17', 18: 'dz18', 19: 'dz19' };

var LAB_STEPS = {
  dz15: {
    sequence: ['bawang', 'silet'],
    flowPrefix: 'flowcell15-',
    statusId: 'status15',
    nextBtn: 'btn15next',
    items: {
      bawang: { label: '🧅 Bawang Merah', icon: '🧅' },
      silet:  { label: '🔪 Silet', icon: '🔪' },
      pinset: { decorative: true },
      kaca:   { decorative: true },
      tisu:   { decorative: true }
    },
    placedHTML: function(code) {
      return '<div style="font-size:2.2rem;">' + LAB_STEPS.dz15.items[code].icon + '</div><p style="font-size:0.78rem;color:#093766;font-weight:bold;">' + LAB_STEPS.dz15.items[code].label + ' ditempatkan</p>';
    },
    resultHTML: '<div style="font-size:2.5rem;margin-bottom:8px;">🔪🧅</div><p style="font-size:0.85rem;color:#093766;font-weight:bold;">Pemotongan ujung akar (±1-2mm)</p><p style="font-size:0.75rem;color:#00acc1;margin-top:5px;">✅ Langkah selesai!</p>'
  },
  dz16: {
    sequence: ['gelas', 'akar', 'timer'],
    flowPrefix: 'flowcell16-',
    statusId: 'status16',
    nextBtn: 'btn16next',
    items: {
      gelas: { label: '🥛 Gelas Beker', icon: '🥛' },
      akar:  { label: '🌾 Ujung Akar', icon: '🌾' },
      timer: { label: '⏱️ Timer', icon: '⏱️', startsTimer: true, seconds: 600, demoTicks: 5 },
      hcl:    { decorative: true },
      pipet:  { decorative: true },
      tisu:   { decorative: true }
    },
    placedHTML: function(code) {
      return '<div style="font-size:2.2rem;">' + LAB_STEPS.dz16.items[code].icon + '</div><p style="font-size:0.78rem;color:#093766;font-weight:bold;">' + LAB_STEPS.dz16.items[code].label + ' ditempatkan</p>';
    },
    resultHTML: '<div style="font-size:2.5rem;margin-bottom:8px;">🥛🌾</div><p style="font-size:0.85rem;color:#093766;font-weight:bold;">Ujung akar berhasil direndam dalam HCl 1N</p><p style="font-size:0.75rem;color:#00acc1;margin-top:5px;">✅ Fiksasi selesai!</p>'
  },
  dz17: {
    sequence: ['gelas', 'aqua', 'akar'],
    flowPrefix: 'flowcell17-',
    statusId: 'status17',
    nextBtn: 'btn17next',
    items: {
      gelas: { label: '🥛 Gelas Beker', icon: '🥛' },
      aqua:  { label: '💧 Akuades', icon: '💧' },
      akar:  { label: '🌾 Ujung Akar', icon: '🌾' },
      pinset: { decorative: true },
      pipet:  { decorative: true },
      tisu:   { decorative: true }
    },
    placedHTML: function(code) {
      return '<div style="font-size:2.2rem;">' + LAB_STEPS.dz17.items[code].icon + '</div><p style="font-size:0.78rem;color:#093766;font-weight:bold;">' + LAB_STEPS.dz17.items[code].label + ' ditempatkan</p>';
    },
    resultHTML: '<div style="font-size:2.5rem;margin-bottom:8px;">🥛💧🔄</div><p style="font-size:0.85rem;color:#093766;font-weight:bold;">Pencucian dengan akuades 2-3 kali</p><p style="font-size:0.75rem;color:#00acc1;margin-top:5px;">✅ Selesai!</p>'
  },
  dz18: {
    sequence: ['hcl', 'hot', 'akar', 'timer'],
    flowPrefix: 'flowcell18-',
    statusId: 'status18',
    nextBtn: 'btn18next',
    items: {
      hcl:   { label: '🧪 HCl 1N', icon: '🧪' },
      hot:   { label: '🎛️ Hotplate', icon: '🎛️' },
      akar:  { label: '🌾 Ujung Akar', icon: '🌾' },
      timer: { label: '⏱️ Timer', icon: '⏱️', startsTimer: true, seconds: 420, demoTicks: 5 },
      gelas:  { decorative: true },
      glove:  { decorative: true }
    },
    placedHTML: function(code) {
      return '<div style="font-size:2.2rem;">' + LAB_STEPS.dz18.items[code].icon + '</div><p style="font-size:0.78rem;color:#093766;font-weight:bold;">' + LAB_STEPS.dz18.items[code].label + ' ditempatkan</p>';
    },
    resultHTML: '<div style="font-size:2.5rem;margin-bottom:8px;">🔥🧪🌾</div><p style="font-size:0.85rem;color:#093766;font-weight:bold;">Hidrolisis HCl panas ±60°C selesai</p><p style="font-size:0.75rem;color:#00acc1;margin-top:5px;">✅ Selesai!</p>'
  },
  dz19: {
    sequence: ['gelas', 'aqua', 'akar'],
    flowPrefix: 'flowcell19-',
    statusId: 'status19',
    nextBtn: 'btn19next',
    items: {
      gelas: { label: '🥛 Gelas Beker', icon: '🥛' },
      aqua:  { label: '💧 Akuades', icon: '💧' },
      akar:  { label: '🌾 Ujung Akar', icon: '🌾' },
      pinset: { decorative: true },
      semprot:{ decorative: true },
      tisu:   { decorative: true }
    },
    placedHTML: function(code) {
      return '<div style="font-size:2.2rem;">' + LAB_STEPS.dz19.items[code].icon + '</div><p style="font-size:0.78rem;color:#093766;font-weight:bold;">' + LAB_STEPS.dz19.items[code].label + ' ditempatkan</p>';
    },
    resultHTML: '<div style="font-size:2.5rem;margin-bottom:8px;">🔄💧</div><p style="font-size:0.85rem;color:#093766;font-weight:bold;">Pencucian kembali selesai!</p><p style="font-size:0.75rem;color:#00acc1;margin-top:5px;">✅ Selesai!</p>'
  }
};

var labState = {};

function initLabStep(dzId) {
  var cfg = LAB_STEPS[dzId];
  var dzEl = document.getElementById(dzId);
  if (!cfg || !dzEl) return;

  labState[dzId] = { idx: 0, busy: false };

  var page = dzEl.closest('.page');
  if (!page) return;

  Object.keys(cfg.items).forEach(function (code) {
    var def = cfg.items[code];
    var el = page.querySelector('[data-item="' + code + '"]');
    if (!el) return;
    el.classList.remove('current', 'pending', 'done', 'locked');
    el.onclick = null;
    if (def.decorative) {
      el.classList.add('locked');
      el.removeAttribute('draggable');
    } else {
      el.setAttribute('draggable', 'true');
      el.classList.add('pending');
      el.onclick = (function (itemCode) {
        return function () { tryPlaceItem(dzId, itemCode); };
      })(code);
    }
  });

  // reset flow-cell highlight
  var i = 1, fc;
  while ((fc = document.getElementById(cfg.flowPrefix + i))) {
    fc.classList.remove('done');
    i++;
  }

  // reset drop zone
  dzEl.classList.remove('dragover', 'shake');
  var dzPlaceholder = dzEl.querySelector('.dz-icon');
  dzEl.innerHTML = '<div class="dz-icon">📥</div><p>Drag atau klik item yang sesuai ke sini</p>';

  var btn = document.getElementById(cfg.nextBtn);
  if (btn) btn.disabled = true;

  highlightCurrent(dzId);
  updateStatus(dzId);
}

function highlightCurrent(dzId) {
  var cfg = LAB_STEPS[dzId];
  var st = labState[dzId];
  var dzEl = document.getElementById(dzId);
  var page = dzEl && dzEl.closest('.page');
  if (!page || !st) return;

  Object.keys(cfg.items).forEach(function (code) {
    if (cfg.items[code].decorative) return;
    var el = page.querySelector('[data-item="' + code + '"]');
    if (el) el.classList.remove('current');
  });

  var nextCode = cfg.sequence[st.idx];
  if (nextCode) {
    var el = page.querySelector('[data-item="' + nextCode + '"]');
    if (el) {
      el.classList.remove('pending');
      el.classList.add('current');
    }
  }
}

function updateStatus(dzId) {
  var cfg = LAB_STEPS[dzId];
  var st = labState[dzId];
  var statusEl = document.getElementById(cfg.statusId);
  if (!statusEl || !st) return;
  if (st.idx < cfg.sequence.length) {
    var nextCode = cfg.sequence[st.idx];
    var label = (cfg.items[nextCode] || {}).label || nextCode;
    statusEl.innerHTML = 'Langkah saat ini: <strong>seret ' + label + ' ke area kerja</strong>';
  } else {
    statusEl.innerHTML = '✅ <strong>Semua langkah selesai! Tekan LANJUT.</strong>';
  }
}

function rejectDrop(dzId) {
  var cfg = LAB_STEPS[dzId];
  var st = labState[dzId];
  var dzEl = document.getElementById(dzId);
  if (!dzEl || !cfg || !st) return;

  dzEl.classList.add('shake');
  setTimeout(function () { dzEl.classList.remove('shake'); }, 450);

  var nextCode = cfg.sequence[st.idx];
  var nextLabel = (cfg.items[nextCode] || {}).label || nextCode;

  var existingHint = dzEl.querySelector('.dz-hint-error');
  if (existingHint) existingHint.remove();

  var hint = document.createElement('div');
  hint.className = 'dz-hint-error';
  hint.style.cssText = 'color:#c62828;font-size:0.75rem;font-weight:bold;margin-top:8px;text-align:center;';
  hint.textContent = '❌ Belum saatnya item itu. Seret dulu: ' + nextLabel;
  dzEl.appendChild(hint);
  setTimeout(function () { if (hint.parentNode) hint.parentNode.removeChild(hint); }, 1800);
}

function tryPlaceItem(dzId, code) {
  var cfg = LAB_STEPS[dzId];
  var st = labState[dzId];
  if (!cfg || !st || st.busy) return;
  if (st.idx >= cfg.sequence.length) return; // sudah selesai semua

  var expected = cfg.sequence[st.idx];
  if (code !== expected) {
    rejectDrop(dzId);
    return;
  }

  var dzEl = document.getElementById(dzId);
  var page = dzEl.closest('.page');
  var el = page.querySelector('[data-item="' + code + '"]');
  if (el) {
    el.classList.remove('current');
    el.classList.add('done');
    el.onclick = null;
    el.removeAttribute('draggable');
  }

  var fc = document.getElementById(cfg.flowPrefix + (st.idx + 1));
  if (fc) fc.classList.add('done');

  st.idx++;
  var def = cfg.items[code] || {};

  if (def.startsTimer) {
    st.busy = true;
    var mm = Math.floor(def.seconds / 60), ss = def.seconds % 60;
    dzEl.innerHTML =
      '<div style="font-size:2.2rem;">' + def.icon + '</div>' +
      '<p style="font-size:0.78rem;color:#093766;font-weight:bold;">' + def.label + ' ditempatkan</p>' +
      '<div style="background:#e3f2fd;border-radius:8px;padding:8px 16px;margin-top:8px;">' +
      '<div id="' + dzId + '-timer" style="font-size:1.6rem;font-weight:bold;color:#0288d1;">' + mm + ':' + (ss < 10 ? '0' : '') + ss + '</div>' +
      '<p style="font-size:0.7rem;color:#78909c;">Sedang berjalan…</p></div>';
    updateStatus(dzId);
    startTimer(dzId + '-timer', def.seconds, def.demoTicks || 5, function () {
      st.busy = false;
      finishSequence(dzId);
    });
  } else if (st.idx < cfg.sequence.length) {
    dzEl.innerHTML = cfg.placedHTML(code);
    highlightCurrent(dzId);
    updateStatus(dzId);
  } else {
    finishSequence(dzId);
  }
}

function finishSequence(dzId) {
  var cfg = LAB_STEPS[dzId];
  var dzEl = document.getElementById(dzId);
  if (dzEl) dzEl.innerHTML = cfg.resultHTML;
  updateStatus(dzId);
  var btn = document.getElementById(cfg.nextBtn);
  if (btn) btn.disabled = false;
}

function handleDropOn(dzId, e) {
  if (e) e.preventDefault();
  var dzEl = document.getElementById(dzId);
  if (dzEl) dzEl.classList.remove('dragover');
  var code = (e && e.dataTransfer) ? e.dataTransfer.getData('text') : '';
  if (!code) return;
  tryPlaceItem(dzId, code);
}

function handleDrop15(e) { handleDropOn('dz15', e); }
function handleDrop16(e) { handleDropOn('dz16', e); }
function handleDropSequence(dzId, e) { handleDropOn(dzId, e); }

function startTimer(elId, totalSeconds, demoTicks, onDone) {
  var s = totalSeconds, ticksLeft = demoTicks;
  var el = document.getElementById(elId);
  if (!el) { if (onDone) onDone(); return; }
  var step = Math.max(1, Math.round(totalSeconds / demoTicks));
  var iv = setInterval(function () {
    ticksLeft--;
    s = Math.max(0, s - step);
    var m = Math.floor(s / 60), sec = s % 60;
    el.textContent = m + ':' + (sec < 10 ? '0' : '') + sec;
    if (ticksLeft <= 0) {
      clearInterval(iv);
      el.textContent = '⏰ Selesai!';
      el.style.color = '#2e7d32';
      if (onDone) onDone();
    }
  }, 1000);
}

/* =========================================================================
   HALAMAN 20 — PEWARNAAN (asetokarmin)
   ========================================================================= */
var stainDone = false;
function doStaining() {
  if (stainDone) return;
  stainDone = true;
  document.getElementById('stain20').style.width = '100%';
  document.getElementById('specimen20').style.background = '#e57373';
  document.getElementById('inst20-2').style.color = '#2e7d32';
  document.getElementById('inst20-2').style.fontWeight = 'bold';
  document.getElementById('inst20-3').style.color = '#0288d1';
  document.getElementById('pipetteBtn').textContent = '✅ Asetokarmin Diteteskan!';
  document.getElementById('pipetteBtn').style.background = '#2e7d32';
  document.getElementById('timerDisplay20').style.display = 'block';
  var t = 10, tc = document.getElementById('timerCount');
  var iv = setInterval(function () {
    t--;
    tc.textContent = (t < 10 ? '0' : '') + t + ':00';
    if (t <= 0) {
      clearInterval(iv);
      tc.textContent = '✅ Selesai!';
      tc.style.color = '#2e7d32';
      document.getElementById('btn20next').disabled = false;
    }
  }, 500);
}

/* =========================================================================
   HALAMAN 21 — PEMOTONGAN MERISTEM
   ========================================================================= */
var seq21 = ['akar21', 'slide21', 'silet21']; // Urutan item yang benar
var idx21 = 0; // Melacak indeks saat ini
var res21_text = [
  '🌱 Ujung akar diambil', 
  '🪟 Diletakkan di kaca objek', 
  '⚔️ Meristem dipotong (±1mm)'
];

function handleDrop21(e) { 
  if (e) e.preventDefault(); 
  if (idx21 >= seq21.length) return; 

  var code = (e && e.dataTransfer) ? e.dataTransfer.getData('text') : '';
  
  // Validasi: Jika item yang di-drag salah atau belum waktunya
  if (code !== seq21[idx21]) {
    var dz = document.getElementById('dz21');
    // Efek visual menolak item (shake)
    dz.style.animation = 'dz-shake 0.45s ease';
    dz.style.borderColor = '#e53935';
    dz.style.backgroundColor = '#fff0ef';
    setTimeout(function(){ 
        dz.style.animation = ''; dz.style.borderColor = ''; dz.style.backgroundColor = '';
    }, 450);
    return;
  }

  // Jika item valid
  var el = document.getElementById('stage21-result');
  var ph = document.getElementById('dz21-placeholder');
  var sim = document.getElementById('sim21');
  if (ph) ph.style.display = 'none';
  if (sim) sim.style.display = 'flex';
  
  // Tambahkan teks hasil simulasi
  el.innerHTML = (el.innerHTML ? el.innerHTML + '<br>' : '') + res21_text[idx21];
  
  // Berikan efek transparan pada item yang sudah berhasil diletakkan
  var draggedMap = {'akar21': 'i21-akar', 'slide21': 'i21-slide', 'silet21': 'i21-silet'};
  var draggedEl = document.getElementById(draggedMap[code]);
  if (draggedEl) {
    draggedEl.classList.add('done');
    draggedEl.setAttribute('draggable', 'false');
  }

  // Update indikator langkah (kiri)
  var currentStepDOM = document.getElementById('s21-' + (idx21 + 1));
  if (currentStepDOM) { 
    currentStepDOM.classList.remove('active'); 
    currentStepDOM.classList.add('complete'); 
  }

  idx21++;

  // Siapkan item dan langkah berikutnya
  if (idx21 < seq21.length) { 
    var nextStepDOM = document.getElementById('s21-' + (idx21 + 1));
    if (nextStepDOM) nextStepDOM.classList.add('active');
    
    // Buka kunci (unlock) item selanjutnya di inventori
    var nextEl = document.getElementById(draggedMap[seq21[idx21]]);
    if (nextEl) {
        nextEl.classList.remove('locked');
        nextEl.setAttribute('draggable', 'true');
    }
  } else {
    // Semua langkah selesai
    var finalStepDOM = document.getElementById('s21-4'); 
    if (finalStepDOM) { 
      finalStepDOM.classList.add('active'); 
      finalStepDOM.classList.add('complete'); 
    }
    el.innerHTML += '<br><br><span style="color:#00acc1;font-weight:bold;">✅ Langkah Selesai!</span>';
    document.getElementById('btn21next').disabled = false;
  }
}


/* =========================================================================
   HALAMAN 22 — SQUASH
   ========================================================================= */
var seq22 = ['slide22', 'mer22', 'aseto22', 'cover22', 'pencil22'];
var idx22 = 0;
var res22_text = [
  '🪟 Kaca objek diletakkan',
  '🥩 Meristem diletakkan di atas kaca',
  '🧪 Asetokarmin diteteskan',
  '⬜ Ditutup dengan kaca penutup',
  '✏️ Ditekan perlahan (Squash)'
];

// Mapping kapan checkmark langkah (di sebelah kiri) harus berubah selesai
// Drop slide (0) belum mengubah langkah 1. Drop meristem (1) baru mengubah langkah 1.
var sideStepMap22 = [0, 1, 2, 3, 4]; 

function handleDrop22(e) { 
  if (e) e.preventDefault(); 
  if (idx22 >= seq22.length) return; 

  var code = (e && e.dataTransfer) ? e.dataTransfer.getData('text') : '';
  
  if (code !== seq22[idx22]) {
    var dz = document.getElementById('dz22');
    dz.style.animation = 'dz-shake 0.45s ease';
    dz.style.borderColor = '#e53935';
    dz.style.backgroundColor = '#fff0ef';
    setTimeout(function(){ 
        dz.style.animation = ''; dz.style.borderColor = ''; dz.style.backgroundColor = '';
    }, 450);
    return;
  }

  var el = document.getElementById('stage22-result');
  var ph = document.getElementById('dz22-placeholder');
  var sim = document.getElementById('sim22');
  if (ph) ph.style.display = 'none';
  if (sim) sim.style.display = 'flex';

  el.innerHTML = (el.innerHTML ? el.innerHTML + '<br>' : '') + res22_text[idx22];

  var draggedMap = {
    'slide22': 'i22-slide', 'mer22': 'i22-meristem', 
    'aseto22': 'i22-aseto', 'cover22': 'i22-cover', 'pencil22': 'i22-pencil'
  };
  var draggedEl = document.getElementById(draggedMap[code]);
  if (draggedEl) {
    draggedEl.classList.add('done');
    draggedEl.setAttribute('draggable', 'false');
  }

  var stepToComplete = sideStepMap22[idx22];
  if (stepToComplete > 0) {
     var currentStepDOM = document.getElementById('s22-' + stepToComplete);
     if (currentStepDOM) {
       currentStepDOM.classList.remove('active');
       currentStepDOM.classList.add('complete');
     }
     var nextStepDOM = document.getElementById('s22-' + (stepToComplete + 1));
     if (nextStepDOM && stepToComplete < 4) {
       nextStepDOM.classList.add('active');
     }
  }

  idx22++;

  if (idx22 < seq22.length) {
     var nextEl = document.getElementById(draggedMap[seq22[idx22]]);
     if (nextEl) {
         nextEl.classList.remove('locked');
         nextEl.setAttribute('draggable', 'true');
     }
  } else {
     var finalStepDOM = document.getElementById('s22-5');
     if (finalStepDOM) {
       finalStepDOM.classList.add('active');
       finalStepDOM.classList.add('complete');
     }
     el.innerHTML += '<br><br><span style="color:#00acc1;font-weight:bold;">✅ Squash Selesai!</span>';
     document.getElementById('btn22next').disabled = false;
  }
}

/* =========================================================================
   HALAMAN 23 — PENGAMATAN MIKROSKOP
   ========================================================================= */
var hasSpecimen23 = false, lampOn = false, coarseDone = false, fineDone = false;
function placePreparat() {
  if (hasSpecimen23) return;
  hasSpecimen23 = true;
  document.getElementById('dz23-hint').style.display = 'none';
  var lv = document.getElementById('lens-view');
  lv.style.display = 'flex';
  document.getElementById('preparat-token').style.opacity = '0.3';
  document.getElementById('preparat-token').setAttribute('draggable', 'false');
  setStep23(1);
  document.getElementById('btn-lampu').style.opacity = '1';
}
function toggleLamp() {
  if (!hasSpecimen23) return;
  lampOn = !lampOn;
  var lv = document.getElementById('lens-view');
  if (lampOn) { lv.style.background = 'radial-gradient(circle at 50% 50%,#e8f5e9 30%,#c8e6c9 60%,#a5d6a7 100%)'; document.getElementById('knob-coarse').style.opacity = '1'; setStep23(2); }
  else { lv.style.background = '#1a237e'; document.getElementById('knob-coarse').style.opacity = '0.4'; }
}
function clickCoarse() {
  if (!lampOn || coarseDone) return;
  coarseDone = true;
  document.getElementById('lens-blur').style.background = 'rgba(0,0,0,.35)';
  document.getElementById('knob-fine').style.opacity = '1';
  document.getElementById('knob-coarse').style.opacity = '0.5';
}
function clickFine() {
  if (!coarseDone || fineDone) return;
  fineDone = true;
  document.getElementById('lens-blur').style.background = 'transparent';
  var cv = document.getElementById('cells-view'); cv.innerHTML = '';
  for (var i = 0; i < 16; i++) { var d = document.createElement('div'); d.style.cssText = 'border-radius:50%;background:radial-gradient(circle,#e57373,#c62828);border:1px solid #7f0000;'; cv.appendChild(d); }
  cv.style.opacity = '1';
  document.getElementById('btn23-100').disabled = false;
  document.getElementById('btn23-400').disabled = false;
  document.getElementById('btn23-100').style.background = '#0288d1';
  document.getElementById('btn23-100').style.color = 'white';
  document.getElementById('knob-fine').style.opacity = '0.5';
  setStep23(3);
}
function setMag100() {
  if (!fineDone) return;
  document.getElementById('cells-view').style.gridTemplateColumns = 'repeat(4,1fr)';
  document.getElementById('mag-label').textContent = '100x';
  document.getElementById('btn23-100').style.background = '#0288d1'; document.getElementById('btn23-100').style.color = 'white';
  document.getElementById('btn23-400').style.background = '#f0f7fc'; document.getElementById('btn23-400').style.color = '#0288d1';
  setStep23(3);
}
function setMag400() {
  if (!fineDone) return;
  document.getElementById('cells-view').style.gridTemplateColumns = 'repeat(2,1fr)';
  document.getElementById('mag-label').textContent = '400x';
  document.getElementById('btn23-400').style.background = '#0288d1'; document.getElementById('btn23-400').style.color = 'white';
  document.getElementById('btn23-100').style.background = '#f0f7fc'; document.getElementById('btn23-100').style.color = '#0288d1';
  setStep23(4);
  document.getElementById('btn23next').disabled = false;
}
function setStep23(n) {
  for (var i = 1; i <= 4; i++) {
    var el = document.getElementById('step23-' + i);
    if (el) { el.style.color = (i === n) ? '#0288d1' : '#78909c'; el.style.fontWeight = (i === n) ? 'bold' : 'normal'; }
  }
}

/* =========================================================================
   QUIZ
   ========================================================================= */
function makeAnswerFn(correct, resultId, optsId) {
  var answered = false;
  return function (choice) {
    if (answered) return;
    answered = true;
    var opts = document.querySelectorAll('#' + optsId + ' .option-btn');
    opts.forEach(function (btn) {
      btn.disabled = true;
      var btnChoice = btn.textContent.trim()[0];
      if (btnChoice === correct) btn.classList.add('correct');
      else if (btnChoice === choice) btn.classList.add('wrong');
    });
    var res = document.getElementById(resultId);
    res.innerHTML = choice === correct ? '<span style="color:#2e7d32;font-weight:bold;">🎉 Benar!</span>' : '<span style="color:#c62828;font-weight:bold;">❌ Kurang tepat</span>';
  };
}
var answerQ25 = makeAnswerFn('B', 'result25', 'opts25');
var answerQ26 = makeAnswerFn('C', 'result26', 'opts26');
var answerQ27 = makeAnswerFn('C', 'result27', 'opts27');