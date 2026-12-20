/* 码途 CodeTrail · 页面视图 */
(function () {
  "use strict";

  var CT = window.CT;
  var esc = CT.escapeHtml;

  CT.views = {};

  /* 每个入口都对应一个独立页面，首页只负责指路。 */
  function journeyStart(major) {
    if (major === undefined) major = CT.major();
    var topRec = (major && major.recommendations || [])[0] || null;
    var topLang = topRec ? CT.getLanguage(topRec.langId) : (CT.data.languages || [])[0];
    var startHref = topLang ? "#/language/" + topLang.id : "#/languages";
    var startIndex = topLang
      ? topLang.levels.findIndex(function (level) { return !CT.isCompleted(level.id); })
      : -1;

    if (topLang && startIndex >= 0) {
      var current = CT.levelStatus(topLang.id, startIndex);
      startHref = current === "locked"
        ? "#/language/" + topLang.id
        : "#/learn/" + topLang.id + "/" + topLang.levels[startIndex].id;
    } else if (topLang) {
      startHref = "#/language/" + topLang.id;
    }

    return { href: startHref, rec: topRec, lang: topLang, index: startIndex };
  }

  function languageChips(langs) {
    return (langs || []).map(function (lang) {
      return '<span class="portal-lang" style="--lang:' + lang.color + '">' + esc(lang.symbol) + "</span>";
    }).join("");
  }

  function reviewDueLabel(item) {
    if (item.due) return "今天该复习";
    var wait = item.dueAt - Date.now();
    if (wait < 60 * 60 * 1000) return Math.max(1, Math.ceil(wait / 60000)) + " 分钟后";
    if (wait < 12 * 60 * 60 * 1000) return "今天稍后";
    var days = Math.ceil(wait / (24 * 60 * 60 * 1000));
    return days <= 1 ? "明天" : days + " 天后";
  }

  /* ------------------------------------------------------------------ */
  /* 全站页头 / 页脚                                                     */
  /* ------------------------------------------------------------------ */

  CT.renderHeader = function (route) {
    var header = document.getElementById("site-header");
    if (!header) return;
    var major = CT.major();
    var stats = CT.stats();
    var name = route && route.name ? route.name : "home";
    var onLanguages = name === "languages" || name === "language" || name === "learn";
    var onMajors = name === "majors";
    var onProfile = name === "profile" || name === "review";
    var initial = (CT.state.nickname || "码").trim().charAt(0) || "码";

    header.innerHTML =
      '<div class="header-inner">' +
      '<a class="brand" href="#/" aria-label="码途 CodeTrail 首页">' +
      '<span class="brand-mark" aria-hidden="true"><span>码</span></span>' +
      '<span class="brand-copy"><strong>码途</strong><span>CodeTrail</span></span>' +
      "</a>" +
      '<nav class="main-nav" aria-label="主导航">' +
      '<a href="#/" class="nav-link ' + (name === "home" ? "is-active" : "") + '">首页</a>' +
      '<a href="#/languages" class="nav-link ' + (onLanguages ? "is-active" : "") + '">语言群岛</a>' +
      '<a href="#/majors" class="nav-link ' + (onMajors ? "is-active" : "") + '">专业罗盘</a>' +
      '<a href="#/profile" class="nav-link ' + (onProfile ? "is-active" : "") + '">我的档案</a>' +
      "</nav>" +
      '<div class="header-tools">' +
      '<a class="ask-pill ' + (name === "ask" ? "is-active" : "") + '" href="#/ask" title="拍照问小码" aria-label="拍照问小码">' +
      '<span class="ask-pill-icon">' + CT.icon("camera") + "</span>" +
      '<span class="ask-pill-name">拍题问</span></a>' +
      '<button type="button" class="major-pill ' + (major ? "" : "is-unset") + '" data-action="open-major-picker" title="' +
      (major ? "切换专业" : "选择专业") + '">' +
      '<span class="major-pill-icon">' + (major ? major.icon : CT.icon("compass")) + "</span>" +
      '<span class="major-pill-name">' + esc(major ? major.shortName : "选专业") + "</span>" +
      '<span class="major-pill-swap">' + (major ? "切换" : "开始") + "</span>" +
      "</button>" +
      '<span class="streak-pill" title="连续学习 ' + stats.streak + ' 天">' +
      CT.icon("flame") + "<strong>" + stats.streak + "</strong></span>" +
      '<a class="xp-pill" href="#/profile" title="查看经验值与档案">' +
      '<span class="xp-tag">XP</span><strong>' + stats.xp + "</strong></a>" +
      '<a class="avatar" href="#/profile" aria-label="我的档案" title="' + esc(CT.state.nickname) + '">' +
      '<span class="avatar-inner">' + esc(initial) + "</span>" +
      "</a>" +
      "</div>" +
      "</div>";
  };

  CT.renderFooter = function () {
    var footer = document.getElementById("site-footer");
    if (!footer) return;
    footer.innerHTML =
      '<div class="footer-inner">' +
      '<div class="footer-brand">' +
      '<span class="brand-mark brand-mark-sm" aria-hidden="true"><span>码</span></span>' +
      '<div><strong>码途 CodeTrail</strong><p>把第一行代码，走成你的专业现场。</p></div>' +
      "</div>" +
      '<div class="footer-links">' +
      '<a href="#/languages">语言群岛</a>' +
      '<a href="#/majors">专业罗盘</a>' +
      '<a href="#/how">闯关手册</a>' +
      '<a href="#/ask">拍照问小码</a>' +
      '<a href="#/review">错题复习</a>' +
      '<a href="#/profile">我的档案</a>' +
      "</div>" +
      '<p class="footer-note">为大学新生做的编程闯关手册 · 进度保存在你的浏览器本地 · 2026</p>' +
      "</div>";
  };

  /* ------------------------------------------------------------------ */
  /* 首页                                                                */
  /* ------------------------------------------------------------------ */

  CT.views.home = function () {
    var major = CT.major();
    var stats = CT.stats();
    var rank = CT.rank();
    var start = journeyStart(major);
    var startHref = start.href;
    var startLabel = stats.done ? "继续学习" : "开始第一关";
    var allLangs = CT.data.languages || [];
    var majorLangs = major
      ? major.recommendations.map(function (rec) { return CT.getLanguage(rec.langId); }).filter(Boolean)
      : [];
    var portalPct = stats.maxStars ? Math.round(stats.stars / stats.maxStars * 100) : 0;

    var heroStats =
      '<div class="hero-stats">' +
      '<div><strong>06</strong><span>门语言</span></div>' +
      '<div><strong>31</strong><span>个关卡</span></div>' +
      '<div><strong>08</strong><span>个专业</span></div>' +
      '<div><strong>' + stats.stars + '<em>/' + stats.maxStars + "</em></strong><span>已收集星星</span></div>" +
      "</div>";

    return '<div class="page home-page">' +
      '<section class="hero">' +
      '<div class="hero-copy">' +
      '<div class="eyebrow-row">' +
      '<span class="eyebrow"><span class="live-dot"></span>给大学新生的编程闯关手册</span>' +
      '<span class="edition">2026 · FIRST EDITION</span>' +
      "</div>" +
      '<h1 class="hero-title">从第一行代码，<br><span class="marker">走到你的专业现场<svg class="marker-stroke" viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true"><path d="M3 12C70 4 160 3 297 9" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"></path></svg></span></h1>' +
      '<p class="hero-lead">六座语言岛，三十一个关卡。先让程序跑起来，再回到你的专业里，看看这行代码究竟能点亮什么。</p>' +
      '<div class="hero-actions">' +
      '<a class="btn btn-primary" href="' + startHref + '">' +
      '<span class="btn-icon">' + CT.icon("play") + "</span>" + startLabel +
      '<span class="btn-arrow">' + CT.icon("arrow") + "</span></a>" +
      '<a class="btn btn-ghost" href="#/languages">先逛语言群岛</a>' +
      "</div>" +
      '<div class="hero-meta">' +
      '<span class="meta-avatar-stack"><i>⚡</i><i>🐍</i><i>🛠️</i></span>' +
      (major
        ? '<span>当前为 <strong>' + esc(major.name) + "</strong> 定制 · " + esc(rank.name) + "</span>"
        : '<span>还没有选择专业 · <button type="button" class="text-link" data-action="open-major-picker">去选一个</button></span>') +
      "</div>" +
      heroStats +
      "</div>" +
      '<div class="hero-visual" aria-label="码途学习护照">' +
      '<div class="hero-orbit orbit-a" aria-hidden="true"></div>' +
      '<div class="hero-orbit orbit-b" aria-hidden="true"></div>' +
      '<span class="float-note note-a">C · 让设备听懂指令</span>' +
      '<span class="float-note note-b">Python · 把数据看明白</span>' +
      '<span class="float-note note-c">MATLAB · 把模型跑起来</span>' +
      '<div class="passport-card">' +
      '<div class="passport-head"><span>CODE TRAIL</span><span>STUDY PASSPORT</span></div>' +
      '<div class="passport-body">' +
      '<div class="passport-photo">' + CT.mascot("happy", "mascot-sm") + "</div>" +
      '<div class="passport-fields">' +
      '<span class="passport-label">持照人 / HOLDER</span>' +
      '<strong class="passport-name">' + esc(CT.state.nickname) + "</strong>" +
      '<span class="passport-label">专业 / MAJOR</span>' +
      (major
        ? '<strong>' + major.icon + " " + esc(major.name) + "</strong>"
        : '<strong class="passport-major-unset">待选择</strong>' +
          '<button type="button" class="passport-pick-major" data-action="open-major-picker">选择专业 ' + CT.icon("arrow") + "</button>") +
      '<span class="passport-label">当前等级 / RANK</span>' +
      '<strong>' + esc(rank.name) + "</strong>" +
      "</div>" +
      "</div>" +
      '<div class="passport-foot">' +
      '<span class="passport-code">NO. 2026 · CT</span>' +
      '<span class="passport-stamp">PLAY<br>LEARN<br>BUILD</span>' +
      "</div>" +
      "</div>" +
      '<div class="hero-badge"><strong>' + stats.done + "</strong><span>/ " + stats.totalLevels + " 关已盖章</span></div>" +
      "</div>" +
      "</section>" +

      '<div class="ticker" aria-hidden="true"><div class="ticker-track">' +
      "<span>先跑起来 · 再想原理</span><i>✦</i><span>每关都有一个专业副本</span><i>✦</i>" +
      "<span>答错可以重来</span><i>✦</i><span>星星记录你的推理质量</span><i>✦</i>" +
      "<span>进度只存在你的浏览器</span><i>✦</i><span>第一关只要 7 分钟</span><i>✦</i>" +
      "<span>先跑起来 · 再想原理</span><i>✦</i><span>每关都有一个专业副本</span><i>✦</i>" +
      "<span>答错可以重来</span><i>✦</i><span>星星记录你的推理质量</span><i>✦</i>" +
      "<span>进度只存在你的浏览器</span><i>✦</i><span>第一关只要 7 分钟</span><i>✦</i>" +
      "</div></div>" +

      '<section class="section portal-section">' +
      '<div class="section-head portal-head">' +
      '<div class="section-title-wrap"><span class="section-index">01</span><span class="section-kicker">START HERE</span>' +
      "<h2>四扇门，各走各的航线</h2></div>" +
      '<p class="section-lead">首页只负责指路。语言、专业、玩法和档案各自成页，点进去再慢慢看，不用在一屏里挤完。</p>' +
      "</div>" +
      '<div class="portal-grid">' +

      '<a class="portal-card portal-languages" href="#/languages">' +
      '<span class="portal-index">01</span>' +
      '<span class="portal-kicker">LANGUAGE ISLANDS</span>' +
      '<span class="portal-icon">' + CT.icon("code") + "</span>" +
      "<h3>语言群岛</h3>" +
      "<p>六座岛，三十一关。先挑一个看着顺眼的入口，航线会自己长出来。</p>" +
      '<span class="portal-chips">' + languageChips(allLangs) + "</span>" +
      '<span class="portal-foot"><span>6 门语言 · 31 关</span><span class="portal-enter">打开群岛 ' + CT.icon("arrow") + "</span></span>" +
      "</a>" +

      '<a class="portal-card portal-major" href="#/majors"' + (major ? ' style="--portal-accent:' + major.color + '"' : "") + ">" +
      '<span class="portal-index">02</span>' +
      '<span class="portal-kicker">MAJOR COMPASS</span>' +
      '<span class="portal-icon">' + (major ? major.icon : CT.icon("compass")) + "</span>" +
      "<h3>" + (major ? esc(major.name) : "专业罗盘") + "</h3>" +
      "<p>" + (major
        ? "你的主修、辅修和专业工具都在这里。想换一副眼镜看代码，随时可以重新选。"
        : "还没选择专业。进去选一个方向，或先看看八个专业各自会把代码带到哪些现场。") + "</p>" +
      '<span class="portal-chips">' + (major ? languageChips(majorLangs) : '<span class="portal-badge">8 个方向</span><span class="portal-badge">随时可换</span>') + "</span>" +
      '<span class="portal-foot"><span>' + (major ? "已为你的专业定制" : "选一个方向再出发") + '</span><span class="portal-enter">' +
      (major ? "查看专业航线 " : "去选专业 ") + CT.icon("arrow") + "</span></span>" +
      "</a>" +

      '<a class="portal-card portal-how" href="#/how">' +
      '<span class="portal-index">03</span>' +
      '<span class="portal-kicker">HOW A LEVEL WORKS</span>' +
      '<span class="portal-icon">' + CT.icon("book") + "</span>" +
      "<h3>闯关手册</h3>" +
      "<p>一关七步：简报、两张概念卡、一个专业副本、两道练习，最后盖章。每一关都短，但完整。</p>" +
      '<span class="portal-flow"><span>概念 ×2</span><i>→</i><span>专业副本</span><i>→</i><span>练习 ×2</span></span>' +
      '<span class="portal-foot"><span>7 步 · 7–15 分钟</span><span class="portal-enter">看看怎么玩 ' + CT.icon("arrow") + "</span></span>" +
      "</a>" +

      '<a class="portal-card portal-profile" href="#/profile">' +
      '<span class="portal-index">04</span>' +
      '<span class="portal-kicker">STUDY PASSPORT</span>' +
      '<span class="portal-icon">' + CT.icon("user") + "</span>" +
      "<h3>我的档案</h3>" +
      "<p>护照、星星、徽章和最近盖章。进度只存在浏览器里，下一次打开还会在原地等你。</p>" +
      '<span class="portal-stats"><span><strong>' + stats.xp + "</strong> XP</span><span><strong>" + stats.stars + "</strong> 星</span><span><strong>" + stats.badges + "</strong> 徽章</span></span>" +
      '<span class="portal-progress"><i style="width:' + portalPct + '%"></i></span>' +
      '<span class="portal-foot"><span>' + stats.done + " / " + stats.totalLevels + ' 关已盖章</span><span class="portal-enter">翻翻护照 ' + CT.icon("arrow") + "</span></span>" +
      "</a>" +

      "</div>" +

      '<a class="ask-strip" href="#/ask">' +
      '<span class="ask-strip-icon">' + CT.icon("camera") + "</span>" +
      '<span class="ask-strip-copy">' +
      '<span class="ask-strip-kicker">STUCK ON A LINE?</span>' +
      "<strong>拍下来，问小码。</strong>" +
      "<span>代码报错、题目截图、看不懂的一行——拍清楚，写一句问题，小码帮你看。</span>" +
      "</span>" +
      '<span class="ask-strip-cta">拍照提问 ' + CT.icon("arrow") + "</span>" +
      "</a>" +

      "</section>" +
      "</div>";
  };

  /* ------------------------------------------------------------------ */
  /* 独立页面：语言群岛 / 专业罗盘 / 闯关手册                            */
  /* ------------------------------------------------------------------ */

  CT.views.languages = function () {
    var major = CT.major();
    var start = journeyStart(major);
    var cards = (CT.data.languages || []).map(function (lang) { return languageCard(lang); }).join("");

    return '<div class="page standalone-page languages-page">' +
      '<nav class="breadcrumb" aria-label="面包屑"><a href="#/">首页</a><span>/</span><strong>语言群岛</strong></nav>' +
      '<section class="section language-section page-section" id="languages">' +
      '<div class="section-head">' +
      '<div class="section-title-wrap"><span class="section-index">01</span><span class="section-kicker">LANGUAGE ISLANDS</span>' +
      "<h2>选一座岛，开始你的航线</h2></div>" +
      '<p class="section-lead">没有「最好的语言」，只有此刻最适合你的入口。每座岛都能独立开始，随时换航线。</p>' +
      "</div>" +
      recommendationBanner(major, start.rec, start.lang) +
      '<div class="language-grid">' + cards + "</div>" +
      '<div class="section-foot-note"><span class="hand-arrow" aria-hidden="true">↳</span> ' +
      (major ? "推荐是按专业给的，但好奇心永远可以越界。" : "还没有选择专业？先选一个，推荐会更有方向。") +
      '<a class="text-link" href="#/majors">' + (major ? "换个专业看看 " : "去选专业 ") + CT.icon("arrow") + "</a></div>" +
      "</section>" +
      "</div>";
  };

  CT.views.majors = function () {
    var major = CT.major();

    return '<div class="page standalone-page majors-page">' +
      '<nav class="breadcrumb" aria-label="面包屑"><a href="#/">首页</a><span>/</span><strong>专业罗盘</strong></nav>' +
      '<section class="section compass-section page-section" id="compass">' +
      '<div class="section-head">' +
      '<div class="section-title-wrap"><span class="section-index">01</span><span class="section-kicker">MAJOR COMPASS</span>' +
      "<h2>你的专业，会怎么用到代码？</h2></div>" +
      '<p class="section-lead">选专业不是贴标签，而是换一副眼镜。看看未来四年，代码可能在哪些现场出现。</p>' +
      "</div>" +
      '<div class="compass-layout">' +
      '<aside class="major-rail" aria-label="专业列表">' +
      '<div class="rail-head"><span>' + CT.icon("compass") + " 专业罗盘</span><small>8 个方向</small></div>" +
      majorTiles(major ? major.id : "") +
      '<p class="rail-note">点一个专业，右侧会展开推荐语言、学习深度和真实用例。</p>' +
      "</aside>" +
      '<div class="major-detail" id="major-detail">' + majorDetail(major) + "</div>" +
      "</div>" +
      "</section>" +
      "</div>";
  };

  CT.views.how = function () {
    var major = CT.major();
    var start = journeyStart(major);
    var startLabel = CT.stats().done ? "继续学习" : "现在就出发";

    return '<div class="page standalone-page how-page">' +
      '<nav class="breadcrumb" aria-label="面包屑"><a href="#/">首页</a><span>/</span><strong>闯关手册</strong></nav>' +
      '<section class="section how-section page-section">' +
      '<div class="section-head">' +
      '<div class="section-title-wrap"><span class="section-index">01</span><span class="section-kicker">HOW A LEVEL WORKS</span>' +
      "<h2>一关，是一次完整的小冒险</h2></div>" +
      '<p class="section-lead">不堆知识点。每关只留两根支柱、两道练习，和一个把你带回专业的副本。</p>' +
      "</div>" +
      '<div class="how-grid">' +
      '<article class="how-card how-card-coral"><span class="how-num">01</span><div class="how-icon">' + CT.icon("book") + "</div>" +
      "<h3>先看懂两个概念</h3><p>用一张生活化的概念卡讲清「为什么」，再配一段能立刻读懂的代码。</p>" +
      '<span class="how-tag">2 张概念卡</span></article>' +
      '<article class="how-card how-card-yellow"><span class="how-num">02</span><div class="how-icon">' + CT.icon("target") + "</div>" +
      "<h3>亲手做两道题</h3><p>选择、填空、排序轮换出现。答错不扣分，但会少一颗星——推理过程比运气值钱。</p>" +
      '<span class="how-tag">2 道练习 · 可重试</span></article>' +
      '<article class="how-card how-card-mint"><span class="how-num">03</span><div class="how-icon">' + CT.icon("code") + "</div>" +
      "<h3>盖一个专业章</h3><p>把刚学的语法放回你的专业现场：一段真实风格的代码，一个能带走的工程习惯。</p>" +
      '<span class="how-tag">1 个专业副本</span></article>' +
      "</div>" +
      '<div class="level-anatomy">' +
      '<span class="anatomy-label">一关的节奏</span>' +
      '<div class="anatomy-flow"><span>概念 A</span><i>→</i><span>概念 B</span><i>→</i><span>专业副本</span><i>→</i><span>练习 ×2</span><i>→</i><span class="anatomy-end">结算星星</span></div>' +
      '<span class="anatomy-time">' + CT.icon("clock") + " 7–15 分钟 / 关</span>" +
      "</div>" +
      "</section>" +
      '<section class="final-cta">' +
      '<div class="cta-mascot">' + CT.mascot("wow") + "</div>" +
      '<div class="cta-copy"><span class="section-kicker">READY WHEN YOU ARE</span>' +
      "<h2>第一关，只要 7 分钟。</h2>" +
      "<p>不用先装环境，不用先看完一本厚书。先让屏幕亮起一句话，剩下的路会在脚下长出来。</p></div>" +
      '<a class="btn btn-ink" href="' + start.href + '">' + startLabel + " " + CT.icon("arrow") + "</a>" +
      "</section>" +
      "</div>";
  };

  function languageCard(lang) {
    var progress = CT.langProgress(lang);
    var rec = CT.recommendationFor(lang.id);
    var recBadge = !CT.major()
      ? '<span class="rec-pill rec-pill-muted">通用路线 · 待选专业</span>'
      : rec
        ? '<span class="rec-pill">' + esc(rec.role) + " · 深度 Lv." + rec.depth + "</span>"
        : '<span class="rec-pill rec-pill-muted">自由探索</span>';
    var diff = "";
    for (var i = 0; i < 3; i++) diff += '<i class="' + (i < lang.difficulty ? "is-on" : "") + '"></i>';
    var progressText = progress.done
      ? progress.done + " / " + progress.total + " 关 · " + progress.stars + " 星"
      : "尚未出发";
    return '<a class="language-card" href="#/language/' + lang.id + '" style="--lang:' + lang.color +
      ";--lang-deep:" + lang.deep + ";--lang-tint:" + lang.tint + '">' +
      '<div class="lang-card-top">' +
      CT.languageSymbol(lang, "md") +
      '<div class="lang-diff" title="' + esc(lang.difficultyLabel) + '"><span class="diff-dots">' + diff + "</span>" +
      "<small>" + esc(lang.difficultyLabel) + "</small></div>" +
      "</div>" +
      '<div class="lang-card-title"><h3>' + esc(lang.name) + "</h3><span>" + esc(lang.kicker) + "</span></div>" +
      '<p class="lang-card-desc">' + esc(lang.tagline) + "</p>" +
      '<div class="lang-card-meta"><span>' + lang.levels.length + " 关</span><span>" + esc(lang.hours) + "</span></div>" +
      '<div class="lang-card-progress">' +
      "<div><span>" + progressText + "</span><strong>" + progress.percent + "%</strong></div>" +
      CT.progressBar(progress.percent) +
      "</div>" +
      '<div class="lang-card-foot">' + recBadge +
      '<span class="enter-link">进入 <i>' + CT.icon("arrow") + "</i></span></div>" +
      "</a>";
  }

  function recommendationBanner(major, rec, lang) {
    if (!major) {
      return '<div class="rec-banner rec-banner-unset">' +
        '<div class="rec-banner-main">' +
        '<span class="rec-orb">' + CT.icon("compass") + "</span>" +
        '<div class="rec-copy"><span class="rec-eyebrow">专业罗盘 · 还差一步</span>' +
        "<h3>先选一个专业，再看你的推荐航线。</h3>" +
        "<p>码途不会替你预设专业。选定后，六座语言岛会按你的方向标注主修 / 辅修与建议深度；现在也可以先按兴趣逛。</p></div>" +
        "</div>" +
        '<div class="rec-banner-side"><button type="button" class="btn btn-ink btn-sm" data-action="open-major-picker">选择专业 ' + CT.icon("arrow") + "</button></div></div>";
    }
    if (!rec || !lang) {
      return '<div class="rec-banner" style="--major:' + major.color + ";--major-tint:" + major.tint + '">' +
        '<div class="rec-banner-main"><span class="rec-orb">' + major.icon +
        '</span><div><span class="rec-eyebrow">为「' + esc(major.name) + '」定制</span><h3>这个方向还没有默认起点。</h3>' +
        "<p>先任选一座语言岛试试手感；专业推荐还在整理中。</p></div></div></div>";
    }
    return '<div class="rec-banner" style="--major:' + major.color + ";--major-tint:" + major.tint + '">' +
      '<div class="rec-banner-main">' +
      '<span class="rec-orb">' + major.icon + "</span>" +
      '<div class="rec-copy">' +
      '<span class="rec-eyebrow">为「' + esc(major.name) + '」定制 · 本专业首选</span>' +
      '<h3>建议从 <em>' + esc(lang.name) + "</em> 开始，把这条主线走通。</h3>" +
      "<p>" + rec.reason + "</p>" +
      '<div class="rec-tags"><span class="rec-tag rec-tag-strong">' + esc(rec.role) + "</span>" +
      "<span>建议深度 Lv." + rec.depth + " / 5</span><span>" + esc(rec.hours) + "</span></div>" +
      "</div>" +
      "</div>" +
      '<div class="rec-banner-side">' +
      '<div class="rec-depth">' + CT.depthMeter(rec.depth) + "<small>建议学习深度</small></div>" +
      '<a class="btn btn-ink btn-sm" href="#/language/' + lang.id + '">从 ' + esc(lang.name) + " 开始 " + CT.icon("arrow") + "</a>" +
      "</div>" +
      "</div>";
  }

  function majorTiles(activeId) {
    return (CT.data.majors || []).map(function (major) {
      var first = (major.recommendations || [])[0];
      var firstLang = first ? CT.getLanguage(first.langId) : null;
      var hint = firstLang ? "主推 " + firstLang.name + " · " + major.recommendations.length + " 门" : "看看航线";
      return '<button type="button" class="major-tile ' + (major.id === activeId ? "is-active" : "") +
        '" data-action="set-major" data-major="' + major.id + '" style="--major:' + major.color +
        ";--major-tint:" + major.tint + '">' +
        '<span class="major-tile-icon">' + major.icon + "</span>" +
        '<span class="major-tile-copy"><strong>' + esc(major.shortName) + "</strong><small>" + esc(hint) + "</small></span>" +
        '<span class="major-tile-chev">' + CT.icon("chevron") + "</span>" +
        "</button>";
    }).join("");
  }

  function majorDetail(major) {
    if (!major) {
      return '<article class="major-panel major-panel-empty">' +
        '<div class="major-empty-copy">' +
        '<span class="panel-kicker">MAJOR PROFILE</span>' +
        "<h3>先选一个专业，<br>看看代码会落在哪里。</h3>" +
        "<p>码途不预设你的方向。选择一个最接近的专业，这里会展开推荐语言、建议学习深度和真实专业场景。</p>" +
        '<button type="button" class="btn btn-primary" data-action="open-major-picker">打开专业罗盘 ' + CT.icon("arrow") + "</button>" +
        '<div class="major-empty-note">' + CT.icon("bulb") + " 不确定也没关系，之后随时能改。</div>" +
        "</div>" +
        '<div class="major-empty-art" aria-hidden="true">' + CT.mascot("happy", "mascot-sm") + "</div>" +
        "</article>";
    }
    var recs = (major.recommendations || []).map(function (rec, index) {
      var lang = CT.getLanguage(rec.langId);
      if (!lang) return "";
      return '<a class="track-row" href="#/language/' + lang.id + '">' +
        '<span class="track-index">0' + (index + 1) + "</span>" +
        CT.languageSymbol(lang, "sm") +
        '<div class="track-main"><div class="track-title"><strong>' + esc(lang.name) + '</strong><span class="role-pill">' +
        esc(rec.role) + "</span></div><p>" + rec.reason + "</p></div>" +
        '<div class="track-depth"><span class="track-depth-label">建议深度</span>' + CT.depthMeter(rec.depth) +
        "<small>" + esc(rec.hours) + "</small></div>" +
        '<span class="track-arrow">' + CT.icon("chevron") + "</span>" +
        "</a>";
    }).join("");

    var apps = (major.applications || []).map(function (app) {
      return '<article class="app-card"><span class="app-tag">' + esc(app.tag) + "</span>" +
        "<h4>" + esc(app.title) + "</h4><p>" + esc(app.text) + "</p></article>";
    }).join("");

    return '<article class="major-panel" style="--major:' + major.color + ";--major-tint:" + major.tint + '">' +
      '<div class="major-panel-head">' +
      '<div class="major-emblem">' + major.icon + "</div>" +
      '<div class="major-panel-title"><span class="panel-kicker">MAJOR PROFILE</span><h3>' + esc(major.name) + "</h3>" +
      "<p>" + esc(major.tagline) + "</p></div>" +
      '<button type="button" class="icon-btn" data-action="open-major-picker" aria-label="切换专业" title="切换专业">' + CT.icon("refresh") + "</button>" +
      "</div>" +
      '<p class="major-intro">' + esc(major.intro) + "</p>" +
      '<div class="major-subhead"><h4>推荐航线</h4><span>RECOMMENDED TRACK · 按优先级排序</span></div>' +
      '<div class="track-list">' + recs + "</div>" +
      '<div class="major-subhead"><h4>以后你可能这样用它</h4><span>FIELD NOTES · 来自真实专业现场</span></div>' +
      '<div class="app-grid">' + apps + "</div>" +
      '<div class="sequence-card"><span class="sequence-label">' + CT.icon("map") + " 建议航线</span><p>" + esc(major.sequence) + "</p></div>" +
      '<div class="major-note"><span>' + CT.icon("bulb") + "</span><p><strong>小码提醒：</strong>" + esc(major.note) + "</p></div>" +
      "</article>";
  }

  /* ------------------------------------------------------------------ */
  /* 语言地图页                                                          */
  /* ------------------------------------------------------------------ */

  CT.views.language = function (langId) {
    var lang = CT.getLanguage(langId);
    if (!lang) return null;
    var major = CT.major();
    var rec = CT.recommendationFor(lang.id);
    var progress = CT.langProgress(lang);
    var next = CT.nextLevel(lang.id);
    var nextHref = next ? "#/learn/" + lang.id + "/" + next.level.id : "#/learn/" + lang.id + "/" + lang.levels[0].id;
    var ctaText = progress.done === 0 ? "开始第 1 关" : (next ? "继续第 " + (next.index + 1) + " 关" : "全部通关 · 复习第一关");
    var categories = [];
    lang.levels.forEach(function (level) {
      if (categories.indexOf(level.category) < 0) categories.push(level.category);
    });

    var path = lang.levels.map(function (level, index) { return levelNode(lang, level, index); }).join("");

    var lens = major
      ? lang.levels.slice(0, 3).map(function (level) {
        return '<div class="lens-mini"><span class="lens-mini-title">' + esc(level.title) + "</span><p>" +
          esc(CT.getLens(major.id, level.category)) + "</p></div>";
      }).join("")
      : '<div class="lens-empty"><p>同一段语法，在不同专业里会落到不同场景。选一个专业，这三关就会换上你的视角。</p>' +
        '<button type="button" class="text-link" data-action="open-major-picker">选择专业 ' + CT.icon("arrow") + "</button></div>";

    var outcomes = lang.outcomes.map(function (item) {
      return "<li>" + CT.icon("check") + "<span>" + esc(item) + "</span></li>";
    }).join("");

    return '<div class="page language-page" style="--lang:' + lang.color + ";--lang-deep:" + lang.deep +
      ";--lang-tint:" + lang.tint + '">' +
      '<nav class="breadcrumb" aria-label="面包屑"><a href="#/">首页</a><span>/</span><a href="#/languages">语言群岛</a><span>/</span><strong>' + esc(lang.name) + "</strong></nav>" +

      '<section class="lang-hero">' +
      '<div class="lang-hero-main">' +
      '<div class="lang-eyebrow"><span class="live-dot"></span>' + esc(lang.kicker) + " · " + lang.levels.length + " 个关卡</div>" +
      '<div class="lang-title-row">' + CT.languageSymbol(lang, "xl") +
      '<div><h1>' + esc(lang.name) + '</h1><p class="lang-fullname">' + esc(lang.fullName || lang.name) + "</p></div></div>" +
      '<p class="lang-description">' + esc(lang.description) + "</p>" +
      '<div class="lang-tags">' + (lang.suitedFor || []).map(function (tag) { return "<span>" + esc(tag) + "</span>"; }).join("") + "</div>" +
      '<div class="lang-actions">' +
      '<a class="btn btn-primary" href="' + nextHref + '">' + ctaText + " " + CT.icon("arrow") + "</a>" +
      '<a class="btn btn-ghost" href="#/languages">换一座岛</a>' +
      "</div>" +
      "</div>" +
      '<aside class="lang-progress-card">' +
      '<div class="progress-ring-wrap">' +
      '<svg class="progress-ring" viewBox="0 0 120 120" aria-hidden="true">' +
      '<circle class="ring-bg" cx="60" cy="60" r="50" pathLength="100"></circle>' +
      '<circle class="ring-fill" cx="60" cy="60" r="50" pathLength="100" style="stroke-dashoffset:' + (100 - progress.percent) + '"></circle>' +
      "</svg>" +
      '<div class="ring-label"><strong>' + progress.percent + '%</strong><span>航线进度</span></div>' +
      "</div>" +
      '<div class="lang-progress-stats">' +
      '<div><strong>' + progress.done + "<em>/" + progress.total + "</em></strong><span>已通关</span></div>" +
      '<div><strong>' + progress.stars + "<em>/" + progress.maxStars + "</em></strong><span>星星</span></div>" +
      '<div><strong>' + lang.hours.replace("约 ", "") + "</strong><span>预计用时</span></div>" +
      "</div>" +
      '<div class="progress-next">' + (next
        ? '<span>下一站</span><strong>' + esc(next.level.title) + "</strong>"
        : '<span>状态</span><strong>已全部通关</strong>') + "</div>" +
      "</aside>" +
      "</section>" +

      '<div class="lang-body">' +
      '<main class="level-map">' +
      '<div class="map-head"><div><span class="section-kicker">THE ROUTE</span><h2>航线图</h2></div>' +
      '<span class="map-note">' + CT.icon("lock") + " 按顺序解锁 · 通关后可反复复习</span></div>" +
      '<div class="level-path">' + path + "</div>" +
      "</main>" +
      '<aside class="lang-aside">' +
      '<section class="aside-card aside-major-card">' +
      '<span class="aside-kicker">YOUR MAJOR</span>' +
      (major
        ? "<h3>" + major.icon + " 为「" + esc(major.shortName) + "」而学</h3>" +
          (rec ? '<div class="aside-depth">' + CT.depthMeter(rec.depth) + '<span class="role-pill">' + esc(rec.role) + "</span></div>" +
            "<p>" + rec.reason + "</p>" +
            '<div class="aside-meta"><span>建议投入 ' + esc(rec.hours) + "</span></div>"
            : "<p>这门语言不在当前专业的首选清单里，但完全可以作为探索方向。先用一两关试试手感。</p>") +
          '<a class="text-link" href="#/majors">打开专业罗盘 ' + CT.icon("arrow") + "</a>"
        : "<h3>还没选择专业</h3>" +
          "<p>选一个方向，就能看到这门语言在你专业里的位置、建议深度和真实用例。</p>" +
          '<button type="button" class="text-link" data-action="open-major-picker">选择专业 ' + CT.icon("arrow") + "</button>") +
      "</section>" +

      '<section class="aside-card">' +
      '<span class="aside-kicker">FIELD LENS</span><h3>专业镜头</h3>' +
      '<div class="lens-list">' + lens + "</div>" +
      "</section>" +

      '<section class="aside-card">' +
      '<span class="aside-kicker">AFTER THIS ISLAND</span><h3>学完你会</h3>' +
      '<ul class="outcome-list">' + outcomes + "</ul>" +
      "</section>" +

      '<section class="aside-card aside-quote">' +
      '<span class="quote-mark">“</span><p>别急着一次学完。每关结束，关掉教程，自己改一行代码再跑一次——那才是你的。</p>' +
      '<span class="quote-by">— 小码</span>' +
      "</section>" +
      "</aside>" +
      "</div>" +
      "</div>";
  };

  function levelNode(lang, level, index) {
    var status = CT.levelStatus(lang.id, index);
    var done = status === "done";
    var locked = status === "locked";
    var completed = CT.getCompleted(level.id);
    var number = String(index + 1).padStart(2, "0");
    var stars = done && completed ? CT.starRow(completed.stars) : "";
    var statusMark = done
      ? '<span class="node-status is-done">' + CT.icon("check") + " 已通关</span>"
      : locked
        ? '<span class="node-status is-locked">' + CT.icon("lock") + " 未解锁</span>"
        : '<span class="node-status is-current"><span class="pulse-dot"></span>当前关卡</span>';
    var tags = (level.tags || []).map(function (tag) { return "<span>" + esc(tag) + "</span>"; }).join("");
    var inner =
      '<div class="level-card-head">' +
      '<div class="level-heading"><span class="level-eyebrow">LEVEL ' + number + " · " + level.minutes + " MIN · " + level.xp + " XP</span>" +
      "<h3>" + esc(level.title) + "</h3><p>" + esc(level.subtitle) + "</p></div>" +
      statusMark +
      "</div>" +
      '<p class="level-summary">' + esc(level.summary) + "</p>" +
      '<div class="level-foot"><div class="level-tags">' + tags + "</div>" +
      '<div class="level-foot-right">' + stars + "<span class=\"level-enter\">" +
      (done ? "再复习一次" : locked ? "等待解锁" : "进入关卡") + " " + (locked ? CT.icon("lock") : CT.icon("arrow")) + "</span></div></div>";

    var node = '<div class="level-node ' + (done ? "is-done" : locked ? "is-locked" : "is-current") + '">' +
      '<div class="node-rail" aria-hidden="true"><span class="node-num">' + number + "</span><span class=\"node-line\"></span></div>";
    if (locked) {
      node += '<div class="level-card is-locked" data-action="locked-hint" data-lang="' + lang.id +
        '" data-index="' + index + '" role="button" tabindex="0" aria-disabled="true">' + inner + "</div>";
    } else {
      node += '<a class="level-card" href="#/learn/' + lang.id + "/" + level.id + '">' + inner + "</a>";
    }
    return node + "</div>";
  }

  /* ------------------------------------------------------------------ */
  /* 个人档案                                                            */
  /* ------------------------------------------------------------------ */

  CT.views.review = function () {
    var items = CT.reviewItems();
    var stats = CT.reviewStats();
    var due = stats.due;
    var cards = items.map(function (item) {
      var meta = item.found;
      var codeBlock = item.code
        ? '<details class="review-code-wrap"><summary>看当时的代码</summary><pre class="review-code"><code>' +
          esc(item.code) + "</code></pre></details>"
        : "";
      return '<article class="review-card ' + (item.due ? "is-due" : "") + '" data-review-key="' + esc(item.key) + '">' +
        '<div class="review-card-head"><span class="review-path">' + esc(meta.lang.name) + " · " +
        esc(meta.level.title) + "</span><span class=\"review-due " + (item.due ? "is-now" : "") + "\">" +
        esc(reviewDueLabel(item)) + "</span></div>" +
        '<div class="review-card-meta"><span>第 ' + (meta.index + 1) + " 关</span><span>错过 " + item.wrong +
        " 次</span><span>复习 " + item.reviews + " 次</span></div>" +
        '<h2>' + esc(item.prompt) + "</h2>" +
        codeBlock +
        '<div class="review-actions"><button type="button" class="btn btn-primary btn-sm" data-action="review-reveal" data-review-reveal>' +
        CT.icon("book") + " 看答案解析</button></div>" +
        '<div class="review-reveal" hidden><div class="review-answer-box"><span>参考答案</span><strong>' +
        esc(item.answer || "按题目要求作答") + "</strong></div>" +
        '<div class="review-explain"><span>为什么</span><p>' + esc(item.explain || "回到代码里，找出关键变量和条件。") +
        "</p></div>" +
        '<div class="review-mark-row"><span>这次想起来了吗？</span><button type="button" class="btn btn-ghost btn-sm" data-action="review-mark" data-review-mark="0">还不熟</button>' +
        '<button type="button" class="btn btn-primary btn-sm" data-action="review-mark" data-review-mark="1">记住了' + CT.icon("check") + "</button></div></div>" +
        "</article>";
    }).join("");

    var empty = '<div class="review-empty">' + CT.mascot("happy", "mascot-sm") +
      "<div><span class=\"section-kicker\">CLEAN SLATE</span><h2>错题本还是空的</h2>" +
      "<p>答错一道题，它就会自动收进来。先去做一关，回来时这里会变成你的复习卡组。</p>" +
      '<a class="btn btn-primary" href="#/languages">去挑一座岛 ' + CT.icon("arrow") + "</a></div></div>";

    return '<div class="page review-page">' +
      '<nav class="breadcrumb" aria-label="面包屑"><a href="#/">首页</a><span>/</span><span>错题复习</span></nav>' +
      '<section class="review-hero"><div><span class="section-kicker">REVIEW DECK · 间隔复习</span><h1>把错过的题，<br>变成会的题。</h1>' +
      "<p>答错时自动收进错题本。今天先看最该复习的，想不起来就标记「还不熟」，10 分钟后再来；想起来了就按 1、3、7、14、30 天往后排。</p></div>" +
      '<div class="review-stats"><div><strong>' + due + "</strong><span>今日待复习</span></div><div><strong>" +
      stats.total + "</strong><span>错题总数</span></div><div><strong>" + stats.mastered +
      "</strong><span>已掌握</span></div></div></section>" +
      '<section class="review-list-section">' + (items.length ? '<div class="review-list">' + cards + "</div>" : empty) + "</section>" +
      "</div>";
  };

  CT.views.profile = function () {
    var stats = CT.stats();
    var rank = CT.rank();
    var major = CT.major();
    var reviewStats = CT.reviewStats();
    var badgeWall = CT.BADGES.map(function (badge) {
      var owned = CT.state.badges.indexOf(badge.id) >= 0;
      return '<div class="badge-card badge-' + badge.tone + " " + (owned ? "is-owned" : "is-locked") + '" title="' +
        esc(badge.desc) + '">' +
        '<span class="badge-icon">' + (owned ? badge.icon : CT.icon("lock")) + "</span>" +
        '<strong>' + esc(badge.name) + "</strong><small>" + esc(badge.desc) + "</small>" +
        (owned ? '<span class="badge-owned">已获得</span>' : '<span class="badge-owned">待解锁</span>') +
        "</div>";
    }).join("");

    var languageRows = (CT.data.languages || []).map(function (lang) {
      var progress = CT.langProgress(lang);
      return '<a class="profile-lang-row" href="#/language/' + lang.id + '">' +
        CT.languageSymbol(lang, "sm") +
        '<div class="profile-lang-main"><div class="profile-lang-title"><strong>' + esc(lang.name) +
        "</strong><span>" + progress.done + "/" + progress.total + " 关</span></div>" +
        CT.progressBar(progress.percent) + "</div>" +
        '<div class="profile-lang-stars">' + (progress.stars ? CT.starRow(Math.round(progress.stars / Math.max(1, progress.done)), 3) : CT.starRow(0)) +
        "<small>均 " + (progress.done ? (progress.stars / progress.done).toFixed(1) : "0.0") + " 星 · 共 " + progress.stars + " 星</small></div>" +
        '<span class="track-arrow">' + CT.icon("chevron") + "</span>" +
        "</a>";
    }).join("");

    var recent = Object.keys(CT.state.completed).map(function (levelId) {
      var found = CT.findLevelById(levelId);
      return found ? { found: found, entry: CT.state.completed[levelId] } : null;
    }).filter(Boolean).sort(function (a, b) {
      return new Date(b.entry.at || 0) - new Date(a.entry.at || 0);
    }).slice(0, 5);

    var recentHtml = recent.length ? recent.map(function (item) {
      return '<a class="recent-row" href="#/learn/' + item.found.lang.id + "/" + item.found.level.id + '">' +
        '<span class="recent-mark">' + CT.icon("check") + "</span>" +
        '<div class="recent-main"><strong>' + esc(item.found.level.title) + "</strong><span>" +
        esc(item.found.lang.name) + " · 第 " + (item.found.index + 1) + " 关</span></div>" +
        '<div class="recent-side">' + CT.starRow(item.entry.stars) + "<small>" + CT.formatDate(item.entry.at) + "</small></div>" +
        "</a>";
    }).join("") : '<div class="empty-state">' + CT.mascot("happy", "mascot-xs") +
      "<div><strong>还没有盖章记录</strong><p>从任意一座语言岛的第一关开始，这里就会长出你的航线。</p></div>" +
      '<a class="btn btn-sm btn-primary" href="#/language/' +
      (major && major.recommendations[0] ? major.recommendations[0].langId : "c") + '">去第一关</a></div>';

    var majorRecs = (major && major.recommendations || []).map(function (rec) {
      var lang = CT.getLanguage(rec.langId);
      if (!lang) return "";
      return '<a class="profile-rec-row" href="#/language/' + lang.id + '">' + CT.languageSymbol(lang, "sm") +
        '<div><strong>' + esc(lang.name) + "</strong><span>" + esc(rec.role) + "</span></div>" +
        CT.depthMeter(rec.depth) + '<span class="profile-rec-hours">' + esc(rec.hours) + "</span></a>";
    }).join("");

    return '<div class="page profile-page">' +
      '<section class="profile-hero">' +
      '<div class="profile-passport">' +
      '<div class="passport-head"><span>CODE TRAIL</span><span>PERSONAL RECORD</span></div>' +
      '<div class="profile-passport-body">' +
      '<div class="profile-avatar">' + CT.mascot("happy", "mascot-xs") + '<span class="profile-level-tag">' + esc(rank.name) + "</span></div>" +
      '<div class="profile-id">' +
      '<label for="nickname-input">你的闯关昵称</label>' +
      '<div class="nickname-line"><input id="nickname-input" maxlength="12" value="' + esc(CT.state.nickname) +
      '" autocomplete="off" aria-label="昵称"><span class="nickname-hint">最多 12 字 · 回车保存</span></div>' +
      '<div class="profile-major-line">' +
      (major
        ? "<span>" + major.icon + " " + esc(major.name) + "</span>"
        : '<span class="is-unset">还没选择专业</span>') +
      '<button type="button" class="text-link" data-action="open-major-picker">' +
      (major ? "切换专业 " : "选择专业 ") + CT.icon("arrow") + "</button></div>" +
      "</div>" +
      "</div>" +
      '<div class="profile-stats">' +
      '<div><strong>' + stats.done + "<em>/" + stats.totalLevels + "</em></strong><span>通关</span></div>" +
      '<div><strong>' + stats.stars + "<em>/" + stats.maxStars + "</em></strong><span>星星</span></div>" +
      '<div><strong>' + stats.streak + "</strong><span>连续天数</span></div>" +
      '<div><strong>' + stats.badges + "<em>/" + CT.BADGES.length + "</em></strong><span>徽章</span></div>" +
      "</div>" +
      "</div>" +

      '<aside class="rank-card">' +
      '<div class="rank-top"><span class="panel-kicker">CURRENT RANK</span><span class="rank-no">LV. ' + (rank.index + 1) + "</span></div>" +
      '<div class="rank-medal">' + (rank.index >= 4 ? "🏆" : rank.index >= 2 ? "⚡" : "🌱") + "</div>" +
      '<h2>' + esc(rank.name) + "</h2><p>" + esc(rank.sub) + "</p>" +
      '<div class="rank-xp"><strong>' + stats.xp + ' XP</strong><span>' + (rank.next ? "距 " + esc(rank.next.name) + " 还差 " + rank.toNext : "已达最高等级") + "</span></div>" +
      CT.progressBar(rank.progress, "dark") +
      '<div class="rank-foot"><span>' + esc(rank.name) + "</span><span>" + (rank.next ? esc(rank.next.name) : "MAX") + "</span></div>" +
      "</aside>" +
      "</section>" +

      '<a class="review-strip" href="#/review">' +
      '<span class="review-strip-icon">' + CT.icon("book") + "</span>" +
      '<div class="review-strip-main"><span class="panel-kicker">REVIEW DECK</span><strong>错题复习</strong>' +
      "<span>" + (reviewStats.total ? "答错的题自动收进来，按 1/3/7/14/30 天提醒你回来看。" : "答错的题会自动收进来，下一关就是你的第一张复习卡。") + "</span></div>" +
      '<div class="review-strip-score"><strong>' + reviewStats.due + "</strong><span>今日待复习</span></div>" +
      '<span class="review-strip-arrow">' + CT.icon("arrow") + "</span></a>" +

      '<div class="profile-grid">' +
      '<section class="panel panel-langs"><div class="panel-head"><div><span class="panel-kicker">LANGUAGE PROGRESS</span><h2>六座岛的脚印</h2></div>' +
      '<span class="panel-count">' + stats.startedLangs + " / 6 已出发</span></div>" +
      '<div class="profile-lang-list">' + languageRows + "</div></section>" +

      '<section class="panel panel-badges"><div class="panel-head"><div><span class="panel-kicker">BADGE WALL</span><h2>徽章墙</h2></div>' +
      '<span class="panel-count">' + stats.badges + " / " + CT.BADGES.length + " 已点亮</span></div>" +
      '<div class="badge-grid">' + badgeWall + "</div></section>" +

      '<section class="panel panel-recent"><div class="panel-head"><div><span class="panel-kicker">RECENT STAMPS</span><h2>最近盖章</h2></div>' +
      '<span class="panel-count">' + (recent.length ? "最近 " + recent.length + " 次" : "尚无记录") + "</span></div>" +
      '<div class="recent-list">' + recentHtml + "</div></section>" +

      '<section class="panel panel-path"><div class="panel-head"><div><span class="panel-kicker">YOUR TRACK</span><h2>' +
      (major ? esc(major.shortName) + "推荐航线" : "专业推荐航线") + "</h2></div>" +
      '<button type="button" class="text-link" data-action="open-major-picker">' +
      (major ? "换专业 " : "选择专业 ") + CT.icon("arrow") + "</button></div>" +
      (major
        ? '<div class="profile-rec-list">' + majorRecs + "</div>" +
          '<div class="sequence-card sequence-card-sm"><span class="sequence-label">' + CT.icon("map") + " 小码的路线建议</span><p>" +
          esc(major.sequence) + "</p></div>"
        : '<div class="profile-major-empty"><div>' + CT.icon("compass") + "</div><h3>先选一个专业</h3>" +
          "<p>这里会列出你的推荐语言、建议投入时间和学习顺序。</p>" +
          '<button type="button" class="btn btn-primary btn-sm" data-action="open-major-picker">打开专业罗盘</button></div>') +
      "</section>" +
      "</div>" +

      '<div class="profile-danger"><div><strong>想重新出发？</strong><span>清空所有闯关记录，保留专业与昵称。</span></div>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-action="reset-progress">' + CT.icon("refresh") + " 清空进度</button></div>" +
      "</div>";
  };

  /* ------------------------------------------------------------------ */
  /* 兜底页                                                              */
  /* ------------------------------------------------------------------ */

  CT.views.notFound = function () {
    return '<div class="page not-found">' +
      '<div class="notfound-art">' + CT.mascot("wow") + "</div>" +
      '<span class="section-kicker">404 · LOST AT SEA</span>' +
      "<h1>这条航线还没画出来</h1>" +
      "<p>地址可能写错了，或者这一关还在施工。回到地图上重新选一座岛吧。</p>" +
      '<div class="hero-actions"><a class="btn btn-primary" href="#/">回到首页</a>' +
      '<a class="btn btn-ghost" href="#/profile">看看我的档案</a></div>' +
      "</div>";
  };
})();
