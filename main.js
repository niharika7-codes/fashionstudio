import './style.css';
import { AtelierScene } from './scene/AtelierScene.js';
import {
  CATEGORIES,
  OUTFITS_BY_CATEGORY,
  GOWN_SWATCHES,
  ACCENT_SWATCHES,
  FABRIC_FINISHES,
  PATTERNS,
  ACCESSORIES,
  STORY_CHALLENGES,
  MYSTERY_THEMES,
  BATTLE_RIVALS,
  DEFAULT_FAMILY_MEMBERS,
  FAMILY_COORDINATED_PRESETS,
  STARTER_JOURNAL_ENTRIES,
  evaluateDesign,
  evaluateFamily,
} from './game/data.js';
import {
  renderProfileBar,
  renderMainMenu,
  renderDesignMode,
  renderFamilyMode,
  renderStoryMode,
  renderMysteryMode,
  renderBattleMode,
  renderJournalMode,
  renderRunwayScreen,
} from './ui/screens.js';

const JOURNAL_KEY = 'fashion_studio_journal_v2';
const PROFILE_KEY = 'fashion_studio_profile_v2';
const COLLECTIONS_KEY = 'fashion_studio_collections_v1';
const UNLOCKS_KEY = 'fashion_studio_unlocks_v1';
const FAMILY_KEY = 'fashion_studio_family_v1';

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage read error
  }
  return fallback;
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage write error
  }
}

function cloneLook(obj) {
  return {
    category: obj.category,
    outfit: obj.outfit,
    gownColor: obj.gownColor,
    accentColor: obj.accentColor,
    finish: obj.finish,
    pattern: obj.pattern,
    accessories: [...(obj.accessories || [])],
  };
}

const DEFAULT_LOOK = {
  category: 'women',
  outfit: 'ballgown',
  gownColor: '#ebc1ba',
  accentColor: '#e4c68e',
  finish: 'satin',
  pattern: 'solid',
  accessories: ['necklace', 'shoes'],
};

const state = {
  mode: 'menu', // 'menu' | 'design' | 'story' | 'mystery' | 'battle' | 'family' | 'journal' | 'runway'
  designTab: 'model',
  familyTab: 'model',
  mood: 'golden',
  camera: 'menu',

  // Single-character designer state
  ...cloneLook(DEFAULT_LOOK),
  currentFavourite: false,
  history: [cloneLook(DEFAULT_LOOK)],
  historyIndex: 0,

  // Independent 3-member Family Fashion state (persisted!)
  familyMembers: loadJSON(
    FAMILY_KEY,
    DEFAULT_FAMILY_MEMBERS.map((m) => ({ ...m, accessories: [...m.accessories] }))
  ),
  activeFamilyIndex: 0,

  // Journal, collections, unlocks & rewards (all persisted!)
  journal: loadJSON(JOURNAL_KEY, [...STARTER_JOURNAL_ENTRIES]),
  profile: loadJSON(PROFILE_KEY, { coins: 280, stars: 8 }),
  collections: loadJSON(COLLECTIONS_KEY, ['Signature Salon', 'Heritage Couture', 'Family Looks']),
  unlockedAccessories: loadJSON(UNLOCKS_KEY, []),
  journalFilter: 'all',
  draftTitle: '',
  draftCollection: 'Signature Salon',
  newCollectionName: '',

  activeBrief: null,
  lastMystery: null,
  boxOpening: false,
  lastScore: null,
  lastBattleResult: null,
  familyRunway: false,
};

const canvasRoot = document.getElementById('canvas-root');
const uiRoot = document.getElementById('ui-root');

const tooltip = document.createElement('div');
tooltip.className = 'hotspot-tooltip';
document.body.appendChild(tooltip);

const toast = document.createElement('div');
toast.className = 'toast';
document.body.appendChild(toast);

let toastTimer = null;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2500);
}

const scene = new AtelierScene(canvasRoot, {
  onHoverChange(label, x, y) {
    if (!label) {
      tooltip.classList.remove('is-visible');
      return;
    }
    tooltip.textContent = `Click to inspect · ${label}`;
    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
    tooltip.classList.add('is-visible');
  },
  onInteract({ label, cameraPreset }) {
    if (cameraPreset) state.camera = cameraPreset;
    showToast(`Viewing ${label}`);
    renderDockOnly();
  },
});

