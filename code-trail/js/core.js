/* 码途 CodeTrail · 核心状态、工具与游戏规则 */
(function () {
  "use strict";

  var CT = window.CT = window.CT || {};

  CT.STORAGE_KEY = "codetrail:v1";
  CT.VERSION = 1;

  /* ------------------------------------------------------------------ */
  /* 基础工具                                                            */
  /* ------------------------------------------------------------------ */

  CT.$ = function (selector, root) {
    return (root || document).querySelector(selector);
  };

  CT.$$ = function (selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  };

  CT.escapeHtml = function (value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  CT.stripHtml = function (value) {
    return String(value == null ? "" : value)
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim();
  };

  CT.clamp = function (n, min, max) {
    return Math.min(max, Math.max(min, n));
  };

  CT.plural = function (n, unit) {
    return n + " " + unit;
  };

  CT.dateKey = function (date) {
    var d = date || new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  };

  CT.dayDiff = function (fromKey, toKey) {
    var a = String(fromKey || "").split("-").map(Number);
    var b = String(toKey || "").split("-").map(Number);
    if (a.length !== 3 || b.length !== 3 || !a[0] || !b[0]) return 999;
    var from = new Date(a[0], a[1] - 1, a[2]);
    var to = new Date(b[0], b[1] - 1, b[2]);
    return Math.round((to - from) / 86400000);
  };

  CT.shuffle = function (items) {
    var arr = items.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  };

  CT.scrollToId = function (id, smooth) {
    var target = document.getElementById(id);
    if (!target) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: smooth !== false && !reduce ? "smooth" : "auto", block: "start" });
  };

  CT.asset = function (path) {
    return "assets/" + path;
  };

  /* ------------------------------------------------------------------ */
  /* 数据查询                                                            */
  /* ------------------------------------------------------------------ */

  CT.getLanguage = function (id) {
    return (CT.data.languages || []).find(function (lang) { return lang.id === id; }) || null;
  };

  CT.allLevels = function () {
    var out = [];
    (CT.data.languages || []).forEach(function (lang) {
      lang.levels.forEach(function (level, index) {
        out.push({ lang: lang, level: level, index: index });
      });
    });
    return out;
  };

  CT.findLevel = function (langId, levelId) {
    var lang = CT.getLanguage(langId);
    if (!lang) return null;
    var index = lang.levels.findIndex(function (level) { return level.id === levelId; });
    if (index < 0) return null;
    return { lang: lang, level: lang.levels[index], index: index };
  };

  CT.findLevelById = function (levelId) {
    return CT.allLevels().find(function (entry) { return entry.level.id === levelId; }) || null;
  };

  CT.getMajor = CT.getMajor || function (id) {
    return (CT.data.majors || []).find(function (m) { return m.id === id; }) || null;
  };

  CT.getLens = CT.getLens || function (majorId, category) {
    var lenses = CT.data.majorLenses[majorId];
    if (!lenses) return "";
    return lenses[category] || lenses.basics || "";
  };

  CT.major = function () {
    return CT.getMajor(CT.state.major);
  };

  CT.recommendationFor = function (langId) {
    var major = CT.major();
    if (!major) return null;
    return (major.recommendations || []).find(function (rec) { return rec.langId === langId; }) || null;
  };

  CT.majorApplicationsFor = function (langId) {
    var names = {
      c: ["C"],
      python: ["Python"],
      cpp: ["C++"],
      java: ["Java"],
      javascript: ["JavaScript", "JS"],
      matlab: ["MATLAB"]
    };
    var keys = names[langId] || [];
    var major = CT.major();
    if (!major) return [];
    return (major.applications || []).filter(function (app) {
      return keys.some(function (key) { return String(app.tag || "").indexOf(key) >= 0; });
    });
  };

  /* ------------------------------------------------------------------ */
  /* 本地状态                                                            */
  /* ------------------------------------------------------------------ */

  CT.defaultState = function () {
    return {
      version: CT.VERSION,
      nickname: "小码同学",
      major: "",
      majorChosen: false,
      onboardingSeen: false,
      completed: {},
      review: {},
      xp: 0,
      streak: 1,
      lastVisit: CT.dateKey(),
      badges: [],
      sound: true,
      createdAt: new Date().toISOString()
    };
  };

  CT.storageAvailable = (function () {
    try {
      var key = "__codetrail_test__";
      window.localStorage.setItem(key, "1");
      window.localStorage.removeItem(key);
      return true;
    } catch (err) {
      return false;
    }
  })();

  CT.loadState = function () {
    var fallback = CT.defaultState();
    var saved = null;
    try {
      saved = JSON.parse(window.localStorage.getItem(CT.STORAGE_KEY) || "null");
    } catch (err) {
      saved = null;
    }

    if (!saved || typeof saved !== "object") return fallback;

    var state = Object.assign({}, fallback, saved);
    if (typeof state.nickname !== "string" || !state.nickname.trim()) state.nickname = fallback.nickname;

    /*
     * 旧版本把 electrical 作为默认专业写进 localStorage，用户并没有主动选过。
     * 只有明确标记过 majorChosen 的选择才保留；其余一律回到「未选择」。
     */
    if (saved.majorChosen === true) {
      var savedMajor = CT.getMajor(state.major);
      if (savedMajor) {
        state.major = savedMajor.id;
        state.majorChosen = true;
      } else {
        state.major = "";
        state.majorChosen = false;
      }
    } else {
      state.major = "";
      state.majorChosen = false;
    }
    state.onboardingSeen = state.onboardingSeen === true;

    if (!state.completed || typeof state.completed !== "object") state.completed = {};
    if (!state.review || typeof state.review !== "object" || Array.isArray(state.review)) state.review = {};
    if (!Array.isArray(state.badges)) state.badges = [];
    if (typeof state.xp !== "number" || !isFinite(state.xp) || state.xp < 0) state.xp = 0;
    if (typeof state.streak !== "number" || !isFinite(state.streak) || state.streak < 1) state.streak = 1;
    if (typeof state.sound !== "boolean") state.sound = true;

    /* 清理损坏或过期的错题记录 */
    Object.keys(state.review).forEach(function (key) {
      var item = state.review[key];
      var found = item && CT.findLevel(item.langId, item.levelId);
      if (!item || !found || typeof item.prompt !== "string" || !item.prompt.trim()) {
        delete state.review[key];
        return;
      }
      item.checkIndex = Math.max(0, Number(item.checkIndex) || 0);
      item.wrong = Math.max(1, Number(item.wrong) || 1);
      item.reviews = Math.max(0, Number(item.reviews) || 0);
      item.dueAt = Number(item.dueAt) || Number(item.lastWrongAt) || Date.now();
      item.lastWrongAt = Number(item.lastWrongAt) || item.dueAt;
      item.answer = String(item.answer || "");
      item.explain = String(item.explain || "");
      item.code = String(item.code || "");
    });
    if (Object.keys(state.review).length > 200) {
      var reviewKeys = Object.keys(state.review).sort(function (a, b) {
        return (state.review[b].lastWrongAt || 0) - (state.review[a].lastWrongAt || 0);
      }).slice(0, 200);
      var trimmed = {};
      reviewKeys.forEach(function (key) { trimmed[key] = state.review[key]; });
      state.review = trimmed;
    }

    /* 清理损坏或过期的关卡记录 */
    Object.keys(state.completed).forEach(function (levelId) {
      var entry = state.completed[levelId];
      var found = CT.findLevelById(levelId);
      if (!found) {
        delete state.completed[levelId];
        return;
      }
      if (!entry || typeof entry !== "object") {
        state.completed[levelId] = { stars: 1, at: null, attempts: 1 };
      } else {
        entry.stars = CT.clamp(Number(entry.stars) || 1, 1, 3);
        entry.attempts = Number(entry.attempts) || 1;
      }
    });

    return state;
  };

  CT.save = function () {
    try {
      window.localStorage.setItem(CT.STORAGE_KEY, JSON.stringify(CT.state));
    } catch (err) {
      /* 无痕模式或 file:// 限制下，进度仍保留在当前页面内 */
    }
  };

  CT.state = CT.loadState();

  CT.updateStreak = function () {
    var today = CT.dateKey();
    var state = CT.state;
    if (!state.lastVisit) {
      state.streak = 1;
    } else if (state.lastVisit !== today) {
      var diff = CT.dayDiff(state.lastVisit, today);
      state.streak = diff === 1 ? Math.max(1, state.streak) + 1 : 1;
    }
    if (!state.streak || state.streak < 1) state.streak = 1;
    state.lastVisit = today;
    CT.save();
  };

  CT.setMajor = function (majorId) {
    var major = CT.getMajor(majorId);
    if (!major) return false;
    CT.state.major = major.id;
    CT.state.majorChosen = true;
    CT.state.onboardingSeen = true;
    CT.save();
    return true;
  };

  CT.skipMajor = function () {
    CT.state.major = "";
    CT.state.majorChosen = false;
    CT.state.onboardingSeen = true;
    CT.save();
  };

  CT.dismissOnboarding = function () {
    CT.state.onboardingSeen = true;
    CT.save();
  };

  CT.setNickname = function (nickname) {
    var value = String(nickname || "").trim().slice(0, 12);
    CT.state.nickname = value || "小码同学";
    CT.save();
  };

  /* ------------------------------------------------------------------ */
  /* 进度与规则                                                          */
  /* ------------------------------------------------------------------ */

  CT.getCompleted = function (levelId) {
    return CT.state.completed[levelId] || null;
  };

  CT.isCompleted = function (levelId) {
    return !!CT.getCompleted(levelId);
  };

  CT.countCompleted = function (langId) {
    if (!langId) return Object.keys(CT.state.completed).length;
    var lang = CT.getLanguage(langId);
    if (!lang) return 0;
    return lang.levels.filter(function (level) { return CT.isCompleted(level.id); }).length;
  };

  CT.totalStars = function (langId) {
    var total = 0;
    var lang = langId ? CT.getLanguage(langId) : null;
    var entries = lang
      ? lang.levels.map(function (level) { return CT.getCompleted(level.id); })
      : Object.keys(CT.state.completed).map(function (id) { return CT.state.completed[id]; });
    entries.forEach(function (entry) {
      if (entry) total += CT.clamp(Number(entry.stars) || 0, 0, 3);
    });
    return total;
  };

  CT.levelStatus = function (langId, index) {
    var lang = CT.getLanguage(langId);
    if (!lang || !lang.levels[index]) return "locked";
    var level = lang.levels[index];
    if (CT.isCompleted(level.id)) return "done";
    if (index === 0) return "current";
    var previous = lang.levels[index - 1];
    return CT.isCompleted(previous.id) ? "current" : "locked";
  };

  CT.isLevelUnlocked = function (langId, index) {
    return CT.levelStatus(langId, index) !== "locked";
  };

  CT.langProgress = function (lang) {
    var item = typeof lang === "string" ? CT.getLanguage(lang) : lang;
    if (!item) return { done: 0, total: 0, stars: 0, maxStars: 0, percent: 0, complete: false };
    var done = item.levels.filter(function (level) { return CT.isCompleted(level.id); }).length;
    var stars = CT.totalStars(item.id);
    var maxStars = item.levels.length * 3;
    return {
      done: done,
      total: item.levels.length,
      stars: stars,
      maxStars: maxStars,
      percent: item.levels.length ? Math.round((done / item.levels.length) * 100) : 0,
      complete: done === item.levels.length
    };
  };

  CT.nextLevel = function (langId) {
    var lang = CT.getLanguage(langId);
    if (!lang) return null;
    var index = lang.levels.findIndex(function (level) { return !CT.isCompleted(level.id); });
    if (index < 0) return null;
    if (CT.levelStatus(langId, index) === "locked") return null;
    return { level: lang.levels[index], index: index };
  };

  CT.stats = function () {
    var all = CT.allLevels();
    var done = all.filter(function (entry) { return CT.isCompleted(entry.level.id); }).length;
    var startedLangs = (CT.data.languages || []).filter(function (lang) {
      return lang.levels.some(function (level) { return CT.isCompleted(level.id); });
    }).length;
    var clearedLangs = (CT.data.languages || []).filter(function (lang) {
      return CT.langProgress(lang).complete;
    }).length;
    return {
      totalLevels: all.length,
      done: done,
      stars: CT.totalStars(),
      maxStars: all.length * 3,
      xp: CT.state.xp,
      startedLangs: startedLangs,
      clearedLangs: clearedLangs,
      streak: CT.state.streak,
      badges: CT.state.badges.length
    };
  };

  CT.rank = function (xp) {
    var score = typeof xp === "number" ? xp : CT.state.xp;
    var ranks = [
      { min: 0, name: "编程萌新", sub: "刚拿到护照" },
      { min: 250, name: "代码学徒", sub: "开始看懂门道" },
      { min: 550, name: "语法猎人", sub: "能自己改代码了" },
      { min: 950, name: "闯关达人", sub: "项目感正在长出来" },
      { min: 1450, name: "系统构建者", sub: "能把知识接成系统" },
      { min: 2000, name: "全栈探险家", sub: "六座岛都留下了脚印" }
    ];
    var index = 0;
    for (var i = ranks.length - 1; i >= 0; i--) {
      if (score >= ranks[i].min) { index = i; break; }
    }
    var current = ranks[index];
    var next = ranks[index + 1] || null;
    var span = next ? next.min - current.min : 1;
    var progress = next ? CT.clamp(Math.round(((score - current.min) / span) * 100), 0, 100) : 100;
    return {
      index: index,
      name: current.name,
      sub: current.sub,
      min: current.min,
      next: next,
      progress: progress,
      toNext: next ? Math.max(0, next.min - score) : 0
    };
  };

  CT.BADGES = [
    { id: "first-step", name: "第一行代码", desc: "完成任意 1 个关卡", icon: "🚀", tone: "coral", test: function (s) { return s.done >= 1; } },
    { id: "five-levels", name: "渐入佳境", desc: "完成 5 个关卡", icon: "🔥", tone: "yellow", test: function (s) { return s.done >= 5; } },
    { id: "ten-levels", name: "十关斩将", desc: "完成 10 个关卡", icon: "⚡", tone: "mint", test: function (s) { return s.done >= 10; } },
    { id: "perfect", name: "漂亮一击", desc: "任意关卡拿到 3 星", icon: "⭐", tone: "yellow", test: function () {
      return Object.keys(CT.state.completed).some(function (id) { return CT.state.completed[id].stars === 3; });
    } },
    { id: "c-clear", name: "底层手感", desc: "通关 C 岛全部 6 关", icon: "🛠️", tone: "coral", test: function () { return CT.langProgress("c").complete; } },
    { id: "python-clear", name: "脚本思维", desc: "通关 Python 岛全部 5 关", icon: "🐍", tone: "mint", test: function () { return CT.langProgress("python").complete; } },
    { id: "explorer", name: "群岛旅人", desc: "在 3 门语言里留下足迹", icon: "🧭", tone: "sky", test: function (s) { return s.startedLangs >= 3; } },
    { id: "all-clear", name: "码头毕业", desc: "完成全部 31 个关卡", icon: "🏆", tone: "ink", test: function (s) { return s.totalLevels > 0 && s.done === s.totalLevels; } }
  ];

  CT.badgeById = function (id) {
    return CT.BADGES.find(function (badge) { return badge.id === id; }) || null;
  };

  CT.checkBadges = function () {
    var stats = CT.stats();
    var unlocked = [];
    CT.BADGES.forEach(function (badge) {
      if (CT.state.badges.indexOf(badge.id) >= 0) return;
      var earned = false;
      try { earned = !!badge.test(stats); } catch (err) { earned = false; }
      if (earned) {
        CT.state.badges.push(badge.id);
        unlocked.push(badge);
      }
    });
    if (unlocked.length) CT.save();
    return unlocked;
  };

  CT.completeLevel = function (langId, levelId, stars) {
    var found = CT.findLevel(langId, levelId);
    if (!found) return null;
    var previous = CT.getCompleted(levelId);
    var firstClear = !previous;
    var bestStars = Math.max(previous ? previous.stars : 0, CT.clamp(stars, 1, 3));
    CT.state.completed[levelId] = {
      stars: bestStars,
      at: new Date().toISOString(),
      attempts: (previous ? previous.attempts : 0) + 1
    };
    var xpGain = firstClear ? found.level.xp : 0;
    if (firstClear) CT.state.xp += xpGain;
    CT.save();
    var badges = CT.checkBadges();
    return {
      firstClear: firstClear,
      bestStars: bestStars,
      xpGain: xpGain,
      badges: badges
    };
  };

  /* ------------------------------------------------------------------ */
  /* 错题本与间隔复习                                                    */
  /* ------------------------------------------------------------------ */

  var REVIEW_DAY = 24 * 60 * 60 * 1000;
  var REVIEW_STEPS = [1, 3, 7, 14, 30];

  function answerText(check) {
    if (!check) return "";
    if (check.type === "choice") {
      return Array.isArray(check.options) ? String(check.options[check.answer] || "") : "";
    }
    if (check.type === "input") {
      return Array.isArray(check.answers) ? String(check.answers[0] || "") : "";
    }
    if (check.type === "order") {
      return Array.isArray(check.lines) ? check.lines.join(" → ") : "";
    }
    return "";
  }

  CT.reviewKey = function (levelId, checkIndex) {
    return String(levelId) + ":" + String(checkIndex);
  };

  CT.recordMistake = function (langId, levelId, checkIndex, check) {
    var found = CT.findLevel(langId, levelId);
    if (!found || !check) return null;
    var key = CT.reviewKey(levelId, checkIndex);
    var prev = CT.state.review[key];
    var now = Date.now();
    CT.state.review[key] = {
      langId: found.lang.id,
      levelId: found.level.id,
      checkIndex: checkIndex,
      prompt: String(check.prompt || "这道题还没留下题干"),
      code: String(check.code || ""),
      type: String(check.type || ""),
      answer: answerText(check),
      explain: String(check.explain || ""),
      wrong: (prev ? prev.wrong : 0) + 1,
      reviews: prev ? prev.reviews : 0,
      createdAt: prev ? prev.createdAt : now,
      lastWrongAt: now,
      lastReviewedAt: prev ? prev.lastReviewedAt : null,
      dueAt: now + REVIEW_DAY
    };
    CT.save();
    return CT.state.review[key];
  };

  CT.reviewItems = function () {
    var items = [];
    Object.keys(CT.state.review).forEach(function (key) {
      var item = CT.state.review[key];
      var found = CT.findLevel(item.langId, item.levelId);
      if (!found) return;
      items.push(Object.assign({}, item, {
        key: key,
        found: found,
        due: item.dueAt <= Date.now()
      }));
    });
    return items.sort(function (a, b) {
      return (a.dueAt || 0) - (b.dueAt || 0);
    });
  };

  CT.dueReviewCount = function () {
    var now = Date.now();
    return Object.keys(CT.state.review).filter(function (key) {
      return Number(CT.state.review[key].dueAt) <= now;
    }).length;
  };

  CT.reviewStats = function () {
    var items = CT.reviewItems();
    var due = items.filter(function (item) { return item.due; }).length;
    var mastered = items.filter(function (item) { return item.reviews >= 3; }).length;
    return { total: items.length, due: due, mastered: mastered };
  };

  CT.markReview = function (key, remembered) {
    var item = CT.state.review[key];
    if (!item) return false;
    var now = Date.now();
    if (remembered) {
      item.reviews = Math.max(0, Number(item.reviews) || 0) + 1;
      var step = REVIEW_STEPS[Math.min(item.reviews - 1, REVIEW_STEPS.length - 1)];
      item.dueAt = now + step * REVIEW_DAY;
    } else {
      item.dueAt = now + 10 * 60 * 1000;
    }
    item.lastReviewedAt = now;
    CT.save();
    return true;
  };

  CT.resetProgress = function () {
    var keepName = CT.state.nickname;
    var keepMajor = CT.state.major;
    var keepMajorChosen = CT.state.majorChosen;
    var keepOnboardingSeen = CT.state.onboardingSeen;
    var keepSound = CT.state.sound;
    var keepCreated = CT.state.createdAt;
    CT.state = CT.defaultState();
    CT.state.nickname = keepName;
    CT.state.major = keepMajor;
    CT.state.majorChosen = keepMajorChosen;
    CT.state.onboardingSeen = keepOnboardingSeen;
    CT.state.sound = keepSound;
    CT.state.createdAt = keepCreated;
    CT.state.lastVisit = CT.dateKey();
    CT.state.streak = 1;
    CT.save();
  };

  /* ------------------------------------------------------------------ */
  /* 声音与提示                                                          */
  /* ------------------------------------------------------------------ */

  CT.sound = function (kind) {
    if (!CT.state.sound) return;
    try {
      var AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      var ctx = CT._audioCtx;
      if (!ctx) {
        ctx = CT._audioCtx = new AudioCtor();
      }
      if (ctx.state === "suspended") ctx.resume();
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      var map = {
        correct: [620, 880],
        wrong: [220, 170],
        click: [420, 420],
        unlock: [520, 980],
        level: [520, 1040]
      };
      var pair = map[kind] || map.click;
      osc.type = kind === "wrong" ? "triangle" : "sine";
      osc.frequency.setValueAtTime(pair[0], now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, pair[1]), now + 0.16);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(kind === "click" ? 0.035 : 0.075, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    } catch (err) {
      /* 静默失败，不影响闯关 */
    }
  };

  CT.toast = function (message, options) {
    var opts = options || {};
    var stack = document.getElementById("toast-stack");
    if (!stack) return;
    var node = document.createElement("div");
    node.className = "toast toast-" + (opts.tone || "ink");
    node.innerHTML =
      (opts.icon ? '<span class="toast-icon" aria-hidden="true">' + opts.icon + "</span>" : "") +
      '<div class="toast-copy">' +
      (opts.title ? '<strong>' + CT.escapeHtml(opts.title) + "</strong>" : "") +
      "<span>" + (opts.html ? message : CT.escapeHtml(message)) + "</span>" +
      "</div>" +
      '<button class="toast-close" type="button" aria-label="关闭提示">×</button>';
    var close = function () {
      if (node.classList.contains("is-leaving")) return;
      node.classList.add("is-leaving");
      window.setTimeout(function () { node.remove(); }, 220);
    };
    node.querySelector(".toast-close").addEventListener("click", close);
    stack.appendChild(node);
    while (stack.children.length > 3) stack.firstElementChild.remove();
    window.setTimeout(close, opts.duration || 4200);
  };

  /* ------------------------------------------------------------------ */
  /* 弹层                                                                */
  /* ------------------------------------------------------------------ */

  CT._lastFocus = null;

  CT.openModal = function (html, options) {
    var root = document.getElementById("modal-root");
    if (!root) return;
    CT._lastFocus = document.activeElement;
    root.innerHTML = '<div class="modal-backdrop" data-action="close-modal">' +
      '<div class="modal-card" role="dialog" aria-modal="true" aria-label="' +
      CT.escapeHtml((options && options.label) || "对话框") + '" data-modal-panel>' + html + "</div></div>";
    root.classList.add("is-open");
    document.body.classList.add("modal-open");
    var focusable = root.querySelector("[data-autofocus]") || root.querySelector(".modal-close");
    if (focusable) window.setTimeout(function () { focusable.focus(); }, 30);
  };

  CT.closeModal = function () {
    var root = document.getElementById("modal-root");
    if (!root) return;
    root.classList.remove("is-open");
    root.innerHTML = "";
    document.body.classList.remove("modal-open");
    if (CT._lastFocus && typeof CT._lastFocus.focus === "function") {
      try { CT._lastFocus.focus(); } catch (err) { /* noop */ }
    }
    CT._lastFocus = null;
  };

  CT._majorPickerMode = null;

  CT.openMajorPicker = function (options) {
    var onboarding = options && options.mode === "onboarding";
    var current = CT.getMajor(CT.state.major);
    CT._majorPickerMode = onboarding ? "onboarding" : "switch";

    var majors = CT.data.majors.map(function (major) {
      var active = current && major.id === current.id;
      return '<button type="button" class="major-pick ' + (active ? "is-active" : "") + '" ' +
        'data-action="choose-major" data-major="' + major.id + '" style="--major:' + major.color + ';--major-tint:' + major.tint + '">' +
        '<span class="major-pick-icon">' + major.icon + "</span>" +
        '<span class="major-pick-copy"><strong>' + CT.escapeHtml(major.name) + "</strong><small>" +
        CT.escapeHtml(major.tagline) + "</small></span>" +
        (active ? '<span class="major-pick-check">✓</span>' : "") +
        "</button>";
    }).join("");

    var title = onboarding
      ? "先选一个专业，再出发"
      : current ? "换一个专业看看" : "先选一个专业";
    var lead = onboarding
      ? "码途不会替你预设专业。选一个最接近的方向，首页推荐、专业镜头和建议深度才会按你的方向展开。"
      : current
        ? "换一个最接近的方向，推荐航线、专业镜头和学习深度都会跟着调整。"
        : "还没有选择专业。选一个最接近的方向，我们再把每段语法翻译到你的专业现场；也可以先按通用模式逛逛。";
    var skip = onboarding || !current
      ? '<div class="modal-major-skip"><button type="button" class="text-link" data-action="skip-major">' +
        (onboarding ? "还没想好？先随便逛逛，稍后再选" : "先不选，按通用模式浏览") +
        " " + CT.icon("arrow") + "</button></div>"
      : "";
    var note = onboarding
      ? "选择只影响推荐顺序、专业镜头和建议深度，不会限制你能学什么。之后随时能改。"
      : "不确定也没关系。先按兴趣选，真正的方向常常是在做项目时才清晰的。";

    CT.openModal(
      '<button type="button" class="modal-close" data-action="close-modal" aria-label="关闭">×</button>' +
      '<span class="modal-eyebrow">' + (onboarding ? "WELCOME · 第一步" : "MAJOR COMPASS · 专业罗盘") + "</span>" +
      '<h2 class="modal-title" id="major-modal-title">' + title + "</h2>" +
      '<p class="modal-lead">' + lead + "</p>" +
      '<div class="major-pick-grid">' + majors + "</div>" +
      skip +
      '<p class="modal-note">' + note + "</p>",
      { label: "选择专业" }
    );
  };

  CT.confirmReset = function () {
    CT.openModal(
      '<button type="button" class="modal-close" data-action="close-modal" aria-label="关闭">×</button>' +
      '<span class="modal-eyebrow">RESET · 重新出发</span>' +
      '<h2 class="modal-title">要清空闯关记录吗？</h2>' +
      '<p class="modal-lead">经验值、星级、徽章和所有关卡进度都会归零。专业和昵称会保留，这一步不能撤销。</p>' +
      '<div class="modal-actions">' +
      '<button type="button" class="btn btn-ghost" data-action="close-modal">再想想</button>' +
      '<button type="button" class="btn btn-danger" data-action="confirm-reset">确认清空</button>' +
      "</div>",
      { label: "清空进度" }
    );
  };

  /* ------------------------------------------------------------------ */
  /* 代码高亮与展示                                                      */
  /* ------------------------------------------------------------------ */

  var KEYWORDS = {
    c: "auto break case char const continue default do double else enum extern float for goto if inline int long register return short signed sizeof static struct switch typedef union unsigned void volatile while NULL true false",
    python: "and as assert break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield print len range open list dict set int float str",
    cpp: "alignas auto bool break case catch char class const constexpr const_cast continue decltype default delete do double dynamic_cast else enum explicit export extern false float for friend goto if inline int long mutable namespace new noexcept nullptr operator private protected public reinterpret_cast return short signed sizeof static static_cast struct switch template this throw true try typedef typeid typename union unsigned using virtual void volatile while cout cin endl std string vector push_back size",
    java: "abstract boolean break byte case catch char class const continue default do double else enum extends final finally float for if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while true false null String System ArrayList HashMap List Map Scanner Integer Double",
    javascript: "async await break case catch class const continue debugger default delete do else export extends false finally for from function get if import in instanceof let new null of return set static super switch this throw true try typeof undefined var void while yield document window console fetch localStorage JSON Promise Array Object Math Date querySelector querySelectorAll addEventListener",
    matlab: "function end if elseif else for while switch case otherwise try catch return break continue global persistent classdef properties methods true false pi inf NaN zeros ones eye size length mean std plot figure hold xlabel ylabel title legend grid disp fprintf sprintf num2str str2double linspace sum max min abs sqrt sin cos exp tf step feedback bode lsim"
  };

  function keywordSet(langId) {
    var text = KEYWORDS[langId] || KEYWORDS.c;
    var set = Object.create(null);
    text.split(/\s+/).forEach(function (word) { if (word) set[word] = true; });
    return set;
  }

  CT.highlight = function (code, langId) {
    var source = String(code == null ? "" : code);
    var lang = langId || "c";
    var isPython = lang === "python";
    var isMatlab = lang === "matlab";
    var comment;
    if (isPython) comment = "#[^\\n]*";
    else if (isMatlab) comment = "%[^\\n]*";
    else comment = "\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/";

    var string;
    if (isMatlab) {
      string = '"(?:\\\\.|[^"\\\\])*"';
    } else {
      string = '"""(?:\\\\.|[^"\\\\])*?"""|\'\'\'(?:\\\\.|[^\'\\\\])*?\'\'\'|"(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\'|`(?:\\\\.|[^`\\\\])*`';
    }

    var pre = (lang === "c" || lang === "cpp")
      ? "^[ \\t]*#[^\\n]*"
      : "(?!)";
    var number = "\\b(?:0[xX][0-9a-fA-F]+|\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?)\\b";
    var regex = new RegExp("(" + [string, comment, pre, number].join("|") + ")", "gm");
    var keywords = keywordSet(lang);
    var out = "";
    var last = 0;
    var match;

    while ((match = regex.exec(source)) !== null) {
      if (match.index > last) {
        out += colorPlain(source.slice(last, match.index), keywords);
      }
      var token = match[0];
      var cls = "";
      if (isPython && token.charAt(0) === "#") cls = "tok-comment";
      else if (isMatlab && token.charAt(0) === "%") cls = "tok-comment";
      else if ((lang === "c" || lang === "cpp") && token.charAt(0) === "#") cls = "tok-pre";
      else if (token.indexOf("//") === 0 || token.indexOf("/*") === 0) cls = "tok-comment";
      else if (token.charAt(0) === '"' || token.charAt(0) === "'" || token.charAt(0) === "`") cls = "tok-string";
      else cls = "tok-number";
      out += '<span class="' + cls + '">' + CT.escapeHtml(token) + "</span>";
      last = match.index + token.length;
    }
    if (last < source.length) out += colorPlain(source.slice(last), keywords);
    return out;
  };

  function colorPlain(text, keywords) {
    var escaped = CT.escapeHtml(text);
    return escaped.replace(/[A-Za-z_][A-Za-z0-9_]*/g, function (word) {
      return keywords[word] ? '<span class="tok-keyword">' + word + "</span>" : word;
    });
  }

  CT.codeCard = function (code, filename, langId) {
    if (!code) return "";
    var language = CT.getLanguage(langId);
    var label = filename || (language ? language.name.toLowerCase() : "code");
    return '<div class="code-card">' +
      '<div class="code-card-head">' +
      '<span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '<span class="code-filename">' + CT.escapeHtml(label) + "</span>" +
      '<button type="button" class="copy-btn" data-action="copy-code" aria-label="复制代码">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M5 15V5a2 2 0 0 1 2-2h8"></path></svg>' +
      "<span>复制</span></button>" +
      "</div>" +
      '<pre class="code-body"><code class="lang-' + CT.escapeHtml(langId || "") + '">' +
      CT.highlight(code, langId) + "</code></pre>" +
      "</div>";
  };

  CT.outputBlock = function (output, label) {
    if (!output) return "";
    return '<div class="output-block">' +
      '<div class="output-label"><span class="output-pulse" aria-hidden="true"></span>' +
      CT.escapeHtml(label || "运行结果") + "</div>" +
      "<pre>" + CT.escapeHtml(output) + "</pre>" +
      "</div>";
  };

  /* ------------------------------------------------------------------ */
  /* 视觉小零件                                                          */
  /* ------------------------------------------------------------------ */

  CT.icons = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"></path></svg>',
    chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"></path></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="3"></rect><path d="M8 10V7a4 4 0 0 1 8 0v3"></path></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"></path></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"></path></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"></circle><path d="M12 7.5V12l3 2"></path></svg>',
    flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.5 3.5s.8 3.2-1.4 5.4C9 11 7 12.3 7 15.2A5.5 5.5 0 0 0 12.5 21a5.7 5.7 0 0 0 5.7-5.8c0-3.9-3-5.8-3-5.8s-.4 2.4-2.1 3.2c.3-3.6-.6-7.2-.6-9.1Z"></path></svg>',
    spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"></path></svg>',
    compass: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"></circle><path d="m15.5 8.5-2.1 4.9-4.9 2.1 2.1-4.9 4.9-2.1Z"></path></svg>',
    map: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 6 5-2 8 3 5-2v14l-5 2-8-3-5 2V6Z"></path><path d="M8 4v14M16 7v14"></path></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"></path><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"></path></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7V5Z"></path></svg>',
    refresh: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 6.7"></path><path d="M20 4v7h-7"></path></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M5 15V5a2 2 0 0 1 2-2h8"></path></svg>',
    user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"></circle><path d="M4.5 20a7.5 7.5 0 0 1 15 0"></path></svg>',
    sound: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z"></path><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"></path></svg>',
    volumeOff: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z"></path><path d="m17 9 5 5M22 9l-5 5"></path></svg>',
    target: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"></circle><circle cx="12" cy="12" r="4.5"></circle><circle cx="12" cy="12" r="1"></circle></svg>',
    code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"></path></svg>',
    flag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4M5 5h12l-1 4 3 4H5"></path></svg>',
    trophy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"></path><path d="M8 6H4v2a4 4 0 0 0 4 4M16 6h4v2a4 4 0 0 1-4 4M12 13v5M8 21h8M9 18h6"></path></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"></path></svg>',
    bulb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4"></path><path d="M8.5 14.5a6 6 0 1 1 7 0c-.8.7-1.2 1.5-1.3 2.5h-4.4c-.1-1-.5-1.8-1.3-2.5Z"></path></svg>',
    grid: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="2"></rect><rect x="13.5" y="3.5" width="7" height="7" rx="2"></rect><rect x="3.5" y="13.5" width="7" height="7" rx="2"></rect><rect x="13.5" y="13.5" width="7" height="7" rx="2"></rect></svg>',
    camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l1.5-2h7L17 8h3v11H4V8Z"></path><circle cx="12" cy="13" r="3.2"></circle></svg>',
    image: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"></rect><circle cx="9" cy="10" r="1.5"></circle><path d="m5.5 17 4.2-4.2 3.1 3 2.2-2.2 3.5 3.4"></path></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 11 16-7-7 16-2.2-6.8L4 11Z"></path><path d="M10.8 13.2 20 4"></path></svg>',
    settings: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M7 12h10M10 17h4"></path><circle cx="8" cy="7" r="1.6"></circle><circle cx="16" cy="12" r="1.6"></circle><circle cx="12" cy="17" r="1.6"></circle></svg>'
  };

  CT.icon = function (name) {
    return CT.icons[name] || "";
  };

  CT.starRow = function (stars, max) {
    var total = max || 3;
    var count = CT.clamp(Number(stars) || 0, 0, total);
    var out = '<span class="star-row" aria-label="' + count + " / " + total + ' 星">';
    for (var i = 0; i < total; i++) {
      out += '<span class="star ' + (i < count ? "is-on" : "") + '">' + CT.icon("star") + "</span>";
    }
    return out + "</span>";
  };

  CT.depthMeter = function (depth, options) {
    var value = CT.clamp(Number(depth) || 0, 0, 5);
    var opts = options || {};
    var out = '<span class="depth-meter" aria-label="建议深度 ' + value + ' / 5">';
    for (var i = 0; i < 5; i++) {
      out += '<i class="' + (i < value ? "is-on" : "") + '"></i>';
    }
    out += "</span>";
    if (opts.label !== false) {
      out += '<span class="depth-label">Lv.' + value + "</span>";
    }
    return out;
  };

  CT.mascot = function (mood, extraClass) {
    var happy = mood === "happy";
    var wow = mood === "wow";
    var eyes = happy
      ? '<path d="M72 105c4-5 10-5 14 0M112 105c4-5 10-5 14 0" fill="none" stroke="#8FE3C0" stroke-width="5" stroke-linecap="round"></path>'
      : '<circle cx="79" cy="105" r="' + (wow ? 9 : 7) + '" fill="#8FE3C0"></circle><circle cx="119" cy="105" r="' + (wow ? 9 : 7) + '" fill="#8FE3C0"></circle>';
    var mouth = happy
      ? '<path d="M90 124c6 7 18 7 24 0" fill="none" stroke="#F7F1E3" stroke-width="4" stroke-linecap="round"></path>'
      : '<path d="M94 124c4 4 10 4 14 0" fill="none" stroke="#F7F1E3" stroke-width="4" stroke-linecap="round"></path>';
    return '<svg class="mascot ' + (extraClass || "") + '" viewBox="0 0 200 220" role="img" aria-label="机器人小码">' +
      '<ellipse cx="100" cy="205" rx="52" ry="8" fill="#1E1B18" opacity=".12"></ellipse>' +
      '<path d="M100 38V22" stroke="#1E1B18" stroke-width="5" stroke-linecap="round"></path>' +
      '<circle cx="100" cy="16" r="7" fill="#F26B5E" stroke="#1E1B18" stroke-width="4"></circle>' +
      '<rect x="28" y="72" width="18" height="36" rx="9" fill="#F2B84B" stroke="#1E1B18" stroke-width="5"></rect>' +
      '<rect x="154" y="72" width="18" height="36" rx="9" fill="#F2B84B" stroke="#1E1B18" stroke-width="5"></rect>' +
      '<rect x="39" y="42" width="122" height="104" rx="38" fill="#FFFDF7" stroke="#1E1B18" stroke-width="6"></rect>' +
      '<rect x="55" y="69" width="90" height="60" rx="22" fill="#25211D"></rect>' +
      '<circle cx="68" cy="92" r="4" fill="#F26B5E"></circle><circle cx="132" cy="92" r="4" fill="#F26B5E"></circle>' +
      eyes + mouth +
      '<rect x="64" y="154" width="72" height="44" rx="17" fill="#F26B5E" stroke="#1E1B18" stroke-width="5"></rect>' +
      '<path d="M100 154v44" stroke="#1E1B18" stroke-width="3" opacity=".35"></path>' +
      '<path d="M64 166H46c-7 0-12 5-12 12v8" fill="none" stroke="#1E1B18" stroke-width="5" stroke-linecap="round"></path>' +
      '<path d="M136 166h18c7 0 12 5 12 12v8" fill="none" stroke="#1E1B18" stroke-width="5" stroke-linecap="round"></path>' +
      '<rect x="25" y="182" width="18" height="16" rx="7" fill="#69C9A3" stroke="#1E1B18" stroke-width="4"></rect>' +
      '<rect x="157" y="182" width="18" height="16" rx="7" fill="#69C9A3" stroke="#1E1B18" stroke-width="4"></rect>' +
      '<circle cx="100" cy="176" r="7" fill="#F7F1E3" stroke="#1E1B18" stroke-width="3"></circle>' +
      '<path d="M97 176h6M100 173v6" stroke="#1E1B18" stroke-width="2" stroke-linecap="round"></path>' +
      "</svg>";
  };

  CT.confetti = function (count) {
    var colors = ["#F26B5E", "#F2B84B", "#69C9A3", "#4D82C4", "#B7A6F6"];
    var n = count || 28;
    var out = '<div class="confetti" aria-hidden="true">';
    for (var i = 0; i < n; i++) {
      var left = 4 + Math.random() * 92;
      var delay = Math.random() * 0.6;
      var duration = 1.4 + Math.random() * 1.2;
      var rotate = Math.round(Math.random() * 360);
      var size = 6 + Math.round(Math.random() * 7);
      var color = colors[i % colors.length];
      out += '<i style="left:' + left.toFixed(1) + "%;--delay:" + delay.toFixed(2) + "s;--dur:" +
        duration.toFixed(2) + "s;--rot:" + rotate + "deg;--size:" + size + "px;--c:" + color + '"></i>';
    }
    return out + "</div>";
  };

  CT.progressBar = function (percent, tone) {
    return '<div class="progress-bar ' + (tone ? "progress-" + tone : "") + '">' +
      '<span style="width:' + CT.clamp(percent, 0, 100) + '%"></span></div>';
  };

  CT.languageSymbol = function (lang, size) {
    return '<span class="lang-symbol lang-symbol-' + (size || "md") + '" style="--lang-color:' + lang.color +
      ";--lang-deep:" + lang.deep + ";--lang-tint:" + lang.tint + '">' + CT.escapeHtml(lang.symbol) + "</span>";
  };

  CT.formatDate = function (iso) {
    if (!iso) return "刚刚";
    var date = new Date(iso);
    if (isNaN(date.getTime())) return "刚刚";
    var now = new Date();
    var diff = Math.floor((now - date) / 86400000);
    if (CT.dateKey(date) === CT.dateKey(now)) return "今天";
    if (diff === 1) return "昨天";
    if (diff > 1 && diff < 7) return diff + " 天前";
    return (date.getMonth() + 1) + " 月 " + date.getDate() + " 日";
  };

  /* 复制代码：事件委托的公共处理，player 与语言页都能用 */
  CT.copyFromButton = function (button) {
    var card = button.closest(".code-card");
    if (!card) return;
    var code = card.querySelector("code");
    var text = code ? code.textContent : "";
    var done = function () {
      button.classList.add("is-copied");
      var label = button.querySelector("span");
      if (label) label.textContent = "已复制";
      CT.toast("代码已复制，可以去你的编辑器里试试。", { tone: "mint", icon: "✓", duration: 2400 });
      window.setTimeout(function () {
        button.classList.remove("is-copied");
        if (label) label.textContent = "复制";
      }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  };

  function fallbackCopy(text, done) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); done(); } catch (err) {
      CT.toast("复制失败，请手动选中代码。", { tone: "coral", icon: "!" });
    }
    area.remove();
  }

  /* Esc 关闭弹层 */
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && document.body.classList.contains("modal-open")) {
      CT.closeModal();
    }
  });
})();
