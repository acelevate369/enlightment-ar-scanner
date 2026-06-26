import { targets } from './data.js';
import { MindARThree } from 'https://cdn.jsdelivr.net/npm/mind-ar@1.2.5/dist/mindar-image-three.prod.js';
import targetMindUrl from './assets/targets.mind?url';
import './style.css';

//dom refs
const startScreen = document.getElementById('start-screen');
const btnStart = document.getElementById('btn-start');
const statusText = document.getElementById('status-text');
const scannedCount = document.getElementById('scanned-count');
const popupOverlay = document.getElementById('popup-overlay');
const popupIcon = document.getElementById('popup-icon');
const popupTitle = document.getElementById('popup-title');
const popupDesc = document.getElementById('popup-desc');
const popupCode = document.getElementById('popup-code');
const popupClose = document.getElementById('popup-close');
const archiveOverlay = document.getElementById('archive-overlay');
const archiveList = document.getElementById('archive-list');
const archiveEmpty = document.getElementById('archive-empty');
const archiveClose = document.getElementById('archive-close');
const btnArchive = document.getElementById('btn-archive');
const toast = document.getElementById('toast');

//archive storage
const STORAGE_KEY = 'enlightment_archive';

function loadArchive() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
}

function saveArchive(arr) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}

function addToArchive(id) {
  let arch = loadArchive();
  if (!arch.includes(id)) {
    arch.push(id);
    saveArchive(arch);
  }
}

function isScanned(id) {
  return loadArchive().includes(id);
}

function updateCount() {
  scannedCount.textContent = loadArchive().length + ' / 5';
}

//toast
let toastTimer = null;
function showToast(msg) {
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.className = 'show';
  toastTimer = setTimeout(() => {
    toast.className = 'hide';
    setTimeout(() => { toast.className = 'hidden'; }, 350);
  }, 1800);
}

//popup handler
let popupOpen = false;
function showPopup(targetId) {
  if (popupOpen) return;
  let t = targets.find(x => x.id === targetId);
  if (!t) return;

  let isNew = !isScanned(targetId);
  addToArchive(targetId);
  updateCount();

  popupIcon.innerHTML = t.icon;
  popupTitle.textContent = t.name;
  popupDesc.textContent = t.desc;
  popupCode.textContent = t.code;

  popupOverlay.classList.remove('hidden');
  popupOpen = true;

  if (isNew) showToast('>> New symbol discovered!');
}

function hidePopup() {
  popupOverlay.classList.add('hidden');
  popupOpen = false;
}

popupClose.addEventListener('click', hidePopup);
popupOverlay.addEventListener('click', (e) => {
  if (e.target === popupOverlay) hidePopup();
});

//archive panel
function openArchive() {
  let arch = loadArchive();
  archiveList.innerHTML = '';

  if (arch.length === 0) {
    archiveEmpty.classList.remove('hidden');
  } else {
    archiveEmpty.classList.add('hidden');
    arch.forEach(id => {
      let t = targets.find(x => x.id === id);
      if (!t) return;
      let el = document.createElement('div');
      el.className = 'archive-entry';

      let icon = document.createElement('span');
      icon.className = 'ae-icon';
      icon.innerHTML = t.icon;

      let info = document.createElement('div');
      info.className = 'ae-info';
      let name = document.createElement('div');
      name.className = 'ae-name';
      name.textContent = t.name;
      let hint = document.createElement('div');
      hint.className = 'ae-hint';
      hint.textContent = t.desc.slice(0, 40) + '...';
      info.appendChild(name);
      info.appendChild(hint);

      let badge = document.createElement('span');
      badge.className = 'ae-badge';
      badge.textContent = '▶';

      el.appendChild(icon);
      el.appendChild(info);
      el.appendChild(badge);

      el.addEventListener('click', () => {
        closeArchive();
        setTimeout(() => showPopup(id), 200);
      });
      archiveList.appendChild(el);
    });
  }

  archiveOverlay.classList.remove('hidden');
}

function closeArchive() {
  archiveOverlay.classList.add('hidden');
}

btnArchive.addEventListener('click', openArchive);
archiveClose.addEventListener('click', closeArchive);
archiveOverlay.addEventListener('click', (e) => {
  if (e.target === archiveOverlay) closeArchive();
});

//keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hidePopup();
    closeArchive();
  }
});


// MAPPING TARGETS
const targetMapping = {
  0: 'decision',
  1: 'fullcode',
  2: 'data',
  3: 'process',
  4: 'terminator'
};

// ==========================================
// MIND AR ENGINE (Pure JS Module)
// ==========================================
async function initAR() {
  statusText.textContent = 'Starting AR Engine...';
  
  try {
    const mindarThree = new MindARThree({
      container: document.getElementById('scanner-area'),
      imageTargetSrc: targetMindUrl,
      filterMinCF: 0.0001,
      filterBeta: 0.001
    });

    const { renderer, scene, camera } = mindarThree;

    // Attach anchors to listen for target discovery
    for (let i = 0; i <= 4; i++) {
      const anchor = mindarThree.addAnchor(i);
      anchor.onTargetFound = () => {
        if (!popupOpen) {
          showPopup(targetMapping[i]);
        }
      };
    }

    // Start engine
    await mindarThree.start();
    
    renderer.setAnimationLoop(() => {
      renderer.render(scene, camera);
    });
    
    statusText.textContent = 'Scanning active';
    
  } catch(err) {
    statusText.textContent = 'AR init failed. Refresh?';
    console.error(err);
  }
}

updateCount();

// Browser camera access strictly requires user gesture
btnStart.addEventListener('click', () => {
  startScreen.classList.add('hidden');
  initAR();
});