function currentTargetLook() {
  if (state.mode === 'family') {
    return state.familyMembers[state.activeFamilyIndex];
  }
  return state;
}

function pushHistory() {
  if (state.mode === 'family') return;
  const snap = cloneLook(state);
  state.history = state.history.slice(0, state.historyIndex + 1);
  state.history.push(snap);
  if (state.history.length > 25) state.history.shift();
  state.historyIndex = state.history.length - 1;
}

function sync3D() {
  if (state.mode === 'family' || state.familyRunway) {
    saveJSON(FAMILY_KEY, state.familyMembers);
    scene.showFamilyTrio(
      state.familyMembers,
      state.mode === 'family' ? state.activeFamilyIndex : -1
    );
  } else {
    scene.updateHeroLook(cloneLook(state));
  }
}

sync3D();

function renderDock() {
  const camButtons = [
    { id: 'studio', label: 'Salon' },
    { id: 'showcase', label: 'Showcase' },
    { id: 'designTable', label: 'Table' },
    { id: 'rack', label: 'Racks' },
    { id: 'shelves', label: 'Fabrics' },
    { id: 'mirror', label: 'Mirror' },
  ];
  const moods = [
    { id: 'golden', label: 'Golden' },
    { id: 'runway', label: 'Runway' },
    { id: 'candle', label: 'Evening' },
  ];

  return `
    <div class="atelier-dock" aria-label="Atelier Camera and Lighting Controls">
      ${camButtons
        .map(
          (b) => `
            <button
              class="dock-btn ${state.camera === b.id ? 'is-active' : ''}"
              data-action="camera"
              data-preset="${b.id}"
            >${b.label}</button>
          `
        )
        .join('')}
      <span class="dock-divider"></span>
      ${moods
        .map(
          (m) => `
            <button
              class="dock-btn ${state.mood === m.id ? 'is-active' : ''}"
              data-action="mood"
              data-mood="${m.id}"
            >${m.label}</button>
          `
        )
        .join('')}
    </div>
  `;
}

function renderDockOnly() {
  const existing = uiRoot.querySelector('.atelier-dock');
  if (existing) existing.outerHTML = renderDock();
}

function render() {
  let content = '';
  if (state.mode === 'menu') content = renderMainMenu();
  else if (state.mode === 'design') content = renderDesignMode(state);
  else if (state.mode === 'story') content = renderStoryMode();
  else if (state.mode === 'mystery') content = renderMysteryMode(state);
  else if (state.mode === 'battle') content = renderBattleMode();
  else if (state.mode === 'family') content = renderFamilyMode(state);
  else if (state.mode === 'journal') content = renderJournalMode(state);
  else if (state.mode === 'runway') content = renderRunwayScreen(state);

  uiRoot.innerHTML = renderProfileBar(state.profile, state.journal.length) + content + renderDock();
}

function openMode(mode) {
  state.mode = mode;
  scene.setRunwayActive(false);

  if (mode === 'design') {
    state.familyRunway = false;
    sync3D();
    state.camera = 'showcase';
    scene.setAutoRotate(false);
    scene.goToPreset('showcase');
  } else if (mode === 'family') {
    state.familyRunway = false;
    state.camera = 'family';
    scene.setAutoRotate(false);
    scene.showFamilyTrio(state.familyMembers, state.activeFamilyIndex);
    scene.goToPreset('family');
  } else if (mode === 'story') {
    state.familyRunway = false;
    sync3D();
    state.camera = 'studio';
    scene.setAutoRotate(false);
    scene.goToPreset('studio');
  } else if (mode === 'mystery') {
    state.familyRunway = false;
    state.camera = 'showcase';
    scene.setAutoRotate(false);
    scene.goToPreset('showcase');
  } else if (mode === 'battle') {
    state.familyRunway = false;
    const rival = BATTLE_RIVALS[0];
    scene.showBattleDuel(cloneLook(state), rival.look);
    state.camera = 'family';
    scene.setAutoRotate(false);
    scene.goToPreset('family');
  } else if (mode === 'journal') {
    state.familyRunway = false;
    sync3D();
    state.camera = 'designTable';
    scene.setAutoRotate(false);
    scene.goToPreset('designTable');
  }
  render();
}

