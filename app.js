/**
 * 《绘画×西方服装×游戏化叙事：巴斯尔时期的舞会抉择》
 * 交互引擎：所点即所见实时换装（即时立绘切换 + 面料釉变与织纹 + 裁缝粉笔局部高亮
 *          + 20款铜版线稿图鉴 + 五件套托盘）+ 骨架对比拉帘 + 2.2x 放大镜 + 双开丝绒帷幕
 */

(function () {
  "use strict";

  const DATA = window.GAME_DATA;
  const ROMAN_NUMS = ["I", "II", "III", "IV", "V"];
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================================================
     1. 20 款专属 19 世纪铜版线稿矢量插画（每款服饰独一无二）
     ======================================================================== */
  const ENGRAVING_SVGS = {
    // 上衣 4 款
    top_highneck: `<svg class="option-engraving-svg" viewBox="0 0 36 44"><path d="M14 5h8v4h-8z"/><path d="M14 9L8 13l-2 13 4 1 2-9v16l6 4 6-4V18l2 9 4-1-2-13-6-4"/><path d="M18 9v27M15 15h6M15 21h6"/></svg>`,
    top_puff: `<svg class="option-engraving-svg" viewBox="0 0 36 44"><path d="M13 8c2 2 8 2 10 0"/><path d="M13 8C7 9 4 15 6 20l5-1 1 15 6 4 6-4 1-15 5 1c2-5-1-11-7-12"/><path d="M13 21c3 2 7 2 10 0M18 11v26"/></svg>`,
    top_mutton: `<svg class="option-engraving-svg" viewBox="0 0 36 44"><path d="M14 6h8v3h-8z"/><path d="M14 9C5 8 2 16 5 22l3 9 3-1-1-8 2-4v16l6 4 6-4V18l2 4-1 8 3 1 3-9c3-6 0-14-9-13"/><path d="M18 9v27"/></svg>`,
    top_decollete: `<svg class="option-engraving-svg" viewBox="0 0 36 44"><path d="M7 13c4 5 18 5 22 0"/><path d="M7 13l-2 5 6 2 1 14 6 5 6-5 1-14 6-2-2-5"/><path d="M11 16c4 3 10 3 14 0M18 18v20"/></svg>`,

    // 裙装 4 款（清晰区分后翘廓形与拖尾长度！）
    skirt_day: `<svg class="option-engraving-svg" viewBox="0 0 36 44"><path d="M12 6h10"/><path d="M12 6l-4 28h18c3-7 5-17 3-23-1-3-4-5-7-5z"/><path d="M9 28c6 1 12 1 18-1M22 10c4 3 5 9 3 14"/><path d="M11 34l-1 5h4M18 34l1 5h4"/></svg>`,
    skirt_draped: `<svg class="option-engraving-svg" viewBox="0 0 36 44"><path d="M11 6h10"/><path d="M11 6L7 36h20c4-8 6-19 3-25-2-4-5-5-9-5z"/><path d="M9 17c7 5 14 3 20-3M8 25c8 4 15 2 20-3M8 32c7 2 14 2 19 0"/></svg>`,
    skirt_train: `<svg class="option-engraving-svg" viewBox="0 0 36 44"><path d="M9 6h10"/><path d="M9 6L5 37h29c-2-5-4-9-5-16-1-7-2-13-10-15z"/><path d="M19 8c7 3 9 10 10 18 1 5 3 8 5 11"/><path d="M7 22c7 3 14 1 19-4M6 31c8 2 16 1 24 2"/></svg>`,
    skirt_home: `<svg class="option-engraving-svg" viewBox="0 0 36 44"><path d="M12 7h12"/><path d="M12 7L9 37h18L24 7z"/><path d="M15 7v29M21 7v29M10 13h16"/></svg>`,

    // 外套 4 款
    outer_bustle_coat: `<svg class="option-engraving-svg" viewBox="0 0 36 44"><path d="M14 5h8v4h-8z"/><path d="M14 9l-6 4-2 15 4 1 2-10-1 17 7-3 7 4c3-5 3-12 0-18l2 10 4-1-2-15-7-4"/><path d="M18 9v24"/></svg>`,
    outer_capelet: `<svg class="option-engraving-svg" viewBox="0 0 36 44"><path d="M14 8h8"/><path d="M14 8C7 10 4 18 5 25c5-2 9-2 13 0 4-2 8-2 13 0 1-7-2-15-9-17z"/><path d="M18 8v17M9 21c5-2 13-2 18 0"/></svg>`,
    outer_lace_cardigan: `<svg class="option-engraving-svg" viewBox="0 0 36 44"><path d="M13 7l5 12 5-12"/><path d="M13 7L7 12l-2 13 5 1 2-8-1 16h14l-1-16 2 8 5-1-2-13-6-5"/><path d="M12 24h12M11 29h14" stroke-dasharray="1.5 1.5"/></svg>`,
    outer_none: `<svg class="option-engraving-svg" viewBox="0 0 36 44"><path d="M9 17c4 4 14 4 18 0"/><path d="M12 19l-1 15 7 4 7-4-1-15"/><path d="M14 10c2-2 6-2 8 0" stroke-dasharray="2 2"/><circle cx="18" cy="14" r="1.3"/></svg>`,

    // 配饰 4 款
    acc_day_parasol: `<svg class="option-engraving-svg" viewBox="0 0 36 44"><path d="M5 19C9 9 25 8 31 18c-4-2-9-2-13 0-4-2-9-2-13 1z"/><path d="M18 11v27c0 2-2 3-3 2"/><path d="M11 14c3 1 11 1 14 0"/></svg>`,
    acc_day_reticule: `<svg class="option-engraving-svg" viewBox="0 0 36 44"><path d="M13 14c0-5 10-5 10 0"/><path d="M10 17h16l3 15c0 4-5 6-11 6s-11-2-11-6l3-15z"/><path d="M10 20h16M15 26l3 4 3-4"/></svg>`,
    acc_ball_jewels: `<svg class="option-engraving-svg" viewBox="0 0 36 44"><path d="M9 11c4 6 14 6 18 0"/><circle cx="18" cy="17" r="2"/><path d="M18 5c3 0 6 2 7 6M18 5c0-2 3-3 5-1"/><path d="M10 24l-2 14h5l1-14zM26 24l2 14h-5l-1-14z"/></svg>`,
    acc_home_ribbon: `<svg class="option-engraving-svg" viewBox="0 0 36 44"><rect x="10" y="18" width="16" height="19"/><path d="M14 18v19M12 12c3-4 9-4 12 0M18 10l-4 5M18 10l4 5"/></svg>`
  };

  function getItemEngravingHtml(catId, item) {
    if (catId === "fabric") {
      return `<div class="option-engraving-box" style="padding:3px;"><span class="swatch-square ${item.swatchClass}" style="width:100%;height:100%;"></span></div>`;
    }
    const svg = ENGRAVING_SVGS[item.id] || ENGRAVING_SVGS.top_highneck;
    return `<div class="option-engraving-box">${svg}</div>`;
  }

  function getSmallLedgerIcon(catId, item) {
    if (catId === "fabric") {
      return `<span class="swatch-square ${item.swatchClass}" style="width:22px;height:22px;"></span>`;
    }
    const raw = ENGRAVING_SVGS[item.id] || ENGRAVING_SVGS.top_highneck;
    return raw.replace('class="option-engraving-svg"', 'class="ledger-slot-svg icon-svg"');
  }

  /* ========================================================================
     2. 裁缝粉笔实时部位高亮 SVG 生成（直击所换身体部位 + 动态巴斯尔弧线）
     ======================================================================== */
  function buildChalkSvg(categoryId, item) {
    if (categoryId === "top") {
      if (item.id === "top_decollete") {
        return `
          <path class="chalk-fill" d="M35 33 Q48 41 62 33 L59 54 L48 61 L38 54 Z"/>
          <path class="chalk-stroke" d="M32 32 Q48 42 64 32"/>
          <circle cx="48" cy="36" r="1.4" fill="#e4c686"/>
        `;
      }
      if (item.id === "top_mutton" || item.id === "top_puff") {
        return `
          <ellipse class="chalk-fill" cx="37" cy="40" rx="7" ry="9"/>
          <ellipse class="chalk-fill" cx="59" cy="40" rx="7" ry="9"/>
          <path class="chalk-stroke" d="M40 31 L56 31 L55 56 L47 61 L40 56 Z"/>
        `;
      }
      return `
        <path class="chalk-fill" d="M44 26 L54 26 L58 34 L55 57 L47 61 L40 57 L39 34 Z"/>
        <path class="chalk-stroke" d="M44 27 L54 27"/>
      `;
    }

    if (categoryId === "skirt") {
      const level = item.bustleLevel || 72;
      // 根据裙撑饱满度动态弯曲后臀弧线与拖尾！
      if (level >= 95) {
        return `
          <path class="chalk-fill" d="M56 56 C78 58 84 74 79 96 C83 108 93 114 95 118 L66 121 L54 88 Z"/>
          <path class="chalk-stroke" d="M56 56 C80 58 86 76 80 96 C84 108 94 114 96 119"/>
        `;
      }
      if (level >= 80) {
        return `
          <path class="chalk-fill" d="M56 57 C74 60 79 75 75 103 L56 105 Z"/>
          <path class="chalk-stroke" d="M56 57 C76 60 80 76 76 104"/>
          <path class="chalk-stroke" d="M33 106 Q53 110 75 104"/>
        `;
      }
      if (level >= 65) {
        return `
          <path class="chalk-fill" d="M56 58 C71 61 75 74 72 102 L56 104 Z"/>
          <path class="chalk-stroke" d="M56 58 C72 61 76 75 73 103"/>
          <path class="chalk-stroke" d="M35 104 Q52 106 71 103"/>
        `;
      }
      return `
        <path class="chalk-fill" d="M56 60 C64 65 67 84 66 106 L54 106 Z"/>
        <path class="chalk-stroke" d="M56 60 C65 65 68 85 67 106"/>
      `;
    }

    if (categoryId === "outer") {
      if (item.id === "outer_none") {
        return `<path class="chalk-stroke" d="M33 34 Q48 42 63 34 M35 45 L33 65 M61 45 L63 65"/>`;
      }
      if (item.id === "outer_capelet" || item.id === "outer_lace_cardigan") {
        return `<path class="chalk-fill" d="M34 32 Q48 27 62 32 L66 53 Q48 48 31 53 Z"/>`;
      }
      return `<path class="chalk-fill" d="M37 30 L59 30 L64 62 Q73 65 73 74 L56 76 L46 66 L36 74 Z"/>`;
    }

    if (categoryId === "accessory") {
      return `
        <circle class="chalk-stroke" cx="48" cy="17" r="10"/>
        <circle class="chalk-stroke" cx="35" cy="70" r="8"/>
        <circle class="chalk-stroke" cx="56" cy="74" r="9"/>
      `;
    }

    return `<rect class="chalk-stroke" x="28" y="28" width="48" height="86"/>`;
  }

  /* ========================================================================
     3. 离线古典沙龙音乐与交互音效引擎（MP3 循环 BGM 淡入淡出 + Web Audio 轻响）
     ======================================================================== */
  class SalonAudio {
    constructor() {
      this.enabled = false;
      this.userMutedExplicitly = false;
      this.ctx = null;
      this.bgmEl = null;
      this.targetVolume = 0.42;
      this.fadeTimer = null;
    }

    initBgm() {
      if (!this.bgmEl) {
        this.bgmEl = document.getElementById("salonBgm");
        if (this.bgmEl) {
          this.bgmEl.loop = true;
          this.bgmEl.volume = 0;
        }
      }
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    }

    fadeTo(targetVol, durationMs = 700, onComplete = null) {
      this.initBgm();
      if (!this.bgmEl) return;
      clearInterval(this.fadeTimer);
      const steps = 20;
      const interval = Math.max(16, Math.round(durationMs / steps));
      const startVol = this.bgmEl.volume;
      const delta = (targetVol - startVol) / steps;
      let count = 0;
      this.fadeTimer = setInterval(() => {
        count += 1;
        const next = Math.max(0, Math.min(1, startVol + delta * count));
        this.bgmEl.volume = next;
        if (count >= steps) {
          clearInterval(this.fadeTimer);
          this.bgmEl.volume = Math.max(0, Math.min(1, targetVol));
          if (onComplete) onComplete();
        }
      }, interval);
    }

    startBgm() {
      this.initBgm();
      this.enabled = true;
      this.ensureContext();
      if (this.bgmEl) {
        if (this.bgmEl.paused) {
          this.bgmEl.volume = 0;
          const p = this.bgmEl.play();
          if (p && typeof p.catch === "function") {
            p.catch(() => {
              // 移动端受策略限制被拦截时，同步回退按钮状态以免误导玩家
              this.enabled = false;
              this.syncUiButton();
            });
          }
        }
        this.fadeTo(this.targetVolume, 900);
      }
      this.syncUiButton();
    }

    pauseBgm() {
      this.initBgm();
      this.enabled = false;
      if (this.bgmEl && !this.bgmEl.paused) {
        this.fadeTo(0, 420, () => {
          if (!this.enabled && this.bgmEl) this.bgmEl.pause();
        });
      }
      this.syncUiButton();
    }

    autoStartOnStoryEnter() {
      if (this.userMutedExplicitly || this.enabled) return;
      this.startBgm();
    }

    syncUiButton() {
      const btn = document.getElementById("btnToggleAudio");
      const lbl = document.getElementById("audioBtnLabel");
      if (btn) btn.setAttribute("aria-pressed", String(this.enabled));
      if (lbl) lbl.textContent = this.enabled ? "音乐开" : "音乐关";
    }

    toggle() {
      if (this.enabled) {
        this.userMutedExplicitly = true;
        this.pauseBgm();
      } else {
        this.userMutedExplicitly = false;
        this.startBgm();
        this.playChime([523.25, 659.25, 783.99], 0.11);
      }
      return this.enabled;
    }

    playSelect() {
      if (!this.enabled) return;
      this.ensureContext();
      this.playTone(587.33, 0.08, "triangle", 0.035);
    }

    playCurtain() {
      if (!this.enabled) return;
      this.ensureContext();
      this.playChime([392.0, 493.88, 587.33, 783.99], 0.09);
    }

    playPerfect() {
      if (!this.enabled) return;
      this.ensureContext();
      this.playChime([523.25, 659.25, 783.99, 1046.5], 0.14);
    }

    playPartial() {
      if (!this.enabled) return;
      this.ensureContext();
      this.playChime([440, 554.37, 659.25], 0.14);
    }

    playWrong() {
      if (!this.enabled) return;
      this.ensureContext();
      this.playChime([392.0, 369.99, 329.63], 0.16);
    }

    playTone(freq, duration, type = "sine", gainVal = 0.045, delay = 0) {
      if (!this.ctx) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playChime(freqs, step = 0.11) {
      freqs.forEach((f, idx) => this.playTone(f, 0.42, "triangle", 0.042, idx * step));
    }
  }

  const audio = new SalonAudio();

  /* ========================================================================
     4. 主题双开丝绒宫廷帷幕丝滑转场器
     ======================================================================== */
  let curtainBusy = false;
  function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  async function transitionWithCurtain({ roman, title, sub }, onMidpoint) {
    if (curtainBusy) return;
    const stage = document.getElementById("curtainStage");

    if (prefersReducedMotion()) {
      onMidpoint();
      return;
    }

    curtainBusy = true;
    audio.playCurtain();

    document.getElementById("interludeRoman").textContent = roman;
    document.getElementById("interludeTitle").textContent = title;
    document.getElementById("interludeSub").textContent = sub;

    stage.classList.add("is-active");
    stage.setAttribute("aria-hidden", "false");
    void stage.offsetWidth;
    stage.classList.add("is-closed");

    await sleep(620);
    stage.classList.add("is-showing-title");
    onMidpoint();

    await sleep(640);
    stage.classList.remove("is-showing-title");
    await sleep(220);
    stage.classList.remove("is-closed");

    await sleep(680);
    stage.classList.remove("is-active");
    stage.setAttribute("aria-hidden", "true");
    curtainBusy = false;
  }

  /* ========================================================================
     5. Modern Web Guidance: <dialog> 顶层退出动画与 Light-Dismiss
     ======================================================================== */
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
      return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
  }

  async function closeTopLayer(dialog) {
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 600))
        ]);
      }
      if (!dialog.hasAttribute("data-closing")) return;
      dialog.removeAttribute("data-closing");
    }
    dialog.close();
  }

  function setupDialogs() {
    const dialogs = document.querySelectorAll("dialog");
    const hasNativeClosedBy = "closedBy" in HTMLDialogElement.prototype;

    dialogs.forEach((dialog) => {
      dialog.addEventListener("cancel", (event) => {
        event.preventDefault();
        closeTopLayer(dialog);
      });

      dialog.addEventListener("close", () => {
        dialog.returnValue = "";
      });

      if (!hasNativeClosedBy && dialog.getAttribute("closedby") === "any") {
        let pressedOutside = false;
        const isOutside = (e) => {
          const r = dialog.getBoundingClientRect();
          return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };
        dialog.addEventListener("pointerdown", (e) => {
          pressedOutside = isOutside(e);
        });
        dialog.addEventListener("pointerup", (e) => {
          if (pressedOutside && isOutside(e)) {
            closeTopLayer(dialog);
          }
        });
      }
    });

    document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-close-dialog");
        closeTopLayer(document.getElementById(id));
      });
    });
  }

  /* ========================================================================
     6. 游戏全局状态（新增 activePortraitKey 保证所点即所见！）
     ======================================================================== */
  const state = {
    view: "cover",
    sceneIndex: 0,
    activeCategory: "top",
    selection: {},
    activePortraitKey: "home", // 实时跟随玩家刚试穿的部件切换！
    lastChangedCat: null,
    easelMode: "none", // "none" | "split" | "loupe" | "xray"
    mobileExpanded: false,
    splitPercent: 52,
    results: [null, null, null]
  };

  let chalkTimer = null;
  let toastTimer = null;

  function findItem(categoryId, itemId) {
    return (DATA.wardrobe[categoryId] || []).find((it) => it.id === itemId);
  }

  // 整体五件套综合映射（用于进入幕初态与结局定格）
  function resolveCompositePortraitKey(selection, sceneId) {
    const { top, skirt, outer, accessory, fabric } = selection;
    const weights = { morning: 0, garden: 0, ball: 0, home: 0 };

    if (top === "top_highneck") weights.morning += 2.2;
    if (top === "top_puff") weights.garden += 2.4;
    if (top === "top_mutton") { weights.garden += 1.6; weights.morning += 1.2; }
    if (top === "top_decollete") weights.ball += 3.8;

    if (skirt === "skirt_day") weights.morning += 3.2;
    if (skirt === "skirt_draped") weights.garden += 3.2;
    if (skirt === "skirt_train") weights.ball += 3.8;
    if (skirt === "skirt_home") weights.home += 4.5;

    if (outer === "outer_bustle_coat") weights.morning += 3.0;
    if (outer === "outer_capelet") { weights.morning += 1.8; weights.garden += 1.2; }
    if (outer === "outer_lace_cardigan") weights.garden += 3.0;
    if (outer === "outer_none") { weights.ball += 1.6; weights.home += 1.0; }

    if (accessory === "acc_day_reticule") weights.morning += 2.4;
    if (accessory === "acc_day_parasol") { weights.garden += 2.6; weights.morning += 1.0; }
    if (accessory === "acc_ball_jewels") weights.ball += 3.2;
    if (accessory === "acc_home_ribbon") weights.home += 2.2;

    if (fabric === "fab_damask") weights.morning += 2.2;
    if (fabric === "fab_floral") weights.garden += 2.6;
    if (fabric === "fab_satin") weights.ball += 2.6;
    if (fabric === "fab_linen") weights.home += 2.6;

    let bestKey = "morning";
    let bestScore = -1;
    Object.keys(weights).forEach((k) => {
      if (weights[k] > bestScore) {
        bestScore = weights[k];
        bestKey = k;
      }
    });

    if (bestKey === "morning" && sceneId === "scene_3") {
      return "daywear_clash";
    }
    return bestKey;
  }

  function triggerSilkSweep() {
    if (prefersReducedMotion()) return;
    const sweep = document.getElementById("silkShimmerSweep");
    sweep.classList.remove("is-sweeping");
    void sweep.offsetWidth;
    sweep.classList.add("is-sweeping");
  }

  function showFittingFeedback(catId, item) {
    // 1. 裁缝粉笔局部轮廓高亮
    const chalk = document.getElementById("tailorChalkLayer");
    chalk.innerHTML = buildChalkSvg(catId, item);
    chalk.classList.add("is-visible");
    clearTimeout(chalkTimer);
    chalkTimer = setTimeout(() => {
      chalk.classList.remove("is-visible");
    }, 1700);

    // 2. 右上角即刻试穿黄铜浮签
    const toast = document.getElementById("fittingToast");
    toast.innerHTML = `<strong style="color:var(--brass-bright);">已试穿 ·</strong> ${item.zoneCallout || item.name}`;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function updateGlobalStepper() {
    const nodes = document.querySelectorAll(".step-node");
    const activeKey = state.view === "stage" ? DATA.scenes[state.sceneIndex].id : state.view;
    const order = ["cover", "scene_1", "scene_2", "scene_3", "ending"];
    const activePos = order.indexOf(activeKey);

    nodes.forEach((node) => {
      const key = node.getAttribute("data-step");
      const pos = order.indexOf(key);
      node.classList.toggle("is-active", pos === activePos);
      node.classList.toggle("is-done", pos < activePos);
    });

    const totalStars = state.results.reduce((sum, r) => sum + (r ? r.stars : 0), 0);
    document.getElementById("globalScoreVal").textContent = String(totalStars);
  }

  function switchViewImmediate(viewName) {
    state.view = viewName;
    document.getElementById("viewCover").classList.toggle("is-active", viewName === "cover");
    document.getElementById("viewStage").classList.toggle("is-active", viewName === "stage");
    document.getElementById("viewEnding").classList.toggle("is-active", viewName === "ending");
    updateGlobalStepper();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ========================================================================
     7. 画架三大交互工具（骨架对比拉帘 / 2.2x黄铜放大镜 / 结构透视）
     ======================================================================== */
  function setSplitPosition(pct) {
    const clamped = Math.max(8, Math.min(92, pct));
    state.splitPercent = clamped;
    document.getElementById("foundationRevealLayer").style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    const handle = document.getElementById("splitHandle");
    handle.style.left = `${clamped}%`;
    handle.setAttribute("aria-valuenow", String(Math.round(clamped)));
  }

  function syncMobileExpandUi() {
    const stageCard = document.getElementById("portraitStageCard");
    const expandBtn = document.getElementById("btnMobileExpand");
    const expandLbl = document.getElementById("mobileExpandLabel");
    const expanded = state.mobileExpanded || state.easelMode !== "none";
    if (stageCard) stageCard.classList.toggle("is-tool-expanded", expanded);
    if (expandBtn) expandBtn.setAttribute("aria-pressed", String(expanded));
    if (expandLbl) expandLbl.textContent = expanded ? "收起画框" : "大图赏画";
  }

  function setEaselMode(mode) {
    const nextMode = state.easelMode === mode ? "none" : mode;
    state.easelMode = nextMode;

    const canvasBox = document.getElementById("portraitCanvasBox");
    const foundationLayer = document.getElementById("foundationRevealLayer");
    const xrayLayer = document.getElementById("xrayLayer");
    const loupe = document.getElementById("brassLoupe");
    const detailBar = document.getElementById("xrayDetailBar");

    document.getElementById("btnToggleSplit").setAttribute("aria-pressed", String(nextMode === "split"));
    document.getElementById("btnToggleLoupe").setAttribute("aria-pressed", String(nextMode === "loupe"));
    document.getElementById("btnToggleXray").setAttribute("aria-pressed", String(nextMode === "xray"));

    const isSplit = nextMode === "split";
    const isLoupe = nextMode === "loupe";
    canvasBox.classList.toggle("is-split-mode", isSplit);
    canvasBox.classList.toggle("is-loupe-mode", isLoupe);
    foundationLayer.classList.toggle("is-active", isSplit);
    if (isSplit) {
      setSplitPosition(state.splitPercent);
      detailBar.innerHTML = `<strong style="color:var(--velvet);">骨架/成衣对比拉帘已开启：</strong>左右拖动画面中央的黄铜菱形滑块，即可掀开外层礼服，实时对照 1883 年鲸骨紧身胸衣与巴斯尔后翘衬裙的真实内衬结构。`;
      detailBar.classList.add("is-visible");
    }

    if (!isLoupe) {
      loupe.classList.remove("is-visible");
    } else {
      detailBar.innerHTML = `<strong style="color:var(--velvet);">2.2× 复古黄铜放大镜已开启：</strong>在油画上移动光标或按住指尖滑动，即可近距离细察 19 世纪提花锦缎、尚蒂伊蕾丝与油画笔触。`;
      detailBar.classList.add("is-visible");
    }

    const isXray = nextMode === "xray";
    xrayLayer.classList.toggle("is-visible", isXray);
    xrayLayer.setAttribute("aria-hidden", String(!isXray));
    if (isXray) {
      detailBar.innerHTML = `<strong style="color:var(--velvet);">巴斯尔结构透视已开启：</strong>点击画框上的铜制解剖标牌（01–04），逐项拆解 1870s–1880s 标志性的隐藏支撑结构。`;
      detailBar.classList.add("is-visible");
    }

    if (nextMode === "none") {
      detailBar.classList.remove("is-visible");
    }

    syncMobileExpandUi();
  }

  function setupEaselTactileInteractions() {
    const coverStage = document.getElementById("coverPaintingStage");
    coverStage.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const r = coverStage.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * 100;
      const py = ((e.clientY - r.top) / r.height) * 100;
      coverStage.style.setProperty("--mx", `${px}%`);
      coverStage.style.setProperty("--my", `${py}%`);
    });

    const easel = document.getElementById("portraitEasel");
    const canvasBox = document.getElementById("portraitCanvasBox");
    const splitHandle = document.getElementById("splitHandle");
    const loupe = document.getElementById("brassLoupe");
    const imgEl = document.getElementById("portraitImage");

    let draggingSplit = false;
    let draggingLoupe = false;

    const updateSplitFromClientX = (clientX) => {
      const r = canvasBox.getBoundingClientRect();
      const pct = ((clientX - r.left) / r.width) * 100;
      setSplitPosition(pct);
    };

    const positionLoupe = (e) => {
      const r = canvasBox.getBoundingClientRect();
      const x = Math.max(0, Math.min(r.width, e.clientX - r.left));
      const y = Math.max(0, Math.min(r.height, e.clientY - r.top));
      const zoom = 2.2;
      const loupeRadius = 66;
      // 触屏指尖拖动时镜片略微上移，避免手指遮挡放大区域
      const visualTop = e.pointerType === "touch" ? Math.max(loupeRadius, y - 44) : y;
      loupe.style.left = `${x}px`;
      loupe.style.top = `${visualTop}px`;
      loupe.style.backgroundImage = `url('${imgEl.getAttribute("src")}')`;
      loupe.style.backgroundSize = `${r.width * zoom}px ${r.height * zoom}px`;
      loupe.style.backgroundPosition = `${-(x * zoom - loupeRadius)}px ${-(y * zoom - loupeRadius)}px`;
      loupe.classList.add("is-visible");
    };

    splitHandle.addEventListener("pointerdown", (e) => {
      if (state.easelMode !== "split") return;
      draggingSplit = true;
      splitHandle.setPointerCapture(e.pointerId);
      updateSplitFromClientX(e.clientX);
    });

    canvasBox.addEventListener("pointerdown", (e) => {
      if (state.easelMode === "split") {
        draggingSplit = true;
        updateSplitFromClientX(e.clientX);
      } else if (state.easelMode === "loupe") {
        draggingLoupe = true;
        if (canvasBox.setPointerCapture) {
          try { canvasBox.setPointerCapture(e.pointerId); } catch (_) {}
        }
        positionLoupe(e);
      }
    });

    window.addEventListener("pointerup", () => {
      draggingSplit = false;
      if (draggingLoupe) {
        draggingLoupe = false;
        loupe.classList.remove("is-visible");
      }
    });

    window.addEventListener("pointercancel", () => {
      draggingSplit = false;
      draggingLoupe = false;
      loupe.classList.remove("is-visible");
    });

    splitHandle.addEventListener("keydown", (e) => {
      if (state.easelMode !== "split") return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSplitPosition(state.splitPercent - 4);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setSplitPosition(state.splitPercent + 4);
      }
    });

    canvasBox.addEventListener("pointermove", (e) => {
      const r = canvasBox.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const px = (x / r.width) * 100;
      const py = (y / r.height) * 100;

      canvasBox.style.setProperty("--mx", `${px}%`);
      canvasBox.style.setProperty("--my", `${py}%`);

      if (draggingSplit && state.easelMode === "split") {
        setSplitPosition(px);
        return;
      }

      if (state.easelMode === "loupe") {
        if (e.pointerType !== "touch" || draggingLoupe) {
          positionLoupe(e);
        }
        return;
      }

      if (!prefersReducedMotion() && state.easelMode === "none" && e.pointerType !== "touch") {
        const rotY = ((x / r.width) - 0.5) * 4.2;
        const rotX = -((y / r.height) - 0.5) * 3.4;
        easel.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }
    });

    canvasBox.addEventListener("pointerleave", () => {
      if (!draggingLoupe) {
        loupe.classList.remove("is-visible");
      }
      easel.style.transform = "";
    });
  }

  /* ========================================================================
     8. 开篇油画热点初始化
     ======================================================================== */
  function renderCoverHotspots() {
    const container = document.getElementById("coverHotspotsContainer");
    container.innerHTML = "";
    DATA.coverHotspots.forEach((hs, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hotspot-pin";
      btn.style.left = `${hs.x}%`;
      btn.style.top = `${hs.y}%`;
      btn.innerHTML = `<span>${ROMAN_NUMS[idx]}</span>`;
      btn.setAttribute("aria-label", `油画鉴赏热点 ${ROMAN_NUMS[idx]}：${hs.title}`);

      btn.addEventListener("click", () => {
        audio.playSelect();
        container.querySelectorAll(".hotspot-pin").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const card = document.getElementById("coverHotspotCard");
        card.style.opacity = "0.55";
        setTimeout(() => {
          document.getElementById("hotspotTag").textContent = `DETAIL ${ROMAN_NUMS[idx]} · ${hs.eraTag}`;
          document.getElementById("hotspotTitle").textContent = hs.title;
          document.getElementById("hotspotDesc").textContent = hs.desc;
          card.style.opacity = "1";
        }, 120);
      });
      container.appendChild(btn);
    });
  }

  /* ========================================================================
     9. 场景加载与五维古籍衣橱互动（所点即所见！）
     ======================================================================== */
  function applySceneData(index) {
    state.sceneIndex = index;
    const scene = DATA.scenes[index];
    state.selection = { ...scene.defaults };
    state.activeCategory = "top";
    state.lastChangedCat = null;
    state.activePortraitKey = resolveCompositePortraitKey(state.selection, scene.id);
    state.easelMode = "none";
    state.mobileExpanded = false;
    setEaselMode("none");

    document.getElementById("tailorChalkLayer").classList.remove("is-visible");
    document.getElementById("fittingToast").classList.remove("is-visible");

    document.getElementById("stageBackdrop").style.backgroundImage = `url('${scene.bgImage}')`;
    document.getElementById("stageTimeBadge").textContent = scene.timeText;
    document.getElementById("storyActTag").textContent = scene.actLabel;
    document.getElementById("storySceneTitle").textContent = scene.title;
    document.getElementById("storyNpcRole").textContent = scene.npcRole;
    document.getElementById("storyNpcName").textContent = `${scene.npcName}：`;
    document.getElementById("storyIntroDialogue").textContent = scene.introDialogue;
    document.getElementById("storyMissionBrief").textContent = scene.missionBrief;

    renderWardrobeTabs();
    renderWardrobeOptions();
    renderLivePortrait(false);
    updateMicroKnowledge(findItem(state.activeCategory, state.selection[state.activeCategory]));
    switchViewImmediate("stage");
  }

  function loadSceneWithCurtain(index) {
    const scene = DATA.scenes[index];
    transitionWithCurtain(
      {
        roman: `ACT ${ROMAN_NUMS[index]} · ${scene.enTitle.toUpperCase()}`,
        title: scene.title,
        sub: scene.timeText
      },
      () => applySceneData(index)
    );
  }

  function renderWardrobeTabs() {
    const tabsEl = document.getElementById("wardrobeTabs");
    tabsEl.innerHTML = "";
    DATA.categories.forEach((cat, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wardrobe-tab";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(cat.id === state.activeCategory));
      btn.innerHTML = `<span class="tab-roman" aria-hidden="true">${ROMAN_NUMS[idx]}</span><span>${cat.label}</span>`;
      btn.addEventListener("click", () => {
        audio.playSelect();
        state.activeCategory = cat.id;
        renderWardrobeTabs();
        renderWardrobeOptions();
        renderEquippedLedger(null);
        updateMicroKnowledge(findItem(cat.id, state.selection[cat.id]));
      });
      tabsEl.appendChild(btn);
    });
  }

  function renderWardrobeOptions() {
    const cat = DATA.categories.find((c) => c.id === state.activeCategory);
    document.getElementById("activeCategoryHint").textContent = `${cat.label} · ${cat.hint}`;

    const grid = document.getElementById("wardrobeOptionsGrid");
    grid.innerHTML = "";

    const items = DATA.wardrobe[state.activeCategory] || [];
    items.forEach((item) => {
      const isSelected = state.selection[state.activeCategory] === item.id;
      const card = document.createElement("button");
      card.type = "button";
      card.className = `option-card${isSelected ? " is-selected" : ""}`;
      card.setAttribute("aria-pressed", String(isSelected));

      let extraMeta = "";
      if (item.silhouetteNote) extraMeta = `<span>廓形：${item.silhouetteNote}</span>`;
      else if (item.hemNote) extraMeta = `<span>裙摆：${item.hemNote}</span>`;
      else if (item.icons) extraMeta = `<span>含：${item.icons.join(" · ")}</span>`;
      else if (item.swatchClass) extraMeta = `<span>${item.zoneCallout}</span>`;

      card.innerHTML = `
        ${getItemEngravingHtml(state.activeCategory, item)}
        <div class="option-card-body">
          <div class="option-card-top">
            <span class="option-era-tag">${item.tag}</span>
            <span class="option-mark" aria-hidden="true">${isSelected ? "◆ 已选" : "◇ 试穿"}</span>
          </div>
          <div class="option-name">${item.name}</div>
          <div class="option-en">${item.en}</div>
          ${extraMeta ? `<div class="option-meta-row">${extraMeta}</div>` : ""}
        </div>
      `;

      card.addEventListener("click", () => {
        audio.playSelect();
        const catId = state.activeCategory;
        state.selection[catId] = item.id;
        state.lastChangedCat = catId;

        // 关键升级：点击上衣/裙装/外套/配饰时，主油画立绘立即呈现对应试穿形象！
        // 点击面料时，保持当前服装轮廓立绘，并施加重磅色泽釉变 + 织纹面纱！
        if (item.previewPortrait) {
          const scene = DATA.scenes[state.sceneIndex];
          state.activePortraitKey =
            item.previewPortrait === "morning" && scene.id === "scene_3"
              ? "daywear_clash"
              : item.previewPortrait;
        }

        renderWardrobeOptions();
        renderLivePortrait(true, catId, item);
        showFittingFeedback(catId, item);
        updateMicroKnowledge(item);
      });

      grid.appendChild(card);
    });
  }

  function updateMicroKnowledge(item) {
    if (!item) return;
    const box = document.getElementById("microKnowledgeBox");
    box.innerHTML = `<strong>${item.name}</strong> — ${item.historyNote}`;
  }

  function renderEquippedLedger(pulsedCatId) {
    const ledger = document.getElementById("equippedSummaryGrid");
    ledger.innerHTML = "";

    DATA.categories.forEach((cat) => {
      const item = findItem(cat.id, state.selection[cat.id]);
      const shortName = item.name
        .replace("紧身胸衣 + ", "")
        .replace("长及大腿的", "")
        .replace("卸除日间外套（仅留礼服本体）", "卸除外套")
        .replace("（无帽、无手套、无阳伞）", "")
        .split(" + ")[0];

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `ledger-slot${cat.id === state.activeCategory ? " is-current-tab" : ""}${cat.id === pulsedCatId ? " is-pulsing" : ""}`;
      btn.title = `${cat.label}：${item.name}（点击切换至此分类）`;
      btn.innerHTML = `
        ${getSmallLedgerIcon(cat.id, item)}
        <span class="ledger-slot-cat">${cat.label.split("·")[0]}</span>
        <span class="ledger-slot-val">${shortName}</span>
      `;
      btn.addEventListener("click", () => {
        audio.playSelect();
        state.activeCategory = cat.id;
        renderWardrobeTabs();
        renderWardrobeOptions();
        renderEquippedLedger(null);
        updateMicroKnowledge(item);
      });
      ledger.appendChild(btn);
    });
  }

  function renderLivePortrait(animateSweep = true, changedCat = null, changedItem = null) {
    const portrait = DATA.portraits[state.activePortraitKey] || DATA.portraits.morning;
    const imgEl = document.getElementById("portraitImage");
    const fabricItem = findItem("fabric", state.selection.fabric);

    if (animateSweep) {
      triggerSilkSweep();
    }

    if (imgEl.getAttribute("src") !== portrait.src) {
      imgEl.style.opacity = "0.24";
      imgEl.style.transform = "scale(1.018)";
      setTimeout(() => {
        imgEl.setAttribute("src", portrait.src);
        imgEl.style.opacity = "1";
        imgEl.style.transform = "scale(1)";
      }, 150);
    }

    // 实时面料色泽滤镜 + 色彩釉层 + 织物暗纹面纱（切换面料肉眼立辨！）
    imgEl.style.filter = fabricItem.imgFilter || "none";
    document.getElementById("portraitFabricGlaze").style.background = fabricItem.tintColor;
    const patternVeil = document.getElementById("portraitPatternVeil");
    patternVeil.className = `portrait-pattern-veil ${fabricItem.patternClass || ""}`;

    // 左上角织物样布铭牌
    const swatchSquare = document.getElementById("liveSwatchCircle");
    swatchSquare.className = `swatch-square ${fabricItem.swatchClass}`;
    document.getElementById("liveSwatchLabel").textContent = fabricItem.name;

    // 底部铜牌铭文：动态反映玩家正在试穿的实时组合！
    const captionPrefix = changedItem ? `试穿焦点：${changedItem.name.replace("紧身胸衣 + ", "")}` : portrait.caption;
    document.getElementById("portraitCaption").textContent = captionPrefix;

    const accItem = findItem("accessory", state.selection.accessory);
    document.getElementById("liveAccPills").innerHTML = (accItem.icons || [])
      .map((ic) => `<span class="acc-tag">${ic}</span>`)
      .join("");

    // 巴斯尔后翘尺规
    const skirtItem = findItem("skirt", state.selection.skirt);
    const level = skirtItem.bustleLevel;
    document.getElementById("bustleMeterFill").style.width = `${level}%`;
    const levelDesc =
      level >= 90
        ? "极致夸张后翘"
        : level >= 78
        ? "饱满优雅后凸"
        : level >= 65
        ? "适度挺括后翘"
        : "简化柔垫平缓";
    document.getElementById("bustleMeterText").textContent = `${level}% · ${levelDesc}`;

    renderEquippedLedger(changedCat);
  }

  /* ========================================================================
     10. 巴斯尔结构透视标牌初始化
     ======================================================================== */
  function renderXrayPins() {
    const container = document.getElementById("xrayPinsContainer");
    container.innerHTML = "";
    DATA.xrayMarkers.forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "xray-pin";
      btn.style.left = `${m.x}%`;
      btn.style.top = `${m.y}%`;
      btn.innerHTML = `<span class="xray-pin-num">${m.code}</span><span>${m.shortLabel || m.name.split("（")[0]}</span>`;
      btn.addEventListener("click", () => {
        audio.playSelect();
        container.querySelectorAll(".xray-pin").forEach((p) => p.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        const bar = document.getElementById("xrayDetailBar");
        bar.innerHTML = `<strong style="color:var(--velvet);">〔结构 ${m.code}〕${m.name}：</strong>${m.summary}`;
        bar.classList.add("is-visible");
      });
      container.appendChild(btn);
    });
  }

  /* ========================================================================
     11. 转·礼制判定引擎与服饰史弹窗
     ======================================================================== */
  function evaluateCurrentScene() {
    const scene = DATA.scenes[state.sceneIndex];
    const sel = state.selection;

    let points = 0;
    let wrongCount = 0;
    const breakdown = [];

    DATA.categories.forEach((cat) => {
      const rule = scene.rules[cat.id];
      const chosenId = sel[cat.id];
      const item = findItem(cat.id, chosenId);

      let tier = "wrong";
      let statusLabel = "不符时宜";
      if (rule.ideal.includes(chosenId)) {
        tier = "ideal";
        statusLabel = "典范合礼";
        points += 2;
      } else if (rule.ok.includes(chosenId)) {
        tier = "ok";
        statusLabel = "尚可通融";
        points += 1;
      } else {
        wrongCount += 1;
      }

      breakdown.push({
        catLabel: cat.label,
        itemName: item.name,
        tier,
        statusLabel
      });
    });

    let outcomeKey = "wrong";
    if (points >= 8 && wrongCount === 0) {
      outcomeKey = "perfect";
      audio.playPerfect();
    } else if (points >= 5 && wrongCount <= 2) {
      outcomeKey = "partial";
      audio.playPartial();
    } else {
      outcomeKey = "wrong";
      audio.playWrong();
    }

    const outcome = scene.outcomes[outcomeKey];
    const compositeKey = resolveCompositePortraitKey(sel, scene.id);
    const resolvedPortrait = DATA.portraits[compositeKey] || DATA.portraits.morning;

    // 提交时同步定格整体最契合的立绘
    state.activePortraitKey = compositeKey;
    renderLivePortrait(false);

    state.results[state.sceneIndex] = {
      sceneTitle: scene.title,
      actLabel: scene.actLabel,
      stars: outcome.stars,
      grade: outcome.grade,
      portraitSrc: resolvedPortrait.src,
      selection: { ...sel }
    };
    updateGlobalStepper();

    document.getElementById("evalDialogTitle").textContent = `${scene.actLabel} · 礼仪检视与服饰史考据`;
    document.getElementById("evalGradePill").textContent = `${outcome.grade}（${points}/10 分）`;
    document.getElementById("evalStars").textContent = "★".repeat(outcome.stars) + "☆".repeat(3 - outcome.stars);
    document.getElementById("evalHeadline").textContent = outcome.headline;
    document.getElementById("evalStory").textContent = outcome.story;
    document.getElementById("evalKnowledgeTitle").textContent = `〔服饰史考据〕${outcome.knowledgeTitle}`;
    document.getElementById("evalKnowledgeBody").textContent = outcome.knowledgeBody;
    document.getElementById("evalMuseumNote").textContent = outcome.museumNote;

    document.getElementById("evalBreakdownList").innerHTML = breakdown
      .map(
        (b) => `
        <div class="breakdown-item is-${b.tier}">
          <strong>${b.catLabel} · ${b.statusLabel}</strong><br />
          <span>${b.itemName}</span>
        </div>
      `
      )
      .join("");

    const advanceBtn = document.getElementById("btnAdvanceScene");
    advanceBtn.querySelector("span").textContent =
      state.sceneIndex < DATA.scenes.length - 1
        ? `前往${DATA.scenes[state.sceneIndex + 1].actLabel.split("·")[0].trim()}（${DATA.scenes[state.sceneIndex + 1].title.split("·")[1].trim()}） →`
        : "完成全部三幕 · 揭晓结局画卷 →";

    document.getElementById("evalDialog").showModal();
  }

  /* ========================================================================
     12. 合·结局页面渲染（丝绒帷幕转场揭晓）
     ======================================================================== */
  function renderEndingContent() {
    const totalStars = state.results.reduce((sum, r) => sum + (r ? r.stars : 0), 0);
    const ending = DATA.endings.find((e) => totalStars >= e.minScore) || DATA.endings[DATA.endings.length - 1];

    document.getElementById("endingBadge").textContent = ending.badge;
    document.getElementById("endingTitle").textContent = ending.title;
    document.getElementById("endingScoreLine").textContent = `三幕礼制总评：${totalStars} / 9 ★`;
    document.getElementById("endingSummary").textContent = ending.summary;
    document.getElementById("endingInsight").textContent = `文化叙事结语：${ending.culturalInsight}`;

    document.getElementById("endingTriptych").innerHTML = state.results
      .map((res, idx) => {
        const scene = DATA.scenes[idx];
        const r = res || {
          sceneTitle: scene.title,
          grade: "待补录",
          stars: 1,
          portraitSrc: DATA.portraits.morning.src,
          selection: scene.defaults
        };
        const s = r.selection;
        return `
          <article class="triptych-card">
            <div class="triptych-img-wrap">
              <img src="${r.portraitSrc}" alt="${r.sceneTitle}造型定格" />
              <span class="triptych-grade">${r.grade} · ${"★".repeat(r.stars)}</span>
            </div>
            <div class="triptych-body">
              <h4>${r.sceneTitle}</h4>
              <ul class="triptych-list">
                <li>· 上衣：${findItem("top", s.top).name}</li>
                <li>· 裙装：${findItem("skirt", s.skirt).name}</li>
                <li>· 外套：${findItem("outer", s.outer).name}</li>
                <li>· 配饰：${findItem("accessory", s.accessory).name}</li>
                <li>· 面料：${findItem("fabric", s.fabric).name}</li>
              </ul>
            </div>
          </article>
        `;
      })
      .join("");

    document.getElementById("cultureCardsGrid").innerHTML = DATA.culturalSummary
      .map(
        (c) => `
        <article class="culture-card">
          <div class="culture-num">${c.num}</div>
          <h4>${c.title}</h4>
          <p>${c.body}</p>
        </article>
      `
      )
      .join("");

    switchViewImmediate("ending");
  }

  function showEndingWithCurtain() {
    transitionWithCurtain(
      {
        roman: "FINALE · LONDON SALON GALLERY",
        title: "画作定格 · 社交季终章",
        sub: "巴斯尔时期（1870s–1880s）三幕造型志与文化总评"
      },
      () => renderEndingContent()
    );
  }

  /* ========================================================================
     13. 版画结构弹窗 & 服饰史全览图鉴弹窗
     ======================================================================== */
  function populateReferenceDialogs() {
    document.getElementById("plateNotesList").innerHTML = DATA.xrayMarkers
      .map(
        (m) => `
        <div class="plate-note-item">
          <h4>${m.code} · ${m.name}</h4>
          <p>${m.summary}</p>
        </div>
      `
      )
      .join("");

    const refsHtml = `
      <section class="compendium-section">
        <h3>A3 绘画叙事基底 · 19 世纪沙龙与舞会油画参考</h3>
        <div class="compendium-card">
          <p>${DATA.meta.paintingBasis.references.map((r) => `· ${r}`).join("<br />")}</p>
        </div>
      </section>
    `;

    const wardrobeHtml = DATA.categories
      .map((cat, idx) => {
        const cards = DATA.wardrobe[cat.id]
          .map(
            (item) => `
            <div class="compendium-card">
              <h4>${item.name} <span style="font-weight:400;color:var(--velvet);font-size:11.5px;">〔${item.tag}〕</span></h4>
              <p>${item.historyNote}</p>
            </div>
          `
          )
          .join("");
        return `
          <section class="compendium-section">
            <h3>${ROMAN_NUMS[idx]} · ${cat.label}（${cat.hint}）</h3>
            <div class="compendium-cards">${cards}</div>
          </section>
        `;
      })
      .join("");

    document.getElementById("compendiumBody").innerHTML = refsHtml + wardrobeHtml;
  }

  /* ========================================================================
     14. 事件绑定与初始化
     ======================================================================== */
  function bindEvents() {
    document.getElementById("btnStartStory").addEventListener("click", () => {
      audio.autoStartOnStoryEnter();
      loadSceneWithCurtain(0);
    });

    document.getElementById("btnCoverPlate").addEventListener("click", () => {
      audio.playSelect();
      document.getElementById("plateDialog").showModal();
    });

    document.getElementById("btnOpenPlate").addEventListener("click", () => {
      audio.playSelect();
      document.getElementById("plateDialog").showModal();
    });

    document.getElementById("btnStagePlate").addEventListener("click", () => {
      audio.playSelect();
      document.getElementById("plateDialog").showModal();
    });

    document.getElementById("btnOpenCompendium").addEventListener("click", () => {
      audio.playSelect();
      document.getElementById("compendiumDialog").showModal();
    });

    document.getElementById("btnEndingCompendium").addEventListener("click", () => {
      audio.playSelect();
      document.getElementById("compendiumDialog").showModal();
    });

    document.getElementById("btnToggleAudio").addEventListener("click", () => {
      audio.toggle();
    });

    document.getElementById("btnToggleSplit").addEventListener("click", () => {
      audio.playSelect();
      setEaselMode("split");
    });

    document.getElementById("btnToggleLoupe").addEventListener("click", () => {
      audio.playSelect();
      setEaselMode("loupe");
    });

    document.getElementById("btnToggleXray").addEventListener("click", () => {
      audio.playSelect();
      setEaselMode("xray");
    });

    const btnMobileExpand = document.getElementById("btnMobileExpand");
    if (btnMobileExpand) {
      btnMobileExpand.addEventListener("click", () => {
        audio.playSelect();
        if (state.easelMode !== "none") {
          state.mobileExpanded = false;
          setEaselMode("none");
        } else {
          state.mobileExpanded = !state.mobileExpanded;
          syncMobileExpandUi();
        }
      });
    }

    document.getElementById("btnResetOutfit").addEventListener("click", () => {
      audio.playSelect();
      const scene = DATA.scenes[state.sceneIndex];
      state.selection = { ...scene.defaults };
      state.activePortraitKey = resolveCompositePortraitKey(state.selection, scene.id);
      renderWardrobeOptions();
      renderLivePortrait(true);
      updateMicroKnowledge(findItem(state.activeCategory, state.selection[state.activeCategory]));
    });

    document.getElementById("btnSubmitOutfit").addEventListener("click", evaluateCurrentScene);

    document.getElementById("btnRetryScene").addEventListener("click", () => {
      closeTopLayer(document.getElementById("evalDialog"));
    });

    document.getElementById("btnAdvanceScene").addEventListener("click", async () => {
      await closeTopLayer(document.getElementById("evalDialog"));
      if (state.sceneIndex < DATA.scenes.length - 1) {
        loadSceneWithCurtain(state.sceneIndex + 1);
      } else {
        showEndingWithCurtain();
      }
    });

    document.getElementById("btnReplayGame").addEventListener("click", () => {
      transitionWithCurtain(
        {
          roman: "PROLOGUE · RETURN TO THE SALON",
          title: "重返 1883 · 画框启封",
          sub: "再次探索巴斯尔时期的不同穿搭分支与历史趣闻"
        },
        () => {
          state.results = [null, null, null];
          updateGlobalStepper();
          switchViewImmediate("cover");
        }
      );
    });
  }

  function init() {
    setupDialogs();
    renderCoverHotspots();
    renderXrayPins();
    populateReferenceDialogs();
    setupEaselTactileInteractions();
    bindEvents();
    updateGlobalStepper();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
