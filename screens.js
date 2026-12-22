import {
  CATEGORIES,
  OUTFITS_BY_CATEGORY,
  COLOUR_GROUPS,
  ACCENT_SWATCHES,
  FABRIC_FINISHES,
  PATTERNS,
  ACCESSORY_GROUPS,
  STORY_CHALLENGES,
  FAMILY_COORDINATED_PRESETS,
  BATTLE_RIVALS,
} from '../game/data.js';

export const MENU_ITEMS = [
  {
    id: 'design',
    title: 'Start Designing',
    subtitle: '33+ outfits, 12 fabrics, 10 patterns & 14 accessories',
    primary: true,
  },
  {
    id: 'family',
    title: 'Family Fashion',
    subtitle: 'Dress Adult 1, Adult 2 & Child independently',
  },
  {
    id: 'story',
    title: 'Story Challenges',
    subtitle: '6 couture design briefs & rewards',
  },
  {
    id: 'mystery',
    title: 'Mystery Fashion Box',
    subtitle: 'Unbox random themes & bonus coins',
  },
  {
    id: 'battle',
    title: 'Fashion Battle',
    subtitle: 'Face virtual rivals & compare scores',
  },
  {
    id: 'journal',
    title: 'My Design Journal',
    subtitle: 'Favourites, collections & saved looks',
  },
];

export function renderProfileBar(profile, journalCount) {
  return `
    <div class="profile-pill" aria-label="Designer Progress">
      <span><strong>★</strong> ${profile.stars}</span>
      <span class="profile-sep"></span>
      <span><strong>◈</strong> ${profile.coins}</span>
      <span class="profile-sep"></span>
      <span>${journalCount} Looks</span>
    </div>
  `;
}

export function renderMainMenu() {
  return `
    <div class="menu-overlay" role="navigation" aria-label="Main Menu">
      <div class="menu-panel">
        <div class="brand-kicker">
          <span class="ornament-line"></span>
          MAISON DE COUTURE
          <span class="ornament-line"></span>
        </div>
        <h1 class="brand-title">
          FASHION STUDIO
          <span class="brand-sub">BEYOND THE RUNWAY</span>
        </h1>
        <p class="brand-tagline">
          Design luxury 3D couture for the entire family, unlock accessories, and unveil your collection on the runway.
        </p>

        <div class="menu-list">
          ${MENU_ITEMS.map(
            (item, idx) => `
              <button
                class="menu-btn ${item.primary ? 'menu-btn--primary' : ''}"
                data-action="open-mode"
                data-mode="${item.id}"
                style="animation-delay: ${0.04 * idx}s"
              >
                <span class="menu-btn__text">
                  <span class="menu-btn__title">${item.title}</span>
                  <span class="menu-btn__sub">${item.subtitle}</span>
                </span>
                <span class="menu-btn__arrow" aria-hidden="true">→</span>
              </button>
            `
          ).join('')}
        </div>

        <div class="menu-footer">
          <span>Drag to rotate · Scroll to zoom · Click 3D displays</span>
        </div>
      </div>
    </div>
  `;
}

export function renderModeHeader(title, subtitle) {
  return `
    <div class="mode-header">
      <button class="back-btn" data-action="back-menu" title="Return to Main Menu">
        <span aria-hidden="true">←</span> Main Menu
      </button>
      <div class="mode-header__titles">
        <span class="mode-eyebrow">Beyond the Runway</span>
        <h2>${title}</h2>
        <p>${subtitle}</p>
      </div>
    </div>
  `;
}

/**
 * Reusable rich customization tabs shared by both Start Designing and Family Fashion!
 */