function backToMenu() {
  state.mode = 'menu';
  state.camera = 'menu';
  state.familyRunway = false;
  state.activeBrief = null;
  scene.setRunwayActive(false);
  scene.setLightingMood('golden');
  state.mood = 'golden';
  scene.updateHeroLook(cloneLook(state));
  scene.setAutoRotate(true);
  scene.goToPreset('menu');
  render();
}

function saveCurrentLook(scoreOverride = null) {
  if (state.familyRunway) {
    saveFamilyLook(scoreOverride);
    return;
  }
  const title =
    state.draftTitle.trim() ||
    `${state.category.charAt(0).toUpperCase() + state.category.slice(1)} Look #${state.journal.length + 1}`;
  const computed = scoreOverride || evaluateDesign(cloneLook(state), state.activeBrief).total;
  const entry = {
    id: `look-${Date.now()}`,
    title,
    date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
    collection: state.draftCollection || 'Signature Salon',
    favourite: Boolean(state.currentFavourite),
    category: state.category,
    outfit: state.outfit,
    color: state.gownColor,
    accent: state.accentColor,
    finish: state.finish,
    pattern: state.pattern,
    accessories: [...state.accessories],
    score: computed,
    note: `${state.pattern} ${state.finish} · ${state.accessories.length} accessories`,
  };
  state.journal.unshift(entry);
  saveJSON(JOURNAL_KEY, state.journal);
  state.draftTitle = '';
  showToast(`Saved "${title}" (${computed}/100) to ${entry.collection}`);
  render();
}

function saveFamilyLook(scoreOverride = null) {
  const computed = scoreOverride || evaluateFamily(state.familyMembers).total;
  const entry = {
    id: `family-${Date.now()}`,
    title: `Family Capsule #${state.journal.filter((j) => j.isFamily).length + 1}`,
    date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
    collection: 'Family Looks',
    favourite: false,
    isFamily: true,
    familyMembers: state.familyMembers.map((m) => ({ ...m, accessories: [...m.accessories] })),
    color: state.familyMembers[0].gownColor,
    accent: state.familyMembers[0].accentColor,
    score: computed,
    note: `Adult 1 (${state.familyMembers[0].outfit}), Adult 2 (${state.familyMembers[1].outfit}), Child (${state.familyMembers[2].outfit})`,
  };
  state.journal.unshift(entry);
  saveJSON(JOURNAL_KEY, state.journal);
  saveJSON(FAMILY_KEY, state.familyMembers);
  showToast(`Saved Family Trio (${computed}/100) to Journal!`);
  render();
}

function launchRunway({ isFamily = false } = {}) {
  const evalResult = isFamily
    ? evaluateFamily(state.familyMembers)
    : evaluateDesign(cloneLook(state), state.activeBrief);
  state.lastScore = evalResult;
  state.lastBattleResult = null;
  state.familyRunway = isFamily;

  if (!isFamily && state.activeBrief?.kind === 'battle' && state.activeBrief.rival) {
    const rival = state.activeBrief.rival;
    const rivalScore = Math.max(68, Math.min(93, rival.baseScore + Math.floor(Math.random() * 5 - 2)));
    const won = evalResult.total >= rivalScore;
    if (won) evalResult.coins += 65;
    state.lastBattleResult = { rivalName: rival.name, rivalScore, won };
    scene.showBattleDuel(cloneLook(state), rival.look);
  } else if (isFamily) {
    scene.showFamilyTrio(state.familyMembers, -1);
  } else {
    scene.updateHeroLook(cloneLook(state));
  }

  state.profile.coins += evalResult.coins;
  state.profile.stars += evalResult.stars;
  saveJSON(PROFILE_KEY, state.profile);

  state.mode = 'runway';
  state.mood = 'runway';
  state.camera = 'runway';
  scene.setLightingMood('runway');
  scene.setAutoRotate(false);
  scene.setRunwayActive(true);
  scene.goToPreset('runway');
  showToast(`${isFamily ? 'Family Runway' : 'Runway'} Score: ${evalResult.total}/100 · +${evalResult.coins} coins!`);
  render();
}

