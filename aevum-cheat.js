(() => {
  const getGame = () => window.app?.game;
  let g = getGame();
  if (!g) {
    alert("Oyun bulunamadı.");
    return;
  }

  ["aevum-cheat-ui", "aevum-cheat-launcher", "aevum-cheat-style", "aevum-detail-panel"].forEach(id => {
    document.getElementById(id)?.remove();
  });

  const ICONS = {
    logo: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="aevum-g1" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff0c4"/><stop offset="0.55" stop-color="#e8c47a"/><stop offset="1" stop-color="#8c682d"/></linearGradient><linearGradient id="aevum-g2" x1="12" y1="10" x2="36" y2="38" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e8c47a"/></linearGradient></defs><rect x="3" y="3" width="42" height="42" rx="13" fill="#10151c" stroke="url(#aevum-g1)" stroke-width="2"/><path d="M24 9L36 16v16L24 39 12 32V16l12-7z" stroke="url(#aevum-g1)" stroke-width="1.8" fill="#19212c"/><path d="M24 14l7 10-7 10-7-10 7-10z" fill="url(#aevum-g2)" opacity="0.92"/><circle cx="24" cy="24" r="2.6" fill="#10151c"/></svg>`,
    gem: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9l4-6z"/><path d="M2 9h20"/><path d="M12 21L8 9l4-6 4 6-4 12z"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`,
    coin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="8" ry="3.5"/><path d="M4 6v6c0 1.93 3.58 3.5 8 3.5s8-1.57 8-3.5V6"/><path d="M4 12v6c0 1.93 3.58 3.5 8 3.5s8-1.57 8-3.5v-6"/></svg>`,
    tree: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-6"/><path d="M12 3L5.5 11.5H9L5 17h14l-4-5.5h3.5L12 3z"/></svg>`,
    wheat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8c0-3-2.5-5-6-5-3.5 0-6 2-6 5 0 4.5 6 11 6 11s6-6.5 6-11z"/><circle cx="12" cy="9.5" r="2.2"/></svg>`,
    stone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 18.5L2.5 13l4.5-6.5L13 5l6.5 2.5L21.5 14l-3 4.5h-14z"/><path d="M7 6.5L9.5 13l-2.5 5.5"/><path d="M13 5l1 8 5.5-5.5"/></svg>`,
    drop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    cube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
    sparkle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 10l-5.1 3.2L16 19l-4-3.5L8 19l1.1-5.8L4 10l6.1-1.2L12 3z"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`
  };

  const style = document.createElement("style");
  style.id = "aevum-cheat-style";
  style.textContent = `
    :root {
      --bg: #0b0e12;
      --surface: #141920;
      --surface-2: #1b222b;
      --surface-3: #222b36;
      --border: #2a3442;
      --border-light: #3a4656;
      --gold: #e8c47a;
      --gold-dim: #b8944a;
      --text: #eef3f8;
      --muted: #7a8796;
      --green: #3ddc84;
      --blue: #5aabff;
      --red: #ff5c5c;
      --radius: 18px;
    }
    #aevum-cheat-ui {
      position: fixed;
      top: 50%;
      left: 0;
      transform: translate3d(0, -50%, 0);
      width: min(960px, 94vw);
      height: min(700px, 90vh);
      background: var(--surface);
      color: var(--text);
      z-index: 999999;
      border: 1px solid var(--border-light);
      border-radius: var(--radius);
      font: 13px/1.5 "Segoe UI", system-ui, -apple-system, Arial, sans-serif;
      box-shadow: 0 30px 90px #000f, 0 0 0 1px #ffffff08 inset, 0 0 60px #e8c47a15;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      backdrop-filter: blur(20px);
      transition: transform .28s cubic-bezier(.22, 1, .36, 1), width .28s cubic-bezier(.22, 1, .36, 1);
      will-change: transform;
    }
    #aevum-cheat-ui * { box-sizing: border-box; }
    #aevum-cheat-ui svg { width: 100%; height: 100%; display: block; flex-shrink: 0; }

    #aevum-cheat-ui .head {
      padding: 15px 20px;
      background: linear-gradient(135deg, #1a212b 0%, #141920 100%);
      display: flex;
      justify-content: space-between;
      align-items: center;
      user-select: none;
      border-bottom: 1px solid var(--border);
      flex-shrink: 0;
      position: relative;
    }
    #aevum-cheat-ui .head::after {
      content: "";
      position: absolute;
      bottom: 0; left: 0; right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, #e8c47a55, transparent);
    }
    #aevum-cheat-ui .head b {
      font-size: 15px;
      letter-spacing: 2px;
      color: var(--gold);
      text-shadow: 0 0 20px #e8c47a66;
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 800;
    }
    #aevum-cheat-ui .head b .hdr-icon {
      width: 30px; height: 30px;
      color: var(--gold);
      filter: drop-shadow(0 0 8px #e8c47aaa);
      flex-shrink: 0;
    }
    #aevum-cheat-ui .head-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    #aevum-cheat-ui .head .icon-btn {
      width: 32px; height: 32px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--muted);
      cursor: pointer;
      transition: all .2s;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 7px;
    }
    #aevum-cheat-ui .head .icon-btn:hover {
      background: var(--surface-3);
      color: var(--gold);
      border-color: var(--gold-dim);
    }
    #aevum-cheat-ui .head .icon-btn.spinning svg {
      animation: aevum-spin .55s linear;
    }
    @keyframes aevum-spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    #aevum-cheat-ui .head .close:hover {
      background: #3a2525;
      color: #ff8080;
      border-color: #6a3a3a;
    }

    #aevum-cheat-ui .tabs {
      display: flex;
      gap: 8px;
      padding: 12px 16px;
      background: var(--bg);
      border-bottom: 1px solid var(--border);
      flex-shrink: 0;
    }
    #aevum-cheat-ui .tabs button {
      flex: 1;
      padding: 11px 10px;
      border-radius: 12px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--muted);
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      transition: all .2s;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    #aevum-cheat-ui .tabs button .tab-icon {
      width: 18px; height: 18px;
      flex-shrink: 0;
    }
    #aevum-cheat-ui .tabs button:hover {
      color: var(--text);
      background: var(--surface-2);
    }
    #aevum-cheat-ui .tabs button.active {
      background: linear-gradient(135deg, #2a3441, #1e2630);
      color: var(--gold);
      border-color: var(--gold-dim);
      box-shadow: 0 4px 16px #0008, 0 0 0 1px #e8c47a22 inset;
    }

    #aevum-cheat-ui .content {
      padding: 18px;
      overflow-y: auto;
      flex: 1;
      min-height: 0;
      scrollbar-width: thin;
      scrollbar-color: var(--border-light) transparent;
    }
    #aevum-cheat-ui .content::-webkit-scrollbar { width: 10px; }
    #aevum-cheat-ui .content::-webkit-scrollbar-thumb {
      background: var(--border-light);
      border-radius: 5px;
      border: 2px solid var(--surface);
    }
    #aevum-cheat-ui .content::-webkit-scrollbar-thumb:hover {
      background: var(--gold-dim);
    }

    #aevum-cheat-ui .section-title {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 1.8px;
      color: var(--gold);
      margin: 0 0 14px;
      font-weight: 800;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    #aevum-cheat-ui .section-title::before {
      content: "";
      width: 3px; height: 14px;
      background: var(--gold);
      border-radius: 2px;
      box-shadow: 0 0 8px #e8c47a88;
    }

    #aevum-cheat-ui .res-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));
      gap: 10px;
    }
    .res-item {
      background: #0d1218;
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 7px;
      transition: all .15s;
    }
    .res-item:hover {
      border-color: var(--border-light);
    }
    .res-item .res-head {
      display: flex;
      align-items: center;
      gap: 7px;
    }
    .res-item .res-icon {
      width: 22px; height: 22px;
      color: var(--res-color, var(--gold));
      flex-shrink: 0;
    }
    .res-item label {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: .8px;
      color: var(--muted);
      font-weight: 800;
    }
    .res-item .res-row {
      display: flex;
      gap: 5px;
      align-items: center;
    }
    .res-item .num-wrap {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 8px;
      overflow: hidden;
      transition: all .15s;
    }
    .res-item .num-wrap:focus-within {
      border-color: var(--gold-dim);
      box-shadow: 0 0 0 2px #e8c47a22;
      background: var(--surface-3);
    }
    .res-item input[type="number"] {
      width: 100%;
      min-width: 0;
      padding: 7px 8px;
      background: transparent;
      color: var(--text);
      border: 0;
      font-size: 13px;
      font-weight: 700;
      outline: none;
      font-variant-numeric: tabular-nums;
      -moz-appearance: textfield;
      appearance: textfield;
    }
    .res-item input[type="number"]::-webkit-outer-spin-button,
    .res-item input[type="number"]::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }
    .res-item .step-btn {
      width: 24px;
      height: 32px;
      border: 0;
      border-left: 1px solid var(--border);
      background: transparent;
      color: var(--muted);
      font-size: 13px;
      font-weight: 800;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: all .12s;
    }
    .res-item .step-btn:hover {
      background: var(--surface-3);
      color: var(--gold);
    }
    .res-item .res-btn {
      width: 34px; height: 34px;
      padding: 8px;
      border-radius: 8px;
      border: 1px solid var(--gold-dim);
      background: linear-gradient(135deg, #332a1a, #241f18);
      color: var(--gold);
      cursor: pointer;
      transition: all .15s;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .res-item .res-btn:hover {
      background: linear-gradient(135deg, #443620, #332a1a);
      box-shadow: 0 4px 12px #e8c47a33;
    }
    .res-item .res-btn:active { transform: scale(.94); }
    .res-item .res-val {
      font-size: 10px;
      color: var(--muted);
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }
    .res-item .res-val b {
      color: var(--gold);
      font-weight: 800;
    }

    #aevum-cheat-ui .players-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    #aevum-cheat-ui .player-row {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 14px;
      border-radius: 14px;
      background: linear-gradient(160deg, #1a222c 0%, #141920 100%);
      border: 1px solid var(--border);
      border-left: 4px solid var(--muted);
      cursor: pointer;
      transition: all .2s;
      position: relative;
      overflow: hidden;
    }
    #aevum-cheat-ui .player-row::before {
      content: "";
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 0% 0%, var(--card-color, #ffffff10), transparent 60%);
      opacity: .25;
      pointer-events: none;
    }
    #aevum-cheat-ui .player-row:hover {
      border-color: var(--border-light);
      transform: translateX(3px);
    }
    #aevum-cheat-ui .player-row.selected {
      border-color: var(--gold);
      border-left-color: var(--gold);
      box-shadow: 0 0 0 1px var(--gold), 0 8px 24px #e8c47a33;
    }
    #aevum-cheat-ui .player-row.selected::before {
      opacity: .45;
    }
    #aevum-cheat-ui .player-row .p-avatar {
      width: 42px; height: 42px;
      border-radius: 12px;
      background: linear-gradient(135deg, var(--card-color, #666), #00000055);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 17px;
      font-weight: 800;
      color: #fff;
      text-shadow: 0 2px 6px #0008;
      flex-shrink: 0;
      box-shadow: 0 4px 12px #0006;
      position: relative;
      z-index: 1;
    }
    #aevum-cheat-ui .player-row .p-info {
      flex: 1;
      min-width: 0;
      position: relative;
      z-index: 1;
    }
    #aevum-cheat-ui .player-row .p-name {
      font-weight: 800;
      font-size: 14px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    #aevum-cheat-ui .player-row .p-tag {
      display: inline-block;
      font-size: 9px;
      padding: 3px 8px;
      border-radius: 20px;
      background: #ffffff12;
      color: var(--muted);
      font-weight: 800;
      letter-spacing: .6px;
      margin-top: 4px;
    }
    #aevum-cheat-ui .player-row .p-tag.self { color: var(--green); background: #3ddc8418; }
    #aevum-cheat-ui .player-row .p-tag.ally { color: var(--blue); background: #5aabff18; }
    #aevum-cheat-ui .player-row .p-tag.enemy { color: var(--red); background: #ff5c5c18; }
    #aevum-cheat-ui .player-row .p-arrow {
      width: 20px; height: 20px;
      color: var(--muted);
      flex-shrink: 0;
      transition: transform .2s, color .2s;
      position: relative;
      z-index: 1;
    }
    #aevum-cheat-ui .player-row:hover .p-arrow {
      color: var(--gold);
      transform: translateX(3px);
    }
    #aevum-cheat-ui .player-row.selected .p-arrow {
      color: var(--gold);
    }

    #aevum-cheat-ui .settings-box {
      background: #0d1218;
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px;
    }
    #aevum-cheat-ui .lang-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    #aevum-cheat-ui .lang-row button {
      padding: 11px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--muted);
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
      transition: all .15s;
    }
    #aevum-cheat-ui .lang-row button:hover {
      color: var(--text);
      border-color: var(--border-light);
    }
    #aevum-cheat-ui .lang-row button.active {
      border-color: var(--gold-dim);
      background: linear-gradient(135deg, #332a1a, #241f18);
      color: var(--gold);
      box-shadow: 0 0 0 1px #e8c47a33 inset;
    }

    #aevum-detail-panel {
      position: fixed;
      top: 50%;
      left: 0;
      right: auto;
      transform: translate3d(0, -50%, 0);
      width: min(420px, 90vw);
      height: min(700px, 90vh);
      background: var(--surface);
      color: var(--text);
      z-index: 999999;
      border: 1px solid var(--border-light);
      border-radius: var(--radius);
      font: 13px/1.5 "Segoe UI", system-ui, -apple-system, Arial, sans-serif;
      box-shadow: 0 30px 90px #000f, 0 0 0 1px #ffffff08 inset, 0 0 60px #e8c47a15;
      overflow: hidden;
      display: none;
      flex-direction: column;
      backdrop-filter: blur(20px);
      transition: transform .28s cubic-bezier(.22, 1, .36, 1), opacity .2s ease, width .28s cubic-bezier(.22, 1, .36, 1);
      opacity: 0;
      will-change: transform, opacity;
    }
    #aevum-detail-panel.open { display: flex; opacity: 1; }
    #aevum-detail-panel svg { width: 100%; height: 100%; display: block; flex-shrink: 0; }
    #aevum-detail-panel .dp-head {
      padding: 15px 18px;
      background: linear-gradient(135deg, #1a212b 0%, #141920 100%);
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid var(--border);
      flex-shrink: 0;
    }
    #aevum-detail-panel .dp-head b {
      font-size: 14px;
      color: var(--gold);
      letter-spacing: 1px;
      font-weight: 800;
    }
    #aevum-detail-panel .dp-close {
      width: 30px; height: 30px;
      border-radius: 9px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--muted);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 7px;
      transition: all .2s;
    }
    #aevum-detail-panel .dp-close:hover {
      background: #3a2525;
      color: #ff8080;
    }
    #aevum-detail-panel .dp-content {
      padding: 18px;
      overflow-y: auto;
      flex: 1;
    }
    #aevum-detail-panel .dp-title {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 14px;
    }
    #aevum-detail-panel .dp-avatar {
      width: 48px; height: 48px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      font-weight: 800;
      color: #fff;
      flex-shrink: 0;
      box-shadow: 0 4px 12px #0006;
    }
    #aevum-detail-panel .dp-name {
      font-size: 16px;
      font-weight: 800;
    }
    #aevum-detail-panel .dp-tag {
      display: inline-block;
      font-size: 9px;
      padding: 3px 8px;
      border-radius: 20px;
      font-weight: 800;
      letter-spacing: .6px;
      margin-top: 4px;
    }
    #aevum-detail-panel .dp-tag.self { color: var(--green); background: #3ddc8418; }
    #aevum-detail-panel .dp-tag.ally { color: var(--blue); background: #5aabff18; }
    #aevum-detail-panel .dp-tag.enemy { color: var(--red); background: #ff5c5c18; }
    #aevum-detail-panel .res-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    #aevum-detail-panel .section-title {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 1.8px;
      color: var(--gold);
      margin: 0 0 10px;
      font-weight: 800;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    #aevum-detail-panel .section-title::before {
      content: "";
      width: 3px; height: 14px;
      background: var(--gold);
      border-radius: 2px;
      box-shadow: 0 0 8px #e8c47a88;
    }
    #aevum-detail-panel .dp-empty {
      color: var(--muted);
      font-size: 12px;
      padding: 14px;
      text-align: center;
      background: #0d1218;
      border-radius: 10px;
      border: 1px solid var(--border);
    }

    #aevum-cheat-launcher {
      position: fixed;
      right: 22px;
      top: 90px;
      width: 56px;
      height: 56px;
      min-width: 44px;
      min-height: 44px;
      border-radius: 16px;
      background: linear-gradient(135deg, #1a212b, #0f1216);
      border: 1.5px solid var(--gold-dim);
      z-index: 999999;
      cursor: grab;
      box-shadow: 0 8px 28px #000b, 0 0 24px #e8c47a44, 0 0 0 1px #ffffff08 inset;
      display: none;
      align-items: center;
      justify-content: center;
      transition: transform .2s, box-shadow .2s;
      user-select: none;
      touch-action: none;
      padding: 6px;
      overflow: visible;
    }
    #aevum-cheat-launcher svg {
      width: 100%;
      height: 100%;
      display: block;
      flex-shrink: 0;
      overflow: visible;
    }
    #aevum-cheat-launcher:hover {
      transform: scale(1.08);
      box-shadow: 0 10px 34px #000d, 0 0 32px #e8c47aaa, 0 0 0 1px #e8c47a44 inset;
    }
    #aevum-cheat-launcher:active { cursor: grabbing; }

    @media (max-width: 900px) {
      #aevum-cheat-ui { height: 92vh; }
      #aevum-cheat-ui .res-grid { grid-template-columns: 1fr 1fr; }
      #aevum-detail-panel { height: 92vh; }
    }
  `;
  document.head.appendChild(style);

  const LANGS = {
    tr: {
      title: "AEVUM",
      tabs: { resources: "Kaynaklar", players: "Oyuncular", settings: "Ayarlar" },
      editTitle: "Kaynakları Düzenle",
      apply: "Uygula",
      refresh: "Yenile",
      current: "Şu an",
      noPlayer: "Oyuncu bulunamadı (lobide olabilirsin).",
      noRes: "Bu oyuncuda sayısal kaynak bulunamadı.",
      noPlayers: "Aktif oyuncu yok (lobidesin veya oyun bitti).",
      tagSelf: "SEN",
      tagAlly: "MÜTTEFİK",
      tagEnemy: "DÜŞMAN",
      sectionPlayers: "Tüm Oyuncular",
      sectionSettings: "Ayarlar",
      detailTitle: "Oyuncu Detayı",
      langLabel: "Dil",
      cheatDisabled: "Hile kapalı.",
      resNames: {
        gold: "Altın", wood: "Odun", food: "Yiyecek", stone: "Taş",
        iron: "Demir", metal: "Metal", oil: "Petrol", mana: "Mana",
        crystal: "Kristal", gems: "Mücevher"
      }
    },
    en: {
      title: "AEVUM",
      tabs: { resources: "Resources", players: "Players", settings: "Settings" },
      editTitle: "Edit Resources",
      apply: "Apply",
      refresh: "Refresh",
      current: "Now",
      noPlayer: "Player not found (you may be in lobby).",
      noRes: "No numeric resources found for this player.",
      noPlayers: "No active players (lobby or match ended).",
      tagSelf: "YOU",
      tagAlly: "ALLY",
      tagEnemy: "ENEMY",
      sectionPlayers: "All Players",
      sectionSettings: "Settings",
      detailTitle: "Player Detail",
      langLabel: "Language",
      cheatDisabled: "Cheat is disabled.",
      resNames: {
        gold: "Gold", wood: "Wood", food: "Food", stone: "Stone",
        iron: "Iron", metal: "Metal", oil: "Oil", mana: "Mana",
        crystal: "Crystal", gems: "Gems"
      }
    },
    ru: {
      title: "AEVUM",
      tabs: { resources: "Ресурсы", players: "Игроки", settings: "Настройки" },
      editTitle: "Редактировать ресурсы",
      apply: "Применить",
      refresh: "Обновить",
      current: "Сейчас",
      noPlayer: "Игрок не найден (возможно, вы в лобби).",
      noRes: "Числовые ресурсы не найдены.",
      noPlayers: "Нет активных игроков.",
      tagSelf: "ВЫ",
      tagAlly: "СОЮЗНИК",
      tagEnemy: "ВРАГ",
      sectionPlayers: "Все игроки",
      sectionSettings: "Настройки",
      detailTitle: "Детали игрока",
      langLabel: "Язык",
      cheatDisabled: "Чит отключён.",
      resNames: {
        gold: "Золото", wood: "Дерево", food: "Еда", stone: "Камень",
        iron: "Железо", metal: "Металл", oil: "Нефть", mana: "Мана",
        crystal: "Кристалл", gems: "Самоцветы"
      }
    },
    ar: {
      title: "AEVUM",
      tabs: { resources: "الموارد", players: "اللاعبون", settings: "الإعدادات" },
      editTitle: "تعديل الموارد",
      apply: "تطبيق",
      refresh: "تحديث",
      current: "الآن",
      noPlayer: "لم يتم العثور على اللاعب.",
      noRes: "لم يتم العثور على موارد رقمية.",
      noPlayers: "لا يوجد لاعبون نشطون.",
      tagSelf: "أنت",
      tagAlly: "حليف",
      tagEnemy: "عدو",
      sectionPlayers: "جميع اللاعبين",
      sectionSettings: "الإعدادات",
      detailTitle: "تفاصيل اللاعب",
      langLabel: "اللغة",
      cheatDisabled: "الغش معطل.",
      resNames: {
        gold: "ذهب", wood: "خشب", food: "طعام", stone: "حجر",
        iron: "حديد", metal: "معدن", oil: "نفط", mana: "مانا",
        crystal: "كريستال", gems: "جواهر"
      }
    }
  };

  let lang = "tr";
  let enabled = true;
  let currentTab = "resources";
  let liveTimer = null;
  let detailPlayer = null;
  let selectedId = null;
  let lastPlayersSig = "";
  let lastGameRef = g;
  const editingKeys = new Set();

  const panel = document.createElement("div");
  panel.id = "aevum-cheat-ui";
  document.body.appendChild(panel);

  const detailPanel = document.createElement("div");
  detailPanel.id = "aevum-detail-panel";
  document.body.appendChild(detailPanel);

  const launcher = document.createElement("button");
  launcher.id = "aevum-cheat-launcher";
  launcher.title = "Aevum";
  launcher.innerHTML = ICONS.logo;
  document.body.appendChild(launcher);

  function t() { return LANGS[lang]; }

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#39;"
    })[c]);
  }

  function syncGameRef() {
    const cur = getGame();
    if (cur && cur !== g) {
      g = cur;
      detailPlayer = null;
      selectedId = null;
      detailPanel.classList.remove("open");
      detailPanel.style.opacity = "0";
      lastPlayersSig = "";
      return true;
    }
    if (cur) g = cur;
    return false;
  }

  function getPlayersList() {
    const cur = getGame();
    if (!cur) return [];
    const list = Array.isArray(cur.players) ? cur.players : [];
    if (cur.inLobby === true || cur.lobby === true || cur.gameOver === true || cur.ended === true) {
      return [];
    }
    return list.filter(p => p && typeof p === "object");
  }

  function playersSignature(players) {
    if (!players.length) return "EMPTY";
    return players.map((p, i) => `${p.id ?? i}:${p.name ?? ""}:${p.team ?? ""}`).join("|");
  }

  function me() {
    const players = getPlayersList();
    if (!players.length) return null;
    return players.find(p => p.id === g.me) || players[g.me] || null;
  }

  function playerRelation(p) {
    const self = me();
    if (!self) return "enemy";
    if (p === self || p.id === g.me) return "self";
    if (p.team !== undefined && self.team !== undefined && p.team === self.team) return "ally";
    return "enemy";
  }

  function playerColor(p) {
    const rel = playerRelation(p);
    return rel === "self" ? "#3ddc84" : rel === "ally" ? "#5aabff" : "#ff5c5c";
  }

  function playerTag(p) {
    const rel = playerRelation(p);
    return rel === "self" ? t().tagSelf : rel === "ally" ? t().tagAlly : t().tagEnemy;
  }

  function getResources(p) {
    if (!p) return {};
    if (p.res && typeof p.res === "object") return p.res;
    if (p.resources && typeof p.resources === "object") return p.resources;
    if (p.resource && typeof p.resource === "object") return p.resource;
    return {};
  }

  function prettyResName(key) {
    const map = t().resNames;
    return map[key] || key.charAt(0).toUpperCase() + key.slice(1);
  }

  function resIcon(key) {
    const map = {
      gold: ICONS.coin, wood: ICONS.tree, food: ICONS.wheat, stone: ICONS.stone,
      iron: ICONS.cube, metal: ICONS.cube, oil: ICONS.drop, mana: ICONS.sparkle,
      crystal: ICONS.gem, gems: ICONS.gem
    };
    return map[key] || ICONS.star;
  }

  function resColor(key) {
    const map = {
      gold: "#e8c47a", wood: "#7fbf6a", food: "#e8a94a", stone: "#a0a8b0",
      iron: "#8a95a5", metal: "#8a95a5", oil: "#a78bfa", mana: "#a78bfa",
      crystal: "#a78bfa", gems: "#a78bfa"
    };
    return map[key] || "#e8c47a";
  }

  const UNIT_KEYS = ["troops", "army", "soldiers", "military", "warriors", "villagers", "villagers_count", "population", "pop", "civilians", "workers", "hp", "health", "can", "life", "lives"];
  const isUnitKey = (k) => UNIT_KEYS.includes(k);

  function refreshUI() {
    try { g.updateUI?.(); } catch (e) {}
    try { g.render?.(); } catch (e) {}
    try { g.draw?.(); } catch (e) {}
    try { g.update?.(); } catch (e) {}
    try { g.sync?.(); } catch (e) {}
    try { g.refresh?.(); } catch (e) {}
    try {
      if (g.net?.send) g.net.send({ type: "res", ...getResources(me()) });
    } catch (e) {}
  }

  function manualRefreshUI() {
    const btn = panel.querySelector("#aevum-refresh");
    if (btn) {
      btn.classList.remove("spinning");
      void btn.offsetWidth;
      btn.classList.add("spinning");
    }
    syncGameRef();
    lastPlayersSig = "";
    editingKeys.clear();
    refreshUI();
    render();
    if (detailPlayer) {
      const players = getPlayersList();
      const stillExists = players.find(p => (p.id ?? p) === selectedId || p === detailPlayer);
      if (stillExists) {
        detailPlayer = stillExists;
        renderDetail();
      } else {
        closeDetail();
      }
    }
  }

  function buildShell() {
    panel.innerHTML = `
      <div class="head" id="aevum-head">
        <b><span class="hdr-icon">${ICONS.logo}</span>${esc(t().title)} CHEAT</b>
        <div class="head-actions">
          <button class="icon-btn" id="aevum-refresh" title="${esc(t().refresh)}">${ICONS.refresh}</button>
          <button class="icon-btn close" id="aevum-hide" title="×">${ICONS.close}</button>
        </div>
      </div>
      <div class="tabs">
        <button data-tab="resources"><span class="tab-icon">${ICONS.gem}</span>${esc(t().tabs.resources)}</button>
        <button data-tab="players"><span class="tab-icon">${ICONS.users}</span>${esc(t().tabs.players)}</button>
        <button data-tab="settings"><span class="tab-icon">${ICONS.settings}</span>${esc(t().tabs.settings)}</button>
      </div>
      <div class="content" id="aevum-content"></div>
    `;

    panel.querySelector("#aevum-refresh").onclick = manualRefreshUI;

    panel.querySelectorAll("[data-tab]").forEach(btn => {
      btn.onclick = () => {
        currentTab = btn.dataset.tab;
        closeDetail();
        panel.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("active", b === btn));
        render();
      };
    });

    panel.querySelector("#aevum-hide").onclick = () => {
      panel.style.display = "none";
      launcher.style.display = "flex";
      closeDetail();
      stopLive();
    };

    panel.querySelectorAll("[data-tab]").forEach(b => {
      b.classList.toggle("active", b.dataset.tab === currentTab);
    });
  }

  function render() {
    const content = panel.querySelector("#aevum-content");
    if (!content) return;
    stopLive();
    syncGameRef();
    if (currentTab === "resources") showResources(content);
    if (currentTab === "players") showPlayers(content);
    if (currentTab === "settings") showSettings(content);
    requestAnimationFrame(positionPanels);
  }

  function startLive(fn) {
    stopLive();
    liveTimer = setInterval(() => {
      if (!panel || panel.style.display === "none") return;
      const changed = syncGameRef();
      const players = getPlayersList();
      const sig = playersSignature(players);
      if (changed || (lastPlayersSig && sig !== lastPlayersSig)) {
        lastPlayersSig = sig;
        if (currentTab === "players") {
          render();
          return;
        }
        if (detailPlayer && !players.includes(detailPlayer)) {
          closeDetail();
        }
      }
      lastPlayersSig = sig;
      fn();
    }, 400);
  }

  function stopLive() {
    if (liveTimer) { clearInterval(liveTimer); liveTimer = null; }
  }

  function openDetail(p) {
    detailPlayer = p;
    selectedId = p.id ?? p;
    detailPanel.classList.add("open");
    markSelected();
    renderDetail();
    requestAnimationFrame(() => {
      detailPanel.style.opacity = "1";
      positionPanels();
    });
  }

  function closeDetail() {
    detailPlayer = null;
    selectedId = null;
    detailPanel.style.opacity = "0";
    detailPanel.classList.remove("open");
    markSelected();
    requestAnimationFrame(positionPanels);
  }

  function positionPanels() {
    const vw = window.innerWidth;
    const gap = 14;
    const detailOpen = detailPanel.classList.contains("open");
    const basePanelW = Math.min(960, vw * 0.94);

    if (!detailOpen) {
      const soloX = Math.max(8, (vw - basePanelW) / 2);
      panel.style.width = `${basePanelW}px`;
      panel.style.transform = `translate3d(${soloX}px, -50%, 0)`;
      detailPanel.style.transform = `translate3d(${vw + 40}px, -50%, 0)`;
      return;
    }

    let detailW = Math.min(420, vw * 0.9);
    let panelW = basePanelW;
    let totalW = panelW + gap + detailW;

    if (totalW > vw - 16) {
      const avail = Math.max(320, vw - 16 - gap);
      detailW = Math.min(380, Math.max(240, avail * 0.36));
      panelW = Math.max(260, avail - detailW);
      totalW = panelW + gap + detailW;
    }

    const mainX = Math.max(8, (vw - totalW) / 2);
    const detailX = mainX + panelW + gap;

    panel.style.width = `${panelW}px`;
    detailPanel.style.width = `${detailW}px`;
    panel.style.transform = `translate3d(${mainX}px, -50%, 0)`;
    detailPanel.style.transform = `translate3d(${detailX}px, -50%, 0)`;
  }

  function markSelected() {
    panel.querySelectorAll(".player-row").forEach(row => {
      row.classList.toggle("selected", row.dataset.pid === String(selectedId));
    });
  }

  function bindNumberField(scope, input, editKey, onCommit) {
    input.addEventListener("focus", () => editingKeys.add(editKey));
    input.addEventListener("input", () => editingKeys.add(editKey));
    input.addEventListener("blur", () => {
      setTimeout(() => editingKeys.delete(editKey), 120);
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        onCommit();
        editingKeys.delete(editKey);
        input.blur();
      }
    });

    const dec = scope.querySelector(`[data-step="-1"]`);
    const inc = scope.querySelector(`[data-step="1"]`);
    if (dec) {
      dec.onclick = () => {
        editingKeys.add(editKey);
        const cur = Number(input.value) || 0;
        input.value = String(Math.max(0, cur - 100));
        onCommit();
      };
    }
    if (inc) {
      inc.onclick = () => {
        editingKeys.add(editKey);
        const cur = Number(input.value) || 0;
        input.value = String(cur + 100);
        onCommit();
      };
    }
  }

  function showResources(content) {
    const p = me();
    if (!p) {
      content.innerHTML = `<div class="section-title">${esc(t().noPlayer)}</div>`;
      startLive(() => {
        if (me()) render();
      });
      return;
    }
    const res = getResources(p);
    const keys = Object.keys(res).filter(k => typeof res[k] === "number" && !isUnitKey(k));

    if (!keys.length) {
      content.innerHTML = `<div class="section-title">${esc(t().noRes)}</div>`;
      startLive(() => {});
      return;
    }

    content.innerHTML = `
      <p class="section-title">${esc(t().editTitle)}</p>
      <div class="res-grid" id="aevum-res-grid"></div>
    `;

    const grid = content.querySelector("#aevum-res-grid");

    keys.forEach(key => {
      const item = document.createElement("div");
      item.className = "res-item";
      item.style.setProperty("--res-color", resColor(key));
      item.innerHTML = `
        <div class="res-head">
          <span class="res-icon">${resIcon(key)}</span>
          <label>${esc(prettyResName(key))}</label>
        </div>
        <div class="res-row">
          <div class="num-wrap">
            <input type="number" inputmode="numeric" value="${res[key]}" data-key="${esc(key)}" min="0">
            <button type="button" class="step-btn" data-step="-1" title="-100">−</button>
            <button type="button" class="step-btn" data-step="1" title="+100">+</button>
          </div>
          <button class="res-btn" data-apply="${esc(key)}" title="${esc(t().apply)}">${ICONS.check}</button>
        </div>
        <div class="res-val">${esc(t().current)}: <b data-val="${esc(key)}">${res[key]}</b></div>
      `;
      grid.appendChild(item);

      const input = item.querySelector("input");
      const commit = () => {
        if (!enabled) { alert(t().cheatDisabled); return; }
        const raw = String(input.value).trim();
        if (raw === "") return;
        const val = Number(raw);
        if (!Number.isFinite(val) || val < 0) return;
        res[key] = val;
        refreshUI();
        updateVals();
      };

      bindNumberField(item, input, `me:${key}`, commit);
      item.querySelector("[data-apply]").onclick = () => {
        commit();
        editingKeys.delete(`me:${key}`);
      };
    });

    function updateVals() {
      const curP = me();
      if (!curP) { render(); return; }
      const curRes = getResources(curP);
      keys.forEach(key => {
        const valEl = grid.querySelector(`[data-val="${CSS.escape(key)}"]`);
        const input = grid.querySelector(`input[data-key="${CSS.escape(key)}"]`);
        const editKey = `me:${key}`;
        if (valEl && typeof curRes[key] === "number") valEl.textContent = curRes[key];
        if (input && document.activeElement !== input && !editingKeys.has(editKey) && typeof curRes[key] === "number") {
          input.value = String(curRes[key]);
        }
      });
    }
    startLive(updateVals);
  }

  function showPlayers(content) {
    const players = getPlayersList();
    lastPlayersSig = playersSignature(players);

    if (!players.length) {
      content.innerHTML = `<div class="section-title">${esc(t().noPlayers)}</div>`;
      startLive(() => {});
      return;
    }

    content.innerHTML = `
      <p class="section-title">${esc(t().sectionPlayers)} (${players.length})</p>
      <div class="players-list" id="aevum-player-list"></div>
    `;
    const list = content.querySelector("#aevum-player-list");

    players.forEach((p, i) => {
      const pid = p.id ?? i;
      const row = document.createElement("div");
      row.className = "player-row";
      row.dataset.pid = String(pid);
      row.style.borderLeftColor = playerColor(p);
      row.style.setProperty("--card-color", playerColor(p));

      if (String(selectedId) === String(pid)) row.classList.add("selected");

      const avatar = document.createElement("div");
      avatar.className = "p-avatar";
      avatar.textContent = (p.name || "?").charAt(0).toUpperCase();

      const info = document.createElement("div");
      info.className = "p-info";
      const nameEl = document.createElement("div");
      nameEl.className = "p-name";
      nameEl.style.color = playerColor(p);
      nameEl.textContent = p.name || `Oyuncu ${i + 1}`;
      const tagEl = document.createElement("span");
      tagEl.className = `p-tag ${playerRelation(p)}`;
      tagEl.textContent = playerTag(p);
      info.append(nameEl, tagEl);

      const arrow = document.createElement("span");
      arrow.className = "p-arrow";
      arrow.innerHTML = ICONS.arrowRight;

      row.append(avatar, info, arrow);
      row.onclick = () => openDetail(p);

      list.appendChild(row);
    });

    startLive(() => {});
  }

  function renderDetail() {
    if (!detailPlayer) return;
    const p = detailPlayer;
    const res = getResources(p);
    const resKeys = Object.keys(res).filter(k => typeof res[k] === "number" && !isUnitKey(k));

    detailPanel.innerHTML = `
      <div class="dp-head">
        <b>${esc(t().detailTitle)}</b>
        <button class="dp-close" id="aevum-dp-close">${ICONS.close}</button>
      </div>
      <div class="dp-content" id="aevum-dp-content"></div>
    `;

    detailPanel.querySelector("#aevum-dp-close").onclick = closeDetail;

    const dpContent = detailPanel.querySelector("#aevum-dp-content");

    const title = document.createElement("div");
    title.className = "dp-title";
    title.innerHTML = `
      <div class="dp-avatar" style="background:linear-gradient(135deg, ${playerColor(p)}, #00000055)">${(p.name || "?").charAt(0).toUpperCase()}</div>
      <div>
        <div class="dp-name" style="color:${playerColor(p)}">${esc(p.name || "Oyuncu")}</div>
        <span class="dp-tag ${playerRelation(p)}">${playerTag(p)}</span>
      </div>
    `;
    dpContent.appendChild(title);

    if (resKeys.length) {
      const title2 = document.createElement("p");
      title2.className = "section-title";
      title2.textContent = t().editTitle;
      dpContent.appendChild(title2);

      const grid = document.createElement("div");
      grid.className = "res-grid";
      resKeys.forEach(key => {
        const item = document.createElement("div");
        item.className = "res-item";
        item.style.setProperty("--res-color", resColor(key));
        item.innerHTML = `
          <div class="res-head">
            <span class="res-icon">${resIcon(key)}</span>
            <label>${esc(prettyResName(key))}</label>
          </div>
          <div class="res-row">
            <div class="num-wrap">
              <input type="number" inputmode="numeric" value="${res[key]}" data-dkey="${esc(key)}" min="0">
              <button type="button" class="step-btn" data-step="-1" title="-100">−</button>
              <button type="button" class="step-btn" data-step="1" title="+100">+</button>
            </div>
            <button class="res-btn" data-dapply="${esc(key)}">${ICONS.check}</button>
          </div>
        `;
        grid.appendChild(item);

        const input = item.querySelector("input");
        const commit = () => {
          if (!enabled) { alert(t().cheatDisabled); return; }
          const raw = String(input.value).trim();
          if (raw === "") return;
          const val = Number(raw);
          if (!Number.isFinite(val) || val < 0) return;
          res[key] = val;
          refreshUI();
        };

        bindNumberField(item, input, `dp:${selectedId}:${key}`, commit);
        item.querySelector("[data-dapply]").onclick = () => {
          commit();
          editingKeys.delete(`dp:${selectedId}:${key}`);
        };
      });
      dpContent.appendChild(grid);
    } else {
      const empty = document.createElement("div");
      empty.className = "dp-empty";
      empty.textContent = t().noRes;
      dpContent.appendChild(empty);
    }
  }

  function showSettings(content) {
    content.innerHTML = `
      <p class="section-title">${esc(t().sectionSettings)}</p>
      <div class="settings-box" style="width:100%">
        <p class="section-title" style="margin-bottom:12px">${esc(t().langLabel)}</p>
        <div class="lang-row">
          <button data-lang="tr" class="${lang === "tr" ? "active" : ""}">Türkçe</button>
          <button data-lang="en" class="${lang === "en" ? "active" : ""}">English</button>
          <button data-lang="ru" class="${lang === "ru" ? "active" : ""}">Русский</button>
          <button data-lang="ar" class="${lang === "ar" ? "active" : ""}">العربية</button>
        </div>
      </div>
    `;

    content.querySelectorAll("[data-lang]").forEach(btn => {
      btn.onclick = () => {
        lang = btn.dataset.lang;
        buildShell();
        render();
        if (detailPlayer) renderDetail();
      };
    });
  }

  let launcherWasDrag = false;
  launcher.addEventListener("click", (e) => {
    if (launcherWasDrag) { e.preventDefault(); return; }
    panel.style.display = "flex";
    launcher.style.display = "none";
    render();
  });

  function dragLauncher() {
    let moving = false, dx = 0, dy = 0, startX = 0, startY = 0;
    function onDown(e) {
      const pt = e.touches ? e.touches[0] : e;
      moving = true;
      launcherWasDrag = false;
      startX = pt.clientX;
      startY = pt.clientY;
      const r = launcher.getBoundingClientRect();
      dx = pt.clientX - r.left;
      dy = pt.clientY - r.top;
    }
    function onMove(e) {
      if (!moving) return;
      const pt = e.touches ? e.touches[0] : e;
      if (Math.abs(pt.clientX - startX) > 4 || Math.abs(pt.clientY - startY) > 4) launcherWasDrag = true;
      let x = pt.clientX - dx;
      let y = pt.clientY - dy;
      x = Math.max(0, Math.min(window.innerWidth - launcher.offsetWidth, x));
      y = Math.max(0, Math.min(window.innerHeight - launcher.offsetHeight, y));
      launcher.style.left = `${x}px`;
      launcher.style.top = `${y}px`;
      launcher.style.right = "auto";
      if (e.cancelable) e.preventDefault();
    }
    function onUp() { moving = false; }

    launcher.addEventListener("mousedown", onDown);
    launcher.addEventListener("touchstart", onDown, { passive: true });
    document.addEventListener("mousemove", onMove);
    document.addEventListener("touchmove", onMove, { passive: false });
    document.addEventListener("mouseup", onUp);
    document.addEventListener("touchend", onUp);
  }

  window.addEventListener("resize", positionPanels);

  buildShell();
  dragLauncher();
  render();
  console.log("Aevum Cheat paneli hazır (v15 - tam yenileme & modern giriş).");
})();
