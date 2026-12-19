const state = {
  activeWorkspace: "studio",
  activeTab: "url",
  selectedFile: null,
  piezaFile: null,
  piezaPreviewUrl: null,
  piezaEngine: "auto",
  piezaAspect: "9:16",
  piezaJobId: null,
  piezaPollTimer: null,
  piezaCustomModules: new Set(),
  piezaCatalog: null,
  piezaSubtitlesList: [],
  pollTimer: null,
  derivedPollTimer: null,
  currentJobId: null,
  baseClips: [],
  selectedBaseIndices: new Set(),
  derivativeStyles: [],
  editingClipIndex: null,
  editingDuration: 0,
  editingLines: [],
  trimStartIdx: 0,
  trimEndIdx: 0,
  promptHandledJobId: null,
  clipWatchTimer: null,
  clipWatchBusy: false,
  clipAutoSubmitting: false,
  clipBaseline: "",
  clingAudioCtx: null,
  wmPlatform: "youtube",
  wmUserEditedPlatform: false,
  wmUserEditedChannel: false,
  hideStylesPreview: false,
  serverBootstrapped: false,
};

const _serverSaveTimers = new Map();
function pushServerState(section, payload, immediate = false) {
  if (!state.serverBootstrapped) return;
  const doSend = () => {
    fetch(`/api/state/${encodeURIComponent(section)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  };
  if (immediate) {
    clearTimeout(_serverSaveTimers.get(section));
    doSend();
    return;
  }
  clearTimeout(_serverSaveTimers.get(section));
  _serverSaveTimers.set(section, setTimeout(doSend, 260));
}

const el = {
  navTabBtns: document.querySelectorAll(".nav-tab-btn"),
  navBadgeClips: document.getElementById("navBadgeClips"),
  navBadgePieza: document.getElementById("navBadgePieza"),
  workspaceClips: document.getElementById("workspace-clips"),
  workspacePieza: document.getElementById("workspace-pieza"),
  workspaceFarm: document.getElementById("workspace-farm"),
  workspaceAccounts: document.getElementById("workspace-accounts"),
  accountsMuseumRoot: document.getElementById("accountsMuseumRoot"),
  workspacePieces: document.getElementById("workspace-pieces"),
  piecesVaultRoot: document.getElementById("piecesVaultRoot"),
  workspaceStudio: document.getElementById("workspace-studio"),
  studioDashboardRoot: document.getElementById("studioDashboardRoot"),
  farmPhonesTabs: document.getElementById("farmPhonesTabs"),
  farmFilterBtns: document.querySelectorAll(".farm-filter-btn"),
  farmCalendarGrid: document.getElementById("farmCalendarGrid"),
  farmWorkload: document.getElementById("farmWorkload"),
  farmAccounts: document.getElementById("farmAccounts"),
  piezaDropzone: document.getElementById("piezaDropzone"),
  piezaVideoFile: document.getElementById("piezaVideoFile"),
  piezaDropIcon: document.getElementById("piezaDropIcon"),
  piezaFileLabel: document.getElementById("piezaFileLabel"),
  piezaFileMeta: document.getElementById("piezaFileMeta"),
  piezaPreviewWrap: document.getElementById("piezaPreviewWrap"),
  piezaPreviewVideo: document.getElementById("piezaPreviewVideo"),
  piezaResultSection: document.getElementById("piezaResultSection"),
  piezaResultBar: document.getElementById("piezaResultBar"),
  piezaResultMeta: document.getElementById("piezaResultMeta"),
  piezaDownloadBtn: document.getElementById("piezaDownloadBtn"),
  piezaAspectGroup: document.getElementById("piezaAspectGroup"),
  piezaSmartReframe: document.getElementById("piezaSmartReframe"),
  piezaSubtitles: document.getElementById("piezaSubtitles"),
  piezaSubtitleStyle: document.getElementById("piezaSubtitleStyle"),
  piezaSubtitleFont: document.getElementById("piezaSubtitleFont"),
  piezaHighlightColor: document.getElementById("piezaHighlightColor"),
  piezaBrolls: document.getElementById("piezaBrolls"),
  piezaCardTemplate: document.getElementById("piezaCardTemplate"),
  piezaCardMode: document.getElementById("piezaCardMode"),
  piezaZoom: document.getElementById("piezaZoom"),
  piezaZoomIntensity: document.getElementById("piezaZoomIntensity"),
  piezaZoomFrequency: document.getElementById("piezaZoomFrequency"),
  piezaProgressBar: document.getElementById("piezaProgressBar"),
  piezaHook: document.getElementById("piezaHook"),
  piezaHookText: document.getElementById("piezaHookText"),
  piezaLowerThird: document.getElementById("piezaLowerThird"),
  piezaLowerThirdTitle: document.getElementById("piezaLowerThirdTitle"),
  piezaLowerThirdSubtitle: document.getElementById("piezaLowerThirdSubtitle"),
  piezaNotesInput: document.getElementById("piezaNotesInput"),
  piezaWhisperModel: document.getElementById("piezaWhisperModel"),
  piezaLanguage: document.getElementById("piezaLanguage"),
  piezaAutoModulesGrid: document.getElementById("piezaAutoModulesGrid"),
  piezaRefreshModulesBtn: document.getElementById("piezaRefreshModulesBtn"),
  piezaTranscribeBtn: document.getElementById("piezaTranscribeBtn"),
  piezaActionBtn: document.getElementById("piezaActionBtn"),
  piezaStatus: document.getElementById("piezaStatus"),
  piezaProgressCard: document.getElementById("piezaProgressCard"),
  piezaProgressMsg: document.getElementById("piezaProgressMsg"),
  piezaProgressPct: document.getElementById("piezaProgressPct"),
  piezaProgressFill: document.getElementById("piezaProgressFill"),
  piezaLogsBox: document.getElementById("piezaLogsBox"),
  piezaSubsEditorCard: document.getElementById("piezaSubsEditorCard"),
  piezaSubsCountLabel: document.getElementById("piezaSubsCountLabel"),
  piezaSubsList: document.getElementById("piezaSubsList"),
  piezaAddSubBtn: document.getElementById("piezaAddSubBtn"),
  piezaRerenderBtn: document.getElementById("piezaRerenderBtn"),
  systemPills: document.getElementById("systemPills"),
  tabBtns: document.querySelectorAll(".tab-btn"),
  tabUrl: document.getElementById("tab-url"),
  tabUpload: document.getElementById("tab-upload"),
  videoUrl: document.getElementById("videoUrl"),
  dropzone: document.getElementById("dropzone"),
  videoFile: document.getElementById("videoFile"),
  fileLabel: document.getElementById("fileLabel"),
  fileMeta: document.getElementById("fileMeta"),
  durBtns: document.querySelectorAll(".dur-btn"),
  coneSliderWrap: document.getElementById("coneSliderWrap"),
  maxClipsSteps: document.getElementById("maxClipsSteps"),
  maxClipsSlider: document.getElementById("maxClipsSlider"),
  rangeSteps: document.querySelectorAll("#maxClipsSteps .range-step"),
  minDuration: document.getElementById("minDuration"),
  targetDuration: document.getElementById("targetDuration"),
  maxDuration: document.getElementById("maxDuration"),
  maxClips: document.getElementById("maxClips"),
  maxClipsVal: document.getElementById("maxClipsVal"),
  sourceStart: document.getElementById("sourceStart"),
  sourceEnd: document.getElementById("sourceEnd"),
  burnSubtitles: document.getElementById("burnSubtitles"),
  subtitleOptions: document.getElementById("subtitleOptions"),
  subtitleStyle: document.getElementById("subtitleStyle"),
  subtitleFont: document.getElementById("subtitleFont"),
  useNvenc: document.getElementById("useNvenc"),
  clipForm: document.getElementById("clipForm"),
  submitBtn: document.getElementById("submitBtn"),
  errorBanner: document.getElementById("errorBanner"),
  progressPanel: document.getElementById("progressPanel"),
  stageBadge: document.getElementById("stageBadge"),
  progressTitle: document.getElementById("progressTitle"),
  progressPct: document.getElementById("progressPct"),
  progressFill: document.getElementById("progressFill"),
  progressMsg: document.getElementById("progressMsg"),
  pipeSteps: document.querySelectorAll(".pipe-step"),
  resultsSection: document.getElementById("resultsSection"),
  resultsTitle: document.getElementById("resultsTitle"),
  resultsMeta: document.getElementById("resultsMeta"),
  btnToggleAllBase: document.getElementById("btnToggleAllBase"),
  clipsGrid: document.getElementById("clipsGrid"),
  baseFooterActions: document.getElementById("baseFooterActions"),
  copyAllBaseMetaBtn: document.getElementById("copyAllBaseMetaBtn"),
  // Gemini step
  useGeminiPrompt: document.getElementById("useGeminiPrompt"),
  geminiPanel: document.getElementById("geminiPanel"),
  geminiPromptBox: document.getElementById("geminiPromptBox"),
  copyGeminiPromptBtn: document.getElementById("copyGeminiPromptBtn"),
  geminiJsonInput: document.getElementById("geminiJsonInput"),
  applyGeminiBtn: document.getElementById("applyGeminiBtn"),
  skipGeminiAutoBtn: document.getElementById("skipGeminiAutoBtn"),
  geminiClipboardStatus: document.getElementById("geminiClipboardStatus"),
  geminiError: document.getElementById("geminiError"),
  // Phase 2 & Asset Uploads
  stylesPreviewPanel: document.getElementById("stylesPreviewPanel"),
  stylesPreviewGrid: document.getElementById("stylesPreviewGrid"),
  derivativesPanel: document.getElementById("derivativesPanel"),
  derivativeStylesGrid: document.getElementById("derivativeStylesGrid"),
  derivedWmEnabled: document.getElementById("derivedWmEnabled"),
  derivedWmPlatformGroup: document.getElementById("derivedWmPlatformGroup"),
  derivedWmChannel: document.getElementById("derivedWmChannel"),
  alterPerceptual: document.getElementById("alterPerceptual"),
  cardAssetFileInput: document.getElementById("cardAssetFileInput"),
  btnDeriveSelected: document.getElementById("btnDeriveSelected"),
  btnDeriveAll: document.getElementById("btnDeriveAll"),
  selectedCount: document.getElementById("selectedCount"),
  derivedError: document.getElementById("derivedError"),
  derivedProgress: document.getElementById("derivedProgress"),
  derivedProgressMsg: document.getElementById("derivedProgressMsg"),
  derivedProgressPct: document.getElementById("derivedProgressPct"),
  derivedProgressFill: document.getElementById("derivedProgressFill"),
  derivedGalleryWrap: document.getElementById("derivedGalleryWrap"),
  derivedGalleryTitle: document.getElementById("derivedGalleryTitle"),
  derivedGrid: document.getElementById("derivedGrid"),
  // Edit modal
  editModal: document.getElementById("editModal"),
  editModalTitle: document.getElementById("editModalTitle"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  editTitleInput: document.getElementById("editTitleInput"),
  editBurnSubtitles: document.getElementById("editBurnSubtitles"),
  editSubStyle: document.getElementById("editSubStyle"),
  editSubFont: document.getElementById("editSubFont"),
  wordsCountLabel: document.getElementById("wordsCountLabel"),
  wordsEditor: document.getElementById("wordsEditor"),
  trimTimelineWrap: document.getElementById("trimTimelineWrap"),
  trimBlocksBar: document.getElementById("trimBlocksBar"),
  trimRangeLabel: document.getElementById("trimRangeLabel"),
  trimStartLabel: document.getElementById("trimStartLabel"),
  trimEndLabel: document.getElementById("trimEndLabel"),
  trimStartRange: document.getElementById("trimStartRange"),
  trimEndRange: document.getElementById("trimEndRange"),
  trimStartPrev: document.getElementById("trimStartPrev"),
  trimStartNext: document.getElementById("trimStartNext"),
  trimEndPrev: document.getElementById("trimEndPrev"),
  trimEndNext: document.getElementById("trimEndNext"),
  resetTrimBtn: document.getElementById("resetTrimBtn"),
  trimPreviewQuotes: document.getElementById("trimPreviewQuotes"),
  editModalStatus: document.getElementById("editModalStatus"),
  saveBaseBtn: document.getElementById("saveBaseBtn"),
  rerenderBaseBtn: document.getElementById("rerenderBaseBtn"),
};

const STAGE_ORDER = ["downloading", "transcribing", "analyzing", "exporting", "completed"];

async function loadSystemInfo() {
  try {
    const res = await fetch("/api/system");
    const data = await res.json();

    if (!data.nvenc) el.useNvenc.checked = false;

    if (Array.isArray(data.fonts) && data.fonts.length > 0) {
      const optionsHtml = data.fonts
        .map((f) => `<option value="${f.id}">${escapeHtml(f.label)}</option>`)
        .join("");
      el.subtitleFont.innerHTML = optionsHtml;
      el.editSubFont.innerHTML = optionsHtml;
      const preferred = data.fonts.find((f) => f.id === "Montserrat-ExtraBold");
      if (preferred) {
        el.subtitleFont.value = preferred.id;
        el.editSubFont.value = preferred.id;
      }
    }

    if (Array.isArray(data.derivative_styles)) {
      state.derivativeStyles = data.derivative_styles;
      renderDerivativeStyles();
    }
  } catch {}
}

function formatStyleTitleHtml(label, isBeta = false) {
  const text = String(label || "").trim();
  let nameHtml = escapeHtml(text);
  if (text.startsWith("@")) {
    const lower = text.toLowerCase();
    const acc =
      typeof farmAccountsState !== "undefined" && Array.isArray(farmAccountsState?.rows)
        ? farmAccountsState.rows.find((r) => String(r.handle || "").trim().toLowerCase() === lower)
        : null;
    if (acc && (acc.displayName || acc.pfp)) {
      const pfpImg = acc.pfp ? getAccountPfpHtml(acc) : "";
      const mainName = acc.displayName || acc.handle;
      nameHtml = `<span class="style-label-yt style-label-acc-wrap">${ICONS.youtube}${pfpImg}<span>${escapeHtml(mainName)}</span><span class="style-label-subhandle">${escapeHtml(acc.handle)}</span></span>`;
    } else {
      nameHtml = `<span class="style-label-yt">${ICONS.youtube}<span>${escapeHtml(text)}</span></span>`;
    }
  }
  return isBeta ? `${nameHtml}<span class="style-beta-badge">BETA</span>` : nameHtml;
}

function getStyleOptionsMap() {
  const map = {};
  document.querySelectorAll(".style-feature-chk").forEach((chk) => {
    const sid = chk.dataset.styleId;
    const fkey = chk.dataset.featureKey;
    if (!sid || !fkey) return;
    if (!map[sid]) map[sid] = {};
    map[sid][fkey] = chk.checked;
  });
  return map;
}

function renderDerivativeStyles() {
  el.derivativeStylesGrid.innerHTML = state.derivativeStyles
    .map((s, idx) => {
      const features = Array.isArray(s.features) ? s.features : [];
      const enabledCount = features.filter((f) => f.default !== false).length;
      const featuresHtml = features.length
        ? `
          <details class="style-features-drawer" data-style-drawer="${escapeHtml(s.id)}">
            <summary class="style-features-toggle">
              <span>Funciones (<span data-feature-count="${escapeHtml(s.id)}">${enabledCount}/${features.length}</span>)</span>
            </summary>
            <div class="style-features-list">
              ${features
                .map(
                  (f) => `
                  <label class="style-feature-item">
                    <input
                      type="checkbox"
                      class="style-feature-chk"
                      data-style-id="${escapeHtml(s.id)}"
                      data-feature-key="${escapeHtml(f.key)}"
                      ${f.default !== false ? "checked" : ""}
                    />
                    <span>${escapeHtml(f.label)}</span>
                  </label>
                `
                )
                .join("")}
            </div>
          </details>
        `
        : "";
      return `
        <div class="style-option-card">
          <label class="style-option-head">
            <input type="checkbox" class="style-checkbox" value="${escapeHtml(s.id)}" ${idx === 0 ? "checked" : ""} />
            <div>
              <div class="style-option-title">${formatStyleTitleHtml(s.label, Boolean(s.beta))}</div>
              <p class="style-option-desc">${escapeHtml(s.description)}</p>
            </div>
          </label>
          ${featuresHtml}
        </div>
      `;
    })
    .join("");

  el.derivativeStylesGrid.querySelectorAll(".style-feature-chk").forEach((chk) => {
    chk.addEventListener("change", () => {
      const sid = chk.dataset.styleId;
      const all = el.derivativeStylesGrid.querySelectorAll(`.style-feature-chk[data-style-id="${sid}"]`);
      const active = Array.from(all).filter((c) => c.checked).length;
      const counter = el.derivativeStylesGrid.querySelector(`[data-feature-count="${sid}"]`);
      if (counter) counter.textContent = `${active}/${all.length}`;
      if (chk.dataset.featureKey === "channel_watermark") {
        syncWmMasterCheckbox();
      }
    });
  });
  syncWmMasterCheckbox();
  renderStylesPreview();
}

function updateStylesPreviewVisibility() {
  if (!el.stylesPreviewPanel) return;
  const shouldHide =
    state.hideStylesPreview ||
    !el.geminiPanel?.hidden ||
    !el.resultsSection?.hidden ||
    !el.derivativesPanel?.hidden;
  el.stylesPreviewPanel.hidden = Boolean(shouldHide);
}

function renderStylesPreview() {
  if (!el.stylesPreviewGrid) return;
  el.stylesPreviewGrid.innerHTML = state.derivativeStyles
    .map((s) => {
      const features = Array.isArray(s.features) ? s.features : [];
      const featuresHtml = features.length
        ? `
          <div class="style-preview-features">
            ${features
              .map((f) => `<span class="style-preview-feature-chip">${escapeHtml(f.label)}</span>`)
              .join("")}
          </div>
        `
        : "";
      return `
        <div class="style-option-card style-preview-card" aria-disabled="true">
          <div class="style-preview-head">
            <div class="style-option-title">${formatStyleTitleHtml(s.label, Boolean(s.beta))}</div>
            <p class="style-option-desc">${escapeHtml(s.description)}</p>
          </div>
          ${featuresHtml}
        </div>
      `;
    })
    .join("");
  updateStylesPreviewVisibility();
}

function detectPlatformFromSource(url) {
  const low = String(url || "").toLowerCase();
  if (low.includes("twitch.tv")) return "twitch";
  if (low.includes("kick.com")) return "kick";
  return "youtube";
}

function extractChannelFromGeminiPrompt(promptText) {
  const txt = String(promptText || "");
  const m = txt.match(/^\s*-\s*Canal\s*\/\s*Podcast\s*\/\s*Creador\s*:\s*(.+)$/im);
  return m && m[1] ? m[1].trim() : "";
}

function setDerivedWmPlatform(plat) {
  const clean = ["youtube", "twitch", "kick"].includes(plat) ? plat : "youtube";
  state.wmPlatform = clean;
  if (el.derivedWmPlatformGroup) {
    el.derivedWmPlatformGroup.querySelectorAll("[data-wm-platform]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.wmPlatform === clean);
    });
  }
}

function syncWmMasterCheckbox() {
  if (!el.derivedWmEnabled || !el.derivativeStylesGrid) return;
  const all = Array.from(
    el.derivativeStylesGrid.querySelectorAll('.style-feature-chk[data-feature-key="channel_watermark"]')
  );
  if (!all.length) return;
  const checkedCount = all.filter((c) => c.checked).length;
  el.derivedWmEnabled.checked = checkedCount > 0;
  el.derivedWmEnabled.indeterminate = checkedCount > 0 && checkedCount < all.length;
}

function syncDerivedWatermarkDefaults(job) {
  if (!state.wmUserEditedPlatform) {
    const guessedPlat =
      job?.default_platform ||
      detectPlatformFromSource(job?.source || el.videoUrl?.value || "");
    setDerivedWmPlatform(guessedPlat);
  }
  if (!state.wmUserEditedChannel && el.derivedWmChannel) {
    const promptTxt = job?.gemini_prompt || el.geminiPromptBox?.value || "";
    const guessedChan =
      extractChannelFromGeminiPrompt(promptTxt) ||
      job?.source_channel ||
      job?.result?.source_channel ||
      "";
    if (guessedChan) {
      el.derivedWmChannel.value = guessedChan;
    }
  }
}

if (el.derivedWmEnabled) {
  el.derivedWmEnabled.addEventListener("change", () => {
    const checked = Boolean(el.derivedWmEnabled.checked);
    el.derivedWmEnabled.indeterminate = false;
    el.derivativeStylesGrid
      ?.querySelectorAll('.style-feature-chk[data-feature-key="channel_watermark"]')
      .forEach((chk) => {
        chk.checked = checked;
        const sid = chk.dataset.styleId;
        const all = el.derivativeStylesGrid.querySelectorAll(`.style-feature-chk[data-style-id="${sid}"]`);
        const active = Array.from(all).filter((c) => c.checked).length;
        const counter = el.derivativeStylesGrid.querySelector(`[data-feature-count="${sid}"]`);
        if (counter) counter.textContent = `${active}/${all.length}`;
      });
  });
}

if (el.derivedWmPlatformGroup) {
  el.derivedWmPlatformGroup.querySelectorAll("[data-wm-platform]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.wmUserEditedPlatform = true;
      setDerivedWmPlatform(btn.dataset.wmPlatform);
    });
  });
}

if (el.derivedWmChannel) {
  el.derivedWmChannel.addEventListener("input", () => {
    state.wmUserEditedChannel = true;
  });
}

const WORKSPACE_TITLES = {
  studio: "Panel",
  farm: "Farm",
  accounts: "Cuentas",
  pieces: "Piezas",
  clips: "Clipeadora",
  pieza: "Despiezadora",
};

function updateWorkspaceDocumentTitle(workspaceKey) {
  document.title = WORKSPACE_TITLES[workspaceKey] || "Panel";
}

function setNavJobBadge(which, mode, text = "") {
  const badge = which === "clips" ? el.navBadgeClips : which === "pieza" ? el.navBadgePieza : null;
  if (!badge) return;
  badge.classList.remove("is-running", "is-done", "is-error");
  if (mode === "running") {
    badge.classList.add("is-running");
    badge.textContent = text || "En curso";
    badge.hidden = false;
    return;
  }
  if ((mode === "done" || mode === "error") && state.activeWorkspace !== which) {
    badge.classList.add(mode === "error" ? "is-error" : "is-done");
    badge.textContent = text || (mode === "error" ? "!" : "✓");
    badge.hidden = false;
    return;
  }
  badge.textContent = "";
  badge.hidden = true;
}

el.navTabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.workspace;
    state.activeWorkspace = target;
    updateWorkspaceDocumentTitle(target);
    el.navTabBtns.forEach((b) => {
      const isAct = b === btn;
      b.classList.toggle("active", isAct);
      b.setAttribute("aria-selected", isAct ? "true" : "false");
    });
    const mapWs = [
      { key: "clips", node: el.workspaceClips },
      { key: "pieza", node: el.workspacePieza },
      { key: "farm", node: el.workspaceFarm },
      { key: "accounts", node: el.workspaceAccounts },
      { key: "pieces", node: el.workspacePieces },
      { key: "studio", node: el.workspaceStudio },
    ];
    mapWs.forEach(({ key, node }) => {
      if (!node) return;
      const show = key === target;
      node.hidden = !show;
      node.classList.remove("is-entering");
      if (show) {
        void node.offsetWidth;
        node.classList.add("is-entering");
      }
    });
    if (target === "pieces") {
      refreshPiezasFiles();
    }
    if (target === "clips" && el.navBadgeClips && !el.navBadgeClips.classList.contains("is-running")) {
      setNavJobBadge("clips", "idle");
    }
    if (target === "pieza" && el.navBadgePieza && !el.navBadgePieza.classList.contains("is-running")) {
      setNavJobBadge("pieza", "idle");
    }
    saveUiPrefs();
  });
});

// --- FARM: CALENDARIO POR MÓVIL ---
const FARM_STORAGE_KEY = "clipeadora_farm_v1";

const FARM_ICONS = {
  star: '<span class="farm-action-ic" title="Crear">⭐</span>',
  fire: '<span class="farm-action-ic" title="Calentar">🔥</span>',
  upload: '<span class="farm-action-ic" title="Subir"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg></span>',
  premiere: '<span class="farm-action-ic studio-ic-pr" title="Editar"><svg width="15" height="15" viewBox="0 0 24 24" aria-label="Premiere Pro"><rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#00005B" stroke="#9999FF" stroke-width="1.6"/><text x="12" y="16" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-weight="800" font-size="11.5" fill="#9999FF">Pr</text></svg></span>',
  redact: '<span class="farm-action-ic" title="Redactar">✍️</span>',
  other: '<span class="farm-action-ic" title="Otro"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c084fc" stroke-width="2.2"><path d="M12 3l7 9-7 9-7-9z"/></svg></span>',
  video: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a5b4fc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>',
  gmail: '<svg width="15" height="12" viewBox="0 0 24 18" aria-label="Gmail"><path fill="#4285F4" d="M2 18h3.5V9.2L0 5v11a2 2 0 0 0 2 2z"/><path fill="#34A853" d="M18.5 18H22a2 2 0 0 0 2-2V5l-5.5 4.2V18z"/><path fill="#FBBC05" d="M18.5 1.8V9.2L24 5V2.7A2.7 2.7 0 0 0 19.7.5L18.5 1.8z"/><path fill="#EA4335" d="M5.5 9.2V1.8L12 6.7l6.5-4.9v7.4L12 14.1 5.5 9.2z"/><path fill="#C5221F" d="M0 2.7V5l5.5 4.2V1.8L4.3.5A2.7 2.7 0 0 0 0 2.7z"/></svg>',
  youtube: '<svg width="16" height="12" viewBox="0 0 24 17" aria-label="YouTube"><rect width="24" height="17" rx="4.2" fill="#FF0000"/><polygon points="9.6,4.2 16.5,8.5 9.6,12.8" fill="#FFFFFF"/></svg>',
  tiktok: '<svg width="14" height="15" viewBox="0 0 24 26" aria-label="TikTok"><path fill="#25F4EE" d="M16.2 1h-3.1v16.1a3.6 3.6 0 1 1-2.5-3.4V10.5a6.8 6.8 0 1 0 5.6 6.7V8.7a8.6 8.6 0 0 0 5 1.6V7.1a5.4 5.4 0 0 1-5-6.1z" transform="translate(-0.7,-0.6)"/><path fill="#FE2C55" d="M16.2 1h-3.1v16.1a3.6 3.6 0 1 1-2.5-3.4V10.5a6.8 6.8 0 1 0 5.6 6.7V8.7a8.6 8.6 0 0 0 5 1.6V7.1a5.4 5.4 0 0 1-5-6.1z" transform="translate(0.7,0.6)"/><path fill="#FFFFFF" d="M16.2 1h-3.1v16.1a3.6 3.6 0 1 1-2.5-3.4V10.5a6.8 6.8 0 1 0 5.6 6.7V8.7a8.6 8.6 0 0 0 5 1.6V7.1a5.4 5.4 0 0 1-5-6.1z"/></svg>',
  instagram: '<svg width="14" height="14" viewBox="0 0 24 24" aria-label="Instagram"><rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="none" stroke="#E1306C" stroke-width="2.4"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="#F77737" stroke-width="2.2"/><circle cx="17.6" cy="6.4" r="1.5" fill="#C13584"/></svg>',
  facebook: '<svg width="14" height="14" viewBox="0 0 24 24" aria-label="Facebook"><rect width="24" height="24" rx="6" fill="#1877F2"/><path fill="#FFFFFF" d="M15.8 12.8l.4-2.8h-2.7V8.2c0-.8.4-1.5 1.6-1.5h1.2V4.3s-1.1-.2-2.2-.2c-2.2 0-3.7 1.4-3.7 3.8v2.1H7.9v2.8h2.5v6.9h3.1v-6.9h2.3z"/></svg>',
};

function isStudioUploadTask(task) {
  return Boolean(task && (task.type === "Publicación" || task.type === "Subir" || task.farmAction === "upload"));
}

function getStudioTaskActionIconHtml(task) {
  if (!task) return "";
  const title = String(task.title || "").trim();
  const type = String(task.type || "").trim();
  if (task.farmAction === "warm" || type === "Calentar" || /^calentar\b/i.test(title)) {
    return FARM_ICONS.fire;
  }
  if (isStudioUploadTask(task) || /^subir\b/i.test(title)) {
    return FARM_ICONS.upload;
  }
  if (type === "Editar" || type === "Edición" || /^editar\b/i.test(title)) {
    return FARM_ICONS.premiere;
  }
  if (task.farmAction === "create" || type === "Crear" || /^crear\b/i.test(title)) {
    return FARM_ICONS.star;
  }
  if (type === "Redactar" || /^redactar\b/i.test(title)) {
    return FARM_ICONS.redact;
  }
  if (type === "Otro" || type === "Gestión" || type === "Personal") {
    return FARM_ICONS.other;
  }
  return "";
}

function getStudioTaskTimePillHtml(task, { interactive = true, allowEmptyAdd = false } = {}) {
  if (!task) return "";
  if (task.time) {
    if (!interactive) {
      return `<span class="studio-block-time-pill">${escapeHtml(task.time)}</span>`;
    }
    return `<button type="button" class="studio-block-time-pill studio-time-edit-btn" data-stop-toggle="1" data-time-edit-btn="1" data-time-source="${escapeHtml(task.source)}" data-time-id="${escapeHtml(task.id)}" data-time-val="${escapeHtml(task.time)}" title="Clic para cambiar hora">${escapeHtml(task.time)}</button>`;
  }
  if (interactive && allowEmptyAdd) {
    return `<button type="button" class="studio-block-time-pill studio-time-edit-btn studio-time-empty-btn" data-stop-toggle="1" data-time-edit-btn="1" data-time-source="${escapeHtml(task.source)}" data-time-id="${escapeHtml(task.id)}" data-time-val="" title="Añadir hora">+ hora</button>`;
  }
  return "";
}

function saveStudioTaskTimeOverride(source, id, nextTime) {
  const val = String(nextTime || "").trim();
  if (source === "block") {
    const blk = (studioState.blocks || []).find((x) => x.id === id);
    if (!blk) return;
    blk.time = val;
  } else if (source === "recurring") {
    if (!studioState.recurringOccurrences || typeof studioState.recurringOccurrences !== "object") {
      studioState.recurringOccurrences = {};
    }
    const prev = studioState.recurringOccurrences[id] || {};
    studioState.recurringOccurrences[id] = { ...prev, time: val };
  } else if (source === "farm") {
    if (!studioState.farmTaskOverrides || typeof studioState.farmTaskOverrides !== "object") {
      studioState.farmTaskOverrides = {};
    }
    const prev = studioState.farmTaskOverrides[id] || {};
    studioState.farmTaskOverrides[id] = { ...prev, time: val };
  }
  saveStudioState();
  renderFarmWorkspace();
  renderStudioDashboard();
}

function bindInlineTimePillEditors(containerEl, onCancelRerender) {
  if (!containerEl) return;
  containerEl.querySelectorAll("[data-time-edit-btn]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const source = btn.dataset.timeSource;
      const id = btn.dataset.timeId;
      const curVal = btn.dataset.timeVal || "";

      const wrap = document.createElement("span");
      wrap.className = "studio-inline-time-wrap";
      wrap.dataset.stopToggle = "1";
      wrap.innerHTML = `<input type="time" class="studio-inline-time-input" value="${escapeHtml(curVal)}" />${
        curVal ? `<button type="button" class="studio-inline-time-clear" title="Quitar hora" aria-label="Quitar hora">×</button>` : ""
      }`;

      btn.replaceWith(wrap);
      const inp = wrap.querySelector(".studio-inline-time-input");
      const clearBtn = wrap.querySelector(".studio-inline-time-clear");

      const stopOnly = (ev) => ev.stopPropagation();
      wrap.addEventListener("click", (ev) => {
        ev.stopPropagation();
      });
      if (clearBtn) {
        clearBtn.addEventListener("mousedown", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
        });
        clearBtn.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          saveStudioTaskTimeOverride(source, id, "");
        });
      }

      let finished = false;
      const commit = (val) => {
        if (finished) return;
        finished = true;
        if (val !== curVal) {
          saveStudioTaskTimeOverride(source, id, val);
        } else {
          onCancelRerender();
        }
      };

      inp.addEventListener("click", stopOnly);
      inp.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          ev.stopPropagation();
          commit(inp.value || "");
        } else if (ev.key === "Escape") {
          ev.preventDefault();
          ev.stopPropagation();
          finished = true;
          onCancelRerender();
        }
      });
      inp.addEventListener("blur", () => {
        setTimeout(() => {
          if (!finished) commit(inp.value || "");
        }, 60);
      });

      inp.focus();
    });
  });
}

function buildFarmSchedule(phoneId = "m1") {
  if (phoneId === "pc" || phoneId === "m0" || phoneId === "m3") return [];
  const byDay = new Map();
  const add = (day, task) => {
    if (!byDay.has(day)) byDay.set(day, []);
    byDay.get(day).push(task);
  };
  const shortCode = { gmail: "gm", youtube: "yt", tiktok: "tt", instagram: "ig" };
  const isDelayedWave12 = phoneId === "m1" || phoneId === "m2";
  const isM1 = phoneId === "m1";
  const isM2 = phoneId === "m2";

  // Para M1 y M2 (Día 1 = 08/12):
  // - Lote 1: creado Día 1 (08/12), falló calentamiento ayer -> calienta Días 2 y 3 (09/12 y 10/12), sube desde Día 4 (11/12)
  //   * En M1, instagram1 se mueve: creación y calentar 1/2 el Día 4 (11/12), calentar 2/2 Día 5 (12/12), sube desde Día 6 (13/12)
  //   * En M2, youtube1 (@ElTronoDeOdin): creación pasa a Día 3 (10/12), calentar 1/2 Día 4 (11/12), calentar 2/2 Día 5 (12/12), sube desde Día 6 (13/12)
  // - Lote 2: crear en Día 3 (10/12)
  //   * En M1, youtube2 (@EnEl1Porciento) y tiktok2 (@furbolistico): calentar 1/2 pasa a Día 4 (11/12), calentar 2/2 Día 5 (12/12), sube desde Día 6 (13/12)
  //   * En M2, youtube2 (@cuenta): calentar 1/2 pasa a Día 4 (11/12), calentar 2/2 Día 5 (12/12), sube desde Día 6 (13/12); tiktok2 (@TemazosInsanos) sigue Día 3-4
  //   * En M1 y M2, instagram2 se mueve: creación y calentar 1/2 el Día 6 (13/12), calentar 2/2 Día 7 (14/12), sube desde Día 8 (15/12)
  // - Lotes 3 y 4: eliminados (se añadirán cuando se creen nuevas cuentas)
  const waves = [
    {
      createDay: 1,
      warmStartDay: isDelayedWave12 ? 2 : 1,
      accounts: [
        { platform: "gmail", num: 1, noWarm: true, noUpload: true },
        { platform: "youtube", num: 1, ...(isM2 ? { createDay: 3, warmStartDay: 4 } : {}) },
        { platform: "tiktok", num: 1, linkPlatform: "gmail", linkNum: 1 },
        {
          platform: "instagram",
          num: 1,
          linkPlatform: "gmail",
          linkNum: 1,
          ...(isM1 ? { createDay: 4, warmStartDay: 4 } : {}),
        },
      ],
    },
    {
      createDay: isDelayedWave12 ? 3 : 2,
      warmStartDay: isDelayedWave12 ? 3 : 2,
      accounts: [
        { platform: "gmail", num: 2, noWarm: true, noUpload: true },
        ...(isM2
          ? []
          : [
              {
                platform: "youtube",
                num: 2,
                ...(isDelayedWave12 ? { warmStartDay: 4 } : {}),
              },
            ]),
        {
          platform: "tiktok",
          num: 2,
          linkPlatform: "gmail",
          linkNum: 2,
          ...(isM1 ? { warmStartDay: 4 } : {}),
        },
        {
          platform: "instagram",
          num: 2,
          linkPlatform: "gmail",
          linkNum: 2,
          ...(isDelayedWave12 ? { createDay: 6, warmStartDay: 6 } : {}),
        },
      ],
    },
  ];

  // 1. Creation tasks (omitidas desde Día 4 / 11/12)
  waves.forEach((w) => {
    w.accounts.forEach((a) => {
      const cDay = a.createDay ?? w.createDay;
      if (cDay >= 4) return;
      const sc = shortCode[a.platform];
      const task = { id: `d${cDay}_c_${sc}${a.num}`, action: "create", platform: a.platform, num: a.num };
      if (a.linkPhone) task.linkPhone = true;
      if (a.linkPlatform) {
        task.linkPlatform = a.linkPlatform;
        task.linkNum = a.linkNum;
      }
      add(cDay, task);
    });
  });

  // 2. Warm tasks (2 days per account: warmStartDay & warmStartDay + 1; omitidas desde Día 4 / 11/12)
  waves.forEach((w) => {
    w.accounts.filter((a) => !a.noWarm).forEach((a) => {
      const wStart = a.warmStartDay ?? w.warmStartDay;
      const sc = shortCode[a.platform];
      if (wStart < 4) {
        add(wStart, { id: `d${wStart}_w_${sc}${a.num}`, action: "warm", platform: a.platform, num: a.num });
      }
      if (wStart + 1 < 4) {
        add(wStart + 1, { id: `d${wStart + 1}_w_${sc}${a.num}`, action: "warm", platform: a.platform, num: a.num, fin: true });
      }
    });
  });

  // 3. Upload tasks: Round 1 = 7 days x 2 pieces/day (1/7..7/7), Round 2 = 7 days x 4 pieces/day (1/7..7/7)
  const maxUploadDay = waves.reduce(
    (acc, w) => Math.max(acc, ...w.accounts.map((a) => (a.warmStartDay ?? w.warmStartDay) + 15)),
    1
  );
  for (let day = 1; day <= maxUploadDay; day++) {
    waves.forEach((w) => {
      w.accounts.filter((a) => !a.noUpload).forEach((a) => {
        const uploadStart = (a.warmStartDay ?? w.warmStartDay) + 2;
        const uDay = day - uploadStart + 1;
        if (uDay < 1 || uDay > 14) return;
        const count = uDay <= 7 ? 2 : 4;
        const roundDay = uDay <= 7 ? uDay : uDay - 7;
        const sc = shortCode[a.platform];
        add(day, {
          id: `d${day}_u_${sc}${a.num}`,
          action: "upload",
          count,
          platform: a.platform,
          num: a.num,
          uploadDay: roundDay,
          totalRoundDays: 7,
        });
      });
    });
  }

  return Array.from(byDay.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([day, tasks]) => ({ day, tasks }));
}

const FARM_SCHEDULES_CACHE = {
  pc: [],
  m0: [],
  m1: buildFarmSchedule("m1"),
  m2: buildFarmSchedule("m2"),
  m3: buildFarmSchedule("m3"),
};

function getFarmScheduleForPhone(phoneId = "m1") {
  return FARM_SCHEDULES_CACHE[phoneId] || FARM_SCHEDULES_CACHE.m1;
}

function getFarmAccountHandle(phoneId, platform, num) {
  if (!phoneId || platform === "gmail" || typeof farmAccountsState === "undefined") return "";
  const m = /^m([1-3])$/.exec(String(phoneId));
  const phoneNum = m ? Number(m[1]) : Number(phoneId);
  if (!phoneNum) return "";
  const id = `${platform}_m${phoneNum}_${num}`;
  const row = (farmAccountsState?.rows || []).find((r) => r.id === id);
  const handle = row?.handle && row.handle !== "@cuenta" ? row.handle.trim() : "";
  return handle;
}

function farmAccountHtml(platform, num, phoneId = null) {
  const handle = getFarmAccountHandle(phoneId, platform, num);
  const pid = phoneId === "m0" || phoneId === "pc" ? phoneId : /^m\d+$/.test(String(phoneId || "")) ? Number(String(phoneId).slice(1)) : null;
  const row = pid !== null ? (farmAccountsState?.rows || []).find((r) => r.phone === pid && r.platform === platform && r.slot === num) : null;
  const pfpHtml = getAccountPfpHtml(row);
  const handleHtml = handle
    ? `<span class="farm-acct-handle" title="${escapeHtml(handle)}">${escapeHtml(handle)}</span>`
    : "";
  return `<span class="farm-acct-badge">${FARM_ICONS[platform] || ""}${pfpHtml}<span>${num}</span></span>${handleHtml}`;
}

function farmTaskCheckKeys(t) {
  if (t.action === "upload") {
    const n = Math.max(1, Number(t.count) || 1);
    return Array.from({ length: n }, (_, i) => `${t.id}_${i}`);
  }
  return [t.id];
}

function farmTaskCategoryIcon(t) {
  if (t.action === "create") return FARM_ICONS.star;
  if (t.action === "warm") return FARM_ICONS.fire;
  return FARM_ICONS.upload;
}

function farmTaskContentHtml(t, phoneId = null) {
  const acct = farmAccountHtml(t.platform, t.num, phoneId);
  if (t.action === "create") {
    const hasNamedHandle = Boolean(getFarmAccountHandle(phoneId, t.platform, t.num));
    let centerHtml = "";
    if (t.linkPhone) {
      centerHtml = `<span class="farm-slot-center" title="Vinculado al número">🔁 📞</span>`;
    } else if (t.linkPlatform && !hasNamedHandle) {
      centerHtml = `<span class="farm-slot-center" title="Vinculado a cuenta">🔁 ${farmAccountHtml(t.linkPlatform, t.linkNum)}</span>`;
    }
    if (!centerHtml) {
      return `<span class="farm-task-content is-two-col"><span class="farm-slot-left">${acct}</span><span class="farm-slot-right"></span></span>`;
    }
    return `<span class="farm-task-content"><span class="farm-slot-left">${acct}</span>${centerHtml}<span class="farm-slot-right"></span></span>`;
  }
  if (t.action === "warm") {
    const badge = t.fin
      ? `<span class="farm-note-pill is-fin">2/2 📅</span>`
      : `<span class="farm-note-pill">1/2 📅</span>`;
    return `<span class="farm-task-content is-two-col"><span class="farm-slot-left">${acct}</span><span class="farm-slot-right">${badge}</span></span>`;
  }
  const dayClass = t.uploadDay >= 7 ? "farm-note-pill is-fin" : "farm-note-pill";
  const dayBadge = `<span class="${dayClass}">${t.uploadDay}/7 📅</span>`;
  return `<span class="farm-task-content is-two-col"><span class="farm-slot-left"><span class="farm-upload-count">${t.count}</span><span class="farm-action-ic">${FARM_ICONS.video}</span>${acct}</span><span class="farm-slot-right">${dayBadge}</span></span>`;
}

const FIXED_PHONES = [
  { id: "pc", name: "PC", icon: "💻" },
  { id: "m0", name: "Móvil 0", icon: "📞" },
  { id: "m1", name: "Móvil 1", icon: "📞" },
  { id: "m2", name: "Móvil 2", icon: "📞" },
  { id: "m3", name: "Móvil 3", icon: "📞" },
];

function loadFarmState() {
  const byId = {};
  let activePhoneId = "m1";
  let platformFilter = "all";
  try {
    const raw = localStorage.getItem(FARM_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.phones)) {
        parsed.phones.forEach((p) => {
          if (p?.id) byId[p.id] = p;
        });
      }
      if (parsed?.activePhoneId && ["pc", "m0", "m1", "m2", "m3"].includes(parsed.activePhoneId)) {
        activePhoneId = parsed.activePhoneId;
      }
      if (parsed?.platformFilter) platformFilter = parsed.platformFilter;
    }
  } catch {}
  return {
    activePhoneId,
    platformFilter,
    phones: FIXED_PHONES.map((fp) => ({
      id: fp.id,
      name: fp.name,
      checked: byId[fp.id]?.checked && typeof byId[fp.id].checked === "object" ? byId[fp.id].checked : {},
    })),
  };
}

let farmState = loadFarmState();

function saveFarmState() {
  try {
    localStorage.setItem(FARM_STORAGE_KEY, JSON.stringify(farmState));
  } catch {}
  pushServerState("farm", farmState);
  if (typeof renderStudioDashboard === "function") renderStudioDashboard();
}

function getActiveFarmPhone() {
  return (
    farmState.phones.find((p) => p.id === farmState.activePhoneId) ||
    farmState.phones[0]
  );
}

function farmDayIsoDate(dayNum, phoneId = farmState?.activePhoneId) {
  const startDay = phoneId === "m3" ? 14 : 8;
  const dt = new Date(2026, 11, startDay + Math.max(0, Number(dayNum || 1) - 1));
  const yyyy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, "0");
  const dd = String(dt.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function farmDayDateLabel(dayNum, phoneId = farmState?.activePhoneId) {
  const iso = farmDayIsoDate(dayNum, phoneId);
  const [, mm, dd] = iso.split("-");
  return `${dd}/${mm}`;
}

const FARM_EXACT_HOURS_BY_NUM = {
  1: { 9: "9:02", 13: "13:06", 17: "17:06", 21: "21:02" },
  2: { 9: "9:06", 13: "13:02", 17: "17:02", 21: "21:06" },
  3: { 9: "9:04", 13: "13:08", 17: "17:08", 21: "21:04" },
  4: { 9: "9:08", 13: "13:04", 17: "17:04", 21: "21:08" },
};

function farmUploadSlots(t, count) {
  const baseHours = count === 2 ? ["9", "17"] : count === 4 ? ["9", "13", "17", "21"] : [];
  const hasExact = t?.platform === "youtube" || t?.platform === "instagram";
  const exactMap = hasExact ? FARM_EXACT_HOURS_BY_NUM[t.num] : null;
  const suffix = t?.platform === "tiktok" && (t.num === 3 || t.num === 4) ? "15" : "00";
  return baseHours.map((h) => ({
    hour: h,
    exact: (exactMap && exactMap[h]) || `${h}:${suffix}`,
  }));
}

function renderFarmTaskRowHtml(t, checkedMap, phoneId = null) {
  const keys = farmTaskCheckKeys(t);
  const allChecked = keys.every((k) => Boolean(checkedMap[k]));
  const catGutter = `<span class="farm-cat-gutter">${farmTaskCategoryIcon(t)}</span>`;
  const slots = t.action === "upload" ? farmUploadSlots(t, keys.length) : [];
  const chksHtml = keys
    .map((k, idx) => {
      const checkedAttr = Boolean(checkedMap[k]) ? "checked" : "";
      const slot = slots[idx];
      if (slot) {
        return `<label class="farm-chk-box" title="${slot.exact}"><input type="checkbox" class="farm-task-chk" data-check-key="${escapeHtml(k)}" ${checkedAttr} aria-label="Pieza ${idx + 1} (${slot.exact})" /><span class="farm-chk-hour">${slot.hour}</span></label>`;
      }
      return `<input type="checkbox" class="farm-task-chk" data-check-key="${escapeHtml(k)}" ${checkedAttr} aria-label="Pieza ${idx + 1}" />`;
    })
    .join("");
  if (keys.length === 1) {
    return `
      <label class="farm-task-item ${allChecked ? "is-done" : ""}">
        ${catGutter}
        <span class="farm-chk-group">${chksHtml}</span>
        ${farmTaskContentHtml(t, phoneId)}
      </label>
    `;
  }
  return `
    <div class="farm-task-item ${allChecked ? "is-done" : ""}">
      ${catGutter}
      <span class="farm-chk-group">${chksHtml}</span>
      ${farmTaskContentHtml(t, phoneId)}
    </div>
  `;
}

const farmStripOffsets = {};
const farmOpenSections = {
  all: true,
  youtube: false,
  tiktok: false,
  instagram: false,
};

function getVisibleFarmCols() {
  if (window.innerWidth <= 680) return 1;
  if (window.innerWidth <= 1020) return 2;
  return 3;
}

function updateFarmCarouselUI(sectionEl, stripId) {
  const viewport = sectionEl.querySelector(".farm-strip-viewport");
  const prevBtn = sectionEl.querySelector('[data-carousel-dir="prev"]');
  const nextBtn = sectionEl.querySelector('[data-carousel-dir="next"]');
  if (!viewport) return;
  const totalCards = Number(viewport.dataset.cardCount || 0);
  const cols = getVisibleFarmCols();
  const maxOffset = Math.max(0, totalCards - cols);
  const offset = Math.max(0, Math.min(maxOffset, farmStripOffsets[stripId] || 0));
  farmStripOffsets[stripId] = offset;
  viewport.style.setProperty("--offset", String(offset));
  if (prevBtn) prevBtn.disabled = offset <= 0;
  if (nextBtn) nextBtn.disabled = offset >= maxOffset;
}

const FARM_PHONE_SIM_INFO = {
  0: {
    linea: "694 44 00 14",
    pin: "4891",
    puk: "-",
    iccid: "8934013322643253953",
  },
  1: {
    linea: "644 57 94 54",
    pin: "8060",
    puk: "82814519",
    iccid: "8934013322643319036",
  },
  2: {
    linea: "644 57 96 19",
    pin: "3367",
    puk: "78772280",
    iccid: "8934013322643042687",
  },
  3: { linea: "-", pin: "-", puk: "-", iccid: "-" },
};
const FARM_PHONE_APPLE_INFO = {
  0: {
    email: "alexcozy@icloud.com",
    pass: "Ab526a87",
    meta: "Alejandro Bustillo, 18/06/1999",
  },
  1: {
    email: "lilbarbacoa@icloud.com",
    pass: "Ab526a87",
    meta: "Paco Díaz, 15/10/00",
  },
  2: {
    email: "motonetaloca@icloud.com",
    pass: "Ab526a87",
    meta: "Marcos Zuleimón, 13/08/2000",
  },
};
let openPhoneSimKey = null;

const FARM_APPLE_ICON_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z"/></svg>`;

function renderPhoneApplePopoverHtml(phoneNum, triggerKey, showEmptyFallback = false) {
  const appleInfo =
    FARM_PHONE_APPLE_INFO[phoneNum] ||
    (showEmptyFallback ? { email: "-", pass: "-", meta: "-" } : null);
  if (!appleInfo) return "";
  const isAppleOpen = farmAccountsState.openAppleRowId === triggerKey;
  return `
    <div class="acct-apple-wrap">
      <button type="button" class="acct-apple-btn ${isAppleOpen ? "active" : ""}" data-apple-row="${escapeHtml(triggerKey)}" aria-expanded="${isAppleOpen}" title="Ver cuenta Apple">${FARM_APPLE_ICON_SVG}</button>
      <div class="acct-apple-bubble" ${isAppleOpen ? "" : "hidden"}>
        <div class="acct-apple-line">${escapeHtml(appleInfo.email)}</div>
        <div class="acct-apple-line acct-apple-pass">${escapeHtml(appleInfo.pass)}</div>
        <div class="acct-apple-line acct-apple-meta">${escapeHtml(appleInfo.meta)}</div>
      </div>
    </div>
  `;
}

function renderFarmWorkspace() {
  if (!el.farmPhonesTabs || !el.farmCalendarGrid) return;
  const activePhone = getActiveFarmPhone();
  if (!activePhone) return;
  farmState.activePhoneId = activePhone.id;

  const activePhoneNum = /^m[0-3]$/.test(activePhone.id) ? Number(activePhone.id.slice(1)) : null;
  const activeSimInfo = activePhoneNum !== null ? FARM_PHONE_SIM_INFO[activePhoneNum] : null;
  const phoneNumHtml =
    activeSimInfo && activeSimInfo.linea && activeSimInfo.linea !== "-"
      ? `<span class="farm-phone-number-pill" title="Número de ${escapeHtml(activePhone.name)}">${escapeHtml(activeSimInfo.linea)}</span>`
      : "";
  const topAppleHtml = activePhoneNum !== null ? renderPhoneApplePopoverHtml(activePhoneNum, `top_m${activePhoneNum}`, true) : "";

  el.farmPhonesTabs.innerHTML =
    farmState.phones
      .map((p) => {
        const fp = FIXED_PHONES.find((x) => x.id === p.id);
        const isAct = p.id === activePhone.id;
        return `<button type="button" class="farm-phone-tab ${isAct ? "active" : ""}" data-phone-id="${escapeHtml(p.id)}"><span>${fp?.icon || "📞"} ${escapeHtml(p.name)}</span></button>`;
      })
      .join("") +
    phoneNumHtml +
    topAppleHtml;

  el.farmPhonesTabs.querySelectorAll(".farm-phone-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      farmState.activePhoneId = btn.dataset.phoneId;
      saveFarmState();
      renderFarmWorkspace();
      if (el.farmCalendarGrid) {
        el.farmCalendarGrid.classList.remove("farm-tab-entering");
        void el.farmCalendarGrid.offsetWidth;
        el.farmCalendarGrid.classList.add("farm-tab-entering");
      }
    });
  });

  el.farmPhonesTabs.querySelectorAll("[data-apple-row]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const key = btn.dataset.appleRow;
      openPhoneSimKey = null;
      farmAccountsState.openEmailRowId = null;
      farmAccountsState.openHandleRowId = null;
      farmAccountsState.openAppleRowId = farmAccountsState.openAppleRowId === key ? null : key;
      renderFarmWorkspace();
      renderFarmWorkload();
      renderFarmAccounts();
    });
  });

  const checkedMap = activePhone.checked || {};
  const activeFilter = farmState.platformFilter || "all";
  el.farmFilterBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.farmFilter === activeFilter);
  });

  if (activePhone.id === "pc") {
    el.farmCalendarGrid.innerHTML = `
      <div class="farm-device-accounts-card">
        <span class="words-hint">Sin tareas</span>
      </div>
    `;
    return;
  }

  if (activePhone.id === "m0") {
    const m0Accts = (farmAccountsState?.rows || []).filter((r) => r.phone === "m0");
    const m0ById = new Map(m0Accts.map((r) => [r.id, r]));
    const cardsHtml = [];
    for (let dayIdx = 0; dayIdx < 14; dayIdx++) {
      const dt = new Date(2026, 11, 10 + dayIdx);
      const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
      const dd = String(dt.getDate()).padStart(2, "0");
      const mm = String(dt.getMonth() + 1).padStart(2, "0");
      const allDayTasks = getStudioBlocksForDate(iso, { includeFarm: false }).filter((t) => {
        const m0Targets = (t.accounts || []).filter((aid) => m0ById.has(aid));
        if (m0Targets.length === 0) return false;
        if (activeFilter === "all") return true;
        return m0Targets.some((aid) => m0ById.get(aid)?.platform === activeFilter);
      });
      if (allDayTasks.length === 0) continue;
      const isComplete = allDayTasks.every((t) => t.status === "done");
      const rowsHtml = allDayTasks
        .map((t) => {
          const isDone = t.status === "done";
          const chipsHtml = (t.accounts || [])
            .map((aid) => {
              const acc = (farmAccountsState?.rows || []).find((r) => r.id === aid);
              if (!acc) return "";
              return `<span class="farm-acct-badge">${FARM_ICONS[acc.platform] || ""}${getAccountPfpHtml(acc)}<span>${escapeHtml(acc.handle)}</span></span>`;
            })
            .join("");
          return `
            <label class="farm-task-item ${isDone ? "is-done" : ""}">
              <input type="checkbox" class="farm-m0-task-chk" data-m0-source="${escapeHtml(t.source)}" data-m0-id="${escapeHtml(t.id)}" data-m0-rec-id="${escapeHtml(t.recId || "")}" data-m0-date="${escapeHtml(iso)}" ${isDone ? "checked" : ""} />
              <span class="farm-m0-task-copy">
                <span class="farm-m0-task-top">
                  ${getStudioTaskTimePillHtml(t)}
                  ${getStudioTaskActionIconHtml(t)}
                  <strong>${escapeHtml(t.title)}</strong>
                </span>
                <span class="farm-m0-chips">${chipsHtml}</span>
              </span>
            </label>
          `;
        })
        .join("");

      cardsHtml.push(`
        <article class="farm-day-card ${isComplete ? "is-complete" : ""}">
          <div class="farm-day-head">
            <span class="farm-day-title">DÍA ${dayIdx + 1}</span>
            <span class="farm-day-date">${dd}/${mm}</span>
          </div>
          <div class="farm-group">${rowsHtml}</div>
        </article>
      `);
    }

    el.farmCalendarGrid.innerHTML = cardsHtml.length
      ? `
        <section class="farm-strip-section farm-collapsible is-open" data-strip-section="m0_all">
          <div class="farm-strip-carousel">
            <button type="button" class="farm-carousel-btn" data-carousel-dir="prev" data-strip-id="m0_all" aria-label="Día anterior">◀</button>
            <div class="farm-strip-viewport" data-card-count="${cardsHtml.length}">
              <div class="farm-strip-track">${cardsHtml.join("")}</div>
            </div>
            <button type="button" class="farm-carousel-btn" data-carousel-dir="next" data-strip-id="m0_all" aria-label="Día siguiente">▶</button>
          </div>
        </section>
      `
      : `<div class="farm-device-accounts-card"><span class="words-hint">Sin tareas</span></div>`;

    el.farmCalendarGrid.querySelectorAll("[data-strip-section]").forEach((sectionEl) => {
      const sid = sectionEl.dataset.stripSection;
      updateFarmCarouselUI(sectionEl, sid);
      sectionEl.querySelectorAll(".farm-carousel-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const dir = btn.dataset.carouselDir === "next" ? 1 : -1;
          farmStripOffsets[sid] = (farmStripOffsets[sid] || 0) + dir;
          updateFarmCarouselUI(sectionEl, sid);
        });
      });
    });

    el.farmCalendarGrid.querySelectorAll(".farm-m0-task-chk").forEach((chk) => {
      chk.addEventListener("change", () => {
        toggleStudioTaskDone({
          source: chk.dataset.m0Source,
          id: chk.dataset.m0Id,
          recId: chk.dataset.m0RecId,
          date: chk.dataset.m0Date,
        }, chk.checked);
      });
    });
    bindInlineTimePillEditors(el.farmCalendarGrid, () => renderFarmWorkspace());
    return;
  }

  const phoneSchedule = getFarmScheduleForPhone(activePhone.id);

  function renderDayCards(filterFn, { showDividers = false, alignAllDays = false } = {}) {
    return phoneSchedule.map((daySpec) => {
      const visibleTasks = daySpec.tasks.filter(filterFn);
      if (visibleTasks.length === 0) {
        return alignAllDays ? `<div class="farm-day-spacer" aria-hidden="true"></div>` : "";
      }

      const allKeys = visibleTasks.flatMap(farmTaskCheckKeys);
      const isComplete = allKeys.length > 0 && allKeys.every((k) => Boolean(checkedMap[k]));
      const rowsHtml = visibleTasks
        .map((t, idx) => {
          const needDivider = showDividers && idx > 0 && visibleTasks[idx - 1].action !== t.action;
          const sep = needDivider ? `<div class="farm-section-divider" aria-hidden="true"></div>` : "";
          return sep + renderFarmTaskRowHtml(t, checkedMap, activePhone.id);
        })
        .join("");

      return `
        <article class="farm-day-card ${isComplete ? "is-complete" : ""}">
          <div class="farm-day-head">
            <span class="farm-day-title">DÍA ${daySpec.day}</span>
            <span class="farm-day-date">${farmDayDateLabel(daySpec.day, activePhone.id)}</span>
          </div>
          <div class="farm-group">${rowsHtml}</div>
        </article>
      `;
    }).filter(Boolean);
  }

  const allCards = renderDayCards((t) => activeFilter === "all" || t.platform === activeFilter, {
    showDividers: true,
    alignAllDays: false,
  });
  const allOpen = Boolean(farmOpenSections.all);
  const allSectionHtml = `
    <section class="farm-strip-section farm-collapsible ${allOpen ? "is-open" : ""}" data-strip-section="all">
      <button type="button" class="farm-collapse-btn" data-collapse-key="all" aria-expanded="${allOpen}">
        <span class="farm-collapse-chevron" aria-hidden="true">▸</span>
        <span class="farm-strip-title">📅 Todas las tareas</span>
      </button>
      <div class="farm-collapse-body" ${allOpen ? "" : "hidden"}>
        <div class="farm-strip-carousel">
          <button type="button" class="farm-carousel-btn" data-carousel-dir="prev" data-strip-id="all" aria-label="Día anterior">◀</button>
          <div class="farm-strip-viewport" data-card-count="${allCards.length}">
            <div class="farm-strip-track">${allCards.join("")}</div>
          </div>
          <button type="button" class="farm-carousel-btn" data-carousel-dir="next" data-strip-id="all" aria-label="Día siguiente">▶</button>
        </div>
      </div>
    </section>
  `;

  const accountGroups = [
    { platform: "youtube", label: "YouTube", nums: [1, 2, 3, 4] },
    { platform: "tiktok", label: "TikTok", nums: [1, 2, 3, 4] },
    { platform: "instagram", label: "Instagram", nums: [1, 2, 3, 4] },
  ];

  const groupsHtml = accountGroups
    .filter((grp) => activeFilter === "all" || grp.platform === activeFilter)
    .map((grp) => {
      const isOpen = Boolean(farmOpenSections[grp.platform]);
      const rowsHtml = grp.nums
        .map((num) => {
          const cards = renderDayCards((t) => t.platform === grp.platform && t.num === num, {
            showDividers: false,
            alignAllDays: true,
          });
          return `
            <div class="farm-account-row">
              <div class="farm-strip-title">${farmAccountHtml(grp.platform, num, activePhone.id)}</div>
              <div class="farm-strip-track">${cards.join("")}</div>
            </div>
          `;
        })
        .join("");

      return `
        <div class="farm-platform-group farm-collapsible ${isOpen ? "is-open" : ""}" data-strip-section="${grp.platform}">
          <button type="button" class="farm-collapse-btn farm-platform-toggle" data-collapse-key="${grp.platform}" aria-expanded="${isOpen}">
            <span class="farm-collapse-chevron" aria-hidden="true">▸</span>
            <span class="farm-platform-heading">${FARM_ICONS[grp.platform]}<span>${grp.label}</span></span>
          </button>
          <div class="farm-collapse-body" ${isOpen ? "" : "hidden"}>
            <div class="farm-strip-carousel">
              <button type="button" class="farm-carousel-btn" data-carousel-dir="prev" data-strip-id="${grp.platform}" aria-label="Día anterior">◀</button>
              <div class="farm-strip-viewport" data-card-count="${phoneSchedule.length}">
                <div class="farm-group-rows">${rowsHtml}</div>
              </div>
              <button type="button" class="farm-carousel-btn" data-carousel-dir="next" data-strip-id="${grp.platform}" aria-label="Día siguiente">▶</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  el.farmCalendarGrid.innerHTML = allSectionHtml + groupsHtml;

  el.farmCalendarGrid.querySelectorAll("[data-collapse-key]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.collapseKey;
      const nextOpen = !farmOpenSections[key];
      farmOpenSections[key] = nextOpen;
      const container = btn.closest(".farm-collapsible");
      if (container) {
        container.classList.toggle("is-open", nextOpen);
        const body = container.querySelector(":scope > .farm-collapse-body");
        if (body) body.hidden = !nextOpen;
        btn.setAttribute("aria-expanded", nextOpen ? "true" : "false");
        if (nextOpen) {
          if (container.dataset.stripSection) {
            updateFarmCarouselUI(container, container.dataset.stripSection);
          }
          container.querySelectorAll("[data-strip-section]").forEach((sec) => {
            updateFarmCarouselUI(sec, sec.dataset.stripSection);
          });
        }
      }
    });
  });

  el.farmCalendarGrid.querySelectorAll("[data-strip-section]").forEach((sectionEl) => {
    const sid = sectionEl.dataset.stripSection;
    updateFarmCarouselUI(sectionEl, sid);
    sectionEl.querySelectorAll(".farm-carousel-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dir = btn.dataset.carouselDir === "next" ? 1 : -1;
        farmStripOffsets[sid] = (farmStripOffsets[sid] || 0) + dir;
        updateFarmCarouselUI(sectionEl, sid);
      });
    });
  });

  el.farmCalendarGrid.querySelectorAll(".farm-task-chk").forEach((chk) => {
    chk.addEventListener("change", () => {
      const phone = getActiveFarmPhone();
      if (!phone) return;
      if (!phone.checked) phone.checked = {};
      phone.checked[chk.dataset.checkKey] = chk.checked;
      saveFarmState();
      renderFarmWorkspace();
    });
  });
}

function renderFarmPhoneBadgePopover(phoneNum, triggerKey, alignRight = false) {
  const info = FARM_PHONE_SIM_INFO[phoneNum] || { linea: "-", pin: "-", puk: "-", iccid: "-" };
  const isOpen = openPhoneSimKey === triggerKey;
  return `
    <div class="farm-sim-wrap">
      <button type="button" class="acct-phone-badge is-clickable ${isOpen ? "active" : ""}" data-sim-key="${escapeHtml(triggerKey)}" aria-expanded="${isOpen}" title="Ver datos de la línea">📞${phoneNum}</button>
      <div class="acct-apple-bubble ${alignRight ? "is-align-right" : ""}" ${isOpen ? "" : "hidden"}>
        <div class="acct-apple-line"><span class="sim-lbl">Línea:</span> <span class="sim-val">${escapeHtml(info.linea)}</span></div>
        <div class="acct-apple-line"><span class="sim-lbl">PIN:</span> <span class="sim-val">${escapeHtml(info.pin)}</span></div>
        <div class="acct-apple-line"><span class="sim-lbl">PUK:</span> <span class="sim-val">${escapeHtml(info.puk)}</span></div>
        <div class="acct-apple-line"><span class="sim-lbl">ICCID:</span> <span class="sim-val">${escapeHtml(info.iccid)}</span></div>
      </div>
    </div>
  `;
}

function renderFarmWorkload() {
  if (!el.farmWorkload) return;
  const morningWaves = [
    { time: "7:00", num: 1 },
    { time: "7:15", num: 2 },
    { time: "7:30", num: 3 },
    { time: "7:45", num: 4 },
  ];
  const tiktokWaves = [
    { time: "9:00", afterTime: "9:15" },
    { time: "13:00", afterTime: "13:15" },
    { time: "17:00", afterTime: "17:15" },
    { time: "21:00", afterTime: "21:15" },
  ];

  const renderTitlePhones = (prefix) =>
    `<span class="wl-title-phones">${[1, 2, 3].map((n) => renderFarmPhoneBadgePopover(n, `${prefix}_${n}`, true)).join("")}</span>`;
  const gapBetween = `
    <div class="wl-gap-row" title="15 minutos de modo avión">
      <div class="wl-gap-col">
        <span class="wl-dot" aria-hidden="true"></span>
        <span class="wl-gap-plane">✈️15'</span>
        <span class="wl-dot" aria-hidden="true"></span>
      </div>
    </div>
  `;
  const gapEnd = `
    <div class="wl-gap-row" title="15 minutos de modo avión">
      <div class="wl-gap-col">
        <span class="wl-dot" aria-hidden="true"></span>
        <span class="wl-gap-plane">✈️15'</span>
      </div>
    </div>
  `;

  const morningHtml = morningWaves
    .map((w, idx) => {
      const step = `
        <div class="wl-step">
          <span class="wl-time">${w.time}</span>
          <span class="wl-desc"><strong>4 Shorts</strong> en ${farmAccountHtml("youtube", w.num)} y <strong>4 Reels</strong> en ${farmAccountHtml("instagram", w.num)}</span>
        </div>
      `;
      return step + (idx < morningWaves.length - 1 ? gapBetween : gapEnd);
    })
    .join("");

  const tiktokHtml = tiktokWaves
    .map(
      (tw) => `
      <div class="wl-tt-slot">
        <div class="wl-step">
          <span class="wl-time">${tw.time}</span>
          <span class="wl-desc"><strong>1 TikTok</strong> en ${farmAccountHtml("tiktok", 1)} y <strong>1 TikTok</strong> en ${farmAccountHtml("tiktok", 2)}</span>
        </div>
        ${gapBetween}
        <div class="wl-step">
          <span class="wl-time">${tw.afterTime}</span>
          <span class="wl-desc"><strong>1 TikTok</strong> en ${farmAccountHtml("tiktok", 3)} y <strong>1 TikTok</strong> en ${farmAccountHtml("tiktok", 4)}</span>
        </div>
        ${gapEnd}
      </div>
    `
    )
    .join("");

  el.farmWorkload.innerHTML = `
    <div class="farm-workload-head">
      <div>
        <span class="phase-pill phase-pill-cyan">WORKLOAD</span>
        <h3>Rutina diaria de publicación</h3>
        <p class="results-meta">1h por la mañana para programar YT + IG · 1h repartida durante el día para subir TikTok al momento.</p>
      </div>
    </div>
    <div class="farm-workload-grid">
      <div class="wl-card">
        <div class="wl-card-title">
          <span class="wl-title-label">${FARM_ICONS.youtube}${FARM_ICONS.instagram}<span>Programar</span></span>
          ${renderTitlePhones("wl_prog")}
        </div>
        <div class="wl-timeline">${morningHtml}</div>
      </div>
      <div class="wl-card">
        <div class="wl-card-title">
          <span class="wl-title-label">${FARM_ICONS.tiktok}<span>Subir</span></span>
          ${renderTitlePhones("wl_sub")}
        </div>
        <div class="wl-tt-grid">${tiktokHtml}</div>
      </div>
    </div>
  `;
}

const FARM_ACCOUNTS_STORAGE_KEY = "clipeadora_farm_accounts_v1";

const FARM_DEFAULT_HANDLES = {
  tiktok_m1_1: "@TelAvivSounds",
  tiktok_m1_2: "@TeVasAEnterraL",
  youtube_m1_1: "@GelatinosoTV",
};

const FARM_GMAIL_INFO = {
  m1_1: {
    email: "detrimetriosis@gmail.com",
    pass: "Ab526a87",
    meta: "Ron Cepeda, 14/04/00",
  },
  m1_2: {
    email: "pininfarinero@gmail.com",
    pass: "Ab526a87",
    meta: "Peter Fow, 17/04/00",
  },
  m2_1: {
    email: "preopsecado@gmail.com",
    pass: "Ab526a87",
    meta: "Martín Palomino, 12/02/00",
  },
  m2_2: {
    email: "cucurrumio@gmail.com",
    pass: "Ab526a87",
    meta: "Greg Aranda, 12/02/00",
  },
};

function buildDefaultFarmAccounts() {
  const rows = [
    // PC primero
    {
      id: "youtube_pc_1",
      platform: "youtube",
      phone: "pc",
      slot: 0,
      handle: "@quieressertupropiojefeono",
      email: "",
      password: "",
    },
    {
      id: "tiktok_pc_1",
      platform: "tiktok",
      phone: "pc",
      slot: 0,
      handle: "@gooneador",
      email: "",
      password: "",
    },
    {
      id: "facebook_pc_1",
      platform: "facebook",
      phone: "pc",
      slot: 0,
      handle: "@unked",
      pfp: "/dashboard/pfps/facebook_unked.jpg",
      email: "",
      password: "",
    },
    { id: "facebook_pc_2", platform: "facebook", phone: "pc", slot: 0, handle: "@clubelitista", email: "", password: "" },
    { id: "instagram_pc_1", platform: "instagram", phone: "pc", slot: 0, handle: "@clubelitista", email: "", password: "" },
    { id: "youtube_pc_2", platform: "youtube", phone: "pc", slot: 0, handle: "@clubelitista", email: "", password: "" },
    { id: "facebook_pc_3", platform: "facebook", phone: "pc", slot: 0, handle: "@mediotramo", email: "", password: "" },
    { id: "instagram_pc_2", platform: "instagram", phone: "pc", slot: 0, handle: "@mediotramo", email: "", password: "" },
    { id: "youtube_pc_3", platform: "youtube", phone: "pc", slot: 0, handle: "@mediotramo", email: "", password: "" },
    { id: "tiktok_pc_2", platform: "tiktok", phone: "pc", slot: 0, handle: "@mediotramo", email: "", password: "" },
    { id: "youtube_pc_4", platform: "youtube", phone: "pc", slot: 0, handle: "@LosDel1PorCiento", email: "", password: "" },
    // Móvil 0 después
    {
      id: "youtube_m0_1",
      platform: "youtube",
      phone: "m0",
      slot: 0,
      handle: "@unkedition",
      email: "",
      password: "",
    },
    {
      id: "youtube_m0_2",
      platform: "youtube",
      phone: "m0",
      slot: 0,
      handle: "@tresilllo",
      email: "",
      password: "",
    },
    {
      id: "youtube_m0_3",
      platform: "youtube",
      phone: "m0",
      slot: 0,
      handle: "@unkdrop",
      email: "",
      password: "",
    },
    {
      id: "tiktok_m0_1",
      platform: "tiktok",
      phone: "m0",
      slot: 0,
      handle: "@tresilllo",
      email: "",
      password: "",
    },
    {
      id: "tiktok_m0_2",
      platform: "tiktok",
      phone: "m0",
      slot: 0,
      handle: "@barrometro",
      email: "",
      password: "",
    },
    {
      id: "tiktok_m0_3",
      platform: "tiktok",
      phone: "m0",
      slot: 0,
      handle: "@radio.del.gta",
      email: "",
      password: "",
    },
    {
      id: "tiktok_m0_5",
      platform: "tiktok",
      phone: "m0",
      slot: 0,
      handle: "@unkedition",
      email: "",
      password: "",
    },
    {
      id: "instagram_m0_1",
      platform: "instagram",
      phone: "m0",
      slot: 0,
      handle: "@unkedition",
      email: "",
      password: "",
    },
    {
      id: "instagram_m0_2",
      platform: "instagram",
      phone: "m0",
      slot: 0,
      handle: "@furbolistico",
      email: "",
      password: "",
    },
    {
      id: "instagram_m0_3",
      platform: "instagram",
      phone: "m0",
      slot: 0,
      handle: "@13unk",
      email: "",
      password: "",
    },
  ];

  // Móvil 1, 2 y 3 ordenados por correo
  const platforms = ["youtube", "tiktok", "instagram"];
  for (let phoneNum = 1; phoneNum <= 3; phoneNum++) {
    for (let acctSlot = 1; acctSlot <= 4; acctSlot++) {
      platforms.forEach((platform) => {
        const id = `${platform}_m${phoneNum}_${acctSlot}`;
        const gKey = `m${phoneNum}_${acctSlot}`;
        rows.push({
          id,
          platform,
          phone: phoneNum,
          slot: acctSlot,
          handle: FARM_DEFAULT_HANDLES[id] || "@cuenta",
          email: FARM_GMAIL_INFO[gKey]?.email || `gmail${acctSlot}.m${phoneNum}@gmail.com`,
          password: platform === "tiktok" ? "" : "Ab526a87",
        });
      });
    }
  }
  return rows;
}

const FARM_DEFAULT_PFPS = {
  instagram_m0_2: "/dashboard/pfps/instagram_furbolistico.jpg",
  instagram_m0_1: "/dashboard/pfps/instagram_unkedition.jpg",
  tiktok_pc_1: "/dashboard/pfps/tiktok_gooneador.jpeg",
  tiktok_m0_1: "/dashboard/pfps/tiktok_tresilllo.jpeg",
  tiktok_m0_5: "/dashboard/pfps/tiktok_unkedition.jpg",
  tiktok_m1_2: "/dashboard/pfps/tiktok_furbolistico.jpg",
  youtube_m0_1: "/dashboard/pfps/youtube_unkedition.jpg",
};

const _LEGACY_PFP_MAP = {
  "/dashboard/pfps/ig_furbolistico.jpg": "/dashboard/pfps/instagram_furbolistico.jpg",
  "/dashboard/pfps/ig_unkedition.jpg": "/dashboard/pfps/instagram_unkedition.jpg",
  "/dashboard/pfps/tt_gooneador.jpeg": "/dashboard/pfps/tiktok_gooneador.jpeg",
  "/dashboard/pfps/tt_tresilllo.jpeg": "/dashboard/pfps/tiktok_tresilllo.jpeg",
  "/dashboard/pfps/yt_unkedition.jpg": "/dashboard/pfps/youtube_unkedition.jpg",
};

function getAccountPfpHtml(acc, cls = "acct-pfp-mini") {
  if (!acc || !acc.pfp) return "";
  return `<img class="${cls}" src="${escapeHtml(acc.pfp)}" alt="" loading="lazy" />`;
}

function getAccountProfileUrl(acc) {
  if (!acc) return "";
  const h = String(acc.handle || "").trim().replace(/^@+/, "");
  if (!h || h.toLowerCase() === "cuenta") return "";
  if (acc.platform === "youtube") return `https://www.youtube.com/@${encodeURIComponent(h)}`;
  if (acc.platform === "tiktok") return `https://www.tiktok.com/@${encodeURIComponent(h)}`;
  if (acc.platform === "instagram") return `https://www.instagram.com/${encodeURIComponent(h)}/`;
  return "";
}

function repairMojibakeStr(val) {
  let s = String(val ?? "");
  if (!s) return s;
  for (let i = 0; i < 3; i++) {
    if (!/[ÃÂðï]/.test(s)) break;
    if (!Array.from(s).every((ch) => ch.charCodeAt(0) <= 255)) break;
    try {
      const fixed = decodeURIComponent(escape(s));
      if (!fixed || fixed === s) break;
      s = fixed;
    } catch {
      break;
    }
  }
  return s;
}

function loadFarmAccountsState() {
  const defaults = buildDefaultFarmAccounts();
  let savedById = {};
  let filter = "all";
  try {
    const raw = localStorage.getItem(FARM_ACCOUNTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.byId && typeof parsed.byId === "object") savedById = parsed.byId;
      if (parsed?.filter) filter = parsed.filter;
    }
  } catch {}
  return {
    filter,
    museumFilter: "all",
    museumDevFilter: "all",
    editingMuseumId: null,
    editingMuseumField: null,
    lookingUpFollowers: false,
    openAppleRowId: null,
    openEmailRowId: null,
    openHandleRowId: null,
    revealedIds: new Set(),
    rows: defaults.map((d) => {
      const savedHandle = savedById[d.id]?.handle;
      const handle = repairMojibakeStr(
        typeof savedHandle === "string" && savedHandle.trim().length > 0
          ? savedHandle
          : d.handle
      );
      const savedPass = savedById[d.id]?.password;
      const password =
        d.platform === "tiktok"
          ? ""
          : d.phone === "pc" || d.phone === "m0"
            ? (savedPass || "")
            : !savedPass || savedPass === "-" || /^ClipM\d+#\d+$/.test(savedPass)
              ? d.password
              : savedPass;
      const isFarmPhone = typeof d.phone === "number";
      const gKey = isFarmPhone ? `m${d.phone}_${d.slot}` : "";
      const savedEmail = savedById[d.id]?.email;
      const email =
        isFarmPhone && FARM_GMAIL_INFO[gKey] && (!savedEmail || /^gmail\d+\.m\d+@gmail\.com$/i.test(savedEmail))
          ? d.email
          : (savedEmail ?? d.email);
      const rawPfp = savedById[d.id]?.pfp || "";
      const pfp = _LEGACY_PFP_MAP[rawPfp] || rawPfp || FARM_DEFAULT_PFPS[d.id] || "";
      const displayName = repairMojibakeStr(savedById[d.id]?.displayName || "");
      const followers = repairMojibakeStr(savedById[d.id]?.followers || "");
      const followersStatus = savedById[d.id]?.followersStatus || "";
      return {
        ...d,
        handle,
        email,
        password,
        pfp,
        displayName,
        followers,
        followersStatus,
      };
    }),
  };
}

let farmAccountsState = loadFarmAccountsState();

function saveFarmAccountsState() {
  try {
    const byId = {};
    farmAccountsState.rows.forEach((r) => {
      byId[r.id] = {
        handle: r.handle,
        email: r.email,
        password: r.password,
        pfp: r.pfp || "",
        displayName: r.displayName || "",
        followers: r.followers || "",
        followersStatus: r.followersStatus || "",
      };
    });
    const payload = { filter: farmAccountsState.filter, byId };
    localStorage.setItem(FARM_ACCOUNTS_STORAGE_KEY, JSON.stringify(payload));
    pushServerState("farm_accounts", payload);
  } catch {}
  if (typeof renderStudioDashboard === "function") renderStudioDashboard();
  if (typeof renderAccountsMuseum === "function") renderAccountsMuseum();
  if (typeof renderDerivativeStyles === "function" && state?.derivativeStyles?.length) renderDerivativeStyles();
}

function renderFarmAccounts() {
  if (!el.farmAccounts) return;
  const f = farmAccountsState.filter || "all";
  const visible = f === "all" ? farmAccountsState.rows : farmAccountsState.rows.filter((r) => r.platform === f);
  const ytCount = farmAccountsState.rows.filter((r) => r.platform === "youtube").length;
  const ttCount = farmAccountsState.rows.filter((r) => r.platform === "tiktok").length;
  const igCount = farmAccountsState.rows.filter((r) => r.platform === "instagram").length;

  const filterBtnsHtml = [
    { key: "all", html: `Todo (${farmAccountsState.rows.length})` },
    { key: "youtube", html: `${FARM_ICONS.youtube}<span>(${ytCount})</span>` },
    { key: "tiktok", html: `${FARM_ICONS.tiktok}<span>(${ttCount})</span>` },
    { key: "instagram", html: `${FARM_ICONS.instagram}<span>(${igCount})</span>` },
  ]
    .map(
      (b) =>
        `<button type="button" class="farm-filter-btn ${f === b.key ? "active" : ""}" data-acct-filter="${b.key}">${b.html}</button>`
    )
    .join("");

  const gmailIconSvg = FARM_ICONS.gmail;

  const rowsHtml = visible
    .map((r) => {
      const isFarmPhone = typeof r.phone === "number";
      const simPhoneNum = r.phone === "m0" ? 0 : isFarmPhone ? r.phone : null;
      const appleControlHtml = simPhoneNum !== null ? renderPhoneApplePopoverHtml(simPhoneNum, r.id, false) : "";
      const phoneControlHtml =
        simPhoneNum !== null
          ? renderFarmPhoneBadgePopover(simPhoneNum, `acct_${r.id}`, false)
          : `<span class="acct-phone-badge" title="PC">💻 PC</span>`;
      const slotNum = r.slot || Number(String(r.id).split("_").pop()) || 1;
      const gKey = isFarmPhone ? `m${r.phone}_${slotNum}` : "";
      const gInfo = gKey ? FARM_GMAIL_INFO[gKey] : null;
      const isEmailOpen = farmAccountsState.openEmailRowId === r.id;
      const isHandleOpen = farmAccountsState.openHandleRowId === r.id;
      const emailBubbleBody = gInfo
        ? `
            <div class="acct-apple-line">${escapeHtml(gInfo.email)}</div>
            <div class="acct-apple-line acct-apple-pass">${escapeHtml(gInfo.pass)}</div>
            <div class="acct-apple-line acct-apple-meta">${escapeHtml(gInfo.meta)}</div>
          `
        : `<input type="text" class="acct-email-bubble-input" data-acct-field="email" data-acct-id="${escapeHtml(r.id)}" value="${escapeHtml(r.email)}" placeholder="correo@gmail.com" aria-label="Correo" />`;
      const emailBtnLabel = isFarmPhone
        ? `<span>📞${r.phone}</span>${gmailIconSvg}<span>${slotNum}</span>`
        : `${gmailIconSvg}<span>${r.email ? escapeHtml(r.email) : "-"}</span>`;
      const emailControlHtml = `
        <div class="acct-email-wrap">
          <button type="button" class="acct-email-btn ${isEmailOpen ? "active" : ""}" data-email-row="${escapeHtml(r.id)}" aria-expanded="${isEmailOpen}" title="Ver o editar correo">
            ${emailBtnLabel}
          </button>
          <div class="acct-apple-bubble" ${isEmailOpen ? "" : "hidden"}>
            ${emailBubbleBody}
          </div>
        </div>
      `;
      const handlePassHtml = r.password
        ? `<div class="acct-apple-line acct-apple-pass">${escapeHtml(r.password)}</div>`
        : "";
      const handleControlHtml = `
        <div class="acct-handle-wrap">
          <button type="button" class="acct-handle-btn ${isHandleOpen ? "active" : ""}" data-handle-row="${escapeHtml(r.id)}" aria-expanded="${isHandleOpen}" title="${r.password ? "Ver contraseña" : "Editar cuenta"}">${escapeHtml(r.handle)}</button>
          <div class="acct-apple-bubble is-align-right" ${isHandleOpen ? "" : "hidden"}>
            ${handlePassHtml}
            <input type="text" class="acct-email-bubble-input" data-acct-field="handle" data-acct-id="${escapeHtml(r.id)}" value="${escapeHtml(r.handle)}" aria-label="Nombre de cuenta" />
          </div>
        </div>
      `;

      return `
        <tr>
          <td><div class="acct-phone-cell">${phoneControlHtml}${appleControlHtml}</div></td>
          <td>${emailControlHtml}</td>
          <td>
            <div class="acct-name-cell">
              ${FARM_ICONS[r.platform] || ""}${getAccountPfpHtml(r)}
              ${handleControlHtml}
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  el.farmAccounts.innerHTML = `
    <div class="farm-accounts-head">
      <div>
        <span class="phase-pill phase-pill-cyan">CUENTAS</span>
        <h3>Cuentas (${visible.length})</h3>
      </div>
      <div class="farm-filter-pills" role="tablist" aria-label="Filtrar cuentas">
        ${filterBtnsHtml}
      </div>
    </div>
    <div class="farm-accounts-table-wrap">
      <table class="farm-accounts-table">
        <thead>
          <tr>
            <th>Móvil</th>
            <th>Correo</th>
            <th>Cuenta</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;

  el.farmAccounts.querySelectorAll("[data-handle-row]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const rowId = btn.dataset.handleRow;
      openPhoneSimKey = null;
      farmAccountsState.openAppleRowId = null;
      farmAccountsState.openEmailRowId = null;
      farmAccountsState.openHandleRowId = farmAccountsState.openHandleRowId === rowId ? null : rowId;
      renderFarmWorkspace();
      renderFarmWorkload();
      renderFarmAccounts();
    });
  });

  el.farmAccounts.querySelectorAll("[data-apple-row]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const rowId = btn.dataset.appleRow;
      openPhoneSimKey = null;
      farmAccountsState.openEmailRowId = null;
      farmAccountsState.openHandleRowId = null;
      farmAccountsState.openAppleRowId = farmAccountsState.openAppleRowId === rowId ? null : rowId;
      renderFarmWorkspace();
      renderFarmWorkload();
      renderFarmAccounts();
    });
  });

  el.farmAccounts.querySelectorAll("[data-email-row]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const rowId = btn.dataset.emailRow;
      openPhoneSimKey = null;
      farmAccountsState.openAppleRowId = null;
      farmAccountsState.openHandleRowId = null;
      farmAccountsState.openEmailRowId = farmAccountsState.openEmailRowId === rowId ? null : rowId;
      renderFarmWorkspace();
      renderFarmWorkload();
      renderFarmAccounts();
    });
  });

  el.farmAccounts.querySelectorAll(".acct-email-bubble-input").forEach((inp) => {
    inp.addEventListener("click", (e) => e.stopPropagation());
  });

  el.farmAccounts.querySelectorAll("[data-acct-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      farmAccountsState.filter = btn.dataset.acctFilter || "all";
      saveFarmAccountsState();
      renderFarmAccounts();
    });
  });

  el.farmAccounts.querySelectorAll("[data-acct-field]").forEach((inp) => {
    const syncField = (rerenderOnHandle) => {
      const row = farmAccountsState.rows.find((x) => x.id === inp.dataset.acctId);
      if (!row) return;
      const field = inp.dataset.acctField;
      const val = inp.value.trim() || (field === "handle" ? "@cuenta" : "");
      row[field] = val;
      if (field === "handle") {
        const btn = el.farmAccounts.querySelector(`[data-handle-row="${inp.dataset.acctId}"]`);
        if (btn) btn.textContent = val;
        renderFarmWorkspace();
      }
      saveFarmAccountsState();
      if (rerenderOnHandle && field === "handle") {
        renderFarmAccounts();
      }
    };
    inp.addEventListener("input", () => syncField(false));
    inp.addEventListener("change", () => syncField(true));
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        farmAccountsState.openHandleRowId = null;
        farmAccountsState.openEmailRowId = null;
        syncField(true);
      }
    });
  });
}

async function lookupAccountsFollowers({ onlyMissing = false, accountIds = null } = {}) {
  const rows = farmAccountsState?.rows || [];
  const targets = rows.filter((r) => {
    const clean = String(r.handle || "").trim().replace(/^@+/, "");
    if (!clean || clean.toLowerCase() === "cuenta") return false;
    if (Array.isArray(accountIds) && accountIds.length > 0 && !accountIds.includes(r.id)) return false;
    if (onlyMissing && r.followers) return false;
    // Al iniciar automáticamente, consultamos YouTube y TikTok (Instagram requiere login para followers públicos)
    if (onlyMissing && r.platform === "instagram") return false;
    return true;
  });
  if (!targets.length) return;

  farmAccountsState.lookingUpFollowers = true;
  renderAccountsMuseum();
  try {
    const res = await fetch("/api/accounts/lookup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        accounts: targets.map((t) => ({ id: t.id, platform: t.platform, handle: t.handle })),
      }),
    });
    if (res.ok) {
      const data = await res.json();
      const map = data?.results || {};
      let changed = false;
      rows.forEach((r) => {
        const hit = map[r.id];
        if (!hit) return;
        if (hit.displayName && hit.displayName !== r.displayName) {
          r.displayName = hit.displayName;
          changed = true;
        }
        if (hit.followers && hit.followers !== r.followers) {
          r.followers = hit.followers;
          changed = true;
        }
        if (hit.status && hit.status !== r.followersStatus) {
          r.followersStatus = hit.status;
          changed = true;
        }
      });
      if (changed) saveFarmAccountsState();
    }
  } catch {} finally {
    farmAccountsState.lookingUpFollowers = false;
    renderAccountsMuseum();
  }
}

const MUSEUM_USER_ICON =
  '<svg class="museum-followers-user-ic" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4.2"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/></svg>';

function formatMuseumFollowersShort(raw) {
  return String(raw || "")
    .replace(/\s*(seguidores|suscriptores|followers|subscribers)\s*$/i, "")
    .trim();
}

function renderAccountsMuseum() {
  const root = el.accountsMuseumRoot;
  if (!root) return;
  const rows = farmAccountsState?.rows || [];
  const pf = farmAccountsState.museumFilter || "all";
  const df = farmAccountsState.museumDevFilter || "all";
  const platLabels = { youtube: "YouTube", tiktok: "TikTok", instagram: "Instagram" };
  const devLabel = (p) => (p === "pc" ? "💻 PC" : p === "m0" ? "📞 M0" : `📞 M${p}`);

  const visible = rows.filter((r) => {
    const rDev = r.phone === "pc" ? "pc" : r.phone === "m0" ? "m0" : `m${r.phone}`;
    if (pf !== "all" && r.platform !== pf) return false;
    if (df !== "all" && rDev !== df) return false;
    return true;
  });

  const devButtons = [
    { k: "all", label: `Todos (${rows.length})` },
    { k: "pc", label: "💻 PC" },
    { k: "m0", label: "📞 M0" },
    { k: "m1", label: "📞 M1" },
    { k: "m2", label: "📞 M2" },
    { k: "m3", label: "📞 M3" },
  ]
    .map(
      (b) =>
        `<button type="button" class="farm-filter-btn ${df === b.k ? "active" : ""}" data-museum-dev="${b.k}">${b.label}</button>`
    )
    .join("");

  const platButtons = [
    { k: "all", html: "Todas" },
    { k: "youtube", html: `${FARM_ICONS.youtube}<span>YouTube</span>` },
    { k: "tiktok", html: `${FARM_ICONS.tiktok}<span>TikTok</span>` },
    { k: "instagram", html: `${FARM_ICONS.instagram}<span>Instagram</span>` },
    { k: "facebook", html: `${FARM_ICONS.facebook}<span>Facebook</span>` },
  ]
    .map(
      (b) =>
        `<button type="button" class="farm-filter-btn ${pf === b.k ? "active" : ""}" data-museum-plat="${b.k}">${b.html}</button>`
    )
    .join("");

  const renderCard = (r) => {
      const cleanHandle = String(r.handle || "").trim().replace(/^@+/, "");
      const isPlaceholder = !cleanHandle || cleanHandle.toLowerCase() === "cuenta";
      const shownName = r.displayName || (isPlaceholder ? "Cuenta sin asignar" : cleanHandle);
      const initial = (shownName[0] || "@").toUpperCase();
      const profileUrl = getAccountProfileUrl(r);
      const isEditingName =
        farmAccountsState.editingMuseumId === r.id && farmAccountsState.editingMuseumField === "displayName";
      const isEditingFol =
        farmAccountsState.editingMuseumId === r.id && farmAccountsState.editingMuseumField === "followers";

      const pfpVisual = r.pfp
        ? `<img class="museum-pfp-img" src="${escapeHtml(r.pfp)}" alt="${escapeHtml(shownName)}" />`
        : `<div class="museum-pfp-fallback">${escapeHtml(initial)}</div>`;

      const cleanFollowers = formatMuseumFollowersShort(r.followers);
      const followersText =
        cleanFollowers ||
        (r.followersStatus === "login_required"
          ? "Manual"
          : isPlaceholder
            ? "—"
            : "Consultar");

      const nameBlock = isEditingName
        ? `<input type="text" class="museum-inline-input" data-museum-save-field="displayName" data-museum-save-id="${escapeHtml(r.id)}" value="${escapeHtml(r.displayName || shownName)}" />`
        : `<button type="button" class="museum-name-btn" data-museum-edit="displayName" data-museum-id="${escapeHtml(r.id)}" title="Clic para editar nombre">${escapeHtml(shownName)}</button>`;

      const followersBlock = isEditingFol
        ? `<input type="text" class="museum-inline-input" data-museum-save-field="followers" data-museum-save-id="${escapeHtml(r.id)}" value="${escapeHtml(cleanFollowers)}" placeholder="ej: 12.4K" />`
        : `<div class="museum-followers-row">
            ${MUSEUM_USER_ICON}
            <button type="button" class="museum-followers-btn ${cleanFollowers ? "" : "is-empty"}" data-museum-edit="followers" data-museum-id="${escapeHtml(r.id)}" title="Clic para editar">${escapeHtml(followersText)}</button>
            ${!isPlaceholder ? `<button type="button" class="museum-refresh-one" data-museum-lookup-id="${escapeHtml(r.id)}" title="Buscar en internet">↻</button>` : ""}
          </div>`;

      const handleEl = profileUrl
        ? `<a class="museum-handle-link" href="${escapeHtml(profileUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.handle)} ↗</a>`
        : `<span>${escapeHtml(r.handle)}</span>`;

      return `
        <article class="museum-card plat-${escapeHtml(r.platform)} ${isPlaceholder ? "is-placeholder" : ""}">
          <div class="museum-card-top">
            <span class="museum-card-plat" title="${escapeHtml(platLabels[r.platform] || r.platform)}">${FARM_ICONS[r.platform] || ""}</span>
            <span class="studio-acct-dev-pill">${escapeHtml(devLabel(r.phone))}</span>
          </div>
          <div class="museum-pfp-wrap">
            ${pfpVisual}
            <label class="museum-pfp-upload-lbl" title="Subir o cambiar foto de perfil">
              📷
              <input type="file" accept="image/*" hidden data-museum-pfp-id="${escapeHtml(r.id)}" />
            </label>
          </div>
          ${nameBlock}
          <div class="museum-handle-row">${handleEl}</div>
          ${followersBlock}
        </article>
      `;
    };

  const isUnassignedAcct = (r) => {
    const cleanHandle = String(r.handle || "").trim().replace(/^@+/, "");
    return !cleanHandle || cleanHandle.toLowerCase() === "cuenta";
  };
  const assignedVisible = visible.filter((r) => !isUnassignedAcct(r));
  const unassignedVisible = visible.filter((r) => isUnassignedAcct(r));
  const cardsHtml = assignedVisible.map(renderCard).join("");
  const unassignedHtml = unassignedVisible.length
    ? `<div class="museum-unassigned-section">
         <div class="museum-unassigned-label">Cuentas sin asignar (${unassignedVisible.length})</div>
         <div class="museum-grid is-unassigned-compact">${unassignedVisible.map(renderCard).join("")}</div>
       </div>`
    : "";

  root.innerHTML = `
    <div class="museum-head">
      <div>
        <span class="phase-pill phase-pill-cyan">MUSEO DE CUENTAS</span>
        <h2 class="museum-title">Galería de cuentas (${visible.length})</h2>
        <p class="museum-sub">Ordenadas por dispositivo (PC → Móvil 0 → Móvil 1–3). YouTube y TikTok consultan seguidores públicos automáticamente; Instagram o ajustes manuales se editan al clic.</p>
      </div>
      <button type="button" class="btn-secondary btn-sm" id="museumLookupAllBtn" ${farmAccountsState.lookingUpFollowers ? "disabled" : ""}>
        ${farmAccountsState.lookingUpFollowers ? "Buscando..." : "🔄 Actualizar seguidores"}
      </button>
    </div>
    <div class="museum-toolbar">
      <div class="farm-filter-pills" role="tablist" aria-label="Filtrar por dispositivo">${devButtons}</div>
      <div class="farm-filter-pills" role="tablist" aria-label="Filtrar por red social">${platButtons}</div>
    </div>
    <div class="museum-grid">${cardsHtml}</div>
    ${unassignedHtml}
  `;

  root.querySelector("#museumLookupAllBtn")?.addEventListener("click", () => {
    lookupAccountsFollowers({ onlyMissing: false });
  });

  root.querySelectorAll("[data-museum-dev]").forEach((btn) => {
    btn.addEventListener("click", () => {
      farmAccountsState.museumDevFilter = btn.dataset.museumDev || "all";
      renderAccountsMuseum();
    });
  });

  root.querySelectorAll("[data-museum-plat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      farmAccountsState.museumFilter = btn.dataset.museumPlat || "all";
      renderAccountsMuseum();
    });
  });

  root.querySelectorAll("[data-museum-lookup-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      lookupAccountsFollowers({ onlyMissing: false, accountIds: [btn.dataset.museumLookupId] });
    });
  });

  root.querySelectorAll("[data-museum-edit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      farmAccountsState.editingMuseumId = btn.dataset.museumId;
      farmAccountsState.editingMuseumField = btn.dataset.museumEdit;
      renderAccountsMuseum();
      const inp = root.querySelector("[data-museum-save-field]");
      inp?.focus();
      inp?.select?.();
    });
  });

  root.querySelectorAll("[data-museum-save-field]").forEach((inp) => {
    const commit = () => {
      const row = farmAccountsState.rows.find((x) => x.id === inp.dataset.museumSaveId);
      const field = inp.dataset.museumSaveField;
      farmAccountsState.editingMuseumId = null;
      farmAccountsState.editingMuseumField = null;
      if (row && field) {
        row[field] = (inp.value || "").trim();
        saveFarmAccountsState();
      } else {
        renderAccountsMuseum();
      }
    };
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        commit();
      } else if (e.key === "Escape") {
        farmAccountsState.editingMuseumId = null;
        farmAccountsState.editingMuseumField = null;
        renderAccountsMuseum();
      }
    });
    inp.addEventListener("blur", commit);
  });

  root.querySelectorAll("[data-museum-pfp-id]").forEach((inp) => {
    inp.addEventListener("change", async () => {
      const file = inp.files?.[0];
      const acctId = inp.dataset.museumPfpId;
      if (!file || !acctId) return;
      const rowObj = farmAccountsState.rows.find((x) => x.id === acctId);
      const fd = new FormData();
      fd.append("file", file);
      if (rowObj) {
        fd.append("platform", rowObj.platform || "");
        fd.append("handle", rowObj.handle || "");
      }
      try {
        const res = await fetch(`/api/accounts/${encodeURIComponent(acctId)}/pfp`, {
          method: "POST",
          body: fd,
        });
        if (res.ok) {
          const data = await res.json();
          const row = farmAccountsState.rows.find((x) => x.id === acctId);
          if (row && data?.pfp) {
            row.pfp = data.pfp;
            saveFarmAccountsState();
            renderFarmWorkspace();
            renderFarmWorkload();
            renderFarmAccounts();
          }
        }
      } catch {}
    });
  });
}

el.farmFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    farmState.platformFilter = btn.dataset.farmFilter || "all";
    saveFarmState();
    renderFarmWorkspace();
  });
});

// Initial Farm/Studio render runs once at bottom after all state is initialized.

if (el.workspaceFarm) {
  el.workspaceFarm.addEventListener("click", (e) => {
    const simBtn = e.target.closest("[data-sim-key]");
    if (!simBtn) return;
    e.stopPropagation();
    const key = simBtn.dataset.simKey;
    farmAccountsState.openAppleRowId = null;
    farmAccountsState.openEmailRowId = null;
    farmAccountsState.openHandleRowId = null;
    openPhoneSimKey = openPhoneSimKey === key ? null : key;
    renderFarmWorkspace();
    renderFarmWorkload();
    renderFarmAccounts();
  });
}

document.addEventListener("click", (e) => {
  if (!el.farmAccounts) return;
  let changed = false;
  if (farmAccountsState.openAppleRowId && !e.target.closest(".acct-apple-wrap")) {
    farmAccountsState.openAppleRowId = null;
    changed = true;
  }
  if (farmAccountsState.openEmailRowId && !e.target.closest(".acct-email-wrap")) {
    farmAccountsState.openEmailRowId = null;
    changed = true;
  }
  if (farmAccountsState.openHandleRowId && !e.target.closest(".acct-handle-wrap")) {
    farmAccountsState.openHandleRowId = null;
    changed = true;
  }
  if (openPhoneSimKey && !e.target.closest(".farm-sim-wrap")) {
    openPhoneSimKey = null;
    changed = true;
  }
  if (changed) {
    renderFarmWorkspace();
    renderFarmWorkload();
    renderFarmAccounts();
  }
});

window.addEventListener("resize", () => {
  if (!el.farmCalendarGrid) return;
  el.farmCalendarGrid.querySelectorAll("[data-strip-section]").forEach((sectionEl) => {
    updateFarmCarouselUI(sectionEl, sectionEl.dataset.stripSection);
  });
});

const _PIEZA_CORE_IDS = new Set([
  "SubtitlesLine",
  "StoryCard",
  "CameraDynamics",
  "OverlayWidgets",
]);

function _piezaEsc(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function setPiezaFile(file) {
  state.piezaFile = file;
  state.piezaJobId = null;
  state.piezaSubtitlesList = [];
  const mb = (file.size / (1024 * 1024)).toFixed(1);
  if (el.piezaDropzone) el.piezaDropzone.classList.add("is-uploaded");
  if (el.piezaDropIcon) el.piezaDropIcon.textContent = "✓";
  el.piezaFileLabel.textContent = file.name;
  el.piezaFileMeta.textContent = `${mb} MB · Vídeo subido correctamente (haz clic o arrastra otro archivo para cambiarlo)`;
  if (el.piezaResultSection) el.piezaResultSection.hidden = true;
  if (el.piezaSubsEditorCard) el.piezaSubsEditorCard.hidden = true;
  el.piezaStatus.textContent = `Archivo "${file.name}" listo (${mb} MB). Todas las capas visuales vienen activadas por defecto.`;
}

function renderPiezaCatalog(catalog) {
  state.piezaCatalog = catalog;

  if (el.piezaSubtitleFont && Array.isArray(catalog.fonts) && catalog.fonts.length > 0) {
    const prev = el.piezaSubtitleFont.value;
    el.piezaSubtitleFont.innerHTML = catalog.fonts
      .map((f) => `<option value="${_piezaEsc(f.id || f.name)}">${_piezaEsc(f.label || f.id || f.name)}</option>`)
      .join("");
    if (prev && [...el.piezaSubtitleFont.options].some((o) => o.value === prev)) {
      el.piezaSubtitleFont.value = prev;
    }
  }

  if (el.piezaAutoModulesGrid) {
    const extraMods = [...(catalog.hyperframes || []), ...(catalog.remotion || [])].filter(
      (m) => !_PIEZA_CORE_IDS.has(m.id)
    );
    if (!extraMods.length) {
      el.piezaAutoModulesGrid.innerHTML = '<span class="words-hint">Sin plantillas adicionales detectadas en /templates.</span>';
      return;
    }
    const firstLoad = state.piezaCustomModules.size === 0;
    el.piezaAutoModulesGrid.innerHTML = extraMods
      .map((m) => {
        if (firstLoad || m.is_custom) {
          state.piezaCustomModules.add(m.id);
        }
        const checked = state.piezaCustomModules.has(m.id);
        const cleanLabel = String(m.label || m.id).replace(/\s*\([^)]*(HTML|GSAP|React)[^)]*\)/gi, "").trim();
        return `
          <div class="pieza-discovered-item">
            <label>
              <input type="checkbox" class="pieza-discovered-chk" data-mod-id="${_piezaEsc(m.id)}" ${checked ? "checked" : ""} />
              <div class="pieza-discovered-meta">
                <strong>${_piezaEsc(cleanLabel)}${m.is_custom ? " ★ Nueva" : ""}</strong>
                <span>${_piezaEsc(m.description)}</span>
              </div>
            </label>
          </div>
        `;
      })
      .join("");

    el.piezaAutoModulesGrid.querySelectorAll(".pieza-discovered-chk").forEach((chk) => {
      chk.addEventListener("change", () => {
        const id = chk.dataset.modId;
        if (chk.checked) state.piezaCustomModules.add(id);
        else state.piezaCustomModules.delete(id);
      });
    });
  }
}

async function loadPiezaModules() {
  try {
    const resp = await fetch("/api/pieza/modules");
    if (!resp.ok) return;
    const data = await resp.json();
    renderPiezaCatalog(data);
  } catch (err) {
    console.warn("Error cargando plantillas de Despiezadora:", err);
  }
}

function renderPiezaSubsEditor(subs) {
  state.piezaSubtitlesList = Array.isArray(subs)
    ? subs.map((s) => ({
        start: Number(s.start || 0),
        end: Number(s.end || 0.8),
        text: String(s.text || ""),
      }))
    : [];

  if (!el.piezaSubsEditorCard || !el.piezaSubsList) return;
  el.piezaSubsEditorCard.hidden = false;
  if (el.piezaSubsCountLabel) {
    el.piezaSubsCountLabel.textContent = `${state.piezaSubtitlesList.length} bloques detectados · Edita el texto o los tiempos y vuelve a generar el vídeo sin esperar a la transcripción.`;
  }

  if (!state.piezaSubtitlesList.length) {
    el.piezaSubsList.innerHTML = '<span class="words-hint">No se detectó voz en el audio. Puedes pulsar "+ Añadir bloque" si quieres escribir subtítulos manualmente.</span>';
    return;
  }

  el.piezaSubsList.innerHTML = state.piezaSubtitlesList
    .map(
      (item, idx) => `
      <div class="pieza-sub-row" data-sub-idx="${idx}">
        <input type="number" step="0.05" min="0" class="line-time-input pieza-sub-start" value="${item.start.toFixed(2)}" title="Inicio (s)" />
        <span class="pieza-sub-arrow">→</span>
        <input type="number" step="0.05" min="0.1" class="line-time-input pieza-sub-end" value="${item.end.toFixed(2)}" title="Fin (s)" />
        <input type="text" class="line-text-input pieza-sub-text" value="${_piezaEsc(item.text)}" placeholder="Texto del subtítulo..." />
        <button type="button" class="line-del-btn pieza-sub-del" title="Eliminar bloque">✕</button>
      </div>
    `
    )
    .join("");

  el.piezaSubsList.querySelectorAll(".pieza-sub-row").forEach((row) => {
    const idx = Number(row.dataset.subIdx);
    const startInp = row.querySelector(".pieza-sub-start");
    const endInp = row.querySelector(".pieza-sub-end");
    const textInp = row.querySelector(".pieza-sub-text");
    const delBtn = row.querySelector(".pieza-sub-del");

    startInp?.addEventListener("change", () => {
      state.piezaSubtitlesList[idx].start = Math.max(0, Number(startInp.value || 0));
    });
    endInp?.addEventListener("change", () => {
      state.piezaSubtitlesList[idx].end = Math.max(0.1, Number(endInp.value || 0.5));
    });
    textInp?.addEventListener("input", () => {
      state.piezaSubtitlesList[idx].text = textInp.value;
    });
    delBtn?.addEventListener("click", () => {
      state.piezaSubtitlesList.splice(idx, 1);
      renderPiezaSubsEditor(state.piezaSubtitlesList);
    });
  });
}

function collectPiezaConfig() {
  return {
    engine: "auto",
    aspect: state.piezaAspect,
    smartReframe: !!el.piezaSmartReframe?.checked,
    enableSubtitles: !!el.piezaSubtitles?.checked,
    subtitleStyle: el.piezaSubtitleStyle?.value || "hormozi",
    subtitleFont: el.piezaSubtitleFont?.value || "Montserrat",
    subtitleHighlightColor: el.piezaHighlightColor?.value || "#22d3ee",
    enableCards: !!el.piezaBrolls?.checked,
    cardTemplate: el.piezaCardTemplate?.value || "counter",
    cardMode: el.piezaCardMode?.value || "auto",
    enableZoom: !!el.piezaZoom?.checked,
    zoomIntensity: el.piezaZoomIntensity?.value || "medium",
    zoomFrequency: el.piezaZoomFrequency?.value || "medium",
    enableProgressBar: !!el.piezaProgressBar?.checked,
    enableHook: !!el.piezaHook?.checked,
    hookText: el.piezaHookText?.value?.trim() || "",
    enableLowerThird: !!el.piezaLowerThird?.checked,
    lowerThirdTitle: el.piezaLowerThirdTitle?.value?.trim() || "@tu_cuenta",
    lowerThirdSubtitle: el.piezaLowerThirdSubtitle?.value?.trim() || "Estrategia y Análisis",
    activeCustomModules: Array.from(state.piezaCustomModules),
  };
}

function setPiezaBusy(busy, labelPrimary = "Procesar Pieza Completa") {
  if (el.piezaActionBtn) {
    el.piezaActionBtn.disabled = busy;
    el.piezaActionBtn.textContent = labelPrimary;
  }
  if (el.piezaTranscribeBtn) el.piezaTranscribeBtn.disabled = busy;
  if (el.piezaRerenderBtn) el.piezaRerenderBtn.disabled = busy;
}

function stopPiezaPoll() {
  if (state.piezaPollTimer) {
    clearTimeout(state.piezaPollTimer);
    state.piezaPollTimer = null;
  }
}

async function pollPiezaJob(jobId) {
  stopPiezaPoll();
  try {
    const resp = await fetch(`/api/pieza/jobs/${encodeURIComponent(jobId)}`);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();

    const pct = Math.max(0, Math.min(100, Math.round(Number(data.progress || 0))));
    if (el.piezaProgressCard) el.piezaProgressCard.hidden = false;
    if (el.piezaProgressMsg) el.piezaProgressMsg.textContent = data.message || "Procesando...";
    if (el.piezaProgressPct) el.piezaProgressPct.textContent = `${pct}%`;
    if (el.piezaProgressFill) el.piezaProgressFill.style.width = `${pct}%`;
    if (el.piezaLogsBox && Array.isArray(data.logs)) {
      el.piezaLogsBox.textContent = data.logs.join("\n");
      el.piezaLogsBox.scrollTop = el.piezaLogsBox.scrollHeight;
    }

    if (Array.isArray(data.subtitles) && (data.status === "transcribed" || data.status === "completed")) {
      renderPiezaSubsEditor(data.subtitles);
    }

    if (data.status === "transcribed") {
      setPiezaBusy(false, "Procesar Pieza Completa");
      setNavJobBadge("pieza", "done", "Subs");
      el.piezaStatus.textContent = "Subtítulos detectados. Corrígelos abajo si es necesario y pulsa Aplicar correcciones y Re-renderizar.";
      el.piezaSubsEditorCard?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    if (data.status === "completed") {
      setPiezaBusy(false, "Procesar Pieza Completa");
      setNavJobBadge("pieza", "done", "✓");
      const sum = data.events_summary;
      el.piezaStatus.textContent = sum
        ? `Listo (${sum.aspect}): ${sum.subtitles_count} bloques sub, ${sum.cards_count} tarjetas, ${sum.zooms_count} zooms.`
        : "Pieza Completa renderizada.";
      if (data.video_url && el.piezaPreviewVideo) {
        el.piezaPreviewVideo.src = data.video_url;
        el.piezaPreviewVideo.load();
      }
      if (el.piezaResultSection && el.piezaDownloadBtn) {
        el.piezaDownloadBtn.href = data.download_url || data.video_url;
        el.piezaResultMeta.textContent = sum
          ? `Salida ${sum.width}×${sum.height} (${sum.aspect}) · ${sum.duration}s`
          : "Render final disponible";
        el.piezaResultSection.hidden = false;
        el.piezaResultSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      return;
    }

    if (data.status === "failed") {
      setPiezaBusy(false, "Reintentar Pieza Completa");
      setNavJobBadge("pieza", "error", "!");
      el.piezaStatus.textContent = `Error: ${data.error || data.message || "Render fallido"}`;
      return;
    }

    setNavJobBadge("pieza", "running", `${pct}%`);
    state.piezaPollTimer = setTimeout(() => pollPiezaJob(jobId), 1100);
  } catch (err) {
    state.piezaPollTimer = setTimeout(() => pollPiezaJob(jobId), 1700);
  }
}

async function startPiezaJob(transcribeOnly) {
  if (!state.piezaFile) {
    el.piezaStatus.textContent = "Selecciona primero un vídeo hablando a cámara arriba.";
    return;
  }
  stopPiezaPoll();
  setPiezaBusy(true, transcribeOnly ? "Detectando subtítulos..." : "Procesando Pieza...");
  el.piezaStatus.textContent = transcribeOnly
    ? "Transcribiendo audio palabra por palabra..."
    : "Subiendo vídeo y aplicando efectos sobre la pieza completa...";
  if (el.piezaProgressCard) el.piezaProgressCard.hidden = false;
  if (el.piezaProgressFill) el.piezaProgressFill.style.width = "3%";
  if (el.piezaProgressPct) el.piezaProgressPct.textContent = "3%";
  if (el.piezaLogsBox) el.piezaLogsBox.textContent = "[3%] Subiendo vídeo al servidor local...\n";
  if (!transcribeOnly && el.piezaResultSection) el.piezaResultSection.hidden = true;

  try {
    const fd = new FormData();
    fd.append("file", state.piezaFile);
    fd.append("config_json", JSON.stringify(collectPiezaConfig()));
    fd.append("notes", el.piezaNotesInput?.value || "");
    fd.append("whisper_model", el.piezaWhisperModel?.value || "medium");
    fd.append("language", el.piezaLanguage?.value || "auto");
    fd.append("transcribe_only", transcribeOnly ? "true" : "false");

    const resp = await fetch("/api/pieza/jobs", { method: "POST", body: fd });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.detail || "No se pudo iniciar el trabajo.");

    state.piezaJobId = data.job_id;
    saveUiPrefs(true);
    pollPiezaJob(data.job_id);
  } catch (err) {
    setPiezaBusy(false, "Procesar Pieza Completa");
    el.piezaStatus.textContent = `Error: ${err.message}`;
  }
}

async function rerenderPiezaWithEditedSubs() {
  if (!state.piezaJobId) {
    await startPiezaJob(false);
    return;
  }
  stopPiezaPoll();
  setPiezaBusy(true, "Re-renderizando Pieza...");
  el.piezaStatus.textContent = "Aplicando subtítulos corregidos y generando vídeo final...";
  if (el.piezaProgressCard) el.piezaProgressCard.hidden = false;
  if (el.piezaProgressFill) el.piezaProgressFill.style.width = "45%";
  if (el.piezaProgressPct) el.piezaProgressPct.textContent = "45%";
  if (el.piezaLogsBox) el.piezaLogsBox.textContent = "[45%] Re-renderizando sin repetir transcripción...\n";

  try {
    const resp = await fetch(`/api/pieza/jobs/${encodeURIComponent(state.piezaJobId)}/rerender`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subtitles: state.piezaSubtitlesList,
        config: collectPiezaConfig(),
        notes: el.piezaNotesInput?.value || "",
        whisper_model: el.piezaWhisperModel?.value || "medium",
        language: el.piezaLanguage?.value || "auto",
      }),
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.detail || "No se pudo re-renderizar.");
    pollPiezaJob(state.piezaJobId);
  } catch (err) {
    setPiezaBusy(false, "Procesar Pieza Completa");
    el.piezaStatus.textContent = `Error: ${err.message}`;
  }
}

if (el.piezaAspectGroup) {
  el.piezaAspectGroup.querySelectorAll("[data-aspect]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.piezaAspect = btn.dataset.aspect;
      el.piezaAspectGroup.querySelectorAll("[data-aspect]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });
}

if (el.piezaRefreshModulesBtn) {
  el.piezaRefreshModulesBtn.addEventListener("click", () => loadPiezaModules());
}

if (el.piezaDropzone && el.piezaVideoFile) {
  el.piezaDropzone.addEventListener("click", () => el.piezaVideoFile.click());
  el.piezaDropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    el.piezaDropzone.classList.add("dragover");
  });
  el.piezaDropzone.addEventListener("dragleave", () => el.piezaDropzone.classList.remove("dragover"));
  el.piezaDropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    el.piezaDropzone.classList.remove("dragover");
    const file = e.dataTransfer.files?.[0];
    if (file) setPiezaFile(file);
  });
  el.piezaVideoFile.addEventListener("change", () => {
    const file = el.piezaVideoFile.files?.[0];
    if (file) setPiezaFile(file);
  });
}

if (el.piezaTranscribeBtn) {
  el.piezaTranscribeBtn.addEventListener("click", () => startPiezaJob(true));
}

if (el.piezaActionBtn) {
  el.piezaActionBtn.addEventListener("click", () => {
    if (state.piezaJobId && state.piezaSubtitlesList.length > 0) {
      rerenderPiezaWithEditedSubs();
    } else {
      startPiezaJob(false);
    }
  });
}

if (el.piezaRerenderBtn) {
  el.piezaRerenderBtn.addEventListener("click", () => rerenderPiezaWithEditedSubs());
}

if (el.piezaAddSubBtn) {
  el.piezaAddSubBtn.addEventListener("click", () => {
    const lastEnd = state.piezaSubtitlesList.length
      ? Number(state.piezaSubtitlesList[state.piezaSubtitlesList.length - 1].end || 0)
      : 0;
    state.piezaSubtitlesList.push({
      start: Number((lastEnd + 0.1).toFixed(2)),
      end: Number((lastEnd + 1.1).toFixed(2)),
      text: "Nuevo subtítulo",
    });
    renderPiezaSubsEditor(state.piezaSubtitlesList);
  });
}

loadPiezaModules();

el.tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.activeTab = btn.dataset.tab;
    el.tabBtns.forEach((b) => b.classList.toggle("active", b === btn));
    el.tabUrl.classList.toggle("active", state.activeTab === "url");
    el.tabUpload.classList.toggle("active", state.activeTab === "upload");
    hideError();
  });
});

el.durBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    el.durBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    el.minDuration.value = btn.dataset.min;
    el.targetDuration.value = btn.dataset.target;
    el.maxDuration.value = btn.dataset.max;
  });
});

const CLIP_COUNT_STEPS = ["1", "2", "4", "8", "16", "32", "max"];
const CLIP_COUNT_COLORS = ["#22c55e", "#52d128", "#9ae637", "#eab308", "#f97316", "#f45222", "#ef4444"];

function applyClipCountStep(idx) {
  const safeIdx = Math.max(0, Math.min(CLIP_COUNT_STEPS.length - 1, Number(idx) || 0));
  const raw = CLIP_COUNT_STEPS[safeIdx];
  const pct = (safeIdx / (CLIP_COUNT_STEPS.length - 1)) * 100;
  const color = CLIP_COUNT_COLORS[safeIdx] || "#84cc16";
  if (el.maxClipsSlider) el.maxClipsSlider.value = String(safeIdx);
  if (el.maxClips) el.maxClips.value = raw;
  if (el.maxClipsVal) {
    el.maxClipsVal.textContent = raw === "max" ? "MAX" : raw;
    el.maxClipsVal.style.color = color;
  }
  if (el.coneSliderWrap) {
    el.coneSliderWrap.style.setProperty("--cone-pct", `${pct.toFixed(2)}%`);
    el.coneSliderWrap.style.setProperty("--cone-color", color);
  }
  if (el.maxClipsSteps) {
    el.maxClipsSteps.style.setProperty("--cone-color", color);
  }
  el.rangeSteps.forEach((stepEl, i) => {
    stepEl.classList.toggle("active", i === safeIdx);
  });
}

if (el.maxClipsSlider) {
  applyClipCountStep(el.maxClipsSlider.value);
  el.maxClipsSlider.addEventListener("input", () => applyClipCountStep(el.maxClipsSlider.value));
}

el.rangeSteps.forEach((stepEl) => {
  stepEl.addEventListener("click", () => applyClipCountStep(stepEl.dataset.idx));
});

el.burnSubtitles.addEventListener("change", () => {
  el.subtitleOptions.classList.toggle("disabled", !el.burnSubtitles.checked);
});

el.dropzone.addEventListener("click", () => el.videoFile.click());
el.dropzone.addEventListener("dragover", (e) => {
  e.preventDefault();
  el.dropzone.classList.add("dragover");
});
el.dropzone.addEventListener("dragleave", () => el.dropzone.classList.remove("dragover"));
el.dropzone.addEventListener("drop", (e) => {
  e.preventDefault();
  el.dropzone.classList.remove("dragover");
  const file = e.dataTransfer.files?.[0];
  if (file) setSelectedFile(file);
});
el.videoFile.addEventListener("change", () => {
  const file = el.videoFile.files?.[0];
  if (file) setSelectedFile(file);
});

function setSelectedFile(file) {
  state.selectedFile = file;
  const mb = (file.size / (1024 * 1024)).toFixed(1);
  el.fileLabel.textContent = file.name;
  el.fileMeta.textContent = `${mb} MB listos para subir`;
  hideError();
}

function showError(msg) {
  el.errorBanner.textContent = msg;
  el.errorBanner.hidden = false;
}

function hideError() {
  el.errorBanner.hidden = true;
  el.errorBanner.textContent = "";
}

function unlockClingAudio() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!state.clingAudioCtx) state.clingAudioCtx = new AudioCtx();
    if (state.clingAudioCtx.state === "suspended") {
      state.clingAudioCtx.resume().catch(() => {});
    }
    return state.clingAudioCtx;
  } catch {
    return null;
  }
}

function playClingSound() {
  try {
    const ctx = unlockClingAudio();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    const notes = [
      { freq: 1318.51, delay: 0.0, peak: 0.22, dur: 0.48 },   // E6
      { freq: 1975.53, delay: 0.08, peak: 0.18, dur: 0.56 },  // B6
      { freq: 2637.02, delay: 0.08, peak: 0.08, dur: 0.42 },  // E7 shimmer
    ];
    notes.forEach(({ freq, delay, peak, dur }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + delay);
      gain.gain.setValueAtTime(0.0001, now + delay);
      gain.gain.exponentialRampToValueAtTime(peak, now + delay + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.03);
    });
  } catch {}
}

async function writeAppClipboard(text) {
  let ok = false;
  try {
    const res = await fetch("/api/clipboard", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: String(text || "") }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.ok) ok = true;
    }
  } catch {}
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(String(text || ""));
      ok = true;
    }
  } catch {}
  return ok;
}

async function readAppClipboard() {
  try {
    const res = await fetch("/api/clipboard");
    if (res.ok) {
      const data = await res.json();
      if (typeof data.text === "string" && data.text.length > 0) {
        return data.text;
      }
    }
  } catch {}
  try {
    if (document.hasFocus() && navigator.clipboard?.readText) {
      return (await navigator.clipboard.readText()) || "";
    }
  } catch {}
  return "";
}

function extractValidGeminiJson(rawText, baselinePrompt) {
  const txt = String(rawText || "").trim();
  if (!txt) return null;
  const norm = (s) => s.replace(/\r\n/g, "\n").trim();
  const cleanTxt = norm(txt);
  if (baselinePrompt && cleanTxt === norm(baselinePrompt)) return null;
  // Never confuse the prompt itself (which contains a JSON schema example) with Gemini's reply
  if (
    cleanTxt.includes("Actúa como un editor") ||
    cleanTxt.includes("CRITERIOS DE SELECCIÓN Y EDICIÓN:") ||
    cleanTxt.includes("TRANSCRIPCIÓN:")
  ) {
    return null;
  }

  let candidate = cleanTxt;
  const fenceMatch = cleanTxt.match(/^```(?:json)?\s*([\s\S]*?)```\s*$/i) || cleanTxt.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch) {
    candidate = fenceMatch[1].trim();
  }

  let parsed = null;
  try {
    parsed = JSON.parse(candidate);
  } catch {
    const firstBrace = candidate.indexOf("{");
    const lastBrace = candidate.lastIndexOf("}");
    if (firstBrace >= 0 && lastBrace > firstBrace) {
      try {
        parsed = JSON.parse(candidate.slice(firstBrace, lastBrace + 1));
        candidate = candidate.slice(firstBrace, lastBrace + 1);
      } catch {
        return null;
      }
    } else {
      return null;
    }
  }

  const clips = Array.isArray(parsed) ? parsed : parsed?.clips;
  if (!Array.isArray(clips) || clips.length === 0) return null;

  const isValid = clips.every((c) => {
    if (!c || typeof c !== "object") return false;
    const s = Number(c.start_time ?? c.start);
    const e = Number(c.end_time ?? c.end);
    if (!Number.isFinite(s) || !Number.isFinite(e) || s < 0 || e <= s + 1.0) return false;
    return (
      typeof c.title === "string" ||
      typeof c.description === "string" ||
      Array.isArray(c.key_terms) ||
      Array.isArray(c.b_rolls) ||
      Array.isArray(c.bw_moments)
    );
  });
  return isValid ? candidate : null;
}

function stopGeminiClipboardWatcher() {
  if (state.clipWatchTimer) {
    clearInterval(state.clipWatchTimer);
    state.clipWatchTimer = null;
  }
  state.clipWatchBusy = false;
}

function setGeminiClipboardStatus(msg) {
  if (!el.geminiClipboardStatus) return;
  if (!msg) {
    el.geminiClipboardStatus.hidden = true;
    el.geminiClipboardStatus.textContent = "";
    return;
  }
  el.geminiClipboardStatus.textContent = msg;
  el.geminiClipboardStatus.hidden = false;
}

async function handleGeminiPromptReady(promptText) {
  playClingSound();
  const copied = await writeAppClipboard(promptText);
  const actualClip = await readAppClipboard();
  state.clipBaseline = actualClip || promptText;

  if (copied) {
    el.copyGeminiPromptBtn.textContent = "¡Copiado!";
    setTimeout(() => {
      if (el.copyGeminiPromptBtn.textContent === "¡Copiado!") {
        el.copyGeminiPromptBtn.textContent = "Copiar Prompt";
      }
    }, 2400);
    setGeminiClipboardStatus("✓ Prompt copiado · esperando respuesta JSON en el portapapeles...");
  } else {
    setGeminiClipboardStatus("Esperando respuesta JSON en el portapapeles...");
  }

  stopGeminiClipboardWatcher();
  state.clipAutoSubmitting = false;
  const norm = (s) => String(s || "").replace(/\r\n/g, "\n").trim();
  const baseNorm = norm(state.clipBaseline);
  const promptNorm = norm(promptText);

  state.clipWatchTimer = setInterval(async () => {
    if (state.clipWatchBusy || state.clipAutoSubmitting || el.geminiPanel.hidden) return;
    state.clipWatchBusy = true;
    try {
      const cur = await readAppClipboard();
      const curNorm = norm(cur);
      if (!curNorm || curNorm === baseNorm || curNorm === promptNorm) return;
      const validJson = extractValidGeminiJson(cur, promptText);
      if (!validJson) return;

      state.clipAutoSubmitting = true;
      stopGeminiClipboardWatcher();
      el.geminiJsonInput.value = validJson;
      setGeminiClipboardStatus("✓ JSON detectado en el portapapeles · iniciando clips...");
      await submitGeminiStep(false);
    } finally {
      state.clipWatchBusy = false;
    }
  }, 800);
}

function updatePipelineUI(job) {
  el.progressPanel.hidden = false;
  const pct = Math.round(job.progress || 0);
  el.progressPct.textContent = `${pct}%`;
  el.progressFill.style.width = `${pct}%`;
  el.progressMsg.textContent = job.message || "";
  el.stageBadge.textContent = (job.stage || "procesando").toUpperCase();

  const stageIdx = STAGE_ORDER.indexOf(job.stage);
  el.pipeSteps.forEach((stepEl) => {
    const idx = STAGE_ORDER.indexOf(stepEl.dataset.stage);
    stepEl.classList.remove("active", "done");
    if (job.status === "completed" || (stageIdx > idx && stageIdx !== -1)) {
      stepEl.classList.add("done");
    } else if (stageIdx === idx) {
      stepEl.classList.add("active");
    }
  });

  if (job.status === "awaiting_gemini") {
    setNavJobBadge("clips", "done", "JSON");
    state.hideStylesPreview = true;
    el.progressTitle.textContent = "Transcripción lista · Esperando JSON de Gemini";
    el.geminiPanel.hidden = false;
    updateStylesPreviewVisibility();
    const promptTxt = job.gemini_prompt || "";
    el.geminiPromptBox.value = promptTxt;
    syncDerivedWatermarkDefaults(job);
    el.submitBtn.disabled = false;
    if (state.currentJobId && state.promptHandledJobId !== state.currentJobId && promptTxt) {
      state.promptHandledJobId = state.currentJobId;
      handleGeminiPromptReady(promptTxt);
    }
  } else if (job.status === "completed" && job.result) {
    if (job.derived_status !== "processing" && job.derived_status !== "queued") {
      setNavJobBadge("clips", "done", "✓");
    }
    state.hideStylesPreview = true;
    stopGeminiClipboardWatcher();
    setGeminiClipboardStatus("");
    el.geminiPanel.hidden = true;
    el.progressTitle.textContent = "¡Clips Base listos!";
    state.baseClips = job.result.clips || [];
    state.selectedBaseIndices = new Set(state.baseClips.map((c) => c.index));
    renderBaseResults(job.result);
    renderDerivedGallery(job.result.derived_clips || []);
    syncDerivedWatermarkDefaults(job);
    el.derivativesPanel.hidden = false;
    updateStylesPreviewVisibility();
    updateSelectedCount();
    el.submitBtn.disabled = false;
  } else if (job.status === "failed") {
    setNavJobBadge("clips", "error", "!");
    stopGeminiClipboardWatcher();
    setGeminiClipboardStatus("");
    el.progressTitle.textContent = "Proceso detenido";
    showError(job.error || "Ocurrió un error procesando el vídeo.");
    updateStylesPreviewVisibility();
    el.submitBtn.disabled = false;
  } else {
    setNavJobBadge("clips", "running", `${pct}%`);
    el.progressTitle.textContent = "Generando Clips Base 9:16...";
    updateStylesPreviewVisibility();
  }
}

function getScoreBadgeStyle(score) {
  const s = Math.max(0, Math.min(100, Number(score) || 0));
  const t = Math.max(0, Math.min(1, (s - 40) / 55));
  const hue = Math.round(t * 135); // 0=red -> 45=orange/yellow -> 135=green
  return `color:hsl(${hue},92%,68%);border-color:hsla(${hue},85%,55%,0.55);background:hsla(${hue},72%,13%,0.9)`;
}

const ICONS = {
  copy: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  edit: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  download: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  photo: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
  youtube: '<svg class="yt-handle-icon" width="16" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4L15.9 12l-6.3 3.6z"/></svg>',
};

const _autoSaveTimers = new Map();

async function persistBaseField(idx, payload, statusEl, updateStateFn) {
  if (!state.currentJobId) return;
  if (statusEl) statusEl.textContent = "Guardando...";
  try {
    const res = await fetch(`/api/jobs/${state.currentJobId}/clips/${idx}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Error");
    if (updateStateFn) updateStateFn();
    if (statusEl) {
      statusEl.textContent = "✓ Guardado";
      setTimeout(() => {
        if (statusEl.textContent === "✓ Guardado") statusEl.textContent = "";
      }, 1500);
    }
  } catch {
    if (statusEl) statusEl.textContent = "Error al guardar";
  }
}

function bindAutoSaveField(inputEl, key, buildPayload, statusEl, onSaved) {
  const flush = () => {
    clearTimeout(_autoSaveTimers.get(key));
    const payload = buildPayload(inputEl.value);
    if (payload) persistBaseField(Number(inputEl.dataset.clipIdx), payload, statusEl, onSaved);
  };
  inputEl.addEventListener("input", () => {
    clearTimeout(_autoSaveTimers.get(key));
    if (statusEl) statusEl.textContent = "Editando...";
    _autoSaveTimers.set(
      key,
      setTimeout(flush, 500)
    );
  });
  inputEl.addEventListener("blur", flush);
}

function wireCopyButton(btn, getTextFn) {
  btn.addEventListener("click", async () => {
    const text = (getTextFn() || "").trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      btn.innerHTML = ICONS.check;
      setTimeout(() => {
        btn.innerHTML = ICONS.copy;
      }, 1400);
    } catch {}
  });
}

function renderBaseResults(result) {
  el.resultsSection.hidden = false;
  const clips = result.clips || [];
  el.resultsTitle.textContent = `Clips Base (${clips.length})`;
  el.resultsMeta.textContent = `${result.source_title} · ${result.source_resolution} · ${result.source_duration}s · Idioma: ${result.language}`;

  el.clipsGrid.innerHTML = clips
    .map((clip) => {
      const poster = clip.thumbnail_url ? `poster="${clip.thumbnail_url}"` : "";
      const subsLabel = clip.subtitled ? "Con subtítulos" : "Sin subtítulos";
      const checked = state.selectedBaseIndices.has(clip.index) ? "checked" : "";
      const pctScore = Math.round(Number(clip.score) || 0);
      const scoreStyle = getScoreBadgeStyle(pctScore);
      return `
        <article class="clip-card" data-base-index="${clip.index}">
          <div class="clip-video-wrap clip-video-wrap-base">
            <video controls preload="metadata" playsinline ${poster} src="${clip.video_url}"></video>
            <label class="clip-select-pill">
              <input type="checkbox" class="base-select-chk" data-index="${clip.index}" ${checked} />
              <span>${clip.index}</span>
            </label>
            <span class="clip-score" style="${scoreStyle}">${pctScore}%</span>
          </div>
          <div class="clip-body">
            <div class="inline-title-box">
              <div class="inline-field-head">
                <span class="inline-field-label">Título</span>
                <div class="inline-field-meta">
                  <span class="inline-save-status" data-base-status="${clip.index}"></span>
                  <button type="button" class="btn-icon-copy" data-copy-title="${clip.index}" title="Copiar título" aria-label="Copiar título">${ICONS.copy}</button>
                </div>
              </div>
              <textarea rows="2" class="inline-title-input base-title-input" data-clip-idx="${clip.index}" data-base-title="${clip.index}" placeholder="Título del clip...">${escapeHtml(clip.title)}</textarea>
            </div>
            <div class="inline-title-box inline-redux-box">
              <div class="inline-field-head">
                <span class="inline-field-label">Título Redux</span>
                <div class="inline-field-meta">
                  <span class="inline-save-status" data-redux-status="${clip.index}"></span>
                  <button type="button" class="btn-icon-copy" data-copy-redux="${clip.index}" title="Copiar título redux" aria-label="Copiar título redux">${ICONS.copy}</button>
                </div>
              </div>
              <textarea rows="2" class="inline-title-input base-redux-input" data-clip-idx="${clip.index}" data-base-redux="${clip.index}" placeholder="Título reducido en 2 líneas (Cintas)...">${escapeHtml(clip.short_title || "")}</textarea>
            </div>
            <div class="clip-badges">
              <span class="clip-badge">${clip.start.toFixed(1)}s - ${clip.end.toFixed(1)}s (${clip.duration.toFixed(1)}s)</span>
              <span class="clip-badge">${clip.encoder}</span>
              <span class="clip-badge">${subsLabel}</span>
            </div>
            <div class="clip-desc-box">
              <div class="inline-field-head">
                <span class="inline-field-label">Descripción</span>
                <div class="inline-field-meta">
                  <span class="inline-save-status" data-desc-status="${clip.index}"></span>
                  <button type="button" class="btn-icon-copy" data-copy-desc="${clip.index}" title="Copiar descripción" aria-label="Copiar descripción">${ICONS.copy}</button>
                </div>
              </div>
              <textarea rows="3" class="inline-desc-input base-desc-input" data-clip-idx="${clip.index}" data-base-desc="${clip.index}" placeholder="Descripción para redes...">${escapeHtml(clip.description || "")}</textarea>
            </div>
            <p class="clip-excerpt">${escapeHtml(clip.text || "Fragmento audiovisual")}</p>
            <div class="clip-actions-row">
              <button type="button" class="btn-card btn-card-icon btn-card-edit" data-edit-index="${clip.index}" title="Editar Clip Base" aria-label="Editar Clip Base">${ICONS.edit}</button>
              <a class="btn-card btn-card-icon" href="${clip.download_url}" download title="Descargar MP4" aria-label="Descargar MP4">${ICONS.download}</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  el.clipsGrid.querySelectorAll(".base-select-chk").forEach((chk) => {
    chk.addEventListener("change", () => {
      const idx = Number(chk.dataset.index);
      if (chk.checked) state.selectedBaseIndices.add(idx);
      else state.selectedBaseIndices.delete(idx);
      updateSelectedCount();
      renderDerivedGallery(state.lastDerivedClips || []);
    });
  });

  el.clipsGrid.querySelectorAll("[data-base-title]").forEach((input) => {
    const idx = Number(input.dataset.baseTitle);
    const statusEl = el.clipsGrid.querySelector(`[data-base-status="${idx}"]`);
    let lastSavedTitle = input.value.trim();
    bindAutoSaveField(
      input,
      `title:${idx}`,
      (val) => {
        const cleaned = val.trim();
        if (!cleaned || cleaned === lastSavedTitle) return null;
        lastSavedTitle = cleaned;
        return { title: cleaned };
      },
      statusEl,
      () => {
        const clipObj = (state.baseClips || []).find((c) => Number(c.index) === idx);
        if (clipObj) clipObj.title = lastSavedTitle;
      }
    );
  });

  el.clipsGrid.querySelectorAll("[data-base-redux]").forEach((input) => {
    const idx = Number(input.dataset.baseRedux);
    const statusEl = el.clipsGrid.querySelector(`[data-redux-status="${idx}"]`);
    let lastSavedRedux = input.value.trim();
    bindAutoSaveField(
      input,
      `redux:${idx}`,
      (val) => {
        const cleaned = val.trim();
        if (cleaned === lastSavedRedux) return null;
        lastSavedRedux = cleaned;
        return { short_title: cleaned };
      },
      statusEl,
      () => {
        const clipObj = (state.baseClips || []).find((c) => Number(c.index) === idx);
        if (clipObj) clipObj.short_title = lastSavedRedux;
      }
    );
  });

  el.clipsGrid.querySelectorAll("[data-base-desc]").forEach((input) => {
    const idx = Number(input.dataset.baseDesc);
    const statusEl = el.clipsGrid.querySelector(`[data-desc-status="${idx}"]`);
    let lastSavedDesc = input.value.trim();
    bindAutoSaveField(
      input,
      `desc:${idx}`,
      (val) => {
        const cleaned = val.trim();
        if (cleaned === lastSavedDesc) return null;
        lastSavedDesc = cleaned;
        return { description: cleaned };
      },
      statusEl,
      () => {
        const clipObj = (state.baseClips || []).find((c) => Number(c.index) === idx);
        if (clipObj) clipObj.description = lastSavedDesc;
      }
    );
  });

  el.clipsGrid.querySelectorAll("[data-copy-title]").forEach((btn) => {
    const idx = Number(btn.dataset.copyTitle);
    wireCopyButton(btn, () => el.clipsGrid.querySelector(`[data-base-title="${idx}"]`)?.value);
  });

  el.clipsGrid.querySelectorAll("[data-copy-redux]").forEach((btn) => {
    const idx = Number(btn.dataset.copyRedux);
    wireCopyButton(btn, () => el.clipsGrid.querySelector(`[data-base-redux="${idx}"]`)?.value);
  });

  el.clipsGrid.querySelectorAll("[data-copy-desc]").forEach((btn) => {
    const idx = Number(btn.dataset.copyDesc);
    wireCopyButton(btn, () => el.clipsGrid.querySelector(`[data-base-desc="${idx}"]`)?.value);
  });

  el.clipsGrid.querySelectorAll("[data-edit-index]").forEach((btn) => {
    btn.addEventListener("click", () => openEditModal(Number(btn.dataset.editIndex)));
  });

  if (el.baseFooterActions) {
    el.baseFooterActions.hidden = clips.length === 0;
  }
}

function buildNumberedClipsSummaryText() {
  const clips = [...(state.baseClips || [])].sort((a, b) => Number(a.index) - Number(b.index));
  return clips
    .map((clip, i) => {
      const idx = Number(clip.index) || i + 1;
      const liveTitleEl = el.clipsGrid.querySelector(`[data-base-title="${idx}"]`);
      const liveDescEl = el.clipsGrid.querySelector(`[data-base-desc="${idx}"]`);
      const title = (liveTitleEl ? liveTitleEl.value : clip.title || "").trim();
      const desc = (liveDescEl ? liveDescEl.value : clip.description || "").trim();
      return desc ? `${idx}. ${title}\n${desc}` : `${idx}. ${title}`;
    })
    .filter(Boolean)
    .join("\n\n");
}

if (el.copyAllBaseMetaBtn) {
  el.copyAllBaseMetaBtn.addEventListener("click", async () => {
    const text = buildNumberedClipsSummaryText();
    if (!text) return;
    await writeAppClipboard(text);
    const labelEl = el.copyAllBaseMetaBtn.querySelector("span");
    const prev = labelEl ? labelEl.textContent : "";
    if (labelEl) labelEl.textContent = "✓ Copiados todos los títulos y descripciones";
    setTimeout(() => {
      if (labelEl) labelEl.textContent = prev || "Copiar todos los títulos y descripciones";
    }, 2000);
  });
}

function updateSelectedCount() {
  const n = state.selectedBaseIndices.size;
  const total = (state.baseClips || []).length;
  el.selectedCount.textContent = String(n);
  el.btnDeriveSelected.disabled = n === 0;
  if (el.btnToggleAllBase) {
    const allSelected = total > 0 && n >= total;
    el.btnToggleAllBase.textContent = allSelected ? "Deseleccionar todos" : "Seleccionar todos";
  }
}

el.btnToggleAllBase.addEventListener("click", () => {
  const total = (state.baseClips || []).length;
  const allSelected = total > 0 && state.selectedBaseIndices.size >= total;
  if (allSelected) {
    state.selectedBaseIndices.clear();
  } else {
    state.selectedBaseIndices = new Set((state.baseClips || []).map((c) => c.index));
  }
  el.clipsGrid.querySelectorAll(".base-select-chk").forEach((chk) => {
    chk.checked = !allSelected;
  });
  updateSelectedCount();
  renderDerivedGallery(state.lastDerivedClips || []);
});

// Upload helper for Postales per-keyword slots & Pantalla partida static image
let _pendingAssetUpload = null;

el.cardAssetFileInput.addEventListener("change", async () => {
  const file = el.cardAssetFileInput.files?.[0];
  const task = _pendingAssetUpload;
  _pendingAssetUpload = null;
  el.cardAssetFileInput.value = "";
  if (!file || !task || !state.currentJobId) return;

  const { kind, clipIndex, slotIndex, style, triggerBtn } = task;
  const origHtml = triggerBtn.innerHTML;
  triggerBtn.disabled = true;
  triggerBtn.innerHTML = `${ICONS.photo}<span>Subiendo...</span>`;

  try {
    const fd = new FormData();
    fd.append("file", file);
    const uploadUrl =
      kind === "postcard_slot"
        ? `/api/jobs/${state.currentJobId}/postcards/${clipIndex}/slot/${slotIndex}`
        : `/api/jobs/${state.currentJobId}/split-image/${clipIndex}`;
    const upRes = await fetch(uploadUrl, { method: "POST", body: fd });
    const upData = await upRes.json();
    if (!upRes.ok) throw new Error(upData.detail || "Error subiendo imagen.");

    triggerBtn.innerHTML = `${ICONS.photo}<span>Actualizando...</span>`;
    const activeStyleOpts = getStyleOptionsMap()[style] || null;
    const regRes = await fetch(
      `/api/jobs/${state.currentJobId}/derived/${clipIndex}/${style}/regenerate`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          options: activeStyleOpts,
          alter_perceptual: Boolean(el.alterPerceptual?.checked),
          watermark_platform: state.wmPlatform,
          watermark_channel: (el.derivedWmChannel?.value || "").trim(),
        }),
      }
    );
    const regData = await regRes.json();
    if (!regRes.ok) throw new Error(regData.detail || "No se pudo actualizar el clip.");

    const updated = regData;
    const list = [...(state.lastDerivedClips || [])];
    const existingIdx = list.findIndex(
      (x) => Number(x.base_index) === Number(updated.base_index) && x.style === updated.style
    );
    if (existingIdx >= 0) list[existingIdx] = updated;
    else list.push(updated);
    renderDerivedGallery(list);
  } catch (err) {
    triggerBtn.innerHTML = origHtml;
    triggerBtn.disabled = false;
    el.derivedError.textContent = err.message;
    el.derivedError.hidden = false;
  }
});

el.copyGeminiPromptBtn.addEventListener("click", async () => {
  await writeAppClipboard(el.geminiPromptBox.value);
  el.copyGeminiPromptBtn.textContent = "¡Copiado!";
  setTimeout(() => { el.copyGeminiPromptBtn.textContent = "Copiar Prompt"; }, 1800);
});

async function submitGeminiStep(useAuto) {
  if (!state.currentJobId) return;
  el.geminiError.hidden = true;
  const jsonTxt = el.geminiJsonInput.value.trim();
  if (!useAuto && !jsonTxt) {
    el.geminiError.textContent = "Pega la respuesta JSON de Gemini o pulsa 'Omitir y usar selección automática'.";
    el.geminiError.hidden = false;
    return;
  }

  stopGeminiClipboardWatcher();
  el.applyGeminiBtn.disabled = true;
  el.skipGeminiAutoBtn.disabled = true;
  try {
    const res = await fetch(`/api/jobs/${state.currentJobId}/apply-gemini`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clips_json: jsonTxt, use_auto: useAuto }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || "Error aplicando selección.");
    setGeminiClipboardStatus("");
    el.geminiPanel.hidden = true;
    pollJob(state.currentJobId);
  } catch (err) {
    state.clipAutoSubmitting = false;
    el.geminiError.textContent = err.message;
    el.geminiError.hidden = false;
  } finally {
    el.applyGeminiBtn.disabled = false;
    el.skipGeminiAutoBtn.disabled = false;
  }
}

el.applyGeminiBtn.addEventListener("click", () => submitGeminiStep(false));
el.skipGeminiAutoBtn.addEventListener("click", () => submitGeminiStep(true));

// --- MODAL: EDITAR CLIP BASE ---
async function openEditModal(clipIndex) {
  if (!state.currentJobId) return;
  state.editingClipIndex = clipIndex;
  el.editModalTitle.textContent = `Clip Base #${clipIndex}`;
  el.editModalStatus.textContent = "Cargando metadatos...";
  el.wordsEditor.innerHTML = "";
  el.editModal.hidden = false;

  try {
    const res = await fetch(`/api/jobs/${state.currentJobId}/clips/${clipIndex}`);
    if (!res.ok) throw new Error("No se pudieron cargar los datos del Clip Base.");
    const meta = await res.json();

    el.editTitleInput.value = meta.title || "";
    el.editBurnSubtitles.checked = meta.burn_subtitles !== false;
    el.editSubStyle.value = meta.subtitle_style || "hormozi";
    el.editSubFont.value = meta.subtitle_font || "Montserrat-ExtraBold";

    state.editingDuration = Number(meta.duration || 0);
    state.editingLines = groupWordsIntoLines(meta.words || []);
    state.trimStartIdx = 0;
    state.trimEndIdx = Math.max(0, state.editingLines.length - 1);
    renderTrimTimeline();
    renderLinesEditor();
    el.editModalStatus.textContent = "";
  } catch (err) {
    el.editModalStatus.textContent = err.message;
  }
}

function groupWordsIntoLines(words) {
  const lines = [];
  let cur = [];
  let charCount = 0;

  for (const rawW of words) {
    const word = String(rawW.word || "").trim();
    if (!word) continue;
    const tok = {
      word,
      start: Number(rawW.start || 0),
      end: Math.max(Number(rawW.start || 0) + 0.05, Number(rawW.end || 0.1)),
      probability: Number(rawW.probability ?? 1.0),
      radio: Boolean(rawW.radio),
    };

    const prev = cur[cur.length - 1];
    const gap = prev ? tok.start - prev.end : 0;
    const endsSentence = prev ? /[.!?…]$/.test(prev.word) : false;
    const tooLong = cur.length >= 7 || (charCount + word.length + 1 > 44 && cur.length >= 2);

    if (cur.length > 0 && (endsSentence || gap >= 0.42 || tooLong)) {
      lines.push(makeLineFromTokens(cur));
      cur = [];
      charCount = 0;
    }

    cur.push(tok);
    charCount += word.length + 1;
  }

  if (cur.length > 0) {
    lines.push(makeLineFromTokens(cur));
  }
  return lines;
}

function makeLineFromTokens(tokens) {
  return {
    start: Number(tokens[0].start.toFixed(2)),
    end: Number(tokens[tokens.length - 1].end.toFixed(2)),
    text: tokens.map((t) => t.word).join(" "),
    radio: tokens.some((t) => t.radio),
    origWords: tokens,
  };
}

function linesToWords(lines) {
  const out = [];
  for (const line of lines) {
    const tokens = String(line.text || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (tokens.length === 0) continue;

    const lStart = Math.max(0, Number(line.start) || 0);
    const lEnd = Math.max(lStart + 0.08 * tokens.length, Number(line.end) || lStart + 0.5);
    const orig = line.origWords || [];
    const sameSpan =
      orig.length === tokens.length &&
      Math.abs(lStart - orig[0].start) < 0.06 &&
      Math.abs(lEnd - orig[orig.length - 1].end) < 0.06;

    if (sameSpan) {
      for (let i = 0; i < tokens.length; i++) {
        out.push({
          word: tokens[i],
          start: orig[i].start,
          end: orig[i].end,
          probability: orig[i].probability ?? 1.0,
          radio: Boolean(line.radio),
        });
      }
    } else {
      const totalChars = tokens.reduce((acc, t) => acc + Math.max(1, t.length), 0);
      const totalDur = Math.max(0.08 * tokens.length, lEnd - lStart);
      let cursor = lStart;
      for (let i = 0; i < tokens.length; i++) {
        const share = Math.max(1, tokens[i].length) / totalChars;
        const dur = i === tokens.length - 1 ? Math.max(0.05, lEnd - cursor) : Math.max(0.05, totalDur * share);
        const wEnd = Math.min(lEnd, cursor + dur);
        out.push({
          word: tokens[i],
          start: Number(cursor.toFixed(3)),
          end: Number(Math.max(cursor + 0.05, wEnd).toFixed(3)),
          probability: 1.0,
          radio: Boolean(line.radio),
        });
        cursor = wEnd;
      }
    }
  }
  return out;
}

function getTrimTimes() {
  const n = state.editingLines.length;
  if (n === 0) return { start: 0, end: state.editingDuration, isTrimmed: false };
  const sIdx = Math.max(0, Math.min(state.trimStartIdx, n - 1));
  const eIdx = Math.max(sIdx, Math.min(state.trimEndIdx, n - 1));
  const isTrimmed = sIdx > 0 || eIdx < n - 1;
  const start = sIdx === 0 ? 0.0 : Math.max(0, state.editingLines[sIdx].start - 0.14);
  const end = eIdx === n - 1 ? state.editingDuration : Math.min(state.editingDuration, state.editingLines[eIdx].end + 0.18);
  return { start, end: Math.max(start + 0.8, end), isTrimmed, sIdx, eIdx };
}

function renderTrimTimeline() {
  const n = state.editingLines.length;
  if (n < 2) {
    el.trimTimelineWrap.hidden = true;
    return;
  }
  el.trimTimelineWrap.hidden = false;
  const { start, end, isTrimmed, sIdx, eIdx } = getTrimTimes();

  el.trimStartRange.min = "0";
  el.trimStartRange.max = String(n - 1);
  el.trimStartRange.value = String(sIdx);
  el.trimEndRange.min = "0";
  el.trimEndRange.max = String(n - 1);
  el.trimEndRange.value = String(eIdx);

  el.trimStartLabel.textContent = `${start.toFixed(2)}s`;
  el.trimEndLabel.textContent = `${end.toFixed(2)}s`;
  const newDur = Math.max(0, end - start);
  el.trimRangeLabel.textContent = `${start.toFixed(2)}s → ${end.toFixed(2)}s (${newDur.toFixed(1)}s · ${eIdx - sIdx + 1}/${n} frases)`;
  el.rerenderBaseBtn.textContent = isTrimmed ? "Recortar y Re-renderizar" : "Re-renderizar Clip Base";

  const startTxt = state.editingLines[sIdx]?.text || "";
  const endTxt = state.editingLines[eIdx]?.text || "";
  el.trimPreviewQuotes.innerHTML = `
    <span title="${escapeHtml(startTxt)}">▶ Inicio: "${escapeHtml(startTxt)}"</span>
    <span title="${escapeHtml(endTxt)}">Fin: "${escapeHtml(endTxt)}" ◀</span>
  `;

  el.trimBlocksBar.innerHTML = state.editingLines
    .map((ln, idx) => {
      const dur = Math.max(0.4, ln.end - ln.start);
      const active = idx >= sIdx && idx <= eIdx ? "active" : "";
      return `<div class="trim-block ${active}" data-block-idx="${idx}" style="flex:${dur.toFixed(2)}" title="${ln.start.toFixed(2)}s - ${ln.end.toFixed(2)}s: ${escapeHtml(ln.text)}"></div>`;
    })
    .join("");

  el.trimBlocksBar.querySelectorAll(".trim-block").forEach((blk) => {
    blk.addEventListener("click", () => {
      const idx = Number(blk.dataset.blockIdx);
      const distStart = Math.abs(idx - state.trimStartIdx);
      const distEnd = Math.abs(idx - state.trimEndIdx);
      if (idx < state.trimStartIdx || (distStart <= distEnd && idx <= state.trimEndIdx)) {
        state.trimStartIdx = idx;
      } else {
        state.trimEndIdx = idx;
      }
      renderTrimTimeline();
      renderLinesEditor();
    });
  });
}

function setTrimStartIdx(val) {
  const n = state.editingLines.length;
  state.trimStartIdx = Math.max(0, Math.min(val, state.trimEndIdx, n - 1));
  renderTrimTimeline();
  renderLinesEditor();
}

function setTrimEndIdx(val) {
  const n = state.editingLines.length;
  state.trimEndIdx = Math.max(state.trimStartIdx, Math.min(val, n - 1));
  renderTrimTimeline();
  renderLinesEditor();
}

el.trimStartRange.addEventListener("input", () => setTrimStartIdx(Number(el.trimStartRange.value)));
el.trimEndRange.addEventListener("input", () => setTrimEndIdx(Number(el.trimEndRange.value)));
el.trimStartPrev.addEventListener("click", () => setTrimStartIdx(state.trimStartIdx - 1));
el.trimStartNext.addEventListener("click", () => setTrimStartIdx(state.trimStartIdx + 1));
el.trimEndPrev.addEventListener("click", () => setTrimEndIdx(state.trimEndIdx - 1));
el.trimEndNext.addEventListener("click", () => setTrimEndIdx(state.trimEndIdx + 1));
el.resetTrimBtn.addEventListener("click", () => {
  state.trimStartIdx = 0;
  state.trimEndIdx = Math.max(0, state.editingLines.length - 1);
  renderTrimTimeline();
  renderLinesEditor();
});

function updateLineStatsLabel() {
  el.wordsCountLabel.textContent = `${state.editingLines.length} líneas`;
}

function renderLinesEditor() {
  updateLineStatsLabel();
  if (state.editingLines.length === 0) {
    el.wordsEditor.innerHTML = '<span class="words-hint">Este clip no contiene líneas transcritas.</span>';
    return;
  }

  el.wordsEditor.innerHTML = state.editingLines
    .map(
      (ln, idx) => {
        const trimmed = idx < state.trimStartIdx || idx > state.trimEndIdx;
        return `
      <div class="line-row ${trimmed ? "is-trimmed" : ""}" data-line-idx="${idx}">
        <div class="line-times">
          <input type="number" step="0.05" min="0" class="line-time-input line-start-input" value="${ln.start.toFixed(2)}" title="Inicio (s)" />
          <span>→</span>
          <input type="number" step="0.05" min="0" class="line-time-input line-end-input" value="${ln.end.toFixed(2)}" title="Fin (s)" />
        </div>
        <input type="text" class="line-text-input" value="${escapeHtml(ln.text)}" />
        <button type="button" class="line-del-btn" title="Eliminar línea">×</button>
      </div>
    `;
      }
    )
    .join("");

  el.wordsEditor.querySelectorAll(".line-row").forEach((row) => {
    const idx = Number(row.dataset.lineIdx);
    const startInput = row.querySelector(".line-start-input");
    const endInput = row.querySelector(".line-end-input");
    const textInput = row.querySelector(".line-text-input");
    const delBtn = row.querySelector(".line-del-btn");

    startInput.addEventListener("change", () => {
      state.editingLines[idx].start = Math.max(0, Number(startInput.value) || 0);
    });
    endInput.addEventListener("change", () => {
      state.editingLines[idx].end = Math.max(state.editingLines[idx].start + 0.1, Number(endInput.value) || 0.5);
    });
    textInput.addEventListener("input", () => {
      state.editingLines[idx].text = textInput.value;
    });
    delBtn.addEventListener("click", () => {
      state.editingLines.splice(idx, 1);
      state.trimStartIdx = Math.min(state.trimStartIdx, Math.max(0, state.editingLines.length - 1));
      state.trimEndIdx = Math.min(state.trimEndIdx, Math.max(0, state.editingLines.length - 1));
      renderTrimTimeline();
      renderLinesEditor();
    });
  });
}

function collectEditPayload(includeTrim = false) {
  const { start, end, isTrimmed, sIdx, eIdx } = getTrimTimes();
  const activeLines = includeTrim && isTrimmed
    ? state.editingLines.slice(sIdx, eIdx + 1)
    : state.editingLines;
  const payload = {
    title: el.editTitleInput.value.trim(),
    words: linesToWords(activeLines),
    burn_subtitles: el.editBurnSubtitles.checked,
    subtitle_style: el.editSubStyle.value,
    subtitle_font: el.editSubFont.value,
  };
  if (includeTrim && isTrimmed) {
    payload.trim_start = Number(start.toFixed(3));
    payload.trim_end = Number(end.toFixed(3));
  }
  return payload;
}

el.closeModalBtn.addEventListener("click", () => {
  el.editModal.hidden = true;
});

el.editModal.addEventListener("click", (e) => {
  if (e.target === el.editModal) el.editModal.hidden = true;
});

el.saveBaseBtn.addEventListener("click", async () => {
  if (!state.currentJobId || state.editingClipIndex == null) return;
  el.saveBaseBtn.disabled = true;
  el.rerenderBaseBtn.disabled = true;
  el.editModalStatus.textContent = "Guardando cambios...";

  try {
    const payload = collectEditPayload(false);
    const res = await fetch(`/api/jobs/${state.currentJobId}/clips/${state.editingClipIndex}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Error guardando metadatos.");
    await refreshJobResult();
    el.editModalStatus.textContent = "Cambios guardados en JSON.";
  } catch (err) {
    el.editModalStatus.textContent = err.message;
  } finally {
    el.saveBaseBtn.disabled = false;
    el.rerenderBaseBtn.disabled = false;
  }
});

el.rerenderBaseBtn.addEventListener("click", async () => {
  if (!state.currentJobId || state.editingClipIndex == null) return;
  el.saveBaseBtn.disabled = true;
  el.rerenderBaseBtn.disabled = true;
  el.editModalStatus.textContent = "Re-renderizando MP4 base con subtítulos corregidos...";

  try {
    const payload = collectEditPayload(true);
    const res = await fetch(`/api/jobs/${state.currentJobId}/clips/${state.editingClipIndex}/rerender`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || "No se pudo re-renderizar.");
    await refreshJobResult();
    el.editModalStatus.textContent = "¡Clip Base re-renderizado!";
    setTimeout(() => {
      el.editModal.hidden = true;
    }, 650);
  } catch (err) {
    el.editModalStatus.textContent = err.message;
  } finally {
    el.saveBaseBtn.disabled = false;
    el.rerenderBaseBtn.disabled = false;
  }
});

async function refreshJobResult() {
  if (!state.currentJobId) return;
  const res = await fetch(`/api/jobs/${state.currentJobId}`);
  if (!res.ok) return;
  const job = await res.json();
  if (job.result) {
    state.baseClips = job.result.clips || [];
    renderBaseResults(job.result);
    renderDerivedGallery(job.result.derived_clips || []);
  }
}

// --- FASE 2: CLIPS DERIVADOS ---
function getSelectedStyles() {
  return Array.from(document.querySelectorAll(".style-checkbox:checked")).map((c) => c.value);
}

async function triggerDerivatives(clipIndices) {
  if (!state.currentJobId) return;
  el.derivedError.hidden = true;

  const styles = getSelectedStyles();
  if (styles.length === 0) {
    el.derivedError.textContent = "Selecciona al menos un estilo (ej. @clubelitista).";
    el.derivedError.hidden = false;
    return;
  }

  el.btnDeriveSelected.disabled = true;
  el.btnDeriveAll.disabled = true;
  el.derivedProgress.hidden = false;
  el.derivedProgressPct.textContent = "0%";
  el.derivedProgressFill.style.width = "0%";
  el.derivedProgressMsg.textContent = "Iniciando generación de Clips Derivados...";

  try {
    const body = {
      styles,
      clip_indices: clipIndices,
      style_options: getStyleOptionsMap(),
      alter_perceptual: Boolean(el.alterPerceptual?.checked),
      watermark_platform: state.wmPlatform,
      watermark_channel: (el.derivedWmChannel?.value || "").trim(),
    };

    const res = await fetch(`/api/jobs/${state.currentJobId}/derivatives`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || "No se pudo iniciar la Fase 2.");
    saveUiPrefs(true);
    setNavJobBadge("clips", "running", "0%");
    pollDerivatives(state.currentJobId);
  } catch (err) {
    el.derivedError.textContent = err.message;
    el.derivedError.hidden = false;
    el.btnDeriveAll.disabled = false;
    updateSelectedCount();
  }
}

function pollDerivatives(jobId) {
  if (state.derivedPollTimer) clearInterval(state.derivedPollTimer);
  let errCount = 0;
  const check = async () => {
    try {
      const res = await fetch(`/api/jobs/${jobId}`);
      if (!res.ok) throw new Error("Error consultando el progreso de derivados.");
      const job = await res.json();
      errCount = 0;

      const pct = Math.round(job.derived_progress || 0);
      el.derivedProgressPct.textContent = `${pct}%`;
      el.derivedProgressFill.style.width = `${pct}%`;
      el.derivedProgressMsg.textContent = job.derived_message || "";

      if (job.derived_status === "completed") {
        clearInterval(state.derivedPollTimer);
        state.derivedPollTimer = null;
        setNavJobBadge("clips", "done", "✓");
        renderDerivedGallery(job.result?.derived_clips || []);
        el.btnDeriveAll.disabled = false;
        updateSelectedCount();
      } else if (job.derived_status === "failed") {
        clearInterval(state.derivedPollTimer);
        state.derivedPollTimer = null;
        setNavJobBadge("clips", "error", "!");
        el.derivedError.textContent = job.derived_error || "Error generando derivados.";
        el.derivedError.hidden = false;
        el.btnDeriveAll.disabled = false;
        updateSelectedCount();
      } else {
        setNavJobBadge("clips", "running", `${pct}%`);
      }
    } catch (err) {
      errCount += 1;
      if (errCount < 6) return;
      clearInterval(state.derivedPollTimer);
      state.derivedPollTimer = null;
      setNavJobBadge("clips", "error", "!");
      el.derivedError.textContent = err.message;
      el.derivedError.hidden = false;
      el.btnDeriveAll.disabled = false;
      updateSelectedCount();
    }
  };
  check();
  state.derivedPollTimer = setInterval(check, 800);
}

function renderDerivedGallery(derivedClips) {
  state.lastDerivedClips = derivedClips || [];
  const baseList = state.baseClips || [];
  const list = state.lastDerivedClips;
  if (baseList.length === 0 || list.length === 0) {
    el.derivedGalleryWrap.hidden = true;
    el.derivedGrid.innerHTML = "";
    return;
  }

  const byBase = new Map();
  for (const d of list) {
    const bIdx = Number(d.base_index);
    if (!byBase.has(bIdx)) byBase.set(bIdx, []);
    byBase.get(bIdx).push(d);
  }

  // Only show Base Clips that are BOTH selected AND have generated derived clips
  const activeBranches = baseList.filter(
    (base) => state.selectedBaseIndices.has(Number(base.index)) && (byBase.get(Number(base.index)) || []).length > 0
  );
  if (activeBranches.length === 0) {
    el.derivedGalleryWrap.hidden = true;
    el.derivedGrid.innerHTML = "";
    return;
  }

  el.derivedGalleryWrap.hidden = false;
  el.derivedGalleryTitle.textContent = `Árbol de Clips Derivados`;

  el.derivedGrid.innerHTML = activeBranches
    .map((base) => {
      const basePoster = base.thumbnail_url ? `poster="${base.thumbnail_url}"` : "";
      const children = byBase.get(Number(base.index)) || [];

      const derivedCardsHtml = children
        .map((d) => {
          const poster = d.thumbnail_url ? `poster="${d.thumbnail_url}"` : "";
          const key = `${d.base_index}:${d.style}`;

          let leftUploadHtml = "";
          if (d.style === "mesa_postales") {
            const kwList =
              Array.isArray(d.keywords) && d.keywords.length
                ? d.keywords
                : Array.isArray(base.key_terms)
                  ? base.key_terms.map((t) => t.word).filter(Boolean).slice(0, 4)
                  : [];
            const uploadedSet = new Set(d.uploaded_slots || []);
            leftUploadHtml = `
              <div class="derived-kw-group">
                ${kwList
                  .map((kw, slotIdx) => {
                    const isUp = uploadedSet.has(slotIdx);
                    return `<button type="button" class="btn-kw-upload ${isUp ? "is-uploaded" : ""}" data-kw-upload="${d.base_index}:${slotIdx}" title="Subir foto para '${escapeHtml(kw)}'">${isUp ? ICONS.check : ICONS.photo}<span>${escapeHtml(kw)}</span></button>`;
                  })
                  .join("")}
              </div>
            `;
          } else if (d.style === "pantalla_partida" || d.style === "prime2") {
            const isUp = Boolean(d.has_split_image);
            leftUploadHtml = `
              <div class="derived-kw-group">
                <button type="button" class="btn-kw-upload ${isUp ? "is-uploaded" : ""}" data-split-upload="${d.base_index}" data-split-style="${escapeHtml(d.style)}" title="Subir imagen inferior estática">${isUp ? ICONS.check : ICONS.photo}<span>${isUp ? "Imagen lista" : "Imagen abajo"}</span></button>
              </div>
            `;
          }

          const dlClass = leftUploadHtml ? "btn-download-icon" : "btn-download-icon btn-download-icon-wide";
          const styleSpec = (state.derivativeStyles || []).find((st) => st.id === d.style);
          const dmHeaderEditorHtml =
            d.style === "dailymail"
              ? `
                <div class="dm-header-edit">
                  <input type="text" class="dm-header-input" data-dm-input="${d.base_index}" value="${escapeHtml(d.dailymail_header || "")}" placeholder="Texto cabecera azul (opcional)..." />
                  <button type="button" class="btn-mini btn-dm-apply" data-dm-apply="${d.base_index}">Aplicar</button>
                </div>
              `
              : "";
          return `
            <article class="derived-branch-card" data-derived-key="${key}">
              <div class="clip-video-wrap">
                <video controls preload="metadata" playsinline ${poster} src="${d.video_url}"></video>
                <span class="clip-style-badge">${formatStyleTitleHtml(d.style_label, Boolean(styleSpec?.beta))}</span>
              </div>
              <div class="clip-body">
                <h4 class="clip-title">${escapeHtml(d.title)}</h4>
                <div class="clip-badges">
                  <span class="clip-badge">${d.duration.toFixed(1)}s</span>
                  <span class="clip-badge">${d.encoder}</span>
                </div>
                ${dmHeaderEditorHtml}
                <div class="derived-actions-bar">
                  ${leftUploadHtml}
                  <a class="${dlClass}" href="${d.download_url}" download title="Descargar MP4" aria-label="Descargar MP4">${ICONS.download}</a>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      return `
        <div class="branch-row">
          <div class="branch-base-node">
            <div class="branch-base-video">
              <video controls preload="metadata" playsinline ${basePoster} src="${base.video_url}"></video>
              <span class="branch-base-pill">${base.index}</span>
            </div>
            <div class="branch-base-info">
              <div class="branch-base-title">${escapeHtml(base.title)}</div>
              <div class="branch-base-meta">${base.duration.toFixed(1)}s · ${Math.round(Number(base.score) || 0)}%</div>
            </div>
          </div>
          <div class="branch-connector" aria-hidden="true"></div>
          <div class="branch-derived-track">
            ${derivedCardsHtml}
          </div>
        </div>
      `;
    })
    .join("");

  el.derivedGrid.querySelectorAll("[data-kw-upload]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [clipIdxStr, slotIdxStr] = btn.dataset.kwUpload.split(":");
      _pendingAssetUpload = {
        kind: "postcard_slot",
        clipIndex: Number(clipIdxStr),
        slotIndex: Number(slotIdxStr),
        style: "mesa_postales",
        triggerBtn: btn,
      };
      el.cardAssetFileInput.click();
    });
  });

  el.derivedGrid.querySelectorAll("[data-split-upload]").forEach((btn) => {
    btn.addEventListener("click", () => {
      _pendingAssetUpload = {
        kind: "split_image",
        clipIndex: Number(btn.dataset.splitUpload),
        slotIndex: 0,
        style: btn.dataset.splitStyle || "pantalla_partida",
        triggerBtn: btn,
      };
      el.cardAssetFileInput.click();
    });
  });

  async function applyDailyMailHeader(clipIdx, btnEl) {
    if (!state.currentJobId) return;
    const inp = el.derivedGrid.querySelector(`[data-dm-input="${clipIdx}"]`);
    const headerVal = inp ? inp.value.trim() : "";
    const origText = btnEl.textContent;
    btnEl.disabled = true;
    btnEl.textContent = "...";
    el.derivedError.hidden = true;
    try {
      const regRes = await fetch(
        `/api/jobs/${state.currentJobId}/derived/${clipIdx}/dailymail/regenerate`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            dailymail_header: headerVal,
            options: getStyleOptionsMap().dailymail || null,
            alter_perceptual: Boolean(el.alterPerceptual?.checked),
            watermark_platform: state.wmPlatform,
            watermark_channel: (el.derivedWmChannel?.value || "").trim(),
          }),
        }
      );
      const regData = await regRes.json();
      if (!regRes.ok) throw new Error(regData.detail || "No se pudo actualizar la cabecera.");
      const list = [...(state.lastDerivedClips || [])];
      const existingIdx = list.findIndex(
        (x) => Number(x.base_index) === Number(regData.base_index) && x.style === regData.style
      );
      if (existingIdx >= 0) list[existingIdx] = regData;
      else list.push(regData);
      renderDerivedGallery(list);
    } catch (err) {
      btnEl.disabled = false;
      btnEl.textContent = origText;
      el.derivedError.textContent = err.message;
      el.derivedError.hidden = false;
    }
  }

  el.derivedGrid.querySelectorAll("[data-dm-apply]").forEach((btn) => {
    btn.addEventListener("click", () => applyDailyMailHeader(Number(btn.dataset.dmApply), btn));
  });
  el.derivedGrid.querySelectorAll("[data-dm-input]").forEach((inp) => {
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const btn = el.derivedGrid.querySelector(`[data-dm-apply="${inp.dataset.dmInput}"]`);
        if (btn) applyDailyMailHeader(Number(inp.dataset.dmInput), btn);
      }
    });
  });
}

el.btnDeriveSelected.addEventListener("click", () => {
  triggerDerivatives(Array.from(state.selectedBaseIndices));
});

el.btnDeriveAll.addEventListener("click", () => {
  triggerDerivatives(null);
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function pollJob(jobId) {
  if (state.pollTimer) clearInterval(state.pollTimer);
  let errCount = 0;
  const check = async () => {
    try {
      const res = await fetch(`/api/jobs/${jobId}`);
      if (!res.ok) throw new Error("No se pudo consultar el estado del trabajo.");
      const job = await res.json();
      errCount = 0;
      updatePipelineUI(job);
      if (job.status === "completed" || job.status === "failed" || job.status === "awaiting_gemini") {
        clearInterval(state.pollTimer);
        state.pollTimer = null;
      }
    } catch (err) {
      errCount += 1;
      if (errCount < 6) return;
      clearInterval(state.pollTimer);
      state.pollTimer = null;
      setNavJobBadge("clips", "error", "!");
      showError(err.message);
      el.submitBtn.disabled = false;
    }
  };
  check();
  state.pollTimer = setInterval(check, 1000);
}

function parseTimecodeSeconds(raw) {
  const txt = (raw || "").trim();
  if (!txt) return null;
  const parts = txt.split(":");
  if (parts.length === 3) {
    const [h, m, s] = parts.map(Number);
    if ([h, m, s].some((v) => !Number.isFinite(v) || v < 0) || m >= 60 || s >= 60) return NaN;
    return h * 3600 + m * 60 + s;
  }
  if (parts.length === 2) {
    const [m, s] = parts.map(Number);
    if ([m, s].some((v) => !Number.isFinite(v) || v < 0) || s >= 60) return NaN;
    return m * 60 + s;
  }
  if (parts.length === 1) {
    const s = Number(parts[0]);
    return Number.isFinite(s) && s >= 0 ? s : NaN;
  }
  return NaN;
}

function initSegmentedTimecodeBoxes() {
  document.querySelectorAll(".timecode-box").forEach((box) => {
    const targetInput = document.getElementById(box.dataset.tcTarget);
    const parts = Array.from(box.querySelectorAll(".tc-part"));
    if (!targetInput || parts.length !== 3) return;

    const pad2 = (n) => String(n).padStart(2, "0");

    const syncValue = (normalizeEmpty) => {
      const hasAny = parts.some((p) => p.value.trim() !== "");
      const hasNonZero = parts.some((p) => {
        const d = p.value.replace(/\D/g, "");
        return d !== "" && Number(d) > 0;
      });
      if (!hasAny || (normalizeEmpty && !hasNonZero)) {
        if (normalizeEmpty) parts.forEach((p) => { p.value = ""; });
        targetInput.value = "";
        return;
      }
      const formatted = parts.map((p) => {
        const unit = p.dataset.unit;
        const maxVal = unit === "hh" ? 99 : 59;
        const raw = p.value.replace(/\D/g, "");
        if (raw === "") {
          if (normalizeEmpty) p.value = "00";
          return "00";
        }
        const clamped = Math.min(maxVal, Math.max(0, Number(raw)));
        const out = pad2(clamped);
        if (normalizeEmpty || raw.length >= 2) p.value = out;
        return out;
      });
      targetInput.value = formatted.join(":");
    };

    parts.forEach((part) => {
      const maxVal = part.dataset.unit === "hh" ? 99 : 59;

      part.addEventListener("focus", () => {
        setTimeout(() => part.select(), 0);
      });

      part.addEventListener("input", () => {
        let digits = part.value.replace(/\D/g, "").slice(0, 2);
        if (digits.length === 2 && Number(digits) > maxVal) {
          digits = String(maxVal);
        }
        part.value = digits;
        syncValue(false);
      });

      part.addEventListener("blur", () => {
        const stillInside = parts.some((p) => p === document.activeElement);
        syncValue(!stillInside);
      });

      part.addEventListener("keydown", (e) => {
        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
          e.preventDefault();
          const cur = part.value === "" ? 0 : Number(part.value);
          const next = e.key === "ArrowUp" ? (cur + 1) % (maxVal + 1) : (cur - 1 + maxVal + 1) % (maxVal + 1);
          part.value = pad2(next);
          syncValue(false);
          part.select();
        }
      });

      part.addEventListener("paste", (e) => {
        const txt = (e.clipboardData?.getData("text") || "").trim();
        const m = txt.match(/^(\d{1,2}):(\d{1,2}):(\d{1,2})$/);
        if (m) {
          e.preventDefault();
          parts[0].value = pad2(Math.min(99, Number(m[1])));
          parts[1].value = pad2(Math.min(59, Number(m[2])));
          parts[2].value = pad2(Math.min(59, Number(m[3])));
          syncValue(true);
        }
      });
    });
  });
}

initSegmentedTimecodeBoxes();

const _langSelectEl = document.getElementById("language");
const _preferEsEl = document.getElementById("preferSpanishAudio");
if (_langSelectEl && _preferEsEl) {
  _langSelectEl.addEventListener("change", () => {
    const val = _langSelectEl.value;
    if (val === "es" || val === "auto") _preferEsEl.checked = true;
    else _preferEsEl.checked = false;
  });
}

el.clipForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  hideError();
  unlockClingAudio();
  stopGeminiClipboardWatcher();
  setGeminiClipboardStatus("");
  state.promptHandledJobId = null;
  state.clipAutoSubmitting = false;
  state.wmUserEditedPlatform = false;
  state.wmUserEditedChannel = false;
  if (el.derivedWmChannel) el.derivedWmChannel.value = "";
  setDerivedWmPlatform(state.activeTab === "url" ? detectPlatformFromSource(el.videoUrl?.value) : "youtube");

  const srcStartVal = (el.sourceStart?.value || "").trim();
  const srcEndVal = (el.sourceEnd?.value || "").trim();
  const srcStartSec = parseTimecodeSeconds(srcStartVal);
  const srcEndSec = parseTimecodeSeconds(srcEndVal);
  if (Number.isNaN(srcStartSec)) {
    showError("Formato inválido en Inicio del tramo. Usa 00:00:00 o déjalo vacío.");
    return;
  }
  if (Number.isNaN(srcEndSec)) {
    showError("Formato inválido en Final del tramo. Usa 00:00:00 o déjalo vacío.");
    return;
  }
  if (srcStartSec !== null && srcEndSec !== null && srcEndSec <= srcStartSec) {
    showError("El tiempo Final del tramo debe ser mayor que el de Inicio.");
    return;
  }

  const formData = new FormData();
  if (state.activeTab === "url") {
    const url = el.videoUrl.value.trim();
    if (!url) {
      showError("Pega una URL de vídeo válida antes de continuar.");
      return;
    }
    formData.append("url", url);
  } else {
    if (!state.selectedFile) {
      showError("Selecciona o arrastra un archivo de vídeo MP4.");
      return;
    }
    formData.append("file", state.selectedFile);
  }

  formData.append("min_duration", el.minDuration.value);
  formData.append("target_duration", el.targetDuration.value);
  formData.append("max_duration", el.maxDuration.value);
  formData.append("max_clips", el.maxClips.value);
  if (srcStartVal) formData.append("source_start", srcStartVal);
  if (srcEndVal) formData.append("source_end", srcEndVal);
  formData.append("whisper_model", document.getElementById("whisperModel").value);
  formData.append("language", document.getElementById("language").value);
  formData.append("prefer_spanish_audio", document.getElementById("preferSpanishAudio")?.checked ? "true" : "false");
  formData.append("whisper_prompt", (document.getElementById("whisperPrompt")?.value || "").trim());
  formData.append("selection_mode", el.useGeminiPrompt.checked ? "gemini_prompt" : "auto");
  formData.append("burn_subtitles", el.burnSubtitles.checked ? "true" : "false");
  formData.append("subtitle_style", el.subtitleStyle.value);
  formData.append("subtitle_font", el.subtitleFont.value);
  formData.append("smart_reframe", document.getElementById("smartReframe").checked ? "true" : "false");
  formData.append("use_nvenc", el.useNvenc.checked ? "true" : "false");

  el.submitBtn.disabled = true;
  state.hideStylesPreview = false;
  el.geminiPanel.hidden = true;
  el.resultsSection.hidden = true;
  if (el.baseFooterActions) el.baseFooterActions.hidden = true;
  el.derivativesPanel.hidden = true;
  updateStylesPreviewVisibility();
  el.derivedGalleryWrap.hidden = true;
  el.derivedProgress.hidden = true;
  el.clipsGrid.innerHTML = "";
  el.derivedGrid.innerHTML = "";
  el.progressPanel.hidden = false;
  el.progressPct.textContent = "0%";
  el.progressFill.style.width = "0%";
  el.progressMsg.textContent = state.activeTab === "upload" ? "Subiendo archivo al servidor local..." : "Enviando trabajo...";

  try {
    const res = await fetch("/api/jobs", { method: "POST", body: formData });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.detail || "No se pudo iniciar el trabajo.");
    }
    state.currentJobId = data.job_id;
    saveUiPrefs(true);
    pollJob(data.job_id);
  } catch (err) {
    showError(err.message);
    el.submitBtn.disabled = false;
  }
});

// --- MI PANEL: PLANIFICADOR DE CREACIÓN DE CONTENIDO ---
const STUDIO_STORAGE_KEY = "clipeadora_studio_planner_v1";

let studioAnimateTransition = false;

function buildDefaultStudioPieces() {
  return [
    { id: "p_reel_10", title: "NEWS998", kind: "Reel", icon: "🎞️", notes: "" },
    { id: "p_post_12", title: "POST7", kind: "Post", icon: "🖼️", notes: "" },
    { id: "p_post_18", title: "POST8", kind: "Post", icon: "🖼️", notes: "" },
    { id: "p_reel_18", title: "NEWS999", kind: "Reel", icon: "🎞️", notes: "" },
    { id: "p_nickjack", title: "Nick/Jack", kind: "Clip", icon: "🎬", notes: "" },
  ];
}

function getTodayLocalIso() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

const _STUDIO_EXTRA_BLOCKS_V9 = [
  {
    id: "m0_tt_unkedition_warm_1",
    date: "2026-12-11",
    time: "",
    title: "(1/2)",
    subtitle: "Móvil 0 · Calentamiento día 1/2",
    status: "pending",
    type: "Calentar",
    pieceId: "",
    accounts: ["tiktok_m0_5"],
  },
  {
    id: "m0_tt_unkedition_warm_2",
    date: "2026-12-12",
    time: "",
    title: "(2/2)",
    subtitle: "Móvil 0 · Calentamiento día 2/2",
    status: "pending",
    type: "Calentar",
    pieceId: "",
    accounts: ["tiktok_m0_5"],
  },
  {
    id: "task_rename_tt_furbolistico_1217",
    date: "2026-12-17",
    time: "",
    title: "Cambiar nombre",
    subtitle: "",
    status: "pending",
    type: "Otro",
    pieceId: "",
    accounts: ["tiktok_m1_2"],
  },
];

function stripRedundantTaskPrefix(title) {
  let s = String(title || "").trim();
  const warmMatch = /^Calentar\s*\(([^)]+)\)\s*[·:\-]?\s*(.+)$/i.exec(s);
  if (warmMatch) return `${warmMatch[2].trim()} (${warmMatch[1].trim()})`;
  const editQuotedMatch = /^Editar\s+['"“](.+?)['"”]$/i.exec(s);
  if (editQuotedMatch) return editQuotedMatch[1].trim();
  s = s.replace(/^(Subir|Calentar|Crear|Editar)\s*[·:\-]\s*/i, "");
  s = s.replace(/^(Subir|Crear|Editar)\s+/i, "");
  return s.trim();
}

function buildDefaultStudioState() {
  const now = new Date();
  const todayIso = getTodayLocalIso();
  return {
    schemaVersion: 12,
    activeNav: "panel",
    accountFilter: "all",
    calYear: now.getFullYear(),
    calMonth: now.getMonth(),
    selectedDate: todayIso,
    selectedBlockId: null,
    expandedTaskId: null,
    editingPieceId: null,
    addingBlock: false,
    addingPiece: false,
    accountTracking: {},
    pubAccountTicks: {},
    farmTaskOverrides: {},
    recurringOccurrences: {},
    pieces: buildDefaultStudioPieces(),
    recurringTemplates: [
      {
        id: "rec_muse_08",
        time: "08:00",
        title: "Consultar Muse",
        subtitle: "Revisión diaria de Muse en @unkedition y @furbolistico",
        type: "Otro",
        accounts: ["youtube_m0_1", "instagram_m0_1", "instagram_m0_2"],
        pieceId: "",
        startDate: "2026-12-10",
      },
      {
        id: "rec_reel_12",
        time: "10:00",
        title: "Reel",
        subtitle: "Publicación diaria compartida en @furbolistico y @unkedition",
        type: "Subir",
        accounts: ["instagram_m0_2", "youtube_m0_1"],
        pieceId: "p_reel_10",
        startDate: "2026-12-10",
      },
      {
        id: "rec_muse_15",
        time: "15:00",
        title: "Consultar Muse",
        subtitle: "Revisión de tarde de Muse en @unkedition y @furbolistico",
        type: "Otro",
        accounts: ["youtube_m0_1", "instagram_m0_1", "instagram_m0_2"],
        pieceId: "",
        startDate: "2026-12-10",
      },
      {
        id: "rec_reel_18",
        time: "18:00",
        title: "Reel",
        subtitle: "Publicación de tarde compartida en @furbolistico y @unkedition",
        type: "Subir",
        accounts: ["instagram_m0_2", "youtube_m0_1"],
        pieceId: "p_reel_18",
        startDate: "2026-12-10",
      },
    ],
    blocks: [
      {
        id: "real_thu_post_12",
        date: "2026-12-10",
        time: "12:00",
        title: "Post",
        subtitle: "Publicación a las 12:00 en @unkedition (YT e IG)",
        status: "pending",
        type: "Subir",
        pieceId: "p_post_12",
        accounts: ["youtube_m0_1", "instagram_m0_1"],
      },
      {
        id: "real_thu_post_18",
        date: "2026-12-10",
        time: "18:00",
        title: "Post",
        subtitle: "Otro Post a las 18:00 en @unkedition (YT e IG)",
        status: "pending",
        type: "Subir",
        pieceId: "p_post_18",
        accounts: ["youtube_m0_1", "instagram_m0_1"],
      },
      {
        id: "real_thu_edit_drags",
        date: "2026-12-10",
        time: "",
        title: "Entrevista a los drags",
        subtitle: "Sin hora fija",
        status: "pending",
        type: "Editar",
        pieceId: "",
        accounts: [],
      },
      {
        id: "real_fri_edit_tgsn",
        date: "2026-12-11",
        time: "",
        title: "Entrevista a TGSN Music",
        subtitle: "Sin hora fija",
        status: "pending",
        type: "Editar",
        pieceId: "",
        accounts: [],
      },
      {
        id: "real_sat_nickjack_12",
        date: "2026-12-12",
        time: "12:00",
        title: "Nick/Jack",
        subtitle: "Publicación multiplataforma en @unkedition (YT/IG) y @tresilllo",
        status: "pending",
        type: "Subir",
        pieceId: "p_nickjack",
        accounts: ["youtube_m0_1", "instagram_m0_1", "tiktok_m0_1"],
      },
      {
        id: "real_sat_post_18",
        date: "2026-12-12",
        time: "18:00",
        title: "Post",
        subtitle: "Otro Post a las 18:00 en @unkedition (YT e IG)",
        status: "pending",
        type: "Subir",
        pieceId: "",
        accounts: ["youtube_m0_1", "instagram_m0_1"],
      },
      ..._STUDIO_EXTRA_BLOCKS_V9.map((b) => ({ ...b, accounts: [...b.accounts] })),
    ],
  };
}

function loadStudioState() {
  const def = buildDefaultStudioState();
  try {
    const raw = localStorage.getItem(STUDIO_STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && Array.isArray(p.blocks)) {
        if ((p.schemaVersion || 1) < 4) {
          return def;
        }
        let nextTpls = Array.isArray(p.recurringTemplates) ? p.recurringTemplates : def.recurringTemplates;
        let nextBlocks = p.blocks;
        let nextPieces = Array.isArray(p.pieces) && p.pieces.length > 0 ? p.pieces : buildDefaultStudioPieces();
        let nextOccs = p.recurringOccurrences && typeof p.recurringOccurrences === "object" ? p.recurringOccurrences : {};
        if ((p.schemaVersion || 1) < 5) {
          nextTpls = nextTpls.map((tpl) =>
            tpl.id === "rec_reel_12" && tpl.time === "12:00" ? { ...tpl, time: "10:00" } : tpl
          );
        }
        const defPieceByTpl = { rec_reel_12: "p_reel_10", rec_reel_18: "p_reel_18" };
        const defPieceByBlk = {
          real_thu_post_12: "p_post_12",
          real_thu_post_18: "p_post_18",
          real_sat_nickjack_12: "p_nickjack",
        };
        if ((p.schemaVersion || 1) < 6) {
          nextTpls = nextTpls.map((tpl) => ({
            ...tpl,
            pieceId: tpl.pieceId !== undefined ? tpl.pieceId : (defPieceByTpl[tpl.id] || ""),
          }));
          nextBlocks = nextBlocks.map((b) => ({
            ...b,
            pieceId: b.pieceId !== undefined ? b.pieceId : (defPieceByBlk[b.id] || ""),
          }));
        }
        if ((p.schemaVersion || 1) < 7) {
          const renameMap = {
            p_reel_10: ["Reel 10:00", "NEWS998"],
            p_post_12: ["Post 12:00", "POST7"],
            p_post_18: ["Post 18:00", "POST8"],
            p_reel_18: ["Reel 18:00", "NEWS999"],
          };
          nextPieces = nextPieces
            .filter((pc) => pc.id !== "p_entrevista_drags" && pc.id !== "p_entrevista_tgsn")
            .map((pc) => {
              const pair = renameMap[pc.id];
              if (pair && pc.title === pair[0]) return { ...pc, title: pair[1] };
              return pc;
            });
          nextBlocks = nextBlocks.map((b) =>
            b.pieceId === "p_entrevista_drags" || b.pieceId === "p_entrevista_tgsn"
              ? { ...b, pieceId: "" }
              : b
          );
        }
        if ((p.schemaVersion || 1) < 8) {
          const stripSubir = (s) => String(s || "").replace(/^Subir\s+(Post|Reel|Nick\/Jack)$/i, "$1");
          nextTpls = nextTpls.map((tpl) => ({ ...tpl, title: stripSubir(tpl.title) }));
          nextBlocks = nextBlocks.map((b) => ({
            ...b,
            title: stripSubir(b.title),
            pieceId: b.id === "real_sat_post_18" && b.pieceId === "p_post_18" ? "" : (b.pieceId || ""),
          }));
          nextPieces = nextPieces.map((pc) => {
            if (pc.notes) return pc;
            const blkWithNotes = nextBlocks.find((b) => b.pieceId === pc.id && b.notes);
            if (blkWithNotes) return { ...pc, notes: blkWithNotes.notes };
            const tplIds = nextTpls.filter((t) => t.pieceId === pc.id).map((t) => t.id);
            const occEntry = Object.entries(nextOccs).find(([k, v]) => tplIds.some((tid) => k.startsWith(`${tid}__`)) && v?.notes);
            return { ...pc, notes: occEntry ? occEntry[1].notes : "" };
          });
        }
        if ((p.schemaVersion || 1) < 9) {
          const existingIds = new Set((nextBlocks || []).map((b) => b.id));
          _STUDIO_EXTRA_BLOCKS_V9.forEach((b) => {
            if (!existingIds.has(b.id)) {
              nextBlocks.push({ ...b, accounts: [...b.accounts] });
            }
          });
        }
        let nextOverrides = p.farmTaskOverrides && typeof p.farmTaskOverrides === "object" ? { ...p.farmTaskOverrides } : {};
        if ((p.schemaVersion || 1) < 10) {
          nextBlocks = nextBlocks.map((b) => ({
            ...b,
            title: stripRedundantTaskPrefix(b.title),
          }));
          Object.keys(nextOverrides).forEach((k) => {
            if (nextOverrides[k] && typeof nextOverrides[k].title === "string") {
              nextOverrides[k] = {
                ...nextOverrides[k],
                title: stripRedundantTaskPrefix(nextOverrides[k].title),
              };
            }
          });
        }
        if ((p.schemaVersion || 1) < 11) {
          nextBlocks = nextBlocks.map((b) => {
            if (b.id === "m0_tt_unkedition_warm_1") return { ...b, title: "(1/2)" };
            if (b.id === "m0_tt_unkedition_warm_2") return { ...b, title: "(2/2)" };
            if (b.id === "task_rename_tt_furbolistico_1217") return { ...b, title: "Cambiar nombre" };
            return b;
          });
          if (nextOverrides.m2_d3_c_yt2 && nextOverrides.m2_d3_c_yt2.title === "YouTube 1") {
            nextOverrides.m2_d3_c_yt2 = { ...nextOverrides.m2_d3_c_yt2, title: "" };
          }
        }
        nextPieces = (nextPieces || []).map((pc) => ({
          ...pc,
          icon: repairMojibakeStr(pc.icon || "🎬") || "🎬",
          title: repairMojibakeStr(pc.title || ""),
          kind: repairMojibakeStr(pc.kind || "Pieza"),
          notes: repairMojibakeStr(pc.notes || ""),
        }));
        nextBlocks = (nextBlocks || []).map((b) => ({
          ...b,
          title: repairMojibakeStr(b.title || ""),
          subtitle: repairMojibakeStr(b.subtitle || ""),
          notes: repairMojibakeStr(b.notes || ""),
          type: repairMojibakeStr(b.type || ""),
        }));
        nextTpls = (nextTpls || []).map((tpl) => ({
          ...tpl,
          title: repairMojibakeStr(tpl.title || ""),
          subtitle: repairMojibakeStr(tpl.subtitle || ""),
          notes: repairMojibakeStr(tpl.notes || ""),
          type: repairMojibakeStr(tpl.type || ""),
        }));
        const now = new Date();
        const todayIso = getTodayLocalIso();
        return {
          ...def,
          ...p,
          schemaVersion: 12,
          calYear: now.getFullYear(),
          calMonth: now.getMonth(),
          selectedDate: todayIso,
          expandedTaskId: null,
          addingBlock: false,
          addingPiece: false,
          pieces: nextPieces,
          recurringTemplates: nextTpls,
          blocks: nextBlocks,
          recurringOccurrences: nextOccs,
          farmTaskOverrides: nextOverrides,
          accountTracking: p.accountTracking && typeof p.accountTracking === "object" ? p.accountTracking : {},
          pubAccountTicks: p.pubAccountTicks && typeof p.pubAccountTicks === "object" ? p.pubAccountTicks : {},
        };
      }
    }
  } catch {}
  return def;
}

function getFarmStudioBlocksForDate(iso) {
  const out = [];
  const platLabels = { gmail: "Gmail", youtube: "YouTube", tiktok: "TikTok", instagram: "Instagram", facebook: "Facebook" };
  const overrides = studioState?.farmTaskOverrides || {};
  (farmState?.phones || []).forEach((phone) => {
    if (phone.id === "pc" || phone.id === "m0") return;
    const schedule = getFarmScheduleForPhone(phone.id);
    const daySpec = schedule.find((ds) => farmDayIsoDate(ds.day, phone.id) === iso);
    if (!daySpec) return;
    const checkedMap = phone.checked || {};
    const phoneNum = Number(String(phone.id).replace("m", ""));

    daySpec.tasks.forEach((t) => {
      const keys = farmTaskCheckKeys(t);
      const handle = getFarmAccountHandle(phone.id, t.platform, t.num);
      const platLabel = platLabels[t.platform] || t.platform;
      const pLabel = `${platLabel} ${t.num}${handle ? ` ${handle}` : ""}`;
      const acctId = t.platform === "gmail" ? null : `${t.platform}_m${phoneNum}_${t.num}`;

      if (t.action === "upload") {
        keys.forEach((key, pieceIdx) => {
          const ovKey = `${phone.id}_${key}`;
          const ov = overrides[ovKey] || {};
          if (ov.deleted) return;
          const isDone = Boolean(checkedMap[key]);
          const pieceTag = keys.length > 1 ? `#${pieceIdx + 1} ` : "";
          const defaultTitle = `${pieceTag}(${t.uploadDay}/7)`;
          out.push({
            id: ovKey,
            source: "farm",
            date: iso,
            time: ov.time !== undefined ? ov.time : "",
            title: ov.title ?? defaultTitle,
            subtitle: ov.subtitle ?? `${phone.name} · Día ${daySpec.day}`,
            notes: ov.notes || "",
            pieceId: ov.pieceId || "",
            status: isDone ? "done" : "pending",
            type: "Publicación",
            priority: "Alta",
            isFarm: true,
            phoneId: phone.id,
            phoneName: phone.name,
            dayNum: daySpec.day,
            farmAction: t.action,
            platform: t.platform,
            num: t.num,
            accounts: Array.isArray(ov.accounts) ? ov.accounts : (acctId ? [acctId] : []),
            keys: [key],
            checkedMap,
          });
        });
        return;
      }

      const doneCount = keys.filter((k) => Boolean(checkedMap[k])).length;
      const allDone = keys.length > 0 && doneCount === keys.length;
      const defaultTitle =
        t.action === "warm"
          ? `(${t.fin ? "2/2" : "1/2"})`
          : t.platform === "gmail"
            ? `${platLabel} ${t.num}`
            : "";
      const ovKey = `${phone.id}_${t.id}`;
      const ov = overrides[ovKey] || {};
      if (ov.deleted) return;
      out.push({
        id: ovKey,
        source: "farm",
        date: iso,
        time: ov.time !== undefined ? ov.time : "",
        title: ov.title ?? defaultTitle,
        subtitle: ov.subtitle ?? `${phone.name} · Día ${daySpec.day}`,
        notes: ov.notes || "",
        pieceId: ov.pieceId || "",
        status: allDone ? "done" : doneCount > 0 ? "in_progress" : "pending",
        type: "Farm",
        priority: "Alta",
        isFarm: true,
        phoneId: phone.id,
        phoneName: phone.name,
        dayNum: daySpec.day,
        farmAction: t.action,
        platform: t.platform,
        num: t.num,
        accounts: Array.isArray(ov.accounts) ? ov.accounts : (acctId ? [acctId] : []),
        keys,
        checkedMap,
      });
    });
  });
  return out;
}

function getStudioBlocksForDate(iso, { includeFarm = true } = {}) {
  const manual = (studioState.blocks || [])
    .filter((b) => b.date === iso)
    .map((b) => ({
      ...b,
      notes: b.notes || "",
      pieceId: b.pieceId || "",
      source: "block",
      accounts: Array.isArray(b.accounts) ? b.accounts : [],
    }));

  const recurring = (studioState.recurringTemplates || [])
    .filter((tpl) => !tpl.startDate || iso >= tpl.startDate)
    .map((tpl) => {
      const occKey = `${tpl.id}__${iso}`;
      const occ = studioState.recurringOccurrences?.[occKey] || {};
      if (occ.deleted) return null;
      return {
        id: occKey,
        recId: tpl.id,
        source: "recurring",
        date: iso,
        time: occ.time !== undefined ? occ.time : (tpl.time || ""),
        title: occ.title !== undefined ? occ.title : tpl.title,
        subtitle: occ.subtitle !== undefined ? occ.subtitle : (tpl.subtitle || ""),
        notes: occ.notes !== undefined ? occ.notes : (tpl.notes || ""),
        pieceId: occ.pieceId !== undefined ? occ.pieceId : (tpl.pieceId || ""),
        status: occ.status || "pending",
        type: occ.type || tpl.type || "Tarea",
        priority: occ.priority || tpl.priority || "Media",
        accounts: Array.isArray(occ.accounts) ? occ.accounts : (tpl.accounts || []),
      };
    })
    .filter(Boolean);

  const farm = includeFarm ? getFarmStudioBlocksForDate(iso) : [];

  return [...manual, ...recurring, ...farm].sort((a, b) => {
    const ta = a.time || (a.isFarm ? "99:99" : "50:00");
    const tb = b.time || (b.isFarm ? "99:99" : "50:00");
    if (ta !== tb) return ta.localeCompare(tb);
    return Number(Boolean(a.isFarm)) - Number(Boolean(b.isFarm));
  });
}

function toggleStudioTaskDone(ref, checked) {
  if (!ref) return;
  if (ref.source === "block") {
    const blk = (studioState.blocks || []).find((x) => x.id === ref.id);
    if (!blk) return;
    blk.status = checked ? "done" : "pending";
    saveStudioState();
    renderFarmWorkspace();
    renderStudioDashboard();
  } else if (ref.source === "recurring") {
    const occKey = ref.id || `${ref.recId}__${ref.date}`;
    if (!studioState.recurringOccurrences || typeof studioState.recurringOccurrences !== "object") {
      studioState.recurringOccurrences = {};
    }
    const prev = studioState.recurringOccurrences[occKey] || {};
    studioState.recurringOccurrences[occKey] = {
      ...prev,
      status: checked ? "done" : "pending",
    };
    saveStudioState();
    renderFarmWorkspace();
    renderStudioDashboard();
  } else if (ref.source === "farm") {
    const phone = (farmState.phones || []).find((p) => p.id === ref.phoneId);
    if (!phone) return;
    if (!phone.checked || typeof phone.checked !== "object") phone.checked = {};
    (ref.keys || []).forEach((k) => {
      phone.checked[k] = Boolean(checked);
    });
    renderFarmWorkspace();
    renderStudioDashboard();
    saveFarmState();
  }
}

function getAllFarmActiveDatesSet() {
  const set = new Set();
  (farmState?.phones || []).forEach((phone) => {
    if (phone.id === "pc" || phone.id === "m0") return;
    getFarmScheduleForPhone(phone.id).forEach((ds) => {
      set.add(farmDayIsoDate(ds.day, phone.id));
    });
  });
  return set;
}

function getStudioAccountsTrackingList() {
  const rows = farmAccountsState?.rows || [];
  const selectedIso = studioState.selectedDate || getTodayLocalIso();
  const todayAllTasks = getStudioBlocksForDate(selectedIso);
  const todayUploads = todayAllTasks.filter((t) => isStudioUploadTask(t));

  return rows.map((r) => {
    const devKey = r.phone === "pc" ? "pc" : r.phone === "m0" ? "m0" : `m${r.phone}`;
    const devLabel = r.phone === "pc" ? "💻 PC" : r.phone === "m0" ? "📞 M0" : `📞 M${r.phone}`;
    const todayPosts = todayUploads.filter((t) => (t.accounts || []).includes(r.id));
    const pendingToday = todayPosts.filter((t) => t.status !== "done");
    const isAllDone = pendingToday.length === 0;
    const statusLabel = isAllDone ? "All done" : `${pendingToday.length} pend.`;

    return {
      ...r,
      devKey,
      devLabel,
      todayPosts,
      pendingToday,
      isAllDone,
      statusLabel,
    };
  });
}

let lastIgnitedGalaxyKey = "";

function getDbUploadedCountForAccount(platform, handle, selectedIso) {
  const items = window.piezasDbState?.items || [];
  if (!items.length || !handle) return 0;
  const targetHandle = String(handle).trim().toLowerCase();
  const targetPlat = String(platform || "").trim().toLowerCase();
  let count = 0;
  for (const it of items) {
    if (String(it.id || "").slice(0, 10) !== selectedIso) continue;
    const pubs = it.publicaciones || [];
    const matched = pubs.some(
      (p) =>
        p.estado === "subido" &&
        String(p.cuenta || "").trim().toLowerCase() === targetHandle &&
        (!p.plataforma || String(p.plataforma).trim().toLowerCase() === targetPlat)
    );
    if (matched) count += 1;
  }
  return count;
}

function getActivePublicationAccounts(selectedIso = studioState?.selectedDate || getTodayLocalIso()) {
  if (!window.piezasDbState) {
    let cachedItems = [];
    try {
      const raw = localStorage.getItem("clipeadora_piezas_db_cache_v1");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) cachedItems = parsed;
      }
    } catch {}
    window.piezasDbState = { open: false, loading: false, items: cachedItems, filters: { cuenta: "", plataforma: "", formato: "", estado: "", q: "" }, creating: false, addingPubForId: null, editingId: null, carouselIdx: {} };
  }
  if (!window.piezasDbState.items.length && !window.piezasDbState.loading && !window.piezasDbState._pubFetchedOnce) {
    window.piezasDbState._pubFetchedOnce = true;
    window.piezasDbState.loading = true;
    fetch("/api/piezas-db")
      .then((r) => r.json())
      .then((d) => {
        window.piezasDbState.items = Array.isArray(d.items) ? d.items : [];
        try {
          localStorage.setItem("clipeadora_piezas_db_cache_v1", JSON.stringify(window.piezasDbState.items));
        } catch {}
      })
      .catch(() => {})
      .finally(() => {
        window.piezasDbState.loading = false;
        if (typeof renderStudioDashboard === "function") renderStudioDashboard();
        if (typeof renderPiecesVault === "function") renderPiecesVault();
      });
  }
  const rows = farmAccountsState?.rows || [];
  const phonesList = farmState?.phones || [];
  const phonesByNum = new Map();
  phonesList.forEach((p) => {
    const m = /^m(\d+)$/i.exec(String(p.id || ""));
    if (m) phonesByNum.set(Number(m[1]), p);
  });
  const shortCodes = { gmail: "gm", youtube: "yt", tiktok: "tt", instagram: "ig", facebook: "fb" };
  const active = [];

  rows.forEach((r) => {
    const devKey = r.phone === "pc" ? "pc" : r.phone === "m0" ? "m0" : `m${r.phone}`;
    const devLabel = r.phone === "pc" ? "💻 PC" : r.phone === "m0" ? "📞 0" : `📞 ${r.phone}`;
    const dbCount = getDbUploadedCountForAccount(r.platform, r.handle, selectedIso);

    if (r.phone === "pc" || r.phone === "m0") {
      const dailyCap = 4;
      const savedArr = studioState?.pubAccountTicks?.[selectedIso]?.[r.id];
      const checkedArr = [0, 1, 2, 3].map((i) => Boolean(Array.isArray(savedArr) ? savedArr[i] : false) || i < dbCount);
      const doneCount = checkedArr.filter(Boolean).length;
      active.push({
        ...r,
        devKey,
        devLabel,
        dailyCap,
        checkedArr,
        doneCount,
        isAllDone: doneCount >= dailyCap,
        isFarmAcct: false,
      });
      return;
    }

    const phoneNum = Number(r.phone);
    const phone = phonesByNum.get(phoneNum);
    if (!phone) return;
    const phoneId = phone.id;
    const schedule = getFarmScheduleForPhone(phoneId);
    const daySpec = schedule.find((ds) => farmDayIsoDate(ds.day, phoneId) === selectedIso);
    if (!daySpec) return;

    const uploadTask = (daySpec.tasks || []).find(
      (t) => t.action === "upload" && t.platform === r.platform && Number(t.num) === Number(r.slot)
    );
    if (!uploadTask) return;

    const sc = shortCodes[r.platform] || r.platform;
    const keyRe = new RegExp(`^d\\d+_[cwu]_${sc}${r.slot}(?:_\\d+)?$`);
    const checkedMap = phone.checked || {};
    const hasRealHandle = Boolean(r.handle && r.handle.trim() && r.handle.trim() !== "@cuenta");
    const hasAnyFarmCheck = Object.entries(checkedMap).some(([k, v]) => Boolean(v) && keyRe.test(k));
    if (!hasRealHandle && !hasAnyFarmCheck) return;

    const keys = farmTaskCheckKeys(uploadTask);
    const dailyCap = Math.max(1, Math.min(4, Number(uploadTask.count) || keys.length || 2));
    const checkedArr = [0, 1, 2, 3].map((i) => (i < dailyCap ? Boolean(checkedMap[keys[i]]) || i < dbCount : false));
    const doneCount = checkedArr.slice(0, dailyCap).filter(Boolean).length;

    active.push({
      ...r,
      devKey,
      devLabel,
      dailyCap,
      checkedArr,
      doneCount,
      isAllDone: doneCount >= dailyCap,
      isFarmAcct: true,
      farmPhoneId: phoneId,
      farmKeys: keys,
      roundLabel: dailyCap >= 4 ? "R2" : "R1",
    });
  });

  return active;
}

function togglePublicationAccountBox(acctId, boxIdx, selectedIso = studioState?.selectedDate || getTodayLocalIso()) {
  const idx = Number(boxIdx);
  if (!Number.isInteger(idx) || idx < 0 || idx > 3) return false;
  const active = getActivePublicationAccounts(selectedIso);
  const acct = active.find((a) => a.id === acctId);
  if (!acct || idx >= acct.dailyCap) return false;

  const nextVal = !acct.checkedArr[idx];
  lastIgnitedGalaxyKey = nextVal ? `${acctId}:${idx}` : "";

  if (acct.isFarmAcct && acct.farmPhoneId && acct.farmKeys?.[idx]) {
    const phone = (farmState?.phones || []).find((p) => p.id === acct.farmPhoneId);
    if (!phone) return false;
    if (!phone.checked || typeof phone.checked !== "object") phone.checked = {};
    phone.checked[acct.farmKeys[idx]] = nextVal;
    renderFarmWorkspace();
    saveFarmState();
    return true;
  }

  if (!studioState.pubAccountTicks || typeof studioState.pubAccountTicks !== "object") {
    studioState.pubAccountTicks = {};
  }
  if (!studioState.pubAccountTicks[selectedIso] || typeof studioState.pubAccountTicks[selectedIso] !== "object") {
    studioState.pubAccountTicks[selectedIso] = {};
  }
  const prev = Array.isArray(studioState.pubAccountTicks[selectedIso][acctId])
    ? [...studioState.pubAccountTicks[selectedIso][acctId]]
    : [false, false, false, false];
  while (prev.length < 4) prev.push(false);
  prev[idx] = nextVal;
  studioState.pubAccountTicks[selectedIso][acctId] = prev.slice(0, 4);
  saveStudioState();
  renderStudioDashboard();
  return true;
}

let studioState = loadStudioState();

function saveStudioState() {
  try {
    localStorage.setItem(STUDIO_STORAGE_KEY, JSON.stringify(studioState));
  } catch {}
  pushServerState("studio", studioState);
  if (typeof renderPiecesVault === "function") renderPiecesVault();
}

let piezasFolderFiles = [];
let piezasEditingId = null;

async function refreshPiezasFiles() {
  try {
    const res = await fetch("/api/piezas/files");
    if (res.ok) {
      const data = await res.json();
      piezasFolderFiles = Array.isArray(data?.files) ? data.files : [];
    }
  } catch {}
  if (typeof renderPiecesVault === "function") renderPiecesVault();
  if (typeof renderStudioDashboard === "function") renderStudioDashboard();
}

const piecesWallState = {
  open: false,
  loading: false,
  items: [],
  cols: 12,
  wheelMode: "zoom",
  range: "total",
  maxMode: false,
  playAll: false,
  error: "",
  _keyHandler: null,
  _dragCleanup: null,
  _playObserver: null,
  _slideTimer: null,
};

function _normWallMatchKey(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/\.[a-z0-9]{2,4}$/i, "")
    .replace(/[\s_#-]+/g, "")
    .trim();
}

function buildWallItemAccountsLookup() {
  const acctById = new Map((farmAccountsState?.rows || []).map((r) => [r.id, r]));
  const mapByKey = new Map();
  const addAccounts = (key, acctIds) => {
    if (!key || !Array.isArray(acctIds) || !acctIds.length) return;
    if (!mapByKey.has(key)) mapByKey.set(key, new Set());
    const set = mapByKey.get(key);
    acctIds.forEach((id) => {
      if (acctById.has(id)) set.add(id);
    });
  };

  const piecesById = new Map((studioState?.pieces || []).map((p) => [p.id, p]));
  (studioState?.pieces || []).forEach((pc) => {
    const pieceTasks = (studioState?.blocks || []).filter((b) => b.pieceId === pc.id);
    const ids = pieceTasks.flatMap((b) => b.accounts || []);
    if (pc.fileName) addAccounts(`file:${pc.fileName.toLowerCase()}`, ids);
    const normTitle = _normWallMatchKey(pc.title);
    if (normTitle) addAccounts(`title:${normTitle}`, ids);
  });

  (studioState?.blocks || []).forEach((b) => {
    if (!b.accounts?.length) return;
    const pc = b.pieceId ? piecesById.get(b.pieceId) : null;
    if (pc?.fileName) addAccounts(`file:${pc.fileName.toLowerCase()}`, b.accounts);
    [b.title, pc?.title].forEach((t) => {
      const k = _normWallMatchKey(t);
      if (k) addAccounts(`title:${k}`, b.accounts);
    });
  });

  const occs = studioState?.recurringOccurrences || {};
  (studioState?.recurringTemplates || []).forEach((tpl) => {
    const tplAccts = tpl.accounts || [];
    const pc = tpl.pieceId ? piecesById.get(tpl.pieceId) : null;
    [tpl.title, pc?.title].forEach((t) => {
      const k = _normWallMatchKey(t);
      if (k) addAccounts(`title:${k}`, tplAccts);
    });
    if (pc?.fileName) addAccounts(`file:${pc.fileName.toLowerCase()}`, tplAccts);
    Object.values(occs).forEach((occ) => {
      if (occ?.status === "done" && Array.isArray(occ.accounts)) {
        const k = _normWallMatchKey(occ.title || tpl.title);
        if (k) addAccounts(`title:${k}`, occ.accounts);
      }
    });
  });

  return { acctById, mapByKey };
}

function getAccountsForWallItem(item, lookup) {
  const { acctById, mapByKey } = lookup;
  const ids = new Set();
  const candidates = [`file:${String(item.filename || "").toLowerCase()}`];
  const stem = _normWallMatchKey(item.title || item.filename);
  if (stem) candidates.push(`title:${stem}`);
  if (item.folder) {
    const fn = _normWallMatchKey(item.folder);
    candidates.push(`title:${fn}`, `title:news${fn}`);
  }
  candidates.forEach((k) => {
    const set = mapByKey.get(k);
    if (set) set.forEach((id) => ids.add(id));
  });
  return Array.from(ids).map((id) => acctById.get(id)).filter(Boolean);
}

function formatPiezaFecha(id) {
  const s = String(id || "").trim();
  const m = /^(\d{4}-\d{2}-\d{2})(?:-\d+)?(?:\s+(\d{2})(\d{2}))?(?:\s+\d{1,2})?$/.exec(s);
  if (!m) return s.replace(/-\d+$/, "");
  return m[2] && m[3] ? `${m[1]} ${m[2]}:${m[3]}` : m[1];
}

function formatViewsShort(n) {
  const num = Number(n) || 0;
  if (num <= 0) return "";
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return String(num);
}

function getWallVisibleItems() {
  const range = piecesWallState.range || "total";
  const all = piecesWallState.items || [];
  let filtered = all;
  if (range !== "total") {
    const now = new Date();
    const toIso = (d) => {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${y}-${m}-${day}`;
    };
    const todayIso = toIso(now);
    if (range === "today") {
      filtered = all.filter((it) => (it.folder || "").slice(0, 10) === todayIso);
    } else {
      const days = range === "7d" ? 6 : 27;
      const minDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - days);
      const minIso = toIso(minDate);
      filtered = all.filter((it) => {
        const d = (it.folder || "").slice(0, 10);
        return d >= minIso && d <= todayIso;
      });
    }
  }
  if (!piecesWallState.maxMode) return filtered;
  const expanded = [];
  filtered.forEach((it) => {
    const accts = (it.publicaciones || []).filter((p) => p.cuenta);
    if (accts.length) {
      accts.forEach((p) => {
        expanded.push({ ...it, publicaciones: [p] });
      });
    } else {
      expanded.push(it);
    }
  });
  return expanded;
}

function applyWallGridVars(overlay) {
  const ov = overlay || document.getElementById("piecesWallOverlay");
  if (!ov) return;
  const grid = ov.querySelector("#piecesWallGrid");
  const colsLbl = ov.querySelector("#piecesWallColsLabel");
  const cols = Math.max(3, Math.min(36, Math.round(piecesWallState.cols || 12)));
  piecesWallState.cols = cols;
  const gap = cols >= 22 ? 2 : cols >= 14 ? 3 : 4;
  if (grid) {
    grid.style.setProperty("--wall-cols", String(cols));
    grid.style.setProperty("--wall-gap", `${gap}px`);
  }
  if (colsLbl) {
    colsLbl.textContent = `${getWallVisibleItems().length} posts`;
  }
}

function closePiecesWall() {
  piecesWallState.open = false;
  const ov = document.getElementById("piecesWallOverlay");
  if (ov) {
    ov.querySelectorAll("video").forEach((v) => {
      try {
        v.pause();
        v.removeAttribute("src");
        v.load();
      } catch {}
    });
    ov.remove();
  }
  if (piecesWallState._keyHandler) {
    window.removeEventListener("keydown", piecesWallState._keyHandler);
    piecesWallState._keyHandler = null;
  }
  if (piecesWallState._dragCleanup) {
    piecesWallState._dragCleanup();
    piecesWallState._dragCleanup = null;
  }
  if (piecesWallState._playObserver) {
    piecesWallState._playObserver.disconnect();
    piecesWallState._playObserver = null;
  }
  if (piecesWallState._slideTimer) {
    clearInterval(piecesWallState._slideTimer);
    piecesWallState._slideTimer = null;
  }
}

function renderPiecesWallOverlay() {
  let ov = document.getElementById("piecesWallOverlay");
  if (!ov) {
    ov = document.createElement("div");
    ov.id = "piecesWallOverlay";
    ov.className = "pieces-wall-overlay";
    document.body.appendChild(ov);
  }

  const visibleItems = getWallVisibleItems();
  const total = visibleItems.length;
  const range = piecesWallState.range || "total";
  const wheelBtnLabel = piecesWallState.wheelMode === "zoom" ? "Rueda: Zoom" : "Rueda: Scroll";

  let bodyHtml = "";
  if (piecesWallState.loading) {
    bodyHtml = `<div class="pieces-wall-status">Cargando piezas de la BBDD…</div>`;
  } else if (piecesWallState.error) {
    bodyHtml = `<div class="pieces-wall-status">Error cargando piezas: ${escapeHtml(piecesWallState.error)}</div>`;
  } else if (!total) {
    bodyHtml = `<div class="pieces-wall-status">No hay piezas en este rango de fechas.</div>`;
  } else {
    const platOrderWall = { instagram: 0, tiktok: 1, youtube: 2 };
    const acctMapWall = new Map((farmAccountsState?.rows || []).map((a) => [`${a.platform}:${a.handle.toLowerCase()}`, a]));
    const gap = piecesWallState.cols >= 22 ? 2 : piecesWallState.cols >= 14 ? 3 : 4;
    const tilesHtml = visibleItems
      .map((item, idx) => {
        const pubs = (item.publicaciones || []).filter((p) => p.cuenta);
        const sortedPubs = [...pubs].sort((a, b) => {
          const pa = platOrderWall[(a.plataforma || "").toLowerCase()] ?? 9;
          const pb = platOrderWall[(b.plataforma || "").toLowerCase()] ?? 9;
          if (pa !== pb) return pa - pb;
          return String(a.cuenta || "").localeCompare(String(b.cuenta || ""), "es", { sensitivity: "base" });
        });
        const badgesHtml = sortedPubs.length
          ? sortedPubs
              .map((p) => {
                const matchedAcc = acctMapWall.get(`${p.plataforma}:${String(p.cuenta).toLowerCase()}`);
                const pfpHtml = matchedAcc ? getAccountPfpHtml(matchedAcc) : `<span>${escapeHtml(p.cuenta)}</span>`;
                return `<span class="pieces-wall-acct-chip">${FARM_ICONS[p.plataforma] || ""}${pfpHtml}</span>`;
              })
              .join("")
          : "";
        const totalViews = (item.publicaciones || []).reduce((acc, p) => acc + (Number(p.views) || 0), 0);
        const viewsTxt = formatViewsShort(totalViews);
        const viewsBadgeHtml = viewsTxt ? `<div class="pieces-wall-views-badge">${viewsTxt}</div>` : "";
        const tag = item.title || item.folder || item.filename;
        const slidesAttr = item.slides?.length > 1 ? ` data-wall-slides="${escapeHtml(JSON.stringify(item.slides))}"` : "";
        return `
          <div class="pieces-wall-tile" data-wall-idx="${idx}" data-wall-video="${escapeHtml(item.videoUrl)}" data-wall-preview="${escapeHtml(item.previewUrl || item.videoUrl)}"${slidesAttr}>
            <img class="pieces-wall-thumb" src="${escapeHtml(item.thumbUrl)}" alt="${escapeHtml(tag)}" loading="lazy" decoding="async" />
            ${viewsBadgeHtml}
            <div class="pieces-wall-hover-acct">
              <div class="pieces-wall-hover-title">${escapeHtml(tag)}</div>
              <div class="pieces-wall-hover-badges">${badgesHtml}</div>
            </div>
          </div>
        `;
      })
      .join("");
    bodyHtml = `<div class="pieces-wall-grid" id="piecesWallGrid" style="--wall-cols:${piecesWallState.cols};--wall-gap:${gap}px">${tilesHtml}</div>`;
  }

  ov.innerHTML = `
    <div class="pieces-wall-hud">
      <span class="pieces-wall-hud-count" id="piecesWallColsLabel">${total} posts</span>
      <div class="pieces-wall-range-group">
        <button type="button" class="pieces-wall-range-btn ${range === "today" ? "active" : ""}" data-wall-range="today">Hoy</button>
        <button type="button" class="pieces-wall-range-btn ${range === "7d" ? "active" : ""}" data-wall-range="7d">Últimos 7 días</button>
        <button type="button" class="pieces-wall-range-btn ${range === "28d" ? "active" : ""}" data-wall-range="28d">Últimos 28 días</button>
        <button type="button" class="pieces-wall-range-btn ${range === "total" ? "active" : ""}" data-wall-range="total">Total</button>
      </div>
      <span class="pieces-wall-hud-sep"></span>
      <button type="button" class="pieces-wall-hud-btn" id="wallZoomInBtn" title="Acercar (+)">🔍+</button>
      <button type="button" class="pieces-wall-hud-btn" id="wallZoomOutBtn" title="Alejar (-)">🔍−</button>
      <button type="button" class="pieces-wall-hud-btn ${piecesWallState.maxMode ? "active" : ""}" id="wallMaxModeBtn" title="Mostrar un reel por cada cuenta subida">MAX</button>
      <button type="button" class="pieces-wall-hud-btn ${piecesWallState.playAll ? "active" : ""}" id="wallPlayAllBtn" title="Reproducir o pausar todos los vídeos visibles">${piecesWallState.playAll ? "⏸ Pausa" : "▶ Play"}</button>
      <button type="button" class="pieces-wall-hud-btn" id="wallWheelModeBtn" title="Cambiar función de la rueda (Shift+rueda siempre hace scroll)">${wheelBtnLabel}</button>
      <span class="pieces-wall-hud-sep"></span>
      <button type="button" class="pieces-wall-hud-btn pieces-wall-hud-close" id="wallCloseBtn" title="Cerrar (Esc)">✕ Cerrar</button>
    </div>
    <div class="pieces-wall-scroll" id="piecesWallScroll">${bodyHtml}</div>
  `;

  ov.querySelector("#wallCloseBtn")?.addEventListener("click", closePiecesWall);
  ov.querySelectorAll("[data-wall-range]").forEach((btn) => {
    btn.addEventListener("click", () => {
      piecesWallState.range = btn.dataset.wallRange || "total";
      renderPiecesWallOverlay();
    });
  });
  ov.querySelector("#wallZoomInBtn")?.addEventListener("click", () => {
    piecesWallState.cols = Math.max(3, piecesWallState.cols - (piecesWallState.cols > 14 ? 2 : 1));
    applyWallGridVars(ov);
  });
  ov.querySelector("#wallZoomOutBtn")?.addEventListener("click", () => {
    piecesWallState.cols = Math.min(36, piecesWallState.cols + (piecesWallState.cols >= 14 ? 2 : 1));
    applyWallGridVars(ov);
  });
  ov.querySelector("#wallMaxModeBtn")?.addEventListener("click", () => {
    piecesWallState.maxMode = !piecesWallState.maxMode;
    renderPiecesWallOverlay();
  });
  ov.querySelector("#wallPlayAllBtn")?.addEventListener("click", () => {
    piecesWallState.playAll = !piecesWallState.playAll;
    renderPiecesWallOverlay();
  });
  ov.querySelector("#wallWheelModeBtn")?.addEventListener("click", () => {
    piecesWallState.wheelMode = piecesWallState.wheelMode === "zoom" ? "scroll" : "zoom";
    const b = ov.querySelector("#wallWheelModeBtn");
    if (b) b.textContent = piecesWallState.wheelMode === "zoom" ? "Rueda: Zoom" : "Rueda: Scroll";
  });

  const scrollBox = ov.querySelector("#piecesWallScroll");
  const grid = ov.querySelector("#piecesWallGrid");
  let isWallDragging = false;

  scrollBox?.addEventListener(
    "wheel",
    (e) => {
      if (piecesWallState.wheelMode === "zoom" && !e.shiftKey) {
        e.preventDefault();
        const dir = e.deltaY > 0 ? 1 : -1;
        const step = piecesWallState.cols >= 18 ? 2 : 1;
        piecesWallState.cols = Math.max(3, Math.min(36, piecesWallState.cols + dir * step));
        applyWallGridVars(ov);
      }
    },
    { passive: false }
  );

  if (piecesWallState._dragCleanup) {
    piecesWallState._dragCleanup();
    piecesWallState._dragCleanup = null;
  }
  if (scrollBox) {
    let startY = 0;
    let startTop = 0;
    scrollBox.addEventListener("mousedown", (e) => {
      if (e.button !== 0 || e.target.closest(".pieces-wall-hud")) return;
      isWallDragging = true;
      startY = e.clientY;
      startTop = scrollBox.scrollTop;
      scrollBox.classList.add("is-dragging");
    });
    const onMove = (e) => {
      if (!isWallDragging || !piecesWallState.open) return;
      scrollBox.scrollTop = startTop - (e.clientY - startY);
    };
    const onUp = () => {
      if (!isWallDragging) return;
      isWallDragging = false;
      scrollBox.classList.remove("is-dragging");
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    piecesWallState._dragCleanup = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }

  if (piecesWallState._playObserver) {
    piecesWallState._playObserver.disconnect();
    piecesWallState._playObserver = null;
  }
  if (piecesWallState._slideTimer) {
    clearInterval(piecesWallState._slideTimer);
    piecesWallState._slideTimer = null;
  }

  // Play-All mode (compressed preview MP4s + 5s infinite carousel slides) or Hover-only video playback
  if (grid) {
    const startTileVideo = (tile, useCompressed = false, preloadMode = "auto") => {
      if (!tile) return;
      const vUrl = useCompressed ? (tile.dataset.wallPreview || tile.dataset.wallVideo) : tile.dataset.wallVideo;
      if (!vUrl || tile.querySelector("video.pieces-wall-vid")) return;
      const vid = document.createElement("video");
      vid.className = "pieces-wall-vid";
      vid.src = vUrl;
      vid.muted = true;
      vid.loop = true;
      vid.autoplay = true;
      vid.playsInline = true;
      vid.preload = preloadMode;
      vid.addEventListener("error", () => vid.remove());
      tile.appendChild(vid);
      const p = vid.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };

    if (piecesWallState.playAll && scrollBox) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const tile = entry.target;
            if (entry.isIntersecting) {
              startTileVideo(tile, true, "auto");
            } else {
              const vid = tile.querySelector("video.pieces-wall-vid");
              if (vid) {
                try {
                  vid.pause();
                  vid.removeAttribute("src");
                  vid.load();
                } catch {}
                vid.remove();
              }
            }
          });
        },
        { root: scrollBox, rootMargin: "40px" }
      );
      grid.querySelectorAll(".pieces-wall-tile[data-wall-video]").forEach((t) => {
        if (t.dataset.wallVideo) obs.observe(t);
      });
      piecesWallState._playObserver = obs;

      // Infinite 5s slide rotation for carousel tiles
      const slideTiles = Array.from(grid.querySelectorAll(".pieces-wall-tile[data-wall-slides]"));
      if (slideTiles.length) {
        piecesWallState._slideTimer = setInterval(() => {
          if (!piecesWallState.open || !piecesWallState.playAll) return;
          slideTiles.forEach((tile) => {
            const rect = tile.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight) return;
            try {
              const slides = JSON.parse(tile.dataset.wallSlides || "[]");
              if (slides.length < 2) return;
              const nextIdx = ((Number(tile.dataset.slideIdx) || 0) + 1) % slides.length;
              tile.dataset.slideIdx = String(nextIdx);
              const img = tile.querySelector("img.pieces-wall-thumb");
              if (img) img.src = slides[nextIdx];
            } catch {}
          });
        }, 5000);
      }
    } else {
      let activeTile = null;
      let hoverTimer = null;
      const stopTileVideo = (tile) => {
        if (hoverTimer) {
          clearTimeout(hoverTimer);
          hoverTimer = null;
        }
        if (!tile) return;
        const vid = tile.querySelector("video.pieces-wall-vid");
        if (vid) {
          try {
            vid.pause();
            vid.removeAttribute("src");
            vid.load();
          } catch {}
          vid.remove();
        }
      };

      grid.addEventListener("mouseover", (e) => {
        if (isWallDragging) return;
        const tile = e.target.closest(".pieces-wall-tile");
        if (!tile || tile === activeTile) return;
        if (activeTile) stopTileVideo(activeTile);
        activeTile = tile;
        const vUrl = tile.dataset.wallVideo;
        if (!vUrl || tile.querySelector("video.pieces-wall-vid")) return;
        hoverTimer = setTimeout(() => {
          if (!piecesWallState.open || isWallDragging || activeTile !== tile) return;
          startTileVideo(tile, false, "auto");
        }, 140);
      });

      grid.addEventListener("mouseout", (e) => {
        const tile = e.target.closest(".pieces-wall-tile");
        if (!tile) return;
        if (e.relatedTarget && tile.contains(e.relatedTarget)) return;
        stopTileVideo(tile);
        if (activeTile === tile) activeTile = null;
      });
    }
  }

  if (piecesWallState._keyHandler) {
    window.removeEventListener("keydown", piecesWallState._keyHandler);
  }
  piecesWallState._keyHandler = (e) => {
    if (!piecesWallState.open) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closePiecesWall();
    } else if (e.key === "+" || e.key === "=") {
      e.preventDefault();
      piecesWallState.cols = Math.max(3, piecesWallState.cols - 1);
      applyWallGridVars(ov);
    } else if (e.key === "-" || e.key === "_") {
      e.preventDefault();
      piecesWallState.cols = Math.min(36, piecesWallState.cols + 1);
      applyWallGridVars(ov);
    } else if (e.key === "m" || e.key === "M") {
      ov.querySelector("#wallWheelModeBtn")?.click();
    }
  };
  window.addEventListener("keydown", piecesWallState._keyHandler);
}

async function openPiecesWall() {
  piecesWallState.open = true;
  piecesWallState.loading = true;
  piecesWallState.error = "";
  renderPiecesWallOverlay();
  try {
    const res = await fetch("/api/piezas-db");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    piecesWallState.items = (Array.isArray(data?.items) ? data.items : []).map((it) => ({
      id: it.id,
      src: "db",
      folder: String(it.id || "").replace(/-\d+$/, ""),
      filename: it.archivo_principal || "",
      title: it.titulo && it.titulo !== it.id ? it.titulo : String(it.id || "").replace(/-\d+$/, ""),
      publicaciones: it.publicaciones || [],
      thumbUrl:
        it.archivo_principal
          ? `/api/piezas-db/thumb/${encodeURIComponent(it.id)}?v=${encodeURIComponent(it.archivo_principal)}`
          : "",
      videoUrl:
        it.formato === "video" && it.archivo_principal
          ? `/api/piezas-db/media/${encodeURIComponent(it.id)}/${encodeURIComponent(it.archivo_principal)}`
          : "",
      previewUrl:
        it.formato === "video" && it.archivo_principal
          ? `/api/piezas-db/preview/${encodeURIComponent(it.id)}`
          : "",
      slides:
        it.formato === "carrusel" && Array.isArray(it.archivos)
          ? it.archivos.map((f) => `/api/piezas-db/thumb/${encodeURIComponent(it.id)}?slide=${encodeURIComponent(f)}`)
          : [],
    }));
  } catch (err) {
    piecesWallState.error = String(err?.message || err || "Error desconocido");
  } finally {
    piecesWallState.loading = false;
    if (piecesWallState.open) renderPiecesWallOverlay();
  }
}

function findFileForStudioPiece(piece, filesList = piezasFolderFiles) {
  if (!piece || !Array.isArray(filesList) || !filesList.length) return null;
  if (piece.fileName) {
    const exact = filesList.find((f) => f.filename === piece.fileName);
    if (exact) return exact;
  }
  const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const pNorm = norm(piece.title);
  if (pNorm) {
    const byStem = filesList.find((f) => {
      const stem = f.filename.replace(/\.[^.]+$/, "");
      return norm(stem) === pNorm || norm(stem).includes(pNorm);
    });
    if (byStem) return byStem;
  }
  const numMatch = String(piece.title || "").match(/\d+/);
  if (numMatch) {
    const numRx = new RegExp(`(^|\\D)${numMatch[0]}(\\D|$)`);
    const byNum = filesList.find((f) => numRx.test(f.filename.replace(/\.[^.]+$/, "")));
    if (byNum) return byNum;
  }
  return null;
}

function renderPiecesVault() {
  const root = el.piecesVaultRoot;
  if (!root) return;
  const now = new Date();
  const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const pieces = Array.isArray(studioState?.pieces) ? studioState.pieces : [];
  const acctById = new Map((farmAccountsState?.rows || []).map((r) => [r.id, r]));

  const rows = [];
  const usedPieceIds = new Set();

  (studioState?.blocks || []).forEach((b) => {
    if (!b.pieceId) return;
    const pc = pieces.find((x) => x.id === b.pieceId);
    if (!pc) return;
    usedPieceIds.add(pc.id);
    rows.push({
      uid: `blk_${b.id}`,
      piece: pc,
      date: b.date || "",
      time: b.time || "",
      taskId: b.id,
      status: b.status || "pending",
      accounts: Array.isArray(b.accounts) ? b.accounts : [],
      notes: pc.notes || b.notes || "",
      taskTitle: b.title || "",
    });
  });

  const targetRecIso = studioState?.selectedDate || todayIso;
  (studioState?.recurringTemplates || []).forEach((tpl) => {
    if (!tpl.pieceId) return;
    const pc = pieces.find((x) => x.id === tpl.pieceId);
    if (!pc) return;
    usedPieceIds.add(pc.id);
    const iso = !tpl.startDate || targetRecIso >= tpl.startDate ? targetRecIso : tpl.startDate;
    const occKey = `${tpl.id}__${iso}`;
    const occ = studioState?.recurringOccurrences?.[occKey] || {};
    if (occ.deleted) return;
    rows.push({
      uid: `rec_${occKey}`,
      piece: pc,
      date: iso,
      time: occ.time !== undefined ? occ.time : (tpl.time || ""),
      taskId: occKey,
      status: occ.status || "pending",
      accounts: Array.isArray(occ.accounts) ? occ.accounts : (tpl.accounts || []),
      notes: pc.notes || occ.notes || "",
      taskTitle: occ.title !== undefined ? occ.title : (tpl.title || ""),
    });
  });

  pieces.forEach((pc) => {
    if (usedPieceIds.has(pc.id)) return;
    rows.push({
      uid: `free_${pc.id}`,
      piece: pc,
      date: "",
      time: "",
      taskId: "",
      status: "pending",
      accounts: [],
      notes: pc.notes || "",
      taskTitle: "",
    });
  });

  rows.sort((a, b) => {
    const da = a.date || "9999-99-99";
    const db = b.date || "9999-99-99";
    if (da !== db) return da.localeCompare(db);
    const ta = a.time || "99:99";
    const tb = b.time || "99:99";
    if (ta !== tb) return ta.localeCompare(tb);
    return String(a.piece.title || "").localeCompare(String(b.piece.title || ""));
  });

  if (!window.piezasDbState) {
    let cachedItems = [];
    try {
      const raw = localStorage.getItem("clipeadora_piezas_db_cache_v1");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) cachedItems = parsed;
      }
    } catch {}
    window.piezasDbState = {
      open: false,
      loading: false,
      items: cachedItems,
      filters: { cuenta: "", plataforma: "", formato: "", estado: "", q: "" },
      creating: false,
      addingPubForId: null,
      editingId: null,
      carouselIdx: {},
    };
  }
  const piezasDbState = window.piezasDbState;
  if (!piezasDbState.items.length && !piezasDbState.loading && !piezasDbState._fetchedOnce) {
    piezasDbState._fetchedOnce = true;
    piezasDbState.loading = true;
    fetch("/api/piezas-db")
      .then((r) => r.json())
      .then((d) => {
        piezasDbState.items = Array.isArray(d.items) ? d.items : [];
        try {
          localStorage.setItem("clipeadora_piezas_db_cache_v1", JSON.stringify(piezasDbState.items));
        } catch {}
      })
      .catch(() => {})
      .finally(() => {
        piezasDbState.loading = false;
        renderPiecesVault();
      });
  }

  const dbItems = piezasDbState.items || [];
  const platOrderVault = { instagram: 0, tiktok: 1, youtube: 2 };
  const listHtml = dbItems.length
    ? dbItems
        .map((item) => {
          const pubs = (item.publicaciones || []).filter((p) => p.cuenta);
          const isDone = (item.publicaciones || []).some((p) => p.estado === "subido");
          const statusCls = isDone ? "is-done" : "";
          let previewHtml = `<span class="pieces-preview-ic">${item.formato === "video" ? "🎬" : "🖼️"}</span>`;
          if (item.formato === "video" && item.archivo_principal) {
            const thumbUrl = item.miniatura
              ? `/api/piezas-db/media/${encodeURIComponent(item.id)}/${encodeURIComponent(item.miniatura)}`
              : `/api/piezas-db/thumb/${encodeURIComponent(item.id)}?v=${encodeURIComponent(item.archivo_principal)}`;
            previewHtml = `<img class="pieces-preview-media" src="${thumbUrl}" alt="${escapeHtml(item.titulo || item.id)}" loading="lazy" />`;
          } else if (item.archivos?.length) {
            const imgUrl = `/api/piezas-db/media/${encodeURIComponent(item.id)}/${encodeURIComponent(item.archivos[0])}`;
            previewHtml = `<img class="pieces-preview-media" src="${imgUrl}" alt="${escapeHtml(item.titulo || item.id)}" loading="lazy" />`;
          }

          const acctMapVault = new Map((farmAccountsState?.rows || []).map((a) => [`${a.platform}:${a.handle.toLowerCase()}`, a]));
          const acctsHtml = [...pubs]
            .sort((a, b) => {
              const pa = platOrderVault[(a.plataforma || "").toLowerCase()] ?? 9;
              const pb = platOrderVault[(b.plataforma || "").toLowerCase()] ?? 9;
              if (pa !== pb) return pa - pb;
              return String(a.cuenta || "").localeCompare(String(b.cuenta || ""), "es", { sensitivity: "base" });
            })
            .map((p) => {
              const matchedAcc = acctMapVault.get(`${p.plataforma}:${String(p.cuenta).toLowerCase()}`);
              const pfpHtml = matchedAcc ? getAccountPfpHtml(matchedAcc) : `<span>${escapeHtml(p.cuenta)}</span>`;
              return `<span class="studio-task-acct-chip" title="${escapeHtml(p.cuenta)}">${FARM_ICONS[p.plataforma] || ""}${pfpHtml}</span>`;
            })
            .join("");

          const fechaClean = formatPiezaFecha(item.id);
          const totalViews = (item.publicaciones || []).reduce((acc, p) => acc + (Number(p.views) || 0), 0);
          const viewsTxt = formatViewsShort(totalViews);

          return `
            <article class="pieces-card is-db-row ${statusCls}">
              <div class="pieces-card-left">
                <div class="pieces-preview-box">${previewHtml}</div>
                ${viewsTxt ? `<div class="pieces-card-views">${viewsTxt}</div>` : ""}
              </div>
              <div class="pieces-card-right">
                <div class="pieces-card-accts">${acctsHtml}</div>
                <div class="pieces-card-date">${escapeHtml(fechaClean)}</div>
              </div>
            </article>
          `;
        })
        .join("")
    : `<span class="words-hint">${piezasDbState.loading ? "" : "No hay piezas registradas todavía."}</span>`;

  root.innerHTML = `
    <div class="museum-head">
      <div>
        <span class="phase-pill phase-pill-cyan">PIEZAS</span>
        <h2 class="museum-title">Piezas (${dbItems.length})</h2>
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <button type="button" class="btn-secondary btn-sm" id="vaultRefreshFilesBtn">🔄</button>
        <button type="button" class="btn-secondary btn-sm pieces-wall-expand-btn" id="vaultFullscreenWallBtn" title="Muro 9:16 pantalla completa (D:\\PIEZAS)" aria-label="Ampliar a pantalla completa">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="15 3 21 3 21 9"></polyline>
            <polyline points="9 21 3 21 3 15"></polyline>
            <line x1="21" y1="3" x2="14" y2="10"></line>
            <line x1="3" y1="21" x2="10" y2="14"></line>
          </svg>
        </button>
        <button type="button" class="btn-secondary btn-sm pieces-wall-expand-btn" id="vaultOpenDbCatalogBtn" title="Catálogo BBDD (D:\PIEZAS\contenido.db)" aria-label="Abrir catálogo BBDD">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
          </svg>
        </button>
        <button type="button" class="btn-primary btn-sm" id="vaultToggleAddPieceBtn">${studioState.addingPiece ? "Cerrar" : "+ Nueva pieza"}</button>
      </div>
    </div>
    ${
      studioState.addingPiece
        ? `
      <div class="studio-piece-add-bar">
        <input type="text" id="vaultNewPieceTitle" class="mini-context-input" placeholder="Nombre de la pieza (ej: NEWS1000, POST9)..." />
        <select id="vaultNewPieceKindIcon" class="select-input">
          <option value="🎬|Clip" selected>🎬 Clip</option>
          <option value="🎞️|Reel">🎞️ Reel</option>
          <option value="🖼️|Post">🖼️ Post</option>
          <option value="⚡|Short">⚡ Short</option>
          <option value="📹|Vídeo">📹 Vídeo</option>
        </select>
        <button type="button" class="btn-primary btn-sm" id="vaultSaveNewPieceBtn">Crear pieza</button>
      </div>
    `
        : ""
    }
    <div class="pieces-grid">${listHtml}</div>
  `;

  root.querySelector("#vaultRefreshFilesBtn")?.addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    if (btn) {
      btn.disabled = true;
      btn.textContent = "⏳";
    }
    try {
      await fetch("/api/piezas-db/refresh-stats", { method: "POST" });
      const res = await fetch("/api/piezas-db");
      const d = await res.json();
      piezasDbState.items = Array.isArray(d.items) ? d.items : [];
      try {
        localStorage.setItem("clipeadora_piezas_db_cache_v1", JSON.stringify(piezasDbState.items));
      } catch {}
    } catch {}
    renderPiecesVault();
  });

  root.querySelector("#vaultFullscreenWallBtn")?.addEventListener("click", () => {
    openPiecesWall();
  });

  root.querySelector("#vaultOpenDbCatalogBtn")?.addEventListener("click", () => {
    openPiezasDbModal();
  });

  root.querySelector("#vaultToggleAddPieceBtn")?.addEventListener("click", () => {
    studioState.addingPiece = !studioState.addingPiece;
    renderPiecesVault();
    renderStudioDashboard();
  });

  root.querySelector("#vaultSaveNewPieceBtn")?.addEventListener("click", () => {
    const t = (root.querySelector("#vaultNewPieceTitle")?.value || "").trim();
    if (!t) return;
    const rawKind = root.querySelector("#vaultNewPieceKindIcon")?.value || "🎬|Clip";
    const [icon, kind] = rawKind.split("|");
    if (!Array.isArray(studioState.pieces)) studioState.pieces = [];
    studioState.pieces.push({ id: `p_${Date.now()}`, title: t, kind: kind || "Pieza", icon: icon || "🎬" });
    studioState.addingPiece = false;
    saveStudioState();
    renderStudioDashboard();
  });

  root.querySelectorAll("[data-stop-row]").forEach((node) => {
    node.addEventListener("click", (e) => e.stopPropagation());
  });

  root.querySelectorAll("[data-piece-download-url]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const a = document.createElement("a");
      a.href = btn.dataset.pieceDownloadUrl;
      a.download = btn.dataset.pieceDownloadName || "pieza";
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
  });

  root.querySelectorAll(".pieces-card").forEach((cardEl) => {
    const vid = cardEl.querySelector("video.pieces-preview-media");
    if (vid) {
      cardEl.addEventListener("mouseenter", () => { vid.play().catch(() => {}); });
      cardEl.addEventListener("mouseleave", () => { vid.pause(); vid.currentTime = 0; });
    }
  });

  root.querySelectorAll("[data-vault-edit-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      piezasEditingId = btn.dataset.vaultEditId;
      renderPiecesVault();
      const inp = root.querySelector(`[data-vault-rename-input="${CSS.escape(piezasEditingId)}"]`);
      inp?.focus();
      inp?.select?.();
    });
  });

  root.querySelectorAll("[data-vault-rename-input]").forEach((inp) => {
    inp.addEventListener("click", (e) => e.stopPropagation());
    const commit = () => {
      const pid = inp.dataset.vaultRenameInput;
      const next = (inp.value || "").trim();
      piezasEditingId = null;
      if (next) {
        const piece = (studioState.pieces || []).find((pc) => pc.id === pid);
        if (piece) piece.title = next;
        saveStudioState();
        renderStudioDashboard();
      } else {
        renderPiecesVault();
      }
    };
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); commit(); }
      else if (e.key === "Escape") { piezasEditingId = null; renderPiecesVault(); }
    });
    inp.addEventListener("blur", commit);
  });

  root.querySelectorAll("[data-vault-upload-piece]").forEach((inp) => {
    inp.addEventListener("change", async () => {
      const file = inp.files?.[0];
      const pid = inp.dataset.vaultUploadPiece;
      const hint = inp.dataset.vaultUploadTitle || "";
      if (!file || !pid) return;
      const fd = new FormData();
      fd.append("file", file);
      fd.append("filename_hint", hint);
      try {
        const res = await fetch("/api/piezas/upload", { method: "POST", body: fd });
        if (res.ok) {
          const data = await res.json();
          const piece = (studioState.pieces || []).find((pc) => pc.id === pid);
          if (piece && data?.filename) piece.fileName = data.filename;
          saveStudioState();
          await refreshPiezasFiles();
        }
      } catch {}
    });
  });
}

function _studioFormatHours(totalMin) {
  const m = Math.max(0, Math.round(totalMin || 0));
  const hh = String(Math.floor(m / 60)).padStart(2, "0");
  const mm = String(m % 60).padStart(2, "0");
  return `${hh}:${mm}h`;
}

function _studioDateLabel(iso) {
  const [y, m, d] = String(iso || getTodayLocalIso()).split("-").map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  const dows = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  return `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")} · ${dows[dt.getDay()]}`;
}

function _studioWeekDaysForDate(iso) {
  const [y, m, d] = String(iso || getTodayLocalIso()).split("-").map(Number);
  const cur = new Date(y, (m || 1) - 1, d || 1);
  const dow = (cur.getDay() + 6) % 7; // Monday=0..Sunday=6
  const mon = new Date(cur);
  mon.setDate(cur.getDate() - dow);
  const labels = ["L", "M", "X", "J", "V", "S", "D"];
  return labels.map((lbl, idx) => {
    const dt = new Date(mon);
    dt.setDate(mon.getDate() + idx);
    const isoDay = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
    return { label: lbl, iso: isoDay };
  });
}

function _studioRelativeDateInfo(iso) {
  const [y, m, d] = String(iso || getTodayLocalIso()).split("-").map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  const now = new Date();
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.round((dt.getTime() - todayMid.getTime()) / 86400000);
  const dows = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  const dow = dows[dt.getDay()];
  const ddmm = `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}`;

  if (diffDays === 0) {
    return { heading: `Hoy · ${dow} ${ddmm}`, tasksTitle: "Tareas de hoy" };
  }
  if (diffDays === -1) {
    return { heading: `Ayer · ${dow} ${ddmm}`, tasksTitle: "Tareas de ayer" };
  }
  if (diffDays === 1) {
    return { heading: `Mañana · ${dow} ${ddmm}`, tasksTitle: "Tareas de mañana" };
  }
  return { heading: `${dow} ${ddmm}`, tasksTitle: `Tareas del ${dow.toLowerCase()} ${ddmm}` };
}

function _hasTimePassedForDate(iso, timeStr) {
  const now = new Date();
  const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  if (!iso) return false;
  if (iso < todayIso) return true;
  if (iso > todayIso) return false;
  if (!timeStr) return false;
  const nowHHMM = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  return nowHHMM >= timeStr;
}

function renderStudioDashboard() {
  const root = el.studioDashboardRoot;
  if (!root) return;

  const dayBlocks = getStudioBlocksForDate(studioState.selectedDate);
  const dayDoneCount = dayBlocks.filter((b) => b.status === "done").length;
  const dateInfo = _studioRelativeDateInfo(studioState.selectedDate);

  const weekDays = _studioWeekDaysForDate(studioState.selectedDate);
  const weekBlocks = weekDays.flatMap((wd) => getStudioBlocksForDate(wd.iso));
  const weekPlanned = weekBlocks.length;
  const weekDone = weekBlocks.filter((b) => b.status === "done").length;
  const weekPct = weekPlanned > 0 ? Math.round((weekDone / weekPlanned) * 100) : 0;

  const pubBlocksAll = weekBlocks.filter((b) => isStudioUploadTask(b));
  const pubTotal = pubBlocksAll.length;
  const pubDone = pubBlocksAll.filter((b) => b.status === "done").length;

  const dayPubBlocks = [...dayBlocks.filter((b) => isStudioUploadTask(b))].sort((a, b) => {
    const ta = a.time ? a.time : "99:99";
    const tb = b.time ? b.time : "99:99";
    if (ta !== tb) return ta.localeCompare(tb);
    return Number(Boolean(a.isFarm)) - Number(Boolean(b.isFarm));
  });
  const dayPubTotal = dayPubBlocks.length;
  const dayPubDone = dayPubBlocks.filter((b) => b.status === "done").length;

  const dayNonUploadBlocks = dayBlocks.filter((b) => !isStudioUploadTask(b));
  const dayNonUploadDone = dayNonUploadBlocks.filter((b) => b.status === "done").length;

  const dayCounts = weekDays.map((wd) => getStudioBlocksForDate(wd.iso).length);
  const dayDoneCounts = weekDays.map(
    (wd) => getStudioBlocksForDate(wd.iso).filter((b) => b.status === "done").length
  );
  const maxBar = Math.max(2, ...dayCounts);

  // Month mini calendar (placed on the left sidebar under GENERAL)
  const monthsEs = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
  ];
  const yr = studioState.calYear;
  const mo = studioState.calMonth;
  const firstDow = (new Date(yr, mo, 1).getDay() + 6) % 7;
  const daysInMo = new Date(yr, mo + 1, 0).getDate();
  const blockDates = new Set([
    ...(studioState.blocks || []).map((b) => b.date),
    ...getAllFarmActiveDatesSet(),
  ]);

  const calCells = [];
  for (let i = 0; i < firstDow; i++) calCells.push("<span></span>");
  for (let d = 1; d <= daysInMo; d++) {
    const iso = `${yr}-${String(mo + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const isSel = iso === studioState.selectedDate;
    const hasB = blockDates.has(iso) || iso >= "2026-12-10";
    calCells.push(
      `<button type="button" class="studio-cal-day ${isSel ? "is-selected" : ""} ${hasB ? "has-blocks" : ""}" data-studio-day="${iso}">${d}</button>`
    );
  }

  const acctById = new Map((farmAccountsState?.rows || []).map((r) => [r.id, r]));
  const allPieces = Array.isArray(studioState.pieces) ? studioState.pieces : [];
  const pieceById = new Map(allPieces.map((pc) => [pc.id, pc]));
  const allTrackedAccounts = getStudioAccountsTrackingList();
  const devFilter = studioState.accountFilter || "all";
  const visibleTracked = devFilter === "all" ? allTrackedAccounts : allTrackedAccounts.filter((a) => a.devKey === devFilter);
  const countByDev = (k) => allTrackedAccounts.filter((a) => a.devKey === k).length;

  const inferPieceMetaForTask = (b) => {
    const linked = b.pieceId ? pieceById.get(b.pieceId) : null;
    if (linked) return { id: linked.id, icon: linked.icon || "🎬", title: linked.title, kind: linked.kind || "Pieza" };
    const tl = String(b.title || "").toLowerCase();
    if (tl.includes("reel")) return { id: "", icon: "🎞️", title: b.title, kind: "Reel" };
    if (tl.includes("post")) return { id: "", icon: "🖼️", title: b.title, kind: "Post" };
    if (tl.includes("nick/jack")) return { id: "", icon: "🎬", title: b.title, kind: "Clip" };
    if (tl.includes("entrevista")) return { id: "", icon: "🎙️", title: b.title, kind: "Entrevista" };
    if (b.isFarm) return { id: "", icon: "📹", title: b.title, kind: "Farm" };
    return { id: "", icon: "📦", title: b.title, kind: "Pieza" };
  };

  const renderAccountChipsHtml = (accountIds) =>
    (accountIds || [])
      .map((aid) => {
        const acc = acctById.get(aid);
        if (!acc) return "";
        const devTag = acc.phone === "pc" ? "💻" : acc.phone === "m0" ? "📞 0" : `📞 ${acc.phone}`;
        return `<span class="studio-acct-chip-wrap"><span class="studio-task-phone-pill">${escapeHtml(devTag)}</span><span class="studio-task-acct-chip">${FARM_ICONS[acc.platform] || ""}${getAccountPfpHtml(acc)}<span>${escapeHtml(acc.handle)}</span></span></span>`;
      })
      .join("");

  const renderAccountsTrackerCard = (fullMode = false) => `
    <section class="studio-card studio-acct-card">
      <div class="studio-acct-head">
        <div>
          <span class="studio-bento-kicker">CUENTAS</span>
          <h3 class="studio-card-title">Seguimiento de cuentas (${visibleTracked.length})</h3>
        </div>
        <div class="studio-acct-filters">
          <button type="button" class="studio-acct-filter-btn ${devFilter === "all" ? "active" : ""}" data-studio-acct-filter="all">Todas (${allTrackedAccounts.length})</button>
          <button type="button" class="studio-acct-filter-btn ${devFilter === "pc" ? "active" : ""}" data-studio-acct-filter="pc">💻 PC (${countByDev("pc")})</button>
          <button type="button" class="studio-acct-filter-btn ${devFilter === "m0" ? "active" : ""}" data-studio-acct-filter="m0">📞 M0 (${countByDev("m0")})</button>
          <button type="button" class="studio-acct-filter-btn ${devFilter === "m1" ? "active" : ""}" data-studio-acct-filter="m1">📞 M1 (${countByDev("m1")})</button>
          <button type="button" class="studio-acct-filter-btn ${devFilter === "m2" ? "active" : ""}" data-studio-acct-filter="m2">📞 M2 (${countByDev("m2")})</button>
          <button type="button" class="studio-acct-filter-btn ${devFilter === "m3" ? "active" : ""}" data-studio-acct-filter="m3">📞 M3 (${countByDev("m3")})</button>
        </div>
      </div>
      <div class="studio-acct-track-grid ${fullMode ? "is-full" : ""}">
        ${visibleTracked
          .map((ac) => {
            const postsHtml =
              ac.pendingToday.length > 0
                ? `<ul class="studio-acct-tasks-bullets">
                    ${ac.pendingToday
                      .map(
                        (p) => `
                      <li>
                        <label class="studio-acct-post-row">
                          <input type="checkbox" data-acct-post-source="${escapeHtml(p.source)}" data-acct-post-id="${escapeHtml(p.id)}" data-acct-post-rec="${escapeHtml(p.recId || "")}" data-acct-post-date="${escapeHtml(p.date)}" data-acct-post-phone="${escapeHtml(p.phoneId || "")}" data-acct-post-keys="${escapeHtml((p.keys || []).join(","))}" />
                          ${getStudioTaskTimePillHtml(p)}
                          ${getStudioTaskActionIconHtml(p)}
                          <span>${escapeHtml(p.title)}</span>
                        </label>
                      </li>
                    `
                      )
                      .join("")}
                  </ul>`
                : "";
            return `
              <div class="studio-acct-track-entry">
                <div class="studio-acct-track-item ${ac.isAllDone ? "is-idle" : ""}">
                  <div class="studio-acct-track-line">
                    <div class="studio-acct-track-id" title="${escapeHtml(ac.handle)}">
                      ${FARM_ICONS[ac.platform] || ""}${getAccountPfpHtml(ac)}
                      <span>${escapeHtml(ac.handle)}</span>
                    </div>
                    <div class="studio-acct-track-right">
                      <span class="studio-acct-dev-pill">${escapeHtml(ac.devLabel)}</span>
                    </div>
                  </div>
                </div>
                ${postsHtml}
              </div>
            `;
          })
          .join("")}
      </div>
    </section>
  `;

  const buildTaskInteractiveParts = (b, isOpen, { alwaysEditableTime = false } = {}) => {
    const isDone = b.status === "done";
    const acctChips = renderAccountChipsHtml(b.accounts);
    const countTag = !b.isFarm && (b.accounts || []).length > 1 ? ` (${b.accounts.length} cuentas)` : "";

    let chksHtml = "";
    if (b.isFarm && (b.keys || []).length > 1) {
      chksHtml = b.keys
        .map(
          (k, idx) =>
            `<input type="checkbox" class="studio-task-chk" data-stop-toggle="1" data-task-farm-phone="${escapeHtml(b.phoneId)}" data-task-farm-key="${escapeHtml(k)}" ${b.checkedMap[k] ? "checked" : ""} aria-label="Pieza ${idx + 1}" />`
        )
        .join("");
    } else {
      chksHtml = `<input type="checkbox" class="studio-task-chk" data-stop-toggle="1" data-task-chk-source="${escapeHtml(b.source)}" data-task-chk-id="${escapeHtml(b.id)}" data-task-chk-rec="${escapeHtml(b.recId || "")}" data-task-chk-date="${escapeHtml(b.date)}" data-task-chk-phone="${escapeHtml(b.phoneId || "")}" data-task-chk-keys="${escapeHtml((b.keys || []).join(","))}" ${isDone ? "checked" : ""} aria-label="Completar tarea" />`;
    }

    const linkedPiece = b.pieceId ? pieceById.get(b.pieceId) : null;
    const effectiveNotes = linkedPiece ? (linkedPiece.notes || b.notes || "") : (b.notes || "");
    const pieceOptionsHtml = allPieces
      .map(
        (pc) =>
          `<option value="${escapeHtml(pc.id)}" ${b.pieceId === pc.id ? "selected" : ""}>${escapeHtml(pc.icon || "🎬")} ${escapeHtml(pc.title)}</option>`
      )
      .join("");

    let pieceZoneHtml = "";
    if (isOpen) {
      if (studioState.drawerNewPieceTaskId === b.id) {
        pieceZoneHtml = `<div class="studio-drawer-new-piece" data-stop-toggle="1">
          <input type="text" class="studio-piece-rename-inp" id="drawerNewPieceInput" value="${escapeHtml(b.title)}" placeholder="Nombre de la pieza..." />
          <button type="button" class="btn-primary btn-sm" data-drawer-piece-save="${escapeHtml(b.id)}" data-drawer-piece-source="${escapeHtml(b.source)}" data-drawer-piece-rec="${escapeHtml(b.recId || "")}">Crear</button>
          <button type="button" class="btn-secondary btn-sm" id="drawerNewPieceCancel">✕</button>
        </div>`;
      } else if (studioState.inlinePieceTaskId === b.id) {
        pieceZoneHtml = `<select
          class="select-input studio-mini-sel"
          data-stop-toggle="1"
          data-inline-piece-select="1"
          data-task-edit-field="pieceId"
          data-task-edit-source="${escapeHtml(b.source)}"
          data-task-edit-id="${escapeHtml(b.id)}"
          data-task-edit-rec="${escapeHtml(b.recId || "")}"
          data-task-edit-date="${escapeHtml(b.date)}"
        >
          <option value="">Sin pieza vinculada</option>
          <option value="__new__">＋ Añadir nueva pieza...</option>
          ${pieceOptionsHtml}
        </select>`;
      } else {
        pieceZoneHtml = `<button type="button" class="${linkedPiece ? "studio-task-piece-pill studio-inline-piece-btn" : "studio-inline-piece-add"}" data-stop-toggle="1" data-open-inline-piece="${escapeHtml(b.id)}" title="Clic para cambiar pieza">${linkedPiece ? `${escapeHtml(linkedPiece.icon || "🎬")} ${escapeHtml(linkedPiece.title)}` : "+ pieza"}</button>`;
      }
    } else if (linkedPiece) {
      pieceZoneHtml = `<span class="studio-task-piece-pill">${escapeHtml(linkedPiece.icon || "🎬")} ${escapeHtml(linkedPiece.title)}</span>`;
    }

    let titleZoneHtml = "";
    if (isOpen && studioState.inlineTitleTaskId === b.id) {
      titleZoneHtml = `<input type="text" class="studio-inline-title-input" data-stop-toggle="1" data-inline-title-input="1" data-task-edit-field="title" data-task-edit-source="${escapeHtml(b.source)}" data-task-edit-id="${escapeHtml(b.id)}" data-task-edit-rec="${escapeHtml(b.recId || "")}" data-task-edit-date="${escapeHtml(b.date)}" value="${escapeHtml(b.title)}" />`;
    } else if (isOpen) {
      titleZoneHtml = b.title
        ? `<button type="button" class="studio-inline-title-btn" data-stop-toggle="1" data-open-inline-title="${escapeHtml(b.id)}" data-title-for="${escapeHtml(b.id)}" title="Clic para editar título">${escapeHtml(b.title)}${countTag ? `<em class="studio-task-count">${countTag}</em>` : ""}</button>`
        : `<button type="button" class="studio-inline-piece-add" data-stop-toggle="1" data-open-inline-title="${escapeHtml(b.id)}" data-title-for="${escapeHtml(b.id)}" title="Clic para añadir título">+ título</button>`;
    } else if (b.title) {
      titleZoneHtml = `<span class="studio-task-title" data-title-for="${escapeHtml(b.id)}">${escapeHtml(b.title)}${countTag ? `<em class="studio-task-count">${countTag}</em>` : ""}</span>`;
    }

    const phoneNumOnly = b.isFarm && b.phoneId ? String(b.phoneId).replace(/^m/i, "") : "";
    const fallbackPhonePillHtml =
      (!b.accounts || b.accounts.length === 0) && phoneNumOnly
        ? `<span class="studio-task-phone-pill">📞 ${escapeHtml(phoneNumOnly)}</span>`
        : "";

    let accountsZoneHtml = "";
    if (isOpen) {
      const rrssList = [
        { key: "youtube", label: "YouTube" },
        { key: "tiktok", label: "TikTok" },
        { key: "instagram", label: "Instagram" },
      ];
      const curAcctsSet = new Set(b.accounts || []);
      const acctsPopHtml =
        studioState.inlineAcctsTaskId === b.id
          ? `<div class="studio-inline-accts-popover" data-stop-toggle="1">
              ${rrssList
                .map((grp) => {
                  const gRows = (farmAccountsState?.rows || []).filter((r) => r.platform === grp.key);
                  if (!gRows.length) return "";
                  return `
                    <div class="studio-new-rrss-group">
                      <div class="studio-new-rrss-head">${FARM_ICONS[grp.key] || ""}<span>${grp.label}</span></div>
                      <div class="studio-new-rrss-list">
                        ${gRows
                          .map(
                            (r) =>
                              `<label class="studio-new-acct-opt"><input type="checkbox" class="studio-inline-acct-chk" data-acct-task-source="${escapeHtml(b.source)}" data-acct-task-id="${escapeHtml(b.id)}" data-acct-task-rec="${escapeHtml(b.recId || "")}" value="${escapeHtml(r.id)}" ${curAcctsSet.has(r.id) ? "checked" : ""} />${FARM_ICONS[r.platform] || ""}${getAccountPfpHtml(r)}<span>${escapeHtml(r.handle)}</span></label>`
                          )
                          .join("")}
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>`
          : "";
      accountsZoneHtml = `
        <div class="studio-inline-accts-wrap" data-stop-toggle="1">
          ${fallbackPhonePillHtml}
          <button type="button" class="studio-inline-accts-trigger" data-open-inline-accts="${escapeHtml(b.id)}" title="Clic para editar cuentas">
            ${acctChips || (!fallbackPhonePillHtml ? "+ cuentas" : "+")}
          </button>
          ${acctsPopHtml}
        </div>
      `;
    } else {
      accountsZoneHtml = `<div class="studio-task-chips">${fallbackPhonePillHtml}${acctChips}</div>`;
    }

    const drawerHtml = isOpen
      ? `
        <div class="studio-task-drawer" data-stop-toggle="1">
          <textarea
            class="studio-task-notes-textarea"
            rows="3"
            data-task-edit-field="notes"
            data-task-edit-source="${escapeHtml(b.source)}"
            data-task-edit-id="${escapeHtml(b.id)}"
            data-task-edit-rec="${escapeHtml(b.recId || "")}"
            data-task-edit-date="${escapeHtml(b.date)}"
            data-task-edit-piece="${escapeHtml(b.pieceId || "")}"
            placeholder="Guión o descripción de la pieza..."
          >${escapeHtml(effectiveNotes)}</textarea>
          <div class="studio-drawer-actions-row">
            <button type="button" class="studio-task-del-icon-btn" data-task-del-source="${escapeHtml(b.source)}" data-task-del-id="${escapeHtml(b.id)}" title="Eliminar tarea" aria-label="Eliminar tarea">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
            </button>
          </div>
        </div>
      `
      : "";

    const timeHtml = getStudioTaskTimePillHtml(b, {
      interactive: isOpen || alwaysEditableTime,
      allowEmptyAdd: isOpen || alwaysEditableTime,
    });

    return {
      isDone,
      chksHtml,
      timeHtml,
      titleZoneHtml,
      pieceZoneHtml,
      accountsZoneHtml,
      drawerHtml,
    };
  };

  const renderTasksRowsHtml = (tasks) => {
    if (!tasks.length) return `<span class="words-hint">Sin tareas pendientes para esta fecha.</span>`;
    return tasks
      .map((b) => {
        const isOpen = studioState.expandedTaskId === b.id;
        const parts = buildTaskInteractiveParts(b, isOpen, { alwaysEditableTime: false });
        return `
          <div class="studio-task-wrap ${isOpen ? "is-open" : ""}">
            <div class="studio-task-line ${parts.isDone ? "is-done" : ""}" data-studio-toggle-task="${escapeHtml(b.id)}">
              <div class="studio-task-chks" data-stop-toggle="1">${parts.chksHtml}</div>
              ${parts.timeHtml}
              ${getStudioTaskActionIconHtml(b)}
              ${parts.titleZoneHtml}
              ${parts.pieceZoneHtml}
              ${parts.accountsZoneHtml}
              <span class="studio-task-right">
                <span class="studio-task-chev" aria-hidden="true">${isOpen ? "▴" : "▾"}</span>
              </span>
            </div>
            ${parts.drawerHtml}
          </div>
        `;
      })
      .join("");
  };

  const selectedIso = studioState.selectedDate || getTodayLocalIso();
  const activePubAccts = getActivePublicationAccounts(selectedIso);
  const pubTotalSlots = activePubAccts.reduce((acc, a) => acc + a.dailyCap, 0);
  const pubDoneSlots = activePubAccts.reduce((acc, a) => acc + a.doneCount, 0);

  const renderPublicationsAccountsCard = () => {
    const chkSvg = `<svg class="pub-galaxy-chk-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    const cardsHtml = activePubAccts.length
      ? `<div class="pub-accounts-grid">
          ${activePubAccts
            .map((acc) => {
              const boxesHtml = [0, 1, 2, 3]
                .map((boxIdx) => {
                  const locked = boxIdx >= acc.dailyCap;
                  const checked = !locked && Boolean(acc.checkedArr[boxIdx]);
                  const ignited = checked && lastIgnitedGalaxyKey === `${acc.id}:${boxIdx}`;
                  if (locked) {
                    return `<button type="button" class="pub-galaxy-box is-locked" disabled title="Límite diario: ${acc.dailyCap} posts" aria-label="Slot bloqueado"><span aria-hidden="true">·</span></button>`;
                  }
                  const cls = checked ? `is-checked${ignited ? " is-just-checked" : ""}` : "is-available";
                  return `
                    <span
                      class="pub-galaxy-box ${cls}"
                      title="${escapeHtml(acc.handle)} · Post ${boxIdx + 1}/${acc.dailyCap}"
                    >
                      ${checked ? chkSvg : `<span class="pub-galaxy-dot" aria-hidden="true"></span>`}
                    </span>
                  `;
                })
                .join("");

              return `
                <div class="pub-acct-card ${acc.isAllDone ? "is-all-done" : ""}">
                  <div class="pub-acct-head">
                    <div class="pub-acct-identity">
                      <span class="pub-acct-dev">${escapeHtml(acc.devLabel)}</span>
                      ${FARM_ICONS[acc.platform] || ""}
                      ${getAccountPfpHtml(acc)}
                      <span class="pub-acct-handle" title="${escapeHtml(acc.handle)}">${escapeHtml(acc.handle)}</span>
                    </div>
                    <span class="pub-acct-cap-pill ${acc.isAllDone ? "is-done" : ""}">${acc.doneCount}/${acc.dailyCap} · ${acc.dailyCap} posts</span>
                  </div>
                  <div class="pub-galaxy-boxes">${boxesHtml}</div>
                </div>
              `;
            })
            .join("")}
        </div>`
      : `<span class="words-hint">Sin cuentas activas para publicar en esta fecha.</span>`;

    lastIgnitedGalaxyKey = "";

    return `
      <section class="studio-card studio-pub-fused-card">
        <div class="studio-card-head-row" style="margin-bottom:12px;">
          <div>
            <span class="studio-bento-kicker">PUBLICACIONES</span>
            <div class="studio-pub-fused-title-row">
              <h3 class="studio-card-title" style="margin-bottom:0;">${activePubAccts.length} cuentas activas</h3>
              <span class="studio-pub-fused-counter"><strong>${pubDoneSlots}</strong>/${pubTotalSlots} posts</span>
            </div>
          </div>
          <span class="studio-kpi-badge">${Math.max(0, pubTotalSlots - pubDoneSlots)} pend.</span>
        </div>
        ${cardsHtml}
      </section>
    `;
  };

  const nextPostsPreview = dayBlocks
    .filter((b) => isStudioUploadTask(b) && b.status !== "done")
    .slice(0, 3);

  const weekBarsHtml = weekDays
    .map((wd, i) => {
      const pct = dayCounts[i] ? Math.max(16, Math.round((dayCounts[i] / maxBar) * 100)) : 8;
      const donePct = dayCounts[i] ? Math.round((dayDoneCounts[i] / dayCounts[i]) * 100) : 0;
      const isCur = wd.iso === studioState.selectedDate;
      return `
        <button type="button" class="studio-bar-col ${isCur ? "is-cur" : ""}" data-studio-day="${wd.iso}" title="${_studioDateLabel(wd.iso)}: ${dayDoneCounts[i]}/${dayCounts[i]}">
          <div class="studio-bar-track">
            <div class="studio-bar-fill" style="height:${pct}%;opacity:${dayCounts[i] ? 1 : 0.25}">
              <span class="studio-bar-done-inner" style="height:${donePct}%"></span>
            </div>
          </div>
          <span>${wd.label}</span>
        </button>
      `;
    })
    .join("");

  const mainContentHtml =
    studioState.activeNav === "semana"
      ? `
        <div class="studio-main-top">
          <div>
            <h2 class="studio-greet-title">Planificación semanal</h2>
            <p class="studio-greet-sub">${weekDone} de ${weekPlanned} tareas completadas esta semana (${weekPct}%).</p>
          </div>
        </div>
        <div class="studio-bento-week-grid">
          ${weekDays
            .map((wd) => {
              const items = getStudioBlocksForDate(wd.iso);
              const isSelDay = wd.iso === studioState.selectedDate;
              return `
                <div class="studio-card ${isSelDay ? "is-active-day" : ""}">
                  <div class="studio-card-head-row">
                    <strong>${_studioDateLabel(wd.iso)}</strong>
                    <span class="studio-pill">${items.filter((x) => x.status === "done").length}/${items.length}</span>
                  </div>
                  ${
                    items.length
                      ? items
                          .map((it) => {
                            const tPill = it.time ? `<span class="studio-block-time-pill">${escapeHtml(it.time)}</span>` : "";
                            const pTag = it.isFarm && it.phoneName ? `<span class="studio-week-phone-tag">${escapeHtml(it.phoneName.replace("Móvil ", "M"))}</span>` : "";
                            const weekAccts = (it.accounts || []).map((aid) => acctById.get(aid)?.handle).filter(Boolean).join(", ");
                            const weekText = [it.title, it.isFarm || !it.title ? weekAccts : ""].filter(Boolean).join(" · ");
                            return `<button type="button" class="studio-week-item-btn ${it.status === "done" ? "is-done" : ""}" data-studio-jump="${wd.iso}" data-studio-jump-block="${escapeHtml(it.id)}">${tPill}${pTag}${getStudioTaskActionIconHtml(it)}${escapeHtml(weekText)}</button>`;
                          })
                          .join("")
                      : `<span class="words-hint">Sin tareas</span>`
                  }
                </div>
              `;
            })
            .join("")}
        </div>
      `
      : studioState.activeNav === "cuentas"
        ? `
        <div class="studio-main-top">
          <div>
            <h2 class="studio-greet-title">Seguimiento de cuentas</h2>
            <p class="studio-greet-sub">Estado diario de tus ${allTrackedAccounts.length} cuentas (PC, Móvil 0 y Móviles 1–3).</p>
          </div>
        </div>
        ${renderAccountsTrackerCard(true)}
      `
        : studioState.activeNav === "publicaciones"
          ? `
        <div class="studio-main-top">
          <div>
            <h2 class="studio-greet-title">Publicaciones</h2>
            <p class="studio-greet-sub">${activePubAccts.length} cuentas activas · ${pubDoneSlots}/${pubTotalSlots} posts hoy.</p>
          </div>
        </div>
        ${renderPublicationsAccountsCard()}
      `
          : `
        <div class="studio-main-top">
          <div>
            <h2 class="studio-greet-title">${escapeHtml(dateInfo.heading)}</h2>
            <p class="studio-greet-sub">${dayNonUploadDone} de ${dayNonUploadBlocks.length} tareas completadas</p>
          </div>
          <div class="studio-top-actions">
            <button type="button" class="btn-secondary btn-sm" id="studioJumpTodayBtn">Hoy</button>
          </div>
        </div>

        <section class="studio-card studio-tasks-card">
          <div class="studio-card-head-row" style="margin-bottom:12px;">
            <div>
              <span class="studio-bento-kicker">TAREAS</span>
              <h3 class="studio-card-title" style="margin-bottom:0;">${escapeHtml(dateInfo.tasksTitle)}</h3>
            </div>
            <span class="studio-pill">${dayNonUploadDone}/${dayNonUploadBlocks.length}</span>
          </div>
          <div class="studio-blocks-list">${renderTasksRowsHtml(dayNonUploadBlocks)}</div>
        </section>

        ${renderPublicationsAccountsCard()}

        ${renderAccountsTrackerCard(false)}
      `;

  const shouldAnimateMain = studioAnimateTransition;
  studioAnimateTransition = false;
  const newPieceSelectOpts = allPieces
    .map((pc) => `<option value="${escapeHtml(pc.id)}">${escapeHtml(pc.icon || "🎬")} ${escapeHtml(pc.title)}</option>`)
    .join("");
  const rrssGroups = [
    { key: "youtube", label: "YouTube" },
    { key: "tiktok", label: "TikTok" },
    { key: "instagram", label: "Instagram" },
  ];
  const newAcctChecksHtml = rrssGroups
    .map((grp) => {
      const grpRows = (farmAccountsState?.rows || []).filter((r) => r.platform === grp.key);
      if (!grpRows.length) return "";
      const itemsHtml = grpRows
        .map(
          (r) =>
            `<label class="studio-new-acct-opt"><input type="checkbox" class="studio-new-acct-chk" value="${escapeHtml(r.id)}" />${FARM_ICONS[r.platform] || ""}${getAccountPfpHtml(r)}<span>${escapeHtml(r.handle)}</span></label>`
        )
        .join("");
      return `
        <div class="studio-new-rrss-group">
          <div class="studio-new-rrss-head">${FARM_ICONS[grp.key] || ""}<span>${grp.label}</span></div>
          <div class="studio-new-rrss-list">${itemsHtml}</div>
        </div>
      `;
    })
    .join("");

  root.innerHTML = `
    <div class="studio-layout">
      <aside class="studio-sidebar">
        <div class="studio-brand">
          <span class="studio-brand-dot" aria-hidden="true"></span>
          <span>Panel</span>
        </div>

        <div class="studio-sidebar-week">
          <div class="studio-sidebar-week-head">
            <span class="studio-bento-kicker">SEMANA</span>
            <div class="studio-sidebar-week-metrics">
              <span class="studio-sidebar-week-num"><strong>${weekDone}</strong>/${weekPlanned}</span>
              <span class="studio-kpi-badge">${weekPct}%</span>
            </div>
          </div>
          <div class="studio-bars-chart is-compact">${weekBarsHtml}</div>
        </div>

        <div class="studio-sidebar-cal">
          <div class="studio-cal-head">
            <button type="button" class="studio-cal-nav" id="studioPrevMonth" aria-label="Mes anterior">‹</button>
            <span class="studio-cal-month">${monthsEs[mo]} ${yr}</span>
            <button type="button" class="studio-cal-nav" id="studioNextMonth" aria-label="Mes siguiente">›</button>
          </div>
          <div class="studio-cal-grid">
            <span class="studio-cal-dow">L</span><span class="studio-cal-dow">M</span><span class="studio-cal-dow">X</span>
            <span class="studio-cal-dow">J</span><span class="studio-cal-dow">V</span><span class="studio-cal-dow">S</span><span class="studio-cal-dow">D</span>
            ${calCells.join("")}
          </div>
          <button type="button" class="studio-add-btn" id="studioToggleAddBtn">+ Añadir tarea</button>
          ${
            studioState.addingBlock
              ? `
                <div class="studio-add-form">
                  <input type="text" id="studioNewTitle" class="mini-context-input" placeholder="Título de la tarea..." style="margin-top:0;" />
                  <input type="time" id="studioNewTime" class="mini-context-input" title="Hora opcional" style="margin-top:0;" />
                  <select id="studioNewType" class="select-input">
                    <option value="Crear">⭐ Crear</option>
                    <option value="Subir">⬆ Subir</option>
                    <option value="Calentar">🔥 Calentar</option>
                    <option value="Editar">Pr Editar</option>
                    <option value="Redactar">✍️ Redactar</option>
                    <option value="Otro" selected>◇ Otro</option>
                  </select>
                  <select id="studioNewPiece" class="select-input">
                    <option value="">Sin pieza vinculada</option>
                    <option value="__new__">＋ Añadir nueva pieza...</option>
                    ${newPieceSelectOpts}
                  </select>
                  <div id="studioNewPieceBox" class="studio-new-piece-box" hidden>
                    <input type="text" id="studioNewPieceName" class="mini-context-input" placeholder="Nombre de la pieza (opcional: usa el título)" style="margin-top:0;" />
                    <select id="studioNewPieceKindIcon" class="select-input">
                      <option value="🎬|Clip" selected>🎬 Clip</option>
                      <option value="🎞️|Reel">🎞️ Reel</option>
                      <option value="🖼️|Post">🖼️ Post</option>
                      <option value="⚡|Short">⚡ Short</option>
                      <option value="📹|Vídeo">📹 Vídeo</option>
                    </select>
                  </div>
                  <div class="studio-new-section-lbl">Cuentas</div>
                  <div class="studio-new-acct-picker" title="Cuentas vinculadas por red social">${newAcctChecksHtml}</div>
                  <button type="button" class="btn-primary btn-sm" id="studioSaveNewBlockBtn">Guardar tarea</button>
                </div>
              `
              : ""
          }
        </div>
      </aside>

      <div class="studio-main ${shouldAnimateMain ? "is-entering" : ""}">${mainContentHtml}</div>
    </div>
  `;

  root.querySelector("#studioJumpTodayBtn")?.addEventListener("click", () => {
    const now = new Date();
    const isoToday = getTodayLocalIso();
    studioState.selectedDate = isoToday;
    studioState.calYear = now.getFullYear();
    studioState.calMonth = now.getMonth();
    studioState.expandedTaskId = null;
    studioAnimateTransition = true;
    saveStudioState();
    renderStudioDashboard();
  });

  root.querySelectorAll("[data-studio-nav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      studioState.activeNav = btn.dataset.studioNav || "panel";
      studioAnimateTransition = true;
      saveStudioState();
      renderStudioDashboard();
    });
  });

  root.querySelectorAll("[data-studio-acct-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      studioState.accountFilter = btn.dataset.studioAcctFilter || "all";
      saveStudioState();
      renderStudioDashboard();
    });
  });

  root.querySelectorAll("[data-queue-open-task]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (studioState.editingPieceId) return;
      const tid = btn.dataset.queueOpenTask;
      studioState.expandedTaskId = tid;
      renderStudioDashboard();
      const targetRow = el.studioDashboardRoot?.querySelector(`[data-studio-toggle-task="${CSS.escape(tid)}"]`);
      targetRow?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });

  root.querySelectorAll("[data-piece-edit-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      studioState.editingPieceId = btn.dataset.pieceEditId;
      renderStudioDashboard();
      const inp = root.querySelector(`[data-piece-rename-id="${CSS.escape(studioState.editingPieceId)}"]`);
      inp?.focus();
      inp?.select?.();
    });
  });

  root.querySelectorAll("[data-piece-rename-id]").forEach((inp) => {
    inp.addEventListener("click", (e) => e.stopPropagation());
    const commitPieceName = () => {
      const pid = inp.dataset.pieceRenameId;
      const nextName = (inp.value || "").trim();
      studioState.editingPieceId = null;
      if (nextName) {
        const piece = (studioState.pieces || []).find((pc) => pc.id === pid);
        if (piece) piece.title = nextName;
        saveStudioState();
      }
      renderStudioDashboard();
    };
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        commitPieceName();
      } else if (e.key === "Escape") {
        studioState.editingPieceId = null;
        renderStudioDashboard();
      }
    });
    inp.addEventListener("blur", commitPieceName);
  });

  root.querySelector("#studioToggleAddPieceBtn")?.addEventListener("click", () => {
    studioState.addingPiece = !studioState.addingPiece;
    renderStudioDashboard();
  });

  root.querySelector("#studioSaveNewPieceBtn")?.addEventListener("click", () => {
    const pTitle = (root.querySelector("#studioPieceTitle")?.value || "").trim();
    if (!pTitle) return;
    const rawKind = root.querySelector("#studioPieceKindIcon")?.value || "🎬|Clip";
    const [pIcon, pKind] = rawKind.split("|");
    const autoTask = Boolean(root.querySelector("#studioPieceAutoTask")?.checked);
    const pieceId = `p_${Date.now()}`;
    if (!Array.isArray(studioState.pieces)) studioState.pieces = [];
    studioState.pieces.push({ id: pieceId, title: pTitle, kind: pKind || "Pieza", icon: pIcon || "🎬" });
    if (autoTask) {
      const tid = `b_${Date.now() + 1}`;
      studioState.blocks.push({
        id: tid,
        date: studioState.selectedDate,
        time: "",
        title: pTitle,
        subtitle: "",
        notes: "",
        status: "pending",
        type: "Subir",
        pieceId,
        accounts: [],
      });
      studioState.expandedTaskId = tid;
    }
    studioState.addingPiece = false;
    saveStudioState();
    renderFarmWorkspace();
    renderStudioDashboard();
  });

  root.querySelectorAll("[data-acct-post-source]").forEach((chk) => {
    chk.addEventListener("change", () => {
      const keys = chk.dataset.acctPostKeys ? chk.dataset.acctPostKeys.split(",").filter(Boolean) : [];
      toggleStudioTaskDone({
        source: chk.dataset.acctPostSource,
        id: chk.dataset.acctPostId,
        recId: chk.dataset.acctPostRec,
        date: chk.dataset.acctPostDate,
        phoneId: chk.dataset.acctPostPhone,
        keys,
      }, chk.checked);
    });
  });

  root.querySelectorAll("[data-studio-day]").forEach((btn) => {
    btn.addEventListener("click", () => {
      studioState.selectedDate = btn.dataset.studioDay;
      studioState.addingBlock = false;
      studioState.expandedTaskId = null;
      studioAnimateTransition = true;
      saveStudioState();
      renderStudioDashboard();
    });
  });

  root.querySelectorAll("[data-studio-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      studioState.selectedDate = btn.dataset.studioJump;
      studioState.expandedTaskId = btn.dataset.studioJumpBlock || null;
      studioState.activeNav = "panel";
      studioAnimateTransition = true;
      saveStudioState();
      renderStudioDashboard();
    });
  });

  // Stop click propagation inside checkboxes & editable inputs/controls
  root.querySelectorAll("[data-stop-toggle]").forEach((node) => {
    node.addEventListener("click", (e) => e.stopPropagation());
  });

  bindInlineTimePillEditors(root, () => renderStudioDashboard());

  // Expand / collapse 1-line task row when clicking outside checkbox
  root.querySelectorAll("[data-studio-toggle-task]").forEach((row) => {
    row.addEventListener("click", () => {
      const tid = row.dataset.studioToggleTask;
      studioState.inlineTitleTaskId = null;
      studioState.inlinePieceTaskId = null;
      studioState.inlineAcctsTaskId = null;
      studioState.drawerNewPieceTaskId = null;
      studioState.expandedTaskId = studioState.expandedTaskId === tid ? null : tid;
      renderStudioDashboard();
    });
  });

  root.querySelectorAll("[data-open-inline-title]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      studioState.inlineTitleTaskId = btn.dataset.openInlineTitle;
      studioState.inlinePieceTaskId = null;
      studioState.inlineAcctsTaskId = null;
      renderStudioDashboard();
      const inp = root.querySelector("[data-inline-title-input]");
      inp?.focus();
      inp?.select?.();
    });
  });

  root.querySelectorAll("[data-open-inline-piece]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      studioState.inlinePieceTaskId = btn.dataset.openInlinePiece;
      studioState.inlineTitleTaskId = null;
      studioState.inlineAcctsTaskId = null;
      renderStudioDashboard();
      root.querySelector("[data-inline-piece-select]")?.focus();
    });
  });

  root.querySelectorAll("[data-inline-piece-select]").forEach((sel) => {
    sel.addEventListener("blur", () => {
      setTimeout(() => {
        if (studioState.inlinePieceTaskId && !studioState.drawerNewPieceTaskId) {
          studioState.inlinePieceTaskId = null;
          renderStudioDashboard();
        }
      }, 120);
    });
  });

  root.querySelectorAll("[data-open-inline-accts]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const tid = btn.dataset.openInlineAccts;
      studioState.inlineAcctsTaskId = studioState.inlineAcctsTaskId === tid ? null : tid;
      studioState.inlineTitleTaskId = null;
      studioState.inlinePieceTaskId = null;
      renderStudioDashboard();
    });
  });

  root.querySelectorAll(".studio-inline-acct-chk").forEach((chk) => {
    chk.addEventListener("change", () => {
      const tid = chk.dataset.acctTaskId;
      const src = chk.dataset.acctTaskSource;
      const recId = chk.dataset.acctTaskRec || "";
      const acctId = chk.value;
      const checked = chk.checked;

      const updateArr = (arr) => {
        const set = new Set(Array.isArray(arr) ? arr : []);
        if (checked) set.add(acctId);
        else set.delete(acctId);
        return Array.from(set);
      };

      if (src === "block") {
        const blk = (studioState.blocks || []).find((x) => x.id === tid);
        if (blk) blk.accounts = updateArr(blk.accounts);
      } else if (src === "recurring") {
        if (!studioState.recurringOccurrences) studioState.recurringOccurrences = {};
        const prev = studioState.recurringOccurrences[tid] || {};
        const tpl = (studioState.recurringTemplates || []).find((x) => x.id === recId);
        const base = Array.isArray(prev.accounts) ? prev.accounts : (tpl?.accounts || []);
        studioState.recurringOccurrences[tid] = { ...prev, accounts: updateArr(base) };
      } else if (src === "farm") {
        if (!studioState.farmTaskOverrides) studioState.farmTaskOverrides = {};
        const prev = studioState.farmTaskOverrides[tid] || {};
        const curTask = getFarmStudioBlocksForDate(studioState.selectedDate).find((x) => x.id === tid);
        const base = Array.isArray(prev.accounts) ? prev.accounts : (curTask?.accounts || []);
        studioState.farmTaskOverrides[tid] = { ...prev, accounts: updateArr(base) };
      }
      saveStudioState();
      renderFarmWorkspace();
      renderStudioDashboard();
    });
  });

  // Single-checkbox task toggle (manual, recurring, or 1-key Farm)
  root.querySelectorAll("[data-task-chk-source]").forEach((chk) => {
    chk.addEventListener("change", () => {
      const keys = chk.dataset.taskChkKeys ? chk.dataset.taskChkKeys.split(",").filter(Boolean) : [];
      toggleStudioTaskDone({
        source: chk.dataset.taskChkSource,
        id: chk.dataset.taskChkId,
        recId: chk.dataset.taskChkRec,
        date: chk.dataset.taskChkDate,
        phoneId: chk.dataset.taskChkPhone,
        keys,
      }, chk.checked);
    });
  });

  // Multi-piece Farm task inline piece checkboxes
  root.querySelectorAll("[data-task-farm-key]").forEach((chk) => {
    chk.addEventListener("change", () => {
      const phone = (farmState.phones || []).find((p) => p.id === chk.dataset.taskFarmPhone);
      if (!phone) return;
      if (!phone.checked || typeof phone.checked !== "object") phone.checked = {};
      phone.checked[chk.dataset.taskFarmKey] = chk.checked;
      renderFarmWorkspace();
      saveFarmState();
    });
  });

  // Inline editing inside expanded task drawer (saves live without stealing focus!)
  const applyTaskFieldUpdate = (node, rerenderAfter) => {
    const field = node.dataset.taskEditField;
    const source = node.dataset.taskEditSource;
    const id = node.dataset.taskEditId;
    const date = node.dataset.taskEditDate;
    const pieceIdHint = node.dataset.taskEditPiece || "";
    const val = field === "title" || field === "subtitle" || field === "notes" ? node.value : (node.value || "").trim();

    if (field === "pieceId" && val === "__new__") {
      studioState.inlinePieceTaskId = null;
      studioState.drawerNewPieceTaskId = id;
      renderStudioDashboard();
      const dInp = root.querySelector("#drawerNewPieceInput");
      dInp?.focus();
      dInp?.select?.();
      return;
    }
    if (field === "pieceId") {
      studioState.inlinePieceTaskId = null;
    }
    if (field === "title" && rerenderAfter) {
      studioState.inlineTitleTaskId = null;
    }

    let resolvedPieceId = pieceIdHint;
    if (source === "block") {
      const blk = (studioState.blocks || []).find((x) => x.id === id);
      if (!blk) return;
      blk[field] = val;
      if (!resolvedPieceId && blk.pieceId) resolvedPieceId = blk.pieceId;
    } else if (source === "recurring") {
      if (!studioState.recurringOccurrences || typeof studioState.recurringOccurrences !== "object") {
        studioState.recurringOccurrences = {};
      }
      const prev = studioState.recurringOccurrences[id] || {};
      studioState.recurringOccurrences[id] = { ...prev, [field]: val };
      const recId = node.dataset.taskEditRec || "";
      const tpl = (studioState.recurringTemplates || []).find((x) => x.id === recId);
      if (!resolvedPieceId) resolvedPieceId = prev.pieceId || tpl?.pieceId || "";
    } else if (source === "farm") {
      if (!studioState.farmTaskOverrides || typeof studioState.farmTaskOverrides !== "object") {
        studioState.farmTaskOverrides = {};
      }
      const prev = studioState.farmTaskOverrides[id] || {};
      studioState.farmTaskOverrides[id] = { ...prev, [field]: val };
      if (!resolvedPieceId && prev.pieceId) resolvedPieceId = prev.pieceId;
    }

    if (field === "notes" && resolvedPieceId) {
      const piece = (studioState.pieces || []).find((pc) => pc.id === resolvedPieceId);
      if (piece) piece.notes = val;
    }

    if (field === "title") {
      const titleEl = root.querySelector(`[data-title-for="${CSS.escape(id)}"]`);
      if (titleEl) {
        const countNode = titleEl.querySelector(".studio-task-count");
        titleEl.textContent = val;
        if (countNode) titleEl.appendChild(countNode);
      }
    }
    saveStudioState();
    if (rerenderAfter) {
      renderFarmWorkspace();
      renderStudioDashboard();
    }
  };

  root.querySelectorAll("[data-task-edit-field]").forEach((node) => {
    if (node.tagName === "TEXTAREA") {
      node.addEventListener("input", () => applyTaskFieldUpdate(node, false));
      node.addEventListener("change", () => applyTaskFieldUpdate(node, false));
    } else if (node.tagName === "INPUT" && node.type === "text") {
      node.addEventListener("input", () => applyTaskFieldUpdate(node, false));
      node.addEventListener("change", () => applyTaskFieldUpdate(node, true));
      node.addEventListener("blur", () => {
        if (node.dataset.inlineTitleInput) {
          studioState.inlineTitleTaskId = null;
          renderStudioDashboard();
        }
      });
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          applyTaskFieldUpdate(node, true);
        } else if (e.key === "Escape" && node.dataset.inlineTitleInput) {
          e.preventDefault();
          studioState.inlineTitleTaskId = null;
          renderStudioDashboard();
        }
      });
    } else {
      node.addEventListener("change", () => applyTaskFieldUpdate(node, true));
    }
  });

  root.querySelectorAll("[data-task-clear-time]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.taskClearTime;
      const source = btn.dataset.taskSource;
      if (source === "block") {
        const blk = (studioState.blocks || []).find((x) => x.id === id);
        if (blk) blk.time = "";
      } else if (source === "recurring") {
        if (!studioState.recurringOccurrences) studioState.recurringOccurrences = {};
        const prev = studioState.recurringOccurrences[id] || {};
        studioState.recurringOccurrences[id] = { ...prev, time: "" };
      }
      saveStudioState();
      renderFarmWorkspace();
      renderStudioDashboard();
    });
  });

  root.querySelectorAll("[data-task-move-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const blk = (studioState.blocks || []).find((x) => x.id === btn.dataset.taskMoveId);
      if (!blk) return;
      const [y, m, d] = blk.date.split("-").map(Number);
      const dt = new Date(y, m - 1, d + 1);
      blk.date = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
      studioState.expandedTaskId = null;
      saveStudioState();
      renderFarmWorkspace();
      renderStudioDashboard();
    });
  });

  root.querySelectorAll("[data-task-del-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.taskDelId;
      const source = btn.dataset.taskDelSource;
      if (source === "block") {
        studioState.blocks = (studioState.blocks || []).filter((x) => x.id !== id);
      } else if (source === "recurring") {
        if (!studioState.recurringOccurrences) studioState.recurringOccurrences = {};
        const prev = studioState.recurringOccurrences[id] || {};
        studioState.recurringOccurrences[id] = { ...prev, deleted: true };
      } else if (source === "farm") {
        if (!studioState.farmTaskOverrides) studioState.farmTaskOverrides = {};
        const prev = studioState.farmTaskOverrides[id] || {};
        studioState.farmTaskOverrides[id] = { ...prev, deleted: true };
      }
      studioState.expandedTaskId = null;
      saveStudioState();
      renderFarmWorkspace();
      renderStudioDashboard();
    });
  });

  root.querySelectorAll("[data-task-go-farm]").forEach((btn) => {
    btn.addEventListener("click", () => {
      farmState.activePhoneId = btn.dataset.taskGoFarm;
      renderFarmWorkspace();
      saveFarmState();
      const farmTab = Array.from(el.navTabBtns || []).find((b) => b.dataset.workspace === "farm");
      farmTab?.click();
    });
  });

  root.querySelector("#studioPrevMonth")?.addEventListener("click", () => {
    studioState.calMonth -= 1;
    if (studioState.calMonth < 0) {
      studioState.calMonth = 11;
      studioState.calYear -= 1;
    }
    studioAnimateTransition = true;
    saveStudioState();
    renderStudioDashboard();
  });

  root.querySelector("#studioNextMonth")?.addEventListener("click", () => {
    studioState.calMonth += 1;
    if (studioState.calMonth > 11) {
      studioState.calMonth = 0;
      studioState.calYear += 1;
    }
    studioAnimateTransition = true;
    saveStudioState();
    renderStudioDashboard();
  });

  root.querySelector("#drawerNewPieceCancel")?.addEventListener("click", () => {
    studioState.drawerNewPieceTaskId = null;
    renderStudioDashboard();
  });

  const commitDrawerNewPiece = () => {
    const saveBtn = root.querySelector("[data-drawer-piece-save]");
    const inp = root.querySelector("#drawerNewPieceInput");
    if (!saveBtn || !inp) return;
    const tid = saveBtn.dataset.drawerPieceSave;
    const src = saveBtn.dataset.drawerPieceSource;
    const nextTitle = (inp.value || "").trim();
    studioState.drawerNewPieceTaskId = null;
    if (!nextTitle) {
      renderStudioDashboard();
      return;
    }
    if (!Array.isArray(studioState.pieces)) studioState.pieces = [];
    const newPid = `p_${Date.now()}`;
    studioState.pieces.push({ id: newPid, title: nextTitle, kind: "Clip", icon: "🎬", notes: "" });
    if (src === "block") {
      const blk = (studioState.blocks || []).find((x) => x.id === tid);
      if (blk) blk.pieceId = newPid;
    } else if (src === "recurring") {
      if (!studioState.recurringOccurrences) studioState.recurringOccurrences = {};
      studioState.recurringOccurrences[tid] = { ...(studioState.recurringOccurrences[tid] || {}), pieceId: newPid };
    } else if (src === "farm") {
      if (!studioState.farmTaskOverrides) studioState.farmTaskOverrides = {};
      studioState.farmTaskOverrides[tid] = { ...(studioState.farmTaskOverrides[tid] || {}), pieceId: newPid };
    }
    saveStudioState();
    renderFarmWorkspace();
    renderStudioDashboard();
  };

  root.querySelector("[data-drawer-piece-save]")?.addEventListener("click", commitDrawerNewPiece);
  root.querySelector("#drawerNewPieceInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      commitDrawerNewPiece();
    } else if (e.key === "Escape") {
      studioState.drawerNewPieceTaskId = null;
      renderStudioDashboard();
    }
  });

  root.querySelector("#studioToggleAddBtn")?.addEventListener("click", () => {
    studioState.addingBlock = !studioState.addingBlock;
    renderStudioDashboard();
  });

  const newPieceSel = root.querySelector("#studioNewPiece");
  const newPieceBox = root.querySelector("#studioNewPieceBox");
  const newPieceNameInp = root.querySelector("#studioNewPieceName");
  const newTitleInp = root.querySelector("#studioNewTitle");

  newPieceSel?.addEventListener("change", () => {
    const isNew = newPieceSel.value === "__new__";
    if (newPieceBox) newPieceBox.hidden = !isNew;
    if (isNew) {
      if (newPieceNameInp && !newPieceNameInp.value.trim() && newTitleInp?.value.trim()) {
        newPieceNameInp.value = newTitleInp.value.trim();
      }
      newPieceNameInp?.focus();
    }
  });

  const saveNewStudioBlock = () => {
    const titleInp = root.querySelector("#studioNewTitle");
    const timeInp = root.querySelector("#studioNewTime");
    const typeSel = root.querySelector("#studioNewType");
    const pieceSel = root.querySelector("#studioNewPiece");
    const pieceNameInp = root.querySelector("#studioNewPieceName");
    const pieceKindSel = root.querySelector("#studioNewPieceKindIcon");
    const selectedAccts = Array.from(root.querySelectorAll(".studio-new-acct-chk:checked")).map((c) => c.value);

    const rawTitle = (titleInp?.value || "").trim();
    const rawPieceName = (pieceNameInp?.value || "").trim();
    const chosenCat = typeSel?.value || "Otro";

    let finalPieceId = pieceSel?.value || "";
    if (!Array.isArray(studioState.pieces)) studioState.pieces = [];
    if (!Array.isArray(studioState.blocks)) studioState.blocks = [];

    if (finalPieceId === "__new__") {
      const pieceTitle = rawPieceName || rawTitle || "Nueva pieza";
      const [icon, kind] = (pieceKindSel?.value || "🎬|Clip").split("|");
      const newPid = `p_${Date.now()}`;
      studioState.pieces.push({
        id: newPid,
        title: pieceTitle,
        kind: kind || "Pieza",
        icon: icon || "🎬",
        notes: "",
      });
      finalPieceId = newPid;
    }

    const linkedPiece = finalPieceId ? studioState.pieces.find((pc) => pc.id === finalPieceId) : null;
    const finalTitle = rawTitle || rawPieceName || linkedPiece?.title || chosenCat;
    const time = (timeInp?.value || "").trim();
    const id = `b_${Date.now() + 1}`;
    studioState.blocks.push({
      id,
      date: studioState.selectedDate,
      time,
      title: finalTitle,
      subtitle: time ? `${chosenCat} · ${time}` : "Sin hora fija",
      notes: "",
      status: "pending",
      type: chosenCat,
      pieceId: finalPieceId,
      accounts: selectedAccts,
    });
    studioState.expandedTaskId = id;
    studioState.addingBlock = false;
    saveStudioState();
    renderFarmWorkspace();
    renderStudioDashboard();
  };

  root.querySelector("#studioSaveNewBlockBtn")?.addEventListener("click", saveNewStudioBlock);
  [newTitleInp, newPieceNameInp].forEach((inp) => {
    inp?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        saveNewStudioBlock();
      }
    });
  });
}

function collectUiPrefs() {
  const wmChecked = {};
  document.querySelectorAll(".style-checkbox").forEach((c) => {
    wmChecked[c.value] = Boolean(c.checked);
  });
  return {
    activeWorkspace: state.activeWorkspace || "studio",
    lastJobId: state.currentJobId || null,
    lastPiezaJobId: state.piezaJobId || null,
    videoUrl: el.videoUrl?.value || "",
    targetDuration: el.targetDuration?.value || "15",
    maxClips: el.maxClips?.value || "4",
    whisperModel: document.getElementById("whisperModel")?.value || "large-v3",
    language: document.getElementById("language")?.value || "auto",
    preferSpanishAudio: Boolean(document.getElementById("preferSpanishAudio")?.checked ?? true),
    whisperPrompt: document.getElementById("whisperPrompt")?.value || "",
    subtitleStyle: el.subtitleStyle?.value || "hormozi",
    subtitleFont: el.subtitleFont?.value || "Montserrat-ExtraBold",
    burnSubtitles: Boolean(el.burnSubtitles?.checked ?? true),
    smartReframe: Boolean(document.getElementById("smartReframe")?.checked ?? true),
    useGeminiPrompt: Boolean(el.useGeminiPrompt?.checked ?? true),
    useNvenc: Boolean(el.useNvenc?.checked ?? true),
    alterPerceptual: Boolean(el.alterPerceptual?.checked),
    derivedWmEnabled: Boolean(el.derivedWmEnabled?.checked),
    wmPlatform: state.wmPlatform || "youtube",
    derivedWmChannel: el.derivedWmChannel?.value || "",
    selectedStyles: wmChecked,
    styleOptions: getStyleOptionsMap(),
    piezaAspect: state.piezaAspect || "9:16",
    piezaSmartReframe: Boolean(el.piezaSmartReframe?.checked ?? true),
    piezaSubtitles: Boolean(el.piezaSubtitles?.checked ?? true),
    piezaSubtitleStyle: el.piezaSubtitleStyle?.value || "hormozi",
    piezaSubtitleFont: el.piezaSubtitleFont?.value || "Montserrat",
    piezaHighlightColor: el.piezaHighlightColor?.value || "#22d3ee",
    piezaBrolls: Boolean(el.piezaBrolls?.checked ?? true),
    piezaCardTemplate: el.piezaCardTemplate?.value || "counter",
    piezaCardMode: el.piezaCardMode?.value || "auto",
    piezaZoom: Boolean(el.piezaZoom?.checked ?? true),
    piezaZoomIntensity: el.piezaZoomIntensity?.value || "medium",
    piezaZoomFrequency: el.piezaZoomFrequency?.value || "medium",
    piezaProgressBar: Boolean(el.piezaProgressBar?.checked ?? true),
    piezaHook: Boolean(el.piezaHook?.checked ?? true),
    piezaHookText: el.piezaHookText?.value || "",
    piezaLowerThird: Boolean(el.piezaLowerThird?.checked ?? true),
    piezaLowerThirdTitle: el.piezaLowerThirdTitle?.value || "@tu_cuenta",
    piezaLowerThirdSubtitle: el.piezaLowerThirdSubtitle?.value || "Estrategia y Análisis",
    piezaNotesInput: el.piezaNotesInput?.value || "",
    piezaWhisperModel: el.piezaWhisperModel?.value || "medium",
    piezaLanguage: el.piezaLanguage?.value || "auto",
  };
}

function saveUiPrefs(immediate = false) {
  pushServerState("ui_prefs", collectUiPrefs(), immediate);
}

function applyUiPrefs(prefs) {
  if (!prefs || typeof prefs !== "object") return;
  const setVal = (node, val) => {
    if (node && val !== undefined && val !== null) node.value = String(val);
  };
  const setChk = (node, val) => {
    if (node && typeof val === "boolean") node.checked = val;
  };

  setVal(el.videoUrl, prefs.videoUrl);
  setVal(document.getElementById("whisperModel"), prefs.whisperModel);
  setVal(document.getElementById("language"), prefs.language);
  setChk(document.getElementById("preferSpanishAudio"), prefs.preferSpanishAudio);
  setVal(document.getElementById("whisperPrompt"), prefs.whisperPrompt);
  setVal(el.subtitleStyle, prefs.subtitleStyle);
  setVal(el.subtitleFont, prefs.subtitleFont);
  setChk(el.burnSubtitles, prefs.burnSubtitles);
  setChk(document.getElementById("smartReframe"), prefs.smartReframe);
  setChk(el.useGeminiPrompt, prefs.useGeminiPrompt);
  setChk(el.useNvenc, prefs.useNvenc);
  setChk(el.alterPerceptual, prefs.alterPerceptual);
  if (prefs.wmPlatform) {
    setDerivedWmPlatform(prefs.wmPlatform);
    state.wmUserEditedPlatform = true;
  }
  if (prefs.derivedWmChannel) {
    setVal(el.derivedWmChannel, prefs.derivedWmChannel);
    state.wmUserEditedChannel = true;
  }

  if (prefs.selectedStyles && typeof prefs.selectedStyles === "object") {
    document.querySelectorAll(".style-checkbox").forEach((c) => {
      if (c.value in prefs.selectedStyles) c.checked = Boolean(prefs.selectedStyles[c.value]);
    });
  }
  if (prefs.styleOptions && typeof prefs.styleOptions === "object") {
    document.querySelectorAll(".style-feature-chk").forEach((chk) => {
      const sid = chk.dataset.styleId;
      const fkey = chk.dataset.featureKey;
      if (prefs.styleOptions[sid] && typeof prefs.styleOptions[sid][fkey] === "boolean") {
        chk.checked = prefs.styleOptions[sid][fkey];
      }
    });
    el.derivativeStylesGrid?.querySelectorAll("[data-feature-count]").forEach((cnt) => {
      const sid = cnt.dataset.featureCount;
      const all = el.derivativeStylesGrid.querySelectorAll(`.style-feature-chk[data-style-id="${sid}"]`);
      const active = Array.from(all).filter((c) => c.checked).length;
      cnt.textContent = `${active}/${all.length}`;
    });
    syncWmMasterCheckbox();
  }
  if (typeof prefs.derivedWmEnabled === "boolean" && el.derivedWmEnabled) {
    el.derivedWmEnabled.checked = prefs.derivedWmEnabled;
  }

  if (prefs.piezaAspect && el.piezaAspectGroup) {
    state.piezaAspect = prefs.piezaAspect;
    el.piezaAspectGroup.querySelectorAll("[data-aspect]").forEach((b) => {
      b.classList.toggle("active", b.dataset.aspect === prefs.piezaAspect);
    });
  }
  setChk(el.piezaSmartReframe, prefs.piezaSmartReframe);
  setChk(el.piezaSubtitles, prefs.piezaSubtitles);
  setVal(el.piezaSubtitleStyle, prefs.piezaSubtitleStyle);
  setVal(el.piezaSubtitleFont, prefs.piezaSubtitleFont);
  setVal(el.piezaHighlightColor, prefs.piezaHighlightColor);
  setChk(el.piezaBrolls, prefs.piezaBrolls);
  setVal(el.piezaCardTemplate, prefs.piezaCardTemplate);
  setVal(el.piezaCardMode, prefs.piezaCardMode);
  setChk(el.piezaZoom, prefs.piezaZoom);
  setVal(el.piezaZoomIntensity, prefs.piezaZoomIntensity);
  setVal(el.piezaZoomFrequency, prefs.piezaZoomFrequency);
  setChk(el.piezaProgressBar, prefs.piezaProgressBar);
  setChk(el.piezaHook, prefs.piezaHook);
  setVal(el.piezaHookText, prefs.piezaHookText);
  setChk(el.piezaLowerThird, prefs.piezaLowerThird);
  setVal(el.piezaLowerThirdTitle, prefs.piezaLowerThirdTitle);
  setVal(el.piezaLowerThirdSubtitle, prefs.piezaLowerThirdSubtitle);
  setVal(el.piezaNotesInput, prefs.piezaNotesInput);
  setVal(el.piezaWhisperModel, prefs.piezaWhisperModel);
  setVal(el.piezaLanguage, prefs.piezaLanguage);

  if (prefs.activeWorkspace) {
    const btn = Array.from(el.navTabBtns).find((b) => b.dataset.workspace === prefs.activeWorkspace);
    if (btn) btn.click();
  }
}

async function restorePersistedJobs(prefs) {
  try {
    let clipJobId = prefs?.lastJobId || null;
    if (!clipJobId) {
      const listRes = await fetch("/api/jobs");
      if (listRes.ok) {
        const list = await listRes.json();
        if (Array.isArray(list) && list.length > 0) clipJobId = list[0].job_id;
      }
    }
    if (clipJobId) {
      const r = await fetch(`/api/jobs/${encodeURIComponent(clipJobId)}`);
      if (r.ok) {
        const job = await r.json();
        state.currentJobId = job.job_id;
        renderJobProgress(job);
        if (job.status === "queued" || job.status === "processing") {
          el.progressPanel.hidden = false;
          pollJob(job.job_id);
        } else if (job.status === "awaiting_gemini") {
          el.progressPanel.hidden = false;
        } else if (job.status === "completed") {
          el.progressPanel.hidden = false;
          if (job.derived_status === "queued" || job.derived_status === "processing") {
            el.derivedProgress.hidden = false;
            pollDerivatives(job.job_id);
          }
        }
      }
    }
  } catch {}

  try {
    let pJobId = prefs?.lastPiezaJobId || null;
    if (!pJobId) {
      const pListRes = await fetch("/api/pieza/jobs");
      if (pListRes.ok) {
        const plist = await pListRes.json();
        if (Array.isArray(plist) && plist.length > 0) pJobId = plist[0].job_id;
      }
    }
    if (pJobId) {
      const pr = await fetch(`/api/pieza/jobs/${encodeURIComponent(pJobId)}`);
      if (pr.ok) {
        const pdata = await pr.json();
        state.piezaJobId = pdata.job_id;
        if (Array.isArray(pdata.subtitles) && pdata.subtitles.length > 0) {
          renderPiezaSubsEditor(pdata.subtitles);
        }
        if (pdata.status === "completed" && pdata.video_url) {
          const sum = pdata.events_summary;
          if (el.piezaPreviewVideo) {
            el.piezaPreviewVideo.src = pdata.video_url;
            el.piezaPreviewVideo.load();
          }
          if (el.piezaResultSection && el.piezaDownloadBtn) {
            el.piezaDownloadBtn.href = pdata.download_url || pdata.video_url;
            el.piezaResultMeta.textContent = sum
              ? `Salida ${sum.width}×${sum.height} (${sum.aspect}) · ${sum.duration}s`
              : "Render final disponible";
            el.piezaResultSection.hidden = false;
          }
          el.piezaStatus.textContent = pdata.message || "Última Pieza Completa restaurada.";
        } else if (pdata.status === "queued" || pdata.status === "processing") {
          pollPiezaJob(pdata.job_id);
        }
      }
    }
  } catch {}
}

async function bootstrapServerPersistence() {
  await loadSystemInfo();
  try {
    const res = await fetch("/api/state");
    const serverState = res.ok ? await res.json() : {};

    if (serverState.farm && typeof serverState.farm === "object") {
      localStorage.setItem(FARM_STORAGE_KEY, JSON.stringify(serverState.farm));
      farmState = loadFarmState();
      renderFarmWorkspace();
      renderStudioDashboard();
    } else {
      await fetch("/api/state/farm", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(farmState),
      });
    }

    if (serverState.farm_accounts && typeof serverState.farm_accounts === "object") {
      localStorage.setItem(FARM_ACCOUNTS_STORAGE_KEY, JSON.stringify(serverState.farm_accounts));
      farmAccountsState = loadFarmAccountsState();
      renderFarmAccounts();
      renderAccountsMuseum();
      renderFarmWorkspace();
      renderStudioDashboard();
      if (typeof renderDerivativeStyles === "function" && state?.derivativeStyles?.length) renderDerivativeStyles();
    } else {
      const byId = {};
      farmAccountsState.rows.forEach((r) => {
        byId[r.id] = {
          handle: r.handle,
          email: r.email,
          password: r.password,
          pfp: r.pfp || "",
          displayName: r.displayName || "",
          followers: r.followers || "",
          followersStatus: r.followersStatus || "",
        };
      });
      await fetch("/api/state/farm_accounts", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filter: farmAccountsState.filter, byId }),
      });
    }

    if (serverState.studio && typeof serverState.studio === "object") {
      localStorage.setItem(STUDIO_STORAGE_KEY, JSON.stringify(serverState.studio));
      studioState = loadStudioState();
      renderStudioDashboard();
      if ((serverState.studio.schemaVersion || 1) < 12) {
        await fetch("/api/state/studio", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(studioState),
        });
      }
    } else {
      await fetch("/api/state/studio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studioState),
      });
    }

    state.serverBootstrapped = true;
    lookupAccountsFollowers({ onlyMissing: true });
    if (serverState.ui_prefs) {
      applyUiPrefs(serverState.ui_prefs);
    }
    await restorePersistedJobs(serverState.ui_prefs);
  } catch {
    state.serverBootstrapped = true;
  }

  [el.workspaceClips, el.workspacePieza].forEach((ws) => {
    if (!ws) return;
    ws.addEventListener("change", () => saveUiPrefs());
    ws.addEventListener("input", () => saveUiPrefs());
  });
}

renderFarmWorkspace();
renderFarmWorkload();
renderFarmAccounts();
renderAccountsMuseum();
renderStudioDashboard();
renderPiecesVault();
refreshPiezasFiles();
bootstrapServerPersistence();

// ── Catálogo SQLite (D:\PIEZAS\contenido.db) ─────────────────────────────────
window.piezasDbState = window.piezasDbState || {
  open: false,
  loading: false,
  items: [],
  filters: { cuenta: "", plataforma: "", formato: "", estado: "", q: "" },
  creating: false,
  addingPubForId: null,
  editingId: null,
  carouselIdx: {},
};
var piezasDbState = window.piezasDbState;

async function fetchPiezasDbCatalog(silent = false) {
  if (!silent && !piezasDbState.items.length) {
    piezasDbState.loading = true;
    renderPiezasDbModal();
  }
  try {
    const params = new URLSearchParams();
    Object.entries(piezasDbState.filters).forEach(([k, v]) => {
      if (Array.isArray(v)) {
        if (v.length) params.set(k, v.join(","));
      } else if (v) {
        params.set(k, v);
      }
    });
    const res = await fetch(`/api/piezas-db?${params.toString()}`);
    const data = await res.json();
    piezasDbState.items = Array.isArray(data.items) ? data.items : [];
  } catch (err) {
    console.error("Error cargando catálogo BBDD:", err);
    piezasDbState.items = [];
  } finally {
    piezasDbState.loading = false;
    renderPiezasDbModal();
  }
}

function openPiezasDbModal() {
  piezasDbState.open = true;
  fetchPiezasDbCatalog();
}

function closePiezasDbModal() {
  piezasDbState.open = false;
  document.getElementById("piezasDbOverlay")?.remove();
  renderPiecesVault();
}

function _buildPzdbChipsHtml(pubs) {
  const platOrder = { instagram: 0, tiktok: 1, youtube: 2, facebook: 3 };
  const acctMap = new Map((farmAccountsState?.rows || []).map((a) => [`${a.platform}:${a.handle.toLowerCase()}`, a]));
  return (pubs || [])
    .filter((p) => p.cuenta)
    .sort((a, b) => {
      const pa = platOrder[(a.plataforma || "").toLowerCase()] ?? 9;
      const pb = platOrder[(b.plataforma || "").toLowerCase()] ?? 9;
      if (pa !== pb) return pa - pb;
      return String(a.cuenta || "").localeCompare(String(b.cuenta || ""), "es", { sensitivity: "base" });
    })
    .map(
      (p) => {
        const matchedAcc = acctMap.get(`${p.plataforma}:${String(p.cuenta).toLowerCase()}`);
        const pfpHtml = matchedAcc ? getAccountPfpHtml(matchedAcc) : `<span>${escapeHtml(p.cuenta)}</span>`;
        const statsTxt = p.views || p.likes ? ` ${p.views || 0}👁 ${p.likes || 0}❤` : "";
        const hoverTxt = p.url ? `${p.cuenta} · ${p.url}` : p.cuenta;
        return `
      <span class="pzdb-acct-chip ${p.url ? "has-url" : ""}" data-pzdb-chip-pub="${p.id}" data-pzdb-chip-url="${escapeHtml(p.url || "")}" title="${escapeHtml(hoverTxt)}">
        ${FARM_ICONS[p.plataforma] || ""}${pfpHtml}${statsTxt ? `<span class="pzdb-acct-name">${statsTxt}</span>` : ""}
        <button type="button" class="pzdb-acct-del" data-pzdb-del-pub="${p.id}" title="Quitar cuenta">×</button>
      </span>`;
      }
    )
    .join("");
}

function renderPiezasDbModal() {
  if (!piezasDbState.open) return;
  let ov = document.getElementById("piezasDbOverlay");
  if (!ov) {
    ov = document.createElement("div");
    ov.id = "piezasDbOverlay";
    ov.className = "pzdb-overlay";
    document.body.appendChild(ov);
  }
  const prevScroll = ov.querySelector(".pzdb-feed")?.scrollTop || 0;

  const f = piezasDbState.filters;
  const itemsHtml = piezasDbState.loading
    ? `<div class="pzdb-empty">Cargando catálogo de D:\\PIEZAS\\contenido.db…</div>`
    : !piezasDbState.items.length
      ? `<div class="pzdb-empty">No hay piezas registradas con esos filtros.</div>`
      : `<div class="pzdb-table-wrap"><table class="pzdb-table">
           <thead>
             <tr>
               <th>Preview</th>
               <th>Fecha</th>
               <th>Nombre</th>
               <th>Formato</th>
               <th>Cuentas</th>
               <th>Estado</th>
             </tr>
           </thead>
           <tbody>
             ${piezasDbState.items
               .map((item) => {
                 const mediaFiles = item.archivos || [];
                 let previewHtml = `<span class="pzdb-no-media">—</span>`;
                 if (item.formato === "video" && item.archivo_principal) {
                   const thumbUrl = item.miniatura
                     ? `/api/piezas-db/media/${encodeURIComponent(item.id)}/${encodeURIComponent(item.miniatura)}`
                     : `/api/piezas-db/thumb/${encodeURIComponent(item.id)}?v=${encodeURIComponent(item.archivo_principal)}`;
                   previewHtml = `<img class="pzdb-td-media" src="${thumbUrl}" alt="${escapeHtml(item.titulo || item.id)}" loading="lazy" />`;
                 } else if (mediaFiles.length) {
                   const cIdx = Math.max(0, Math.min(mediaFiles.length - 1, piezasDbState.carouselIdx[item.id] || 0));
                   const imgUrl = `/api/piezas-db/media/${encodeURIComponent(item.id)}/${encodeURIComponent(mediaFiles[cIdx])}`;
                   const navHtml =
                     mediaFiles.length > 1
                       ? `<div class="pzdb-car-nav">
                            <button type="button" data-pzdb-car-prev="${escapeHtml(item.id)}">‹</button>
                            <span>${cIdx + 1}/${mediaFiles.length}</span>
                            <button type="button" data-pzdb-car-next="${escapeHtml(item.id)}">›</button>
                          </div>`
                       : "";
                   previewHtml = `<div class="pzdb-car-wrap"><img class="pzdb-td-media" src="${imgUrl}" alt="${escapeHtml(item.titulo || item.id)}" loading="lazy" />${navHtml}</div>`;
                 }

                 const pubs = item.publicaciones || [];
                 const pubsHtml = _buildPzdbChipsHtml(pubs);

                 const latestPub = pubs[0] || null;
                 const curEstado = latestPub?.estado || "pendiente";
                 const estadoIcon = curEstado === "subido" ? "✓" : curEstado === "programado" ? "🕒" : "⏸";
                 const fechaClean = formatPiezaFecha(item.id);

                 return `
                   <tr>
                     <td class="pzdb-td-preview">${previewHtml}</td>
                     <td class="pzdb-td-fecha">${escapeHtml(fechaClean)}</td>
                     <td>
                       <input type="text" class="pzdb-inline-title" data-pzdb-title-input="${escapeHtml(item.id)}" value="${escapeHtml(item.titulo === item.id ? "" : item.titulo)}" placeholder="Nombre..." />
                     </td>
                     <td><span class="pzdb-fmt-badge">${escapeHtml(item.formato)}</span></td>
                     <td>
                       <div class="pzdb-accts-cell">
                         <div class="pzdb-accts-chips" data-pzdb-chips="${escapeHtml(item.id)}">${pubsHtml}</div>
                         <div class="pzdb-acct-wrap">
                           <input type="text" class="pzdb-acct-input" data-pzdb-add-acct="${escapeHtml(item.id)}" placeholder="+ Cuenta..." autocomplete="off" />
                           <div class="pzdb-acct-suggest" data-pzdb-suggest="${escapeHtml(item.id)}"></div>
                         </div>
                       </div>
                     </td>
                     <td>
                       <button type="button" class="pzdb-estado-btn is-${escapeHtml(curEstado)}" data-pzdb-cycle-estado="${escapeHtml(item.id)}" data-pzdb-pub-id="${latestPub ? latestPub.id : ""}" data-pzdb-cur-estado="${escapeHtml(curEstado)}" title="${escapeHtml(curEstado)}">${estadoIcon}</button>
                     </td>
                   </tr>
                 `;
               })
               .join("")}
           </tbody>
         </table></div>`;

  const allFilterAccts = (typeof farmAccountsState !== "undefined" && (farmAccountsState.rows || farmAccountsState.accounts) || []).filter(
    (a) => a.handle && a.handle.toLowerCase() !== "@cuenta" && a.handle.toLowerCase() !== "cuenta"
  );
  const selectedAccts = Array.isArray(f.cuentas) ? f.cuentas : [];
  const acctFilterPillsHtml = allFilterAccts
    .map((a) => {
      const key = `${a.platform}:${a.handle}`.toLowerCase();
      const isAct = selectedAccts.includes(key);
      return `<button type="button" class="pzdb-acct-filter-pill ${isAct ? "active" : ""}" data-pzdb-filter-acct="${escapeHtml(key)}" title="${escapeHtml(a.handle)} (${escapeHtml(a.platform)})">${FARM_ICONS[a.platform] || ""}${getAccountPfpHtml(a)}</button>`;
    })
    .join("");

  ov.innerHTML = `
    <div class="pzdb-modal">
      <div class="pzdb-head">
        <div>
          <h3>Catálogo BBDD · D:\\PIEZAS\\contenido.db</h3>
          <span class="pzdb-count">${piezasDbState.items.length} piezas</span>
        </div>
        <div class="pzdb-head-actions">
          <button type="button" class="btn-primary btn-sm" id="pzdbToggleCreateBtn">${piezasDbState.creating ? "Cerrar formulario" : "+ Nueva pieza"}</button>
          <button type="button" class="btn-secondary btn-sm" id="pzdbCloseBtn">✕ Cerrar</button>
        </div>
      </div>
      ${
        piezasDbState.creating
          ? `<form class="pzdb-create-form" id="pzdbCreateForm">
               <input type="text" id="pzdbNewTitle" class="mini-context-input" placeholder="Título" required />
               <input type="text" id="pzdbNewNotes" class="mini-context-input" placeholder="Notas (opcional)" />
               <input type="text" id="pzdbNewAcct" class="mini-context-input" placeholder="Cuenta (ej: @cuenta)" />
               <select id="pzdbNewPlat" class="select-input">
                 <option value="">Plataforma...</option>
                 <option value="tiktok">TikTok</option>
                 <option value="youtube">YouTube</option>
                 <option value="instagram">Instagram</option>
               </select>
               <input type="date" id="pzdbNewDate" class="mini-context-input" value="${new Date().toISOString().slice(0, 10)}" />
               <input type="file" id="pzdbNewFiles" multiple required />
               <button type="submit" class="btn-primary btn-sm">Guardar en D:\\PIEZAS</button>
             </form>`
          : ""
      }
      <div class="pzdb-filters">
        <div class="pzdb-acct-filter-bar" title="Filtrar por cuentas">${acctFilterPillsHtml}</div>
        <div class="pzdb-pill-group" title="Plataforma">
          <button type="button" class="pzdb-pill ${f.plataforma === "instagram" ? "active" : ""}" data-pzdb-plat="instagram" title="Instagram">${FARM_ICONS.instagram || "IG"}</button>
          <button type="button" class="pzdb-pill ${f.plataforma === "tiktok" ? "active" : ""}" data-pzdb-plat="tiktok" title="TikTok">${FARM_ICONS.tiktok || "TT"}</button>
          <button type="button" class="pzdb-pill ${f.plataforma === "youtube" ? "active" : ""}" data-pzdb-plat="youtube" title="YouTube">${FARM_ICONS.youtube || "YT"}</button>
          <button type="button" class="pzdb-pill ${f.plataforma === "facebook" ? "active" : ""}" data-pzdb-plat="facebook" title="Facebook">${FARM_ICONS.facebook || "FB"}</button>
        </div>
        <div class="pzdb-pill-group" title="Formato">
          <button type="button" class="pzdb-pill ${f.formato === "video" ? "active" : ""}" data-pzdb-fmt="video" title="Vídeo">🎬</button>
          <button type="button" class="pzdb-pill ${f.formato === "foto" ? "active" : ""}" data-pzdb-fmt="foto" title="Foto">🖼️</button>
          <button type="button" class="pzdb-pill ${f.formato === "carrusel" ? "active" : ""}" data-pzdb-fmt="carrusel" title="Carrusel">🗂️</button>
        </div>
        <div class="pzdb-pill-group" title="Estado">
          <button type="button" class="pzdb-pill ${f.estado === "pendiente" ? "active" : ""}" data-pzdb-est="pendiente" title="Pendiente">⏳</button>
          <button type="button" class="pzdb-pill ${f.estado === "programado" ? "active" : ""}" data-pzdb-est="programado" title="Programado">📅</button>
          <button type="button" class="pzdb-pill ${f.estado === "subido" ? "active" : ""}" data-pzdb-est="subido" title="Subido">✅</button>
        </div>
      </div>
      <div class="pzdb-feed">${itemsHtml}</div>
    </div>
  `;

  const feedEl = ov.querySelector(".pzdb-feed");
  if (feedEl && prevScroll) {
    feedEl.scrollTop = prevScroll;
    requestAnimationFrame(() => {
      const f2 = ov.querySelector(".pzdb-feed");
      if (f2) f2.scrollTop = prevScroll;
    });
  }

  ov.querySelector("#pzdbCloseBtn")?.addEventListener("click", closePiezasDbModal);
  ov.querySelector("#pzdbToggleCreateBtn")?.addEventListener("click", () => {
    piezasDbState.creating = !piezasDbState.creating;
    renderPiezasDbModal();
  });
  ov.querySelectorAll("[data-pzdb-filter-acct]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.pzdbFilterAcct;
      const cur = Array.isArray(piezasDbState.filters.cuentas) ? [...piezasDbState.filters.cuentas] : [];
      const idx = cur.indexOf(key);
      if (idx >= 0) cur.splice(idx, 1);
      else cur.push(key);
      piezasDbState.filters.cuentas = cur;
      piezasDbState.filters.cuenta = cur.length ? "" : "";
      fetchPiezasDbCatalog();
    });
  });
  ov.querySelectorAll("[data-pzdb-plat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.pzdbPlat;
      piezasDbState.filters.plataforma = piezasDbState.filters.plataforma === val ? "" : val;
      fetchPiezasDbCatalog();
    });
  });
  ov.querySelectorAll("[data-pzdb-fmt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.pzdbFmt;
      piezasDbState.filters.formato = piezasDbState.filters.formato === val ? "" : val;
      fetchPiezasDbCatalog();
    });
  });
  ov.querySelectorAll("[data-pzdb-est]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.pzdbEst;
      piezasDbState.filters.estado = piezasDbState.filters.estado === val ? "" : val;
      fetchPiezasDbCatalog();
    });
  });
  ov.querySelector("#pzdbCreateForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const filesEl = ov.querySelector("#pzdbNewFiles");
    if (!filesEl?.files?.length) return;
    const fd = new FormData();
    fd.append("titulo", ov.querySelector("#pzdbNewTitle")?.value || "");
    fd.append("notas", ov.querySelector("#pzdbNewNotes")?.value || "");
    fd.append("cuenta", ov.querySelector("#pzdbNewAcct")?.value || "");
    fd.append("plataforma", ov.querySelector("#pzdbNewPlat")?.value || "");
    fd.append("fecha_subida", ov.querySelector("#pzdbNewDate")?.value || "");
    for (const file of filesEl.files) fd.append("files", file);
    await fetch("/api/piezas-db", { method: "POST", body: fd });
    piezasDbState.creating = false;
    fetchPiezasDbCatalog();
  });

  const bindDelBtns = (scope) => {
    scope.querySelectorAll("[data-pzdb-del-pub]").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        e.stopPropagation();
        const pubId = btn.dataset.pzdbDelPub;
        const chipsEl = btn.closest("[data-pzdb-chips]");
        const pid = chipsEl?.dataset.pzdbChips;
        btn.closest(".pzdb-acct-chip")?.remove();
        if (pid) {
          const item = piezasDbState.items.find((x) => x.id === pid);
          if (item && Array.isArray(item.publicaciones)) {
            item.publicaciones = item.publicaciones.filter((p) => String(p.id) !== String(pubId));
          }
        }
        await fetch(`/api/piezas-db/publicaciones/${encodeURIComponent(pubId)}`, { method: "DELETE" });
      });
    });
    scope.querySelectorAll("[data-pzdb-chip-pub]").forEach((chip) => {
      chip.addEventListener("click", async (e) => {
        if (e.target.closest(".pzdb-acct-del")) return;
        const pubId = chip.dataset.pzdbChipPub;
        const curUrl = chip.dataset.pzdbChipUrl || "";
        const nextUrl = window.prompt("URL del post (YouTube/TikTok lee views y likes automáticamente):", curUrl);
        if (nextUrl === null) return;
        chip.dataset.pzdbChipUrl = nextUrl.trim();
        chip.classList.toggle("has-url", Boolean(nextUrl.trim()));
        chip.title = nextUrl.trim() || "Clic para añadir URL";
        const res = await fetch(`/api/piezas-db/publicaciones/${encodeURIComponent(pubId)}/fetch-stats`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: nextUrl.trim() }),
        });
        const data = await res.json();
        const chipsEl = chip.closest("[data-pzdb-chips]");
        const pid = chipsEl?.dataset.pzdbChips;
        if (pid) {
          const item = piezasDbState.items.find((x) => x.id === pid);
          const pub = item?.publicaciones?.find((p) => String(p.id) === String(pubId));
          if (pub) {
            pub.url = data.url || "";
            pub.views = data.views || 0;
            pub.likes = data.likes || 0;
            const nameEl = chip.querySelector(".pzdb-acct-name");
            if (nameEl) {
              const statsTxt = pub.views || pub.likes ? ` · ${pub.views}👁 ${pub.likes}❤` : "";
              nameEl.textContent = `${pub.cuenta}${statsTxt}`;
            }
          }
        }
      });
    });
  };
  bindDelBtns(ov);

  ov.querySelectorAll("[data-pzdb-title-input]").forEach((inp) => {
    const saveTitle = async () => {
      const id = inp.dataset.pzdbTitleInput;
      const titulo = inp.value.trim() || id;
      const item = piezasDbState.items.find((x) => x.id === id);
      if (item) item.titulo = titulo;
      await fetch(`/api/piezas-db/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ titulo }),
      });
    };
    inp.addEventListener("blur", saveTitle);
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") inp.blur();
    });
  });
  const allSiteAccts = (typeof farmAccountsState !== "undefined" && (farmAccountsState.rows || farmAccountsState.accounts) || []).filter(
    (a) => a.handle && a.handle.toLowerCase() !== "@cuenta" && a.handle.toLowerCase() !== "cuenta"
  );
  ov.querySelectorAll("[data-pzdb-add-acct]").forEach((inp) => {
    const id = inp.dataset.pzdbAddAcct;
    const box = ov.querySelector(`[data-pzdb-suggest="${id}"]`);
    const submitAcct = async (handle, platform) => {
      inp.value = "";
      if (box) {
        box.innerHTML = "";
        box.classList.remove("open");
      }
      const item = piezasDbState.items.find((x) => x.id === id);
      const alreadyHas = (item?.publicaciones || []).some(
        (p) =>
          String(p.cuenta || "").trim().toLowerCase() === handle.trim().toLowerCase() &&
          String(p.plataforma || "").trim().toLowerCase() === (platform || "").trim().toLowerCase()
      );
      if (alreadyHas) return;
      const curEstado = item?.publicaciones?.[0]?.estado || "pendiente";
      const res = await fetch(`/api/piezas-db/${encodeURIComponent(id)}/publicaciones`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cuenta: handle,
          plataforma: platform || "",
          fecha_subida: new Date().toISOString().slice(0, 10),
          estado: curEstado,
        }),
      });
      const data = await res.json();
      if (item) {
        item.publicaciones = item.publicaciones || [];
        item.publicaciones.push({
          id: data?.id,
          pieza_id: id,
          cuenta: handle,
          plataforma: platform || "",
          fecha_subida: new Date().toISOString().slice(0, 10),
          estado: curEstado,
        });
        const chipsBox = ov.querySelector(`[data-pzdb-chips="${id}"]`);
        if (chipsBox) {
          chipsBox.innerHTML = _buildPzdbChipsHtml(item.publicaciones);
          bindDelBtns(chipsBox);
        }
      }
    };
    inp.addEventListener("input", () => {
      const q = inp.value.trim().toLowerCase();
      if (!box) return;
      if (q.length < 2) {
        box.innerHTML = "";
        box.classList.remove("open");
        return;
      }
      const matches = allSiteAccts.filter((a) => a.handle.toLowerCase().includes(q)).slice(0, 8);
      if (!matches.length) {
        box.innerHTML = "";
        box.classList.remove("open");
        return;
      }
      box.innerHTML = matches
        .map(
          (a) =>
            `<button type="button" class="pzdb-suggest-item" data-handle="${escapeHtml(a.handle)}" data-plat="${escapeHtml(a.platform)}">${FARM_ICONS[a.platform] || ""}<span>${escapeHtml(a.handle)}</span></button>`
        )
        .join("");
      box.classList.add("open");
      box.querySelectorAll(".pzdb-suggest-item").forEach((b) => {
        b.addEventListener("click", () => submitAcct(b.dataset.handle, b.dataset.plat));
      });
    });
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const val = inp.value.trim();
        if (!val) return;
        const match = allSiteAccts.find((a) => a.handle.toLowerCase() === val.toLowerCase());
        submitAcct(match ? match.handle : val, match ? match.platform : "");
      }
    });
  });
  ov.querySelectorAll("[data-pzdb-cycle-estado]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.pzdbCycleEstado;
      const pubId = btn.dataset.pzdbPubId;
      const cur = btn.dataset.pzdbCurEstado || "pendiente";
      const order = ["pendiente", "programado", "subido"];
      const next = order[(order.indexOf(cur) + 1) % order.length];
      btn.dataset.pzdbCurEstado = next;
      btn.className = `pzdb-estado-btn is-${next}`;
      btn.title = next;
      btn.textContent = next === "subido" ? "✓" : next === "programado" ? "🕒" : "⏸";
      const item = piezasDbState.items.find((x) => x.id === id);
      if (item && item.publicaciones?.length) {
        item.publicaciones.forEach((p) => (p.estado = next));
      } else if (item) {
        item.publicaciones = [{ pieza_id: id, cuenta: "", plataforma: "", estado: next }];
      }
      await fetch(`/api/piezas-db/${encodeURIComponent(id)}/estado`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ estado: next }),
      });
    });
  });
  ov.querySelectorAll("[data-pzdb-car-prev]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.pzdbCarPrev;
      piezasDbState.carouselIdx[id] = Math.max(0, (piezasDbState.carouselIdx[id] || 0) - 1);
      renderPiezasDbModal();
    });
  });
  ov.querySelectorAll("[data-pzdb-car-next]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.pzdbCarNext;
      piezasDbState.carouselIdx[id] = (piezasDbState.carouselIdx[id] || 0) + 1;
      renderPiezasDbModal();
    });
  });
}