function applyRandomOutfit() {
  const cat = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)].id;
  const outfits = OUTFITS_BY_CATEGORY[cat];
  const pick = outfits[Math.floor(Math.random() * outfits.length)].id;
  const color = GOWN_SWATCHES[Math.floor(Math.random() * GOWN_SWATCHES.length)].hex;
  const accent = ACCENT_SWATCHES[Math.floor(Math.random() * ACCENT_SWATCHES.length)].hex;
  const finish = FABRIC_FINISHES[Math.floor(Math.random() * FABRIC_FINISHES.length)].id;
  const pattern = PATTERNS[Math.floor(Math.random() * PATTERNS.length)].id;
  const pool = ACCESSORIES.filter((a) => a.cost === 0 || state.unlockedAccessories.includes(a.id));
  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 3).map((a) => a.id);

  Object.assign(state, {
    category: cat,
    outfit: pick,
    gownColor: color,
    accentColor: accent,
    finish,
    pattern,
    accessories: shuffled,
  });
  pushHistory();
  sync3D();
  showToast('Generated a surprise couture look!');
  render();
}

// Keep live inputs synced without losing focus
uiRoot.addEventListener('input', (e) => {
  if (e.target.id === 'design-title-input') {
    state.draftTitle = e.target.value;
  } else if (e.target.id === 'new-collection-input') {
    state.newCollectionName = e.target.value;
  } else if (e.target.dataset.action === 'custom-color') {
    const target = currentTargetLook();
    target.gownColor = e.target.value;
    sync3D();
  }
});

uiRoot.addEventListener('change', (e) => {
  if (e.target.id === 'design-collection-select') {
    state.draftCollection = e.target.value;
  } else if (e.target.dataset.action === 'custom-color') {
    const target = currentTargetLook();
    target.gownColor = e.target.value;
    pushHistory();
    sync3D();
    render();
  }
});