function renderCustomizerControls({
  look,
  tab,
  unlockedAccessories,
  isFamily = false,
  memberLabel = '',
}) {
  const outfits = OUTFITS_BY_CATEGORY[look.category] || OUTFITS_BY_CATEGORY.women;
  const catOptions = isFamily
    ? look.slot === 'child'
      ? CATEGORIES.filter((c) => ['girls', 'boys', 'children'].includes(c.id))
      : CATEGORIES.filter((c) => ['women', 'men'].includes(c.id))
    : CATEGORIES;

  if (tab === 'model') {
    return `
      <div class="control-section">
        <label class="section-label">${memberLabel ? `${memberLabel} Model` : 'Mannequin Category'}</label>
        <div class="pill-grid pill-grid--3">
          ${catOptions
            .map(
              (c) => `
                <button
                  class="pill-btn ${look.category === c.id ? 'is-active' : ''}"
                  data-action="set-category"
                  data-category="${c.id}"
                >${c.label}</button>
              `
            )
            .join('')}
        </div>
      </div>
      <div class="control-section">
        <label class="section-label">Outfit Collection (${outfits.length})</label>
        <div class="outfit-list">
          ${outfits
            .map(
              (o) => `
                <button
                  class="outfit-btn ${look.outfit === o.id ? 'is-active' : ''}"
                  data-action="set-outfit"
                  data-outfit="${o.id}"
                >
                  <span>${o.label}</span>
                  <small>${o.style}</small>
                </button>
              `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  if (tab === 'style') {
    return `
      <div class="control-section">
        <div class="color-picker-row">
          <label class="section-label" style="margin:0">Custom Colour Picker</label>
          <input
            type="color"
            class="custom-color-input"
            data-action="custom-color"
            value="${look.gownColor}"
            aria-label="Pick custom outfit colour"
          />
        </div>
        ${COLOUR_GROUPS.map(
          (g) => `
            <div class="colour-group">
              <span class="sub-label">${g.group}</span>
              <div class="swatch-grid swatch-grid--6">
                ${g.swatches
                  .map(
                    (s) => `
                      <button
                        class="swatch-btn swatch-btn--sm ${look.gownColor.toLowerCase() === s.hex.toLowerCase() ? 'is-active' : ''}"
                        data-action="set-gown-color"
                        data-hex="${s.hex}"
                        title="${s.name}"
                        style="background: ${s.hex}"
                      ></button>
                    `
                  )
                  .join('')}
              </div>
            </div>
          `
        ).join('')}
      </div>

      <div class="control-section">
        <label class="section-label">Accent & Trim</label>
        <div class="swatch-grid swatch-grid--6">
          ${ACCENT_SWATCHES.map(
            (a) => `
              <button
                class="swatch-btn swatch-btn--sm ${look.accentColor.toLowerCase() === a.hex.toLowerCase() ? 'is-active' : ''}"
                data-action="set-accent-color"
                data-hex="${a.hex}"
                title="${a.name}"
                style="background: ${a.hex}"
              ></button>
            `
          ).join('')}
        </div>
      </div>
    `;
  }

  if (tab === 'fabric') {
    return `
      <div class="control-section">
        <label class="section-label">Fabric Collection (${FABRIC_FINISHES.length})</label>
        <div class="fabric-grid">
          ${FABRIC_FINISHES.map(
            (f) => `
              <button
                class="fabric-card ${look.finish === f.id ? 'is-active' : ''}"
                data-action="set-finish"
                data-finish="${f.id}"
              >
                <span class="fabric-preview" style="background: ${f.swatch}"></span>
                <span>${f.label}</span>
              </button>
            `
          ).join('')}
        </div>
      </div>
      <div class="control-section">
        <label class="section-label">Patterns (${PATTERNS.length})</label>
        <div class="pill-grid">
          ${PATTERNS.map(
            (p) => `
              <button
                class="pill-btn ${look.pattern === p.id ? 'is-active' : ''}"
                data-action="set-pattern"
                data-pattern="${p.id}"
              >${p.label}</button>
            `
          ).join('')}
        </div>
      </div>
    `;
  }

  // Accessories (14 organized items with unlockables)
  return `
    <div class="control-section">
      ${ACCESSORY_GROUPS.map(
        (grp) => `
          <div class="acc-group">
            <span class="sub-label">${grp.group}</span>
            <div class="pill-grid">
              ${grp.items
                .map((acc) => {
                  const unlocked = acc.cost === 0 || unlockedAccessories.includes(acc.id);
                  const active = (look.accessories || []).includes(acc.id);
                  if (!unlocked) {
                    return `
                      <button
                        class="pill-btn pill-btn--locked"
                        data-action="unlock-accessory"
                        data-acc="${acc.id}"
                        data-cost="${acc.cost}"
                        title="Spend ${acc.cost} coins to unlock"
                      >◈ ${acc.cost} · ${acc.label}</button>
                    `;
                  }
                  return `
                    <button
                      class="pill-btn ${active ? 'is-active' : ''}"
                      data-action="toggle-accessory"
                      data-acc="${acc.id}"
                    >${active ? '✓ ' : '+ '}${acc.label}</button>
                  `;
                })
                .join('')}
            </div>
          </div>
        `
      ).join('')}
    </div>
  `;
}

export function renderDesignMode(state) {
  const tab = state.designTab || 'model';

  const briefBanner = state.activeBrief
    ? `
      <div class="brief-banner">
        <div class="brief-banner__top">
          <span>${state.activeBrief.kind === 'battle' ? 'Rival Duel Brief' : state.activeBrief.kind === 'mystery' ? 'Mystery Theme' : 'Challenge Brief'}</span>
          <button class="text-btn" data-action="clear-brief">Clear</button>
        </div>
        <strong>${state.activeBrief.title}</strong>
        <p>${state.activeBrief.briefText || state.activeBrief.description || ''}</p>
      </div>
    `
    : '';

  return `
    <aside class="side-drawer side-drawer--wide">
      ${renderModeHeader('Atelier Designer', 'Live 3D couture styling with instant material updates.')}
      ${briefBanner}

      <div class="quick-tools">
        <button class="tool-btn" data-action="undo" ${state.historyIndex <= 0 ? 'disabled' : ''} title="Undo">↶ Undo</button>
        <button class="tool-btn" data-action="redo" ${state.historyIndex >= state.history.length - 1 ? 'disabled' : ''} title="Redo">↷ Redo</button>
        <button class="tool-btn" data-action="randomize" title="Generate random look">✦ Random</button>
        <button class="tool-btn" data-action="reset-outfit" title="Reset outfit">↺ Reset</button>
        <button class="tool-btn ${state.currentFavourite ? 'is-fav' : ''}" data-action="toggle-current-fav" title="Favourite">♥</button>
      </div>

      <div class="tab-bar tab-bar--4" role="tablist">
        <button class="tab-btn ${tab === 'model' ? 'is-active' : ''}" data-action="set-tab" data-tab="model">Outfits</button>
        <button class="tab-btn ${tab === 'style' ? 'is-active' : ''}" data-action="set-tab" data-tab="style">Colours</button>
        <button class="tab-btn ${tab === 'fabric' ? 'is-active' : ''}" data-action="set-tab" data-tab="fabric">Fabrics</button>
        <button class="tab-btn ${tab === 'extras' ? 'is-active' : ''}" data-action="set-tab" data-tab="extras">Extras</button>
      </div>

      ${renderCustomizerControls({
        look: state,
        tab,
        unlockedAccessories: state.unlockedAccessories,
        isFamily: false,
      })}

      <div class="save-mini-row">
        <input
          id="design-title-input"
          class="luxury-input"
          type="text"
          maxlength="36"
          placeholder="Name design (e.g. Royal Gala)"
          value="${state.draftTitle}"
        />
        <select id="design-collection-select" class="luxury-input luxury-select" aria-label="Collection">
          ${state.collections
            .map(
              (col) => `<option value="${col}" ${state.draftCollection === col ? 'selected' : ''}>${col}</option>`
            )
            .join('')}
        </select>
      </div>

      <div class="designer-cta dual-btn-row">
        <button class="action-btn action-btn--outline" data-action="save-design">Save Design</button>
        <button class="action-btn action-btn--gold" data-action="walk-runway">Runway →</button>
      </div>
    </aside>
  `;
}

export function renderFamilyMode(state) {
  const activeIdx = state.activeFamilyIndex;
  const activeMember = state.familyMembers[activeIdx] || state.familyMembers[0];
  const tab = state.familyTab || 'model';

  return `
    <aside class="side-drawer side-drawer--wide">
      ${renderModeHeader('Family Fashion', 'Independently dress Adult 1, Adult 2 & Child — all 3 update live on stage.')}

      <div class="family-tabs" role="tablist" aria-label="Select Family Member">
        ${state.familyMembers
          .map(
            (m, i) => `
              <button
                class="family-tab-btn ${i === activeIdx ? 'is-active' : ''}"
                data-action="select-family-member"
                data-index="${i}"
              >
                <span class="family-dot" style="background:${m.gownColor}"></span>
                Dress ${m.label}
              </button>
            `
          )
          .join('')}
      </div>

      <div class="coord-strip">
        <span class="sub-label" style="margin:0">Coordinated Palette:</span>
        <div class="coord-btns">
          ${FAMILY_COORDINATED_PRESETS.map(
            (p) => `
              <button
                class="coord-btn"
                data-action="apply-family-preset"
                data-id="${p.id}"
                title="Harmonize all 3 with ${p.title}"
              >${p.title}</button>
            `
          ).join('')}
        </div>
      </div>

      <div class="tab-bar tab-bar--4" role="tablist">
        <button class="tab-btn ${tab === 'model' ? 'is-active' : ''}" data-action="set-family-tab" data-tab="model">Outfits</button>
        <button class="tab-btn ${tab === 'style' ? 'is-active' : ''}" data-action="set-family-tab" data-tab="style">Colours</button>
        <button class="tab-btn ${tab === 'fabric' ? 'is-active' : ''}" data-action="set-family-tab" data-tab="fabric">Fabrics</button>
        <button class="tab-btn ${tab === 'extras' ? 'is-active' : ''}" data-action="set-family-tab" data-tab="extras">Extras</button>
      </div>

      ${renderCustomizerControls({
        look: activeMember,
        tab,
        unlockedAccessories: state.unlockedAccessories,
        isFamily: true,
        memberLabel: activeMember.label,
      })}

      <div class="designer-cta dual-btn-row">
        <button class="action-btn action-btn--outline" data-action="save-family-look">Save Trio</button>
        <button class="action-btn action-btn--gold" data-action="runway-family-custom">Family Runway →</button>
      </div>
    </aside>
  `;
}

export function renderStoryMode() {
  return `
    <aside class="side-drawer side-drawer--wide">
      ${renderModeHeader('Story Challenges', '6 curated couture briefs with scoring & coin rewards.')}
      <div class="card-stack">
        ${STORY_CHALLENGES.map(
          (c) => `
            <article class="luxury-card">
              <div class="card-top">
                <span class="card-badge">${c.chapter}</span>
                <span class="card-meta">+${c.rewardCoins} coins</span>
              </div>
              <h3>${c.title}</h3>
              <p>${c.description}</p>
              <div class="card-brief">${c.briefText}</div>
              <div class="card-bottom">
                <div class="mini-swatches">
                  ${c.preferredColors.map((hex) => `<span style="background:${hex}"></span>`).join('')}
                </div>
                <button
                  class="action-btn action-btn--gold"
                  data-action="start-challenge"
                  data-id="${c.id}"
                >Start Brief →</button>
              </div>
            </article>
          `
        ).join('')}
      </div>
    </aside>
  `;
}

export function renderMysteryMode(state) {
  const drop = state.lastMystery;
  return `
    <aside class="side-drawer side-drawer--wide">
      ${renderModeHeader('Mystery Fashion Box', 'Unbox a randomized theme, bonus coins & rare fabric.')}
      <div class="mystery-stage">
        <div class="mystery-box ${state.boxOpening ? 'is-opening' : ''}">
          <div class="mystery-box__lid"></div>
          <div class="mystery-box__body">
            <span class="mystery-ribbon-v"></span>
            <span class="mystery-ribbon-h"></span>
          </div>
        </div>

        <button class="action-btn action-btn--gold" data-action="open-mystery-box">
          ${state.boxOpening ? 'Unsealing Luxury Box...' : 'Unbox Random Theme'}
        </button>

        ${
          drop
            ? `
              <div class="luxury-card mystery-result">
                <div class="card-top">
                  <span class="card-badge">${drop.rarity}</span>
                  <span class="card-meta">+${drop.bonusCoins} bonus coins</span>
                </div>
                <div class="result-swatch-row">
                  <span class="large-swatch" style="background:${drop.previewColor}; border-color:${drop.previewAccent}"></span>
                  <div>
                    <h3>${drop.title}</h3>
                    <p>${drop.description}</p>
                  </div>
                </div>
                <div class="card-brief">${drop.briefText}</div>
                <button class="action-btn action-btn--gold" data-action="start-mystery-brief">
                  Design This Theme →
                </button>
              </div>
            `
            : `<p class="hint-text">Tap above to unlock a surprise theme with matching fabric and bonus coins.</p>`
        }
      </div>
    </aside>
  `;
}

export function renderBattleMode() {
  return `
    <aside class="side-drawer side-drawer--wide">
      ${renderModeHeader('Fashion Battle', 'Choose a virtual rival, preview both 3D looks, and compete on the runway.')}
      <div class="card-stack">
        ${BATTLE_RIVALS.map(
          (r) => `
            <article class="luxury-card">
              <div class="card-top">
                <span class="card-badge">${r.themeTitle}</span>
                <span class="card-meta">Rival Score: ~${r.baseScore}</span>
              </div>
              <h3>${r.name}</h3>
              <p>${r.title} · ${r.briefText}</p>
              <div class="card-bottom">
                <button
                  class="action-btn action-btn--outline"
                  data-action="preview-rival"
                  data-id="${r.id}"
                >View Duel</button>
                <button
                  class="action-btn action-btn--gold"
                  data-action="start-battle"
                  data-id="${r.id}"
                >Battle →</button>
              </div>
            </article>
          `
        ).join('')}
      </div>
    </aside>
  `;
}

export function renderJournalMode(state) {
  const filter = state.journalFilter || 'all';
  const entries = state.journal.filter((e) => {
    if (filter === 'favourites') return Boolean(e.favourite);
    if (filter !== 'all') return e.collection === filter;
    return true;
  });

  return `
    <aside class="side-drawer side-drawer--wide">
      ${renderModeHeader('My Design Journal', `${state.journal.length} saved looks across ${state.collections.length} collections.`)}

      <div class="collection-creator">
        <input
          id="new-collection-input"
          class="luxury-input"
          type="text"
          maxlength="24"
          placeholder="New collection name..."
          value="${state.newCollectionName || ''}"
        />
        <button class="action-btn action-btn--outline" data-action="add-collection">+ Add</button>
      </div>

      <div class="filter-strip">
        <button class="dock-btn ${filter === 'all' ? 'is-active' : ''}" data-action="journal-filter" data-filter="all">All</button>
        <button class="dock-btn ${filter === 'favourites' ? 'is-active' : ''}" data-action="journal-filter" data-filter="favourites">♥ Favourites</button>
        ${state.collections
          .map(
            (col) => `
              <button class="dock-btn ${filter === col ? 'is-active' : ''}" data-action="journal-filter" data-filter="${col}">${col}</button>
            `
          )
          .join('')}
      </div>

      <div class="card-stack">
        ${
          entries.length === 0
            ? `<p class="hint-text">No saved designs match this filter yet.</p>`
            : entries
                .map(
                  (e) => `
                    <article class="luxury-card">
                      <div class="card-top">
                        <span class="card-badge">${e.isFamily ? 'FAMILY TRIO' : `${(e.category || 'women').toUpperCase()} · ${(e.finish || 'silk').toUpperCase()}`}</span>
                        <span class="card-meta">${e.score ? `${e.score}/100 · ` : ''}${e.date}</span>
                      </div>
                      <div class="result-swatch-row">
                        <span class="large-swatch" style="background:${e.color}; border-color:${e.accent}"></span>
                        <div>
                          <h3>${e.title}</h3>
                          <p>${e.collection ? `${e.collection} · ` : ''}${e.note || `${e.pattern || 'solid'} pattern`}</p>
                        </div>
                      </div>
                      <div class="card-bottom">
                        <button
                          class="action-btn action-btn--gold"
                          data-action="load-journal"
                          data-id="${e.id}"
                        >${e.isFamily ? 'Open Trio' : 'Reopen Look'}</button>
                        <button
                          class="fav-icon-btn ${e.favourite ? 'is-fav' : ''}"
                          data-action="toggle-journal-fav"
                          data-id="${e.id}"
                          title="Toggle Favourite"
                        >♥</button>
                        <button
                          class="text-btn"
                          data-action="delete-journal"
                          data-id="${e.id}"
                        >Delete</button>
                      </div>
                    </article>
                  `
                )
                .join('')
        }
      </div>
    </aside>
  `;
}

export function renderRunwayScreen(state) {
  const res = state.lastScore;
  if (!res) return '';

  const starsStr = '★'.repeat(res.stars) + '☆'.repeat(5 - res.stars);
  const battle = state.lastBattleResult;

  return `
    <div class="runway-overlay">
      <div class="runway-card">
        <div class="runway-header">
          <div>
            <span class="mode-eyebrow">${battle ? 'Fashion Battle Results' : state.familyRunway ? 'Family Runway Showcase' : 'Cinematic Runway Finale'}</span>
            <h2>${battle ? (battle.won ? 'Victory on the Runway!' : 'Close Runway Finish!') : res.achievement}</h2>
          </div>
          <div class="runway-score-badge">
            <strong>${res.total}</strong>
            <span>/ 100</span>
          </div>
        </div>

        <div class="runway-rewards">
          <span class="stars-display">${starsStr}</span>
          <span class="reward-chip">+${res.coins} Coins</span>
          <span class="reward-chip">${state.familyRunway ? 'ADULT 1 · ADULT 2 · CHILD' : `${state.category.toUpperCase()} · ${state.finish.toUpperCase()}`}</span>
        </div>

        ${
          battle
            ? `
              <div class="battle-compare">
                <div class="compare-row">
                  <span>You</span>
                  <div class="score-bar"><div style="width:${res.total}%"></div></div>
                  <strong>${res.total}</strong>
                </div>
                <div class="compare-row compare-row--rival">
                  <span>${battle.rivalName}</span>
                  <div class="score-bar"><div style="width:${battle.rivalScore}%"></div></div>
                  <strong>${battle.rivalScore}</strong>
                </div>
              </div>
            `
            : `
              <div class="breakdown-grid">
                <div><small>Colour</small><strong>${res.breakdown.colour}/25</strong></div>
                <div><small>Fabric & Pattern</small><strong>${res.breakdown.fabric}/25</strong></div>
                <div><small>Silhouette</small><strong>${res.breakdown.silhouette}/25</strong></div>
                <div><small>Accessories</small><strong>${res.breakdown.accessories}/25</strong></div>
              </div>
            `
        }

        <p class="runway-feedback">${res.feedback}</p>

        <div class="runway-actions">
          <button class="action-btn action-btn--outline" data-action="edit-from-runway">${state.familyRunway ? 'Edit Family' : 'Edit Look'}</button>
          <button class="action-btn action-btn--outline" data-action="save-design-runway">${state.familyRunway ? 'Save Trio' : 'Save Look'}</button>
          <button class="action-btn action-btn--gold" data-action="back-menu">Main Menu</button>
        </div>
      </div>
    </div>
  `;
}
