/* 码途 CodeTrail · 闯关播放器 */
(function () {
  "use strict";

  var CT = window.CT;
  var esc = CT.escapeHtml;
  var STAGES = ["任务简报", "概念卡 1", "概念卡 2", "专业副本", "练习 1", "练习 2", "通关结算"];
  var EXT = { c: "c", python: "py", cpp: "cpp", java: "java", javascript: "js", matlab: "m" };
  var TYPE_LABEL = { choice: "选择题", input: "填空题", order: "排序题" };
  var session = null;

  function totalSteps() {
    return STAGES.length;
  }

  function starsForMistakes(wrong) {
    if (wrong >= 3) return 1;
    if (wrong >= 1) return 2;
    return 3;
  }

  function initCheckState(check) {
    var state = {
      attempts: 0,
      solved: false,
      revealed: false,
      selected: null,
      value: "",
      hint: false,
      order: null
    };
    if (check.type === "order") {
      state.order = CT.shuffle(check.lines.map(function (text, index) {
        return { text: text, id: index };
      }));
    }
    return state;
  }

  function normalize(value) {
    return String(value == null ? "" : value)
      .replace(/[\uFF01-\uFF5E]/g, function (ch) {
        return String.fromCharCode(ch.charCodeAt(0) - 0xFEE0);
      })
      .replace(/\u3000/g, " ")
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  function isCorrect(check, state) {
    if (check.type === "choice") {
      return Number(state.selected) === Number(check.answer);
    }
    if (check.type === "input") {
      var value = normalize(state.value);
      return (check.answers || []).some(function (answer) {
        return normalize(answer) === value;
      });
    }
    if (check.type === "order") {
      return state.order.every(function (item, index) { return item.id === index; });
    }
    return false;
  }

  function currentCheck() {
    if (session.step < 4) return null;
    var index = session.step - 4;
    return { check: session.level.checks[index], state: session.checks[index], index: index };
  }

  /* ------------------------------------------------------------------ */
  /* 启动                                                                */
  /* ------------------------------------------------------------------ */

  CT.player = {};

  CT.player.start = function (langId, levelId, root) {
    var found = CT.findLevel(langId, levelId);
    if (!found || !root) return false;
    var lang = found.lang;
    var level = found.level;

    session = {
      lang: lang,
      level: level,
      index: found.index,
      root: root,
      step: 0,
      checks: level.checks.map(initCheckState),
      wrong: 0,
      hints: 0,
      stars: 3,
      saved: false,
      result: null,
      badgesToasted: false
    };

    root.innerHTML = playerShell(lang, level);
    bind(root);
    renderStage(true);
    return true;
  };

  CT.player.rerender = function () {
    if (session && session.root) renderStage(false);
  };

  function playerShell(lang, level) {
    return '<div class="player-page" style="--lang:' + lang.color + ";--lang-deep:" + lang.deep +
      ";--lang-tint:" + lang.tint + '">' +
      '<div class="player-topbar">' +
      '<div class="player-topbar-inner">' +
      '<a class="player-back" href="#/language/' + lang.id + '" aria-label="回到航线图" title="回到航线图">' +
      CT.icon("arrowLeft") + "</a>" +
      '<div class="player-crumb"><span class="crumb-lang">' + esc(lang.name) + '</span><i>/</i><strong>第 ' +
      (level.order) + " 关</strong><span class=\"crumb-title\">" + esc(level.title) + "</span></div>" +
      '<div class="player-progress-wrap">' +
      '<div class="player-progress"><span id="player-progress-fill"></span></div>' +
      '<span class="player-progress-label" id="player-progress-label">1 / ' + totalSteps() + "</span>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="player-stage" id="player-stage"></div>' +
      "</div>";
  }

  function bind(root) {
    var stage = root.querySelector("#player-stage");
    if (!stage) return;

    stage.addEventListener("click", function (event) {
      var target = event.target.closest("[data-player]");
      if (!target) return;
      var action = target.getAttribute("data-player");

      if (action === "next") {
        var quiz = currentCheck();
        if (quiz && !quiz.state.solved && !quiz.state.revealed) {
          CT.toast("先把答案提交一下。", { tone: "yellow", icon: "!" });
          return;
        }
        if (session.step < totalSteps() - 1) {
          session.step += 1;
          CT.sound("click");
          renderStage(true);
        }
        return;
      }

      if (action === "prev") {
        if (session.step > 0) {
          session.step -= 1;
          renderStage(true);
        }
        return;
      }

      if (action === "goto-concepts") {
        session.step = 2;
        renderStage(true);
        return;
      }

      if (action === "option") {
        var quizState = currentCheck();
        if (!quizState || quizState.state.solved || quizState.state.revealed) return;
        quizState.state.selected = Number(target.getAttribute("data-index"));
        CT.$$(".option", stage).forEach(function (btn) {
          btn.classList.toggle("is-selected", Number(btn.getAttribute("data-index")) === quizState.state.selected);
        });
        var submit = stage.querySelector('[data-player="submit"]');
        if (submit) submit.disabled = false;
        CT.sound("click");
        return;
      }

      if (action === "move-up" || action === "move-down") {
        var current = currentCheck();
        if (!current || current.state.solved || current.state.revealed) return;
        var pos = Number(target.getAttribute("data-pos"));
        var nextPos = action === "move-up" ? pos - 1 : pos + 1;
        if (nextPos < 0 || nextPos >= current.state.order.length) return;
        var tmp = current.state.order[pos];
        current.state.order[pos] = current.state.order[nextPos];
        current.state.order[nextPos] = tmp;
        renderStage(false);
        CT.sound("click");
        return;
      }

      if (action === "hint") {
        var item = currentCheck();
        if (!item) return;
        item.state.hint = !item.state.hint;
        if (item.state.hint) session.hints += 1;
        renderStage(false);
        return;
      }

      if (action === "submit") {
        submitAnswer();
        return;
      }

      if (action === "retry") {
        CT.player.start(session.lang.id, session.level.id, session.root);
        return;
      }
    });

    stage.addEventListener("input", function (event) {
      var input = event.target.closest("#answer-input");
      if (!input) return;
      var item = currentCheck();
      if (!item) return;
      item.state.value = input.value;
      var submit = stage.querySelector('[data-player="submit"]');
      if (submit) submit.disabled = input.value.trim() === "";
    });

    stage.addEventListener("keydown", function (event) {
      if (event.key === "Enter" && event.target.id === "answer-input") {
        event.preventDefault();
        submitAnswer();
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* 渲染主流程                                                          */
  /* ------------------------------------------------------------------ */

  function renderStage(shouldScroll) {
    if (!session) return;
    var stage = session.root.querySelector("#player-stage");
    if (!stage) return;

    if (session.step === 0) stage.innerHTML = briefView();
    else if (session.step === 1) stage.innerHTML = conceptView(0);
    else if (session.step === 2) stage.innerHTML = conceptView(1);
    else if (session.step === 3) stage.innerHTML = fieldView();
    else if (session.step === 4) stage.innerHTML = quizView(0);
    else if (session.step === 5) stage.innerHTML = quizView(1);
    else stage.innerHTML = resultView();

    var percent = Math.round((session.step / (totalSteps() - 1)) * 100);
    var fill = session.root.querySelector("#player-progress-fill");
    var label = session.root.querySelector("#player-progress-label");
    if (fill) fill.style.width = percent + "%";
    if (label) label.textContent = (session.step + 1) + " / " + totalSteps();

    if (shouldScroll) {
      window.requestAnimationFrame(function () {
        window.scrollTo({ top: 0, behavior: "auto" });
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /* 简报 / 概念 / 专业副本                                              */
  /* ------------------------------------------------------------------ */

  function briefView() {
    var level = session.level;
    var lang = session.lang;
    var tags = (level.tags || []).map(function (tag) { return "<span>" + esc(tag) + "</span>"; }).join("");
    return '<div class="brief-view">' +
      '<div class="brief-copy">' +
      '<div class="eyebrow-row"><span class="eyebrow"><span class="live-dot"></span>' + esc(level.story.scene) + "</span>" +
      '<span class="edition">LEVEL ' + String(level.order).padStart(2, "0") + "</span></div>" +
      '<div class="level-eyebrow">' + esc(lang.name) + " · " + level.minutes + " 分钟 · " + level.xp + " XP</div>" +
      "<h1>" + esc(level.story.title) + "</h1>" +
      '<div class="brief-story">' + level.story.text + "</div>" +
      '<div class="mission-card"><span class="mission-label">' + CT.icon("target") + " 你的任务</span><p>" + level.story.mission + "</p></div>" +
      '<div class="level-tags">' + tags + "</div>" +
      '<div class="stage-actions brief-actions"><a class="btn btn-ghost" href="#/language/' + lang.id + '">' + CT.icon("arrowLeft") + " 回到航线</a>" +
      '<button type="button" class="btn btn-primary" data-player="next">接受任务 ' + CT.icon("arrow") + "</button></div>" +
      "</div>" +
      '<aside class="brief-aside">' +
      '<div class="mascot-scene">' +
      '<div class="speech-bubble">准备好了吗？这一关只有 ' + level.minutes + " 分钟。</div>" +
      CT.mascot("happy", "mascot-md") +
      "</div>" +
      '<div class="level-overview">' +
      '<span class="overview-label">THIS LEVEL</span>' +
      "<h3>本关包含</h3>" +
      "<ul><li><span>01</span> 2 张概念卡</li><li><span>02</span> 1 个专业副本</li><li><span>03</span> 2 道练习</li></ul>" +
      '<div class="overview-foot"><span>通关奖励</span><strong>' + level.xp + ' XP</strong></div>' +
      "</div>" +
      "</aside>" +
      "</div>";
  }

  function conceptView(index) {
    var concept = session.level.concepts[index];
    var lang = session.lang;
    var output = concept.output ? CT.outputBlock(concept.output) : "";
    return '<div class="concept-view">' +
      '<div class="stage-topline"><span class="stage-kicker">CONCEPT ' + String(index + 1).padStart(2, "0") + " / 02</span>" +
      '<span class="stage-hint">先读代码，再看解释</span></div>' +
      '<div class="concept-layout">' +
      '<article class="concept-copy">' +
      '<span class="concept-kicker">' + esc(concept.kicker) + "</span>" +
      "<h1>" + esc(concept.title) + "</h1>" +
      '<div class="concept-body">' + concept.body + "</div>" +
      (concept.note ? '<div class="concept-note"><span class="note-icon">' + CT.icon("bulb") + "</span><div>" + concept.note + "</div></div>" : "") +
      "</article>" +
      '<div class="concept-demo">' + CT.codeCard(concept.code, concept.filename, lang.id) + output +
      '<div class="demo-caption">' + CT.icon("spark") + " 示例 " + (index + 1) + " · 可以复制到本地改一改</div>" +
      "</div>" +
      "</div>" +
      '<div class="stage-actions"><button type="button" class="btn btn-ghost" data-player="prev">' + CT.icon("arrowLeft") + " 上一张</button>" +
      '<button type="button" class="btn btn-primary" data-player="next">' +
      (index === 0 ? "看懂了，下一张" : "进入专业副本") + " " + CT.icon("arrow") + "</button></div>" +
      "</div>";
  }

  function fieldView() {
    var level = session.level;
    var field = level.field;
    var lang = session.lang;
    var major = CT.major();
    var lens = major ? CT.getLens(major.id, level.category) : "";
    return '<div class="field-view">' +
      '<div class="field-stamp"><span class="field-stamp-mark">' + CT.icon("flag") + "</span>" +
      '<div><span>FIELD MISSION · ' + (major ? "专业副本" : "通用副本") + '</span><strong>' +
      (major ? major.icon + " " + esc(major.shortName) : "通用视角") + " × " + esc(lang.name) + "</strong></div>" +
      '<span class="field-stamp-no">FIELD / ' + String(level.order).padStart(2, "0") + "</span></div>" +
      '<div class="field-layout">' +
      '<article class="field-copy">' +
      '<span class="level-eyebrow">' + (major ? "把语法放回你的专业现场" : "把语法放回真实场景") + "</span>" +
      "<h1>" + esc(field.title) + "</h1>" +
      '<p class="field-text">' + field.text + "</p>" +
      (lens
        ? '<div class="lens-block"><span class="lens-label">' + CT.icon("compass") + " 专业镜头</span><p>" + esc(lens) + "</p></div>"
        : '<div class="lens-block is-unset"><span class="lens-label">' + CT.icon("compass") + " 通用镜头</span>" +
          "<p>还没有选择专业。选一个方向，这一关就会换上你的专业视角；也可以先按通用场景继续。</p>" +
          '<button type="button" class="text-link" data-action="open-major-picker">选择专业 ' + CT.icon("arrow") + "</button></div>") +
      '<div class="takeaway-block"><span class="takeaway-label">' + CT.icon("spark") + " 带走这个习惯</span><p>" + field.takeaway + "</p></div>" +
      "</article>" +
      '<div class="field-demo">' + CT.codeCard(field.code, field.filename, lang.id) + CT.outputBlock(field.output) + "</div>" +
      "</div>" +
      '<div class="stage-actions"><button type="button" class="btn btn-ghost" data-player="prev">' + CT.icon("arrowLeft") + " 回看概念</button>" +
      '<button type="button" class="btn btn-primary" data-player="next">我准备好了，开始挑战 ' + CT.icon("arrow") + "</button></div>" +
      "</div>";
  }

  /* ------------------------------------------------------------------ */
  /* 练习                                                                */
  /* ------------------------------------------------------------------ */

  function quizView() {
    var current = currentCheck();
    if (!current) return "";
    var check = current.check;
    var state = current.state;
    var lang = session.lang;
    var finished = state.solved || state.revealed;
    var possibleStars = starsForMistakes(session.wrong);
    var intro = {
      choice: "读一遍代码，再选一个最合适的答案。",
      input: "把答案写进输入框，单位、大小写都不必纠结。",
      order: "用上下箭头把代码排成正确顺序，再提交。"
    }[check.type] || "";

    return '<div class="quiz-view">' +
      '<div class="stage-topline"><span class="stage-kicker">CHECK ' + String(current.index + 1).padStart(2, "0") + " / 02</span>" +
      '<span class="quiz-kind">' + (TYPE_LABEL[check.type] || "练习") + "</span></div>" +
      '<div class="quiz-layout">' +
      '<article class="quiz-card">' +
      "<h1>" + esc(check.prompt) + "</h1>" +
      '<p class="quiz-intro">' + esc(intro) + "</p>" +
      (check.code ? CT.codeCard(check.code, check.filename || "snippet." + (EXT[lang.id] || "txt"), lang.id) : "") +
      quizBody(check, state) +
      (state.hint ? '<div class="hint-box"><span class="hint-label">' + CT.icon("bulb") + " 提示</span><p>" + esc(check.hint) + "</p></div>" : "") +
      feedbackView(check, state) +
      '<div class="quiz-actions">' +
      (finished
        ? '<button type="button" class="btn btn-ghost btn-sm" data-player="goto-concepts">' + CT.icon("book") + " 回看概念</button>" +
          '<button type="button" class="btn btn-primary" data-player="next">' +
          (current.index === 0 ? "下一题" : "查看战果") + " " + CT.icon("arrow") + "</button>"
        : '<button type="button" class="btn btn-ghost btn-sm" data-player="hint">' + CT.icon("bulb") + " " +
          (state.hint ? "收起提示" : "需要一点提示？") + "</button>" +
          '<button type="button" class="btn btn-primary" data-player="submit"' +
          (canSubmit(check, state) ? "" : " disabled") + ">确认答案 " + CT.icon("check") + "</button>") +
      "</div>" +
      "</article>" +
      '<aside class="quiz-aside">' +
      '<div class="quiz-mascot">' + CT.mascot(state.solved ? "happy" : "wow", "mascot-sm") +
      '<p>' + (state.solved ? "这一题拿下了。" : state.revealed ? "先收下正确答案，下一题再来。" : "别急，先把变量和输出在心里跑一遍。") + "</p></div>" +
      '<div class="star-potential">' +
      '<span class="aside-kicker">CURRENT RUN</span>' +
      "<h3>本次可得</h3>" +
      '<div class="potential-stars">' + starsForMistakes(session.wrong) + "<span>/ 3 星</span></div>" +
      '<p>答错会消耗星星：错 1–2 次得 2 星，错 3 次及以上得 1 星。提示不扣星。</p>' +
      '<div class="potential-meta"><span>已答错</span><strong>' + session.wrong + ' 次</strong></div>' +
      "</div>" +
      "</aside>" +
      "</div>" +
      "</div>";
  }

  function canSubmit(check, state) {
    if (check.type === "choice") return state.selected !== null;
    if (check.type === "input") return String(state.value || "").trim() !== "";
    return true;
  }

  function quizBody(check, state) {
    if (check.type === "choice") {
      return '<div class="option-list" role="radiogroup" aria-label="选项">' +
        (check.options || []).map(function (option, index) {
          var classes = ["option"];
          if (state.selected === index) classes.push("is-selected");
          if (state.solved && index === Number(check.answer)) classes.push("is-correct");
          if (state.revealed && index === Number(check.answer)) classes.push("is-correct");
          if ((state.revealed || state.solved) && state.selected === index && index !== Number(check.answer)) classes.push("is-wrong");
          return '<button type="button" class="' + classes.join(" ") + '" data-player="option" data-index="' + index + '"' +
            (state.solved || state.revealed ? " disabled" : "") + ' role="radio" aria-checked="' + (state.selected === index) + '">' +
            '<span class="option-letter">' + String.fromCharCode(65 + index) + "</span>" +
            '<span class="option-text">' + esc(option) + "</span>" +
            '<span class="option-mark">' + (state.solved && index === Number(check.answer) ? CT.icon("check") : "") + "</span>" +
            "</button>";
        }).join("") + "</div>";
    }

    if (check.type === "input") {
      return '<div class="input-answer">' +
        '<label for="answer-input">你的答案</label>' +
        '<div class="input-line"><input id="answer-input" type="text" value="' + esc(state.value) + '" placeholder="' +
        esc(check.placeholder || "在这里输入答案") + '" autocomplete="off" autocapitalize="off" spellcheck="false"' +
        (state.solved || state.revealed ? " disabled" : "") + ">" +
        '<span class="input-enter">Enter ↵</span></div>' +
        (state.revealed ? '<div class="answer-reveal"><span>参考答案</span><strong>' + esc((check.answers || [])[0]) + "</strong></div>" : "") +
        "</div>";
    }

    if (check.type === "order") {
      return '<div class="order-answer">' +
        '<p class="order-tip">按正确顺序排列这几行：</p>' +
        '<div class="order-list">' +
        state.order.map(function (item, position) {
          return '<div class="order-row"><span class="order-index">' + String(position + 1).padStart(2, "0") + "</span>" +
            "<code>" + esc(item.text) + "</code>" +
            '<div class="order-controls">' +
            '<button type="button" data-player="move-up" data-pos="' + position + '" aria-label="上移" ' +
            (position === 0 || state.solved || state.revealed ? "disabled" : "") + ">↑</button>" +
            '<button type="button" data-player="move-down" data-pos="' + position + '" aria-label="下移" ' +
            (position === state.order.length - 1 || state.solved || state.revealed ? "disabled" : "") + ">↓</button>" +
            "</div></div>";
        }).join("") +
        "</div>" +
        (state.revealed ? '<div class="answer-reveal"><span>正确顺序</span><div class="answer-code">' +
          check.lines.map(function (line) { return esc(line); }).join("\n") + "</div></div>" : "") +
        "</div>";
    }
    return "";
  }

  function feedbackView(check, state) {
    if (state.solved) {
      return '<div class="feedback is-correct"><div class="feedback-head">' + CT.icon("check") +
        "<strong>答对了</strong><span>推理成立</span></div><p>" + esc(check.explain) + "</p></div>";
    }
    if (state.revealed) {
      return '<div class="feedback is-reveal"><div class="feedback-head">' + CT.icon("bulb") +
        "<strong>先收下答案</strong><span>不扣经验，只影响星星</span></div><p>" + esc(check.explain) +
        "</p></div>";
    }
    if (state.attempts > 0) {
      return '<div class="feedback is-wrong"><div class="feedback-head">' + CT.icon("close") +
        "<strong>还差一点</strong><span>再试一次</span></div><p>" + (state.hint ? "提示已经放在上面了，顺着它再读一遍。" : esc(check.hint || "回到代码里，盯住变量和条件。")) + "</p></div>";
    }
    return "";
  }

  function submitAnswer() {
    var current = currentCheck();
    if (!current) return;
    var check = current.check;
    var state = current.state;
    if (state.solved || state.revealed) return;

    if (!canSubmit(check, state)) {
      CT.toast(check.type === "choice" ? "先选一个选项。" : "先写下你的答案。", { tone: "yellow", icon: "!" });
      return;
    }

    if (isCorrect(check, state)) {
      state.solved = true;
      CT.sound("correct");
      renderStage(false);
      return;
    }

    if (typeof CT.recordMistake === "function") {
      CT.recordMistake(session.lang.id, session.level.id, current.index, check);
    }
    state.attempts += 1;
    session.wrong += 1;
    CT.sound("wrong");
    if (state.attempts >= 2) {
      state.revealed = true;
    } else {
      var input = session.root.querySelector("#answer-input");
      if (input) input.focus();
    }
    renderStage(false);
  }

  /* ------------------------------------------------------------------ */
  /* 结算                                                                */
  /* ------------------------------------------------------------------ */

  function ensureResult() {
    if (session.result) return session.result;
    var stars = starsForMistakes(session.wrong);
    session.stars = stars;
    var saveResult = CT.completeLevel(session.lang.id, session.level.id, stars);
    session.result = {
      firstClear: saveResult ? saveResult.firstClear : true,
      xpGain: saveResult ? saveResult.xpGain : 0,
      bestStars: saveResult ? saveResult.bestStars : stars,
      badges: saveResult ? saveResult.badges : []
    };
    session.saved = true;
    CT.sound("level");
    if (typeof CT.renderHeader === "function") {
      CT.renderHeader(CT.currentRoute || { name: "learn" });
    }
    if (typeof CT.renderFooter === "function") CT.renderFooter();
    return session.result;
  }

  function resultView() {
    var result = ensureResult();
    var level = session.level;
    var lang = session.lang;
    var next = lang.levels[session.index + 1] || null;
    var stars = session.stars;
    var best = result.bestStars;
    var comment = stars === 3
      ? "推理很干净，一次就把条件跑对了。"
      : stars === 2
        ? "有几处小磕绊，但你自己走出来了。"
        : "通关比完美重要。下一关再收紧一点。";
    var badges = result.badges || [];
    var badgeHtml = badges.length
      ? '<div class="result-badges"><span class="result-badges-label">新徽章解锁</span><div>' +
        badges.map(function (badge) {
          return '<span class="result-badge badge-' + badge.tone + '"><b>' + badge.icon + "</b>" + esc(badge.name) + "</span>";
        }).join("") + "</div></div>"
      : "";
    var recap = (level.recap || []).map(function (line) { return "<li>" + esc(line) + "</li>"; }).join("");

    window.setTimeout(function () {
      if (!session || session.badgesToasted) return;
      session.badgesToasted = true;
      badges.forEach(function (badge, i) {
        window.setTimeout(function () {
          CT.toast("解锁徽章「" + badge.name + "」", { tone: "yellow", icon: badge.icon, title: "成就达成", duration: 5200 });
          CT.sound("unlock");
        }, 500 + i * 650);
      });
    }, 500);

    return '<div class="result-view">' + CT.confetti(30) +
      '<div class="result-hero">' +
      '<span class="result-kicker">' + (result.firstClear ? "LEVEL CLEAR · 首次通关" : "PRACTICE CLEAR · 复习完成") + "</span>" +
      '<div class="result-stars" aria-label="获得 ' + stars + ' 星">' +
      [0, 1, 2].map(function (i) {
        return '<span class="big-star ' + (i < stars ? "is-on" : "") + '" style="--i:' + i + '">' + CT.icon("star") + "</span>";
      }).join("") + "</div>" +
      "<h1>" + esc(level.title) + "</h1>" +
      '<p class="result-comment">' + comment + (best > stars ? " 历史最佳 " + best + " 星。" : "") + "</p>" +
      '<div class="result-stats">' +
      '<div><strong>' + (result.xpGain ? "+" + result.xpGain : "0") + "</strong><span>XP</span></div>" +
      '<div><strong>' + session.wrong + "</strong><span>本次答错</span></div>" +
      '<div><strong>' + session.hints + "</strong><span>使用提示</span></div>" +
      '<div><strong>' + session.stars + "</strong><span>本次星星</span></div>" +
      "</div>" +
      badgeHtml +
      '<div class="result-layout">' +
      '<div class="recap-card"><span class="recap-label">' + CT.icon("spark") + " 本关带走</span><ul>" + recap + "</ul></div>" +
      '<aside class="result-mascot">' + CT.mascot("happy", "mascot-sm") +
      "<p>" + (result.firstClear ? "护照上又多了一枚章。" : "复习也是进度，手感会留下来的。") + "</p></aside>" +
      "</div>" +
      '<div class="result-actions">' +
      (next
        ? '<a class="btn btn-primary" href="#/learn/' + lang.id + "/" + next.id + '">下一关：' + esc(next.title) + " " + CT.icon("arrow") + "</a>"
        : '<a class="btn btn-primary" href="#/language/' + lang.id + '">全岛通关 · 回到航线图 ' + CT.icon("arrow") + "</a>") +
      '<a class="btn btn-ghost" href="#/language/' + lang.id + '">回到航线图</a>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-player="retry">' + CT.icon("refresh") + " 再练一次</button>" +
      "</div>" +
      "</div>" +
      '<aside class="result-side">' +
      '<div class="result-side-card"><span class="aside-kicker">NEXT UP</span>' +
      (next ? "<h3>" + esc(next.title) + "</h3><p>" + esc(next.summary) + "</p>" +
        '<a class="text-link" href="#/learn/' + lang.id + "/" + next.id + '">直接进入 ' + CT.icon("arrow") + "</a>"
        : "<h3>这座岛走完了</h3><p>回首页看看其他语言，或者打开专业罗盘，规划下一段航线。</p>" +
          '<a class="text-link" href="#/">回到首页 ' + CT.icon("arrow") + "</a>") +
      "</div>" +
      '<div class="result-side-card result-side-quote"><span class="quote-mark">“</span><p>把示例改一行，再跑一次。能预测结果，才算真的会了。</p><span class="quote-by">— 小码</span></div>' +
      "</aside>" +
      "</div>";
  }
})();