// Centralized click handler
uiRoot.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;

  switch (action) {
    case 'open-mode':
      openMode(btn.dataset.mode);
      break;

    case 'back-menu':
      backToMenu();
      break;

    case 'camera': {
      const preset = btn.dataset.preset;
      state.camera = preset;
      scene.setAutoRotate(false);
      scene.setRunwayActive(false);
      scene.goToPreset(preset);
      renderDockOnly();
      break;
    }

    case 'mood': {
      const mood = btn.dataset.mood;
      state.mood = mood;
      scene.setLightingMood(mood);
      showToast(`Lighting: ${btn.textContent.trim()}`);
      renderDockOnly();
      break;
    }

    case 'set-tab':
      state.designTab = btn.dataset.tab;
      render();
      break;

    case 'set-family-tab':
      state.familyTab = btn.dataset.tab;
      render();
      break;

    case 'select-family-member': {
      state.activeFamilyIndex = Number(btn.dataset.index);
      scene.showFamilyTrio(state.familyMembers, state.activeFamilyIndex);
      render();
      break;
    }

    case 'apply-family-preset': {
      const p = FAMILY_COORDINATED_PRESETS.find((x) => x.id === btn.dataset.id);
      if (!p) return;
      state.familyMembers[0].gownColor = p.primary;
      state.familyMembers[1].gownColor = p.secondary;
      state.familyMembers[2].gownColor = p.child;
      state.familyMembers.forEach((m) => {
        m.accentColor = p.accent;
        m.finish = p.finish;
        m.pattern = p.pattern;
      });
      sync3D();
      showToast(`Coordinated family with ${p.title}!`);
      render();
      break;
    }

    case 'clear-brief':
      state.activeBrief = null;
      render();
      break;

    case 'set-category': {
      const target = currentTargetLook();
      target.category = btn.dataset.category;
      const list = OUTFITS_BY_CATEGORY[target.category] || OUTFITS_BY_CATEGORY.women;
      target.outfit = list[0].id;
      pushHistory();
      sync3D();
      render();
      break;
    }

    case 'set-outfit': {
      const target = currentTargetLook();
      target.outfit = btn.dataset.outfit;
      pushHistory();
      sync3D();
      render();
      break;
    }

    case 'set-gown-color': {
      const target = currentTargetLook();
      target.gownColor = btn.dataset.hex;
      pushHistory();
      sync3D();
      render();
      break;
    }

    case 'set-accent-color': {
      const target = currentTargetLook();
      target.accentColor = btn.dataset.hex;
      pushHistory();
      sync3D();
      render();
      break;
    }

    case 'set-finish': {
      const target = currentTargetLook();
      target.finish = btn.dataset.finish;
      pushHistory();
      sync3D();
      render();
      break;
    }

    case 'set-pattern': {
      const target = currentTargetLook();
      target.pattern = btn.dataset.pattern;
      pushHistory();
      sync3D();
      render();
      break;
    }

    case 'toggle-accessory': {
      const target = currentTargetLook();
      const id = btn.dataset.acc;
      const list = target.accessories || [];
      target.accessories = list.includes(id)
        ? list.filter((a) => a !== id)
        : [...list, id];
      pushHistory();
      sync3D();
      render();
      break;
    }

    case 'unlock-accessory': {
      const id = btn.dataset.acc;
      const cost = Number(btn.dataset.cost);
      if (state.profile.coins < cost) {
        showToast(`Need ${cost} coins to unlock (walk the runway to earn more!)`);
        break;
      }
      state.profile.coins -= cost;
      state.unlockedAccessories.push(id);
      saveJSON(PROFILE_KEY, state.profile);
      saveJSON(UNLOCKS_KEY, state.unlockedAccessories);
      const target = currentTargetLook();
      if (!target.accessories.includes(id)) target.accessories.push(id);
      pushHistory();
      sync3D();
      showToast(`Unlocked & equipped!`);
      render();
      break;
    }

    case 'undo':
      if (state.historyIndex > 0) {
        state.historyIndex--;
        Object.assign(state, cloneLook(state.history[state.historyIndex]));
        sync3D();
        render();
      }
      break;

    case 'redo':
      if (state.historyIndex < state.history.length - 1) {
        state.historyIndex++;
        Object.assign(state, cloneLook(state.history[state.historyIndex]));
        sync3D();
        render();
      }
      break;

    case 'randomize':
      applyRandomOutfit();
      break;

    case 'reset-outfit':
      Object.assign(state, cloneLook(DEFAULT_LOOK));
      pushHistory();
      sync3D();
      showToast('Outfit reset to default');
      render();
      break;

    case 'toggle-current-fav':
      state.currentFavourite = !state.currentFavourite;
      showToast(state.currentFavourite ? 'Added to Favourites ♥' : 'Removed from Favourites');
      render();
      break;

    case 'save-design':
      saveCurrentLook();
      break;

    case 'save-family-look':
      saveFamilyLook();
      break;

    case 'save-design-runway':
      saveCurrentLook(state.lastScore?.total ?? null);
      break;

    case 'walk-runway':
      launchRunway({ isFamily: false });
      break;

    case 'runway-family-custom':
      launchRunway({ isFamily: true });
      break;

    case 'edit-from-runway':
      scene.setRunwayActive(false);
      state.mood = 'golden';
      scene.setLightingMood('golden');
      if (state.familyRunway) {
        state.mode = 'family';
        state.camera = 'family';
        scene.showFamilyTrio(state.familyMembers, state.activeFamilyIndex);
        scene.goToPreset('family');
      } else {
        state.mode = 'design';
        state.camera = 'showcase';
        sync3D();
        scene.goToPreset('showcase');
      }
      render();
      break;

    case 'start-challenge': {
      const ch = STORY_CHALLENGES.find((c) => c.id === btn.dataset.id);
      if (!ch) return;
      state.activeBrief = { ...ch, kind: 'story' };
      state.category = ch.category;
      state.outfit = (OUTFITS_BY_CATEGORY[ch.category] || OUTFITS_BY_CATEGORY.women)[0].id;
      state.mood = ch.mood;
      state.designTab = 'model';
      scene.setLightingMood(ch.mood);
      openMode('design');
      showToast(`Brief Active: ${ch.title}`);
      break;
    }

    case 'open-mystery-box': {
      if (state.boxOpening) return;
      state.boxOpening = true;
      render();
      setTimeout(() => {
        const next = MYSTERY_THEMES[Math.floor(Math.random() * MYSTERY_THEMES.length)];
        state.lastMystery = next;
        state.boxOpening = false;
        state.profile.coins += next.bonusCoins;
        saveJSON(PROFILE_KEY, state.profile);
        state.gownColor = next.previewColor;
        state.accentColor = next.previewAccent;
        state.finish = next.previewFinish;
        state.pattern = next.previewPattern;
        state.category = next.category;
        state.outfit = (OUTFITS_BY_CATEGORY[next.category] || OUTFITS_BY_CATEGORY.women)[0].id;
        sync3D();
        showToast(`Unlocked ${next.title} (+${next.bonusCoins} coins)!`);
        render();
      }, 600);
      break;
    }

    case 'start-mystery-brief': {
      if (!state.lastMystery) return;
      state.activeBrief = { ...state.lastMystery, kind: 'mystery' };
      state.designTab = 'fabric';
      openMode('design');
      break;
    }

    case 'preview-rival': {
      const r = BATTLE_RIVALS.find((x) => x.id === btn.dataset.id);
      if (!r) return;
      scene.showBattleDuel(cloneLook(state), r.look);
      state.camera = 'family';
      scene.goToPreset('family');
      showToast(`Viewing duel vs ${r.name}`);
      renderDockOnly();
      break;
    }

    case 'start-battle': {
      const r = BATTLE_RIVALS.find((x) => x.id === btn.dataset.id);
      if (!r) return;
      state.activeBrief = {
        kind: 'battle',
        title: `Duel vs ${r.name}`,
        briefText: r.briefText,
        preferredColors: r.preferredColors,
        preferredFabrics: r.preferredFabrics,
        preferredPatterns: r.preferredPatterns,
        requiredAccessories: r.requiredAccessories,
        rival: r,
      };
      state.designTab = 'style';
      openMode('design');
      showToast(`Style your look to beat ${r.name}!`);
      break;
    }

    case 'add-collection': {
      const name = (state.newCollectionName || '').trim();
      if (!name) break;
      if (!state.collections.includes(name)) {
        state.collections.push(name);
        saveJSON(COLLECTIONS_KEY, state.collections);
        state.draftCollection = name;
        showToast(`Created collection "${name}"`);
      }
      state.newCollectionName = '';
      render();
      break;
    }

    case 'journal-filter':
      state.journalFilter = btn.dataset.filter;
      render();
      break;

    case 'toggle-journal-fav': {
      const e2 = state.journal.find((j) => j.id === btn.dataset.id);
      if (!e2) return;
      e2.favourite = !e2.favourite;
      saveJSON(JOURNAL_KEY, state.journal);
      render();
      break;
    }

    case 'load-journal': {
      const entry = state.journal.find((j) => j.id === btn.dataset.id);
      if (!entry) return;
      state.activeBrief = null;
      if (entry.isFamily && Array.isArray(entry.familyMembers)) {
        state.familyMembers = entry.familyMembers.map((m) => ({
          ...m,
          accessories: [...(m.accessories || [])],
        }));
        saveJSON(FAMILY_KEY, state.familyMembers);
        openMode('family');
        showToast(`Reopened "${entry.title}"`);
        break;
      }
      state.category = entry.category || 'women';
      state.outfit =
        entry.outfit || (OUTFITS_BY_CATEGORY[state.category] || OUTFITS_BY_CATEGORY.women)[0].id;
      state.gownColor = entry.color || '#ebc1ba';
      state.accentColor = entry.accent || '#e4c68e';
      state.finish = entry.finish || 'silk';
      state.pattern = entry.pattern || 'solid';
      state.accessories = Array.isArray(entry.accessories) ? [...entry.accessories] : [];
      state.designTab = 'model';
      pushHistory();
      openMode('design');
      showToast(`Reopened "${entry.title}"`);
      break;
    }

    case 'delete-journal': {
      state.journal = state.journal.filter((j) => j.id !== btn.dataset.id);
      saveJSON(JOURNAL_KEY, state.journal);
      showToast('Look removed from journal');
      render();
      break;
    }
  }
});

render();
