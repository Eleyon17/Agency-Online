/* ============================================================================
   TRIANGLE AGENCY — INTERACTIVE CHARACTER SHEET APPLICATION
   ============================================================================ */

(function () {
  const DATA = window.TA_DATA;
  const PLAYWALL = window.TA_PLAYWALL || {};
  const STORAGE_KEY = "triangle_agency_agent_v2";

  /* --------------------------------------------------------------------------
     DEFAULT STATE
     -------------------------------------------------------------------------- */
  function createEmptyTrack() {
    return Array.from({ length: 30 }, () => 0); // 0 = empty, 1 = marked, 2 = struck
  }

  function createDefaultRelationships() {
    return Array.from({ length: 3 }, (_, i) => ({
      id: "rel_" + (i + 1),
      name: "",
      playedBy: "",
      description: "",
      connection: 3,
      bonusId: "",
      bonus: "",
      active: false
    }));
  }

  function createDefaultRequisitions() {
    return Array.from({ length: 4 }, (_, i) => ({
      id: "req_" + (i + 1),
      name: "",
      code: "",
      effect: ""
    }));
  }

  function createDefaultState() {
    const qaBonusMax = {};
    const qaSpent = {};
    DATA.QUALITIES.forEach((q) => {
      qaBonusMax[q] = 0;
      qaSpent[q] = 0;
    });

    return {
      // Creation lock (true once A.R.C. & QAs are confirmed for a new character)
      arcLocked: false,

      // Identity
      name: "",
      pronouns: "",
      title: "",
      standing: "Trainee",

      // A.R.C. Selections (explicitly chosen by player during creation)
      anomalyId: "",
      realityId: "",
      competencyId: "",

      // Specialty table picks (Gun form, Dependent, Vocation, House Special, etc.)
      anomalyDetail: "",
      realityDetail: "",
      competencyDetail: "",

      // Reception Prime Directive choice index
      primeDirectiveChoice: 0,

      // Competency Self-Assessment (1, 2, 3) -> null | 0 | 1
      assessmentChoices: [null, null, null],

      // Quality Assurances
      qaBonusMax,
      qaSpent,

      // Page 1 counters & flags
      commendations: 0,
      demerits: 0,
      burnout: 0,
      sanctionedDone: [false, false, false],
      realityTrackMarks: [false, false, false, false],
      realityFractured: false,

      // Page 2 Work/Life Balance
      mvp: 0,
      probation: 0,
      autoStrike: true,
      wlb: {
        competency: createEmptyTrack(),
        reality: createEmptyTrack(),
        anomaly: createEmptyTrack()
      },

      // Pages 3–4 Abilities state (for core 3 + extra unlocked abilities)
      coreAbilityState: [
        { practiced: false, page: "", track0: [false, false, false], track1: [false, false, false] },
        { practiced: false, page: "", track0: [false, false, false], track1: [false, false, false] },
        { practiced: false, page: "", track0: [false, false, false], track1: [false, false, false] }
      ],
      extraAbilities: [],

      // Pages 5–6 Relationships
      closestRelIndex: null,
      relationships: createDefaultRelationships(),

      // Pages 7–8 Requisitions (slot 0 auto-mirrors Competency Initial Requisition unless edited)
      requisitions: createDefaultRequisitions(),

      // Page 9 Custom Tracks
      customTracks: [
        { id: "ct_1", name: "", max: "", size: 15, boxes: Array(15).fill(false) },
        { id: "ct_2", name: "", max: "", size: 15, boxes: Array(15).fill(false) },
        { id: "ct_3", name: "", max: "", size: 30, boxes: Array(30).fill(false) }
      ],
      customTallies: [
        { id: "tl_1", name: "", max: "", count: 0 },
        { id: "tl_2", name: "", max: "", count: 0 }
      ],

      // Page 10 Onboarding & Notes
      realityOnboardingAnswers: ["", "", ""],
      generalOnboardingAnswers: Array(DATA.GENERAL_ONBOARDING.length).fill(""),
      deptWork: "",
      emergencyContact: "",
      emergencyRel: "",
      salary: "",
      notes: "",

      // Playwalled Documents progress (per character)
      manualUnlockedDocs: [],
      playwallAbilityState: {},
      playwallTrackState: {},
      tethers: [],
      playwallWidgets: {}
    };
  }

  let state = createDefaultState();
  let activeTab = "builder";
  let playwallFilter = "all";
  let activeModalDocCode = null;

  // Multi-user Auth, Characters, Games & GM Mirror state
  let currentUser = null;
  let myCharacters = [];
  let myGames = [];
  let activeCharacterId = null;
  let activeCharacterMeta = null;
  let inspectedCharacterId = null;
  let inspectedMeta = null;
  let gmEditEnabled = false;
  let lastSyncedSnapshot = null;
  let activeGameId = null;
  let activeGamePayload = null;
  let saveDebounceTimer = null;
  let saveInFlight = false;
  let saveQueued = false;
  let dirtyPendingSync = false;
  let pollInterval = null;
  let deferredInstallPrompt = null;
  let authMode = "login";
  let gmDashboardState = null;
  let gmDashboardSaveTimer = null;
  let renderedDashboardGameId = null;
  let gmDashActiveTab = "chaos";
  let gmWeatherFilter = "all";
  let gmLobbyOpen = true;
  let gmCreateFormOpen = false;
  let gmWorkspaceMode = "missions";
  let gmPwCategory = "all";
  let gmPwLetter = "A";
  let gmPwQuery = "";
  let gmPwJumpHighlightCode = null;
  let gmPwOpenImages = new Set();
  let clientSeq = 1;

  function nextClientId(prefix) {
    clientSeq += 1;
    return `${prefix}_${Date.now().toString(36)}_${clientSeq}`;
  }

  function deepMerge(base, incoming) {
    if (Array.isArray(base)) return Array.isArray(incoming) ? incoming : base;
    if (base && typeof base === "object") {
      const out = { ...base };
      if (incoming && typeof incoming === "object") {
        Object.keys(incoming).forEach((k) => {
          if (incoming[k] !== undefined) {
            if (base[k] !== undefined) {
              out[k] = deepMerge(base[k], incoming[k]);
            } else {
              out[k] = incoming[k];
            }
          }
        });
      }
      return out;
    }
    return incoming !== undefined ? incoming : base;
  }

  function currentEditingCharId() {
    return inspectedCharacterId || activeCharacterId;
  }

  function canEditCurrentCharacter() {
    if (inspectedCharacterId) return !!gmEditEnabled;
    return !!activeCharacterId;
  }

  function setSyncBadge(text, isWarn = false) {
    const el = document.getElementById("syncStatusBadge");
    if (!el) return;
    el.textContent = text;
    el.style.color = isWarn ? "var(--red)" : "";
  }

  async function apiFetch(url, options = {}) {
    const opts = {
      credentials: "same-origin",
      ...options,
      headers: {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...(options.headers || {})
      }
    };
    const res = await fetch(url, opts);
    let data = {};
    try {
      data = await res.json();
    } catch (e) {
      data = {};
    }
    if (!res.ok) {
      const err = new Error(data.error || `HTTP ${res.status}`);
      err.status = res.status;
      throw err;
    }
    return data;
  }

  async function flushServerSave() {
    const cid = currentEditingCharId();
    if (!cid || !canEditCurrentCharacter() || !dirtyPendingSync) return;
    if (saveInFlight) {
      saveQueued = true;
      return;
    }
    saveInFlight = true;
    saveQueued = false;
    dirtyPendingSync = false;
    setSyncBadge("Saving...");
    const snapshot = JSON.parse(JSON.stringify(state));
    try {
      const res = await apiFetch(`/api/characters/${encodeURIComponent(cid)}`, {
        method: "PUT",
        body: JSON.stringify({ state: snapshot })
      });
      lastSyncedSnapshot = JSON.parse(JSON.stringify(snapshot));
      if (res.character) {
        if (inspectedCharacterId === cid) inspectedMeta = res.character;
        if (activeCharacterId === cid) activeCharacterMeta = res.character;
        const idx = myCharacters.findIndex((c) => c.id === cid);
        if (idx >= 0) myCharacters[idx] = res.character;
      }
      setSyncBadge("Synced");
    } catch (e) {
      dirtyPendingSync = true;
      if (e.status === 401) {
        setSyncBadge("Session Expired", true);
        showAuthScreen("Session expired — please sign in again.");
      } else {
        setSyncBadge("Offline (Cached Locally)", true);
      }
    } finally {
      saveInFlight = false;
      if (saveQueued || dirtyPendingSync) {
        setTimeout(flushServerSave, 400);
      }
    }
  }

  function scheduleServerSave() {
    dirtyPendingSync = true;
    setSyncBadge("Unsaved...");
    clearTimeout(saveDebounceTimer);
    saveDebounceTimer = setTimeout(() => {
      flushServerSave();
    }, 650);
  }

  function saveState() {
    const cid = currentEditingCharId();
    if (!canEditCurrentCharacter()) {
      if (lastSyncedSnapshot) {
        state = deepMerge(createDefaultState(), JSON.parse(JSON.stringify(lastSyncedSnapshot)));
        setTimeout(renderAll, 0);
      }
      showToast("Read-only GM mirror — check 'Allow GM Edits' above to modify.");
      return;
    }
    try {
      if (cid) localStorage.setItem(`ta_char_${cid}`, JSON.stringify(state));
      if (!inspectedCharacterId) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore storage quota errors
    }
    if (cid) scheduleServerSave();
  }

  /* --------------------------------------------------------------------------
     HELPERS & DERIVED VALUES
     -------------------------------------------------------------------------- */
  function getAnomaly() {
    return DATA.ANOMALIES[state.anomalyId] || null;
  }

  function getReality() {
    return DATA.REALITIES[state.realityId] || null;
  }

  function getCompetency() {
    return DATA.COMPETENCIES[state.competencyId] || null;
  }

  function computeAssessmentQA() {
    const base = {};
    DATA.QUALITIES.forEach((q) => (base[q] = 0));
    const comp = getCompetency();
    if (!comp) return base;
    comp.assessment.forEach((item, idx) => {
      const choice = state.assessmentChoices[idx];
      if (choice === 0 || choice === 1) {
        const opt = item.options[choice];
        if (opt) base[opt.quality] = (base[opt.quality] || 0) + opt.amount;
      }
    });
    return base;
  }

  function getQualityMax(q) {
    const assess = computeAssessmentQA();
    const total = (assess[q] || 0) + (state.qaBonusMax[q] || 0);
    return Math.max(0, Math.min(9, total));
  }

  function getQualityAvailable(q) {
    const max = getQualityMax(q);
    const spent = Math.max(0, Math.min(max, state.qaSpent[q] || 0));
    return max - spent;
  }

  function getAssessmentAnsweredCount() {
    return state.assessmentChoices.filter((c) => c === 0 || c === 1).length;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2400);
  }

  function formatPlaywallText(str) {
    return escapeHtml(str).replace(/\[\[REDACTED:([\s\S]*?)\]\]/g, '<span class="pw-redact">$1</span>');
  }

  function formatOutcomeAfterComma(str) {
    const s = String(str || "");
    if (/^(The |Your |You |Anyone |Anything |When |Objects |Everything |Every |Once |If |All |A |An |People |Targets )/.test(s)) {
      return s.charAt(0).toLowerCase() + s.slice(1);
    }
    return s;
  }

  function renderQualityPillsHtml(qualityStr) {
    const qStr = String(qualityStr || "").trim();
    if (!qStr) {
      return `<span class="ability-quality-pill ability-quality-pill--passive">PASSIVE / SPECIAL</span>`;
    }
    if (DATA.QUALITIES.includes(qStr)) {
      return `<span class="ability-quality-pill">${escapeHtml(qStr)} <span class="ability-qa-count" title="Available / Max QA">${getQualityAvailable(qStr)}/${getQualityMax(qStr)}</span></span>`;
    }
    const matched = DATA.QUALITIES.filter((q) => qStr.includes(q));
    if (matched.length > 1) {
      const sep = qStr.includes("+") ? " + " : " / ";
      return `<div class="ability-quality-group">${matched
        .map(
          (q) =>
            `<span class="ability-quality-pill">${escapeHtml(q)} <span class="ability-qa-count" title="Available / Max QA">${getQualityAvailable(q)}/${getQualityMax(q)}</span></span>`
        )
        .join(`<span class="ability-quality-sep">${sep}</span>`)}</div>`;
    }
    return `<span class="ability-quality-pill">${escapeHtml(qStr)}</span>`;
  }

  function recalcCompetencyStanding() {
    const count = (state.wlb.competency || []).filter((v) => v === 1).length;
    const st = DATA.WLB_TRACKS.competency.standings.find((s) => count >= s.min && count <= s.max);
    if (st) state.standing = st.label;
  }

  function closeCharacterPrompt() {
    const modal = document.getElementById("characterPromptModal");
    if (modal) modal.hidden = true;
  }

  function showCharacterPrompt(cfg) {
    const modal = document.getElementById("characterPromptModal");
    if (!modal) return;
    document.getElementById("characterPromptBadge").textContent = cfg.badge || "CHARACTER UPDATE";
    document.getElementById("characterPromptTitle").textContent = cfg.title || "Update Triggered";
    const bodyEl = document.getElementById("characterPromptBody");
    const actionsEl = document.getElementById("characterPromptActions");
    bodyEl.innerHTML = cfg.bodyHtml || "";
    actionsEl.innerHTML = (cfg.buttons || [])
      .map(
        (b, idx) =>
          `<button type="button" class="btn ${b.cls || "btn--ghost"}" data-cp-action="${idx}">${escapeHtml(b.label)}</button>`
      )
      .join("");
    actionsEl.querySelectorAll("[data-cp-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const b = cfg.buttons[parseInt(btn.dataset.cpAction, 10)];
        if (b && typeof b.onClick === "function") {
          const keepOpen = b.onClick(bodyEl) === false;
          if (!keepOpen) closeCharacterPrompt();
        } else {
          closeCharacterPrompt();
        }
      });
    });
    modal.hidden = false;
  }

  function markWlbSpecialBox(trackKey, isMvp) {
    const arr = state.wlb[trackKey];
    const openIdx = arr.findIndex((v) => v === 0);
    if (openIdx === -1) {
      showToast(`No empty boxes remaining on the ${DATA.WLB_TRACKS[trackKey].name} track.`);
      return;
    }
    arr[openIdx] = 1;
    if (isMvp) state.mvp = (state.mvp || 0) + 1;
    else state.probation = (state.probation || 0) + 1;
    if (trackKey === "competency") recalcCompetencyStanding();
    saveState();
    renderAll();
    const code = DATA.WLB_TRACKS[trackKey].codes[openIdx + 1];
    if (trackKey === "competency") {
      promptCompetencyBoxMarked(openIdx + 1, code, true);
    } else {
      promptAnomalyBoxMarked(openIdx + 1, code, true);
    }
  }

  function promptCompetencyBoxMarked(pos, unlockedCode, isMvp = false) {
    const upgradable = DATA.QUALITIES.filter((q) => getQualityMax(q) < 9);
    const optionsHtml = upgradable.length
      ? `<label class="pw-prompt-field"><span>Select Quality to increase MAX QA by +1 (max 9):</span>
          <select id="cpCompQuality" class="ability-input">
            ${upgradable.map((q) => `<option value="${q}">${escapeHtml(q)} (currently Max ${getQualityMax(q)})</option>`).join("")}
          </select>
        </label>`
      : `<p class="muted">All 9 Qualities are already at Max 9 QA!</p>`;
    const codeMsg = unlockedCode ? `<p class="pw-prompt-callout">🔓 Unlocked Playwalled Document <strong>${escapeHtml(unlockedCode)}</strong> (${escapeHtml((PLAYWALL[unlockedCode] || {}).title || "")}).</p>` : "";
    showCharacterPrompt({
      badge: isMvp ? `MISSION MVP · COMPETENCY BOX #${pos}` : `COMPETENCY MARKED · BOX #${pos}`,
      title: isMvp ? "Mission MVP — Competency Bonus" : "Competency Track Update",
      bodyHtml: `
        ${codeMsg}
        <p>Marking a box in <strong>Competency</strong> increases your Maximum Quality Assurances by <strong>+1</strong> (up to 9) and grants <strong>+3 Commendations</strong> (note: Uncommendable U2 tracks Commendations until MVP).</p>
        ${optionsHtml}
      `,
      buttons: [
        {
          label: "Apply +1 Max QA & +3 Commendations",
          cls: "btn--primary",
          onClick: (bodyEl) => {
            const sel = bodyEl.querySelector("#cpCompQuality");
            if (sel && sel.value) {
              state.qaBonusMax[sel.value] = (state.qaBonusMax[sel.value] || 0) + 1;
            }
            state.commendations = (state.commendations || 0) + 3;
            saveState();
            renderAll();
            showToast(sel && sel.value ? `+1 Max ${sel.value} & +3 Commendations applied!` : "+3 Commendations applied!");
          }
        },
        ...(upgradable.length
          ? [
              {
                label: "+1 Max QA Only",
                cls: "btn--ghost",
                onClick: (bodyEl) => {
                  const sel = bodyEl.querySelector("#cpCompQuality");
                  if (sel && sel.value) {
                    state.qaBonusMax[sel.value] = (state.qaBonusMax[sel.value] || 0) + 1;
                    saveState();
                    renderAll();
                    showToast(`+1 Max ${sel.value} applied!`);
                  }
                }
              }
            ]
          : []),
        ...(unlockedCode
          ? [
              {
                label: `Read ${unlockedCode}`,
                cls: "btn--outline-red",
                onClick: () => openPlaywallModal(unlockedCode)
              }
            ]
          : []),
        { label: "Dismiss", cls: "btn--ghost" }
      ]
    });
  }

  function promptRealityBoxMarked(pos, unlockedCode) {
    const networkedCount = state.relationships.filter((rel) => rel.connection >= 9).length;
    const relTargets = [];
    state.relationships.forEach((rel, i) => {
      if (rel.connection < 9) {
        relTargets.push({ type: "rel", idx: i, label: `${rel.name || "Relationship #" + (i + 1)} (${rel.connection}/9)` });
      }
    });
    (state.tethers || []).forEach((t, i) => {
      if ((t.connection || 0) < 30) {
        relTargets.push({ type: "tether", idx: i, label: `Tether: ${t.name || t.category || "#" + (i + 1)} (${t.connection || 0}/30)` });
      }
    });
    const bonusSelect =
      networkedCount > 0 && relTargets.length
        ? `<label class="pw-prompt-field" style="margin-top:8px"><span>Network Bonus (+${networkedCount} Connection from ${networkedCount} Networked Relationship${networkedCount > 1 ? "s" : ""}):</span>
            <select id="cpNetTarget" class="ability-input">
              <option value="">— Skip bonus —</option>
              ${relTargets.map((t, i) => `<option value="${t.type}:${t.idx}">${escapeHtml(t.label)}</option>`).join("")}
            </select>
          </label>`
        : "";
    const codeMsg = unlockedCode ? `<p class="pw-prompt-callout">🔓 Unlocked Playwalled Document <strong>${escapeHtml(unlockedCode)}</strong> (${escapeHtml((PLAYWALL[unlockedCode] || {}).title || "")}).</p>` : "";
    showCharacterPrompt({
      badge: `REALITY MARKED · BOX #${pos}`,
      title: "Spend Time on Reality — Connection Update",
      bodyHtml: `
        ${codeMsg}
        <p>Increase a Relationship's <strong>Connection by +1</strong> (max 9) and activate their Connection Bonus for your next mission.</p>
        ${
          relTargets.length
            ? `<label class="pw-prompt-field"><span>Primary Relationship / Tether (+1 Connection):</span>
                <select id="cpRelTarget" class="ability-input">
                  ${relTargets.map((t) => `<option value="${t.type}:${t.idx}">${escapeHtml(t.label)}</option>`).join("")}
                </select>
              </label>`
            : `<p class="muted">All Relationships are already at 9 Connection!</p>`
        }
        ${bonusSelect}
      `,
      buttons: [
        ...(relTargets.length
          ? [
              {
                label: "Apply Connection Update",
                cls: "btn--primary",
                onClick: (bodyEl) => {
                  const applyInc = (val, amt) => {
                    if (!val) return;
                    const [kind, rawIdx] = val.split(":");
                    const idx = parseInt(rawIdx, 10);
                    if (kind === "rel" && state.relationships[idx]) {
                      state.relationships[idx].connection = Math.min(9, state.relationships[idx].connection + amt);
                      state.relationships[idx].active = true;
                    } else if (kind === "tether" && state.tethers[idx]) {
                      state.tethers[idx].connection = Math.min(30, (state.tethers[idx].connection || 0) + amt);
                    }
                  };
                  const sel1 = bodyEl.querySelector("#cpRelTarget");
                  const sel2 = bodyEl.querySelector("#cpNetTarget");
                  if (sel1) applyInc(sel1.value, 1);
                  if (sel2 && sel2.value) applyInc(sel2.value, networkedCount);
                  saveState();
                  renderAll();
                  showToast("Relationship Connection updated!");
                }
              }
            ]
          : []),
        ...(unlockedCode
          ? [
              {
                label: `Read ${unlockedCode}`,
                cls: "btn--outline-yellow",
                onClick: () => openPlaywallModal(unlockedCode)
              }
            ]
          : []),
        { label: "Dismiss", cls: "btn--ghost" }
      ]
    });
  }

  function promptAnomalyBoxMarked(pos, unlockedCode, isProbation = false) {
    const a = getAnomaly();
    const coreOpts = (a ? a.abilities : []).map((ab, i) => ({
      id: `core:${i}`,
      label: `${ab.name} (${state.coreAbilityState[i]?.practiced ? "Already Practiced" : "Not Practiced"})`,
      practiced: !!(state.coreAbilityState[i] && state.coreAbilityState[i].practiced)
    }));
    const { orderedCodes } = computeUnlockedPlaywall();
    const pwOpts = orderedCodes
      .filter((c) => PLAYWALL[c] && PLAYWALL[c].kind === "ability")
      .map((c) => ({
        id: `pw:${c}`,
        label: `${PLAYWALL[c].title} (${c})`,
        practiced: !!(state.playwallAbilityState[c] && state.playwallAbilityState[c].practiced)
      }));
    const allOpts = [...coreOpts, ...pwOpts];
    const codeMsg = unlockedCode ? `<p class="pw-prompt-callout">🔓 Unlocked Playwalled Document <strong>${escapeHtml(unlockedCode)}</strong> (${escapeHtml((PLAYWALL[unlockedCode] || {}).title || "")}).</p>` : "";
    showCharacterPrompt({
      badge: isProbation ? `PROBATION · ANOMALY BOX #${pos}` : `ANOMALY MARKED · BOX #${pos}`,
      title: isProbation ? "Probation — Anomaly Track Update" : "Spend Time on Anomaly — Practice or Be Known",
      bodyHtml: `
        ${codeMsg}
        <p>When you mark a box in <strong>Anomaly</strong>, choose <strong>Practice</strong> (mark Practiced on an Anomaly Ability) or <strong>Be Known</strong> (erase Practiced to vote & mark its track).</p>
        ${
          allOpts.length
            ? `<label class="pw-prompt-field"><span>Mark Ability as Practiced:</span>
                <select id="cpAnomalyAb" class="ability-input">
                  ${allOpts.map((o) => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.label)}</option>`).join("")}
                </select>
              </label>`
            : ""
        }
      `,
      buttons: [
        ...(allOpts.length
          ? [
              {
                label: "Mark Practiced",
                cls: "btn--primary",
                onClick: (bodyEl) => {
                  const sel = bodyEl.querySelector("#cpAnomalyAb");
                  if (sel && sel.value) {
                    const [kind, key] = sel.value.split(":");
                    if (kind === "core") {
                      const idx = parseInt(key, 10);
                      if (state.coreAbilityState[idx]) state.coreAbilityState[idx].practiced = true;
                    } else if (kind === "pw") {
                      const abSt = getPlaywallAbilityState(key, PLAYWALL[key]);
                      abSt.practiced = true;
                    }
                    saveState();
                    renderAll();
                    showToast("Marked ability as Practiced!");
                  }
                }
              }
            ]
          : []),
        {
          label: "Go to Anomaly Abilities (Be Known)",
          cls: "btn--outline-blue",
          onClick: () => switchTab("abilities")
        },
        ...(unlockedCode
          ? [
              {
                label: `Read ${unlockedCode}`,
                cls: "btn--ghost",
                onClick: () => openPlaywallModal(unlockedCode)
              }
            ]
          : []),
        { label: "Dismiss", cls: "btn--ghost" }
      ]
    });
  }

  function promptSanctionedBonus() {
    showCharacterPrompt({
      badge: "SANCTIONED BEHAVIORS",
      title: "All 3 Sanctioned Behaviors Completed!",
      bodyHtml: `<p>Doing all <strong>3</strong> Sanctioned Behaviors in a single mission awards <strong>+3 bonus Commendations</strong> (after superlatives).</p>`,
      buttons: [
        {
          label: "Apply +3 Bonus Commendations & Clear Checks",
          cls: "btn--primary",
          onClick: () => {
            state.commendations = (state.commendations || 0) + 3;
            state.sanctionedDone = [false, false, false];
            saveState();
            renderAll();
            showToast("+3 Sanctioned Behavior Bonus Commendations added!");
          }
        },
        {
          label: "+3 Commendations (Keep Checks)",
          cls: "btn--outline-red",
          onClick: () => {
            state.commendations = (state.commendations || 0) + 3;
            saveState();
            renderAll();
            showToast("+3 Commendations added!");
          }
        },
        { label: "Dismiss", cls: "btn--ghost" }
      ]
    });
  }

  function promptRelationshipLost(relIdx) {
    const rel = state.relationships[relIdx];
    if (!rel) return;
    showCharacterPrompt({
      badge: "CONNECTION 0",
      title: `${rel.name || "Relationship #" + (relIdx + 1)} Dropped to 0 Connection`,
      bodyHtml: `<p>Per <em>Reality in Detail</em>: <strong>If Connection drops from 1 to 0, you lose that Relationship permanently.</strong> How would you like to record this?</p>`,
      buttons: [
        {
          label: "Mark Relationship Lost",
          cls: "btn--danger-ghost",
          onClick: () => {
            rel.lost = true;
            rel.active = false;
            saveState();
            renderAll();
            showToast("Relationship marked as lost.");
          }
        },
        ...(relIdx >= 3
          ? [
              {
                label: "Remove Extra Card",
                cls: "btn--outline-red",
                onClick: () => {
                  state.relationships.splice(relIdx, 1);
                  saveState();
                  renderAll();
                }
              }
            ]
          : []),
        { label: "Keep at 0", cls: "btn--ghost" }
      ]
    });
  }

  function promptTrapDocument(code, entry) {
    const demerits = code === "Q1" ? 5 : 1;
    showCharacterPrompt({
      badge: `COMPLIANCE VIOLATION · ${code}`,
      title: `Unauthorized Document Accessed: ${entry.title}`,
      bodyHtml: `<p>Reading Playwalled Document <strong>${escapeHtml(code)}</strong> incurs <strong>+${demerits} Demerit${demerits > 1 ? "s" : ""}</strong> immediately.</p>`,
      buttons: [
        {
          label: `Apply +${demerits} Demerit${demerits > 1 ? "s" : ""} & Read`,
          cls: "btn--danger-ghost",
          onClick: () => {
            state.demerits = (state.demerits || 0) + demerits;
            saveState();
            renderAll();
            openPlaywallModal(code);
            showToast(`Applied +${demerits} Demerit(s) for ${code}.`);
          }
        },
        {
          label: "Read Without Applying",
          cls: "btn--ghost",
          onClick: () => openPlaywallModal(code)
        }
      ]
    });
  }

  function promptRealityFracture(r, isStarFourthBox) {
    const otherRealities = Object.values(DATA.REALITIES)
      .filter((item) => !r || item.id !== r.id)
      .map((item) => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)} — ${escapeHtml(item.tagline)}</option>`)
      .join("");
    showCharacterPrompt({
      badge: "REALITY TRACK THRESHOLD",
      title: `${r ? r.trackName : "Reality Track"} Lost — Choose a New Reality`,
      bodyHtml: `<p>${
        isStarFourthBox
          ? `All 4 boxes on <strong>Fallen</strong> are marked! Choose your new Reality below.`
          : `You triggered the <strong>(X)</strong> threshold while all 4 boxes on <strong>${escapeHtml(r ? r.trackName : "your Reality track")}</strong> were marked. Choose your new Reality below.`
      }</p>
      <label class="pw-prompt-field">
        <span>Replacement Reality</span>
        <select id="fractureRealitySelect" class="ability-input">${otherRealities}</select>
      </label>`,
      buttons: [
        {
          label: "Confirm New Reality",
          cls: "btn--primary",
          onClick: () => {
            const sel = document.getElementById("fractureRealitySelect");
            if (sel && sel.value) {
              selectReality(sel.value);
              renderAll();
            }
          }
        },
        { label: "Later", cls: "btn--ghost" }
      ]
    });
  }

  /* --------------------------------------------------------------------------
     NAVIGATION & GLOBAL CONTROLS
     -------------------------------------------------------------------------- */
  const VIEW_LABELS = {
    characters: "My Characters",
    games: "Games & GM Console",
    builder: "A.R.C. Creation",
    sheet: "Player Sheet",
    playwall: "Playwalled Documents",
    "gm-playwall": "Playwalled Archive",
    references: "References"
  };

  const SHEET_SUBSECTIONS = new Set(["overview", "wlb", "abilities", "relationships", "requisitions", "notes"]);
  let cbRefAccordionOpen = false;

  function openNavDrawer() {
    const drawer = document.getElementById("navDrawer");
    const backdrop = document.getElementById("navDrawerBackdrop");
    const btn = document.getElementById("btnHamburger");
    document.body.classList.add("is-drawer-open");
    if (drawer) {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
    }
    if (backdrop) {
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
    }
    if (btn) btn.setAttribute("aria-expanded", "true");
  }

  function closeNavDrawer() {
    const drawer = document.getElementById("navDrawer");
    const backdrop = document.getElementById("navDrawerBackdrop");
    const btn = document.getElementById("btnHamburger");
    document.body.classList.remove("is-drawer-open");
    if (drawer) {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
    }
    if (backdrop) {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
    }
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  function toggleNavDrawer() {
    const drawer = document.getElementById("navDrawer");
    if (drawer && drawer.classList.contains("is-open")) closeNavDrawer();
    else openNavDrawer();
  }

  function setActiveSheetJump(subSectionKey) {
    document.querySelectorAll("[data-sheet-jump]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.sheetJump === subSectionKey);
    });
  }

  function setPrintPreview(entering) {
    closeNavDrawer();
    if (entering && activeTab !== "sheet") {
      switchTab("sheet");
    }
    document.body.classList.toggle("is-print-preview", entering);
    const previewBar = document.getElementById("printPreviewBar");
    if (previewBar) previewBar.hidden = !entering;
    const printBtn = document.getElementById("btnPrintView");
    if (printBtn) {
      printBtn.textContent = entering ? "Exit Print Preview" : "Print / Print Preview";
    }
    if (entering) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function isArcCreationComplete() {
    return getArcMissingSteps().length === 0;
  }

  function getArcMissingSteps() {
    const missing = [];
    const a = getAnomaly();
    const r = getReality();
    const c = getCompetency();
    if (!a) missing.push("Anomaly");
    if (a && a.detailTable && !(state.anomalyDetail || "").trim()) missing.push(a.detailTable.title);
    if (!r) missing.push("Reality");
    if (r && r.detailTable && !(state.realityDetail || "").trim()) missing.push(r.detailTable.title);
    if (!c) missing.push("Competency");
    if (c && c.detailTable && !(state.competencyDetail || "").trim()) missing.push(c.detailTable.title);
    const hasClosest = state.closestRelIndex === 0 || state.closestRelIndex === 1 || state.closestRelIndex === 2;
    if (!hasClosest) missing.push("Closest Relationship");
    const rels = state.relationships || [];
    const relFieldsDone =
      rels.length >= 3 &&
      [0, 1, 2].every((i) => rels[i] && (rels[i].name || "").trim() && (rels[i].playedBy || "").trim());
    if (!relFieldsDone) missing.push("All 3 Relationship Names & Played By");
    if (getAssessmentAnsweredCount() < 3) missing.push("1·2·3 Self-Assessment");
    return missing;
  }

  function switchTab(tabId, subSectionKey = null) {
    closeNavDrawer();
    if (document.body.classList.contains("is-print-preview")) {
      setPrintPreview(false);
    }

    if (SHEET_SUBSECTIONS.has(tabId)) {
      subSectionKey = tabId;
      tabId = "sheet";
    }

    if (tabId === "gm-playwall" && (!currentUser || currentUser.role !== "gm")) {
      tabId = state.arcLocked ? "sheet" : "builder";
    }

    if (currentUser && currentUser.role === "gm" && tabId === "characters") {
      tabId = "games";
    }

    if (tabId === "builder" && (state.arcLocked || (currentUser && currentUser.role === "gm" && !inspectedCharacterId))) {
      tabId = currentUser && currentUser.role === "gm" && !inspectedCharacterId ? "games" : "sheet";
    }

    if ((tabId === "sheet" || tabId === "playwall" || tabId === "notes") && !inspectedCharacterId) {
      if (currentUser && currentUser.role === "gm") {
        tabId = "games";
      } else if (activeCharacterId && !state.arcLocked) {
        tabId = "builder";
        showToast("Select your Anomaly, Reality, Competency, Closest Anchor, and 1·2·3 QAs first.");
      }
    }

    if (!VIEW_LABELS[tabId]) {
      tabId = currentUser && currentUser.role === "gm" && !inspectedCharacterId ? "games" : (state.arcLocked ? "sheet" : "builder");
    }

    activeTab = tabId;
    document.querySelectorAll(".drawer-nav-btn[data-tab]").forEach((btn) => {
      const isMatch = btn.dataset.tab === tabId;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.panel === tabId);
    });

    if (tabId === "characters") {
      flushServerSave().then(refreshCharactersList);
    } else if (tabId === "games") {
      flushServerSave().then(refreshGamesList);
    } else if (tabId === "gm-playwall") {
      renderGmPlaywallArchive();
    }
    syncFloatingBackButtonUi();

    if (tabId === "sheet") {
      const targetKey = subSectionKey && SHEET_SUBSECTIONS.has(subSectionKey) ? subSectionKey : "overview";
      setActiveSheetJump(targetKey);
      if (subSectionKey && SHEET_SUBSECTIONS.has(subSectionKey)) {
        const sec = document.getElementById(`sheet-sec-${subSectionKey}`);
        if (sec) {
          requestAnimationFrame(() => {
            sec.scrollIntoView({ behavior: "smooth", block: "start" });
          });
          return;
        }
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initGlobalEvents() {
    const btnHamburger = document.getElementById("btnHamburger");
    const btnCloseDrawer = document.getElementById("btnCloseDrawer");
    const navBackdrop = document.getElementById("navDrawerBackdrop");
    if (btnHamburger) btnHamburger.addEventListener("click", toggleNavDrawer);
    if (btnCloseDrawer) btnCloseDrawer.addEventListener("click", closeNavDrawer);
    if (navBackdrop) navBackdrop.addEventListener("click", closeNavDrawer);

    document.querySelectorAll(".drawer-nav-btn[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll("[data-sheet-jump]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab("sheet", btn.dataset.sheetJump));
    });

    document.getElementById("topArcSummary").addEventListener("click", () => {
      if (state.arcLocked) switchTab("sheet");
    });

    const confirmArcCreation = async () => {
      const missing = getArcMissingSteps();
      if (missing.length) {
        showToast(`Complete before proceeding: ${missing.join(", ")}`);
        return;
      }
      state.arcLocked = true;
      saveState();
      await flushServerSave();
      updateDrawerAccountUi();
      renderAll();
      switchTab("sheet");
      showToast("Character A.R.C. confirmed & locked!");
    };
    document.getElementById("btnGoToSheet").addEventListener("click", confirmArcCreation);

    document.querySelectorAll("[data-jump]").forEach((el) => {
      el.addEventListener("click", () => switchTab(el.dataset.jump));
    });

    // Unified Print / Print Preview
    const btnPrintView = document.getElementById("btnPrintView");
    const btnExitPrintPreview = document.getElementById("btnExitPrintPreview");
    const btnTriggerBrowserPrint = document.getElementById("btnTriggerBrowserPrint");
    if (btnPrintView) {
      btnPrintView.addEventListener("click", () => {
        const entering = !document.body.classList.contains("is-print-preview");
        setPrintPreview(entering);
      });
    }
    if (btnExitPrintPreview) {
      btnExitPrintPreview.addEventListener("click", () => setPrintPreview(false));
    }
    if (btnTriggerBrowserPrint) {
      btnTriggerBrowserPrint.addEventListener("click", () => {
        renderPrintDossier();
        window.print();
      });
    }
    window.addEventListener("beforeprint", renderPrintDossier);

    // Passive scroll-spy for Player Sheet sections
    window.addEventListener(
      "scroll",
      () => {
        if (activeTab !== "sheet" || document.body.classList.contains("is-print-preview")) return;
        const keys = ["overview", "wlb", "abilities", "relationships", "requisitions"];
        let current = "overview";
        for (const key of keys) {
          const el = document.getElementById(`sheet-sec-${key}`);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= 165) current = key;
        }
        setActiveSheetJump(current);
      },
      { passive: true }
    );

    // Escape key closes drawer or exits print preview
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      const drawer = document.getElementById("navDrawer");
      if (drawer && drawer.classList.contains("is-open")) {
        closeNavDrawer();
      } else if (document.body.classList.contains("is-print-preview")) {
        const anyModalOpen = Array.from(document.querySelectorAll(".modal-backdrop")).some((m) => !m.hidden);
        if (!anyModalOpen) setPrintPreview(false);
      }
    });

    // Reset QA to Max (only remaining action on top of Player Sheet)
    document.getElementById("btnResetQA").addEventListener("click", () => {
      DATA.QUALITIES.forEach((q) => (state.qaSpent[q] = 0));
      saveState();
      renderQualityAssurances();
      renderAbilities();
      showToast("All Quality Assurances restored to MAX!");
    });

    // Identity inputs
    const bindInput = (id, key, after) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("input", () => {
        state[key] = el.value;
        saveState();
        if (after) after();
      });
    };
    bindInput("fieldName", "name", syncCharacterNameDisplays);
    bindInput("fieldPronouns", "pronouns");
    bindInput("fieldTitle", "title");
    bindInput("fieldStanding", "standing");
    bindInput("fieldDeptWork", "deptWork");
    bindInput("fieldEmergencyContact", "emergencyContact");
    bindInput("fieldEmergencyRel", "emergencyRel");
    bindInput("fieldSalary", "salary");
    bindInput("fieldNotes", "notes");

    // Numeric counters (+ / - and direct edit)
    document.querySelectorAll("[data-counter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.counter;
        const delta = parseInt(btn.dataset.delta, 10);
        state[key] = Math.max(0, (parseInt(state[key], 10) || 0) + delta);
        saveState();
        syncCounters();
      });
    });

    [
      ["counterCommendations", "commendations"],
      ["counterDemerits", "demerits"],
      ["counterBurnout", "burnout"],
      ["counterMvp", "mvp"],
      ["counterProbation", "probation"]
    ].forEach(([id, key]) => {
      const el = document.getElementById(id);
      el.addEventListener("input", () => {
        state[key] = Math.max(0, parseInt(el.value, 10) || 0);
        saveState();
      });
    });

    // Auto-strike toggle
    document.getElementById("toggleAutoStrike").addEventListener("change", (e) => {
      state.autoStrike = e.target.checked;
      saveState();
    });

    // Add buttons
    document.getElementById("btnAddUnlockedAbility").addEventListener("click", () => {
      state.extraAbilities.push({
        id: "xa_" + Date.now(),
        name: "",
        trigger: "",
        quality: "Attentiveness",
        success: "",
        bonusCondition: "For each additional 3",
        bonus: "",
        failure: ""
      });
      saveState();
      renderAbilities();
    });

    document.getElementById("btnAddRelationship").addEventListener("click", () => {
      state.relationships.push({
        id: "rel_" + Date.now(),
        name: "",
        playedBy: "",
        description: "",
        connection: 0,
        bonusId: "",
        bonus: "",
        active: false
      });
      saveState();
      renderRelationships();
      renderPrintDossier();
    });

    document.getElementById("btnAddRequisition").addEventListener("click", () => {
      state.requisitions.push({
        id: "req_" + Date.now(),
        name: "",
        code: "",
        effect: ""
      });
      saveState();
      renderRequisitions();
    });

    document.getElementById("btnAddTrack15").addEventListener("click", () => {
      state.customTracks.push({
        id: "ct_" + Date.now(),
        name: "",
        max: "15",
        size: 15,
        boxes: Array(15).fill(false)
      });
      saveState();
      renderCustomTracks();
    });

    document.getElementById("btnAddTrack30").addEventListener("click", () => {
      state.customTracks.push({
        id: "ct_" + Date.now(),
        name: "",
        max: "30",
        size: 30,
        boxes: Array(30).fill(false)
      });
      saveState();
      renderCustomTracks();
    });

    document.getElementById("btnAddTally").addEventListener("click", () => {
      state.customTallies.push({
        id: "tl_" + Date.now(),
        name: "",
        max: "",
        count: 0
      });
      saveState();
      renderCustomTracks();
    });

    // Reset entire sheet
    document.getElementById("btnResetAll").addEventListener("click", () => {
      if (!confirm("Reset the entire character sheet back to a fresh Agent?")) return;
      state = createDefaultState();
      saveState();
      updateDrawerAccountUi();
      renderAll();
      switchTab("builder");
      showToast("Character sheet reset.");
    });

    // Assessment modal (safe guards)
    const closeAssessBtn = document.getElementById("closeAssessmentModal");
    const doneAssessBtn = document.getElementById("doneAssessmentModal");
    const assessModal = document.getElementById("assessmentModal");
    if (closeAssessBtn) closeAssessBtn.addEventListener("click", closeAssessmentModal);
    if (doneAssessBtn) doneAssessBtn.addEventListener("click", closeAssessmentModal);
    if (assessModal) {
      assessModal.addEventListener("click", (e) => {
        if (e.target.id === "assessmentModal") closeAssessmentModal();
      });
    }

    // Playwalled Documents controls & Reader Modal
    const btnUnlock = document.getElementById("btnUnlockCode");
    const pwInput = document.getElementById("playwallCodeInput");
    if (btnUnlock && pwInput) {
      btnUnlock.addEventListener("click", () => {
        if (unlockManualCode(pwInput.value)) {
          pwInput.value = "";
        }
      });
      pwInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (unlockManualCode(pwInput.value)) {
            pwInput.value = "";
          }
        }
      });
    }
    const closePwBtn = document.getElementById("closePlaywallModal");
    const donePwBtn = document.getElementById("donePlaywallModal");
    const viewPwTabBtn = document.getElementById("btnViewInPlaywallTab");
    const pwModal = document.getElementById("playwallModal");
    if (closePwBtn) closePwBtn.addEventListener("click", closePlaywallModal);
    if (donePwBtn) donePwBtn.addEventListener("click", closePlaywallModal);
    if (viewPwTabBtn) {
      viewPwTabBtn.addEventListener("click", () => {
        const target = activeModalDocCode;
        closePlaywallModal();
        playwallFilter = "all";
        switchTab("playwall");
        renderPlaywall();
        if (target) {
          setTimeout(() => {
            const card = document.querySelector(`[data-pw-card="${target}"]`);
            if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 80);
        }
      });
    }
    if (pwModal) {
      pwModal.addEventListener("click", (e) => {
        if (e.target.id === "playwallModal") closePlaywallModal();
      });
    }

    // Character Update Prompt Modal & MVP/Probation WLB Quick-Mark buttons
    const closeCpBtn = document.getElementById("closeCharacterPrompt");
    const cpModal = document.getElementById("characterPromptModal");
    if (closeCpBtn) closeCpBtn.addEventListener("click", closeCharacterPrompt);
    if (cpModal) {
      cpModal.addEventListener("click", (e) => {
        if (e.target.id === "characterPromptModal") closeCharacterPrompt();
      });
    }
    const btnMvpBox = document.getElementById("btnMarkMvpBox");
    if (btnMvpBox) btnMvpBox.addEventListener("click", () => markWlbSpecialBox("competency", true));
    const btnProbBox = document.getElementById("btnMarkProbationBox");
    if (btnProbBox) btnProbBox.addEventListener("click", () => markWlbSpecialBox("anomaly", false));
  }

  /* Quick A.R.C. dropdowns were removed from the Player Sheet overview toolbar. */

  /* --------------------------------------------------------------------------
     A.R.C. SELECTION HANDLERS
     -------------------------------------------------------------------------- */
  function selectAnomaly(id, silent) {
    if (!DATA.ANOMALIES[id]) return;
    if (state.anomalyId !== id) {
      state.anomalyId = id;
      state.anomalyDetail = "";
      state.coreAbilityState = [
        { practiced: false, page: "", track0: [false, false, false], track1: [false, false, false] },
        { practiced: false, page: "", track0: [false, false, false], track1: [false, false, false] },
        { practiced: false, page: "", track0: [false, false, false], track1: [false, false, false] }
      ];
    }
    if (!silent) {
      saveState();
      document.querySelectorAll("#anomalyGrid [data-pick-anomaly]").forEach((btn) => {
        btn.classList.toggle("is-selected", btn.dataset.pickAnomaly === state.anomalyId);
      });
      renderStatusAndTopbar();
      renderAnomalyPreview();
      if (activeTab !== "builder") {
        renderPage1();
        renderAbilities();
      }
      showToast(`Anomaly selected: ${DATA.ANOMALIES[id].name}`);
    }
  }

  function selectReality(id, silent) {
    if (!DATA.REALITIES[id]) return;
    if (state.realityId !== id) {
      state.realityId = id;
      state.realityDetail = "";
      state.realityTrackMarks = [false, false, false, false];
      state.realityFractured = false;
      state.realityOnboardingAnswers = ["", "", ""];
      state.closestRelIndex = null;
      for (let i = 0; i < 3; i++) {
        if (state.relationships[i]) {
          state.relationships[i].connection = 3;
        }
      }
    }
    if (!silent) {
      saveState();
      document.querySelectorAll("#realityGrid [data-pick-reality]").forEach((btn) => {
        btn.classList.toggle("is-selected", btn.dataset.pickReality === state.realityId);
      });
      renderStatusAndTopbar();
      renderRealityPreview();
      if (activeTab !== "builder") {
        renderPage1();
        renderRelationships();
      }
      showToast(`Reality selected: ${DATA.REALITIES[id].name} — star your Closest Relationship!`);
    }
  }

  function setClosestRelationship(idx) {
    if (idx < 0 || idx > 2) return;
    while (state.relationships.length < 3) {
      state.relationships.push({
        id: "rel_" + (state.relationships.length + 1),
        name: "",
        playedBy: "",
        description: "",
        connection: 3,
        bonusId: "",
        bonus: "",
        active: false
      });
    }
    state.closestRelIndex = idx;
    for (let i = 0; i < 3; i++) {
      state.relationships[i].connection = i === idx ? 6 : 3;
    }
    saveState();
    renderStatusAndTopbar();
    // Update star buttons in place on builder to avoid flashing the drawer
    const rPreview = document.getElementById("realityPreview");
    if (rPreview && rPreview.querySelector("[data-builder-closest]")) {
      rPreview.querySelectorAll(".matrix-anchor-card").forEach((card, i) => {
        card.classList.toggle("is-closest", i === idx);
      });
      rPreview.querySelectorAll("[data-builder-closest]").forEach((btn) => {
        const isMatch = parseInt(btn.dataset.builderClosest, 10) === idx;
        btn.classList.toggle("is-closest", isMatch);
        btn.textContent = isMatch ? "★" : "☆";
        btn.setAttribute("aria-pressed", String(isMatch));
      });
      const panel = rPreview.querySelector(".closest-matrix-panel");
      if (panel) panel.classList.remove("needs-selection");
      const reqBadge = rPreview.querySelector(".closest-required-badge");
      if (reqBadge) {
        reqBadge.className = "closest-done-badge";
        reqBadge.textContent = "✓ Closest Starred";
      }
    } else {
      renderRealityPreview();
    }
    renderRelationships();
    showToast("Closest Relationship starred!");
  }

  function getBonusById(id) {
    return DATA.CONNECTION_BONUSES.find((b) => b.id === id) || null;
  }

  function getRelationshipBonusDisplay(rel) {
    if (rel.bonusId === "custom") {
      return { name: rel.bonus || "Custom Bonus", description: "" };
    }
    const found = getBonusById(rel.bonusId);
    if (found) {
      return { name: found.name, description: found.description };
    }
    if (rel.bonus) {
      return { name: rel.bonus, description: "" };
    }
    return { name: "", description: "" };
  }

  function selectCompetency(id, silent) {
    if (!DATA.COMPETENCIES[id]) return;
    if (state.competencyId !== id) {
      state.competencyId = id;
      state.competencyDetail = "";
      state.primeDirectiveChoice = 0;
      state.sanctionedDone = [false, false, false];
      state.assessmentChoices = [null, null, null];
      // Reset spent QA that might exceed new max
      DATA.QUALITIES.forEach((q) => {
        state.qaSpent[q] = 0;
      });
    }
    if (!silent) {
      saveState();
      document.querySelectorAll("#competencyGrid [data-pick-competency]").forEach((btn) => {
        btn.classList.toggle("is-selected", btn.dataset.pickCompetency === state.competencyId);
      });
      renderStatusAndTopbar();
      renderCompetencyPreview();
      if (activeTab !== "builder") {
        renderPage1();
        renderQualityAssurances();
        renderRequisitions();
      }
      showToast(`Competency selected: ${DATA.COMPETENCIES[id].fullName} — choose 1, 2, 3 Self-Assessment!`);
    }
  }

  function chooseAssessment(qIdx, optIdx) {
    state.assessmentChoices[qIdx] = optIdx;
    // Clamp spent QA to new max
    DATA.QUALITIES.forEach((q) => {
      const m = getQualityMax(q);
      if (state.qaSpent[q] > m) state.qaSpent[q] = m;
    });
    saveState();
    renderStatusAndTopbar();
    // Update assessment buttons & summary in place without flashing the whole Competency preview
    const cPreview = document.getElementById("competencyPreview");
    if (cPreview && cPreview.querySelector("[data-assess-q]")) {
      cPreview.querySelectorAll(`[data-assess-q="${qIdx}"]`).forEach((btn) => {
        btn.classList.toggle("is-chosen", parseInt(btn.dataset.assessOpt, 10) === optIdx);
      });
      const c = getCompetency();
      const bar = cPreview.querySelector(".assessment-summary-bar");
      if (c && bar) {
        const qaTotals = computeAssessmentQA();
        const chosenBadges = Object.entries(qaTotals)
          .filter(([, val]) => val > 0)
          .map(([q, val]) => `<span class="qa-summary-pill" data-tip-quality="${escapeHtml(q)}">+${val} ${escapeHtml(q)}</span>`)
          .join("");
        const totalAssigned = getAssessmentAnsweredCount() * 3;
        bar.innerHTML = `
          <div class="qa-pill-list">
            ${chosenBadges || '<span class="muted">Select one option for questions 1, 2, and 3 above to assign your 9 starting Quality Assurances.</span>'}
          </div>
          <strong style="color:${totalAssigned === 9 ? "var(--red)" : "var(--ink-muted)"};font-family:var(--font-mono)">
            ${totalAssigned} / 9 Starting QA Assigned
          </strong>
        `;
      }
    } else {
      renderCompetencyPreview();
    }
    renderQualityAssurances();
    renderAbilities();
    if (!document.getElementById("assessmentModal").hidden) {
      renderAssessmentModalBody();
    }
  }

  /* --------------------------------------------------------------------------
     RENDER: TOPBAR & BUILDER STATUS
     -------------------------------------------------------------------------- */
  function renderStatusAndTopbar() {
    const a = getAnomaly();
    const r = getReality();
    const c = getCompetency();
    const answered = getAssessmentAnsweredCount();

    document.getElementById("pillAnomaly").textContent = a ? a.name : "Select Anomaly";
    document.getElementById("pillReality").textContent = r ? r.name : "Select Reality";
    document.getElementById("pillCompetency").textContent = c ? c.name : "Select Competency";

    document.getElementById("statusAnomalyName").textContent = a ? a.name : "Not selected";
    document.getElementById("statusRealityName").textContent = r ? r.name : "Not selected";
    document.getElementById("statusCompetencyName").textContent = c ? c.fullName : "Not selected";
    document.getElementById("statusQaSummary").textContent = `${answered * 3} / 9 QA (${answered}/3 answered)`;

    const closestEl = document.getElementById("statusClosestSummary");
    const closestCard = document.getElementById("stepStatusClosest");
    if (closestEl && closestCard) {
      if (state.closestRelIndex === 0 || state.closestRelIndex === 1 || state.closestRelIndex === 2) {
        const rel = state.relationships[state.closestRelIndex];
        const relLabel = rel && rel.name.trim() ? rel.name.trim() : "Starred";
        closestEl.textContent = `★ ${relLabel}`;
        closestCard.classList.remove("is-attention");
      } else {
        closestEl.textContent = "Star Closest!";
        closestCard.classList.add("is-attention");
      }
    }

    const missing = getArcMissingSteps();
    const goBtn = document.getElementById("btnGoToSheet");
    const hintEl = document.getElementById("builderGateHint");
    if (goBtn) {
      goBtn.disabled = missing.length > 0;
      goBtn.hidden = missing.length > 0;
    }
    if (hintEl) {
      hintEl.textContent = missing.length
        ? `Still needed: ${missing.join(", ")}`
        : "All A.R.C. choices complete! Confirm to lock this character onto their sheet.";
    }
  }

  /* --------------------------------------------------------------------------
     RENDER: TAB 1 — A.R.C. BUILDER
     -------------------------------------------------------------------------- */
  function renderBuilder() {
    // Anomaly grid
    const aGrid = document.getElementById("anomalyGrid");
    aGrid.innerHTML = Object.values(DATA.ANOMALIES)
      .map((a) => {
        const selected = a.id === state.anomalyId ? "is-selected" : "";
        const abilitiesHtml = a.abilities
          .map(
            (ab, idx) =>
              `<span class="arc-hover-chip arc-hover-chip--a" data-tip-ability="${escapeHtml(a.id)}:${idx}"><span class="arc-hover-name">${escapeHtml(
                ab.name
              )}</span><span class="arc-hover-sep"> - </span><span class="arc-hover-qual" data-tip-quality="${escapeHtml(
                ab.quality
              )}">${escapeHtml(ab.quality)}</span></span>`
          )
          .join(`<span class="arc-hover-pipe" aria-hidden="true">|</span>`);
        return `
          <button type="button" class="arc-option-card ${selected}" data-pick-anomaly="${a.id}">
            <span class="opt-name">${escapeHtml(a.name)}</span>
            <span class="opt-tagline">${escapeHtml(a.tagline)}</span>
            <div class="opt-meta opt-meta--abilities">${abilitiesHtml}</div>
          </button>
        `;
      })
      .join("");
    aGrid.querySelectorAll("[data-pick-anomaly]").forEach((btn) => {
      btn.addEventListener("click", () => selectAnomaly(btn.dataset.pickAnomaly));
    });

    // Reality grid
    const rGrid = document.getElementById("realityGrid");
    rGrid.innerHTML = Object.values(DATA.REALITIES)
      .map((r) => {
        const selected = r.id === state.realityId ? "is-selected" : "";
        return `
          <button type="button" class="arc-option-card ${selected}" data-pick-reality="${r.id}">
            <span class="opt-name">${escapeHtml(r.name)}</span>
            <span class="opt-tagline">${escapeHtml(r.tagline)}</span>
            <div class="opt-meta opt-meta--reality">
              <span class="arc-hover-chip arc-hover-chip--r" data-tip-reality="${escapeHtml(r.id)}:trigger">Trigger: ${escapeHtml(
          r.triggerTitle
        )}</span>
              <span class="arc-hover-chip arc-hover-chip--r" data-tip-reality="${escapeHtml(r.id)}:release">Release: ${escapeHtml(
          r.burnoutTitle
        )}</span>
            </div>
          </button>
        `;
      })
      .join("");
    rGrid.querySelectorAll("[data-pick-reality]").forEach((btn) => {
      btn.addEventListener("click", () => selectReality(btn.dataset.pickReality));
    });

    // Competency grid
    const cGrid = document.getElementById("competencyGrid");
    cGrid.innerHTML = Object.values(DATA.COMPETENCIES)
      .map((c) => {
        const selected = c.id === state.competencyId ? "is-selected" : "";
        return `
          <button type="button" class="arc-option-card ${selected}" data-pick-competency="${c.id}">
            <span class="opt-name">${escapeHtml(c.name)}</span>
            <span class="opt-tagline">${escapeHtml(c.tagline)}</span>
            <div class="opt-meta opt-meta--comp">
              <span class="arc-hover-chip arc-hover-chip--c" data-tip-comp="${escapeHtml(c.id)}:prime">Prime Directive</span>
              <span class="arc-hover-chip arc-hover-chip--c" data-tip-comp="${escapeHtml(c.id)}:behaviors">Behaviors</span>
              <span class="arc-hover-chip arc-hover-chip--c" data-tip-comp="${escapeHtml(c.id)}:req">Req: ${escapeHtml(
          c.initialRequisition.name
        )}</span>
            </div>
          </button>
        `;
      })
      .join("");
    cGrid.querySelectorAll("[data-pick-competency]").forEach((btn) => {
      btn.addEventListener("click", () => selectCompetency(btn.dataset.pickCompetency));
    });

    renderAnomalyPreview();
    renderRealityPreview();
    renderCompetencyPreview();
  }

  function renderDetailTableHtml(table, currentVal, keyName) {
    if (!table) return "";
    const optsHtml = table.options
      .map((opt, idx) => {
        const active = currentVal === opt ? "is-active" : "";
        return `<button type="button" class="table-opt-btn ${active}" data-detail-key="${keyName}" data-detail-val="${escapeHtml(opt)}">${idx + 1}. ${escapeHtml(opt)}</button>`;
      })
      .join("");
    return `
      <div class="detail-table-picker">
        <div class="detail-table-head">
          <div>
            <strong>${escapeHtml(table.title)} <span style="color:var(--red);font-size:11px">(Required)</span></strong>
            <div class="muted" style="font-size:12px">${escapeHtml(table.prompt)}</div>
          </div>
        </div>
        <div class="detail-table-options">${optsHtml}</div>
        <input type="text" class="custom-detail-input" data-detail-input="${keyName}" value="${escapeHtml(currentVal)}" placeholder="Or type your own custom ${escapeHtml(table.title)}..." />
      </div>
    `;
  }

  function bindDetailTableEvents(container, table, stateKey) {
    if (!table) return;
    const inp = container.querySelector(`[data-detail-input="${stateKey}"]`);
    container.querySelectorAll(`[data-detail-key="${stateKey}"]`).forEach((btn) => {
      btn.addEventListener("click", () => {
        state[stateKey] = btn.dataset.detailVal;
        saveState();
        container.querySelectorAll(`[data-detail-key="${stateKey}"]`).forEach((b) => {
          b.classList.toggle("is-active", b.dataset.detailVal === state[stateKey]);
        });
        if (inp) inp.value = state[stateKey];
        renderStatusAndTopbar();
        renderPage1();
        renderAbilities();
      });
    });
    if (inp) {
      inp.addEventListener("input", () => {
        state[stateKey] = inp.value;
        saveState();
        container.querySelectorAll(`[data-detail-key="${stateKey}"]`).forEach((b) => {
          b.classList.toggle("is-active", b.dataset.detailVal === state[stateKey]);
        });
        renderStatusAndTopbar();
        renderPage1();
        renderAbilities();
      });
    }
  }

  function renderAnomalyPreview() {
    const a = getAnomaly();
    const wrap = document.getElementById("anomalyPreview");
    if (!a) {
      wrap.innerHTML = `<div class="drawer-box drawer-box--a"><p class="muted">Select an Anomaly above to view its 3 core abilities, success effects, bonuses, and failure consequences.</p></div>`;
      return;
    }
    wrap.innerHTML = `
      <div class="drawer-box drawer-box--a">
        <div class="drawer-header">
          <div>
            <h3 class="drawer-title" style="color:var(--blue)">${escapeHtml(a.name)}</h3>
            <div class="drawer-tagline">${escapeHtml(a.tagline)}</div>
          </div>
          <span class="arc-chip arc-chip--a"><span class="chip-tri">A</span> 3 Core Abilities Auto-Filled</span>
        </div>
        <p class="drawer-desc">${escapeHtml(a.description)}</p>
        <div class="preview-cols">
          ${a.abilities
            .map(
              (ab) => `
            <div class="preview-mini-card">
              <h4>${escapeHtml(ab.name)} <span class="mini-tag" style="background:var(--blue-soft);color:var(--blue);margin-left:4px">${escapeHtml(ab.quality)}</span></h4>
              <p>${escapeHtml(ab.trigger)}</p>
              <div class="preview-outcomes">
                <div class="preview-outcome-line--ok"><strong>✓ Success:</strong> ${escapeHtml(ab.success)}</div>
                <div class="preview-outcome-line--bonus"><strong>★ ${escapeHtml(ab.bonusCondition)}:</strong> ${escapeHtml(ab.bonus)}</div>
                <div class="preview-outcome-line--fail"><strong>✕ Failure:</strong> ${escapeHtml(ab.failure)}</div>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
        ${renderDetailTableHtml(a.detailTable, state.anomalyDetail, "anomalyDetail")}
      </div>
    `;
    bindDetailTableEvents(wrap, a.detailTable, "anomalyDetail");
    applyRedThrees(wrap);
  }

  function buildBonusSelectHtml(rel, idx, scopeAttr) {
    const curVal = rel.bonusId || (rel.bonus ? "custom" : "");
    return `
      <select class="rel-bonus-select" ${scopeAttr}="${idx}">
        <option value="" ${curVal === "" ? "selected" : ""}>— Choose Connection Bonus (optional) —</option>
        ${DATA.CONNECTION_BONUSES.map(
          (b) => `<option value="${b.id}" ${curVal === b.id ? "selected" : ""}>${escapeHtml(b.name)}</option>`
        ).join("")}
        <option value="custom" ${curVal === "custom" ? "selected" : ""}>Custom Connection Bonus...</option>
      </select>
    `;
  }

  function renderRealityPreview() {
    const r = getReality();
    const wrap = document.getElementById("realityPreview");
    if (!r) {
      wrap.innerHTML = `<div class="drawer-box drawer-box--r"><p class="muted">Select a Reality above to view its Reality Trigger, Burnout Release, and star your closest Relationship.</p></div>`;
      return;
    }

    const needClosest = state.closestRelIndex !== 0 && state.closestRelIndex !== 1 && state.closestRelIndex !== 2;

    const matrixCardsHtml = r.relationshipMatrix
      .map((m, idx) => {
        const rel = state.relationships[idx] || { name: "", playedBy: "", connection: 3, bonusId: "", bonus: "" };
        const isClosest = state.closestRelIndex === idx;

        return `
          <div class="matrix-anchor-card ${isClosest ? "is-closest" : ""}">
            <div class="matrix-anchor-top matrix-anchor-top--star">
              <div class="matrix-anchor-prompt">${escapeHtml(m.prompt)}</div>
              <button
                type="button"
                class="btn-rel-star ${isClosest ? "is-closest" : ""}"
                data-builder-closest="${idx}"
                aria-label="${isClosest ? "Closest relationship selected" : "Star as closest relationship"}"
                aria-pressed="${isClosest ? "true" : "false"}"
                title="${isClosest ? "Closest relationship" : "Star as closest relationship"}"
              >${isClosest ? "★" : "☆"}</button>
            </div>
            <div class="matrix-anchor-examples">Examples: ${escapeHtml(m.examples)}</div>
            <div class="matrix-anchor-inputs">
              <input type="text" class="matrix-input" data-builder-rel="${idx}" data-field="name" value="${escapeHtml(rel.name)}" placeholder="Relationship Name (Required)" required />
              <input type="text" class="matrix-input" data-builder-rel="${idx}" data-field="playedBy" value="${escapeHtml(rel.playedBy)}" placeholder="Played by (Required)" required />
            </div>
          </div>
        `;
      })
      .join("");

    wrap.innerHTML = `
      <div class="drawer-box drawer-box--r">
        <div class="drawer-header">
          <div>
            <h3 class="drawer-title" style="color:var(--yellow-dark)">${escapeHtml(r.name)}</h3>
            <div class="drawer-tagline">${escapeHtml(r.tagline)}</div>
          </div>
          <span class="arc-chip arc-chip--r"><span class="chip-tri">R</span> Track: ${escapeHtml(r.trackName)} (4 Boxes)</span>
        </div>
        <p class="drawer-desc">${escapeHtml(r.description)}</p>
        <div class="preview-cols">
          <div class="preview-mini-card">
            <h4 style="color:var(--yellow-dark)">Reality Trigger: ${escapeHtml(r.triggerTitle)}</h4>
            <p>${escapeHtml(r.triggerText.split("\n\n")[0])}</p>
          </div>
          <div class="preview-mini-card">
            <h4 style="color:var(--yellow-dark)">Burnout Release: ${escapeHtml(r.burnoutTitle)}</h4>
            <p>${escapeHtml(r.burnoutText)}</p>
          </div>
        </div>
        ${renderDetailTableHtml(r.detailTable, state.realityDetail, "realityDetail")}

        <!-- Relationships + Closest Star Picker -->
        <div class="closest-matrix-panel ${needClosest ? "needs-selection" : ""}">
          <div class="closest-matrix-head">
            <div>
              <h3>Relationships</h3>
              <p>Star the relationship which you have the closest connection to.</p>
            </div>
            ${
              needClosest
                ? `<span class="closest-required-badge">Action Needed: Star 1 Closest</span>`
                : `<span class="closest-done-badge">✓ Closest Starred</span>`
            }
          </div>
          <div class="matrix-anchors-grid">${matrixCardsHtml}</div>
        </div>
      </div>
    `;

    bindDetailTableEvents(wrap, r.detailTable, "realityDetail");
    applyRedThrees(wrap);

    wrap.querySelectorAll("[data-builder-closest]").forEach((btn) => {
      btn.addEventListener("click", () => setClosestRelationship(parseInt(btn.dataset.builderClosest, 10)));
    });
    wrap.querySelectorAll("[data-builder-rel]").forEach((el) => {
      el.addEventListener("input", () => {
        const idx = parseInt(el.dataset.builderRel, 10);
        state.relationships[idx][el.dataset.field] = el.value;
        saveState();
        renderStatusAndTopbar();
        renderRelationships();
        renderPrintDossier();
      });
    });
  }

  function buildAssessmentQuestionsHtml(comp) {
    const qaTotals = computeAssessmentQA();
    const chosenBadges = Object.entries(qaTotals)
      .filter(([, val]) => val > 0)
      .map(([q, val]) => `<span class="qa-summary-pill" data-tip-quality="${escapeHtml(q)}">+${val} ${escapeHtml(q)}</span>`)
      .join("");

    const questionsHtml = comp.assessment
      .map((item, qIdx) => {
        const chosen = state.assessmentChoices[qIdx];
        const optsHtml = item.options
          .map((opt, optIdx) => {
            const isChosen = chosen === optIdx ? "is-chosen" : "";
            return `
              <button type="button" class="assess-opt-btn ${isChosen}" data-assess-q="${qIdx}" data-assess-opt="${optIdx}">
                <span class="assess-opt-text">▸ ${escapeHtml(opt.text)}</span>
                <span class="assess-qa-badge" data-tip-quality="${escapeHtml(opt.quality)}">+${opt.amount} ${escapeHtml(opt.quality)}</span>
              </button>
            `;
          })
          .join("");
        return `
          <div class="assess-q-card">
            <div class="assess-q-header">
              <span class="assess-num">${qIdx + 1}</span>
              <span class="assess-q-text">${escapeHtml(item.q)}</span>
            </div>
            <div class="assess-options">${optsHtml}</div>
          </div>
        `;
      })
      .join("");

    const totalAssigned = getAssessmentAnsweredCount() * 3;
    return `
      <div class="assessment-questions">${questionsHtml}</div>
      <div class="assessment-summary-bar">
        <div class="qa-pill-list">
          ${chosenBadges || '<span class="muted">Select one option for questions 1, 2, and 3 above to assign your 9 starting Quality Assurances.</span>'}
        </div>
        <strong style="color:${totalAssigned === 9 ? "var(--red)" : "var(--ink-muted)"};font-family:var(--font-mono)">
          ${totalAssigned} / 9 Starting QA Assigned
        </strong>
      </div>
    `;
  }

  function renderCompetencyPreview() {
    const c = getCompetency();
    const wrap = document.getElementById("competencyPreview");
    if (!c) {
      wrap.innerHTML = `<div class="drawer-box drawer-box--c"><p class="muted">Select a Competency above to view its Prime Directive, Sanctioned Behaviors, Initial Requisition, and 1·2·3 Self-Assessment.</p></div>`;
      return;
    }

    const primeHtml =
      c.primeDirectiveOptions.length > 1
        ? `<div class="prime-choice-group">
            <span class="muted" style="font-size:11.5px">Choose one Prime Directive rule:</span>
            ${c.primeDirectiveOptions
              .map(
                (opt, i) => `
              <label class="prime-choice-opt ${state.primeDirectiveChoice === i ? "is-chosen" : ""}">
                <input type="radio" name="builderPrimeChoice" value="${i}" ${state.primeDirectiveChoice === i ? "checked" : ""} />
                <span>${escapeHtml(opt)}</span>
              </label>
            `
              )
              .join("")}
          </div>`
        : `<p>${escapeHtml(c.primeDirectiveOptions[0])}</p>`;

    wrap.innerHTML = `
      <div class="drawer-box drawer-box--c">
        <div class="drawer-header">
          <div>
            <h3 class="drawer-title" style="color:var(--red)">${escapeHtml(c.fullName)}</h3>
            <div class="drawer-tagline">${escapeHtml(c.tagline)}</div>
          </div>
          <span class="arc-chip arc-chip--c"><span class="chip-tri">C</span> "${escapeHtml(c.approvedPhrase)}"</span>
        </div>
        <p class="drawer-desc">${escapeHtml(c.description)}</p>
        <div class="preview-cols">
          <div class="preview-mini-card">
            <h4 style="color:var(--red)">Prime Directive: ${escapeHtml(c.primeDirectiveTitle)}</h4>
            ${primeHtml}
          </div>
          <div class="preview-mini-card">
            <h4 style="color:var(--red)">Sanctioned Behaviors</h4>
            <p>${c.sanctionedBehaviors.map((b) => `▸ ${escapeHtml(b)}`).join("<br/>")}</p>
          </div>
          <div class="preview-mini-card">
            <h4 style="color:var(--red)">Initial Requisition: ${escapeHtml(c.initialRequisition.name)}</h4>
            <p>${escapeHtml(c.initialRequisition.effect)}</p>
          </div>
        </div>
        ${renderDetailTableHtml(c.detailTable, state.competencyDetail, "competencyDetail")}

        <!-- 1, 2, 3 Self-Assessment Quality Assurances Selector -->
        <div class="assessment-panel">
          <div class="assessment-head">
            <div>
              <h3>Self-Assessment — Choose Your Quality Assurances (1, 2, 3)</h3>
              <p>Answer questions 1, 2, and 3 for <strong>${escapeHtml(c.fullName)}</strong> to increase your Maximum Quality Assurances by <strong>+3</strong> in each chosen Quality (9 total).</p>
            </div>
          </div>
          ${buildAssessmentQuestionsHtml(c)}
        </div>
      </div>
    `;

    bindDetailTableEvents(wrap, c.detailTable, "competencyDetail");
    applyRedThrees(wrap);

    wrap.querySelectorAll("[data-assess-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        chooseAssessment(parseInt(btn.dataset.assessQ, 10), parseInt(btn.dataset.assessOpt, 10));
      });
    });

    wrap.querySelectorAll('input[name="builderPrimeChoice"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        state.primeDirectiveChoice = parseInt(radio.value, 10);
        saveState();
        renderCompetencyPreview();
        renderPage1();
      });
    });
  }

  /* --------------------------------------------------------------------------
     RENDER: TAB 2 — AGENT SHEET (PAGE 1)
     -------------------------------------------------------------------------- */
  function syncCharacterNameDisplays() {
    document.querySelectorAll("[data-sync-name]").forEach((el) => {
      const trimmed = state.name.trim();
      el.textContent = trimmed || (el.classList.contains("nav-drawer-name") ? "New Agent" : "—");
    });
  }

  function syncCounters() {
    document.getElementById("counterCommendations").value = state.commendations;
    document.getElementById("counterDemerits").value = state.demerits;
    document.getElementById("counterBurnout").value = state.burnout;
    document.getElementById("counterMvp").value = state.mvp;
    document.getElementById("counterProbation").value = state.probation;
  }

  function renderPage1() {
    const a = getAnomaly();
    const r = getReality();
    const c = getCompetency();

    document.getElementById("fieldName").value = state.name;
    document.getElementById("fieldPronouns").value = state.pronouns;
    document.getElementById("fieldTitle").value = state.title;
    document.getElementById("fieldStanding").value = state.standing;
    syncCharacterNameDisplays();
    syncCounters();

    document.getElementById("p1AnomalyValue").textContent = a ? a.name : "—";
    document.getElementById("p1RealityValue").textContent = r ? r.name : "—";
    document.getElementById("p1CompetencyValue").textContent = c ? c.name : "—";

    // Reality Trigger + 4-box track
    document.getElementById("p1TriggerTitle").textContent = r ? `— ${r.triggerTitle}` : "";
    document.getElementById("p1TriggerText").textContent = r ? r.triggerText : "Select a Reality.";

    const trackWrap = document.getElementById("p1RealityTrackWrap");
    if (r) {
      trackWrap.hidden = false;
      document.getElementById("p1RealityTrackName").textContent = r.trackName;
      const boxContainer = document.getElementById("p1RealityTrackBoxes");
      const xTitle =
        r.id === "star"
          ? "When all 4 Fallen boxes are marked (or you give up on your goals), choose a new Reality"
          : "5th mark (while all 4 boxes are marked): triggers Reality loss — choose a new Reality";
      boxContainer.innerHTML =
        [0, 1, 2, 3]
          .map(
            (i) =>
              `<button type="button" class="four-box-btn ${state.realityTrackMarks[i] ? "is-marked" : ""}" data-rtrack="${i}">${i + 1}</button>`
          )
          .join("") +
        `<button type="button" class="four-track-x ${state.realityFractured ? "is-marked" : ""}" id="btnRealityFracture" title="${escapeHtml(xTitle)}">X</button>`;
      boxContainer.querySelectorAll("[data-rtrack]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = parseInt(btn.dataset.rtrack, 10);
          state.realityTrackMarks[idx] = !state.realityTrackMarks[idx];
          if (!state.realityTrackMarks.every(Boolean)) state.realityFractured = false;
          saveState();
          renderPage1();
          if (r.id === "star" && state.realityTrackMarks.every(Boolean)) {
            promptRealityFracture(r, true);
          }
        });
      });
      const fracBtn = document.getElementById("btnRealityFracture");
      if (fracBtn) {
        fracBtn.addEventListener("click", () => {
          if (!state.realityTrackMarks.every(Boolean)) {
            showToast(`Mark all 4 boxes in "${r.trackName}" before triggering (X).`);
            return;
          }
          state.realityFractured = !state.realityFractured;
          saveState();
          renderPage1();
          if (state.realityFractured) promptRealityFracture(r, false);
        });
      }
    } else {
      trackWrap.hidden = true;
    }

    // Burnout Release
    document.getElementById("p1BurnoutTitle").textContent = r ? `— ${r.burnoutTitle}` : "";
    document.getElementById("p1BurnoutText").textContent = r ? r.burnoutText : "Select a Reality.";

    // Prime Directive
    document.getElementById("p1PrimeTitle").textContent = c ? `— ${c.primeDirectiveTitle}` : "";
    const primeEl = document.getElementById("p1PrimeText");
    if (c) {
      if (c.primeDirectiveOptions.length > 1) {
        primeEl.innerHTML = `
          <div class="prime-choice-group">
            ${c.primeDirectiveOptions
              .map(
                (opt, i) => `
              <label class="prime-choice-opt ${state.primeDirectiveChoice === i ? "is-chosen" : ""}">
                <input type="radio" name="p1PrimeChoice" value="${i}" ${state.primeDirectiveChoice === i ? "checked" : ""} />
                <span>${escapeHtml(opt)}</span>
              </label>
            `
              )
              .join("")}
          </div>
        `;
        primeEl.querySelectorAll('input[name="p1PrimeChoice"]').forEach((radio) => {
          radio.addEventListener("change", () => {
            state.primeDirectiveChoice = parseInt(radio.value, 10);
            saveState();
            renderPage1();
            renderCompetencyPreview();
          });
        });
      } else {
        primeEl.textContent = c.primeDirectiveOptions[0];
      }
    }

    // Sanctioned Behaviors
    const sList = document.getElementById("p1SanctionedList");
    if (c) {
      sList.innerHTML = c.sanctionedBehaviors
        .map((beh, i) => {
          const done = state.sanctionedDone[i];
          return `
            <li class="sanctioned-item ${done ? "is-done" : ""}" data-sanctioned="${i}">
              <span class="sanctioned-tri">${done ? "▶" : "▷"}</span>
              <span>${escapeHtml(beh)}</span>
            </li>
          `;
        })
        .join("");
      sList.querySelectorAll("[data-sanctioned]").forEach((li) => {
        li.addEventListener("click", () => {
          const idx = parseInt(li.dataset.sanctioned, 10);
          const wasAllDone = state.sanctionedDone.every(Boolean);
          state.sanctionedDone[idx] = !state.sanctionedDone[idx];
          saveState();
          renderPage1();
          if (!wasAllDone && state.sanctionedDone.every(Boolean)) {
            promptSanctionedBonus();
          }
        });
      });
      const allDone = state.sanctionedDone.every(Boolean);
      document.getElementById("sanctionedBonusBadge").hidden = !allDone;
    }

    // Specialty detail strip
    const specItems = [];
    if (a && a.detailTable && state.anomalyDetail) {
      specItems.push(`<span><strong style="color:var(--blue)">${escapeHtml(a.detailTable.title)}:</strong> ${escapeHtml(state.anomalyDetail)}</span>`);
    }
    if (r && r.detailTable && state.realityDetail) {
      specItems.push(`<span><strong style="color:var(--yellow-dark)">${escapeHtml(r.detailTable.title)}:</strong> ${escapeHtml(state.realityDetail)}</span>`);
    }
    if (c && c.detailTable && state.competencyDetail) {
      specItems.push(`<span><strong style="color:var(--red)">${escapeHtml(c.detailTable.title)}:</strong> ${escapeHtml(state.competencyDetail)}</span>`);
    }
    const specStrip = document.getElementById("p1SpecialtyStrip");
    if (specItems.length > 0) {
      specStrip.hidden = false;
      specStrip.innerHTML = specItems.join("");
    } else {
      specStrip.hidden = true;
    }

    renderQualityAssurances();
  }

  /* Quality Assurances Right Column with Alternating 9-Triangle SVG Strip */
  function renderQualityAssurances() {
    const list = document.getElementById("qaList");
    const assess = computeAssessmentQA();
    const answered = getAssessmentAnsweredCount();

    const badgeEl = document.getElementById("qaTotalBadge");
    if (badgeEl) {
      badgeEl.textContent = `${answered * 3} / 9 Starting QA Assigned` + (answered === 3 ? " ✓" : "");
    }

    // 9 alternating triangles (▼ ▲ ▼ ▲ ▼ ▲ ▼ ▲ ▼), each width 34, step 20 -> total width ~198
    const pipW = 34;
    const pipH = 26;
    const step = 19;

    list.innerHTML = DATA.QUALITIES.map((q) => {
      const max = getQualityMax(q);
      const spent = Math.max(0, Math.min(max, state.qaSpent[q] || 0));
      const avail = max - spent;
      const fromAssess = assess[q] || 0;

      const polygons = Array.from({ length: 9 }, (_, i) => {
        const x = 4 + i * step;
        const isDown = i % 2 === 0;
        const pts = isDown
          ? `${x},2 ${x + pipW},2 ${x + pipW / 2},${pipH + 2}`
          : `${x + pipW / 2},2 ${x + pipW},${pipH + 2} ${x},${pipH + 2}`;

        let cls = "qa-pip--locked";
        let title = `${q}: Slot ${i + 1} (above MAX ${max})`;
        if (i < max) {
          if (i < spent) {
            cls = "qa-pip--spent";
            title = `${q}: Spent QA (${avail}/${max} remaining) — click to restore`;
          } else {
            cls = "qa-pip--available";
            title = `${q}: Available QA (${avail}/${max} remaining) — click to spend`;
          }
        }
        return `<polygon class="qa-pip ${cls}" points="${pts}" data-qa-pip="${q}" data-pip-idx="${i}"><title>${title}</title></polygon>`;
      }).join("");

      const svgW = 8 + 8 * step + pipW;

      return `
        <div class="qa-row ${fromAssess > 0 ? "qa-max-row--boosted" : ""}">
          <div class="qa-max-wrap" title="Maximum Quality Assurances for ${q} (Self-Assessment: +${fromAssess}, Bonus: ${state.qaBonusMax[q] >= 0 ? "+" : ""}${state.qaBonusMax[q]})">
            <svg class="qa-max-svg" viewBox="0 0 64 56" aria-hidden="true">
              <polygon points="32,3 62,54 2,54" fill="${max > 0 ? "#FADEE3" : "#F6EBEE"}" />
            </svg>
            <span class="qa-max-label">MAX</span>
            <span class="qa-max-num">${max}</span>
            <div class="qa-max-controls no-print">
              <button type="button" class="qa-mini-btn" data-qa-max="${q}" data-delta="-1" title="Decrease MAX">−</button>
              <button type="button" class="qa-mini-btn" data-qa-max="${q}" data-delta="1" title="Increase MAX (e.g. Competency Track)">+</button>
            </div>
          </div>
          <div class="qa-track-col">
            <div class="qa-name-line">
              <span class="qa-name qa-name--tip" data-tip-quality="${escapeHtml(q)}">${escapeHtml(q)}</span>
              <span class="qa-current-readout">${avail} / ${max} avail</span>
            </div>
            <svg class="qa-pips-svg" viewBox="0 0 ${svgW} ${pipH + 4}">
              ${polygons}
            </svg>
          </div>
        </div>
      `;
    }).join("");

    // Click MAX +/-
    list.querySelectorAll("[data-qa-max]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = btn.dataset.qaMax;
        const delta = parseInt(btn.dataset.delta, 10);
        const curMax = getQualityMax(q);
        const nextMax = Math.max(0, Math.min(9, curMax + delta));
        const actualDelta = nextMax - curMax;
        state.qaBonusMax[q] = (state.qaBonusMax[q] || 0) + actualDelta;
        if (state.qaSpent[q] > nextMax) state.qaSpent[q] = nextMax;
        saveState();
        renderQualityAssurances();
        renderAbilities();
      });
    });

    // Click triangle pip to spend / unspend QA
    list.querySelectorAll("[data-qa-pip]").forEach((poly) => {
      poly.addEventListener("click", () => {
        const q = poly.dataset.qaPip;
        const idx = parseInt(poly.dataset.pipIdx, 10);
        const max = getQualityMax(q);
        if (idx >= max) return;
        const spent = state.qaSpent[q] || 0;
        if (idx < spent) {
          state.qaSpent[q] = idx;
        } else {
          state.qaSpent[q] = idx + 1;
        }
        saveState();
        renderQualityAssurances();
        renderAbilities();
      });
    });
  }

  /* --------------------------------------------------------------------------
     ASSESSMENT MODAL (1, 2, 3 QUICK EDITOR)
     -------------------------------------------------------------------------- */
  function openAssessmentModal() {
    const modal = document.getElementById("assessmentModal");
    modal.hidden = false;
    renderAssessmentModalBody();
  }

  function closeAssessmentModal() {
    document.getElementById("assessmentModal").hidden = true;
  }

  function renderAssessmentModalBody() {
    const c = getCompetency();
    const body = document.getElementById("assessmentModalBody");
    const tally = document.getElementById("modalQaTally");
    if (!c) {
      body.innerHTML = `<p class="muted">Select a Competency first.</p>`;
      return;
    }
    document.getElementById("assessmentModalTitle").textContent = `${c.fullName} — Self-Assessment (1, 2, 3)`;
    body.innerHTML = `
      <p style="margin-bottom:14px;color:var(--ink-soft)">
        Answer each of the three questions below to increase your Maximum Quality Assurances by <strong>+3</strong> in the matching Quality.
      </p>
      ${buildAssessmentQuestionsHtml(c)}
    `;
    tally.textContent = `Assigned: ${getAssessmentAnsweredCount() * 3} / 9 QA`;

    body.querySelectorAll("[data-assess-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        chooseAssessment(parseInt(btn.dataset.assessQ, 10), parseInt(btn.dataset.assessOpt, 10));
      });
    });
  }

  /* --------------------------------------------------------------------------
     RENDER: TAB 3 — WORK/LIFE BALANCE (PAGE 2)
     -------------------------------------------------------------------------- */
  function renderWLB() {
    document.getElementById("toggleAutoStrike").checked = state.autoStrike;
    const container = document.getElementById("wlbTracksContainer");
    const order = ["competency", "reality", "anomaly"];

    container.innerHTML = order
      .map((key) => {
        const def = DATA.WLB_TRACKS[key];
        const boxes = state.wlb[key];
        const markedCount = boxes.filter((v) => v === 1).length;
        const struckCount = boxes.filter((v) => v === 2).length;

        const topRow = Array.from({ length: 15 }, (_, idx) => {
          const pos = idx + 1;
          return renderWlbBox(key, idx, def.codes[pos] || "", boxes[idx]);
        }).join("");

        // Bottom row snakes right-to-left: left visual col 0 is box index 29 (pos 30), col 14 is index 15 (pos 16)
        const bottomRow = Array.from({ length: 15 }, (_, col) => {
          const idx = 29 - col;
          const pos = idx + 1;
          return renderWlbBox(key, idx, def.codes[pos] || "", boxes[idx]);
        }).join("");

        let topLabelsHtml = "";
        let bottomLabelsHtml = "";
        if (def.topLabels) {
          topLabelsHtml = `<div class="wlb-standing-labels">${def.topLabels
            .map((l) => `<div class="standing-span" style="grid-column:${l.start} / span ${l.span}">${l.text}</div>`)
            .join("")}</div>`;
          bottomLabelsHtml = `<div class="wlb-standing-labels">${def.bottomLabels
            .map((l) => `<div class="standing-span" style="grid-column:${l.start} / span ${l.span}">${l.text}</div>`)
            .join("")}</div>`;
        }

        return `
          <div class="wlb-track-block wlb-track-block--${def.color}">
            <div class="wlb-track-head">
              <h3 class="wlb-track-title">${def.name}</h3>
              <span class="wlb-track-counts">Marked: <strong>${markedCount}</strong> · Struck: <strong>${struckCount}</strong> · Open: <strong>${30 - markedCount - struckCount}</strong></span>
            </div>
            ${topLabelsHtml}
            <div class="wlb-snake">
              <div class="wlb-row-wrap">
                <span class="wlb-row-marker">▶</span>
                <div class="wlb-row-boxes">${topRow}</div>
              </div>
              <div class="wlb-row-wrap">
                <span class="wlb-row-marker">●</span>
                <div class="wlb-row-boxes">${bottomRow}</div>
              </div>
            </div>
            ${bottomLabelsHtml}
            <div class="wlb-rules">
              <div class="wlb-rule-col">${escapeHtml(def.ruleLeft)}</div>
              <div class="wlb-rule-col">${escapeHtml(def.ruleRight)}</div>
            </div>
          </div>
        `;
      })
      .join("");

    // Bind clicks
    container.querySelectorAll(".wlb-box").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const trackKey = btn.dataset.track;
        const idx = parseInt(btn.dataset.idx, 10);
        if (e.shiftKey) {
          toggleWlbStrike(trackKey, idx);
        } else {
          toggleWlbMark(trackKey, idx);
        }
      });
      btn.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        toggleWlbStrike(btn.dataset.track, parseInt(btn.dataset.idx, 10));
      });
    });

    renderUnlockedDocs();
  }

  function renderWlbBox(trackKey, idx, code, val) {
    const cls = val === 1 ? "is-marked" : val === 2 ? "is-struck" : "";
    const statusText = val === 1 ? "Marked" : val === 2 ? "Struck out" : "Empty";
    return `<button type="button" class="wlb-box ${cls}" data-track="${trackKey}" data-idx="${idx}" title="Box #${idx + 1}${code ? " (" + code + ")" : ""} — ${statusText}. Click to mark, right-click/Shift+click to strike.">${escapeHtml(code)}</button>`;
  }

  function toggleWlbMark(trackKey, idx) {
    const arr = state.wlb[trackKey];
    const others = ["competency", "reality", "anomaly"].filter((k) => k !== trackKey);
    let newlyMarkedCode = null;
    let didMark = false;

    if (arr[idx] === 1) {
      arr[idx] = 0;
      if (state.autoStrike) {
        // Undo one strike from the end of each other track (lowest struck index from end)
        others.forEach((ok) => {
          const oa = state.wlb[ok];
          for (let i = 0; i < oa.length; i++) {
            if (oa[i] === 2) {
              oa[i] = 0;
              break;
            }
          }
        });
      }
    } else if (arr[idx] === 0) {
      arr[idx] = 1;
      didMark = true;
      if (state.autoStrike) {
        others.forEach((ok) => {
          const oa = state.wlb[ok];
          for (let i = oa.length - 1; i >= 0; i--) {
            if (oa[i] === 0) {
              oa[i] = 2;
              break;
            }
          }
        });
      }
      newlyMarkedCode = DATA.WLB_TRACKS[trackKey].codes[idx + 1] || null;
      if (newlyMarkedCode) {
        const entry = PLAYWALL[newlyMarkedCode];
        showToast(entry ? `Unlocked Playwalled Document ${newlyMarkedCode}: ${entry.title}` : `Marked Playwalled Document ${newlyMarkedCode}!`);
      }
    } else {
      // Struck -> unstrike
      arr[idx] = 0;
    }
    if (trackKey === "competency") {
      recalcCompetencyStanding();
    }
    saveState();
    renderWLB();
    renderPage1();
    renderPlaywall();
    renderAbilities();
    renderStatusAndTopbar();
    renderPrintDossier();

    if (didMark) {
      if (trackKey === "competency") promptCompetencyBoxMarked(idx + 1, newlyMarkedCode, false);
      else if (trackKey === "reality") promptRealityBoxMarked(idx + 1, newlyMarkedCode);
      else if (trackKey === "anomaly") promptAnomalyBoxMarked(idx + 1, newlyMarkedCode, false);
    }
  }

  function toggleWlbStrike(trackKey, idx) {
    const arr = state.wlb[trackKey];
    arr[idx] = arr[idx] === 2 ? 0 : 2;
    if (trackKey === "competency") recalcCompetencyStanding();
    saveState();
    renderWLB();
    renderPage1();
    renderPlaywall();
    renderAbilities();
    renderStatusAndTopbar();
    renderPrintDossier();
  }

  function renderUnlockedDocs() {
    const chips = [];
    ["competency", "reality", "anomaly"].forEach((key) => {
      const def = DATA.WLB_TRACKS[key];
      state.wlb[key].forEach((val, idx) => {
        const code = def.codes[idx + 1];
        if (val === 1 && code) {
          const entry = PLAYWALL[code];
          const label = entry ? `${code} · ${entry.title}` : code;
          chips.push(
            `<button type="button" class="doc-code-chip doc-code-chip--${def.color}" data-open-pw="${escapeHtml(code)}" title="Click to read ${escapeHtml(label)}">${escapeHtml(label)}</button>`
          );
        }
      });
    });
    const list = document.getElementById("unlockedDocsList");
    list.innerHTML = chips.length ? chips.join("") : `<span class="muted">None marked yet</span>`;
    list.querySelectorAll("[data-open-pw]").forEach((btn) => {
      btn.addEventListener("click", () => openPlaywallModal(btn.dataset.openPw));
    });
  }

  /* --------------------------------------------------------------------------
     PLAYWALLED DOCUMENTS ENGINE & READER (PER-CHARACTER PROGRESSION)
     -------------------------------------------------------------------------- */
  function computeUnlockedPlaywall() {
    const orderedCodes = [];
    const unlockedSet = new Set();
    const sourcesByCode = {};

    function addUnlock(rawCode, reason) {
      const code = String(rawCode || "").trim().toUpperCase();
      if (!code) return false;
      const isNew = !unlockedSet.has(code);
      if (isNew) {
        unlockedSet.add(code);
        orderedCodes.push(code);
        sourcesByCode[code] = [];
      }
      if (reason && !sourcesByCode[code].includes(reason)) {
        sourcesByCode[code].push(reason);
      }
      return isNew;
    }

    // 1. Work/Life Balance tracks (only marked boxes = 1, not struck = 2)
    ["competency", "reality", "anomaly"].forEach((key) => {
      const def = DATA.WLB_TRACKS[key];
      (state.wlb[key] || []).forEach((val, idx) => {
        const code = def.codes[idx + 1];
        if (val === 1 && code) {
          addUnlock(code, `${def.name} Track (#${idx + 1})`);
        }
      });
    });

    // 2. Core Anomaly Abilities (completed Be Known tracks: 1 or 3 boxes per answer)
    const a = getAnomaly();
    if (a && Array.isArray(a.abilities)) {
      a.abilities.forEach((ab, idx) => {
        const st = state.coreAbilityState[idx];
        if (!st || !Array.isArray(ab.answers)) return;
        ab.answers.forEach((ans, aIdx) => {
          const tr = aIdx === 0 ? st.track0 : st.track1;
          const reqBoxes = ans.boxes || 3;
          if (Array.isArray(tr) && tr.length >= reqBoxes && tr.slice(0, reqBoxes).every(Boolean) && ans.code) {
            addUnlock(ans.code, `Core Ability: ${ab.name}`);
          }
        });
      });
    }

    // 3. Manual / GM / GO TO unlocks
    (state.manualUnlockedDocs || []).forEach((code) => {
      addUnlock(code, "Manual / GM Code");
    });

    // 4. Fixed-point cascade across unlocked abilities, embedded tracks & R15 rule
    let changed = true;
    let guard = 0;
    while (changed && guard < 25) {
      changed = false;
      guard++;
      const snapshot = orderedCodes.slice();
      snapshot.forEach((code) => {
        const entry = PLAYWALL[code];
        if (!entry) return;

        // Ability Be Known tracks
        if (Array.isArray(entry.answers)) {
          const abSt = (state.playwallAbilityState || {})[code] || {};
          const reqBoxes = entry.questionBoxes || 3;
          entry.answers.forEach((ans, aIdx) => {
            const tr = abSt["track" + aIdx] || [];
            let full = tr.length >= reqBoxes;
            if (full) {
              for (let i = 0; i < reqBoxes; i++) {
                if (!tr[i]) {
                  full = false;
                  break;
                }
              }
            }
            if (full && ans.code) {
              if (addUnlock(ans.code, `Be Known: ${entry.title} (${code})`)) {
                changed = true;
              }
            }
          });
        }

        // Embedded track completion (e.g. Q3 -> T7, L10 -> O8, E1 -> J4)
        if (entry.track && entry.track.completeGoTo) {
          const trArr = (state.playwallTrackState || {})[code] || [];
          const size = entry.track.size || 0;
          if (size > 0 && trArr.length >= size && trArr.slice(0, size).every(Boolean)) {
            if (addUnlock(entry.track.completeGoTo, `Completed ${entry.track.name} (${code})`)) {
              changed = true;
            }
          }
        }
      });

      // Three-briefcase secret: B4 + L5 + C8 -> R15 (Rocket Watch)
      if (unlockedSet.has("B4") && unlockedSet.has("L5") && unlockedSet.has("C8")) {
        if (addUnlock("R15", "Unlocked B4 + L5 + C8")) {
          changed = true;
        }
      }
    }

    return { orderedCodes, unlockedSet, sourcesByCode };
  }

  function unlockManualCode(rawCode, openAfter = false) {
    const code = String(rawCode || "").trim().toUpperCase();
    if (!code) {
      showToast("Enter a Playwalled code (e.g., A3, T2, L10, J?)");
      return false;
    }
    const entry = PLAYWALL[code];
    if (!entry) {
      showToast(`Code "${code}" not found in the Playwalled Archive.`);
      return false;
    }

    const { unlockedSet } = computeUnlockedPlaywall();
    if (!Array.isArray(state.manualUnlockedDocs)) state.manualUnlockedDocs = [];
    const alreadyManual = state.manualUnlockedDocs.includes(code);
    const alreadyUnlocked = unlockedSet.has(code);

    if (!alreadyUnlocked && !alreadyManual) {
      state.manualUnlockedDocs.push(code);
      saveState();
      if (entry.category === "trap") {
        promptTrapDocument(code, entry);
      } else {
        showToast(`Unlocked ${code}: ${entry.title}`);
      }
    } else if (openAfter) {
      showToast(`Opened ${code}: ${entry.title}`);
    } else {
      showToast(`${code} (${entry.title}) is already unlocked for this character.`);
    }

    renderPlaywall();
    renderAbilities();
    renderPrintDossier();
    if (openAfter && entry.category !== "trap") openPlaywallModal(code);
    return true;
  }

  function removeManualCode(code) {
    if (!Array.isArray(state.manualUnlockedDocs)) return;
    state.manualUnlockedDocs = state.manualUnlockedDocs.filter((c) => c !== code);
    saveState();
    renderPlaywall();
    renderAbilities();
    renderPrintDossier();
    showToast(`Re-sealed manual code ${code}.`);
  }

  function addRequisitionPreset(preset) {
    if (!preset) return;
    if (!Array.isArray(state.requisitions)) state.requisitions = [];
    const dup = state.requisitions.some(
      (r) => r.name.trim().toLowerCase() === preset.name.trim().toLowerCase() && r.code.trim().toUpperCase() === preset.code.trim().toUpperCase()
    );
    if (dup) {
      showToast(`"${preset.name}" is already in Requisitions & Benefits.`);
      return;
    }
    const emptySlot = state.requisitions.find((r) => !r.name.trim() && !r.code.trim() && !r.effect.trim());
    if (emptySlot) {
      emptySlot.name = preset.name;
      emptySlot.code = preset.code;
      emptySlot.effect = preset.effect;
    } else {
      state.requisitions.push({
        id: "req_" + Date.now(),
        name: preset.name,
        code: preset.code,
        effect: preset.effect
      });
    }
    saveState();
    renderRequisitions();
    renderPrintDossier();
    showToast(`Added "${preset.name}" (${preset.code}) to Requisitions & Benefits!`);
  }

  function getPlaywallTrackArray(code, size) {
    if (!state.playwallTrackState || typeof state.playwallTrackState !== "object") {
      state.playwallTrackState = {};
    }
    const cur = Array.isArray(state.playwallTrackState[code]) ? state.playwallTrackState[code] : [];
    while (cur.length < size) cur.push(false);
    state.playwallTrackState[code] = cur;
    return cur;
  }

  function getPlaywallAbilityState(code, entry) {
    if (!state.playwallAbilityState || typeof state.playwallAbilityState !== "object") {
      state.playwallAbilityState = {};
    }
    if (!state.playwallAbilityState[code]) {
      state.playwallAbilityState[code] = { practiced: false, page: "", track0: [], track1: [], track2: [] };
    }
    const abSt = state.playwallAbilityState[code];
    const reqBoxes = (entry && entry.questionBoxes) || 3;
    [0, 1, 2].forEach((i) => {
      if (!Array.isArray(abSt["track" + i])) abSt["track" + i] = [];
      while (abSt["track" + i].length < reqBoxes) abSt["track" + i].push(false);
    });
    return abSt;
  }

  function getPlaywallWidgetState(code, id, defaultFn) {
    if (!state.playwallWidgets || typeof state.playwallWidgets !== "object") {
      state.playwallWidgets = {};
    }
    const key = `${code}_${id}`;
    if (state.playwallWidgets[key] === undefined) {
      state.playwallWidgets[key] = defaultFn();
    }
    return state.playwallWidgets[key];
  }

  function renderPlaywallEmbeddedTrackHtml(code, entry, options = {}) {
    if (!entry.track) return "";
    const size = entry.track.size || 0;
    const completeTarget = entry.track.completeGoTo;
    const targetEntry = completeTarget ? PLAYWALL[completeTarget] : null;
    if (options.isGmArchive) {
      return `
        <div class="pw-embedded-track">
          <div class="pw-embedded-track-head">
            <strong>${escapeHtml(entry.track.name || "Progress Track")}</strong>
            <span>${size} track boxes</span>
            ${
              completeTarget
                ? `<button type="button" class="pw-goto-btn is-unlocked" data-gm-pw-jump="${escapeHtml(completeTarget)}">📖 On completion → Jump to ${escapeHtml(completeTarget)}${targetEntry ? `: ${escapeHtml(targetEntry.title)}` : ""}</button>`
                : ""
            }
          </div>
        </div>
      `;
    }
    const arr = getPlaywallTrackArray(code, size);
    const filled = arr.slice(0, size).filter(Boolean).length;
    const isComplete = size > 0 && filled >= size;
    const resetActionHtml =
      isComplete && (entry.track.resetUnlockCode || entry.track.resetReplenishSixShooter)
        ? `<button type="button" class="pw-goto-btn is-unlocked" data-pw-track-reset="${escapeHtml(code)}">${escapeHtml(entry.track.resetActionLabel || "Reset Track & Activate")}</button>`
        : "";
    return `
      <div class="pw-embedded-track">
        <div class="pw-embedded-track-head">
          <strong>${escapeHtml(entry.track.name || "Progress Track")}</strong>
          <span>${filled} / ${size} marked</span>
          ${
            completeTarget
              ? isComplete
                ? `<button type="button" class="pw-goto-btn is-unlocked" data-open-pw="${escapeHtml(completeTarget)}">🔓 Complete → Open ${escapeHtml(completeTarget)}${targetEntry ? `: ${escapeHtml(targetEntry.title)}` : ""}</button>`
                : `<span class="pw-track-goal">On completion → Unlocks: <strong>${escapeHtml(completeTarget)}</strong></span>`
              : resetActionHtml
          }
        </div>
        <div class="pw-track-boxes">
          ${Array.from({ length: size }, (_, i) => {
            const on = !!arr[i];
            return `<button type="button" class="pw-track-box ${on ? "is-checked" : ""}" data-pw-track="${escapeHtml(code)}" data-pw-box="${i}" title="Mark box ${i + 1}">${on ? "✓" : i + 1}</button>`;
          }).join("")}
        </div>
      </div>
    `;
  }

  function renderPlaywallWidgetsHtml(code, entry, options = {}) {
    if (!Array.isArray(entry.widgets) || !entry.widgets.length) return "";
    return entry.widgets
      .map((w) => {
        if (w.type === "counter") {
          const val = getPlaywallWidgetState(code, w.id, () => w.initial ?? 0);
          return `
            <div class="pw-widget">
              <div class="pw-widget-row">
                <strong>${escapeHtml(w.label)}</strong>
                <div class="pw-widget-ctrl">
                  <button type="button" class="cnt-btn" data-pw-cnt="${escapeHtml(code)}:${escapeHtml(w.id)}" data-delta="-1" data-min="${w.min ?? 0}" data-max="${w.max ?? 99}">−</button>
                  <span class="pw-widget-val">${val} / ${w.max ?? 99}</span>
                  <button type="button" class="cnt-btn" data-pw-cnt="${escapeHtml(code)}:${escapeHtml(w.id)}" data-delta="1" data-min="${w.min ?? 0}" data-max="${w.max ?? 99}">+</button>
                  ${w.resetLabel ? `<button type="button" class="btn btn--sm btn--ghost" data-pw-cnt-reset="${escapeHtml(code)}:${escapeHtml(w.id)}" data-val="${w.initial ?? 0}">${escapeHtml(w.resetLabel)}</button>` : ""}
                </div>
              </div>
            </div>
          `;
        }
        if (w.type === "missionReport") {
          const rep = getPlaywallWidgetState(code, w.id, () => ({
            status: "",
            other: "",
            alias: "",
            behavior: "",
            focus: "",
            domain: "",
            looseEnds: ""
          }));
          return `
            <div class="pw-widget">
              <div class="pw-widget-head"><strong>Interactive Mission Report (A1)</strong></div>
              <div class="pw-widget-checks">
                ${["Neutralized", "Captured (+3C)", "Escaped (+3D)", "Other"].map((opt) => {
                  const active = rep.status === opt;
                  return `<label class="pw-check-pill ${active ? "is-checked" : ""}"><input type="radio" name="a1Status_${escapeHtml(code)}" value="${escapeHtml(opt)}" data-pw-a1-status="${escapeHtml(code)}:${escapeHtml(w.id)}" ${active ? "checked" : ""} /><span>${escapeHtml(opt)}</span></label>`;
                }).join("")}
              </div>
              <div class="pw-widget-grid">
                <input class="ability-input" placeholder="Alias..." value="${escapeHtml(rep.alias || "")}" data-pw-a1-field="${escapeHtml(code)}:${escapeHtml(w.id)}:alias" />
                <input class="ability-input" placeholder="Behavior..." value="${escapeHtml(rep.behavior || "")}" data-pw-a1-field="${escapeHtml(code)}:${escapeHtml(w.id)}:behavior" />
                <input class="ability-input" placeholder="Focus..." value="${escapeHtml(rep.focus || "")}" data-pw-a1-field="${escapeHtml(code)}:${escapeHtml(w.id)}:focus" />
                <input class="ability-input" placeholder="Domain..." value="${escapeHtml(rep.domain || "")}" data-pw-a1-field="${escapeHtml(code)}:${escapeHtml(w.id)}:domain" />
              </div>
              <div class="pw-actions-row" style="margin-top:8px">
                <button type="button" class="btn btn--sm btn--outline-blue" data-pw-a1-metric="comm:3">+3 Captured Commendations</button>
                <button type="button" class="btn btn--sm btn--outline-red" data-pw-a1-metric="dem:3">+3 Escaped Demerits</button>
                <button type="button" class="btn btn--sm btn--ghost" data-pw-a1-metric="comm:3">+3 Completed Report</button>
                <button type="button" class="btn btn--sm btn--primary" data-pw-a1-metric="comm:6">+6 Thorough Report</button>
              </div>
            </div>
          `;
        }
        if (w.type === "catchphrases") {
          const list = getPlaywallWidgetState(code, w.id, () => Array.from({ length: w.count || 6 }, () => ({ text: "", used: false })));
          return `
            <div class="pw-widget">
              <div class="pw-widget-head">
                <strong>Secret Three-Word Catchphrases</strong>
                <button type="button" class="btn btn--sm btn--ghost" data-pw-cp-clear="${escapeHtml(code)}:${escapeHtml(w.id)}">Clear Unused for New Mission</button>
              </div>
              <div class="pw-widget-grid">
                ${list
                  .map(
                    (item, idx) => `
                  <div class="pw-phrase-row ${item.used ? "is-locked" : ""}">
                    <input class="ability-input" placeholder="Phrase #${idx + 1} (3 words)" value="${escapeHtml(item.text || "")}" ${item.used ? "disabled" : ""} data-pw-cp-txt="${escapeHtml(code)}:${escapeHtml(w.id)}:${idx}" />
                    <label class="pw-check-inline"><input type="checkbox" ${item.used ? "checked" : ""} data-pw-cp-used="${escapeHtml(code)}:${escapeHtml(w.id)}:${idx}" /><span>Used (Retired)</span></label>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>
          `;
        }
        if (w.type === "plotArmor") {
          const hist = getPlaywallWidgetState(code, w.id, () => []);
          const opts = ["Scar", "Stand-In Dies", "Impostor", "Personality Shift", "Pass Connection", "Immaterial Ghost"];
          const lastTwo = hist.slice(-2);
          return `
            <div class="pw-widget">
              <div class="pw-widget-head">
                <strong>Plot Armor Usage Tracker (Must pick 2 different before repeating)</strong>
                ${hist.length ? `<button type="button" class="btn btn--sm btn--ghost" data-pw-pa-clear="${escapeHtml(code)}:${escapeHtml(w.id)}">Reset History</button>` : ""}
              </div>
              <div class="pw-actions-row">
                ${opts
                  .map((o) => {
                    const onCooldown = lastTwo.includes(o);
                    return `<button type="button" class="pw-filter-btn ${onCooldown ? "is-disabled-cd" : ""}" data-pw-pa-pick="${escapeHtml(code)}:${escapeHtml(w.id)}:${escapeHtml(o)}" title="${onCooldown ? "Used in last 2 triggers — pick another first" : "Record Plot Armor effect"}">${escapeHtml(o)}${onCooldown ? " (CD)" : ""}</button>`;
                  })
                  .join("")}
              </div>
              ${hist.length ? `<div class="muted" style="font-size:12px;margin-top:6px">Recent order: ${hist.slice(-5).map(escapeHtml).join(" → ")}</div>` : ""}
            </div>
          `;
        }
        if (w.type === "sponsorTable") {
          const defaults = [
            "Happened 40 hours prior",
            "In a different country",
            "One 3",
            "Exposure to a piece of fiction",
            "Wet Mouth Brand Chewing Gum & Dietary Supplement",
            "Two 3s",
            "Something blue",
            "A betrayal"
          ];
          const tbl = getPlaywallWidgetState(code, w.id, () => defaults.map((text) => ({ text, annoyed: 0 })));
          return `
            <div class="pw-widget">
              <div class="pw-widget-head">
                <strong>Editable Sponsorship Die (d8) Requirements</strong>
                <button type="button" class="btn btn--sm btn--ghost" data-pw-sp-reset="${escapeHtml(code)}:${escapeHtml(w.id)}">Restore Defaults</button>
              </div>
              <div class="pw-sponsor-list">
                ${tbl
                  .map(
                    (row, i) => `
                  <div class="pw-sponsor-row">
                    <span class="pw-sponsor-num">${i + 1}</span>
                    <input class="ability-input" value="${escapeHtml(row.text || "")}" data-pw-sp-txt="${escapeHtml(code)}:${escapeHtml(w.id)}:${i}" />
                    <div class="pw-sponsor-boxes" title="Annoyed count (after 3 more uses, replace requirement)">
                      ${[0, 1, 2].map((b) => `<button type="button" class="pw-track-box ${row.annoyed > b ? "is-checked" : ""}" data-pw-sp-ann="${escapeHtml(code)}:${escapeHtml(w.id)}:${i}:${b + 1}">${row.annoyed > b ? "✓" : b + 1}</button>`).join("")}
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>
          `;
        }
        if (w.type === "orbitList") {
          const list = getPlaywallWidgetState(code, w.id, () => Array.from({ length: 7 }, () => ({ text: "", done: false })));
          return `
            <div class="pw-widget">
              <div class="pw-widget-head">
                <strong>Inescapable Orbit Wish List (${list.filter((x) => !x.done && x.text.trim()).length} Active)</strong>
                <div style="display:flex;gap:6px">
                  <button type="button" class="btn btn--sm btn--ghost" data-pw-orb-act="${escapeHtml(code)}:${escapeHtml(w.id)}:add3">+3 New Slots</button>
                  <button type="button" class="btn btn--sm btn--ghost" data-pw-orb-act="${escapeHtml(code)}:${escapeHtml(w.id)}:reset7">Reset to 7</button>
                </div>
              </div>
              <div class="pw-widget-grid">
                ${list
                  .map(
                    (item, idx) => `
                  <div class="pw-phrase-row ${item.done ? "is-locked" : ""}">
                    <input class="ability-input" placeholder="Wish #${idx + 1}" value="${escapeHtml(item.text || "")}" ${item.done ? "disabled" : ""} data-pw-orb-txt="${escapeHtml(code)}:${escapeHtml(w.id)}:${idx}" />
                    <label class="pw-check-inline"><input type="checkbox" ${item.done ? "checked" : ""} data-pw-orb-done="${escapeHtml(code)}:${escapeHtml(w.id)}:${idx}" /><span>Crossed Off</span></label>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>
          `;
        }
        if (w.type === "stashList") {
          const st = getPlaywallWidgetState(code, w.id, () => ({ look: "Wheeled Backpack", items: [] }));
          const looks = ["Wheeled Backpack", "Messenger Bag", "Stuffed Tiger", "Freshness-Sealed Food Container", "To-Do List", "Spray Can", "Custom"];
          return `
            <div class="pw-widget">
              <div class="pw-widget-head">
                <strong>Personal Stash Inventory</strong>
                <select class="ability-input" style="width:auto" data-pw-stash-look="${escapeHtml(code)}:${escapeHtml(w.id)}">
                  ${looks.map((l) => `<option value="${escapeHtml(l)}" ${st.look === l ? "selected" : ""}>${escapeHtml(l)}</option>`).join("")}
                </select>
              </div>
              <div class="pw-actions-row" style="margin-bottom:8px">
                <input class="ability-input" style="flex:1;min-width:180px" id="stashNewItem_${escapeHtml(code)}" placeholder="Add stored object or Anomaly copy..." />
                <button type="button" class="btn btn--sm btn--primary" data-pw-stash-add="${escapeHtml(code)}:${escapeHtml(w.id)}">+ Store Item</button>
              </div>
              ${
                st.items.length
                  ? `<div class="pw-chip-list">${st.items
                      .map(
                        (it, idx) =>
                          `<span class="pw-stash-chip">${escapeHtml(it)} <button type="button" data-pw-stash-del="${escapeHtml(code)}:${escapeHtml(w.id)}:${idx}" title="Remove/Lost">×</button></span>`
                      )
                      .join("")}</div>`
                  : `<p class="muted" style="font-size:12px">No items stored yet.</p>`
              }
            </div>
          `;
        }
        if (w.type === "stepsUrgency") {
          const st = getPlaywallWidgetState(code, w.id, () => ({ steps: Array(7).fill(false) }));
          const hasUrgencyRel = state.relationships.some((r) => r.name.trim().toLowerCase() === "urgency");
          const step7Done = !!st.steps[6];
          const w6Unlocked = options.unlockedSet && options.unlockedSet.has("W6");
          return `
            <div class="pw-widget">
              <div class="pw-widget-head">
                <strong>Urgency Progression Tracker</strong>
                <button type="button" class="btn btn--sm ${hasUrgencyRel ? "btn--ghost" : "btn--outline-blue"}" data-pw-add-urgrel="${escapeHtml(code)}">${hasUrgencyRel ? "✓ Urgency Relationship Added" : "+ Add \"Urgency\" Relationship (2 Connection)"}</button>
              </div>
              <div class="pw-track-boxes" style="margin-bottom:8px">
                ${st.steps
                  .map((done, i) => `<button type="button" class="pw-track-box ${done ? "is-checked" : ""}" data-pw-step="${escapeHtml(code)}:${escapeHtml(w.id)}:${i}" title="Toggle Step ${i + 1}">${done ? "✓" : "Step " + (i + 1)}</button>`)
                  .join("")}
              </div>
              ${
                step7Done || w6Unlocked
                  ? `<button type="button" class="pw-goto-btn ${w6Unlocked ? "is-unlocked" : ""}" data-pw-goto="W6">${w6Unlocked ? "📖 Read W6: The Urgency's Location" : "➔ Step 7 Reached — Choice: Unlock & Open W6 (GM Directive)"}</button>`
                  : `<span class="muted" style="font-size:12px">Complete Steps 1–7 (rotating players/scenes) to unlock W6.</span>`
              }
            </div>
          `;
        }
        if (w.type === "t6Sacrifice") {
          const netRels = state.relationships.map((r, i) => ({ r, i })).filter((x) => x.r.connection >= 9);
          return `
            <div class="pw-widget">
              <div class="pw-widget-head"><strong>Erase a 9-Connection Relationship (Choice)</strong></div>
              ${
                netRels.length
                  ? netRels
                      .map(
                        ({ r, i }) => `
                      <div class="pw-t6-row">
                        <strong>${escapeHtml(r.name || "Relationship #" + (i + 1))} (9)</strong>
                        <div class="pw-actions-row">
                          <button type="button" class="btn btn--sm btn--outline-red" data-pw-t6="competency:${i}">Referral Bonus → Mark Next Competency Box</button>
                          <button type="button" class="btn btn--sm btn--outline-blue" data-pw-t6="anomaly:${i}">Devour → Mark Next Anomaly Box</button>
                        </div>
                      </div>`
                      )
                      .join("")
                  : `<p class="muted" style="font-size:12px">You currently have no Relationships at 9 Connection (Networked).</p>`
              }
            </div>
          `;
        }
        if (w.type === "tetherBuilder") {
          return renderTethersWidgetInner(code);
        }
        if (w.type === "regretForm") {
          const rf = getPlaywallWidgetState(code, w.id, () => ({ chosen: "", physicalForm: "" }));
          const forms = ["The Shield", "The Cloak", "The Weight", "The Light", "The Book"];
          return `
            <div class="pw-widget">
              <div class="pw-widget-head"><strong>Permanent Regret Manifestation</strong></div>
              <div class="pw-actions-row" style="margin-bottom:8px">
                ${forms.map((f) => `<button type="button" class="pw-filter-btn ${rf.chosen === f ? "is-active" : ""}" data-pw-rf-pick="${escapeHtml(code)}:${escapeHtml(w.id)}:${escapeHtml(f)}">${escapeHtml(f)}</button>`).join("")}
              </div>
              <input class="ability-input" placeholder="Describe the exact physical form of your new manifestation..." value="${escapeHtml(rf.physicalForm || "")}" data-pw-rf-form="${escapeHtml(code)}:${escapeHtml(w.id)}" />
            </div>
          `;
        }
        if (w.type === "urgencyEye") {
          const eye = getPlaywallWidgetState(code, w.id, () => ({ accepted: false, demeritsApplied: false, face: 1 }));
          return `
            <div class="pw-widget">
              <div class="pw-widget-head">
                <strong>The Urgency's Eye (d12 Counter)</strong>
                ${
                  !eye.accepted
                    ? `<button type="button" class="btn btn--sm btn--danger-ghost" data-pw-eye-accept="${escapeHtml(code)}:${escapeHtml(w.id)}">Accept the Eye (+40 Demerits)</button>`
                    : `<span class="pw-source-pill">✓ Accepted Eye (No Reality Retirement)</span>`
                }
              </div>
              <div class="pw-widget-row">
                <span>Current Face: <strong style="font-size:16px">${eye.face}</strong> ${eye.face <= 0 ? "(Unusable this mission)" : eye.face >= 7 ? "(Ready for -7 Effect!)" : ""}</span>
                <div class="pw-widget-ctrl">
                  <button type="button" class="btn btn--sm btn--outline-blue" data-pw-eye-op="${escapeHtml(code)}:${escapeHtml(w.id)}:inc">+1 Ability Used</button>
                  <button type="button" class="btn btn--sm btn--outline-red" ${eye.face < 7 ? "disabled" : ""} data-pw-eye-op="${escapeHtml(code)}:${escapeHtml(w.id)}:spend7">−7 Activate Effect</button>
                  <button type="button" class="btn btn--sm btn--ghost" data-pw-eye-op="${escapeHtml(code)}:${escapeHtml(w.id)}:dec">−1</button>
                  <button type="button" class="btn btn--sm btn--ghost" data-pw-eye-op="${escapeHtml(code)}:${escapeHtml(w.id)}:reset">New Mission (1)</button>
                </div>
              </div>
            </div>
          `;
        }
        if (w.type === "urgentsBond") {
          const ub = getPlaywallWidgetState(code, w.id, () => ({ bonded: [], released: [], forbiddenWords: "" }));
          const urgents = ["Scratch", "Pancake", "Gust", "Killswitch", "Leftmost", "Mantis", "Gregory", "Vagrant", "Ick", "Referee"];
          return `
            <div class="pw-widget">
              <div class="pw-widget-head">
                <strong>Captured Urgents (${ub.bonded.length} / 3 Bonded This Mission)</strong>
                ${ub.bonded.length > 3 ? `<span class="pw-cat-tag" style="color:var(--red)">Max 3 per mission!</span>` : ""}
              </div>
              <div class="pw-urgents-grid">
                ${urgents
                  .map((u) => {
                    const isBonded = ub.bonded.includes(u);
                    const isReleased = ub.released.includes(u);
                    return `
                      <div class="pw-urgent-cell ${isReleased ? "is-locked" : ""}">
                        <strong>${u}</strong>
                        <label class="pw-check-inline"><input type="checkbox" ${isBonded ? "checked" : ""} ${isReleased ? "disabled" : ""} data-pw-ub="${escapeHtml(code)}:${escapeHtml(w.id)}:bond:${u}" /><span>Bond</span></label>
                        <label class="pw-check-inline"><input type="checkbox" ${isReleased ? "checked" : ""} data-pw-ub="${escapeHtml(code)}:${escapeHtml(w.id)}:rel:${u}" /><span>Released</span></label>
                      </div>`;
                  })
                  .join("")}
              </div>
              <input class="ability-input" style="margin-top:8px" placeholder="Mantis (Commune) forgotten words removed forever..." value="${escapeHtml(ub.forbiddenWords || "")}" data-pw-ub-words="${escapeHtml(code)}:${escapeHtml(w.id)}" />
            </div>
          `;
        }
        if (w.type === "siphonShop") {
          const bought = getPlaywallWidgetState(code, w.id, () => []);
          const items = [
            { id: "7D", cost: 7, name: "Accelerated Development" },
            { id: "14D", cost: 14, name: "Self-Actualization" },
            { id: "21D", cost: 21, name: "Multitudes" },
            { id: "28D", cost: 28, name: "Dive" },
            { id: "42D", cost: 42, name: "Split" },
            { id: "49D", cost: 49, name: "Domain Creation" },
            { id: "56D", cost: 56, name: "Realized" }
          ];
          return `
            <div class="pw-widget">
              <div class="pw-widget-head">
                <strong>Siphon's Shop Purchase Log</strong>
                <span class="muted" style="font-size:12px">Current Demerits: <strong>${state.demerits || 0}</strong></span>
              </div>
              <div class="pw-actions-row">
                ${items
                  .map((it) => {
                    const count = bought.filter((x) => x === it.id).length;
                    return `<button type="button" class="btn btn--sm ${count ? "btn--outline-blue" : "btn--ghost"}" data-pw-siphon="${escapeHtml(code)}:${escapeHtml(w.id)}:${it.id}:${it.cost}">${it.id} ${escapeHtml(it.name)}${count ? ` (×${count})` : ""}</button>`;
                  })
                  .join("")}
              </div>
            </div>
          `;
        }
        if (w.type === "checklist") {
          const picked = getPlaywallWidgetState(code, w.id, () => []);
          return `
            <div class="pw-widget">
              <div class="pw-widget-head"><strong>${escapeHtml(w.label)} (${picked.length}/${(w.items || []).length})</strong></div>
              <div class="pw-actions-row">
                ${(w.items || [])
                  .map((item) => {
                    const on = picked.includes(item);
                    return `<button type="button" class="pw-filter-btn ${on ? "is-active" : ""}" data-pw-chk="${escapeHtml(code)}:${escapeHtml(w.id)}:${escapeHtml(item)}">${on ? "✓ " : ""}${escapeHtml(item)}</button>`;
                  })
                  .join("")}
              </div>
            </div>
          `;
        }
        return "";
      })
      .join("");
  }

  function renderTethersWidgetInner(contextCode) {
    const tethers = Array.isArray(state.tethers) ? state.tethers : [];
    const cats = ["Icon", "Family", "Creed", "Scar", "Ritual", "Shelter"];
    return `
      <div class="pw-widget">
        <div class="pw-widget-head">
          <strong>Forged Tethers (30 Connection = Permanent Reality Truth)</strong>
          <button type="button" class="btn btn--sm btn--outline-yellow" data-pw-tether-add="${escapeHtml(contextCode)}">+ Forge New Tether</button>
        </div>
        ${
          tethers.length
            ? `<div class="pw-tether-list">${tethers
                .map((t, idx) => {
                  const conn = Math.max(0, Math.min(30, t.connection || 0));
                  const done = conn >= 30;
                  return `
                    <div class="pw-tether-item ${done ? "is-complete" : ""}">
                      <div class="pw-tether-top">
                        <select class="ability-input" style="width:auto" data-pw-tether-field="${idx}:category">
                          ${cats.map((c) => `<option value="${c}" ${t.category === c ? "selected" : ""}>${c}</option>`).join("")}
                        </select>
                        <input class="ability-input" style="flex:1" placeholder="Tether Name / Truth..." value="${escapeHtml(t.name || "")}" data-pw-tether-field="${idx}:name" />
                        <button type="button" class="card-remove-btn" data-pw-tether-del="${idx}" title="Remove Tether">×</button>
                      </div>
                      <div class="pw-widget-row" style="margin-top:6px">
                        <span>Connection: <strong>${conn} / 30</strong> ${done ? "<strong>✓ UNCONTESTABLE TRUTH OF REALITY</strong>" : ""}</span>
                        <div class="pw-widget-ctrl">
                          <button type="button" class="cnt-btn" data-pw-tether-conn="${idx}:-1">−</button>
                          <button type="button" class="cnt-btn" data-pw-tether-conn="${idx}:1">+</button>
                          <button type="button" class="btn btn--sm btn--ghost" data-pw-tether-conn="${idx}:3">+3</button>
                        </div>
                      </div>
                    </div>`;
                })
                .join("")}</div>`
            : `<p class="muted" style="font-size:12px">No Tethers started yet. Click "+ Forge New Tether" to track a 30-Connection Reality truth.</p>`
        }
      </div>
    `;
  }

  function renderPlaywallCardHtml(code, entry, sources, options = {}) {
    const tone = entry.tone || "dark";
    const isGmArchive = Boolean(options.isGmArchive);
    const isManualOnly = !isGmArchive && (state.manualUnlockedDocs || []).includes(code) && sources.length === 1 && sources[0] === "Manual / GM Code";
    const categoryLabelMap = {
      competency: "Competency WLB",
      reality: "Reality WLB",
      anomaly: "Anomaly WLB",
      ability: "Anomaly Ability",
      retirement: "Retirement",
      special: "Special Dossier",
      trap: "Trap / Compliance Alert"
    };
    const catLabel = categoryLabelMap[entry.category] || "Document";

    const sourcesHtml = sources.map((s) => `<span class="pw-source-pill">${escapeHtml(s)}</span>`).join("");

    let bodyHtml = "";
    if (entry.kind === "ability") {
      bodyHtml = renderPlaywallAbilityBodyInner(code, entry, options.unlockedSet, options);
    } else {
      const metaHtml = entry.metaVoice
        ? `<div class="pw-meta-voice">${formatPlaywallText(entry.metaVoice)}</div>`
        : "";
      const secHtml = (entry.sections || [])
        .map(
          (sec) => `
          <div class="pw-section">
            ${sec.heading ? `<h4>${formatPlaywallText(sec.heading)}</h4>` : ""}
            ${sec.body ? `<p>${formatPlaywallText(sec.body)}</p>` : ""}
            ${
              Array.isArray(sec.bullets) && sec.bullets.length
                ? `<ul>${sec.bullets.map((b) => `<li>${formatPlaywallText(b)}</li>`).join("")}</ul>`
                : ""
            }
          </div>
        `
        )
        .join("");
      bodyHtml = metaHtml + secHtml;
    }

    const redactBarHtml = entry.hasRedactions
      ? `<div class="pw-actions-row">
          <button type="button" class="btn btn--sm btn--ghost" data-pw-toggle-redact="${escapeHtml(code)}">👁 Toggle Underlying Text (GM)</button>
        </div>`
      : "";

    const imgStateKey = `${code}_imgOpen`;
    const isImgOpen = isGmArchive
      ? gmPwOpenImages.has(code)
      : !!(state.playwallWidgets && state.playwallWidgets[imgStateKey]);
    const imageRevealHtml = entry.imageReveal
      ? `<div class="pw-image-reveal-wrap">
          <button type="button" class="btn btn--sm btn--outline-blue" data-pw-toggle-img="${escapeHtml(code)}">${isImgOpen ? "Hide Page Artwork" : escapeHtml(entry.imageReveal.buttonLabel)}</button>
          ${
            isImgOpen
              ? `<figure class="pw-artwork-reveal">
                  <img src="${escapeHtml(entry.imageReveal.src)}" alt="${escapeHtml(entry.imageReveal.caption)}" loading="lazy" />
                  <figcaption>${escapeHtml(entry.imageReveal.caption)}</figcaption>
                </figure>`
              : ""
          }
        </div>`
      : "";

    const reqHtml =
      !isGmArchive && Array.isArray(entry.requisitionPresets) && entry.requisitionPresets.length
        ? `<div class="pw-actions-row">
            ${entry.requisitionPresets
              .map(
                (p, idx) =>
                  `<button type="button" class="btn btn--small btn--outline-red" data-pw-req-code="${escapeHtml(code)}" data-pw-req-idx="${idx}">+ Add "${escapeHtml(p.name)}" (${escapeHtml(p.code)}) to Requisitions</button>`
              )
              .join("")}
          </div>`
        : "";

    const trackHtml = entry.kind !== "ability" ? renderPlaywallEmbeddedTrackHtml(code, entry, options) : "";
    const widgetsHtml = !isGmArchive && entry.kind !== "ability" ? renderPlaywallWidgetsHtml(code, entry, options) : "";

    const goToHtml =
      Array.isArray(entry.goTo) && entry.goTo.length
        ? `${entry.goToNote ? `<p class="pw-goto-note">${escapeHtml(entry.goToNote)}</p>` : ""}
          <div class="pw-goto-row">
            ${entry.goTo
              .map((target) => {
                const tEntry = PLAYWALL[target];
                if (isGmArchive) {
                  return `<button type="button" class="pw-goto-btn is-unlocked" data-gm-pw-jump="${escapeHtml(target)}">➔ Jump to ${escapeHtml(target)}${tEntry ? `: ${escapeHtml(tEntry.title)}` : ""}</button>`;
                }
                const targetUnlocked = options.unlockedSet && options.unlockedSet.has(target);
                return `<button type="button" class="pw-goto-btn ${targetUnlocked ? "is-unlocked" : ""}" data-pw-goto="${escapeHtml(target)}">${
                  targetUnlocked
                    ? `📖 Read ${escapeHtml(target)}${tEntry ? `: ${escapeHtml(tEntry.title)}` : ""}`
                    : `➔ GO TO: ${escapeHtml(target)} (Unlock & Open)`
                }</button>`;
              })
              .join("")}
          </div>`
        : "";

    const isJumpHighlight = isGmArchive && gmPwJumpHighlightCode === code;

    return `
      <article class="pw-card pw-card--${escapeHtml(tone)} ${isJumpHighlight ? "is-jump-target" : ""}" data-pw-card="${escapeHtml(code)}">
        <div class="pw-card-head">
          <div class="pw-code-badge pw-code-badge--${escapeHtml(tone)}">${escapeHtml(code)}</div>
          <div class="pw-head-main">
            <div class="pw-head-top">
              <span class="pw-cat-tag">${escapeHtml(catLabel)}</span>
              ${sourcesHtml}
            </div>
            <h3>${escapeHtml(entry.title)}</h3>
            ${entry.subtitle ? `<p class="pw-subtitle">${escapeHtml(entry.subtitle)}</p>` : ""}
          </div>
          ${
            !options.isModal && isManualOnly
              ? `<button type="button" class="card-remove-btn" data-pw-unmanual="${escapeHtml(code)}" title="Re-seal manual document">×</button>`
              : ""
          }
        </div>
        <div class="pw-card-body">
          ${redactBarHtml}
          ${imageRevealHtml}
          ${bodyHtml}
          ${trackHtml}
          ${widgetsHtml}
          ${reqHtml}
          ${goToHtml}
        </div>
      </article>
    `;
  }

  function renderPlaywallAbilityBodyInner(code, entry, unlockedSet, options = {}) {
    const isGmArchive = Boolean(options && options.isGmArchive);
    const abSt = isGmArchive ? { practiced: false, page: "", track0: [], track1: [], track2: [] } : getPlaywallAbilityState(code, entry);
    const reqBoxes = entry.questionBoxes || 3;
    const qualityBadge = renderQualityPillsHtml(entry.quality);
    const qPrefix = entry.noQuestionPrefix ? "" : "<span>Q:</span> ";

    const answersHtml = Array.isArray(entry.answers) && entry.answers.length
      ? `<div class="beknown-box">
          <div class="beknown-top">
            <div class="beknown-q">${qPrefix}${escapeHtml(entry.question || "Be Known")} ${entry.questionNote ? `<small class="muted">(${escapeHtml(entry.questionNote)})</small>` : ""}</div>
            ${
              isGmArchive
                ? `<div class="beknown-meta"><span class="pw-source-pill">Be Known Unlocks</span></div>`
                : `<div class="beknown-meta">
                    <label class="practiced-toggle">
                      <input type="checkbox" data-pw-ab-practiced="${escapeHtml(code)}" ${abSt.practiced ? "checked" : ""} />
                      <span>PRACTICED?</span>
                    </label>
                    <input type="text" class="page-num-input" data-pw-ab-page="${escapeHtml(code)}" value="${escapeHtml(abSt.page)}" placeholder="PG #" />
                  </div>`
            }
          </div>
          <div class="beknown-answers">
            ${entry.answers
              .map((ans, aIdx) => {
                if (ans.noTrack || !ans.code) {
                  return `
                    <div class="beknown-ans-row">
                      <span class="beknown-ans-text"><strong>A:</strong> ${escapeHtml(ans.text)}</span>
                    </div>
                  `;
                }
                if (isGmArchive) {
                  return `
                    <div class="beknown-ans-row">
                      <span class="beknown-ans-text"><strong>A:</strong> ${escapeHtml(ans.text)}</span>
                      <div class="beknown-track">
                        <span>➔</span>
                        <button type="button" class="bk-code is-unlocked" data-gm-pw-jump="${escapeHtml(ans.code)}" title="Jump to ${escapeHtml(ans.code)}">📖 ${escapeHtml(ans.code)}</button>
                      </div>
                    </div>
                  `;
                }
                const tr = abSt["track" + aIdx] || [];
                const isDone = tr.slice(0, reqBoxes).filter(Boolean).length >= reqBoxes;
                const boxesHtml = Array.from({ length: reqBoxes }, (_, bIdx) => {
                  const checked = !!tr[bIdx];
                  return `<button type="button" class="bk-box ${checked ? "is-checked" : ""}" data-pw-bk-code="${escapeHtml(code)}" data-pw-bk-ans="${aIdx}" data-pw-bk-box="${bIdx}">${checked ? "✓" : ""}</button>`;
                }).join("");
                const codeChip = isDone
                  ? `<button type="button" class="bk-code is-unlocked" data-open-pw="${escapeHtml(ans.code)}" title="Unlocked! Click to read ${escapeHtml(ans.code)}">🔓 ${escapeHtml(ans.code)}</button>`
                  : `<span class="bk-code">${escapeHtml(ans.code)}</span>`;
                return `
                  <div class="beknown-ans-row">
                    <span class="beknown-ans-text"><strong>A:</strong> ${escapeHtml(ans.text)}</span>
                    <div class="beknown-track">
                      <span>➔</span>
                      ${boxesHtml}
                      ${codeChip}
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>`
      : isGmArchive
      ? ""
      : `<div class="beknown-box" style="margin-top:10px">
          <div class="beknown-top">
            <div class="beknown-q muted">Record Details</div>
            <div class="beknown-meta">
              <label class="practiced-toggle">
                <input type="checkbox" data-pw-ab-practiced="${escapeHtml(code)}" ${abSt.practiced ? "checked" : ""} />
                <span>PRACTICED?</span>
              </label>
              <input type="text" class="page-num-input" data-pw-ab-page="${escapeHtml(code)}" value="${escapeHtml(abSt.page)}" placeholder="PG #" />
            </div>
          </div>
        </div>`;

    return `
      <div class="pw-ab-meta-bar">
        ${entry.trigger ? `<div><span class="ability-cell-label">Trigger</span><strong>${escapeHtml(entry.trigger)}</strong></div>` : ""}
        <div><span class="ability-cell-label">Quality</span>${qualityBadge}</div>
      </div>
      ${entry.passive ? `<div class="outcome-row"><span class="outcome-badge outcome-badge--star">★</span><div><span class="outcome-prefix">Passive:</span> ${escapeHtml(entry.passive)}</div></div>` : ""}
      ${entry.success ? `<div class="outcome-row"><span class="outcome-badge outcome-badge--ok">✓</span><div><span class="outcome-prefix">${escapeHtml(entry.successPrefix || "On a success,")}</span> ${escapeHtml(entry.success)}</div></div>` : ""}
      ${entry.bonus ? `<div class="outcome-row"><span class="outcome-badge outcome-badge--star">★</span><div><span class="outcome-prefix">${escapeHtml(entry.bonusCondition || "Additional Benefit")}:</span> ${escapeHtml(entry.bonus)}</div></div>` : ""}
      ${entry.extraBonus ? `<div class="outcome-row"><span class="outcome-badge outcome-badge--star">★</span><div><span class="outcome-prefix">${escapeHtml(entry.extraBonusCondition || "Extra")}:</span> ${escapeHtml(entry.extraBonus)}</div></div>` : ""}
      ${entry.triscendence ? `<div class="outcome-row"><span class="outcome-badge outcome-badge--star">▲</span><div><span class="outcome-prefix">Triscendence:</span> ${escapeHtml(entry.triscendence)}</div></div>` : ""}
      ${entry.failure ? `<div class="outcome-row"><span class="outcome-badge outcome-badge--fail">✕</span><div><span class="outcome-prefix outcome-prefix--fail">On a failure,</span> ${escapeHtml(entry.failure)}</div></div>` : ""}
      ${entry.note ? `<p class="muted" style="margin-top:8px;font-size:12.5px"><em>Note: ${escapeHtml(entry.note)}</em></p>` : ""}
      ${renderPlaywallEmbeddedTrackHtml(code, entry, options)}
      ${isGmArchive ? "" : renderPlaywallWidgetsHtml(code, entry, { unlockedSet })}
      ${answersHtml}
    `;
  }

  function refreshAllPlaywallViews(openCode = null) {
    saveState();
    renderStatusAndTopbar();
    renderWLB();
    renderPage1();
    renderPlaywall();
    renderAbilities();
    renderRelationships();
    renderRequisitions();
    renderPrintDossier();
    if (openCode || activeModalDocCode) {
      openPlaywallModal(openCode || activeModalDocCode);
    }
  }

  function bindPlaywallInteractiveEvents(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll("[data-pw-toggle-redact]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".pw-card");
        if (card) card.classList.toggle("is-unredacted");
      });
    });

    rootEl.querySelectorAll("[data-pw-toggle-img]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.dataset.pwToggleImg;
        if (!state.playwallWidgets) state.playwallWidgets = {};
        const key = `${code}_imgOpen`;
        state.playwallWidgets[key] = !state.playwallWidgets[key];
        saveState();
        renderPlaywall();
        if (activeModalDocCode === code) openPlaywallModal(code);
      });
    });

    rootEl.querySelectorAll("[data-pw-track]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.dataset.pwTrack;
        const boxIdx = parseInt(btn.dataset.pwBox, 10);
        const entry = PLAYWALL[code];
        const size = entry && entry.track ? entry.track.size : 0;
        const arr = getPlaywallTrackArray(code, size);
        arr[boxIdx] = !arr[boxIdx];
        const prevFull = entry && entry.track && entry.track.completeGoTo;
        saveState();
        renderPlaywall();
        renderAbilities();
        renderPrintDossier();
        if (activeModalDocCode === code) openPlaywallModal(code);
        if (prevFull && arr.slice(0, size).every(Boolean)) {
          showToast(`Track complete! Unlocked ${prevFull}.`);
        }
      });
    });

    rootEl.querySelectorAll("[data-pw-track-reset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.dataset.pwTrackReset;
        const entry = PLAYWALL[code];
        if (!entry || !entry.track) return;
        const size = entry.track.size || 0;
        state.playwallTrackState[code] = Array(size).fill(false);
        if (entry.track.resetReplenishSixShooter) {
          if (!state.playwallWidgets) state.playwallWidgets = {};
          state.playwallWidgets["S6_rounds"] = 6;
          showToast("Reload full! Six-Shooter Rounds replenished to 6 and track reset.");
        }
        if (entry.track.resetUnlockCode) {
          unlockManualCode(entry.track.resetUnlockCode, true);
        }
        refreshAllPlaywallViews();
      });
    });

    rootEl.querySelectorAll("[data-pw-req-code]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const entry = PLAYWALL[btn.dataset.pwReqCode];
        const idx = parseInt(btn.dataset.pwReqIdx, 10);
        const preset = entry && entry.requisitionPresets && entry.requisitionPresets[idx];
        if (preset) addRequisitionPreset(preset);
      });
    });

    rootEl.querySelectorAll("[data-pw-goto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.pwGoto;
        unlockManualCode(target, true);
      });
    });

    rootEl.querySelectorAll("[data-open-pw]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openPlaywallModal(btn.dataset.openPw);
      });
    });

    rootEl.querySelectorAll("[data-pw-unmanual]").forEach((btn) => {
      btn.addEventListener("click", () => removeManualCode(btn.dataset.pwUnmanual));
    });

    rootEl.querySelectorAll("[data-pw-ab-practiced]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const code = cb.dataset.pwAbPracticed;
        const abSt = getPlaywallAbilityState(code, PLAYWALL[code]);
        abSt.practiced = cb.checked;
        saveState();
      });
    });

    rootEl.querySelectorAll("[data-pw-ab-page]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const code = inp.dataset.pwAbPage;
        const abSt = getPlaywallAbilityState(code, PLAYWALL[code]);
        abSt.page = inp.value;
        saveState();
      });
    });

    rootEl.querySelectorAll("[data-pw-bk-code]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.dataset.pwBkCode;
        const ansIdx = parseInt(btn.dataset.pwBkAns, 10);
        const boxIdx = parseInt(btn.dataset.pwBkBox, 10);
        const entry = PLAYWALL[code];
        const abSt = getPlaywallAbilityState(code, entry);
        const key = "track" + ansIdx;
        abSt[key][boxIdx] = !abSt[key][boxIdx];
        saveState();
        renderPlaywall();
        renderAbilities();
        renderPrintDossier();
        if (activeModalDocCode === code) openPlaywallModal(code);
        if (entry && entry.answers && entry.answers[ansIdx]) {
          const reqBoxes = entry.questionBoxes || 3;
          if (abSt[key].slice(0, reqBoxes).every(Boolean)) {
            const unlockedCode = entry.answers[ansIdx].code;
            const uEntry = PLAYWALL[unlockedCode];
            showToast(uEntry ? `Be Known Unlocked ${unlockedCode}: ${uEntry.title}!` : `Unlocked ${unlockedCode}!`);
          }
        }
      });
    });

    // Interactive Playwalled Widgets Events
    rootEl.querySelectorAll("[data-pw-cnt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [code, id] = btn.dataset.pwCnt.split(":");
        const delta = parseInt(btn.dataset.delta, 10);
        const min = parseInt(btn.dataset.min, 10);
        const max = parseInt(btn.dataset.max, 10);
        const cur = getPlaywallWidgetState(code, id, () => max);
        state.playwallWidgets[`${code}_${id}`] = Math.max(min, Math.min(max, cur + delta));
        refreshAllPlaywallViews();
      });
    });
    rootEl.querySelectorAll("[data-pw-cnt-reset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [code, id] = btn.dataset.pwCntReset.split(":");
        state.playwallWidgets[`${code}_${id}`] = parseInt(btn.dataset.val, 10);
        refreshAllPlaywallViews();
      });
    });

    // A1 Mission Report
    rootEl.querySelectorAll("[data-pw-a1-status]").forEach((r) => {
      r.addEventListener("change", () => {
        const [code, id] = r.dataset.pwA1Status.split(":");
        const rep = getPlaywallWidgetState(code, id, () => ({}));
        rep.status = r.value;
        saveState();
      });
    });
    rootEl.querySelectorAll("[data-pw-a1-field]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const [code, id, field] = inp.dataset.pwA1Field.split(":");
        const rep = getPlaywallWidgetState(code, id, () => ({}));
        rep[field] = inp.value;
        saveState();
      });
    });
    rootEl.querySelectorAll("[data-pw-a1-metric]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [kind, rawAmt] = btn.dataset.pwA1Metric.split(":");
        const amt = parseInt(rawAmt, 10);
        if (kind === "comm") {
          state.commendations = (state.commendations || 0) + amt;
          showToast(`+${amt} Commendations added from Mission Report.`);
        } else {
          state.demerits = (state.demerits || 0) + amt;
          showToast(`+${amt} Demerits added from Mission Report.`);
        }
        refreshAllPlaywallViews();
      });
    });

    // C5 Catchphrases
    rootEl.querySelectorAll("[data-pw-cp-txt]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const [code, id, idxStr] = inp.dataset.pwCpTxt.split(":");
        const list = getPlaywallWidgetState(code, id, () => []);
        if (list[parseInt(idxStr, 10)]) list[parseInt(idxStr, 10)].text = inp.value;
        saveState();
      });
    });
    rootEl.querySelectorAll("[data-pw-cp-used]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const [code, id, idxStr] = cb.dataset.pwCpUsed.split(":");
        const list = getPlaywallWidgetState(code, id, () => []);
        if (list[parseInt(idxStr, 10)]) list[parseInt(idxStr, 10)].used = cb.checked;
        refreshAllPlaywallViews();
      });
    });
    rootEl.querySelectorAll("[data-pw-cp-clear]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [code, id] = btn.dataset.pwCpClear.split(":");
        const list = getPlaywallWidgetState(code, id, () => []);
        list.forEach((it) => { if (!it.used) it.text = ""; });
        refreshAllPlaywallViews();
      });
    });

    // E2 Plot Armor
    rootEl.querySelectorAll("[data-pw-pa-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [code, id, opt] = btn.dataset.pwPaPick.split(":");
        const hist = getPlaywallWidgetState(code, id, () => []);
        if (hist.slice(-2).includes(opt)) {
          showToast("Plot Armor rule: pick 2 different effects before repeating!");
          return;
        }
        hist.push(opt);
        refreshAllPlaywallViews();
      });
    });
    rootEl.querySelectorAll("[data-pw-pa-clear]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [code, id] = btn.dataset.pwPaClear.split(":");
        state.playwallWidgets[`${code}_${id}`] = [];
        refreshAllPlaywallViews();
      });
    });

    // G3 Sponsorship Table
    rootEl.querySelectorAll("[data-pw-sp-txt]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const [code, id, iStr] = inp.dataset.pwSpTxt.split(":");
        const tbl = getPlaywallWidgetState(code, id, () => []);
        if (tbl[parseInt(iStr, 10)]) tbl[parseInt(iStr, 10)].text = inp.value;
        saveState();
      });
    });
    rootEl.querySelectorAll("[data-pw-sp-ann]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [code, id, iStr, targetStr] = btn.dataset.pwSpAnn.split(":");
        const tbl = getPlaywallWidgetState(code, id, () => []);
        const row = tbl[parseInt(iStr, 10)];
        const tVal = parseInt(targetStr, 10);
        if (row) row.annoyed = row.annoyed === tVal ? tVal - 1 : tVal;
        refreshAllPlaywallViews();
      });
    });
    rootEl.querySelectorAll("[data-pw-sp-reset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [code, id] = btn.dataset.pwSpReset.split(":");
        delete state.playwallWidgets[`${code}_${id}`];
        refreshAllPlaywallViews();
      });
    });

    // I7 Orbit List
    rootEl.querySelectorAll("[data-pw-orb-txt]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const [code, id, iStr] = inp.dataset.pwOrbTxt.split(":");
        const list = getPlaywallWidgetState(code, id, () => []);
        if (list[parseInt(iStr, 10)]) list[parseInt(iStr, 10)].text = inp.value;
        saveState();
      });
    });
    rootEl.querySelectorAll("[data-pw-orb-done]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const [code, id, iStr] = cb.dataset.pwOrbDone.split(":");
        const list = getPlaywallWidgetState(code, id, () => []);
        if (list[parseInt(iStr, 10)]) list[parseInt(iStr, 10)].done = cb.checked;
        refreshAllPlaywallViews();
      });
    });
    rootEl.querySelectorAll("[data-pw-orb-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [code, id, act] = btn.dataset.pwOrbAct.split(":");
        if (act === "reset7") {
          state.playwallWidgets[`${code}_${id}`] = Array.from({ length: 7 }, () => ({ text: "", done: false }));
        } else if (act === "add3") {
          const list = getPlaywallWidgetState(code, id, () => []);
          for (let i = 0; i < 3; i++) list.push({ text: "", done: false });
        }
        refreshAllPlaywallViews();
      });
    });

    // P7 Stash List
    rootEl.querySelectorAll("[data-pw-stash-look]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const [code, id] = sel.dataset.pwStashLook.split(":");
        const st = getPlaywallWidgetState(code, id, () => ({ look: "", items: [] }));
        st.look = sel.value;
        saveState();
      });
    });
    rootEl.querySelectorAll("[data-pw-stash-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [code, id] = btn.dataset.pwStashAdd.split(":");
        const inp = rootEl.querySelector(`#stashNewItem_${code}`);
        const val = inp ? inp.value.trim() : "";
        if (!val) return;
        const st = getPlaywallWidgetState(code, id, () => ({ look: "Wheeled Backpack", items: [] }));
        st.items.push(val);
        refreshAllPlaywallViews();
      });
    });
    rootEl.querySelectorAll("[data-pw-stash-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [code, id, idxStr] = btn.dataset.pwStashDel.split(":");
        const st = getPlaywallWidgetState(code, id, () => ({ look: "", items: [] }));
        st.items.splice(parseInt(idxStr, 10), 1);
        refreshAllPlaywallViews();
      });
    });

    // Q2 Steps to Urgency
    rootEl.querySelectorAll("[data-pw-add-urgrel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.relationships.some((r) => r.name.trim().toLowerCase() === "urgency")) {
          showToast("Urgency Relationship is already on your sheet.");
          return;
        }
        state.relationships.push({
          id: "rel_urgency_" + Date.now(),
          name: "Urgency",
          playedBy: "GM",
          description: "The Anomaly inside the cage (no Connection Bonus; increases via Night Work).",
          connection: 2,
          bonusId: "",
          bonus: "None",
          active: false
        });
        showToast("Added \"Urgency\" Relationship (2 Connection)!");
        refreshAllPlaywallViews();
      });
    });
    rootEl.querySelectorAll("[data-pw-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [code, id, idxStr] = btn.dataset.pwStep.split(":");
        const st = getPlaywallWidgetState(code, id, () => ({ steps: Array(7).fill(false) }));
        const idx = parseInt(idxStr, 10);
        st.steps[idx] = !st.steps[idx];
        refreshAllPlaywallViews();
      });
    });

    // T6 Referral Bonus / Devour
    rootEl.querySelectorAll("[data-pw-t6]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [trackKey, relIdxStr] = btn.dataset.pwT6.split(":");
        const relIdx = parseInt(relIdxStr, 10);
        const rel = state.relationships[relIdx];
        if (!rel) return;
        const arr = state.wlb[trackKey];
        const nextIdx = arr.findIndex((v) => v !== 1);
        if (nextIdx === -1) {
          showToast(`All ${trackKey} boxes are already marked.`);
          return;
        }
        const relName = rel.name || `Relationship #${relIdx + 1}`;
        state.relationships.splice(relIdx, 1);
        arr[nextIdx] = 1;
        if (trackKey === "competency") recalcCompetencyStanding();
        const code = DATA.WLB_TRACKS[trackKey].codes[nextIdx + 1] || null;
        showToast(`Erased "${relName}" — marked ${DATA.WLB_TRACKS[trackKey].name} Box #${nextIdx + 1}${code ? ` (${code})` : ""}!`);
        closePlaywallModal();
        refreshAllPlaywallViews();
        if (trackKey === "competency") promptCompetencyBoxMarked(nextIdx + 1, code, false);
        else promptAnomalyBoxMarked(nextIdx + 1, code, false);
      });
    });

    // V2 Tethers
    rootEl.querySelectorAll("[data-pw-tether-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!Array.isArray(state.tethers)) state.tethers = [];
        state.tethers.push({ id: "teth_" + Date.now(), category: "Icon", name: "", connection: 0 });
        refreshAllPlaywallViews();
      });
    });
    rootEl.querySelectorAll("[data-pw-tether-field]").forEach((el) => {
      const evt = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evt, () => {
        const [idxStr, field] = el.dataset.pwTetherField.split(":");
        if (state.tethers[parseInt(idxStr, 10)]) {
          state.tethers[parseInt(idxStr, 10)][field] = el.value;
          saveState();
          renderPrintDossier();
        }
      });
    });
    rootEl.querySelectorAll("[data-pw-tether-conn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [idxStr, dStr] = btn.dataset.pwTetherConn.split(":");
        const t = state.tethers[parseInt(idxStr, 10)];
        if (!t) return;
        t.connection = Math.max(0, Math.min(30, (t.connection || 0) + parseInt(dStr, 10)));
        if (t.connection === 30) showToast(`Tether "${t.name || t.category}" reached 30 — permanent truth of Reality!`);
        refreshAllPlaywallViews();
      });
    });
    rootEl.querySelectorAll("[data-pw-tether-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tethers.splice(parseInt(btn.dataset.pwTetherDel, 10), 1);
        refreshAllPlaywallViews();
      });
    });

    // W2 What Have I Done?
    rootEl.querySelectorAll("[data-pw-rf-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [code, id, formName] = btn.dataset.pwRfPick.split(":");
        const rf = getPlaywallWidgetState(code, id, () => ({ chosen: "", physicalForm: "" }));
        rf.chosen = formName;
        refreshAllPlaywallViews();
      });
    });
    rootEl.querySelectorAll("[data-pw-rf-form]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const [code, id] = inp.dataset.pwRfForm.split(":");
        const rf = getPlaywallWidgetState(code, id, () => ({ chosen: "", physicalForm: "" }));
        rf.physicalForm = inp.value;
        saveState();
      });
    });

    // W6 Urgency's Eye (d12)
    rootEl.querySelectorAll("[data-pw-eye-accept]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [code, id] = btn.dataset.pwEyeAccept.split(":");
        const eye = getPlaywallWidgetState(code, id, () => ({ accepted: false, face: 1 }));
        if (!eye.accepted) {
          eye.accepted = true;
          state.demerits = (state.demerits || 0) + 40;
          showToast("Accepted the Urgency's Eye! +40 Demerits applied.");
          refreshAllPlaywallViews();
        }
      });
    });
    rootEl.querySelectorAll("[data-pw-eye-op]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [code, id, op] = btn.dataset.pwEyeOp.split(":");
        const eye = getPlaywallWidgetState(code, id, () => ({ accepted: false, face: 1 }));
        if (op === "inc") eye.face = Math.min(12, (eye.face || 0) + 1);
        else if (op === "dec") eye.face = Math.max(0, (eye.face || 0) - 1);
        else if (op === "spend7" && eye.face >= 7) {
          eye.face -= 7;
          showToast(eye.face === 0 ? "Reduced to 0 — Eye unusable for rest of mission." : "Spent 7 from the Urgency's Eye!");
        } else if (op === "reset") eye.face = 1;
        refreshAllPlaywallViews();
      });
    });

    // W8 Urgents Bond
    rootEl.querySelectorAll("[data-pw-ub]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const [code, id, kind, uName] = cb.dataset.pwUb.split(":");
        const ub = getPlaywallWidgetState(code, id, () => ({ bonded: [], released: [], forbiddenWords: "" }));
        const list = kind === "bond" ? ub.bonded : ub.released;
        const idx = list.indexOf(uName);
        if (cb.checked && idx === -1) list.push(uName);
        else if (!cb.checked && idx !== -1) list.splice(idx, 1);
        if (kind === "rel" && cb.checked) {
          const bIdx = ub.bonded.indexOf(uName);
          if (bIdx !== -1) ub.bonded.splice(bIdx, 1);
        }
        refreshAllPlaywallViews();
      });
    });
    rootEl.querySelectorAll("[data-pw-ub-words]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const [code, id] = inp.dataset.pwUbWords.split(":");
        const ub = getPlaywallWidgetState(code, id, () => ({ bonded: [], released: [], forbiddenWords: "" }));
        ub.forbiddenWords = inp.value;
        saveState();
      });
    });

    // X2 Siphon's Shop & DIVE checklist
    rootEl.querySelectorAll("[data-pw-siphon]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [code, id, itemId, costStr] = btn.dataset.pwSiphon.split(":");
        const cost = parseInt(costStr, 10);
        const bought = getPlaywallWidgetState(code, id, () => []);
        bought.push(itemId);
        if ((state.demerits || 0) >= cost) {
          state.demerits -= cost;
          showToast(`Purchased ${itemId} from Siphon (${cost} Demerits spent).`);
        } else {
          showToast(`Recorded ${itemId} purchase from Siphon (need ${cost} Demerits).`);
        }
        refreshAllPlaywallViews();
      });
    });
    rootEl.querySelectorAll("[data-pw-chk]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [code, id, item] = btn.dataset.pwChk.split(":");
        const picked = getPlaywallWidgetState(code, id, () => []);
        const idx = picked.indexOf(item);
        if (idx === -1) picked.push(item);
        else picked.splice(idx, 1);
        refreshAllPlaywallViews();
      });
    });
  }

  function renderPlaywall() {
    const { orderedCodes, unlockedSet, sourcesByCode } = computeUnlockedPlaywall();
    const badge = document.getElementById("tabPlaywallCount");
    if (badge) badge.textContent = String(orderedCodes.length);
    const totalEl = document.getElementById("playwallUnlockedTotal");
    if (totalEl) totalEl.textContent = String(orderedCodes.length);

    const filterBar = document.getElementById("playwallFilterBar");
    const container = document.getElementById("playwallDocsContainer");
    if (!filterBar || !container) return;

    const counts = {
      all: orderedCodes.length,
      competency: 0,
      reality: 0,
      anomaly: 0,
      ability: 0,
      other: 0
    };
    orderedCodes.forEach((code) => {
      const e = PLAYWALL[code];
      if (!e) return;
      if (e.category === "competency" || e.category === "reality" || e.category === "anomaly" || e.category === "ability") {
        counts[e.category]++;
      } else {
        counts.other++;
      }
    });

    const filters = [
      { id: "all", label: `All Unlocked (${counts.all})` },
      { id: "ability", label: `Unlocked Abilities (${counts.ability})` },
      { id: "competency", label: `Competency WLB (${counts.competency})` },
      { id: "reality", label: `Reality WLB (${counts.reality})` },
      { id: "anomaly", label: `Anomaly WLB (${counts.anomaly})` },
      { id: "other", label: `Special & Retirement (${counts.other})` }
    ];

    filterBar.innerHTML = filters
      .map(
        (f) =>
          `<button type="button" class="pw-filter-btn ${playwallFilter === f.id ? "is-active" : ""}" data-pw-filter="${f.id}">${escapeHtml(f.label)}</button>`
      )
      .join("");
    filterBar.querySelectorAll("[data-pw-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        playwallFilter = btn.dataset.pwFilter;
        renderPlaywall();
      });
    });

    const visibleCodes = orderedCodes.filter((code) => {
      if (playwallFilter === "all") return true;
      const e = PLAYWALL[code];
      if (!e) return false;
      if (playwallFilter === "other") {
        return !["competency", "reality", "anomaly", "ability"].includes(e.category);
      }
      return e.category === playwallFilter;
    });

    if (!orderedCodes.length) {
      container.innerHTML = `
        <div class="pw-empty-state">
          <h3>All Playwalled Documents Are Currently Sealed</h3>
          <p>
            To avoid spoilers, Playwalled Documents stay hidden until unlocked for <strong>${escapeHtml(state.name || "this Agent")}</strong>.
            Unlock them naturally by:
          </p>
          <ul>
            <li><strong>Work/Life Balance:</strong> Marking numbered track boxes on Tab 3 (Competency, Reality, or Anomaly).</li>
            <li><strong>Anomaly Abilities (Be Known):</strong> Filling all 3 boxes under an ability's Question on Tab 4.</li>
            <li><strong>GM Override:</strong> Entering an authorized document code (like <code>A3</code> or <code>Q1</code>) in the bar above.</li>
          </ul>
        </div>
      `;
      return;
    }

    if (!visibleCodes.length) {
      container.innerHTML = `<div class="pw-empty-state"><p>No unlocked documents match the selected category filter yet.</p></div>`;
      return;
    }

    container.innerHTML = `<div class="pw-docs-list">${visibleCodes
      .map((code) => {
        const entry = PLAYWALL[code];
        if (!entry) return "";
        return renderPlaywallCardHtml(code, entry, sourcesByCode[code] || [], { unlockedSet, isModal: false });
      })
      .join("")}</div>`;

    bindPlaywallInteractiveEvents(container);
  }

  function openPlaywallModal(rawCode) {
    const code = String(rawCode || "").trim().toUpperCase();
    const entry = PLAYWALL[code];
    const modal = document.getElementById("playwallModal");
    if (!modal || !entry) {
      showToast(`Document "${code}" not found.`);
      return;
    }
    activeModalDocCode = code;
    const { unlockedSet, sourcesByCode } = computeUnlockedPlaywall();
    document.getElementById("playwallModalCode").textContent = `PLAYWALLED FILE · ${code}`;
    document.getElementById("playwallModalTitle").textContent = entry.title;
    const body = document.getElementById("playwallModalBody");
    body.innerHTML = renderPlaywallCardHtml(code, entry, sourcesByCode[code] || ["Manual Inspection"], {
      unlockedSet,
      isModal: true
    });
    bindPlaywallInteractiveEvents(body);
    modal.hidden = false;
  }

  function closePlaywallModal() {
    const modal = document.getElementById("playwallModal");
    if (modal) modal.hidden = true;
    activeModalDocCode = null;
  }

  /* --------------------------------------------------------------------------
     GM MASTER PLAYWALLED ARCHIVE (ALL DOCS + INSTANT CODE JUMP)
     -------------------------------------------------------------------------- */
  function comparePlaywallCodes(a, b) {
    const ma = /^([A-Za-z]+)(.*)$/.exec(a);
    const mb = /^([A-Za-z]+)(.*)$/.exec(b);
    if (!ma || !mb) return a.localeCompare(b);
    const la = ma[1].toUpperCase();
    const lb = mb[1].toUpperCase();
    if (la !== lb) return la.localeCompare(lb);
    const na = parseInt(ma[2], 10);
    const nb = parseInt(mb[2], 10);
    if (Number.isFinite(na) && Number.isFinite(nb) && na !== nb) return na - nb;
    return String(ma[2]).localeCompare(String(mb[2]));
  }

  function jumpToGmPlaywallCode(rawCode) {
    const code = String(rawCode || "").trim().toUpperCase();
    if (!code) return false;
    const searchInput = document.getElementById("gmPwSearchInput");
    if (PLAYWALL[code]) {
      const prefixMatch = /^([A-Za-z]+)/.exec(code);
      gmPwCategory = "all";
      gmPwLetter = prefixMatch ? prefixMatch[1].toUpperCase() : "ALL";
      gmPwQuery = "";
      gmPwJumpHighlightCode = code;
      if (searchInput) searchInput.value = code;
      renderGmPlaywallArchive();
      requestAnimationFrame(() => {
        const card = document.querySelector(`#gmPwDocsContainer [data-pw-card="${code}"]`);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      return true;
    }
    gmPwQuery = String(rawCode || "").trim();
    gmPwJumpHighlightCode = null;
    renderGmPlaywallArchive();
    return false;
  }

  function renderGmPlaywallArchive() {
    if (!currentUser || currentUser.role !== "gm") return;
    const catBar = document.getElementById("gmPwCatBar");
    const letterBar = document.getElementById("gmPwLetterBar");
    const statusRow = document.getElementById("gmPwStatusRow");
    const container = document.getElementById("gmPwDocsContainer");
    if (!catBar || !letterBar || !container) return;

    const allCodes = Object.keys(PLAYWALL).sort(comparePlaywallCodes);
    const allCodesSet = new Set(allCodes);

    const catCounts = {
      all: allCodes.length,
      ability: 0,
      competency: 0,
      reality: 0,
      anomaly: 0,
      special: 0
    };
    const lettersSet = new Set();
    allCodes.forEach((code) => {
      const e = PLAYWALL[code];
      if (e) {
        if (e.category === "competency" || e.category === "reality" || e.category === "anomaly" || e.category === "ability") {
          catCounts[e.category]++;
        } else {
          catCounts.special++;
        }
      }
      const m = /^([A-Za-z]+)/.exec(code);
      if (m) lettersSet.add(m[1].toUpperCase());
    });

    const cats = [
      { id: "all", label: `All Docs (${catCounts.all})` },
      { id: "ability", label: `Anomaly Abilities (${catCounts.ability})` },
      { id: "competency", label: `Competency WLB (${catCounts.competency})` },
      { id: "reality", label: `Reality WLB (${catCounts.reality})` },
      { id: "anomaly", label: `Anomaly WLB (${catCounts.anomaly})` },
      { id: "special", label: `Special & Retirement (${catCounts.special})` }
    ];

    catBar.innerHTML = cats
      .map(
        (c) =>
          `<button type="button" class="pw-filter-btn ${gmPwCategory === c.id ? "is-active" : ""}" data-gm-pw-cat="${c.id}">${escapeHtml(c.label)}</button>`
      )
      .join("");
    catBar.querySelectorAll("[data-gm-pw-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        gmPwCategory = btn.dataset.gmPwCat;
        gmPwJumpHighlightCode = null;
        renderGmPlaywallArchive();
      });
    });

    const letters = ["ALL", ...Array.from(lettersSet).sort()];
    letterBar.innerHTML = letters
      .map(
        (ltr) =>
          `<button type="button" class="gm-pw-letter-btn ${!gmPwQuery && gmPwLetter === ltr ? "is-active" : ""}" data-gm-pw-letter="${escapeHtml(ltr)}">${escapeHtml(ltr)}</button>`
      )
      .join("");
    letterBar.querySelectorAll("[data-gm-pw-letter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        gmPwLetter = btn.dataset.gmPwLetter;
        gmPwQuery = "";
        gmPwJumpHighlightCode = null;
        const inp = document.getElementById("gmPwSearchInput");
        if (inp) inp.value = "";
        renderGmPlaywallArchive();
      });
    });

    const q = (gmPwQuery || "").trim().toLowerCase();
    const filteredCodes = allCodes.filter((code) => {
      const e = PLAYWALL[code];
      if (!e) return false;
      if (gmPwCategory !== "all") {
        if (gmPwCategory === "special") {
          if (["competency", "reality", "anomaly", "ability"].includes(e.category)) return false;
        } else if (e.category !== gmPwCategory) {
          return false;
        }
      }
      if (q) {
        const hay = [
          code,
          e.title || "",
          e.subtitle || "",
          e.trigger || "",
          e.quality || "",
          e.success || "",
          e.bonus || "",
          e.failure || "",
          e.metaVoice || "",
          ...(e.sections || []).map((s) => `${s.heading || ""} ${s.body || ""} ${(s.bullets || []).join(" ")}`)
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      }
      if (gmPwLetter !== "ALL") {
        const m = /^([A-Za-z]+)/.exec(code);
        const pref = m ? m[1].toUpperCase() : "";
        if (pref !== gmPwLetter) return false;
      }
      return true;
    });

    if (statusRow) {
      statusRow.innerHTML = q
        ? `<span>Showing <strong>${filteredCodes.length}</strong> match(es) across all ${allCodes.length} documents for <code>${escapeHtml(gmPwQuery)}</code></span>`
        : gmPwLetter === "ALL"
        ? `<span>Displaying all <strong>${filteredCodes.length}</strong> classified documents (${gmPwCategory === "all" ? "All Categories" : gmPwCategory})</span>`
        : `<span>Prefix <strong>${escapeHtml(gmPwLetter)}</strong> · <strong>${filteredCodes.length}</strong> document(s) shown · Enter any code like <code>J1</code>, <code>W4</code>, or <code>T3</code> above to jump instantly</span>`;
    }

    if (!filteredCodes.length) {
      container.innerHTML = `
        <div class="pw-empty-state">
          <h3>No Matching Documents</h3>
          <p>No Playwalled Documents matched your filter. Click <strong>Reset</strong> or choose another letter/category.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filteredCodes
      .map((code) => {
        const entry = PLAYWALL[code];
        return renderPlaywallCardHtml(code, entry, ["GM Master Archive"], {
          unlockedSet: allCodesSet,
          isGmArchive: true,
          isModal: false
        });
      })
      .join("");

    container.querySelectorAll("[data-pw-toggle-redact]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".pw-card");
        if (card) card.classList.toggle("is-unredacted");
      });
    });
    container.querySelectorAll("[data-pw-toggle-img]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.dataset.pwToggleImg;
        if (gmPwOpenImages.has(code)) gmPwOpenImages.delete(code);
        else gmPwOpenImages.add(code);
        renderGmPlaywallArchive();
      });
    });
    container.querySelectorAll("[data-gm-pw-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        jumpToGmPlaywallCode(btn.dataset.gmPwJump);
      });
    });
    // Auto-expand expandable textareas on render & input
    const autoSizeTextarea = (ta) => {
      if (!ta) return;
      ta.style.height = "auto";
      ta.style.height = `${ta.scrollHeight}px`;
    };
    container.querySelectorAll(".gm-expand-ta").forEach((ta) => {
      autoSizeTextarea(ta);
      ta.addEventListener("input", () => autoSizeTextarea(ta));
    });

    applyRedThrees(container);
  }

  /* --------------------------------------------------------------------------
     RENDER: TAB 4 — ANOMALY ABILITIES (PAGES 3–4)
     -------------------------------------------------------------------------- */
  function renderAbilities() {
    const a = getAnomaly();
    document.getElementById("abilitiesAnomalyName").textContent = a ? a.name : "—";

    const callout = document.getElementById("anomalyDetailCallout");
    if (a && a.detailTable) {
      callout.hidden = false;
      callout.innerHTML = `<strong>${escapeHtml(a.detailTable.title)}:</strong> ${escapeHtml(state.anomalyDetail || "Not chosen yet — pick a form in the A.R.C. Builder")}`;
    } else {
      callout.hidden = true;
    }

    const coreWrap = document.getElementById("coreAbilitiesContainer");
    if (!a) {
      coreWrap.innerHTML = `<p class="muted">Select an Anomaly in the A.R.C. Builder.</p>`;
    } else {
      coreWrap.innerHTML = a.abilities
        .map((ab, idx) => {
          const st = state.coreAbilityState[idx] || {
            practiced: false,
            page: "",
            track0: [false, false, false],
            track1: [false, false, false]
          };
          const avail = getQualityAvailable(ab.quality);
          const max = getQualityMax(ab.quality);

          const renderBkBoxes = (ansIdx, trackArr, reqBoxes) =>
            Array.from({ length: reqBoxes }, (_, bIdx) => bIdx)
              .map(
                (bIdx) =>
                  `<button type="button" class="bk-box ${trackArr[bIdx] ? "is-checked" : ""}" data-bk-ab="${idx}" data-bk-ans="${ansIdx}" data-bk-box="${bIdx}">${trackArr[bIdx] ? "✓" : ""}</button>`
              )
              .join("");

          return `
            <article class="ability-card">
              <div class="ability-card-head">
                <div class="ability-head-cell">
                  <span class="ability-cell-label">Ability</span>
                  <div class="ability-name-text">${escapeHtml(ab.name)}</div>
                </div>
                <div class="ability-head-cell">
                  <span class="ability-cell-label">Trigger</span>
                  <div class="ability-trigger-text">${escapeHtml(ab.trigger)}</div>
                </div>
                <div class="ability-head-cell">
                  <span class="ability-cell-label">Quality</span>
                  <span class="ability-quality-pill">
                    ${escapeHtml(ab.quality)}
                    <span class="ability-qa-count" title="Available / Max QA">${avail}/${max}</span>
                  </span>
                </div>
              </div>
              <div class="ability-card-body">
                <div>
                  <div class="outcome-row">
                    <span class="outcome-badge outcome-badge--ok">✓</span>
                    <div><span class="outcome-prefix">On a success,</span> ${escapeHtml(formatOutcomeAfterComma(ab.success))}</div>
                  </div>
                  <div class="outcome-row">
                    <span class="outcome-badge outcome-badge--star">★</span>
                    <div><span class="outcome-prefix">${escapeHtml(ab.bonusCondition)}:</span> ${escapeHtml(ab.bonus)}</div>
                  </div>
                </div>
                <div>
                  <div class="outcome-row">
                    <span class="outcome-badge outcome-badge--fail">✕</span>
                    <div><span class="outcome-prefix outcome-prefix--fail">On a failure,</span> ${escapeHtml(formatOutcomeAfterComma(ab.failure))}</div>
                  </div>
                  <div class="beknown-box">
                    <div class="beknown-top">
                      <div class="beknown-q"><span>Q:</span> ${escapeHtml(ab.question)}</div>
                      <div class="beknown-meta">
                        <label class="practiced-toggle">
                          <input type="checkbox" data-ab-practiced="${idx}" ${st.practiced ? "checked" : ""} />
                          <span>PRACTICED?</span>
                        </label>
                        <input type="text" class="page-num-input" data-ab-page="${idx}" value="${escapeHtml(st.page)}" placeholder="PG #" />
                      </div>
                    </div>
                    <div class="beknown-answers">
                      ${ab.answers
                        .map(
                          (ans, aIdx) => {
                            const reqBoxes = ans.boxes || 3;
                            const tr = aIdx === 0 ? st.track0 : st.track1;
                            const isDone = Array.isArray(tr) && tr.slice(0, reqBoxes).every(Boolean);
                            const codeBadge = isDone
                              ? `<button type="button" class="bk-code is-unlocked" data-open-pw="${escapeHtml(ans.code)}" title="Unlocked! Click to read ${escapeHtml(ans.code)}">🔓 ${escapeHtml(ans.code)}</button>`
                              : `<span class="bk-code">${escapeHtml(ans.code)}</span>`;
                            return `
                        <div class="beknown-ans-row">
                          <span class="beknown-ans-text"><strong>A:</strong> ${escapeHtml(ans.text)}</span>
                          <div class="beknown-track">
                            <span>➔</span>
                            ${renderBkBoxes(aIdx, tr, reqBoxes)}
                            ${codeBadge}
                          </div>
                        </div>
                      `;
                          }
                        )
                        .join("")}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      // Core ability events
      coreWrap.querySelectorAll("[data-ab-practiced]").forEach((cb) => {
        cb.addEventListener("change", () => {
          state.coreAbilityState[parseInt(cb.dataset.abPracticed, 10)].practiced = cb.checked;
          saveState();
        });
      });
      coreWrap.querySelectorAll("[data-ab-page]").forEach((inp) => {
        inp.addEventListener("input", () => {
          state.coreAbilityState[parseInt(inp.dataset.abPage, 10)].page = inp.value;
          saveState();
        });
      });
      coreWrap.querySelectorAll("[data-bk-ab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const abIdx = parseInt(btn.dataset.bkAb, 10);
          const ansIdx = parseInt(btn.dataset.bkAns, 10);
          const boxIdx = parseInt(btn.dataset.bkBox, 10);
          const key = ansIdx === 0 ? "track0" : "track1";
          state.coreAbilityState[abIdx][key][boxIdx] = !state.coreAbilityState[abIdx][key][boxIdx];
          saveState();
          renderAbilities();
          renderPlaywall();
          renderPrintDossier();
          const ans = a.abilities[abIdx].answers[ansIdx];
          const reqBoxes = (ans && ans.boxes) || 3;
          if (ans && state.coreAbilityState[abIdx][key].slice(0, reqBoxes).every(Boolean)) {
            const uEntry = PLAYWALL[ans.code];
            showToast(uEntry ? `Be Known Unlocked ${ans.code}: ${uEntry.title}!` : `Unlocked ${ans.code}!`);
          }
        });
      });
      coreWrap.querySelectorAll("[data-open-pw]").forEach((btn) => {
        btn.addEventListener("click", () => openPlaywallModal(btn.dataset.openPw));
      });
    }

    // Auto-Unlocked Playwalled Anomaly Abilities
    const { orderedCodes, unlockedSet } = computeUnlockedPlaywall();
    const unlockedAbilityCodes = orderedCodes.filter((c) => PLAYWALL[c] && PLAYWALL[c].kind === "ability");
    const pwAbHeader = document.getElementById("unlockedPlaywallAbilitiesHeader");
    const pwAbWrap = document.getElementById("unlockedPlaywallAbilitiesContainer");
    if (pwAbHeader && pwAbWrap) {
      if (!unlockedAbilityCodes.length) {
        pwAbHeader.hidden = true;
        pwAbWrap.innerHTML = "";
      } else {
        pwAbHeader.hidden = false;
        pwAbWrap.innerHTML = unlockedAbilityCodes
          .map((code) => {
            const entry = PLAYWALL[code];
            const abSt = getPlaywallAbilityState(code, entry);
            const reqBoxes = entry.questionBoxes || 3;
            const qPill = renderQualityPillsHtml(entry.quality);
            const qPrefix = entry.noQuestionPrefix ? "" : "<span>Q:</span> ";

            const answersHtml =
              Array.isArray(entry.answers) && entry.answers.length
                ? `<div class="beknown-box">
                    <div class="beknown-top">
                      <div class="beknown-q">${qPrefix}${escapeHtml(entry.question || "Be Known")} ${entry.questionNote ? `<small class="muted">(${escapeHtml(entry.questionNote)})</small>` : ""}</div>
                      <div class="beknown-meta">
                        <label class="practiced-toggle">
                          <input type="checkbox" data-pw-ab-practiced="${escapeHtml(code)}" ${abSt.practiced ? "checked" : ""} />
                          <span>PRACTICED?</span>
                        </label>
                        <input type="text" class="page-num-input" data-pw-ab-page="${escapeHtml(code)}" value="${escapeHtml(abSt.page)}" placeholder="PG #" />
                      </div>
                    </div>
                    <div class="beknown-answers">
                      ${entry.answers
                        .map((ans, aIdx) => {
                          if (ans.noTrack || !ans.code) {
                            return `
                              <div class="beknown-ans-row">
                                <span class="beknown-ans-text"><strong>A:</strong> ${escapeHtml(ans.text)}</span>
                              </div>
                            `;
                          }
                          const tr = abSt["track" + aIdx] || [];
                          const isDone = tr.slice(0, reqBoxes).filter(Boolean).length >= reqBoxes;
                          const boxesHtml = Array.from({ length: reqBoxes }, (_, bIdx) => {
                            const checked = !!tr[bIdx];
                            return `<button type="button" class="bk-box ${checked ? "is-checked" : ""}" data-pw-bk-code="${escapeHtml(code)}" data-pw-bk-ans="${aIdx}" data-pw-bk-box="${bIdx}">${checked ? "✓" : ""}</button>`;
                          }).join("");
                          const codeChip = isDone
                            ? `<button type="button" class="bk-code is-unlocked" data-open-pw="${escapeHtml(ans.code)}" title="Unlocked! Click to read ${escapeHtml(ans.code)}">🔓 ${escapeHtml(ans.code)}</button>`
                            : `<span class="bk-code">${escapeHtml(ans.code)}</span>`;
                          return `
                            <div class="beknown-ans-row">
                              <span class="beknown-ans-text"><strong>A:</strong> ${escapeHtml(ans.text)}</span>
                              <div class="beknown-track">
                                <span>➔</span>
                                ${boxesHtml}
                                ${codeChip}
                              </div>
                            </div>
                          `;
                        })
                        .join("")}
                    </div>
                  </div>`
                : `<div class="beknown-box">
                    <div class="beknown-top">
                      <div class="beknown-q muted">Record Details</div>
                      <div class="beknown-meta">
                        <label class="practiced-toggle">
                          <input type="checkbox" data-pw-ab-practiced="${escapeHtml(code)}" ${abSt.practiced ? "checked" : ""} />
                          <span>PRACTICED?</span>
                        </label>
                        <input type="text" class="page-num-input" data-pw-ab-page="${escapeHtml(code)}" value="${escapeHtml(abSt.page)}" placeholder="PG #" />
                      </div>
                    </div>
                  </div>`;

            return `
              <article class="ability-card ability-card--playwall">
                <div class="ability-card-head">
                  <div class="ability-head-cell">
                    <span class="ability-cell-label">Unlocked Ability · <button type="button" class="inline-code-link" data-open-pw="${escapeHtml(code)}">${escapeHtml(code)}</button></span>
                    <div class="ability-name-text">${escapeHtml(entry.title)}</div>
                  </div>
                  <div class="ability-head-cell">
                    <span class="ability-cell-label">Trigger</span>
                    <div class="ability-trigger-text">${escapeHtml(entry.trigger || "Special / Passive")}</div>
                  </div>
                  <div class="ability-head-cell">
                    <span class="ability-cell-label">Quality</span>
                    ${qPill}
                  </div>
                </div>
                <div class="ability-card-body">
                  <div>
                    ${entry.passive ? `<div class="outcome-row"><span class="outcome-badge outcome-badge--star">★</span><div><span class="outcome-prefix">Passive:</span> ${escapeHtml(entry.passive)}</div></div>` : ""}
                    ${entry.success ? `<div class="outcome-row"><span class="outcome-badge outcome-badge--ok">✓</span><div><span class="outcome-prefix">${escapeHtml(entry.successPrefix || "On a success,")}</span> ${escapeHtml(entry.success)}</div></div>` : ""}
                    ${entry.bonus ? `<div class="outcome-row"><span class="outcome-badge outcome-badge--star">★</span><div><span class="outcome-prefix">${escapeHtml(entry.bonusCondition || "Bonus")}:</span> ${escapeHtml(entry.bonus)}</div></div>` : ""}
                    ${entry.extraBonus ? `<div class="outcome-row"><span class="outcome-badge outcome-badge--star">★</span><div><span class="outcome-prefix">${escapeHtml(entry.extraBonusCondition || "Extra")}:</span> ${escapeHtml(entry.extraBonus)}</div></div>` : ""}
                    ${entry.triscendence ? `<div class="outcome-row"><span class="outcome-badge outcome-badge--star">▲</span><div><span class="outcome-prefix">Triscendence:</span> ${escapeHtml(entry.triscendence)}</div></div>` : ""}
                    ${entry.note ? `<p class="muted" style="margin-top:6px;font-size:12px"><em>Note: ${escapeHtml(entry.note)}</em></p>` : ""}
                    ${renderPlaywallEmbeddedTrackHtml(code, entry)}
                    ${renderPlaywallWidgetsHtml(code, entry, { unlockedSet })}
                  </div>
                  <div>
                    ${entry.failure ? `<div class="outcome-row"><span class="outcome-badge outcome-badge--fail">✕</span><div><span class="outcome-prefix outcome-prefix--fail">On a failure,</span> ${escapeHtml(entry.failure)}</div></div>` : ""}
                    ${answersHtml}
                  </div>
                </div>
              </article>
            `;
          })
          .join("");

        bindPlaywallInteractiveEvents(pwAbWrap);
      }
    }

    // Extra Unlocked Abilities (Page 4)
    const extraWrap = document.getElementById("extraAbilitiesContainer");
    if (!state.extraAbilities.length) {
      extraWrap.innerHTML = `<p class="muted">No custom abilities added yet. Click "+ Add Custom Ability" to record custom or GM-created abilities.</p>`;
    } else {
      extraWrap.innerHTML = state.extraAbilities
        .map(
          (ab, idx) => `
        <article class="ability-card">
          <div class="ability-card-head">
            <div class="ability-head-cell">
              <span class="ability-cell-label">Unlocked Ability</span>
              <input class="ability-input" data-xa="${idx}" data-field="name" value="${escapeHtml(ab.name)}" placeholder="Ability Name" />
            </div>
            <div class="ability-head-cell">
              <span class="ability-cell-label">Trigger</span>
              <input class="ability-input" data-xa="${idx}" data-field="trigger" value="${escapeHtml(ab.trigger)}" placeholder="Trigger condition..." />
            </div>
            <div class="ability-head-cell" style="display:flex;align-items:flex-end;gap:6px">
              <div style="flex:1">
                <span class="ability-cell-label">Quality</span>
                <select class="ability-input" data-xa="${idx}" data-field="quality">
                  ${DATA.QUALITIES.map((q) => `<option value="${q}" ${ab.quality === q ? "selected" : ""}>${q}</option>`).join("")}
                </select>
              </div>
              <button type="button" class="card-remove-btn no-print" data-xa-remove="${idx}" title="Remove Ability">×</button>
            </div>
          </div>
          <div class="ability-card-body">
            <div>
              <label class="notes-field" style="margin-bottom:8px">
                <span style="color:var(--blue)">✓ On a success,</span>
                <textarea class="ability-textarea" rows="2" data-xa="${idx}" data-field="success">${escapeHtml(ab.success)}</textarea>
              </label>
              <label class="notes-field">
                <span style="color:var(--red)">✕ On a failure,</span>
                <textarea class="ability-textarea" rows="2" data-xa="${idx}" data-field="failure">${escapeHtml(ab.failure)}</textarea>
              </label>
            </div>
            <div>
              <label class="notes-field" style="margin-bottom:8px">
                <span style="color:var(--blue)">★ Bonus Condition</span>
                <input class="ability-input" data-xa="${idx}" data-field="bonusCondition" value="${escapeHtml(ab.bonusCondition)}" placeholder="e.g. For every 3, On every third 3" />
              </label>
              <label class="notes-field">
                <span style="color:var(--blue)">Bonus Effect</span>
                <textarea class="ability-textarea" rows="3" data-xa="${idx}" data-field="bonus">${escapeHtml(ab.bonus)}</textarea>
              </label>
            </div>
          </div>
        </article>
      `
        )
        .join("");

      extraWrap.querySelectorAll("[data-xa]").forEach((el) => {
        const evt = el.tagName === "SELECT" ? "change" : "input";
        el.addEventListener(evt, () => {
          state.extraAbilities[parseInt(el.dataset.xa, 10)][el.dataset.field] = el.value;
          saveState();
        });
      });
      extraWrap.querySelectorAll("[data-xa-remove]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.extraAbilities.splice(parseInt(btn.dataset.xaRemove, 10), 1);
          saveState();
          renderAbilities();
        });
      });
    }
  }

  /* --------------------------------------------------------------------------
     RENDER: TAB 5 — RELATIONSHIPS (PAGES 5–6)
     -------------------------------------------------------------------------- */
  function renderRelationships() {
    const r = getReality();
    document.getElementById("relationshipsRealityName").textContent = r ? r.name : "—";

    const networkedCount = state.relationships.filter((rel) => rel.connection >= 9).length;
    document.getElementById("networkedCount").textContent = networkedCount;

    // Closest Relationship is chosen in A.R.C. Creation, not on the Player Sheet
    const closestBanner = document.getElementById("closestWarningBanner");
    if (closestBanner) closestBanner.hidden = true;

    const grid = document.getElementById("relationshipsGrid");
    grid.innerHTML = state.relationships
      .map((rel, idx) => {
        const matrixItem = r && r.relationshipMatrix[idx] ? r.relationshipMatrix[idx] : null;
        const isClosest = idx < 3 && state.closestRelIndex === idx;
        const isNetworked = rel.connection >= 9;
        const selectedBonus = getBonusById(rel.bonusId);
        const showCustom = rel.bonusId === "custom" || (!rel.bonusId && rel.bonus);

        const nodesHtml = Array.from({ length: 10 }, (_, n) => {
          const filled = n <= rel.connection ? "is-filled" : "";
          const current = n === rel.connection ? "is-current" : "";
          const inner = n === 0 ? "▶" : n === 9 ? "🌐" : "";
          return `
            <button type="button" class="conn-node ${filled} ${current}" data-rel-conn="${idx}" data-val="${n}" title="Set Connection to ${n}">
              <span class="conn-num">${n}</span>
              <span class="conn-circle">${inner}</span>
            </button>
          `;
        }).join("");

        return `
          <article class="rel-card ${isNetworked ? "is-networked" : ""} ${isClosest ? "is-closest-card" : ""} ${rel.lost ? "is-lost" : ""}">
            <div class="rel-head">
              <div class="rel-head-cell">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="rel-label">Name</span>
                  ${rel.lost ? `<span class="rel-lost-pill">LOST</span>` : ""}
                </div>
                <input class="rel-input" data-rel="${idx}" data-field="name" value="${escapeHtml(rel.name)}" placeholder="Character Name" />
              </div>
              <div class="rel-head-cell">
                <div style="display:flex;align-items:center;justify-content:space-between">
                  <span class="rel-label">Played by</span>
                  ${idx >= 3 ? `<button type="button" class="card-remove-btn no-print" data-rel-remove="${idx}" title="Remove Relationship">×</button>` : ""}
                </div>
                <input class="rel-input" data-rel="${idx}" data-field="playedBy" value="${escapeHtml(rel.playedBy)}" placeholder="Player / Agent" />
              </div>
            </div>
            <div class="rel-body">
              ${
                matrixItem
                  ? `<div class="rel-prompt-hint"><strong>Anchor ${idx + 1}: ${escapeHtml(matrixItem.prompt)}</strong><br/><em>Examples: ${escapeHtml(matrixItem.examples)}</em></div>`
                  : ""
              }
              <div>
                <span class="rel-label">Description</span>
                <textarea class="rel-textarea" rows="2" data-rel="${idx}" data-field="description" placeholder="Who are they to you?">${escapeHtml(rel.description)}</textarea>
              </div>
              <div class="conn-track-wrap">
                <div class="conn-quick-row">
                  <span class="rel-label">Connection: ${rel.connection}${isNetworked ? " (Networked!)" : ""}</span>
                  ${isClosest ? `<span class="bonus-pill" style="background:var(--yellow-dark);color:#fff">★ Closest</span>` : ""}
                </div>
                <div class="conn-nodes">${nodesHtml}</div>
                <div class="conn-networked-tag">NETWORKED ▲</div>
              </div>
              <div class="rel-bonus-row">
                <div class="rel-bonus-input-wrap">
                  <span class="rel-label">Connection Bonus</span>
                  ${buildBonusSelectHtml(rel, idx, "data-rel-bonus-select")}
                  ${
                    selectedBonus
                      ? `<div class="rel-bonus-desc"><strong>${escapeHtml(selectedBonus.name)}:</strong> ${escapeHtml(selectedBonus.description)}</div>`
                      : showCustom
                      ? `<input class="rel-input" style="margin-top:6px;border-bottom:1px solid var(--yellow-border)" data-rel="${idx}" data-field="bonus" value="${escapeHtml(rel.bonus)}" placeholder="Custom Connection Bonus &amp; effect..." />`
                      : ""
                  }
                </div>
                <label class="rel-active-toggle" title="${isNetworked ? "Always Active because this Relationship is Networked (9 Connection)" : "Active for next mission"}">
                  <input type="checkbox" data-rel-active="${idx}" ${rel.active || isNetworked ? "checked" : ""} ${isNetworked ? "disabled" : ""} />
                  <span>${isNetworked ? "Networked (Always Active)" : "Active"}</span>
                </label>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-rel]").forEach((el) => {
      el.addEventListener("input", () => {
        state.relationships[parseInt(el.dataset.rel, 10)][el.dataset.field] = el.value;
        saveState();
        renderStatusAndTopbar();
        renderRealityPreview();
        renderPrintDossier();
      });
    });
    grid.querySelectorAll("[data-rel-bonus-select]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const idx = parseInt(sel.dataset.relBonusSelect, 10);
        state.relationships[idx].bonusId = sel.value;
        if (sel.value !== "custom") state.relationships[idx].bonus = "";
        saveState();
        renderRelationships();
        renderRealityPreview();
        renderPrintDossier();
      });
    });
    grid.querySelectorAll("[data-rel-closest]").forEach((btn) => {
      btn.addEventListener("click", () => setClosestRelationship(parseInt(btn.dataset.relClosest, 10)));
    });
    grid.querySelectorAll("[data-rel-active]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.relationships[parseInt(cb.dataset.relActive, 10)].active = cb.checked;
        saveState();
        renderPrintDossier();
      });
    });
    grid.querySelectorAll("[data-rel-conn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.relConn, 10);
        const prev = state.relationships[idx].connection;
        const next = parseInt(btn.dataset.val, 10);
        state.relationships[idx].connection = next;
        if (next > 0) state.relationships[idx].lost = false;
        saveState();
        renderRelationships();
        renderPrintDossier();
        if (prev >= 1 && next === 0) {
          promptRelationshipLost(idx);
        }
      });
    });
    grid.querySelectorAll("[data-rel-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.relationships.splice(parseInt(btn.dataset.relRemove, 10), 1);
        saveState();
        renderRelationships();
        renderPrintDossier();
      });
    });

    renderConnectionBonusesReference();
  }

  function renderConnectionBonusesReference() {
    const wrap = document.getElementById("connectionBonusesReference");
    if (!wrap) return;
    const { unlockedSet } = computeUnlockedPlaywall();
    const showTethers = unlockedSet.has("V2") || (Array.isArray(state.tethers) && state.tethers.length > 0);
    const tethersHtml = showTethers ? `<div id="relTethersWrap" style="margin-bottom:18px">${renderTethersWidgetInner("V2")}</div>` : "";
    wrap.innerHTML = `
      ${tethersHtml}
      <details class="cb-ref-accordion" id="cbRefAccordion" ${cbRefAccordionOpen ? "open" : ""}>
        <summary class="cb-ref-summary">
          <div>
            <strong>Connection Rules &amp; 12 Official Connection Bonuses</strong>
            <span>Spending Time, Networked at 9, Connection 0, and bonus definitions</span>
          </div>
          <span class="cb-ref-toggle-pill">Reference</span>
        </summary>
        <div class="cb-ref-body">
          <div class="cb-rules-strip">
            <div class="cb-rule-pill"><strong>Spending Time:</strong> ${escapeHtml(DATA.CONNECTION_RULES.summary)}</div>
            <div class="cb-rule-pill"><strong>Network (9 Connection):</strong> ${escapeHtml(DATA.CONNECTION_RULES.network)}</div>
            <div class="cb-rule-pill cb-rule-pill--warn"><strong>Connection 0:</strong> ${escapeHtml(DATA.CONNECTION_RULES.loss)}</div>
          </div>
          <p class="cb-ref-note">${escapeHtml(DATA.CONNECTION_RULES.customNote)}</p>
          <div class="cb-ref-grid">
            ${DATA.CONNECTION_BONUSES.map(
              (b) => `
              <div class="cb-ref-card">
                <div class="cb-ref-title"><span class="cb-node-dot"></span>${escapeHtml(b.name)}</div>
                <p>${escapeHtml(b.description)}</p>
              </div>
            `
            ).join("")}
          </div>
        </div>
      </details>
    `;
    const acc = document.getElementById("cbRefAccordion");
    if (acc) {
      acc.addEventListener("toggle", () => {
        cbRefAccordionOpen = acc.open;
      });
    }
    if (showTethers) {
      const tw = document.getElementById("relTethersWrap");
      if (tw) bindPlaywallInteractiveEvents(tw);
    }
  }

  /* --------------------------------------------------------------------------
     RENDER: TAB 6 — REQUISITIONS & CUSTOM TRACKS (PAGES 7–9)
     -------------------------------------------------------------------------- */
  function renderRequisitions() {
    const c = getCompetency();
    document.getElementById("reqsCompetencyName").textContent = c ? c.name : "—";

    const grid = document.getElementById("requisitionsGrid");
    const cards = [];

    if (c) {
      cards.push(`
        <article class="req-card req-card--initial">
          <div class="req-head">
            <div class="req-head-cell">
              <span class="req-label">Initial Requisition (Auto-Issued)</span>
              <div style="font-weight:900;font-size:15px">${escapeHtml(c.initialRequisition.name)}</div>
            </div>
            <div class="req-head-cell">
              <span class="req-label">Page / PD Code</span>
              <div style="font-family:var(--font-mono);font-size:12px;font-weight:700">${escapeHtml(c.initialRequisition.code)}</div>
            </div>
          </div>
          <div class="req-body">
            <span class="req-label" style="margin-bottom:4px">Effect</span>
            <p style="font-size:13px">${escapeHtml(c.initialRequisition.effect)}</p>
          </div>
        </article>
      `);
    }

    state.requisitions.forEach((req, idx) => {
      cards.push(`
        <article class="req-card">
          <div class="req-head">
            <div class="req-head-cell">
              <span class="req-label">Name</span>
              <input class="req-input" data-req="${idx}" data-field="name" value="${escapeHtml(req.name)}" placeholder="Requisition or Work/Life Benefit" />
            </div>
            <div class="req-head-cell">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span class="req-label">Page/PD Code</span>
                <button type="button" class="card-remove-btn no-print" data-req-remove="${idx}" title="Remove">×</button>
              </div>
              <input class="req-input" data-req="${idx}" data-field="code" value="${escapeHtml(req.code)}" placeholder="e.g. A3" />
            </div>
          </div>
          <div class="req-body">
            <span class="req-label">Effect</span>
            <textarea class="req-textarea" rows="4" data-req="${idx}" data-field="effect" placeholder="Describe requisition effect or benefit...">${escapeHtml(req.effect)}</textarea>
          </div>
        </article>
      `);
    });

    grid.innerHTML = cards.join("");

    grid.querySelectorAll("[data-req]").forEach((el) => {
      el.addEventListener("input", () => {
        state.requisitions[parseInt(el.dataset.req, 10)][el.dataset.field] = el.value;
        saveState();
      });
    });
    grid.querySelectorAll("[data-req-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.requisitions.splice(parseInt(btn.dataset.reqRemove, 10), 1);
        saveState();
        renderRequisitions();
      });
    });

    renderCustomTracks();
  }

  function renderCustomTracks() {
    const tList = document.getElementById("customTracksList");
    tList.innerHTML = state.customTracks
      .map(
        (tr, tIdx) => `
      <div class="custom-track-card">
        <div class="custom-track-head">
          <input class="ct-name-input" data-ct="${tIdx}" data-field="name" value="${escapeHtml(tr.name)}" placeholder="Track Name (e.g. Branch Clock, Project Progress...)" />
          <input class="ct-max-input" data-ct="${tIdx}" data-field="max" value="${escapeHtml(tr.max)}" placeholder="MAX" />
          <button type="button" class="card-remove-btn no-print" data-ct-remove="${tIdx}" title="Remove Track">×</button>
        </div>
        <div class="ct-boxes">
          ${tr.boxes
            .map(
              (marked, bIdx) =>
                `<button type="button" class="ct-box ${marked ? "is-marked" : ""}" data-ct-box="${tIdx}" data-bidx="${bIdx}">${bIdx + 1}</button>`
            )
            .join("")}
        </div>
      </div>
    `
      )
      .join("");

    tList.querySelectorAll("[data-ct]").forEach((el) => {
      el.addEventListener("input", () => {
        state.customTracks[parseInt(el.dataset.ct, 10)][el.dataset.field] = el.value;
        saveState();
      });
    });
    tList.querySelectorAll("[data-ct-box]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tIdx = parseInt(btn.dataset.ctBox, 10);
        const bIdx = parseInt(btn.dataset.bidx, 10);
        state.customTracks[tIdx].boxes[bIdx] = !state.customTracks[tIdx].boxes[bIdx];
        saveState();
        renderCustomTracks();
      });
    });
    tList.querySelectorAll("[data-ct-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.customTracks.splice(parseInt(btn.dataset.ctRemove, 10), 1);
        saveState();
        renderCustomTracks();
      });
    });

    const tlGrid = document.getElementById("customTalliesGrid");
    tlGrid.innerHTML = state.customTallies
      .map((tl, idx) => {
        const groups = Math.floor(tl.count / 5);
        const rem = tl.count % 5;
        const marks = ("卌 ".repeat(groups) + "|".repeat(rem)).trim() || "0";
        return `
          <div class="tally-card">
            <div class="custom-track-head" style="margin-bottom:4px">
              <input class="ct-name-input" data-tl="${idx}" data-field="name" value="${escapeHtml(tl.name)}" placeholder="Tally Name" />
              <input class="ct-max-input" data-tl="${idx}" data-field="max" value="${escapeHtml(tl.max)}" placeholder="MAX" />
              <button type="button" class="card-remove-btn no-print" data-tl-remove="${idx}" title="Remove Tally">×</button>
            </div>
            <div class="tally-controls">
              <button type="button" class="cnt-btn no-print" data-tl-delta="${idx}" data-delta="-1">−</button>
              <strong style="font-family:var(--font-mono);min-width:24px;text-align:center">${tl.count}</strong>
              <button type="button" class="cnt-btn no-print" data-tl-delta="${idx}" data-delta="1">+</button>
              <div class="tally-marks">${marks}</div>
            </div>
          </div>
        `;
      })
      .join("");

    tlGrid.querySelectorAll("[data-tl]").forEach((el) => {
      el.addEventListener("input", () => {
        state.customTallies[parseInt(el.dataset.tl, 10)][el.dataset.field] = el.value;
        saveState();
      });
    });
    tlGrid.querySelectorAll("[data-tl-delta]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.tlDelta, 10);
        const delta = parseInt(btn.dataset.delta, 10);
        state.customTallies[idx].count = Math.max(0, state.customTallies[idx].count + delta);
        saveState();
        renderCustomTracks();
      });
    });
    tlGrid.querySelectorAll("[data-tl-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.customTallies.splice(parseInt(btn.dataset.tlRemove, 10), 1);
        saveState();
        renderCustomTracks();
      });
    });
  }

  /* --------------------------------------------------------------------------
     RENDER: TAB 7 — ONBOARDING & NOTES (PAGE 10)
     -------------------------------------------------------------------------- */
  function renderNotes() {
    const r = getReality();
    const c = getCompetency();

    document.getElementById("onboardingRealityLabel").textContent = r ? `(${r.name})` : "";
    const rContainer = document.getElementById("realityOnboardingContainer");
    if (r) {
      rContainer.innerHTML = r.onboardingQuestions
        .map(
          (q, idx) => `
        <label class="notes-field">
          <span>▸ ${escapeHtml(q)}</span>
          <textarea rows="2" data-ronb="${idx}" placeholder="Your answer...">${escapeHtml(state.realityOnboardingAnswers[idx] || "")}</textarea>
        </label>
      `
        )
        .join("");
      rContainer.querySelectorAll("[data-ronb]").forEach((ta) => {
        ta.addEventListener("input", () => {
          state.realityOnboardingAnswers[parseInt(ta.dataset.ronb, 10)] = ta.value;
          saveState();
        });
      });
    }

    const phraseBox = document.getElementById("competencyPhraseBox");
    if (c && c.approvedPhrase) {
      phraseBox.hidden = false;
      phraseBox.textContent = `“${c.approvedPhrase}”`;
    } else {
      phraseBox.hidden = true;
    }

    document.getElementById("fieldDeptWork").value = state.deptWork;
    document.getElementById("fieldEmergencyContact").value = state.emergencyContact;
    document.getElementById("fieldEmergencyRel").value = state.emergencyRel;
    document.getElementById("fieldSalary").value = state.salary;
    document.getElementById("fieldNotes").value = state.notes;

    const gContainer = document.getElementById("generalOnboardingContainer");
    gContainer.innerHTML = DATA.GENERAL_ONBOARDING.map(
      (q, idx) => `
      <label class="notes-field">
        <span>${escapeHtml(q)}</span>
        <textarea rows="2" data-gonb="${idx}" placeholder="Answer truthfully for Agency HR...">${escapeHtml(state.generalOnboardingAnswers[idx] || "")}</textarea>
      </label>
    `
    ).join("");
    gContainer.querySelectorAll("[data-gonb]").forEach((ta) => {
      ta.addEventListener("input", () => {
        state.generalOnboardingAnswers[parseInt(ta.dataset.gonb, 10)] = ta.value;
        saveState();
      });
    });
  }

  /* --------------------------------------------------------------------------
     OFFICIAL-STYLE PRINT DOSSIER (REPLICA OF PDF PAGES 1–10)
     -------------------------------------------------------------------------- */
  function renderPrintArcSvg(letter, color, size) {
    const s = size || 38;
    const h = Math.round(s * 0.86);
    return `<svg viewBox="0 0 46 40" width="${s}" height="${h}" class="ps-tri" aria-hidden="true">
      <polygon points="23,2 44,38 2,38" fill="${color}" />
      <text x="23" y="33" text-anchor="middle" fill="#fff" font-size="19" font-weight="900" font-family="Outfit, sans-serif">${letter}</text>
    </svg>`;
  }

  function renderPrintDossier() {
    const container = document.getElementById("printDossier");
    if (!container) return;

    const a = getAnomaly();
    const r = getReality();
    const c = getCompetency();
    const agentName = state.name.trim();

    /* ---------------- PAGE 1: AGENT SHEET ---------------- */
    const primeText = c
      ? c.primeDirectiveOptions[state.primeDirectiveChoice] || c.primeDirectiveOptions[0]
      : "";
    const sanctionedRows = c
      ? c.sanctionedBehaviors
          .map(
            (b, i) => `
          <div class="ps-sanctioned-item">
            <span class="ps-sanctioned-tri">${state.sanctionedDone[i] ? "▶" : "▷"}</span>
            <span>${escapeHtml(b)}</span>
          </div>`
          )
          .join("")
      : "";

    const pipW = 30;
    const pipH = 22;
    const step = 17;
    const svgW = 8 + 8 * step + pipW;
    const qaRowsHtml = DATA.QUALITIES.map((q) => {
      const max = getQualityMax(q);
      const spent = Math.max(0, Math.min(max, state.qaSpent[q] || 0));
      const polys = Array.from({ length: 9 }, (_, i) => {
        const x = 4 + i * step;
        const isDown = i % 2 === 0;
        const pts = isDown
          ? `${x},2 ${x + pipW},2 ${x + pipW / 2},${pipH + 2}`
          : `${x + pipW / 2},2 ${x + pipW},${pipH + 2} ${x},${pipH + 2}`;
        let fill = "#ffffff";
        let stroke = "#9a93aa";
        let sw = "1.4";
        if (i < max) {
          stroke = "#C81E2B";
          sw = "1.8";
          fill = i < spent ? "#C81E2B" : "#FCECEF";
        }
        return `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
      }).join("");

      return `
        <div class="ps-qa-row">
          <div class="ps-qa-max">
            <svg viewBox="0 0 64 54" class="ps-qa-max-bg" aria-hidden="true">
              <polygon points="32,3 62,52 2,52" fill="#FCECEF" />
            </svg>
            <span class="ps-qa-max-lbl">MAX</span>
            <span class="ps-qa-max-num">${max || ""}</span>
          </div>
          <div class="ps-qa-right">
            <div class="ps-qa-name">${escapeHtml(q)}</div>
            <svg viewBox="0 0 ${svgW} ${pipH + 4}" class="ps-qa-pips">${polys}</svg>
          </div>
        </div>
      `;
    }).join("");

    const detailTags = [];
    if (a && a.detailTable && state.anomalyDetail) detailTags.push(`${a.detailTable.title}: ${state.anomalyDetail}`);
    if (r && r.detailTable && state.realityDetail) detailTags.push(`${r.detailTable.title}: ${state.realityDetail}`);
    if (c && c.detailTable && state.competencyDetail) detailTags.push(`${c.detailTable.title}: ${state.competencyDetail}`);

    const page1Html = `
      <div class="psheet psheet--p1">
        <div class="ps-p1-top">
          <div class="ps-p1-id">
            <div class="ps-line-row ps-line-row--split">
              <div class="ps-field ps-field--grow">
                <div class="ps-lbl">Character Name</div>
                <div class="ps-val ps-val--lg">${escapeHtml(agentName)}</div>
              </div>
              <div class="ps-field ps-field--sm">
                <div class="ps-lbl">Pronouns</div>
                <div class="ps-val">${escapeHtml(state.pronouns)}</div>
              </div>
            </div>
            <div class="ps-field">
              <div class="ps-lbl">Agency Title</div>
              <div class="ps-val">${escapeHtml(state.title)}</div>
            </div>
            <div class="ps-field">
              <div class="ps-lbl">Agency Standing</div>
              <div class="ps-val">${escapeHtml(state.standing)}</div>
            </div>
          </div>

          <div class="ps-p1-arc">
            <div class="ps-arc-row">
              ${renderPrintArcSvg("A", "#194B9C", 40)}
              <div class="ps-arc-line ps-arc-line--a">
                <span class="ps-arc-lbl">Anomaly</span>
                <span class="ps-arc-val" style="color:#194B9C">${escapeHtml(a ? a.name : "")}</span>
              </div>
            </div>
            <div class="ps-arc-row">
              ${renderPrintArcSvg("R", "#E6A817", 40)}
              <div class="ps-arc-line ps-arc-line--r">
                <span class="ps-arc-lbl">Reality</span>
                <span class="ps-arc-val" style="color:#B97D06">${escapeHtml(r ? r.name : "")}</span>
              </div>
            </div>
            <div class="ps-arc-row">
              ${renderPrintArcSvg("C", "#C81E2B", 40)}
              <div class="ps-arc-line ps-arc-line--c">
                <span class="ps-arc-lbl">Competency</span>
                <span class="ps-arc-val" style="color:#C81E2B">${escapeHtml(c ? c.name : "")}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="ps-p1-cols">
          <div class="ps-p1-left">
            <div class="ps-counters">
              <div class="ps-counter">
                <svg viewBox="0 0 32 32" width="24" height="24"><circle cx="16" cy="12" r="9" fill="#C81E2B"/><polygon points="16,6.5 17.6,10.2 21.6,10.5 18.5,13.1 19.5,17 16,14.9 12.5,17 13.5,13.1 10.4,10.5 14.4,10.2" fill="#fff"/><path d="M11 20 L9 30 L16 26.5 L23 30 L21 20" fill="#C81E2B"/></svg>
                <span class="ps-cnt-val">${state.commendations || ""}</span>
                <span class="ps-cnt-lbl">Commendations</span>
              </div>
              <div class="ps-counter">
                <svg viewBox="0 0 32 32" width="24" height="24"><rect x="6" y="7" width="12" height="6" rx="1.5" transform="rotate(-30 12 10)" fill="#C81E2B"/><rect x="13" y="11" width="14" height="3.2" rx="1" transform="rotate(20 18 13)" fill="#C81E2B"/><rect x="5" y="24" width="16" height="4" rx="1.5" fill="#C81E2B"/></svg>
                <span class="ps-cnt-val">${state.demerits || ""}</span>
                <span class="ps-cnt-lbl">Demerits</span>
              </div>
              <div class="ps-counter">
                <svg viewBox="0 0 32 32" width="24" height="24"><path d="M16 3 C21 9 25 13 25 19 A9 9 0 1 1 7 19 C7 14 11 11 12 8 C12 11 14 12 14 12 C13 8 15 5 16 3 Z" fill="#C81E2B"/><path d="M16 14 C18.5 17 19.5 19 19.5 21.5 A3.5 3.5 0 1 1 12.5 21.5 C12.5 19 14.5 17 16 14 Z" fill="#fff"/></svg>
                <span class="ps-cnt-val">${state.burnout || ""}</span>
                <span class="ps-cnt-lbl">Additional Burnout</span>
              </div>
            </div>

            <div class="ps-rule ps-rule--y">
              <div class="ps-rule-head"><span class="ps-r-tri ps-r-tri--y">▶</span> Reality Trigger ${r ? `<span class="ps-rule-sub">— ${escapeHtml(r.triggerTitle)}</span>` : ""}</div>
              <div class="ps-rule-body">
                <div class="ps-rule-hint">Your GM may trigger this by spending <strong style="color:#C81E2B">3</strong> Chaos.</div>
                <div class="ps-rule-text">${escapeHtml(r ? r.triggerText : "")}</div>
                ${
                  r
                    ? `<div class="ps-four-track"><strong>${escapeHtml(r.trackName)}:</strong> ${[0, 1, 2, 3]
                        .map((i) => `<span class="ps-four-box ${state.realityTrackMarks[i] ? "is-marked" : ""}">${i + 1}</span>`)
                        .join("")} <span class="ps-four-x ${state.realityFractured ? "is-marked" : ""}">X</span></div>`
                    : ""
                }
              </div>
            </div>

            <div class="ps-rule ps-rule--y">
              <div class="ps-rule-head"><span class="ps-r-tri ps-r-tri--y">▶</span> Burnout Release ${r ? `<span class="ps-rule-sub">— ${escapeHtml(r.burnoutTitle)}</span>` : ""}</div>
              <div class="ps-rule-body">
                <div class="ps-rule-hint">Check this to see if you can cancel your burnout.</div>
                <div class="ps-rule-text">${escapeHtml(r ? r.burnoutText : "")}</div>
              </div>
            </div>

            <div class="ps-rule ps-rule--r">
              <div class="ps-rule-head"><span class="ps-r-tri ps-r-tri--r">▶</span> Prime Directive ${c ? `<span class="ps-rule-sub">— ${escapeHtml(c.primeDirectiveTitle)}</span>` : ""}</div>
              <div class="ps-rule-body">
                <div class="ps-rule-text">${escapeHtml(primeText)}</div>
              </div>
            </div>

            <div class="ps-rule ps-rule--r">
              <div class="ps-rule-head"><span class="ps-r-tri ps-r-tri--r">▶</span> Sanctioned Behaviors</div>
              <div class="ps-rule-body">
                <div class="ps-rule-hint">Receive 1 Commendation when you do one of these:</div>
                ${sanctionedRows}
                <div class="ps-rule-hint" style="margin-top:4px">If you do all <strong style="color:#C81E2B">3</strong> in a single mission, receive <strong style="color:#C81E2B">3</strong> bonus commendations (after superlatives).</div>
              </div>
            </div>

            ${detailTags.length ? `<div class="ps-detail-strip">${detailTags.map((t) => `<span>${escapeHtml(t)}</span>`).join(" · ")}</div>` : ""}
          </div>

          <div class="ps-p1-right">
            <div class="ps-qa-head">
              <div class="ps-qa-title">Quality<br/>Assurances</div>
              <svg viewBox="0 0 54 46" width="44" height="38" aria-hidden="true">
                <path d="M27 5 L47 39 L7 39 Z" fill="none" stroke="#C81E2B" stroke-width="4.5" stroke-linejoin="round"/>
                <circle cx="24" cy="24" r="14" fill="none" stroke="#C81E2B" stroke-width="4.5"/>
                <line x1="34" y1="33" x2="47" y2="43" stroke="#C81E2B" stroke-width="5" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="ps-qa-list">${qaRowsHtml}</div>
          </div>
        </div>
      </div>
    `;

    /* ---------------- PAGE 2: WORK/LIFE BALANCE ---------------- */
    const wlbTracksHtml = ["competency", "reality", "anomaly"]
      .map((key) => {
        const def = DATA.WLB_TRACKS[key];
        const boxes = state.wlb[key];
        const topRow = Array.from({ length: 15 }, (_, idx) => {
          const code = def.codes[idx + 1] || "";
          const v = boxes[idx];
          return `<div class="ps-wlb-box ${v === 1 ? "is-marked" : v === 2 ? "is-struck" : ""}">${escapeHtml(code)}</div>`;
        }).join("");
        const botRow = Array.from({ length: 15 }, (_, col) => {
          const idx = 29 - col;
          const code = def.codes[idx + 1] || "";
          const v = boxes[idx];
          return `<div class="ps-wlb-box ${v === 1 ? "is-marked" : v === 2 ? "is-struck" : ""}">${escapeHtml(code)}</div>`;
        }).join("");

        let topLbls = "";
        let botLbls = "";
        if (def.topLabels) {
          topLbls = `<div class="ps-wlb-standings">${def.topLabels
            .map((l) => `<div style="grid-column:${l.start} / span ${l.span}">${l.text}</div>`)
            .join("")}</div>`;
          botLbls = `<div class="ps-wlb-standings">${def.bottomLabels
            .map((l) => `<div style="grid-column:${l.start} / span ${l.span}">${l.text}</div>`)
            .join("")}</div>`;
        }

        return `
          <div class="ps-wlb-track ps-wlb-track--${def.color}">
            <div class="ps-wlb-title">${def.name}</div>
            ${topLbls}
            <div class="ps-wlb-snake">
              <div class="ps-wlb-row"><span class="ps-wlb-sym">▶</span><div class="ps-wlb-grid">${topRow}</div></div>
              <div class="ps-wlb-row"><span class="ps-wlb-sym">●</span><div class="ps-wlb-grid">${botRow}</div></div>
              <div class="ps-wlb-bracket"></div>
            </div>
            ${botLbls}
            <div class="ps-wlb-rules">
              <div>${escapeHtml(def.ruleLeft)}</div>
              <div>${escapeHtml(def.ruleRight)}</div>
            </div>
          </div>
        `;
      })
      .join("");

    const page2Html = `
      <div class="psheet psheet--p2">
        <div class="ps-sub-top">
          <div class="ps-big-title">Work/Life Balance</div>
          <div class="ps-char-line"><span>Character Name</span><strong>${escapeHtml(agentName)}</strong></div>
        </div>
        <div class="ps-p2-banner-row">
          <div class="ps-p2-warn">
            <div class="ps-p2-warn-box"><strong>▲ Each time you mark a box, you must strike one out from the end of the other tracks.</strong></div>
            <div class="ps-p2-warn-sub">Mark 1 box per available time after each Mission, then visit the Playwalled Documents matching any code you mark.</div>
          </div>
          <div class="ps-p2-award">
            <div class="ps-p2-award-top"><span style="color:#C81E2B">★</span> <strong>MVP</strong> <span class="ps-p2-award-cnt">${state.mvp || 0}</span></div>
            <div class="ps-p2-award-sub">Awarded to the player who earns the most Commendations.</div>
          </div>
          <div class="ps-p2-award">
            <div class="ps-p2-award-top"><span>⚖</span> <strong>Probation</strong> <span class="ps-p2-award-cnt">${state.probation || 0}</span></div>
            <div class="ps-p2-award-sub">Awarded to the player who earns the most Demerits.</div>
          </div>
        </div>
        ${wlbTracksHtml}
      </div>
    `;

    /* ---------------- PAGE 3: ANOMALY ABILITIES ---------------- */
    const coreAbHtml = (a ? a.abilities : [])
      .map((ab, idx) => {
        const st = state.coreAbilityState[idx] || { practiced: false, page: "", track0: [false, false, false], track1: [false, false, false] };
        const boxes = (arr, cnt) =>
          Array.from({ length: cnt }, (_, bIdx) => !!arr[bIdx])
            .map((v) => `<span class="ps-sq ${v ? "is-checked" : ""}">${v ? "✓" : ""}</span>`)
            .join("");
        return `
          <div class="ps-ab-card">
            <div class="ps-ab-head">
              <div><span>ABILITY</span><strong>${escapeHtml(ab.name)}</strong></div>
              <div><span>TRIGGER</span><div>${escapeHtml(ab.trigger)}</div></div>
              <div><span>QUALITY</span><strong>${escapeHtml(ab.quality)}</strong></div>
            </div>
            <div class="ps-ab-body">
              <div class="ps-ab-col">
                <div class="ps-ab-out"><span class="ps-ab-ico ps-ab-ico--ok">✓</span><div><strong>On a success,</strong> ${escapeHtml(formatOutcomeAfterComma(ab.success))}</div></div>
                <div class="ps-ab-out"><span class="ps-ab-ico ps-ab-ico--star">★</span><div><strong>${escapeHtml(ab.bonusCondition)}:</strong> ${escapeHtml(ab.bonus)}</div></div>
              </div>
              <div class="ps-ab-col">
                <div class="ps-ab-out"><span class="ps-ab-ico ps-ab-ico--fail">✕</span><div><strong style="color:#C81E2B">On a failure,</strong> ${escapeHtml(formatOutcomeAfterComma(ab.failure))}</div></div>
                <div class="ps-ab-qa-box">
                  <div class="ps-ab-q-top">
                    <div><strong>Q:</strong> ${escapeHtml(ab.question)}</div>
                    <div class="ps-ab-q-meta">
                      <span>PRACTICED? <span class="ps-sq ${st.practiced ? "is-checked" : ""}">${st.practiced ? "✓" : ""}</span></span>
                      <span>PAGE # <u>${escapeHtml(st.page || "___")}</u></span>
                    </div>
                  </div>
                  ${ab.answers
                    .map(
                      (ans, aIdx) => `
                    <div class="ps-ab-ans">
                      <span><strong>A:</strong> ${escapeHtml(ans.text)}</span>
                      <span class="ps-ab-ans-tr">➔ ${boxes(aIdx === 0 ? st.track0 : st.track1, ans.boxes || 3)} <strong>${escapeHtml(ans.code)}</strong></span>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    const page3Html = `
      <div class="psheet psheet--p3">
        <div class="ps-sub-top">
          <div class="ps-big-title">Anomaly Abilities</div>
          <div class="ps-sub-arc-right">
            <div class="ps-char-line"><span>Character Name</span><strong>${escapeHtml(agentName)}</strong></div>
            <div class="ps-arc-row">${renderPrintArcSvg("A", "#194B9C", 34)}<div class="ps-arc-line ps-arc-line--a"><span class="ps-arc-lbl">Anomaly</span><span class="ps-arc-val" style="color:#194B9C">${escapeHtml(a ? a.name : "")}</span></div></div>
          </div>
        </div>
        <div class="ps-ab-stack">${coreAbHtml}</div>
      </div>
    `;

    /* ---------------- PAGE 4 (OPTIONAL): UNLOCKED ABILITIES ---------------- */
    const { orderedCodes: pwPrintCodes } = computeUnlockedPlaywall();
    const pwPrintAbilities = pwPrintCodes
      .filter((c) => PLAYWALL[c] && PLAYWALL[c].kind === "ability")
      .map((c) => {
        const e = PLAYWALL[c];
        return {
          name: `${e.title} (${c})`,
          trigger: e.trigger || "Special / Passive",
          quality: e.quality || "Passive",
          passive: e.passive || "",
          successPrefix: e.successPrefix || "On a success,",
          success: e.success || "",
          failure: e.failure || "",
          bonusCondition: e.bonusCondition || "Additional Benefit",
          bonus: e.bonus || "",
          extraBonusCondition: e.extraBonusCondition || "Extra",
          extraBonus: e.extraBonus || "",
          triscendence: e.triscendence || "",
          note: e.note || ""
        };
      });
    const combinedPage4Abilities = [...pwPrintAbilities, ...state.extraAbilities];

    const page4Html = combinedPage4Abilities.length
      ? `<div class="psheet psheet--p4">
          <div class="ps-sub-top"><div class="ps-big-title">Unlocked Anomaly Abilities</div><div class="ps-char-line"><span>Character Name</span><strong>${escapeHtml(agentName)}</strong></div></div>
          <div class="ps-ab-stack">
            ${combinedPage4Abilities
              .map(
                (ab) => `
              <div class="ps-ab-card">
                <div class="ps-ab-head">
                  <div><span>ABILITY</span><strong>${escapeHtml(ab.name)}</strong></div>
                  <div><span>TRIGGER</span><div>${escapeHtml(ab.trigger)}</div></div>
                  <div><span>QUALITY</span><strong>${escapeHtml(ab.quality)}</strong></div>
                </div>
                <div class="ps-ab-body">
                  <div class="ps-ab-col">
                    ${ab.passive ? `<div class="ps-ab-out"><span class="ps-ab-ico ps-ab-ico--star">★</span><div><strong>Passive:</strong> ${escapeHtml(ab.passive)}</div></div>` : ""}
                    ${ab.success ? `<div class="ps-ab-out"><span class="ps-ab-ico ps-ab-ico--ok">✓</span><div><strong>${escapeHtml(ab.successPrefix || "On a success,")}</strong> ${escapeHtml(ab.success)}</div></div>` : ""}
                    ${ab.failure ? `<div class="ps-ab-out"><span class="ps-ab-ico ps-ab-ico--fail">✕</span><div><strong style="color:#C81E2B">On a failure,</strong> ${escapeHtml(ab.failure)}</div></div>` : ""}
                  </div>
                  <div class="ps-ab-col">
                    ${ab.bonus ? `<div class="ps-ab-out"><span class="ps-ab-ico ps-ab-ico--star">★</span><div><strong>${escapeHtml(ab.bonusCondition)}:</strong> ${escapeHtml(ab.bonus)}</div></div>` : ""}
                    ${ab.extraBonus ? `<div class="ps-ab-out"><span class="ps-ab-ico ps-ab-ico--star">★</span><div><strong>${escapeHtml(ab.extraBonusCondition || "Extra")}:</strong> ${escapeHtml(ab.extraBonus)}</div></div>` : ""}
                    ${ab.triscendence ? `<div class="ps-ab-out"><span class="ps-ab-ico ps-ab-ico--star">▲</span><div><strong>Triscendence:</strong> ${escapeHtml(ab.triscendence)}</div></div>` : ""}
                    ${ab.note ? `<div class="ps-ab-out"><span class="ps-ab-ico ps-ab-ico--star">!</span><div><em>${escapeHtml(ab.note)}</em></div></div>` : ""}
                  </div>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>`
      : "";

    /* ---------------- PAGES 5 & 6: RELATIONSHIPS & TETHERS ---------------- */
    const networkedCount = state.relationships.filter((rel) => rel.connection >= 9).length;
    const renderPrintRelCard = (rel) => {
      const bDisp = getRelationshipBonusDisplay(rel);
      const isNet = rel.connection >= 9;
      const isAct = rel.active || isNet;
      const nodes = Array.from({ length: 10 }, (_, n) => {
        const filled = n <= rel.connection;
        return `<div class="ps-rel-node ${filled ? "is-filled" : ""}"><span>${n}</span><i class="ps-rel-dot">${n === 0 ? "▶" : n === 9 ? "🌐" : ""}</i></div>`;
      }).join("");
      return `
        <div class="ps-rel-card">
          <div class="ps-rel-head">
            <div><span>Name</span><strong>${escapeHtml(rel.name)}${rel.lost ? " (LOST)" : ""}</strong></div>
            <div><span>Played by</span><strong>${escapeHtml(rel.playedBy)}</strong></div>
          </div>
          <div class="ps-rel-body">
            <div class="ps-rel-desc"><span>Description</span><div class="ps-rel-lines">${escapeHtml(rel.description)}</div></div>
            <div class="ps-rel-track">
              <div class="ps-rel-nodes">${nodes}</div>
              <div class="ps-rel-net-lbl">NETWORKED ▲</div>
            </div>
            <div class="ps-rel-foot">
              <div class="ps-rel-bonus">
                <span>Connection Bonus</span>
                <div class="ps-rel-bonus-txt">
                  ${bDisp.name ? `<strong>${escapeHtml(bDisp.name)}</strong>` : ""}${bDisp.description ? ` — ${escapeHtml(bDisp.description)}` : ""}
                </div>
              </div>
              <div class="ps-rel-act">
                <span class="ps-sq ps-sq--y ${isAct ? "is-checked" : ""}">${isAct ? "✓" : ""}</span>
                <span>Active</span>
              </div>
            </div>
          </div>
        </div>
      `;
    };

    const relCardsPadded = [...state.relationships];
    while (relCardsPadded.length < 6) {
      relCardsPadded.push({ name: "", playedBy: "", description: "", connection: 0, bonusId: "", bonus: "", active: false });
    }
    const relPage5Cards = relCardsPadded.slice(0, 6).map(renderPrintRelCard);

    const buildRelSheetHtml = (cls, cardsHtml, extraFooter = "") => `
      <div class="psheet ${cls}">
        <div class="ps-sub-top">
          <div>
            <div class="ps-big-title">Relationships</div>
            <div class="ps-net-box"><span>🌐 Networked Relationships</span><strong>${networkedCount}</strong></div>
          </div>
          <div class="ps-sub-arc-right">
            <div class="ps-char-line"><span>Character Name</span><strong>${escapeHtml(agentName)}</strong></div>
            <div class="ps-arc-row">${renderPrintArcSvg("R", "#E6A817", 34)}<div class="ps-arc-line ps-arc-line--r"><span class="ps-arc-lbl">Reality</span><span class="ps-arc-val" style="color:#B97D06">${escapeHtml(r ? r.name : "")}</span></div></div>
          </div>
        </div>
        <div class="ps-grid-2x3">${cardsHtml.join("")}</div>
        ${extraFooter}
      </div>
    `;

    const hasTethers = Array.isArray(state.tethers) && state.tethers.length > 0;
    const tethersSummaryHtml = hasTethers
      ? `<div class="ps-detail-strip" style="margin-top:8px"><strong>Forged Tethers (V2):</strong> ${state.tethers
          .map((t) => `${t.category}: ${t.name || "(Unnamed)"} (${t.connection || 0}/30)`)
          .map(escapeHtml)
          .join(" · ")}</div>`
      : "";

    const page5Html = buildRelSheetHtml("psheet--p5", relPage5Cards, state.relationships.length <= 6 ? tethersSummaryHtml : "");

    let page6Html = "";
    if (state.relationships.length > 6) {
      const p6List = state.relationships.slice(6, 12);
      while (p6List.length < 6) {
        p6List.push({ name: "", playedBy: "", description: "", connection: 0, bonusId: "", bonus: "", active: false });
      }
      page6Html = buildRelSheetHtml("psheet--p6", p6List.map(renderPrintRelCard), tethersSummaryHtml);
    }

    /* ---------------- PAGES 7 & 8: REQUISITIONS & WORK/LIFE BENEFITS ---------------- */
    const reqList = [];
    if (c) {
      reqList.push({
        name: c.initialRequisition.name,
        code: c.initialRequisition.code,
        effect: c.initialRequisition.effect
      });
    }
    state.requisitions.forEach((rq) => reqList.push(rq));
    while (reqList.length < 6) reqList.push({ name: "", code: "", effect: "" });

    const renderPrintReqCard = (rq) => `
      <div class="ps-req-card">
        <div class="ps-req-head">
          <div><span>Name</span><strong>${escapeHtml(rq.name)}</strong></div>
          <div><span>Page/PD Code</span><strong>${escapeHtml(rq.code)}</strong></div>
        </div>
        <div class="ps-req-body">
          <span>Effect</span>
          <div class="ps-req-effect">${escapeHtml(rq.effect)}</div>
        </div>
      </div>
    `;

    const buildReqSheetHtml = (cls, cardsHtml) => `
      <div class="psheet ${cls}">
        <div class="ps-sub-top">
          <div class="ps-big-title">Requisitions<br/>&amp; Work/Life Benefits</div>
          <div class="ps-sub-arc-right">
            <div class="ps-char-line"><span>Character Name</span><strong>${escapeHtml(agentName)}</strong></div>
            <div class="ps-arc-row">${renderPrintArcSvg("C", "#C81E2B", 34)}<div class="ps-arc-line ps-arc-line--c"><span class="ps-arc-lbl">Competency</span><span class="ps-arc-val" style="color:#C81E2B">${escapeHtml(c ? c.name : "")}</span></div></div>
          </div>
        </div>
        <div class="ps-grid-2x3">${cardsHtml.join("")}</div>
      </div>
    `;

    const page7Html = buildReqSheetHtml("psheet--p7", reqList.slice(0, 6).map(renderPrintReqCard));

    let page8Html = "";
    if (reqList.length > 6) {
      const p8List = reqList.slice(6, 12);
      while (p8List.length < 6) p8List.push({ name: "", code: "", effect: "" });
      page8Html = buildReqSheetHtml("psheet--p8", p8List.map(renderPrintReqCard));
    }

    /* ---------------- PAGE 9: CUSTOM TRACKS ---------------- */
    const ctHtml = state.customTracks
      .map(
        (tr) => `
      <div class="ps-ct-card">
        <div class="ps-ct-head"><span>NAME: <strong>${escapeHtml(tr.name)}</strong></span><span>MAX: <strong>${escapeHtml(tr.max)}</strong></span></div>
        <div class="ps-ct-boxes">${tr.boxes
          .map((m, i) => `<span class="ps-ct-box ${m ? "is-marked" : ""}">${i + 1}</span>`)
          .join("")}</div>
      </div>`
      )
      .join("");
    const tlHtml = state.customTallies
      .map(
        (tl) => `
      <div class="ps-ct-card">
        <div class="ps-ct-head"><span>NAME: <strong>${escapeHtml(tl.name)}</strong></span><span>MAX: <strong>${escapeHtml(tl.max)}</strong></span></div>
        <div class="ps-ct-tally">#: <strong>${tl.count}</strong></div>
      </div>`
      )
      .join("");

    const page9Html = `
      <div class="psheet psheet--p9">
        <div class="ps-sub-top">
          <div>
            <div class="ps-big-title">Custom Tracks</div>
            <div style="font-size:9pt;color:#534869">Use this sheet to create any additional tracks you need for your Agent or Branch.</div>
          </div>
          <div class="ps-char-line"><span>Character Name</span><strong>${escapeHtml(agentName)}</strong></div>
        </div>
        <div class="ps-ct-list">${ctHtml}</div>
        <div class="ps-tl-grid">${tlHtml}</div>
      </div>
    `;

    /* ---------------- PAGE 10: NOTES & ONBOARDING ---------------- */
    const notesLines = [];
    if (r) {
      r.onboardingQuestions.forEach((q, i) => {
        if (state.realityOnboardingAnswers[i]) {
          notesLines.push(`${q}\n  ${state.realityOnboardingAnswers[i]}`);
        }
      });
    }
    if (state.deptWork) notesLines.push(`Department Work Request: ${state.deptWork}`);
    if (state.emergencyContact) notesLines.push(`Emergency Contact: ${state.emergencyContact} (${state.emergencyRel}) · Salary: ${state.salary}`);
    DATA.GENERAL_ONBOARDING.forEach((q, i) => {
      if (state.generalOnboardingAnswers[i]) {
        notesLines.push(`${q}\n  ${state.generalOnboardingAnswers[i]}`);
      }
    });
    if (state.notes) notesLines.push(state.notes);

    const page10Html = `
      <div class="psheet psheet--p10">
        <div class="ps-big-title" style="margin-bottom:10px">Notes</div>
        <div class="ps-notes-ruled">${escapeHtml(notesLines.join("\n\n"))}</div>
      </div>
    `;

    container.innerHTML = page1Html + page2Html + page3Html + page4Html + page5Html + page6Html + page7Html + page8Html + page9Html + page10Html;
  }

  /* --------------------------------------------------------------------------
     PWA, AUTHENTICATION, MULTI-CHARACTER & GM CONSOLE
     -------------------------------------------------------------------------- */
  function registerPwaSupport() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      const btn = document.getElementById("btnInstallPwa");
      if (btn) btn.hidden = false;
    });
    const installBtn = document.getElementById("btnInstallPwa");
    if (installBtn) {
      installBtn.addEventListener("click", async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice.catch(() => {});
        deferredInstallPrompt = null;
        installBtn.hidden = true;
        closeNavDrawer();
      });
    }
  }

  function showAuthScreen(errorMsg = "") {
    stopPollingLoop();
    if (gmDashboardSaveTimer) {
      clearTimeout(gmDashboardSaveTimer);
      gmDashboardSaveTimer = null;
    }
    currentUser = null;
    myCharacters = [];
    myGames = [];
    activeCharacterId = null;
    activeCharacterMeta = null;
    inspectedCharacterId = null;
    inspectedMeta = null;
    gmEditEnabled = false;
    activeGameId = null;
    activeGamePayload = null;
    renderedDashboardGameId = null;
    gmDashboardState = null;
    gmLobbyOpen = true;
    gmCreateFormOpen = false;
    gmWorkspaceMode = "missions";
    closeNavDrawer();
    const authEl = document.getElementById("authScreen");
    const wsEl = document.getElementById("mainWorkspace");
    const fabEl = document.getElementById("btnHamburger");
    const gmBar = document.getElementById("gmInspectBar");
    const gameWs = document.getElementById("activeGameWorkspace");
    const dashSec = document.getElementById("gmDashboardSection");
    const gmLobby = document.getElementById("gmGamesLobbyView");
    if (authEl) authEl.hidden = false;
    if (wsEl) wsEl.hidden = true;
    if (fabEl) fabEl.hidden = true;
    if (gmBar) gmBar.hidden = true;
    if (gameWs) gameWs.hidden = true;
    if (dashSec) dashSec.hidden = true;
    if (gmLobby) gmLobby.hidden = true;
    syncFloatingBackButtonUi();
    document.body.classList.remove("is-readonly-inspect");
    const errEl = document.getElementById("authError");
    if (errEl) {
      errEl.textContent = errorMsg;
      errEl.hidden = !errorMsg;
    }
    const passEl = document.getElementById("authPassword");
    if (passEl) passEl.value = "";
    const loginTabEl = document.getElementById("authTabLogin");
    if (loginTabEl && authMode !== "login") loginTabEl.click();
  }

  function enterAuthenticatedWorkspace() {
    const authEl = document.getElementById("authScreen");
    const wsEl = document.getElementById("mainWorkspace");
    const fabEl = document.getElementById("btnHamburger");
    if (authEl) authEl.hidden = true;
    if (wsEl) wsEl.hidden = false;
    if (fabEl) fabEl.hidden = false;
    updateDrawerAccountUi();
    startPollingLoop();
  }

  function updateDrawerAccountUi() {
    const isGm = Boolean(currentUser && currentUser.role === "gm");
    const uName = document.getElementById("drawerUserName");
    const uRole = document.getElementById("drawerUserRoleBadge");
    if (uName && currentUser) uName.textContent = currentUser.displayName || currentUser.username;
    if (uRole && currentUser) {
      uRole.textContent = isGm ? "GM" : "PLAYER";
      uRole.classList.toggle("is-gm", isGm);
    }

    const navCharsBtn = document.getElementById("navBtnCharacters");
    const navGmPwBtn = document.getElementById("navBtnGmPlaywall");
    const navGmPwCount = document.getElementById("tabGmPlaywallCount");
    const navGamesTitle = document.getElementById("navGamesTitle");
    const navGamesSub = document.getElementById("navGamesSub");
    const navGroupLbl = document.getElementById("navAccountGroupLabel");
    if (navCharsBtn) navCharsBtn.hidden = isGm;
    if (navGmPwBtn) navGmPwBtn.hidden = !isGm;
    if (navGmPwCount) navGmPwCount.textContent = String(Object.keys(PLAYWALL).length);
    if (navGroupLbl) navGroupLbl.textContent = isGm ? "GM CONSOLE" : "GAMES & AGENTS";
    if (navGamesTitle) navGamesTitle.textContent = isGm ? "GM Campaign Hub" : "Join & My Games";
    if (navGamesSub) navGamesSub.textContent = isGm ? "Games, Missions & Loose Ends" : "Join Game by Code";

    const cBadge = document.getElementById("tabCharCount");
    const gBadge = document.getElementById("tabGameCount");
    if (cBadge) cBadge.textContent = String(myCharacters.length);
    if (gBadge) gBadge.textContent = String(myGames.length);

    const activeBox = document.getElementById("drawerActiveAgentBox");
    const charNav = document.getElementById("drawerCharacterNav");
    const hasChar = Boolean(inspectedCharacterId || (!isGm && activeCharacterId));
    if (activeBox) activeBox.hidden = !hasChar;
    // Only expose sheet sub-navigation once A.R.C. Creation is locked in (or when GM is inspecting a player's sheet)
    if (charNav) charNav.hidden = !hasChar || (!inspectedCharacterId && !state.arcLocked);

    const gTag = document.getElementById("drawerActiveGameBadge");
    const meta = inspectedMeta || activeCharacterMeta;
    if (gTag) {
      if (meta && meta.gameName) {
        gTag.textContent = meta.gameName;
        gTag.hidden = false;
      } else {
        gTag.hidden = true;
      }
    }

    const gmBar = document.getElementById("gmInspectBar");
    const gmLabel = document.getElementById("gmInspectAgentLabel");
    if (gmBar) gmBar.hidden = !inspectedCharacterId;
    if (gmLabel && inspectedMeta) {
      gmLabel.textContent = `${inspectedMeta.name || "Unnamed Agent"} (${inspectedMeta.ownerName || "Player"})`;
    }
    document.body.classList.remove("is-readonly-inspect");
  }

  async function loadCharacterIntoEditor(charId, { isGmInspect = false, gameRoster = null } = {}) {
    await flushServerSave();
    const res = await apiFetch(`/api/characters/${encodeURIComponent(charId)}`);
    const ch = res.character;
    const loaded = deepMerge(createDefaultState(), ch.state || {});
    if (ch.state && ch.state.arcLocked === undefined) {
      const qaLegacyDone =
        Array.isArray(loaded.assessmentChoices) &&
        loaded.assessmentChoices.every((x) => x === 0 || x === 1 || x === 2);
      const relLegacyDone =
        loaded.closestRelIndex === 0 || loaded.closestRelIndex === 1 || loaded.closestRelIndex === 2;
      if (loaded.anomalyId && loaded.realityId && loaded.competencyId && qaLegacyDone && relLegacyDone) {
        loaded.arcLocked = true;
      }
    }
    state = loaded;
    lastSyncedSnapshot = JSON.parse(JSON.stringify(loaded));
    dirtyPendingSync = false;

    if (isGmInspect) {
      inspectedCharacterId = ch.id;
      inspectedMeta = ch;
      gmEditEnabled = true;
      populateGmInspectSwitcher(gameRoster || (activeGamePayload && activeGamePayload.roster) || [ch], ch.id);
    } else {
      inspectedCharacterId = null;
      inspectedMeta = null;
      gmEditEnabled = false;
      activeCharacterId = ch.id;
      activeCharacterMeta = ch;
      if (currentUser) {
        try {
          localStorage.setItem(`ta_active_char_${currentUser.id}`, ch.id);
        } catch (e) {}
      }
    }

    setSyncBadge("Synced");
    updateDrawerAccountUi();
    renderAll();
  }

  function populateGmInspectSwitcher(roster, currentId) {
    const sel = document.getElementById("gmInspectSwitcher");
    if (!sel) return;
    sel.innerHTML = (roster || [])
      .map(
        (c) =>
          `<option value="${escapeHtml(c.id)}" ${c.id === currentId ? "selected" : ""}>${escapeHtml(
            c.name || "Unnamed Agent"
          )} (${escapeHtml(c.ownerName || "")})</option>`
      )
      .join("");
  }

  async function createCharacterOnServer(initialState = null, targetTab = "builder") {
    await flushServerSave();
    const payloadState = initialState ? deepMerge(createDefaultState(), initialState) : createDefaultState();
    const res = await apiFetch("/api/characters", {
      method: "POST",
      body: JSON.stringify({ state: payloadState, name: payloadState.name || "New Agent" })
    });
    await refreshCharactersList();
    await loadCharacterIntoEditor(res.character.id);
    const resolvedTab = targetTab === "sheet" && !state.arcLocked ? "builder" : targetTab;
    switchTab(resolvedTab);
    showToast("Created new character sheet.");
    return res.character;
  }

  async function refreshCharactersList() {
    if (!currentUser) return;
    if (currentUser.role === "gm") {
      myCharacters = [];
      updateDrawerAccountUi();
      return;
    }
    try {
      const res = await apiFetch("/api/characters");
      myCharacters = res.characters || [];
      updateDrawerAccountUi();
      renderCharactersTab();
      populateJoinCharSelect();
    } catch (e) {
      if (e.status === 401) showAuthScreen("Session expired.");
    }
  }

  function renderCharactersTab() {
    const grid = document.getElementById("charactersRosterGrid");
    if (!grid) return;
    if (!myCharacters.length) {
      grid.innerHTML = `
        <div class="pw-empty-state" style="grid-column:1 / -1">
          <h3>No Characters Yet</h3>
          <p>Create your first Field Agent to start building their A.R.C. dossier.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = myCharacters
      .map((c) => {
        const isCurrent = !inspectedCharacterId && activeCharacterId === c.id;
        const aName = (DATA.ANOMALIES[c.anomalyId] && DATA.ANOMALIES[c.anomalyId].name) || (c.anomalyId ? c.anomalyId : "Unselected");
        const rName = (DATA.REALITIES[c.realityId] && DATA.REALITIES[c.realityId].name) || (c.realityId ? c.realityId : "Unselected");
        const compObj = DATA.COMPETENCIES[c.competencyId];
        const cName = compObj ? compObj.name : (c.competencyId ? c.competencyId : "Unselected");
        const isReady = Boolean(c.anomalyId && c.realityId && c.competencyId && c.qaMaxTotal >= 9);
        return `
          <article class="char-card ${isCurrent ? "is-current" : ""}">
            <div class="char-card-top">
              <div>
                <div class="char-card-name">${escapeHtml(c.name || "Unnamed Agent")}</div>
                <div class="char-card-meta">${escapeHtml(c.standing || "Trainee")}${
          c.gameName ? ` · Game: <strong>${escapeHtml(c.gameName)}</strong>` : " · Not in a Game"
        }</div>
              </div>
              ${isCurrent ? `<span class="bonus-pill" style="background:var(--ink)">ACTIVE</span>` : ""}
            </div>
            <div class="arc-pill-bar">
              <span class="arc-chip arc-chip--a"><span class="chip-tri">A</span>${escapeHtml(aName)}</span>
              <span class="arc-chip arc-chip--r"><span class="chip-tri">R</span>${escapeHtml(rName)}</span>
              <span class="arc-chip arc-chip--c"><span class="chip-tri">C</span>${escapeHtml(cName)}</span>
            </div>
            <div class="char-card-stats">
              <span>QA Max: ${c.qaMaxTotal || 0}/9+</span>
              <span>· Comm: ${c.commendations || 0}</span>
              <span>· Dem: ${c.demerits || 0}</span>
              <span>· WLB: ${c.wlbMarkedTotal || 0}</span>
            </div>
            <div class="char-card-actions">
              <button type="button" class="btn btn--primary btn--sm" data-open-char="${escapeHtml(c.id)}">${
          isReady ? "Open Sheet" : "Finish A.R.C. Setup"
        }</button>
              <button type="button" class="btn btn--ghost btn--sm" data-dup-char="${escapeHtml(c.id)}">Duplicate</button>
              <button type="button" class="btn btn--danger-ghost btn--sm" data-del-char="${escapeHtml(c.id)}">Delete</button>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-open-char]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        await loadCharacterIntoEditor(btn.dataset.openChar);
        switchTab(state.arcLocked ? "sheet" : "builder");
      });
    });

    grid.querySelectorAll("[data-dup-char]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const res = await apiFetch(`/api/characters/${encodeURIComponent(btn.dataset.dupChar)}`);
        const cloned = JSON.parse(JSON.stringify(res.character.state || createDefaultState()));
        cloned.name = (cloned.name || "Agent") + " (Copy)";
        await createCharacterOnServer(cloned, "characters");
      });
    });

    grid.querySelectorAll("[data-del-char]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm("Delete this character permanently? This cannot be undone.")) return;
        const cid = btn.dataset.delChar;
        await apiFetch(`/api/characters/${encodeURIComponent(cid)}`, { method: "DELETE" });
        if (activeCharacterId === cid) {
          activeCharacterId = null;
          activeCharacterMeta = null;
          state = createDefaultState();
        }
        await refreshCharactersList();
        if (!activeCharacterId && myCharacters.length > 0) {
          await loadCharacterIntoEditor(myCharacters[0].id);
        }
        updateDrawerAccountUi();
        showToast("Character deleted.");
      });
    });
  }

  function populateJoinCharSelect() {
    const sel = document.getElementById("joinGameCharSelect");
    if (!sel) return;
    if (!myCharacters.length) {
      sel.innerHTML = `<option value="">Create a character first</option>`;
      return;
    }
    sel.innerHTML = myCharacters
      .map(
        (c) =>
          `<option value="${escapeHtml(c.id)}" ${c.id === activeCharacterId ? "selected" : ""}>${escapeHtml(
            c.name || "Unnamed Agent"
          )}</option>`
      )
      .join("");
  }

  async function refreshGamesList() {
    if (!currentUser) return;
    const isGmUser = currentUser.role === "gm";
    try {
      const res = await apiFetch("/api/games");
      myGames = res.games || [];
      if (isGmUser) {
        if (activeGameId && !myGames.some((g) => g.id === activeGameId)) {
          activeGameId = null;
          gmLobbyOpen = true;
        }
        if (!myGames.length) {
          activeGameId = null;
          gmLobbyOpen = true;
        }
      } else if (!activeGameId || !myGames.some((g) => g.id === activeGameId)) {
        activeGameId = myGames.length ? myGames[0].id : null;
      }
      updateDrawerAccountUi();
      renderGamesControls();
      if (activeGameId && (!isGmUser || !gmLobbyOpen)) {
        await loadGameDetail(activeGameId);
      } else {
        activeGamePayload = null;
        const ws = document.getElementById("activeGameWorkspace");
        if (ws) ws.hidden = true;
      }
    } catch (e) {
      if (e.status === 401) showAuthScreen("Session expired.");
    }
  }

  function renderGamesControls() {
    const isGmUser = Boolean(currentUser && currentUser.role === "gm");
    const playerWrap = document.getElementById("playerGamesLobbyWrap");
    const joinCard = document.getElementById("playerJoinGameCard");
    const gmLobby = document.getElementById("gmGamesLobbyView");
    const createCard = document.getElementById("gmCreateGameCard");
    const activeWs = document.getElementById("activeGameWorkspace");

    if (isGmUser) {
      if (playerWrap) playerWrap.hidden = true;
      if (joinCard) joinCard.hidden = true;
      const showLobby = gmLobbyOpen || !activeGameId;
      if (gmLobby) gmLobby.hidden = !showLobby;
      if (activeWs) activeWs.hidden = showLobby;

      if (showLobby) {
        const shouldShowCreate = gmCreateFormOpen || !myGames.length;
        if (createCard) createCard.hidden = !shouldShowCreate;
        const toggleBtn = document.getElementById("btnToggleCreateGameForm");
        if (toggleBtn) toggleBtn.hidden = shouldShowCreate;
        renderGmGamesCards();
      }
      syncFloatingBackButtonUi();
      return;
    }

    // Player view
    if (gmLobby) gmLobby.hidden = true;
    if (createCard) createCard.hidden = true;
    if (playerWrap) playerWrap.hidden = false;
    if (joinCard) joinCard.hidden = false;
    syncFloatingBackButtonUi();
    populateJoinCharSelect();

    const bar = document.getElementById("gamesListPills");
    if (!bar) return;
    if (!myGames.length) {
      bar.innerHTML = `<div class="muted" style="font-size:13px">None of your characters are in a Game yet. Select a character and enter a GM's Game Code above to join.</div>`;
      return;
    }

    bar.innerHTML = myGames
      .map(
        (g) => `
          <button type="button" class="game-tab-pill ${g.id === activeGameId ? "is-active" : ""}" data-select-game="${escapeHtml(
          g.id
        )}">
            <span>${escapeHtml(g.name)}</span>
            <span class="mini-tag">${g.isGm ? "GM" : "Player"} · ${g.characterCount}</span>
          </button>
        `
      )
      .join("");

    bar.querySelectorAll("[data-select-game]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        await flushGmDashboardSave();
        activeGameId = btn.dataset.selectGame;
        renderedDashboardGameId = null;
        renderGamesControls();
        loadGameDetail(activeGameId);
      });
    });
  }

  function renderGmGamesCards() {
    const grid = document.getElementById("gmGamesCardsGrid");
    if (!grid) return;
    if (!myGames.length) {
      grid.innerHTML = `
        <div class="gm-lobby-empty">
          <h3>No Campaigns Hosted Yet</h3>
          <p>Use the <strong>Host a New Game</strong> panel above to create your first Triangle Agency campaign and generate a Game Code for your Agents.</p>
        </div>
      `;
      return;
    }
    grid.innerHTML = myGames
      .map(
        (g) => `
          <article class="gm-lobby-card" data-gm-game-card="${escapeHtml(g.id)}">
            <div class="gm-lobby-card-top">
              <div style="min-width:0;flex:1">
                <h3>${escapeHtml(g.name)}</h3>
                <p>${escapeHtml(g.description || "Active Triangle Agency branch operations")}</p>
              </div>
              <div class="gm-card-menu-wrap">
                <button type="button" class="gm-card-dots-btn" data-gm-card-dots="${escapeHtml(g.id)}" aria-label="Game options for ${escapeHtml(g.name)}" aria-expanded="false" title="Game code &amp; options">⋮</button>
                <div class="gm-card-menu-pop" data-gm-card-pop="${escapeHtml(g.id)}" hidden>
                  <div class="gm-card-menu-code">
                    <span>Invite Code</span>
                    <strong data-gm-card-code-lbl="${escapeHtml(g.id)}">${escapeHtml(g.inviteCode || "—")}</strong>
                  </div>
                  <button type="button" class="gm-card-menu-item" data-gm-copy-code="${escapeHtml(g.inviteCode || "")}">Copy Game Code</button>
                  <button type="button" class="gm-card-menu-item" data-gm-regen-code="${escapeHtml(g.id)}">↻ Generate New Code</button>
                  <div class="gm-card-menu-sep"></div>
                  <button type="button" class="gm-card-menu-item gm-card-menu-item--danger" data-gm-del-game="${escapeHtml(g.id)}" data-gm-del-name="${escapeHtml(g.name)}">Delete Game</button>
                </div>
              </div>
            </div>
            <div class="gm-lobby-stats">
              <span class="ref-pill ref-pill--gold">${g.characterCount || 0} Agent${g.characterCount === 1 ? "" : "s"}</span>
              <span class="ref-pill ref-pill--blue">${g.missionCount || 1} Mission${g.missionCount === 1 ? "" : "s"}</span>
              <span class="ref-pill ref-pill--red">${g.branchLooseEnds || 0} Branch LE</span>
            </div>
            <div class="gm-lobby-card-foot">
              <span class="muted" style="font-size:11.5px">Code: <strong data-gm-card-inline-code="${escapeHtml(g.id)}">${escapeHtml(g.inviteCode || "—")}</strong></span>
              <button type="button" class="btn btn--primary btn--sm" data-open-gm-game="${escapeHtml(g.id)}">Open Game Console →</button>
            </div>
          </article>
        `
      )
      .join("");

    const closeAllMenus = (exceptId = null) => {
      grid.querySelectorAll(".gm-card-menu-pop").forEach((pop) => {
        if (pop.dataset.gmCardPop !== exceptId) pop.hidden = true;
      });
      grid.querySelectorAll("[data-gm-card-dots]").forEach((btn) => {
        btn.setAttribute("aria-expanded", String(btn.dataset.gmCardDots === exceptId));
      });
    };

    grid.querySelectorAll("[data-gm-card-dots]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const gid = btn.dataset.gmCardDots;
        const pop = grid.querySelector(`[data-gm-card-pop="${gid}"]`);
        const willOpen = pop ? pop.hidden : false;
        closeAllMenus(willOpen ? gid : null);
        if (pop) pop.hidden = !willOpen;
      });
    });

    grid.querySelectorAll("[data-gm-copy-code]").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        e.stopPropagation();
        const code = btn.dataset.gmCopyCode;
        closeAllMenus();
        try {
          await navigator.clipboard.writeText(code);
          showToast(`Copied invite code: ${code}`);
        } catch (err) {
          showToast(`Invite code: ${code}`);
        }
      });
    });

    grid.querySelectorAll("[data-gm-regen-code]").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        e.stopPropagation();
        const gid = btn.dataset.gmRegenCode;
        closeAllMenus();
        try {
          const res = await apiFetch(`/api/games/${encodeURIComponent(gid)}/invite-code`, {
            method: "POST",
            body: "{}"
          });
          const nextCode = res.inviteCode || (res.game && res.game.inviteCode);
          if (nextCode) {
            const gameObj = myGames.find((x) => x.id === gid);
            if (gameObj) gameObj.inviteCode = nextCode;
            const lbl = grid.querySelector(`[data-gm-card-code-lbl="${gid}"]`);
            const inlineLbl = grid.querySelector(`[data-gm-card-inline-code="${gid}"]`);
            const cardEl = grid.querySelector(`[data-gm-game-card="${gid}"]`);
            const copyBtn = cardEl ? cardEl.querySelector("[data-gm-copy-code]") : null;
            if (lbl) lbl.textContent = nextCode;
            if (inlineLbl) inlineLbl.textContent = nextCode;
            if (copyBtn) copyBtn.dataset.gmCopyCode = nextCode;
            showToast(`Generated new game code: ${nextCode}`);
          }
        } catch (err) {
          showToast(err.message || "Could not regenerate game code.");
        }
      });
    });

    grid.querySelectorAll("[data-gm-del-game]").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        e.stopPropagation();
        const gid = btn.dataset.gmDelGame;
        const gname = btn.dataset.gmDelName || "this game";
        closeAllMenus();
        if (!confirm(`Delete game "${gname}"? Characters will remain intact.`)) return;
        await apiFetch(`/api/games/${encodeURIComponent(gid)}`, { method: "DELETE" });
        if (activeGameId === gid) {
          activeGameId = null;
          activeGamePayload = null;
          renderedDashboardGameId = null;
          gmDashboardState = null;
        }
        await refreshGamesList();
        showToast("Game deleted.");
      });
    });

    grid.querySelectorAll("[data-open-gm-game]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        await flushGmDashboardSave();
        activeGameId = btn.dataset.openGmGame;
        gmLobbyOpen = false;
        gmCreateFormOpen = false;
        gmWorkspaceMode = "missions";
        renderedDashboardGameId = null;
        renderGamesControls();
        await loadGameDetail(activeGameId);
      });
    });
  }

  async function loadGameDetail(gameId, { silent = false } = {}) {
    if (!gameId) return;
    try {
      const payload = await apiFetch(`/api/games/${encodeURIComponent(gameId)}`);
      activeGamePayload = payload;
      const preserveDashboard = silent && renderedDashboardGameId === gameId;
      renderActiveGameWorkspace({ preserveDashboard });
    } catch (e) {
      if (!silent) showToast(e.message || "Could not load game.");
    }
  }

  function formatRelativeTime(iso) {
    if (!iso) return "";
    try {
      const d = new Date(iso);
      return d.toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      return iso;
    }
  }

  function createDefaultMission(index = 1, src = null) {
    const s = src && typeof src === "object" ? src : {};
    const num = (v, fallback = 0) => {
      const n = parseInt(v, 10);
      return Number.isFinite(n) && n >= 0 ? n : fallback;
    };
    const arr = (v) => (Array.isArray(v) ? v : []);
    return {
      id: typeof s.id === "string" && s.id ? s.id : `mis_${Date.now().toString(36)}_${index}`,
      name: typeof s.name === "string" && s.name.trim() ? s.name : `Mission ${index}`,
      chaosPool: num(s.chaosPool, 0),
      caseTitle: typeof s.caseTitle === "string" ? s.caseTitle : "",
      missionPhase: typeof s.missionPhase === "string" ? s.missionPhase : "Morning Briefing",
      anomalyAlias: typeof s.anomalyAlias === "string" ? s.anomalyAlias : "",
      anomalyFocus: typeof s.anomalyFocus === "string" ? s.anomalyFocus : "",
      anomalyDomain: typeof s.anomalyDomain === "string" ? s.anomalyDomain : "",
      anomalyTell: typeof s.anomalyTell === "string" ? s.anomalyTell : "",
      anomalyImpulse: typeof s.anomalyImpulse === "string" ? s.anomalyImpulse : "",
      anomalyHistory: typeof s.anomalyHistory === "string" ? s.anomalyHistory : "",
      anomalyAppearance: typeof s.anomalyAppearance === "string" ? s.anomalyAppearance : "",
      anomalySituation: typeof s.anomalySituation === "string" ? s.anomalySituation : "",
      anomalyBehavior: typeof s.anomalyBehavior === "string" ? s.anomalyBehavior : "",
      morningMeetings: typeof s.morningMeetings === "string" ? s.morningMeetings : "",
      missionBriefing: typeof s.missionBriefing === "string" ? s.missionBriefing : "",
      chaosEffects: arr(s.chaosEffects).map((ce) => ({
        cost: (ce && ce.cost) || "",
        name: (ce && ce.name) || "",
        effect: (ce && ce.effect) || "",
        introduced: Boolean(ce && ce.introduced)
      })),
      specialRuleCost: typeof s.specialRuleCost === "string" ? s.specialRuleCost : "",
      specialRuleText: typeof s.specialRuleText === "string" ? s.specialRuleText : "",
      vaultRequisitions: arr(s.vaultRequisitions).map((vr) => ({
        name: (vr && vr.name) || "",
        cost: (vr && vr.cost) || "",
        effect: (vr && vr.effect) || ""
      })),
      missionAbilities: arr(s.missionAbilities).map((ma) => ({
        name: (ma && ma.name) || "",
        triggerQuality: (ma && ma.triggerQuality) || "",
        success: (ma && ma.success) || "",
        bonusCondition: ma && typeof ma.bonusCondition === "string" ? ma.bonusCondition : "On every third 3",
        bonus: (ma && ma.bonus) || "",
        failure: (ma && ma.failure) || ""
      })),
      primaryObjective: typeof s.primaryObjective === "string" ? s.primaryObjective : "",
      optionalObjectives: arr(s.optionalObjectives).map((o) => ({
        text: (o && o.text) || "",
        reward: (o && o.reward) || "",
        done: Boolean(o && o.done)
      })),
      locationsNpcs: arr(s.locationsNpcs).map((x) => ({
        name: (x && x.name) || "",
        role: (x && x.role) || "",
        notes: (x && x.notes) || ""
      })),
      missionLooseEnds: arr(s.missionLooseEnds).map((le, lIdx) => ({
        id: le && typeof le.id === "string" && le.id ? le.id : `mle_${index}_${lIdx + 1}`,
        title: (le && le.title) || "",
        count: le && le.count !== undefined ? num(le.count, 1) : 1,
        detail: (le && le.detail) || "",
        mitigated: Boolean(le && le.mitigated),
        syncedToBranch: Boolean(le && le.syncedToBranch),
        syncedAmount: le && le.syncedAmount !== undefined ? num(le.syncedAmount, 0) : 0
      })),
      prepNotes: typeof s.prepNotes === "string" ? s.prepNotes : ""
    };
  }

  function getActiveGmMission(dash = gmDashboardState) {
    if (!dash || !Array.isArray(dash.missions) || !dash.missions.length) return null;
    return dash.missions.find((m) => m.id === dash.activeMissionId) || dash.missions[0];
  }

  const DEFAULT_GM_MODE_ORDER = ["missions", "unraveling", "agents"];
  const DEFAULT_GM_MISSION_TAB_ORDER = ["chaos", "anomaly", "briefing", "fallout"];
  let gmDragSuppressClickUntil = 0;

  function normalizeTabOrder(rawList, defaults) {
    const out = [];
    if (Array.isArray(rawList)) {
      rawList.forEach((k) => {
        if (typeof k === "string" && defaults.includes(k) && !out.includes(k)) {
          out.push(k);
        }
      });
    }
    defaults.forEach((k) => {
      if (!out.includes(k)) out.push(k);
    });
    return out;
  }

  function getStoredGmTabOrder(kind, defaults) {
    try {
      const uid = currentUser && currentUser.id ? currentUser.id : "default";
      const raw = localStorage.getItem(`ta_gm_${kind}_order_${uid}`);
      if (raw) return normalizeTabOrder(JSON.parse(raw), defaults);
    } catch (e) {}
    return defaults.slice();
  }

  function setStoredGmTabOrder(kind, order) {
    try {
      const uid = currentUser && currentUser.id ? currentUser.id : "default";
      localStorage.setItem(`ta_gm_${kind}_order_${uid}`, JSON.stringify(order));
    } catch (e) {}
  }

  function bindDraggableTabBar(barEl, itemSelector, getKey, defaults, getOrder, onReorder) {
    if (!barEl || barEl.dataset.dragBound === "1") return;
    barEl.dataset.dragBound = "1";
    let draggedKey = null;

    const clearDropIndicators = () => {
      barEl.querySelectorAll(itemSelector).forEach((el) => {
        el.classList.remove("is-drop-before", "is-drop-after", "is-dragging");
      });
    };

    const isInsertBefore = (e, targetEl, fromKey, toKey) => {
      const curFull = normalizeTabOrder(getOrder(), defaults);
      const fromIdx = fromKey ? curFull.indexOf(fromKey) : -1;
      const toIdx = toKey ? curFull.indexOf(toKey) : -1;
      if (fromIdx !== -1 && toIdx !== -1) {
        if (fromIdx === toIdx + 1) return true;
        if (fromIdx === toIdx - 1) return false;
      }
      const rect = targetEl.getBoundingClientRect();
      const stackedVertically = barEl.scrollHeight > rect.height * 1.8 && rect.width > barEl.clientWidth * 0.72;
      return stackedVertically ? e.clientY < rect.top + rect.height / 2 : e.clientX < rect.left + rect.width / 2;
    };

    barEl.addEventListener("dragstart", (e) => {
      const btn = e.target && e.target.closest ? e.target.closest(itemSelector) : null;
      if (!btn || !barEl.contains(btn)) return;
      draggedKey = getKey(btn);
      if (!draggedKey) return;
      btn.classList.add("is-dragging");
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = "move";
        try {
          e.dataTransfer.setData("text/plain", draggedKey);
        } catch (err) {}
      }
    });

    barEl.addEventListener("dragover", (e) => {
      const btn = e.target && e.target.closest ? e.target.closest(itemSelector) : null;
      if (!btn || !barEl.contains(btn)) return;
      const overKey = getKey(btn);
      if (!overKey) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
      barEl.querySelectorAll(itemSelector).forEach((el) => {
        if (el !== btn) el.classList.remove("is-drop-before", "is-drop-after");
      });
      if (overKey === draggedKey) {
        btn.classList.remove("is-drop-before", "is-drop-after");
        return;
      }
      const before = isInsertBefore(e, btn, draggedKey, overKey);
      btn.classList.toggle("is-drop-before", before);
      btn.classList.toggle("is-drop-after", !before);
    });

    barEl.addEventListener("dragleave", (e) => {
      const btn = e.target && e.target.closest ? e.target.closest(itemSelector) : null;
      if (btn && (!e.relatedTarget || !btn.contains(e.relatedTarget))) {
        btn.classList.remove("is-drop-before", "is-drop-after");
      }
    });

    barEl.addEventListener("drop", (e) => {
      const btn = e.target && e.target.closest ? e.target.closest(itemSelector) : null;
      if (!btn || !barEl.contains(btn)) return;
      e.preventDefault();
      let fromKey = draggedKey;
      if (!fromKey && e.dataTransfer) {
        try {
          fromKey = e.dataTransfer.getData("text/plain");
        } catch (err) {}
      }
      const toKey = getKey(btn);
      const before = isInsertBefore(e, btn, fromKey, toKey);
      clearDropIndicators();
      draggedKey = null;
      gmDragSuppressClickUntil = Date.now() + 180;

      if (!fromKey || !toKey || fromKey === toKey || !defaults.includes(fromKey) || !defaults.includes(toKey)) return;
      const cur = normalizeTabOrder(getOrder(), defaults).filter((k) => k !== fromKey);
      const targetIdx = cur.indexOf(toKey);
      if (targetIdx === -1) return;
      cur.splice(before ? targetIdx : targetIdx + 1, 0, fromKey);
      const nextOrder = normalizeTabOrder(cur, defaults);

      // Reorder tab buttons directly in place without DOM flash
      const anchorNode = Array.from(barEl.children).find((ch) => !ch.matches(itemSelector)) || null;
      nextOrder.forEach((k) => {
        const matchBtn = Array.from(barEl.querySelectorAll(itemSelector)).find((el) => getKey(el) === k);
        if (matchBtn) barEl.insertBefore(matchBtn, anchorNode);
      });
      onReorder(nextOrder);
    });

    barEl.addEventListener("dragend", () => {
      draggedKey = null;
      clearDropIndicators();
    });
  }

  function normalizeGmDashboard(raw) {
    const src = raw && typeof raw === "object" ? raw : {};
    const num = (v, fallback = 0) => {
      const n = parseInt(v, 10);
      return Number.isFinite(n) && n >= 0 ? n : fallback;
    };
    const arr = (v) => (Array.isArray(v) ? v : []);
    const rawWeather = src.weatherStages && typeof src.weatherStages === "object" ? src.weatherStages : {};
    const weatherStages = {};
    Object.keys(rawWeather).forEach((k) => {
      const s = parseInt(rawWeather[k], 10);
      if (Number.isFinite(s) && s >= 0 && s <= 3) weatherStages[String(k)] = s;
    });

    let missions = [];
    if (Array.isArray(src.missions) && src.missions.length) {
      missions = src.missions.map((m, idx) => createDefaultMission(idx + 1, m));
    } else {
      // Migrate legacy single-mission dashboard fields into Mission 1
      missions = [createDefaultMission(1, src)];
    }

    const activeMissionId =
      typeof src.activeMissionId === "string" && missions.some((m) => m.id === src.activeMissionId)
        ? src.activeMissionId
        : missions[0].id;

    const modeTabOrder = normalizeTabOrder(
      Array.isArray(src.modeTabOrder) && src.modeTabOrder.length
        ? src.modeTabOrder
        : getStoredGmTabOrder("mode", DEFAULT_GM_MODE_ORDER),
      DEFAULT_GM_MODE_ORDER
    );
    const missionTabOrder = normalizeTabOrder(
      Array.isArray(src.missionTabOrder) && src.missionTabOrder.length
        ? src.missionTabOrder
        : getStoredGmTabOrder("mission", DEFAULT_GM_MISSION_TAB_ORDER),
      DEFAULT_GM_MISSION_TAB_ORDER
    );

    return {
      // Game-level persistent trackers & custom GM tab order
      branchLooseEnds: num(src.branchLooseEnds, 0),
      weatherStages,
      modeTabOrder,
      missionTabOrder,
      looseEnds: arr(src.looseEnds).map((l) => ({
        title: (l && l.title) || "",
        detail: (l && l.detail) || "",
        resolved: Boolean(l && l.resolved)
      })),
      // Per-mission workspaces
      missions,
      activeMissionId
    };
  }

  async function grantMissionRewardToAgent(charId, kind, item) {
    if (!charId) return showToast("Select a player character first.");
    try {
      const res = await apiFetch(`/api/characters/${encodeURIComponent(charId)}`);
      const ch = res.character;
      const nextState = deepMerge(createDefaultState(), ch.state || {});
      if (kind === "requisition") {
        nextState.requisitions = Array.isArray(nextState.requisitions) ? nextState.requisitions : [];
        nextState.requisitions.push({
          name: (item.name || "Mission Requisition").trim(),
          code: item.cost ? `Cost: ${item.cost}` : "Mission",
          effect: (item.effect || "").trim()
        });
      } else if (kind === "ability") {
        nextState.extraAbilities = Array.isArray(nextState.extraAbilities) ? nextState.extraAbilities : [];
        const tq = (item.triggerQuality || "").trim();
        const foundQual = DATA.QUALITIES.find((q) => tq.toLowerCase().includes(q.toLowerCase())) || DATA.QUALITIES[0];
        nextState.extraAbilities.push({
          name: (item.name || "Mission Ability").trim(),
          trigger: tq,
          quality: foundQual,
          success: (item.success || "").trim(),
          bonusCondition: (item.bonusCondition || "On every third 3").trim(),
          bonus: (item.bonus || "").trim(),
          failure: (item.failure || "").trim()
        });
      }
      await apiFetch(`/api/characters/${encodeURIComponent(charId)}`, {
        method: "PUT",
        body: JSON.stringify({ state: nextState })
      });
      if (activeGameId) await loadGameDetail(activeGameId, { silent: true });
      showToast(`Granted "${item.name || kind}" to ${ch.name || "Agent"}!`);
    } catch (e) {
      showToast(e.message || "Could not grant reward to agent.");
    }
  }

  function setDashboardSyncText(text) {
    const el = document.getElementById("gmDashboardSyncBadge");
    if (el) el.textContent = text;
  }

  async function flushGmDashboardSave() {
    if (gmDashboardSaveTimer) {
      clearTimeout(gmDashboardSaveTimer);
      gmDashboardSaveTimer = null;
    }
    if (!gmDashboardState || !renderedDashboardGameId || !activeGamePayload || !activeGamePayload.game.isGm) return;
    const gid = renderedDashboardGameId;
    try {
      setDashboardSyncText("Saving...");
      await apiFetch(`/api/games/${encodeURIComponent(gid)}/dashboard`, {
        method: "PUT",
        body: JSON.stringify({ dashboard: gmDashboardState })
      });
      if (activeGamePayload && activeGamePayload.game && activeGamePayload.game.id === gid) {
        activeGamePayload.dashboard = JSON.parse(JSON.stringify(gmDashboardState));
      }
      setDashboardSyncText("Saved");
    } catch (e) {
      setDashboardSyncText("Save error");
    }
  }

  function scheduleGmDashboardSave(immediate = false) {
    if (gmDashboardSaveTimer) clearTimeout(gmDashboardSaveTimer);
    setDashboardSyncText("Saving...");
    if (immediate) {
      flushGmDashboardSave();
    } else {
      gmDashboardSaveTimer = setTimeout(() => {
        gmDashboardSaveTimer = null;
        flushGmDashboardSave();
      }, 450);
    }
  }

  function syncFloatingBackButtonUi() {
    const backBtn = document.getElementById("btnBackToGamesLobby");
    const isGmConsoleVisible = Boolean(
      currentUser &&
        currentUser.role === "gm" &&
        activeTab === "games" &&
        !gmLobbyOpen &&
        activeGameId &&
        !inspectedCharacterId
    );
    if (backBtn) backBtn.hidden = !isGmConsoleVisible;
    document.body.classList.toggle("is-gm-game-console", isGmConsoleVisible);
  }

  function syncGmWorkspaceModeUi(gameIsGm) {
    const modeBar = document.getElementById("gmWorkspaceModeBar");
    const syncBadge = document.getElementById("gmDashboardSyncBadge");
    const playerBanner = document.getElementById("playerGameBanner");
    const dashSection = document.getElementById("gmDashboardSection");
    const consoleGrid = document.getElementById("gmConsoleGrid");

    syncFloatingBackButtonUi();
    if (playerBanner) playerBanner.hidden = Boolean(gameIsGm);
    if (syncBadge) syncBadge.hidden = !gameIsGm;
    if (modeBar) modeBar.hidden = !gameIsGm;

    if (!gameIsGm) {
      if (dashSection) dashSection.hidden = true;
      if (consoleGrid) consoleGrid.hidden = false;
      return;
    }

    if (modeBar) {
      const desiredOrder = normalizeTabOrder(
        (gmDashboardState && gmDashboardState.modeTabOrder) || getStoredGmTabOrder("mode", DEFAULT_GM_MODE_ORDER),
        DEFAULT_GM_MODE_ORDER
      );
      const currentButtons = Array.from(modeBar.querySelectorAll("[data-gm-mode]"));
      const currentOrder = currentButtons.map((b) => b.dataset.gmMode);
      if (desiredOrder.join(",") !== currentOrder.join(",")) {
        const anchorNode = syncBadge && syncBadge.parentNode === modeBar ? syncBadge : null;
        desiredOrder.forEach((k) => {
          const btn = modeBar.querySelector(`[data-gm-mode="${k}"]`);
          if (btn) modeBar.insertBefore(btn, anchorNode);
        });
      }
    }

    document.querySelectorAll("#gmWorkspaceModeBar [data-gm-mode]").forEach((btn) => {
      const isMatch = btn.dataset.gmMode === gmWorkspaceMode;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    if (dashSection) dashSection.hidden = gmWorkspaceMode === "agents";
    if (consoleGrid) consoleGrid.hidden = gmWorkspaceMode !== "agents";

    const mCountEl = document.getElementById("gmModeMissionCount");
    const leCountEl = document.getElementById("gmModeLooseEndsCount");
    const aCountEl = document.getElementById("gmModeAgentsCount");
    if (mCountEl && gmDashboardState && Array.isArray(gmDashboardState.missions)) {
      mCountEl.textContent = String(gmDashboardState.missions.length);
    }
    if (leCountEl && gmDashboardState) {
      leCountEl.textContent = String(gmDashboardState.branchLooseEnds || 0);
    }
    if (aCountEl && activeGamePayload && Array.isArray(activeGamePayload.roster)) {
      aCountEl.textContent = String(activeGamePayload.roster.length);
    }
  }

  function renderActiveGameWorkspace({ preserveDashboard = false } = {}) {
    const ws = document.getElementById("activeGameWorkspace");
    if (!ws || !activeGamePayload) return;
    const { game, roster, dashboard } = activeGamePayload;
    const isGmActive = Boolean(currentUser && currentUser.role === "gm" && game.isGm);
    ws.hidden = isGmActive && gmLobbyOpen;

    const gTitle = document.getElementById("gmGameTitle");
    const gMeta = document.getElementById("gmGameMeta");
    if (gTitle) gTitle.textContent = game.name;
    if (gMeta) {
      gMeta.textContent = `${game.isGm ? "You are GM" : `GM: ${game.gmName}`}${
        game.description ? ` — ${game.description}` : ""
      }`;
    }

    const logCard = document.getElementById("gmLogCard");
    if (logCard) logCard.hidden = !game.isGm;

    const rosterEl = document.getElementById("gmRosterList");
    if (rosterEl) {
      if (!roster.length) {
        rosterEl.innerHTML = `<div class="muted" style="font-size:13px">No agents have joined this game yet. ${
          game.isGm
            ? "Share game code <strong>" + escapeHtml(game.inviteCode || "") + "</strong> so players can bring a character here."
            : ""
        }</div>`;
      } else {
        rosterEl.innerHTML = roster
          .map((c) => {
            const aName = (DATA.ANOMALIES[c.anomalyId] && DATA.ANOMALIES[c.anomalyId].name) || (c.anomalyId ? c.anomalyId : "Unselected");
            const rName = (DATA.REALITIES[c.realityId] && DATA.REALITIES[c.realityId].name) || (c.realityId ? c.realityId : "Unselected");
            const cObj = DATA.COMPETENCIES[c.competencyId];
            const cName = cObj ? cObj.name : (c.competencyId ? c.competencyId : "Unselected");
            const isOwn = c.ownerId === (currentUser && currentUser.id);
            const canOpen = game.isGm || isOwn;
            const openLabel = game.isGm ? "✎ Open & Edit Sheet" : "Open My Sheet";
            return `
              <div class="gm-roster-card">
                <div class="gm-roster-top">
                  <div>
                    <strong>${escapeHtml(c.name || "Unnamed Agent")}</strong>
                    <div class="char-card-meta">Player: ${escapeHtml(c.ownerName || "—")} · ${escapeHtml(c.standing || "Trainee")}</div>
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap">
                    ${
                      canOpen
                        ? `<button type="button" class="btn btn--primary btn--sm" data-gm-view-char="${escapeHtml(
                            c.id
                          )}">${openLabel}</button>`
                        : ""
                    }
                    ${
                      game.isGm || isOwn
                        ? `<button type="button" class="btn btn--ghost btn--sm" data-gm-ungroup="${escapeHtml(
                            c.id
                          )}" title="Remove from game">×</button>`
                        : ""
                    }
                  </div>
                </div>
                <div class="arc-pill-bar">
                  <span class="arc-chip arc-chip--a"><span class="chip-tri">A</span>${escapeHtml(aName)}</span>
                  <span class="arc-chip arc-chip--r"><span class="chip-tri">R</span>${escapeHtml(rName)}</span>
                  <span class="arc-chip arc-chip--c"><span class="chip-tri">C</span>${escapeHtml(cName)}</span>
                </div>
                <div class="char-card-stats">
                  <span>QA Max: ${c.qaMaxTotal || 0}</span>
                  <span>· Comm: ${c.commendations || 0}</span>
                  <span>· Dem: ${c.demerits || 0}</span>
                  <span>· Burn: ${c.burnout || 0}</span>
                  <span>· WLB: ${c.wlbMarkedTotal || 0}</span>
                  <span>· Net: ${c.networkedCount || 0}</span>
                </div>
              </div>
            `;
          })
          .join("");

        rosterEl.querySelectorAll("[data-gm-view-char]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const cid = btn.dataset.gmViewChar;
            if (game.isGm) {
              enterGmInspect(cid, roster);
            } else {
              loadCharacterIntoEditor(cid, { isGmInspect: false }).then(() => {
                switchTab(state.arcLocked ? "sheet" : "builder");
              });
            }
          });
        });
        rosterEl.querySelectorAll("[data-gm-ungroup]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            await apiFetch(`/api/characters/${encodeURIComponent(btn.dataset.gmUngroup)}/game`, {
              method: "POST",
              body: JSON.stringify({ leave: true })
            });
            await loadGameDetail(game.id);
            await refreshCharactersList();
            showToast("Removed character from game.");
          });
        });
      }
    }

    if (game.isGm) {
      const charFilter = document.getElementById("gmLogCharFilter");
      if (charFilter) {
        const prev = charFilter.value || "all";
        charFilter.innerHTML =
          `<option value="all">All Characters</option>` +
          roster.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name || "Unnamed Agent")}</option>`).join("");
        charFilter.value = roster.some((c) => c.id === prev) ? prev : "all";
      }
      renderGmLogsList();

      if (!preserveDashboard || renderedDashboardGameId !== game.id) {
        const isFirstOpenOfGame = renderedDashboardGameId !== game.id;
        gmDashboardState = normalizeGmDashboard(dashboard);
        if (isFirstOpenOfGame) {
          gmWorkspaceMode = (gmDashboardState.modeTabOrder && gmDashboardState.modeTabOrder[0]) || "missions";
          gmDashActiveTab = (gmDashboardState.missionTabOrder && gmDashboardState.missionTabOrder[0]) || "chaos";
        }
        renderedDashboardGameId = game.id;
        renderGmDashboard();
        setDashboardSyncText("Synced");
      } else {
        syncGmWorkspaceModeUi(true);
      }
    } else {
      renderedDashboardGameId = null;
      gmDashboardState = null;
      syncGmWorkspaceModeUi(false);
    }
  }

  function renderGmDashboard() {
    const container = document.getElementById("gmDashboardContainer");
    if (!container || !gmDashboardState) return;
    const d = gmDashboardState;
    const m = getActiveGmMission(d);
    if (!m) return;
    if (!Array.isArray(m.missionLooseEnds)) m.missionLooseEnds = [];
    syncGmWorkspaceModeUi(true);

    const roster = (activeGamePayload && activeGamePayload.roster) || [];
    const rosterOptionsHtml = roster.length
      ? roster.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name || "Unnamed Agent")}</option>`).join("")
      : `<option value="">No players in game</option>`;
    const phases = ["Morning Briefing", "Investigation", "Containment", "Aftermath", "Off-Clock"];

    // Map legacy sub-tab names gracefully
    let tab = gmDashActiveTab || "chaos";
    if (tab === "live") tab = "chaos";
    if (tab === "prep") tab = "briefing";
    if (tab === "rewards") tab = "fallout";

    const branchLE = d.branchLooseEnds || 0;
    const tiers = DATA.UNRAVELING_TIERS || [];
    let currentTierIdx = 0;
    tiers.forEach((t, i) => {
      if (branchLE >= t.min) currentTierIdx = i;
    });
    const currentTier = tiers[currentTierIdx] || { min: 0, chaos: "0", weather: "0", restriction: "" };
    const startingChaosNum = parseInt(currentTier.chaos, 10) || 0;
    const missionActiveLECount = m.missionLooseEnds.filter((x) => !x.mitigated).reduce((acc, x) => acc + (parseInt(x.count, 10) || 0), 0);
    const activeWeatherCount = (DATA.WEATHER_EVENTS || []).filter((we) => (d.weatherStages[String(we.num)] || 0) > 0).length;

    const chaosObjectivesHtml = `
      <div class="gm-dash-grid">
        <!-- CHAOS EFFECTS & SPECIAL RULE (ANOMALY BLUE) -->
        <section class="gm-dash-card gm-dash-card--wide gm-dash-card--a">
          <div class="gm-dash-card-head">
            <div>
              <h4>Chaos Effects &amp; Special Rule</h4>
              <span class="gm-dash-head-sub">Track this Mission's Anomaly Chaos spends — click Spend to deduct directly from the Blue Chaos Pool</span>
            </div>
            <button type="button" class="btn btn--sm btn--outline-blue" id="btnDashAddChaosEffect">+ Add Chaos Effect</button>
          </div>
          <div class="gm-dash-list">
            ${
              m.chaosEffects.length
                ? m.chaosEffects
                    .map((ce, idx) => {
                      const costNum = parseInt(ce.cost, 10);
                      const canSpend = Number.isFinite(costNum) && costNum > 0;
                      return `
                  <div class="gm-dash-item gm-dash-item--ce">
                    <div class="gm-dash-item-top">
                      <input type="text" class="gm-ce-cost-input" data-dash-arr="chaosEffects" data-idx="${idx}" data-key="cost" value="${escapeHtml(ce.cost)}" placeholder="Cost" />
                      <input type="text" style="flex:1;font-weight:800" data-dash-arr="chaosEffects" data-idx="${idx}" data-key="name" value="${escapeHtml(ce.name)}" placeholder="Effect Name (e.g. Corrupt, Echo, Expand)" />
                      ${
                        canSpend
                          ? `<button type="button" class="btn btn--sm btn--outline-blue" data-spend-chaos="${costNum}" title="Deduct ${costNum} from Chaos Pool">−${costNum} Spend</button>`
                          : ""
                      }
                      <label class="gm-dash-check">
                        <input type="checkbox" data-dash-arr="chaosEffects" data-idx="${idx}" data-key="introduced" ${ce.introduced ? "checked" : ""} />
                        <span>New</span>
                      </label>
                      <button type="button" class="card-remove-btn" data-dash-remove="chaosEffects" data-idx="${idx}" title="Remove">×</button>
                    </div>
                      <textarea rows="2" class="gm-expand-ta" data-dash-arr="chaosEffects" data-idx="${idx}" data-key="effect" placeholder="What happens when the Anomaly spends this Chaos...">${escapeHtml(ce.effect)}</textarea>
                  </div>
                `;
                    })
                    .join("")
                : `<p class="muted" style="font-size:12.5px">No Chaos Effects added yet. Click <strong>+ Add Chaos Effect</strong> to build this Anomaly's spend table.</p>`
            }
          </div>
          <div class="gm-special-rule-box">
            <span class="gm-dash-subhead" style="margin-top:0;color:var(--blue)">Special Mission Chaos Rule</span>
            <div class="gm-dash-fields-2">
              <label class="gm-dash-field">
                <span>Chaos Gain / Trigger</span>
                <input type="text" data-dash-field="specialRuleCost" value="${escapeHtml(m.specialRuleCost)}" placeholder="e.g. +5 Chaos" />
              </label>
              <label class="gm-dash-field">
                <span>Special Rule Description</span>
                <textarea rows="2" class="gm-expand-ta" data-dash-field="specialRuleText" placeholder="e.g. Singing or playing music gives the Anomaly 5 Chaos">${escapeHtml(m.specialRuleText)}</textarea>
              </label>
            </div>
          </div>
        </section>

        <!-- PRIMARY & OPTIONAL OBJECTIVES (AGENCY RED) -->
        <section class="gm-dash-card gm-dash-card--wide gm-dash-card--c">
          <div class="gm-dash-card-head">
            <div>
              <h4>Primary &amp; Optional Objectives</h4>
              <span class="gm-dash-head-sub">Agency directives &amp; bonus Commendation / Demerit triggers for this Mission</span>
            </div>
            <button type="button" class="btn btn--sm btn--outline-red" id="btnDashAddOptObj">+ Optional Objective</button>
          </div>
          <label class="gm-dash-field">
            <span>Primary Mission Objective</span>
            <textarea rows="3" class="gm-expand-ta" data-dash-field="primaryObjective" placeholder="Core stabilization goal assigned by the Agency...">${escapeHtml(m.primaryObjective)}</textarea>
          </label>
          <div class="gm-dash-subhead">Optional Objectives</div>
          <div class="gm-dash-loc-grid">
            ${
              m.optionalObjectives.length
                ? m.optionalObjectives
                    .map(
                      (o, idx) => `
                  <div class="gm-dash-item ${o.done ? "is-resolved" : ""}">
                    <div class="gm-dash-item-top">
                      <label class="gm-dash-check">
                        <input type="checkbox" data-dash-arr="optionalObjectives" data-idx="${idx}" data-key="done" ${o.done ? "checked" : ""} />
                        <span>Completed</span>
                      </label>
                      <button type="button" class="card-remove-btn" data-dash-remove="optionalObjectives" data-idx="${idx}" title="Remove">×</button>
                    </div>
                    <textarea rows="2" class="gm-expand-ta" data-dash-arr="optionalObjectives" data-idx="${idx}" data-key="text" placeholder="Optional objective...">${escapeHtml(o.text)}</textarea>
                    <textarea rows="1" class="gm-expand-ta gm-expand-ta--sm" data-dash-arr="optionalObjectives" data-idx="${idx}" data-key="reward" placeholder="e.g. +1 Commendation / +1 Demerit">${escapeHtml(o.reward)}</textarea>
                  </div>
                `
                    )
                    .join("")
                : `<p class="muted" style="font-size:12.5px;grid-column:1/-1">No optional objectives added yet.</p>`
            }
          </div>
        </section>
      </div>
    `;

    const anomalySectionHtml = `
      <div class="gm-dash-grid">
        <section class="gm-dash-card gm-dash-card--wide gm-dash-card--a">
          <div class="gm-dash-card-head">
            <div>
              <h4>Anomaly Profile</h4>
              <span class="gm-dash-head-sub">Individual Anomaly tracker isolated to ${escapeHtml(m.caseTitle.trim() || m.name)}</span>
            </div>
            <span class="ref-pill ref-pill--blue">ANOMALY DOSSIER</span>
          </div>
          <div class="gm-dash-fields-2">
            <label class="gm-dash-field">
              <span>Anomaly Alias</span>
              <textarea rows="2" class="gm-expand-ta" data-dash-field="anomalyAlias" placeholder="Cover name / Designation">${escapeHtml(m.anomalyAlias)}</textarea>
            </label>
            <label class="gm-dash-field">
              <span>Focus</span>
              <textarea rows="2" class="gm-expand-ta" data-dash-field="anomalyFocus" placeholder="Core thought & feeling driving the Anomaly">${escapeHtml(m.anomalyFocus)}</textarea>
            </label>
            <label class="gm-dash-field">
              <span>Domain</span>
              <textarea rows="2" class="gm-expand-ta" data-dash-field="anomalyDomain" placeholder="Location, medium, or place of power">${escapeHtml(m.anomalyDomain)}</textarea>
            </label>
            <label class="gm-dash-field">
              <span>Impulse</span>
              <textarea rows="2" class="gm-expand-ta" data-dash-field="anomalyImpulse" placeholder="What it aggressively pursues">${escapeHtml(m.anomalyImpulse)}</textarea>
            </label>
          </div>
          <div class="gm-dash-fields-2" style="margin-top:8px">
            <label class="gm-dash-field">
              <span>History</span>
              <textarea rows="4" class="gm-expand-ta gm-expand-ta--tall" data-dash-field="anomalyHistory" placeholder="Backstory of the neighborhood, host, or incident...">${escapeHtml(m.anomalyHistory)}</textarea>
            </label>
            <label class="gm-dash-field">
              <span>Appearance</span>
              <textarea rows="4" class="gm-expand-ta gm-expand-ta--tall" data-dash-field="anomalyAppearance" placeholder="Physical form, visual cues, and movement...">${escapeHtml(m.anomalyAppearance)}</textarea>
            </label>
            <label class="gm-dash-field">
              <span>Current Situation</span>
              <textarea rows="4" class="gm-expand-ta gm-expand-ta--tall" data-dash-field="anomalySituation" placeholder="Recent escalations, victims, or active Minor Anomalies...">${escapeHtml(m.anomalySituation)}</textarea>
            </label>
            <label class="gm-dash-field">
              <span>Signature Tell &amp; Behavior Notes</span>
              <textarea rows="4" class="gm-expand-ta gm-expand-ta--tall" data-dash-field="anomalyBehavior" placeholder="Observable tells, reactions, and how it behaves...">${escapeHtml(m.anomalyBehavior)}</textarea>
            </label>
          </div>
        </section>
      </div>
    `;

    const briefingSectionHtml = `
      <div class="gm-dash-grid">
        <section class="gm-dash-card gm-dash-card--wide gm-dash-card--r">
          <div class="gm-dash-card-head">
            <div>
              <h4>Pre-Investigation: Morning Meetings &amp; Mission Briefing</h4>
              <span class="gm-dash-head-sub">Opening omens for Relationships/Agents and the official Agency briefing</span>
            </div>
            <span class="ref-pill ref-pill--gold">PRE-INVESTIGATION</span>
          </div>
          <div class="gm-dash-fields-2">
            <label class="gm-dash-field">
              <span>Morning Meetings (Hooks &amp; Omens)</span>
              <textarea rows="6" data-dash-field="morningMeetings" placeholder="• A Relationship canceled plans...&#10;• An Agent's TV muted...">${escapeHtml(m.morningMeetings)}</textarea>
            </label>
            <label class="gm-dash-field">
              <span>Mission Briefing</span>
              <textarea rows="6" data-dash-field="missionBriefing" placeholder="Official Agency briefing read to the Field Team...">${escapeHtml(m.missionBriefing)}</textarea>
            </label>
          </div>
        </section>

        <section class="gm-dash-card gm-dash-card--wide gm-dash-card--ink">
          <div class="gm-dash-card-head">
            <div>
              <h4>Locations, Key NPCs &amp; GM Prep Notes</h4>
              <span class="gm-dash-head-sub">Scene cues, mundane cover identities, and notes specific to this Mission</span>
            </div>
            <button type="button" class="btn btn--sm btn--ghost" id="btnDashAddLoc">+ Add Location / NPC</button>
          </div>
          <div class="gm-dash-loc-grid">
            ${
              m.locationsNpcs.length
                ? m.locationsNpcs
                    .map(
                      (x, idx) => `
                  <div class="gm-dash-item">
                    <div class="gm-dash-item-top">
                      <input type="text" style="flex:1;font-weight:700" data-dash-arr="locationsNpcs" data-idx="${idx}" data-key="name" value="${escapeHtml(x.name)}" placeholder="NPC or Location name..." />
                      <input type="text" style="flex:0.8" data-dash-arr="locationsNpcs" data-idx="${idx}" data-key="role" value="${escapeHtml(x.role)}" placeholder="Role / Connection / Zone" />
                      <button type="button" class="card-remove-btn" data-dash-remove="locationsNpcs" data-idx="${idx}" title="Remove">×</button>
                    </div>
                    <textarea rows="2" data-dash-arr="locationsNpcs" data-idx="${idx}" data-key="notes" placeholder="Motives, secrets, mundane cover, or scene cues...">${escapeHtml(x.notes)}</textarea>
                  </div>
                `
                    )
                    .join("")
                : `<p class="muted" style="font-size:12.5px;grid-column:1/-1">No Locations or NPCs added yet.</p>`
            }
          </div>
          <label class="gm-dash-field" style="margin-top:10px">
            <span>Session Prep &amp; GM Scratchpad</span>
            <textarea rows="4" data-dash-field="prepNotes" placeholder="Opening scene, twists, Reality Trigger reminders, end-of-mission notes...">${escapeHtml(m.prepNotes)}</textarea>
          </label>
        </section>
      </div>
    `;

    const missionFalloutRewardsHtml = `
      <div class="gm-dash-grid">
        <!-- MISSION-SPECIFIC LOOSE ENDS LOG -->
        <section class="gm-dash-card gm-dash-card--wide gm-dash-card--r">
          <div class="gm-dash-card-head">
            <div>
              <h4>Mission Loose Ends Record <span class="ref-pill ref-pill--gold" style="margin-left:6px">${missionActiveLECount} ACTIVE HERE</span></h4>
              <span class="gm-dash-head-sub">Log witnesses or leaks created during <strong>${escapeHtml(m.caseTitle.trim() || m.name)}</strong>. Unmitigated Loose Ends can be synced straight into your carryover Branch Total.</span>
            </div>
            <button type="button" class="btn btn--sm btn--outline-yellow" id="btnDashAddMissionLE">+ Log Mission Loose End</button>
          </div>
          <div class="gm-dash-loc-grid">
            ${
              m.missionLooseEnds.length
                ? m.missionLooseEnds
                    .map((le, idx) => {
                      const cnt = Math.max(0, parseInt(le.count, 10) || 0);
                      return `
                  <div class="gm-dash-item gm-dash-item--r ${le.mitigated ? "is-resolved" : ""}">
                    <div class="gm-dash-item-top">
                      <input type="text" style="flex:1;font-weight:700" data-dash-arr="missionLooseEnds" data-idx="${idx}" data-key="title" value="${escapeHtml(le.title)}" placeholder="Witness, footage, or anomaly trace..." />
                      <label class="gm-le-count-wrap" title="Number of Loose Ends created">
                        <span>LE</span>
                        <input type="number" min="0" max="99" class="gm-le-count-input" data-dash-arr="missionLooseEnds" data-idx="${idx}" data-key="count" value="${cnt}" />
                      </label>
                      <button type="button" class="card-remove-btn" data-dash-remove="missionLooseEnds" data-idx="${idx}" title="Remove">×</button>
                    </div>
                    <textarea rows="2" data-dash-arr="missionLooseEnds" data-idx="${idx}" data-key="detail" placeholder="Who saw what, where it happened, or how the Field Team handled it...">${escapeHtml(le.detail)}</textarea>
                    <div class="gm-le-foot">
                      <label class="gm-dash-check">
                        <input type="checkbox" data-dash-arr="missionLooseEnds" data-idx="${idx}" data-key="mitigated" ${le.mitigated ? "checked" : ""} />
                        <span>Mitigated / Covered Up</span>
                      </label>
                      ${
                        le.syncedToBranch
                          ? `<button type="button" class="btn btn--sm btn--primary" data-mle-sync="${idx}" title="Click to remove from Branch total">✓ Synced (+${le.syncedAmount || cnt})</button>`
                          : `<button type="button" class="btn btn--sm btn--outline-red" data-mle-sync="${idx}" ${le.mitigated || cnt <= 0 ? "disabled" : ""} title="Carry these Loose Ends into the persistent Branch total">↗ Sync +${cnt} to Branch</button>`
                      }
                    </div>
                  </div>
                `;
                    })
                    .join("")
                : `<p class="muted" style="font-size:12.5px;grid-column:1/-1">No Loose Ends logged in this Mission yet. Everything created here is saved with this Mission and rolled into the Campaign Loose Ends Ledger.</p>`
            }
          </div>
        </section>

        <!-- VAULT REQUISITIONS (AGENCY RED) -->
        <section class="gm-dash-card gm-dash-card--c">
          <div class="gm-dash-card-head">
            <div>
              <h4>Vault Requisitions</h4>
              <span class="gm-dash-head-sub">Agency-issued mission rewards — grant directly to a player sheet</span>
            </div>
            <button type="button" class="btn btn--sm btn--outline-red" id="btnDashAddVaultReq">+ Add Requisition</button>
          </div>
          <div class="gm-dash-list">
            ${
              m.vaultRequisitions.length
                ? m.vaultRequisitions
                    .map(
                      (vr, idx) => `
                  <div class="gm-dash-item gm-dash-item--c">
                    <div class="gm-dash-item-top">
                      <input type="text" style="flex:1;font-weight:800" data-dash-arr="vaultRequisitions" data-idx="${idx}" data-key="name" value="${escapeHtml(vr.name)}" placeholder="Requisition Name (e.g. Wire Pals)" />
                      <input type="text" style="max-width:130px" data-dash-arr="vaultRequisitions" data-idx="${idx}" data-key="cost" value="${escapeHtml(vr.cost)}" placeholder="Cost (e.g. 6 / set)" />
                      <button type="button" class="card-remove-btn" data-dash-remove="vaultRequisitions" data-idx="${idx}" title="Remove">×</button>
                    </div>
                    <textarea rows="3" data-dash-arr="vaultRequisitions" data-idx="${idx}" data-key="effect" placeholder="How the requisition works, limitations, and Agency dashboard access...">${escapeHtml(vr.effect)}</textarea>
                    <div class="gm-grant-row">
                      <select class="quick-select" data-grant-select="requisition-${idx}" aria-label="Choose agent to grant requisition">${rosterOptionsHtml}</select>
                      <button type="button" class="btn btn--sm btn--outline-red" data-grant-kind="requisition" data-grant-idx="${idx}" ${roster.length ? "" : "disabled"}>+ Grant to Agent</button>
                    </div>
                  </div>
                `
                    )
                    .join("")
                : `<p class="muted" style="font-size:12.5px">No Vault Requisitions added yet.</p>`
            }
          </div>
        </section>

        <!-- ANOMALY ABILITIES (ANOMALY BLUE) -->
        <section class="gm-dash-card gm-dash-card--a">
          <div class="gm-dash-card-head">
            <div>
              <h4>Anomaly Abilities</h4>
              <span class="gm-dash-head-sub">Unlockable Anomaly powers — grant directly to a player sheet</span>
            </div>
            <button type="button" class="btn btn--sm btn--outline-blue" id="btnDashAddAbility">+ Add Ability</button>
          </div>
          <div class="gm-dash-list">
            ${
              m.missionAbilities.length
                ? m.missionAbilities
                    .map(
                      (ma, idx) => `
                  <div class="gm-dash-item gm-dash-item--a">
                    <div class="gm-dash-item-top">
                      <input type="text" style="flex:1;font-weight:800" data-dash-arr="missionAbilities" data-idx="${idx}" data-key="name" value="${escapeHtml(ma.name)}" placeholder="Ability Name (e.g. Sympathetic Vibration)" />
                      <button type="button" class="card-remove-btn" data-dash-remove="missionAbilities" data-idx="${idx}" title="Remove">×</button>
                    </div>
                    <input type="text" data-dash-arr="missionAbilities" data-idx="${idx}" data-key="triggerQuality" value="${escapeHtml(ma.triggerQuality)}" placeholder="Trigger & Quality (e.g. Touch anything and roll Attentiveness)" />
                    <label class="gm-dash-field">
                      <span style="color:var(--blue)">✓ On a success</span>
                      <textarea rows="2" data-dash-arr="missionAbilities" data-idx="${idx}" data-key="success" placeholder="Success effect...">${escapeHtml(ma.success)}</textarea>
                    </label>
                    <label class="gm-dash-field">
                      <span style="color:var(--blue)">★ Reward / Trigger Label (editable)</span>
                      <input type="text" data-dash-arr="missionAbilities" data-idx="${idx}" data-key="bonusCondition" value="${escapeHtml(ma.bonusCondition !== undefined ? ma.bonusCondition : "On every third 3")}" placeholder="e.g. For every 3, On every third 3" />
                    </label>
                    <label class="gm-dash-field">
                      <span style="color:var(--blue)">Bonus Effect</span>
                      <textarea rows="2" class="gm-expand-ta" data-dash-arr="missionAbilities" data-idx="${idx}" data-key="bonus" placeholder="Bonus options...">${escapeHtml(ma.bonus)}</textarea>
                    </label>
                    <label class="gm-dash-field">
                      <span style="color:var(--red)">✕ On a failure</span>
                      <textarea rows="2" data-dash-arr="missionAbilities" data-idx="${idx}" data-key="failure" placeholder="Failure consequence...">${escapeHtml(ma.failure)}</textarea>
                    </label>
                    <div class="gm-grant-row">
                      <select class="quick-select" data-grant-select="ability-${idx}" aria-label="Choose agent to grant ability">${rosterOptionsHtml}</select>
                      <button type="button" class="btn btn--sm btn--outline-blue" data-grant-kind="ability" data-grant-idx="${idx}" ${roster.length ? "" : "disabled"}>+ Grant to Agent</button>
                    </div>
                  </div>
                `
                    )
                    .join("")
                : `<p class="muted" style="font-size:12.5px">No mission-specific Anomaly Abilities added yet.</p>`
            }
          </div>
        </section>
      </div>
    `;

    // Build Dedicated Game-Wide Unraveling / Carryover View
    const weatherEvents = DATA.WEATHER_EVENTS || [];
    const filteredWeather =
      gmWeatherFilter === "active"
        ? weatherEvents.filter((we) => (d.weatherStages[String(we.num)] || 0) > 0)
        : gmWeatherFilter === "cleanup"
        ? weatherEvents.filter((we) => we.type === "remove")
        : weatherEvents;

    const weatherGridHtml = filteredWeather.length
      ? filteredWeather
          .map((we) => {
            const st = d.weatherStages[String(we.num)] || 0;
            if (we.type === "remove") {
              return `
                <div class="unr-we-card unr-we-card--remove">
                  <div class="unr-we-head">
                    <span class="unr-we-num unr-we-num--red">${we.num}</span>
                    <strong>Agency Cleanup</strong>
                    <button type="button" class="btn btn--sm btn--outline-red" data-ble-delta="${we.delta}" title="Apply to Branch Loose Ends">Apply (${we.delta})</button>
                  </div>
                  <p class="unr-we-text">${escapeHtml(we.text)}</p>
                </div>
              `;
            }
            if (we.type === "single") {
              return `
                <div class="unr-we-card unr-we-card--single ${st > 0 ? "is-active-we" : ""}">
                  <div class="unr-we-head">
                    <span class="unr-we-num">${we.num}</span>
                    <div class="unr-stage-btns">
                      <button type="button" class="unr-stage-btn ${st === 0 ? "is-on" : ""}" data-we-num="${we.num}" data-we-stage="0">Off</button>
                      <button type="button" class="unr-stage-btn ${st > 0 ? "is-on" : ""}" data-we-num="${we.num}" data-we-stage="1">Active</button>
                    </div>
                    ${
                      we.delta
                        ? `<button type="button" class="btn btn--sm btn--outline-red" data-ble-delta="${we.delta}">+${we.delta} Loose Ends</button>`
                        : ""
                    }
                  </div>
                  <p class="unr-we-text">${escapeHtml(we.text)}</p>
                </div>
              `;
            }
            return `
              <div class="unr-we-card ${st > 0 ? "is-active-we" : ""}">
                <div class="unr-we-head">
                  <span class="unr-we-num">${we.num}</span>
                  <div class="unr-stage-btns" role="group" aria-label="Weather Event ${we.num} stage">
                    <button type="button" class="unr-stage-btn ${st === 0 ? "is-on" : ""}" data-we-num="${we.num}" data-we-stage="0">—</button>
                    <button type="button" class="unr-stage-btn ${st === 1 ? "is-on" : ""}" data-we-num="${we.num}" data-we-stage="1">${we.num}a</button>
                    <button type="button" class="unr-stage-btn ${st === 2 ? "is-on" : ""}" data-we-num="${we.num}" data-we-stage="2">${we.num}b</button>
                    <button type="button" class="unr-stage-btn ${st === 3 ? "is-on" : ""}" data-we-num="${we.num}" data-we-stage="3">${we.num}c</button>
                  </div>
                </div>
                <div class="unr-we-stages">
                  <div class="unr-we-stage ${st === 1 ? "is-current" : ""}"><strong>${we.num}a:</strong> ${escapeHtml(we.a)}</div>
                  <div class="unr-we-stage ${st === 2 ? "is-current" : ""}"><strong>${we.num}b:</strong> ${escapeHtml(we.b)}</div>
                  <div class="unr-we-stage ${st === 3 ? "is-current" : ""}"><strong>${we.num}c:</strong> ${escapeHtml(we.c)}</div>
                </div>
              </div>
            `;
          })
          .join("")
      : `<p class="muted" style="font-size:12.5px;grid-column:1/-1">No Weather Events match this filter. Switch to <strong>All (1–20)</strong> to view or mark rolled events.</p>`;

    // Build Mission-by-Mission Campaign Loose Ends Origin Ledger
    const missionLedgerItems = [];
    d.missions.forEach((mis, misIdx) => {
      const misLabel = mis.caseTitle.trim() || mis.name || `Mission ${misIdx + 1}`;
      (mis.missionLooseEnds || []).forEach((le, leIdx) => {
        missionLedgerItems.push({ misId: mis.id, misLabel, le, leIdx });
      });
    });

    const activeRestrictions = tiers.slice(0, currentTierIdx + 1).filter((t) => t.restriction && t.restriction !== "—");
    const meterPct = Math.min(100, Math.round((branchLE / 77) * 100));

    if (gmWorkspaceMode === "unraveling") {
      container.innerHTML = `
        <div class="gm-dash-tab-body">
          <!-- HERO CARRYOVER TRACKER -->
          <section class="gm-dash-card gm-dash-card--wide gm-dash-card--c">
            <div class="gm-dash-card-head">
              <div>
                <h4>The Unraveling — Carryover Branch Loose Ends</h4>
                <span class="gm-dash-head-sub">Loose Ends &amp; Weather Events are the only campaign trackers that persist across all Missions.</span>
              </div>
              <span class="ref-pill ref-pill--red">PERSISTENT · GAME-WIDE</span>
            </div>

            <div class="unr-top-bar">
              <div class="unr-counter-box">
                <span class="gm-dash-lbl unr-dash-lbl" style="margin-bottom:4px">Branch Loose Ends Total</span>
                <div class="gm-chaos-controls">
                  <button type="button" class="btn btn--sm btn--ghost" data-ble-delta="-1">−1</button>
                  <input type="number" min="0" max="999" id="dashBranchLooseEndsInput" class="gm-chaos-num gm-chaos-num--red" value="${branchLE}" />
                  <button type="button" class="btn btn--sm btn--outline-red" data-ble-delta="1">+1</button>
                  <button type="button" class="btn btn--sm btn--outline-red" data-ble-delta="7" title="Each time an Anomaly escapes, add 7 Loose Ends">+7 Escaped</button>
                </div>
              </div>
              <div class="unr-tier-readout">
                <div class="unr-stat-pill unr-stat-pill--blue">
                  <span>Starting Chaos</span>
                  <strong id="unrStartingChaosVal">${escapeHtml(currentTier.chaos)}</strong>
                </div>
                <div class="unr-stat-pill unr-stat-pill--gold">
                  <span>Weather Events (d20)</span>
                  <strong id="unrWeatherEventsVal">${escapeHtml(currentTier.weather)}</strong>
                </div>
                <div class="unr-stat-pill">
                  <span>Threshold Tier</span>
                  <strong id="unrThresholdTierVal">${currentTier.min}+ / 77</strong>
                </div>
              </div>
            </div>

            <div class="unr-meter-wrap" aria-label="Branch Unraveling Threshold Progress">
              <div class="unr-meter-track">
                <div class="unr-meter-fill" id="unrMeterFill" style="width:${meterPct}%"></div>
              </div>
              <div class="unr-meter-labels">
                <span>0 · Clear</span>
                <span>14 · Rising</span>
                <span>35 · Severe</span>
                <span>56 · Critical</span>
                <span>77 · Unraveling</span>
              </div>
            </div>

            <div class="unr-active-restrictions" id="unrActiveRestrictionsBox">
              <div class="gm-dash-subhead" style="margin-top:0;color:var(--red)">Active Cumulative Branch Restrictions</div>
              <div id="unrActiveRestrictionsList">
                ${
                  activeRestrictions.length
                    ? `<ul class="unr-restriction-list">${activeRestrictions
                        .map((t) => `<li><strong>${t.min}+ LE:</strong> ${escapeHtml(t.restriction)}</li>`)
                        .join("")}</ul>`
                    : `<p class="muted" style="font-size:12.5px">No Branch Restrictions active yet below 7 Loose Ends.</p>`
                }
              </div>
            </div>

            <details class="unr-details-drawer">
              <summary>View Full Branch Restrictions Threshold Table (0–77)</summary>
              <div class="unr-table-wrap" style="margin-top:10px">
                <table class="unr-table">
                  <thead>
                    <tr>
                      <th>Loose Ends</th>
                      <th>Starting Chaos</th>
                      <th>Weather Events</th>
                      <th>Branch Restrictions (Cumulative)</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${tiers
                      .map(
                        (t, idx) => `
                      <tr class="${idx === currentTierIdx ? "is-current-tier" : idx < currentTierIdx ? "is-active-tier" : ""}">
                        <td><strong>${t.min}</strong></td>
                        <td><strong style="color:var(--blue)">${escapeHtml(t.chaos)}</strong></td>
                        <td><strong>${escapeHtml(t.weather)}</strong></td>
                        <td>${escapeHtml(t.restriction)}</td>
                      </tr>
                    `
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            </details>
          </section>

          <!-- CAMPAIGN LOOSE ENDS ORIGIN LEDGER -->
          <section class="gm-dash-card gm-dash-card--wide gm-dash-card--r">
            <div class="gm-dash-card-head">
              <div>
                <h4>Campaign Loose Ends Origin Ledger</h4>
                <span class="gm-dash-head-sub">Audit where and what Loose Ends were created inside each Mission, plus general cross-mission notes.</span>
              </div>
              <button type="button" class="btn btn--sm btn--outline-yellow" id="btnDashAddLooseEnd">+ Add General Note</button>
            </div>

            <div class="gm-ledger-section">
              <div class="gm-dash-subhead" style="margin-top:0">Recorded Inside Missions (${missionLedgerItems.length})</div>
              ${
                missionLedgerItems.length
                  ? `<div class="gm-ledger-grid">${missionLedgerItems
                      .map(({ misId, misLabel, le, leIdx }) => {
                        const cnt = Math.max(0, parseInt(le.count, 10) || 0);
                        return `
                      <div class="gm-ledger-row ${le.mitigated ? "is-mitigated" : ""}">
                        <div class="gm-ledger-main">
                          <div class="gm-ledger-badges">
                            <span class="ref-pill ref-pill--blue">${escapeHtml(misLabel)}</span>
                            <span class="ref-pill ref-pill--gold">+${cnt} LE</span>
                            ${le.mitigated ? `<span class="ref-pill">Mitigated</span>` : ""}
                            ${le.syncedToBranch ? `<span class="ref-pill ref-pill--red">Synced (+${le.syncedAmount || cnt})</span>` : ""}
                          </div>
                          <strong>${escapeHtml(le.title || "Untitled Loose End")}</strong>
                          ${le.detail ? `<p>${escapeHtml(le.detail)}</p>` : ""}
                        </div>
                        <div class="gm-ledger-actions">
                          <button type="button" class="btn btn--sm btn--ghost" data-jump-mission-le="${escapeHtml(misId)}">Open Mission →</button>
                        </div>
                      </div>
                    `;
                      })
                      .join("")}</div>`
                  : `<p class="muted" style="font-size:12.5px">No per-mission Loose Ends logged yet. Log them inside any Mission under <strong>Loose Ends &amp; Rewards</strong> to see their exact origin here.</p>`
              }
            </div>

            <div class="gm-ledger-section">
              <div class="gm-dash-subhead">General Campaign Loose End Notes (${d.looseEnds.length})</div>
              <div class="gm-dash-loc-grid">
                ${
                  d.looseEnds.length
                    ? d.looseEnds
                        .map(
                          (l, idx) => `
                      <div class="gm-dash-item gm-dash-item--r ${l.resolved ? "is-resolved" : ""}">
                        <div class="gm-dash-item-top">
                          <label class="gm-dash-check">
                            <input type="checkbox" data-dash-arr="looseEnds" data-idx="${idx}" data-key="resolved" ${l.resolved ? "checked" : ""} />
                            <span>Resolved</span>
                          </label>
                          <input type="text" style="flex:1;font-weight:700" data-dash-arr="looseEnds" data-idx="${idx}" data-key="title" value="${escapeHtml(l.title)}" placeholder="Witness, leak, or unanswered Anomaly trace..." />
                          <button type="button" class="card-remove-btn" data-dash-remove="looseEnds" data-idx="${idx}" title="Remove">×</button>
                        </div>
                        <textarea rows="2" data-dash-arr="looseEnds" data-idx="${idx}" data-key="detail" placeholder="Mundane cover story, Agency cleanup needed, or ripple effect...">${escapeHtml(l.detail)}</textarea>
                      </div>
                    `
                        )
                        .join("")
                    : `<p class="muted" style="font-size:12.5px;grid-column:1/-1">No general campaign Loose End notes recorded.</p>`
                }
              </div>
            </div>
          </section>

          <!-- WEATHER EVENTS CHART (1-20) -->
          <section class="gm-dash-card gm-dash-card--wide gm-dash-card--ink">
            <div class="gm-dash-card-head">
              <div>
                <h4>Weather Events Chart (d20: 1–20)</h4>
                <span class="gm-dash-head-sub">1st roll = Xa (Initial), 2nd roll = Xb (Increased), 3rd roll = Xc (Extreme). Multiples of 3 trigger Agency Cleanup.</span>
              </div>
              <div class="unr-filter-pills">
                <button type="button" class="btn btn--sm ${gmWeatherFilter === "all" ? "btn--primary" : "btn--ghost"}" data-we-filter="all">All (1–20)</button>
                <button type="button" class="btn btn--sm ${gmWeatherFilter === "active" ? "btn--primary" : "btn--ghost"}" data-we-filter="active" id="btnWeatherActiveFilter">Active (${activeWeatherCount})</button>
                <button type="button" class="btn btn--sm ${gmWeatherFilter === "cleanup" ? "btn--primary" : "btn--ghost"}" data-we-filter="cleanup">Cleanup (÷3)</button>
              </div>
            </div>
            <div class="unr-weather-grid">${weatherGridHtml}</div>
          </section>
        </div>
      `;
    } else {
      // Missions Workspace Mode (no flash animation on inner updates)
      container.innerHTML = `
        <div>
          <!-- MISSION SELECTOR RAIL -->
          <div class="gm-mission-bar">
            <div class="gm-mission-pills" role="tablist" aria-label="Game Missions">
              ${d.missions
                .map((mis, i) => {
                  const misTitle = mis.caseTitle.trim() || mis.name || `Mission ${i + 1}`;
                  const misLeCount = (mis.missionLooseEnds || []).filter((x) => !x.mitigated).length;
                  return `
                    <button type="button" class="gm-mission-pill ${mis.id === m.id ? "is-active" : ""}" data-select-mission="${escapeHtml(mis.id)}">
                      <span class="gm-mission-idx">${String(i + 1).padStart(2, "0")}</span>
                      <span>${escapeHtml(misTitle)}</span>
                      <span class="gm-mission-mini-chaos">${mis.chaosPool || 0}⚡</span>
                      ${misLeCount > 0 ? `<span class="gm-mission-mini-le">${misLeCount} LE</span>` : ""}
                    </button>
                  `;
                })
                .join("")}
            </div>
            <div class="gm-mission-actions">
              <button type="button" class="btn btn--sm btn--outline-blue" id="btnAddMission">+ New Mission</button>
              ${d.missions.length > 1 ? `<button type="button" class="btn btn--sm btn--danger-ghost" id="btnDeleteMission">Delete Mission</button>` : ""}
            </div>
          </div>

          <!-- FOCUSED MISSION COMMAND STRIP (BLUE CHAOS POOL) -->
          <div class="gm-cmd-strip">
            <div class="gm-cmd-meta">
              <label class="gm-dash-field">
                <span>Case / Mission Title</span>
                <input type="text" data-dash-field="caseTitle" value="${escapeHtml(m.caseTitle)}" placeholder="e.g. Case #408: Caddy Corner" />
              </label>
              <label class="gm-dash-field">
                <span>Mission Phase</span>
                <select data-dash-field="missionPhase">
                  ${phases.map((p) => `<option value="${escapeHtml(p)}" ${m.missionPhase === p ? "selected" : ""}>${escapeHtml(p)}</option>`).join("")}
                </select>
              </label>
              <div class="gm-cmd-carryover-row">
                <span class="gm-carryover-note">Carryover Branch Total: <strong>${branchLE} LE</strong> · Starting Chaos: <strong style="color:var(--blue)">${escapeHtml(currentTier.chaos)}</strong></span>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  ${
                    startingChaosNum > 0
                      ? `<button type="button" class="btn btn--sm btn--outline-blue" id="btnApplyBranchStartingChaos">Set Pool to ${startingChaosNum}</button>`
                      : ""
                  }
                  <button type="button" class="btn btn--sm btn--ghost" id="btnJumpToUnraveling">Manage Loose Ends &amp; Weather →</button>
                </div>
              </div>
            </div>
            <div class="gm-chaos-bar gm-chaos-bar--compact gm-chaos-bar--blue">
              <div class="gm-chaos-head-row">
                <span class="gm-dash-lbl gm-dash-lbl--blue" style="margin-bottom:0">Mission Chaos Pool</span>
                <span class="ref-pill ref-pill--blue">ANOMALY POOL</span>
              </div>
              <div class="gm-chaos-controls">
                <button type="button" class="btn btn--sm btn--ghost" id="btnChaosDec">−1</button>
                <input type="number" min="0" max="999" id="dashChaosInput" class="gm-chaos-num gm-chaos-num--blue" value="${m.chaosPool}" />
                <button type="button" class="btn btn--sm btn--outline-blue" id="btnChaosInc">+1</button>
                <button type="button" class="btn btn--sm btn--outline-blue" id="btnChaosPlus3">+3</button>
                <button type="button" class="btn btn--sm btn--ghost" id="btnChaosReset">Reset 0</button>
              </div>
            </div>
          </div>

          <!-- CONCISE 4-TAB MISSION SUB-NAV (DRAG TO REORDER) -->
          <div class="gm-dash-tabs" id="gmMissionSubTabsBar" role="tablist" aria-label="Mission Sections (drag tabs to reorder)">
            ${(() => {
              const subTabDefs = {
                chaos: {
                  cls: "gm-dash-tab--a",
                  html: `Chaos &amp; Objectives <span class="gm-tab-count">${m.chaosEffects.length}</span>`
                },
                anomaly: {
                  cls: "gm-dash-tab--a",
                  html: `Anomaly Dossier`
                },
                briefing: {
                  cls: "gm-dash-tab--r",
                  html: `Briefing &amp; Scenes`
                },
                fallout: {
                  cls: "gm-dash-tab--r",
                  html: `Loose Ends &amp; Rewards <span class="gm-tab-count">${m.missionLooseEnds.length + m.vaultRequisitions.length + m.missionAbilities.length}</span>`
                }
              };
              const orderedSubTabs = normalizeTabOrder(d.missionTabOrder, DEFAULT_GM_MISSION_TAB_ORDER);
              return orderedSubTabs
                .map((tKey) => {
                  const def = subTabDefs[tKey];
                  if (!def) return "";
                  return `<button type="button" class="gm-dash-tab ${def.cls} ${tab === tKey ? "is-active" : ""}" data-gm-dash-tab="${tKey}" draggable="true" title="Drag to reorder tab"><span class="gm-drag-grip" aria-hidden="true">⋮⋮</span>${def.html}</button>`;
                })
                .join("");
            })()}
          </div>

          <div class="gm-dash-tab-body">
            ${tab === "chaos" ? chaosObjectivesHtml : ""}
            ${tab === "anomaly" ? anomalySectionHtml : ""}
            ${tab === "briefing" ? briefingSectionHtml : ""}
            ${tab === "fallout" ? missionFalloutRewardsHtml : ""}
          </div>
        </div>
      `;
    }

    // Bind Mission switcher & add/delete
    container.querySelectorAll("[data-select-mission]").forEach((btn) => {
      btn.addEventListener("click", () => {
        gmDashboardState.activeMissionId = btn.dataset.selectMission;
        renderGmDashboard();
        scheduleGmDashboardSave(true);
      });
    });
    const btnAddMis = document.getElementById("btnAddMission");
    if (btnAddMis) {
      btnAddMis.addEventListener("click", () => {
        const nextNum = gmDashboardState.missions.length + 1;
        const created = createDefaultMission(nextNum);
        gmDashboardState.missions.push(created);
        gmDashboardState.activeMissionId = created.id;
        gmDashActiveTab = (gmDashboardState.missionTabOrder && gmDashboardState.missionTabOrder[0]) || "chaos";
        renderGmDashboard();
        scheduleGmDashboardSave(true);
        showToast(`Created ${created.name} (isolated from previous Missions).`);
      });
    }
    const btnDelMis = document.getElementById("btnDeleteMission");
    if (btnDelMis) {
      btnDelMis.addEventListener("click", () => {
        if (gmDashboardState.missions.length <= 1) return;
        if (!confirm(`Delete "${m.caseTitle.trim() || m.name}"? Carryover Branch Loose Ends & Weather Events will remain.`)) return;
        gmDashboardState.missions = gmDashboardState.missions.filter((x) => x.id !== m.id);
        gmDashboardState.activeMissionId = gmDashboardState.missions[0].id;
        renderGmDashboard();
        scheduleGmDashboardSave(true);
        showToast("Mission deleted.");
      });
    }

    const updateChaosPoolInPlace = (nextVal) => {
      m.chaosPool = Math.max(0, Math.min(999, nextVal));
      const inp = document.getElementById("dashChaosInput");
      if (inp) inp.value = String(m.chaosPool);
      const mini = container.querySelector(`.gm-mission-pill[data-select-mission="${m.id}"] .gm-mission-mini-chaos`);
      if (mini) mini.textContent = `${m.chaosPool}⚡`;
      scheduleGmDashboardSave(true);
    };

    const btnJumpUnr = document.getElementById("btnJumpToUnraveling");
    if (btnJumpUnr) {
      btnJumpUnr.addEventListener("click", () => {
        gmWorkspaceMode = "unraveling";
        renderGmDashboard();
      });
    }
    const btnApplyStartChaos = document.getElementById("btnApplyBranchStartingChaos");
    if (btnApplyStartChaos) {
      btnApplyStartChaos.addEventListener("click", () => {
        updateChaosPoolInPlace(startingChaosNum);
        showToast(`Set Mission Chaos Pool to Branch Starting Chaos (${startingChaosNum}).`);
      });
    }

    // Jump from Campaign Loose Ends Origin Ledger straight to that Mission's Fallout tab
    container.querySelectorAll("[data-jump-mission-le]").forEach((btn) => {
      btn.addEventListener("click", () => {
        gmDashboardState.activeMissionId = btn.dataset.jumpMissionLe;
        gmWorkspaceMode = "missions";
        gmDashActiveTab = "fallout";
        renderGmDashboard();
        scheduleGmDashboardSave(true);
      });
    });

    // Bind Grant to Agent buttons
    container.querySelectorAll("[data-grant-kind]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const kind = btn.dataset.grantKind;
        const idx = parseInt(btn.dataset.grantIdx, 10);
        const sel = container.querySelector(`[data-grant-select="${kind}-${idx}"]`);
        const charId = sel ? sel.value : "";
        const item = kind === "requisition" ? m.vaultRequisitions[idx] : m.missionAbilities[idx];
        if (!item) return;
        await grantMissionRewardToAgent(charId, kind, item);
      });
    });

    // Bind Sub-Tab switches & drag-and-drop reordering
    container.querySelectorAll("[data-gm-dash-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (Date.now() < gmDragSuppressClickUntil) return;
        gmDashActiveTab = btn.dataset.gmDashTab;
        renderGmDashboard();
      });
    });
    const subTabsBar = document.getElementById("gmMissionSubTabsBar");
    if (subTabsBar) {
      bindDraggableTabBar(
        subTabsBar,
        "[data-gm-dash-tab]",
        (el) => el.dataset.gmDashTab,
        DEFAULT_GM_MISSION_TAB_ORDER,
        () => gmDashboardState.missionTabOrder || DEFAULT_GM_MISSION_TAB_ORDER,
        (nextOrder) => {
          gmDashboardState.missionTabOrder = nextOrder;
          setStoredGmTabOrder("mission", nextOrder);
          scheduleGmDashboardSave(true);
        }
      );
    }

    // Bind Mission Loose Ends Sync -> Branch Loose Ends
    container.querySelectorAll("[data-mle-sync]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.mleSync, 10);
        const item = m.missionLooseEnds[idx];
        if (!item) return;
        const cnt = Math.max(0, parseInt(item.count, 10) || 0);
        if (item.syncedToBranch) {
          const prevAmt = Math.max(0, parseInt(item.syncedAmount, 10) || cnt);
          gmDashboardState.branchLooseEnds = Math.max(0, (gmDashboardState.branchLooseEnds || 0) - prevAmt);
          item.syncedToBranch = false;
          item.syncedAmount = 0;
          showToast(`Removed +${prevAmt} from Branch Loose Ends.`);
        } else if (!item.mitigated && cnt > 0) {
          gmDashboardState.branchLooseEnds = Math.min(999, (gmDashboardState.branchLooseEnds || 0) + cnt);
          item.syncedToBranch = true;
          item.syncedAmount = cnt;
          showToast(`Synced +${cnt} Loose End(s) to persistent Branch Total.`);
        }
        renderGmDashboard();
        scheduleGmDashboardSave(true);
      });
    });

    // Bind Branch Loose Ends & Weather Events controls (in-place update — no screen flash)
    const setBranchLooseEnds = (nextVal) => {
      const clamped = Math.max(0, Math.min(999, nextVal));
      gmDashboardState.branchLooseEnds = clamped;
      const bleEl = document.getElementById("dashBranchLooseEndsInput");
      if (bleEl) bleEl.value = String(clamped);
      const modePill = document.getElementById("gmModeLooseEndsCount");
      if (modePill) modePill.textContent = String(clamped);

      let tierIdx = 0;
      tiers.forEach((t, i) => {
        if (clamped >= t.min) tierIdx = i;
      });
      const tierObj = tiers[tierIdx] || { min: 0, chaos: "0", weather: "0", restriction: "" };
      const startEl = document.getElementById("unrStartingChaosVal");
      const weValEl = document.getElementById("unrWeatherEventsVal");
      const tierEl = document.getElementById("unrThresholdTierVal");
      const fillEl = document.getElementById("unrMeterFill");
      const restListEl = document.getElementById("unrActiveRestrictionsList");
      if (startEl) startEl.textContent = tierObj.chaos;
      if (weValEl) weValEl.textContent = tierObj.weather;
      if (tierEl) tierEl.textContent = `${tierObj.min}+ / 77`;
      if (fillEl) fillEl.style.width = `${Math.min(100, Math.round((clamped / 77) * 100))}%`;
      if (restListEl) {
        const activeRest = tiers.slice(0, tierIdx + 1).filter((t) => t.restriction && t.restriction !== "—");
        restListEl.innerHTML = activeRest.length
          ? `<ul class="unr-restriction-list">${activeRest.map((t) => `<li><strong>${t.min}+ LE:</strong> ${escapeHtml(t.restriction)}</li>`).join("")}</ul>`
          : `<p class="muted" style="font-size:12.5px">No Branch Restrictions active yet below 7 Loose Ends.</p>`;
      }
      container.querySelectorAll(".unr-table tbody tr").forEach((tr, idx) => {
        tr.classList.toggle("is-current-tier", idx === tierIdx);
        tr.classList.toggle("is-active-tier", idx < tierIdx);
      });
      scheduleGmDashboardSave(true);
    };
    const bleInput = document.getElementById("dashBranchLooseEndsInput");
    if (bleInput) {
      bleInput.addEventListener("change", () => {
        const v = parseInt(bleInput.value, 10);
        setBranchLooseEnds(Number.isFinite(v) && v >= 0 ? v : 0);
      });
    }
    container.querySelectorAll("[data-ble-delta]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const delta = parseInt(btn.dataset.bleDelta, 10) || 0;
        setBranchLooseEnds((gmDashboardState.branchLooseEnds || 0) + delta);
      });
    });
    container.querySelectorAll("[data-we-stage]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const num = String(btn.dataset.weNum);
        const stage = parseInt(btn.dataset.weStage, 10) || 0;
        gmDashboardState.weatherStages[num] = stage;
        if (gmWeatherFilter === "active") {
          renderGmDashboard();
        } else {
          const card = btn.closest(".unr-we-card");
          if (card) {
            card.classList.toggle("is-active-we", stage > 0);
            card.querySelectorAll("[data-we-stage]").forEach((b) => {
              b.classList.toggle("is-on", parseInt(b.dataset.weStage, 10) === stage);
            });
            card.querySelectorAll(".unr-we-stage").forEach((row, idx) => {
              row.classList.toggle("is-current", idx + 1 === stage);
            });
          }
          const activeBtn = document.getElementById("btnWeatherActiveFilter");
          if (activeBtn) {
            const cnt = (DATA.WEATHER_EVENTS || []).filter((we) => (gmDashboardState.weatherStages[String(we.num)] || 0) > 0).length;
            activeBtn.textContent = `Active (${cnt})`;
          }
        }
        scheduleGmDashboardSave(true);
      });
    });
    container.querySelectorAll("[data-we-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        gmWeatherFilter = btn.dataset.weFilter;
        renderGmDashboard();
      });
    });

    // Bind Chaos Pool buttons (per-mission, in-place — zero flash!)
    container.querySelectorAll("[data-spend-chaos]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const amt = parseInt(btn.dataset.spendChaos, 10) || 0;
        if (amt > 0) {
          updateChaosPoolInPlace((m.chaosPool || 0) - amt);
          showToast(`Spent ${amt} Chaos from Mission Chaos Pool.`);
        }
      });
    });
    const chaosInput = document.getElementById("dashChaosInput");
    if (chaosInput) {
      chaosInput.addEventListener("input", () => {
        const val = parseInt(chaosInput.value, 10);
        m.chaosPool = Number.isFinite(val) && val >= 0 ? Math.min(999, val) : 0;
        const activeMini = container.querySelector(`.gm-mission-pill[data-select-mission="${m.id}"] .gm-mission-mini-chaos`);
        if (activeMini) activeMini.textContent = `${m.chaosPool}⚡`;
        scheduleGmDashboardSave(false);
      });
    }
    const decBtn = document.getElementById("btnChaosDec");
    const incBtn = document.getElementById("btnChaosInc");
    const plus3Btn = document.getElementById("btnChaosPlus3");
    const resetBtn = document.getElementById("btnChaosReset");
    if (decBtn) decBtn.addEventListener("click", () => updateChaosPoolInPlace((m.chaosPool || 0) - 1));
    if (incBtn) incBtn.addEventListener("click", () => updateChaosPoolInPlace((m.chaosPool || 0) + 1));
    if (plus3Btn) plus3Btn.addEventListener("click", () => updateChaosPoolInPlace((m.chaosPool || 0) + 3));
    if (resetBtn) resetBtn.addEventListener("click", () => updateChaosPoolInPlace(0));

    // Re-render Chaos Effects on cost blur so the Spend button updates immediately
    container.querySelectorAll(".gm-ce-cost-input").forEach((el) => {
      el.addEventListener("change", () => {
        renderGmDashboard();
      });
    });

    // Helper: looseEnds belongs to the Game; all other arrays belong to the active Mission
    const getListOwner = (key) => (key === "looseEnds" ? gmDashboardState : m);

    // Bind Add item buttons
    const bindAdd = (id, key, makeTemplate) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener("click", () => {
        getListOwner(key)[key].push(makeTemplate());
        renderGmDashboard();
        scheduleGmDashboardSave(true);
      });
    };
    bindAdd("btnDashAddOptObj", "optionalObjectives", () => ({ text: "", reward: "", done: false }));
    bindAdd("btnDashAddChaosEffect", "chaosEffects", () => ({ cost: "", name: "", effect: "", introduced: false }));
    bindAdd("btnDashAddVaultReq", "vaultRequisitions", () => ({ name: "", cost: "", effect: "" }));
    bindAdd("btnDashAddAbility", "missionAbilities", () => ({ name: "", triggerQuality: "", success: "", bonusCondition: "", bonus: "", failure: "" }));
    bindAdd("btnDashAddLooseEnd", "looseEnds", () => ({ title: "", detail: "", resolved: false }));
    bindAdd("btnDashAddMissionLE", "missionLooseEnds", () => ({
      id: nextClientId("mle"),
      title: "",
      count: 1,
      detail: "",
      mitigated: false,
      syncedToBranch: false,
      syncedAmount: 0
    }));
    bindAdd("btnDashAddLoc", "locationsNpcs", () => ({ name: "", role: "", notes: "" }));

    // Bind scalar fields (mutate active mission in place without wiping DOM focus)
    container.querySelectorAll("[data-dash-field]").forEach((el) => {
      const evt = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evt, () => {
        m[el.dataset.dashField] = el.value;
        if (el.dataset.dashField === "caseTitle") {
          const activePill = container.querySelector(`.gm-mission-pill[data-select-mission="${m.id}"] span:nth-child(2)`);
          if (activePill) activePill.textContent = el.value.trim() || m.name;
        }
        scheduleGmDashboardSave(evt === "change");
      });
    });

    // Bind array fields
    container.querySelectorAll("[data-dash-arr]").forEach((el) => {
      const isCheck = el.type === "checkbox";
      const isNum = el.type === "number";
      const evt = isCheck || el.tagName === "SELECT" || isNum ? "change" : "input";
      el.addEventListener(evt, () => {
        const listName = el.dataset.dashArr;
        const list = getListOwner(listName)[listName];
        const idx = parseInt(el.dataset.idx, 10);
        if (!list || !list[idx]) return;
        const key = el.dataset.key;
        if (isCheck) {
          list[idx][key] = el.checked;
          if (listName === "missionLooseEnds" && key === "mitigated" && el.checked && list[idx].syncedToBranch) {
            const prevAmt = Math.max(0, parseInt(list[idx].syncedAmount, 10) || parseInt(list[idx].count, 10) || 0);
            gmDashboardState.branchLooseEnds = Math.max(0, (gmDashboardState.branchLooseEnds || 0) - prevAmt);
            list[idx].syncedToBranch = false;
            list[idx].syncedAmount = 0;
          }
        } else if (isNum) {
          const nextNum = Math.max(0, parseInt(el.value, 10) || 0);
          list[idx][key] = nextNum;
          if (listName === "missionLooseEnds" && key === "count" && list[idx].syncedToBranch) {
            const prevAmt = Math.max(0, parseInt(list[idx].syncedAmount, 10) || 0);
            gmDashboardState.branchLooseEnds = Math.max(0, Math.min(999, (gmDashboardState.branchLooseEnds || 0) - prevAmt + nextNum));
            list[idx].syncedAmount = nextNum;
          }
        } else {
          list[idx][key] = el.value;
        }
        if (isCheck || el.tagName === "SELECT" || isNum) {
          renderGmDashboard();
          scheduleGmDashboardSave(true);
        } else {
          scheduleGmDashboardSave(false);
        }
      });
    });

    // Bind remove buttons
    container.querySelectorAll("[data-dash-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const listName = btn.dataset.dashRemove;
        const list = getListOwner(listName)[listName];
        const idx = parseInt(btn.dataset.idx, 10);
        if (list && idx >= 0 && idx < list.length) {
          if (listName === "missionLooseEnds" && list[idx].syncedToBranch) {
            const prevAmt = Math.max(0, parseInt(list[idx].syncedAmount, 10) || parseInt(list[idx].count, 10) || 0);
            gmDashboardState.branchLooseEnds = Math.max(0, (gmDashboardState.branchLooseEnds || 0) - prevAmt);
          }
          list.splice(idx, 1);
          renderGmDashboard();
          scheduleGmDashboardSave(true);
        }
      });
    });

    // Auto-expand expandable textareas on render & input
    const autoSizeTextarea = (ta) => {
      if (!ta) return;
      ta.style.height = "auto";
      ta.style.height = `${ta.scrollHeight}px`;
    };
    container.querySelectorAll(".gm-expand-ta").forEach((ta) => {
      autoSizeTextarea(ta);
      ta.addEventListener("input", () => autoSizeTextarea(ta));
    });

    applyRedThrees(container);
  }

  function renderGmLogsList() {
    const logEl = document.getElementById("gmActivityLog");
    if (!logEl || !activeGamePayload) return;
    const logs = activeGamePayload.logs || [];
    const charFilter = (document.getElementById("gmLogCharFilter") || {}).value || "all";
    const catFilter = (document.getElementById("gmLogCatFilter") || {}).value || "all";

    const filtered = logs.filter((entry) => {
      if (charFilter !== "all" && entry.characterId !== charFilter) return false;
      if (catFilter !== "all") {
        const hasCat =
          entry.category === catFilter ||
          (Array.isArray(entry.details) && entry.details.some((d) => d.category === catFilter));
        if (!hasCat) return false;
      }
      return true;
    });

    if (!filtered.length) {
      logEl.innerHTML = `<div class="muted" style="font-size:13px">No matching character changes logged yet. Edits appear here automatically as players or the GM update sheets.</div>`;
      return;
    }

    logEl.innerHTML = filtered
      .map((entry) => {
        const detailsHtml =
          Array.isArray(entry.details) && entry.details.length
            ? `<div class="gm-log-details">
                ${entry.details
                  .slice(0, 6)
                  .map(
                    (d) =>
                      `<div><strong>${escapeHtml(d.label)}:</strong> ${escapeHtml(d.before)} → <strong>${escapeHtml(d.after)}</strong></div>`
                  )
                  .join("")}
                ${entry.details.length > 6 ? `<div class="muted">+${entry.details.length - 6} additional fields</div>` : ""}
              </div>`
            : "";
        return `
          <div class="gm-log-entry gm-log-entry--${escapeHtml(entry.category)}">
            <div class="gm-log-top">
              <div>
                <strong>${escapeHtml(entry.characterName)}</strong>
                <span class="gm-log-cat">${escapeHtml(entry.category)}</span>
                <span class="muted" style="font-size:11px">by ${escapeHtml(entry.actorName)}${entry.actorRole === "gm" ? " (GM)" : ""}</span>
              </div>
              <span class="gm-log-time">${escapeHtml(formatRelativeTime(entry.createdAt))}</span>
            </div>
            <div class="gm-log-summary">${escapeHtml(entry.summary)}</div>
            ${detailsHtml}
          </div>
        `;
      })
      .join("");
  }

  async function enterGmInspect(charId, roster) {
    await flushGmDashboardSave();
    await loadCharacterIntoEditor(charId, { isGmInspect: true, gameRoster: roster });
    switchTab("sheet");
  }

  async function exitGmInspect() {
    await flushServerSave();
    inspectedCharacterId = null;
    inspectedMeta = null;
    gmEditEnabled = false;
    state = createDefaultState();
    updateDrawerAccountUi();
    renderAll();
    switchTab("games");
    if (activeGameId) await loadGameDetail(activeGameId, { silent: false });
  }

  function startPollingLoop() {
    stopPollingLoop();
    pollInterval = setInterval(async () => {
      if (document.hidden || !currentUser) return;
      if (activeTab === "games" && activeGameId) {
        await loadGameDetail(activeGameId, { silent: true });
      } else if (inspectedCharacterId && !dirtyPendingSync && !saveInFlight) {
        const activeEl = document.activeElement;
        if (activeEl && ["INPUT", "TEXTAREA", "SELECT"].includes(activeEl.tagName)) return;
        try {
          const res = await apiFetch(`/api/characters/${encodeURIComponent(inspectedCharacterId)}`);
          const ch = res.character;
          if (!inspectedMeta || ch.version !== inspectedMeta.version) {
            inspectedMeta = ch;
            const loaded = deepMerge(createDefaultState(), ch.state || {});
            state = loaded;
            lastSyncedSnapshot = JSON.parse(JSON.stringify(loaded));
            updateDrawerAccountUi();
            renderAll();
          }
        } catch (e) {
          // ignore transient poll error
        }
      } else if (activeCharacterId && !inspectedCharacterId && !dirtyPendingSync && !saveInFlight) {
        const activeEl = document.activeElement;
        if (activeEl && ["INPUT", "TEXTAREA", "SELECT"].includes(activeEl.tagName)) return;
        try {
          const res = await apiFetch(`/api/characters/${encodeURIComponent(activeCharacterId)}`);
          const ch = res.character;
          if (!activeCharacterMeta || ch.version !== activeCharacterMeta.version) {
            activeCharacterMeta = ch;
            const loaded = deepMerge(createDefaultState(), ch.state || {});
            state = loaded;
            lastSyncedSnapshot = JSON.parse(JSON.stringify(loaded));
            setSyncBadge("Synced");
            updateDrawerAccountUi();
            renderAll();
            showToast("Sheet updated by GM.");
          }
        } catch (e) {
          // ignore transient poll error
        }
      }
    }, 4000);
  }

  function stopPollingLoop() {
    if (pollInterval) {
      clearInterval(pollInterval);
      pollInterval = null;
    }
  }

  async function onAuthenticated(user) {
    currentUser = user;
    gmLobbyOpen = user.role === "gm";
    gmCreateFormOpen = false;
    gmWorkspaceMode = "missions";
    enterAuthenticatedWorkspace();
    await Promise.all([refreshCharactersList(), refreshGamesList()]);

    if (user.role === "gm") {
      inspectedCharacterId = null;
      inspectedMeta = null;
      activeCharacterId = null;
      activeCharacterMeta = null;
      state = createDefaultState();
      updateDrawerAccountUi();
      renderAll();
      switchTab("games");
      return;
    }

    const savedCharId = localStorage.getItem(`ta_active_char_${user.id}`);
    const match = myCharacters.find((c) => c.id === savedCharId) || myCharacters[0];
    if (match) {
      await loadCharacterIntoEditor(match.id);
      switchTab(state.arcLocked ? "sheet" : "builder");
    } else {
      await createCharacterOnServer(null, "builder");
    }
  }

  function initMultiUserEvents() {
    // Auth mode switching & submit
    const tabLogin = document.getElementById("authTabLogin");
    const tabReg = document.getElementById("authTabRegister");
    const dispWrap = document.getElementById("authDisplayNameWrap");
    const roleWrap = document.getElementById("authRoleWrap");
    const passInput = document.getElementById("authPassword");
    const submitBtn = document.getElementById("btnAuthSubmit");
    const errBox = document.getElementById("authError");
    const authHeading = document.getElementById("authFormHeading");
    const authSub = document.getElementById("authFormSub");

    const setAuthMode = (mode) => {
      authMode = mode;
      const isReg = mode === "register";
      if (tabLogin) {
        tabLogin.classList.toggle("is-active", !isReg);
        tabLogin.setAttribute("aria-selected", String(!isReg));
      }
      if (tabReg) {
        tabReg.classList.toggle("is-active", isReg);
        tabReg.setAttribute("aria-selected", String(isReg));
      }
      if (dispWrap) dispWrap.hidden = !isReg;
      if (roleWrap) roleWrap.hidden = !isReg;
      if (passInput) passInput.setAttribute("autocomplete", isReg ? "new-password" : "current-password");
      if (submitBtn) submitBtn.textContent = isReg ? "Create Account" : "Sign In to Terminal";
      if (authHeading) authHeading.textContent = isReg ? "Create Agency Account" : "Sign In to Terminal";
      if (authSub) {
        authSub.textContent = isReg
          ? "Register as a Field Agent or General Manager to save synchronized dossiers."
          : "Access your assigned Field Agent dossiers or General Manager Console.";
      }
      if (errBox) errBox.hidden = true;
    };

    if (tabLogin) tabLogin.addEventListener("click", () => setAuthMode("login"));
    if (tabReg) tabReg.addEventListener("click", () => setAuthMode("register"));

    const authForm = document.getElementById("authForm");
    if (authForm) {
      authForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (errBox) errBox.hidden = true;
        const username = document.getElementById("authUsername").value.trim();
        const password = document.getElementById("authPassword").value;
        const displayName = document.getElementById("authDisplayName").value.trim();
        const roleInput = document.querySelector('input[name="authRole"]:checked');
        const role = roleInput ? roleInput.value : "player";
        try {
          const endpoint = authMode === "register" ? "/api/auth/register" : "/api/auth/login";
          const body = authMode === "register" ? { username, displayName, password, role } : { username, password };
          const res = await apiFetch(endpoint, { method: "POST", body: JSON.stringify(body) });
          await onAuthenticated(res.user);
        } catch (err) {
          if (errBox) {
            errBox.textContent = err.message || "Authentication failed.";
            errBox.hidden = false;
          }
        }
      });
    }

    const btnLogout = document.getElementById("btnLogout");
    if (btnLogout) {
      btnLogout.addEventListener("click", async () => {
        await flushServerSave();
        await flushGmDashboardSave();
        await apiFetch("/api/auth/logout", { method: "POST", body: "{}" }).catch(() => {});
        showAuthScreen();
      });
    }

    // Characters actions
    const btnCreateChar = document.getElementById("btnCreateCharacter");
    if (btnCreateChar) {
      btnCreateChar.addEventListener("click", () => createCharacterOnServer(null, "builder"));
    }

    // Player join game by code
    const btnJoinByCode = document.getElementById("btnJoinGameByCode");
    if (btnJoinByCode) {
      btnJoinByCode.addEventListener("click", async () => {
        const charId = document.getElementById("joinGameCharSelect").value;
        const code = document.getElementById("joinGameCodeInput").value.trim().toUpperCase();
        if (!charId) return showToast("Create or select a character first.");
        if (!code) return showToast("Enter a Game Code.");
        try {
          await apiFetch(`/api/characters/${encodeURIComponent(charId)}/game`, {
            method: "POST",
            body: JSON.stringify({ inviteCode: code })
          });
          document.getElementById("joinGameCodeInput").value = "";
          await refreshCharactersList();
          await refreshGamesList();
          showToast("Character joined game!");
        } catch (err) {
          showToast(err.message || "Could not join game.");
        }
      });
    }

    // GM Campaign Hub toggle, back & workspace mode controls
    const btnToggleCreate = document.getElementById("btnToggleCreateGameForm");
    const btnCancelCreate = document.getElementById("btnCancelCreateGame");
    if (btnToggleCreate) {
      btnToggleCreate.addEventListener("click", () => {
        gmCreateFormOpen = true;
        renderGamesControls();
        const nameInp = document.getElementById("gameNameInput");
        if (nameInp) nameInp.focus();
      });
    }
    if (btnCancelCreate) {
      btnCancelCreate.addEventListener("click", () => {
        gmCreateFormOpen = false;
        renderGamesControls();
      });
    }

    const btnBackLobby = document.getElementById("btnBackToGamesLobby");
    if (btnBackLobby) {
      btnBackLobby.addEventListener("click", async () => {
        await flushGmDashboardSave();
        gmLobbyOpen = true;
        gmCreateFormOpen = false;
        await refreshGamesList();
      });
    }

    const gmModeBarEl = document.getElementById("gmWorkspaceModeBar");
    if (gmModeBarEl) {
      bindDraggableTabBar(
        gmModeBarEl,
        "[data-gm-mode]",
        (el) => el.dataset.gmMode,
        DEFAULT_GM_MODE_ORDER,
        () => (gmDashboardState && gmDashboardState.modeTabOrder) || getStoredGmTabOrder("mode", DEFAULT_GM_MODE_ORDER),
        (nextOrder) => {
          setStoredGmTabOrder("mode", nextOrder);
          if (gmDashboardState) {
            gmDashboardState.modeTabOrder = nextOrder;
            scheduleGmDashboardSave(true);
          }
        }
      );
    }

    document.querySelectorAll("#gmWorkspaceModeBar [data-gm-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (Date.now() < gmDragSuppressClickUntil) return;
        gmWorkspaceMode = btn.dataset.gmMode;
        if (gmWorkspaceMode !== "agents") {
          renderGmDashboard();
        } else {
          syncGmWorkspaceModeUi(true);
        }
      });
    });

    // GM Master Playwalled Archive Search & Code Jump
    const gmPwInput = document.getElementById("gmPwSearchInput");
    const gmPwJumpBtn = document.getElementById("btnGmPwJump");
    const gmPwClearBtn = document.getElementById("btnGmPwClear");
    if (gmPwJumpBtn && gmPwInput) {
      gmPwJumpBtn.addEventListener("click", () => {
        const val = gmPwInput.value.trim();
        if (!val) {
          gmPwQuery = "";
          gmPwJumpHighlightCode = null;
          renderGmPlaywallArchive();
          return;
        }
        jumpToGmPlaywallCode(val);
      });
    }
    if (gmPwInput) {
      gmPwInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const val = gmPwInput.value.trim();
          if (val) jumpToGmPlaywallCode(val);
        }
      });
      gmPwInput.addEventListener("input", () => {
        gmPwQuery = gmPwInput.value.trim();
        gmPwJumpHighlightCode = null;
        renderGmPlaywallArchive();
      });
    }
    if (gmPwClearBtn) {
      gmPwClearBtn.addEventListener("click", () => {
        if (gmPwInput) gmPwInput.value = "";
        gmPwQuery = "";
        gmPwCategory = "all";
        gmPwLetter = "A";
        gmPwJumpHighlightCode = null;
        renderGmPlaywallArchive();
      });
    }

    // GM create game
    const btnCreateGame = document.getElementById("btnCreateGame");
    if (btnCreateGame) {
      btnCreateGame.addEventListener("click", async () => {
        const name = document.getElementById("gameNameInput").value.trim();
        const description = document.getElementById("gameDescInput").value.trim();
        if (!name) return showToast("Enter a Game Name.");
        try {
          const res = await apiFetch("/api/games", {
            method: "POST",
            body: JSON.stringify({ name, description })
          });
          document.getElementById("gameNameInput").value = "";
          document.getElementById("gameDescInput").value = "";
          activeGameId = res.game.id;
          gmLobbyOpen = false;
          gmCreateFormOpen = false;
          gmWorkspaceMode = "missions";
          renderedDashboardGameId = null;
          await refreshGamesList();
          showToast(`Created game "${res.game.name}" (${res.game.inviteCode})`);
        } catch (err) {
          showToast(err.message || "Could not create game.");
        }
      });
    }

    const btnRefreshGame = document.getElementById("btnRefreshGame");
    if (btnRefreshGame) {
      btnRefreshGame.addEventListener("click", () => loadGameDetail(activeGameId));
    }

    // Close Campaign Hub 3-dots menus when clicking anywhere else
    document.addEventListener("click", () => {
      document.querySelectorAll(".gm-card-menu-pop").forEach((pop) => {
        pop.hidden = true;
      });
      document.querySelectorAll("[data-gm-card-dots]").forEach((btn) => {
        btn.setAttribute("aria-expanded", "false");
      });
    });

    const logCharFilter = document.getElementById("gmLogCharFilter");
    const logCatFilter = document.getElementById("gmLogCatFilter");
    if (logCharFilter) logCharFilter.addEventListener("change", renderGmLogsList);
    if (logCatFilter) logCatFilter.addEventListener("change", renderGmLogsList);

    // GM Control bar controls
    const gmSwitcher = document.getElementById("gmInspectSwitcher");
    if (gmSwitcher) {
      gmSwitcher.addEventListener("change", async () => {
        const cid = gmSwitcher.value;
        if (cid) await enterGmInspect(cid);
      });
    }
    const btnExitInspect = document.getElementById("btnExitGmInspect");
    if (btnExitInspect) btnExitInspect.addEventListener("click", exitGmInspect);

    // Offline flush & online sync recovery
    window.addEventListener("online", () => {
      if (dirtyPendingSync) flushServerSave();
      if (gmDashboardSaveTimer) flushGmDashboardSave();
    });
    window.addEventListener("pagehide", () => {
      flushServerSave();
      flushGmDashboardSave();
    });
  }

  function applyRedThrees(rootEl) {
    if (!rootEl) return;
    const skipTags = new Set(["SCRIPT", "STYLE", "INPUT", "TEXTAREA", "SELECT", "OPTION", "SVG"]);
    const skipClosest =
      "svg, .num-three, .assessment-panel, .status-progress, .qa-row, .ability-quality-pill, .ability-qa-count, .conn-track-wrap, .custom-tracks-list, .custom-tallies-grid, .wlb-box, .table-opt-btn, .gm-chaos-bar, .unr-stat-pill, .unr-we-num, .gm-mission-pill, .gm-mode-pill, .invite-code-pill, .gm-le-count-wrap, .unr-meter-labels, .pw-code-badge";
    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || node.nodeValue.indexOf("3") === -1) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p || skipTags.has(p.tagName) || p.closest(skipClosest)) return NodeFilter.FILTER_REJECT;
        return /\b3(?=(?:s|rd)?\b)/.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const targets = [];
    while (walker.nextNode()) targets.push(walker.currentNode);
    targets.forEach((textNode) => {
      const frag = document.createDocumentFragment();
      const parts = textNode.nodeValue.split(/(\b3(?=(?:s|rd)?\b))/g);
      parts.forEach((part) => {
        if (part === "3") {
          const span = document.createElement("span");
          span.className = "num-three";
          span.textContent = "3";
          frag.appendChild(span);
        } else if (part) {
          frag.appendChild(document.createTextNode(part));
        }
      });
      if (textNode.parentNode) textNode.parentNode.replaceChild(frag, textNode);
    });
  }

  function initRichTooltips() {
    let tipEl = document.getElementById("taRichTooltip");
    if (!tipEl) {
      tipEl = document.createElement("div");
      tipEl.id = "taRichTooltip";
      tipEl.className = "ta-rich-tooltip";
      tipEl.setAttribute("role", "tooltip");
      tipEl.setAttribute("aria-hidden", "true");
      document.body.appendChild(tipEl);
    }

    let currentTrigger = null;
    let showTimer = null;

    const buildTooltipHtml = (el) => {
      if (el.dataset.tipQuality) {
        const q = el.dataset.tipQuality;
        const desc = (DATA.QUALITY_DESCRIPTIONS && DATA.QUALITY_DESCRIPTIONS[q]) || "";
        if (!desc) return "";
        return `
          <div class="tip-head tip-head--c">
            <span class="tip-title">${escapeHtml(q)}</span>
            <span class="tip-badge">Quality</span>
          </div>
          <p class="tip-body">${escapeHtml(desc)}</p>
        `;
      }
      if (el.dataset.tipAbility) {
        const [aId, idxStr] = el.dataset.tipAbility.split(":");
        const a = DATA.ANOMALIES[aId];
        const ab = a && a.abilities[parseInt(idxStr, 10)];
        if (!ab) return "";
        return `
          <div class="tip-head tip-head--a">
            <span class="tip-title">${escapeHtml(ab.name)}</span>
            <span class="tip-badge">${escapeHtml(ab.quality)}</span>
          </div>
          <p class="tip-body">${escapeHtml(ab.trigger)}</p>
          <div class="tip-outcomes">
            <div><strong class="tip-ok">✓ Success:</strong> ${escapeHtml(ab.success)}</div>
            <div><strong class="tip-bonus">★ ${escapeHtml(ab.bonusCondition || "Bonus")}:</strong> ${escapeHtml(ab.bonus)}</div>
            <div><strong class="tip-fail">✕ Failure:</strong> ${escapeHtml(ab.failure)}</div>
          </div>
        `;
      }
      if (el.dataset.tipReality) {
        const [rId, kind] = el.dataset.tipReality.split(":");
        const r = DATA.REALITIES[rId];
        if (!r) return "";
        if (kind === "trigger") {
          return `
            <div class="tip-head tip-head--r">
              <span class="tip-title">${escapeHtml(r.triggerTitle)}</span>
              <span class="tip-badge tip-badge--r">Reality Trigger</span>
            </div>
            <p class="tip-body">${escapeHtml(r.triggerText.split("\n\n")[0])}</p>
          `;
        }
        if (kind === "release") {
          return `
            <div class="tip-head tip-head--r">
              <span class="tip-title">${escapeHtml(r.burnoutTitle)}</span>
              <span class="tip-badge tip-badge--r">Burnout Release</span>
            </div>
            <p class="tip-body">${escapeHtml(r.burnoutText)}</p>
          `;
        }
      }
      if (el.dataset.tipComp) {
        const [cId, kind] = el.dataset.tipComp.split(":");
        const c = DATA.COMPETENCIES[cId];
        if (!c) return "";
        if (kind === "prime") {
          const body =
            c.primeDirectiveOptions.length > 1
              ? c.primeDirectiveOptions.map((o) => `<div>• ${escapeHtml(o)}</div>`).join("")
              : `<p class="tip-body">${escapeHtml(c.primeDirectiveOptions[0])}</p>`;
          return `
            <div class="tip-head tip-head--c">
              <span class="tip-title">Prime Directive</span>
              <span class="tip-badge">${escapeHtml(c.name)}</span>
            </div>
            ${body}
          `;
        }
        if (kind === "behaviors") {
          return `
            <div class="tip-head tip-head--c">
              <span class="tip-title">Sanctioned Behaviors</span>
              <span class="tip-badge">${escapeHtml(c.name)}</span>
            </div>
            <div class="tip-list">${c.sanctionedBehaviors.map((b) => `<div>▸ ${escapeHtml(b)}</div>`).join("")}</div>
          `;
        }
        if (kind === "req") {
          return `
            <div class="tip-head tip-head--c">
              <span class="tip-title">${escapeHtml(c.initialRequisition.name)}</span>
              <span class="tip-badge">Initial Requisition</span>
            </div>
            <p class="tip-body">${escapeHtml(c.initialRequisition.effect)}</p>
          `;
        }
      }
      return "";
    };

    const positionTooltip = (anchor) => {
      const rect = anchor.getBoundingClientRect();
      const tipRect = tipEl.getBoundingClientRect();
      const pad = 12;
      let left = rect.left + rect.width / 2 - tipRect.width / 2;
      left = Math.max(pad, Math.min(window.innerWidth - tipRect.width - pad, left));
      let top = rect.top - tipRect.height - 10;
      if (top < pad) {
        top = rect.bottom + 10;
      }
      if (top + tipRect.height > window.innerHeight - pad) {
        top = Math.max(pad, window.innerHeight - tipRect.height - pad);
      }
      tipEl.style.left = `${Math.round(left)}px`;
      tipEl.style.top = `${Math.round(top)}px`;
    };

    const showFor = (el) => {
      if (showTimer) clearTimeout(showTimer);
      showTimer = setTimeout(() => {
        const html = buildTooltipHtml(el);
        if (!html) return;
        currentTrigger = el;
        tipEl.innerHTML = html;
        applyRedThrees(tipEl);
        positionTooltip(el);
        tipEl.setAttribute("aria-hidden", "false");
        tipEl.classList.add("is-visible");
      }, 65);
    };

    const hide = () => {
      if (showTimer) {
        clearTimeout(showTimer);
        showTimer = null;
      }
      currentTrigger = null;
      tipEl.classList.remove("is-visible");
      tipEl.setAttribute("aria-hidden", "true");
    };

    const TIP_SELECTOR = "[data-tip-quality], [data-tip-ability], [data-tip-reality], [data-tip-comp]";

    document.addEventListener("mouseover", (e) => {
      const hit = e.target && e.target.closest ? e.target.closest(TIP_SELECTOR) : null;
      if (!hit) {
        if (currentTrigger) hide();
        return;
      }
      if (hit !== currentTrigger) showFor(hit);
    });

    document.addEventListener("mouseout", (e) => {
      if (!currentTrigger) return;
      const next = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest(TIP_SELECTOR) : null;
      if (!next) hide();
    });

    document.addEventListener("focusin", (e) => {
      const hit = e.target && e.target.closest ? e.target.closest(TIP_SELECTOR) : null;
      if (hit) showFor(hit);
    });

    document.addEventListener("focusout", () => {
      if (currentTrigger) hide();
    });

    window.addEventListener("scroll", hide, true);
  }

  async function bootstrapApp() {
    registerPwaSupport();
    initMultiUserEvents();
    initGlobalEvents();
    initRichTooltips();
    try {
      const res = await apiFetch("/api/auth/me");
      await onAuthenticated(res.user);
    } catch (e) {
      showAuthScreen();
    }
  }

  /* --------------------------------------------------------------------------
     MASTER RENDER & INIT
     -------------------------------------------------------------------------- */
  function renderAll() {
    renderStatusAndTopbar();
    renderBuilder();
    renderPage1();
    renderWLB();
    renderAbilities();
    renderPlaywall();
    renderRelationships();
    renderRequisitions();
    renderNotes();
    renderPrintDossier();
    applyRedThrees(document.getElementById("tab-builder"));
    applyRedThrees(document.getElementById("tab-sheet"));
    applyRedThrees(document.getElementById("tab-references"));
  }

  bootstrapApp();
})();
