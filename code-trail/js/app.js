/* 码途 CodeTrail · 路由与全局交互 */
(function () {
  "use strict";

  var CT = window.CT;
  var app = document.getElementById("app");
  var booted = false;

  var TITLES = {
    home: "码途 CodeTrail · 大学新生的编程闯关手册",
    languages: "语言群岛 · 码途 CodeTrail",
    majors: "专业罗盘 · 码途 CodeTrail",
    how: "闯关手册 · 码途 CodeTrail",
    ask: "拍照问小码 · 码途 CodeTrail",
    review: "错题复习 · 码途 CodeTrail",
    profile: "我的档案 · 码途 CodeTrail",
    learn: "闯关中 · 码途 CodeTrail"
  };

  function parseRoute() {
    var hash = window.location.hash.replace(/^#/, "");
    var parts = hash.split("/").filter(Boolean);
    if (!parts.length) return { name: "home" };
    if (parts[0] === "languages") return { name: "languages" };
    if (parts[0] === "majors") return { name: "majors" };
    if (parts[0] === "how") return { name: "how" };
    if (parts[0] === "ask") return { name: "ask" };
    if (parts[0] === "review") return { name: "review" };
    if (parts[0] === "profile") return { name: "profile" };
    if (parts[0] === "language" && parts[1]) {
      return { name: "language", langId: decodeURIComponent(parts[1]) };
    }
    if (parts[0] === "learn" && parts[1] && parts[2]) {
      return {
        name: "learn",
        langId: decodeURIComponent(parts[1]),
        levelId: decodeURIComponent(parts[2])
      };
    }
    return { name: "notfound" };
  }

  function titleFor(route) {
    if (TITLES[route.name]) return TITLES[route.name];
    if (route.name === "language") {
      var lang = CT.getLanguage(route.langId);
      return lang ? lang.name + " 航线图 · 码途 CodeTrail" : "找不到这座岛 · 码途 CodeTrail";
    }
    if (route.name === "learn") {
      var found = CT.findLevel(route.langId, route.levelId);
      return found ? found.level.title + " · " + found.lang.name + " · 码途 CodeTrail" : TITLES.home;
    }
    return "迷路了 · 码途 CodeTrail";
  }

  function renderNotFound() {
    document.title = "迷路了 · 码途 CodeTrail";
    app.innerHTML = CT.views.notFound();
    CT.renderHeader({ name: "notfound" });
    CT.renderFooter();
  }

  function render() {
    var route = parseRoute();
    CT.currentRoute = route;

    if (route.name === "learn") {
      var found = CT.findLevel(route.langId, route.levelId);
      if (!found) {
        renderNotFound();
        return;
      }
      if (!CT.isLevelUnlocked(route.langId, found.index)) {
        CT.toast("这一关还没解锁。先通关上一关，航线才会继续延伸。", {
          tone: "yellow",
          icon: "🔒",
          title: "前方尚未解锁",
          duration: 4800
        });
        window.location.replace("#/language/" + route.langId);
        return;
      }
      CT.renderHeader(route);
      CT.renderFooter();
      app.innerHTML = "";
      CT.player.start(route.langId, route.levelId, app);
      document.title = titleFor(route);
      window.scrollTo(0, 0);
      return;
    }

    if (route.name === "home") {
      CT.renderHeader(route);
      CT.renderFooter();
      app.innerHTML = CT.views.home();
      document.title = TITLES.home;
    } else if (route.name === "languages") {
      CT.renderHeader(route);
      CT.renderFooter();
      app.innerHTML = CT.views.languages();
      document.title = TITLES.languages;
    } else if (route.name === "majors") {
      CT.renderHeader(route);
      CT.renderFooter();
      app.innerHTML = CT.views.majors();
      document.title = TITLES.majors;
    } else if (route.name === "how") {
      CT.renderHeader(route);
      CT.renderFooter();
      app.innerHTML = CT.views.how();
      document.title = TITLES.how;
    } else if (route.name === "ask") {
      CT.renderHeader(route);
      CT.renderFooter();
      app.innerHTML = CT.views.ask();
      document.title = TITLES.ask;
      if (CT.ask && typeof CT.ask.mount === "function") CT.ask.mount();
    } else if (route.name === "language") {
      var view = CT.views.language(route.langId);
      if (!view) {
        renderNotFound();
        return;
      }
      CT.renderHeader(route);
      CT.renderFooter();
      app.innerHTML = view;
      document.title = titleFor(route);
    } else if (route.name === "review") {
      CT.renderHeader(route);
      CT.renderFooter();
      app.innerHTML = CT.views.review();
      document.title = TITLES.review;
    } else if (route.name === "profile") {
      CT.renderHeader(route);
      CT.renderFooter();
      app.innerHTML = CT.views.profile();
      document.title = TITLES.profile;
    } else {
      renderNotFound();
      return;
    }

    window.scrollTo(0, 0);
  }

  function refreshAfterMajor() {
    var route = parseRoute();
    var y = window.scrollY;
    if (route.name === "home") {
      CT.renderHeader(route);
      app.innerHTML = CT.views.home();
      window.scrollTo(0, 0);
    } else if (route.name === "languages") {
      CT.renderHeader(route);
      app.innerHTML = CT.views.languages();
      window.scrollTo(0, y);
    } else if (route.name === "majors") {
      CT.renderHeader(route);
      app.innerHTML = CT.views.majors();
      window.scrollTo(0, y);
    } else if (route.name === "learn") {
      CT.renderHeader(route);
      if (CT.player && typeof CT.player.rerender === "function") CT.player.rerender();
    } else if (route.name === "language") {
      var view = CT.views.language(route.langId);
      CT.renderHeader(route);
      if (view) app.innerHTML = view;
      window.scrollTo(0, y);
    } else if (route.name === "profile") {
      CT.renderHeader(route);
      app.innerHTML = CT.views.profile();
      window.scrollTo(0, y);
    } else if (route.name === "review") {
      CT.renderHeader(route);
      app.innerHTML = CT.views.review();
      window.scrollTo(0, y);
    } else if (route.name === "ask") {
      CT.renderHeader(route);
    }
    CT.renderFooter();
  }

  function saveNickname(input) {
    if (!input) return;
    var value = input.value.trim();
    if (!value) {
      input.value = CT.state.nickname;
      CT.toast("昵称不能是空的，先留一个称呼吧。", { tone: "yellow", icon: "!" });
      return;
    }
    if (value === CT.state.nickname) return;
    CT.setNickname(value);
    input.value = CT.state.nickname;
    CT.renderHeader(CT.currentRoute || { name: "profile" });
    CT.toast("护照上的名字已经更新。", { tone: "mint", icon: "✓", title: "保存成功" });
  }

  /* ------------------------------------------------------------------ */
  /* 全局事件                                                            */
  /* ------------------------------------------------------------------ */

  document.addEventListener("click", function (event) {
    var el = event.target.closest("[data-action]");
    if (!el) return;
    var action = el.getAttribute("data-action");

    if (action === "open-major-picker") {
      event.preventDefault();
      CT.openMajorPicker();
      return;
    }

    if (action === "choose-major" || action === "set-major") {
      event.preventDefault();
      var majorId = el.getAttribute("data-major");
      if (!CT.setMajor(majorId)) return;
      CT._majorPickerMode = null;
      CT.closeModal();
      refreshAfterMajor();
      CT.sound("click");
      return;
    }

    if (action === "skip-major") {
      event.preventDefault();
      CT.skipMajor();
      CT._majorPickerMode = null;
      CT.closeModal();
      refreshAfterMajor();
      CT.toast("先按通用模式逛。想好了，随时在右上角选择专业。", {
        tone: "mint",
        icon: "🧭",
        title: "专业可以稍后再选",
        duration: 4200
      });
      return;
    }

    if (action === "close-modal") {
      if (el.classList.contains("modal-backdrop") && event.target.closest(".modal-card")) return;
      if (CT._majorPickerMode === "onboarding") CT.dismissOnboarding();
      CT._majorPickerMode = null;
      CT.closeModal();
      return;
    }

    if (action === "review-reveal") {
      event.preventDefault();
      var reviewCard = el.closest(".review-card");
      var reveal = reviewCard ? reviewCard.querySelector(".review-reveal") : null;
      if (reveal) reveal.hidden = false;
      el.hidden = true;
      return;
    }

    if (action === "review-mark") {
      event.preventDefault();
      var markCard = el.closest(".review-card");
      if (!markCard) return;
      var remembered = el.getAttribute("data-review-mark") === "1";
      if (!CT.markReview(markCard.getAttribute("data-review-key"), remembered)) return;
      CT.sound(remembered ? "correct" : "click");
      CT.toast(remembered ? "这张卡往后排了，下次再见。" : "10 分钟后再看一遍，会比立刻重读更牢。", {
        tone: remembered ? "mint" : "yellow",
        icon: remembered ? "✓" : "↻",
        title: remembered ? "记住了" : "还不熟"
      });
      var y = window.scrollY;
      render();
      window.scrollTo(0, y);
      return;
    }

    if (action === "locked-hint") {
      event.preventDefault();
      CT.toast("按顺序通关更稳。前一关的语法会在这关里反复用到。", {
        tone: "yellow",
        icon: "🔒",
        title: "这一关还没解锁",
        duration: 4600
      });
      CT.sound("wrong");
      return;
    }

    if (action === "copy-code") {
      event.preventDefault();
      CT.copyFromButton(el);
      return;
    }

    if (action === "reset-progress") {
      event.preventDefault();
      CT.confirmReset();
      return;
    }

    if (action === "confirm-reset") {
      event.preventDefault();
      CT.resetProgress();
      CT.closeModal();
      window.location.hash = "#/profile";
      if (parseRoute().name === "profile") render();
      CT.toast("进度已经清空，随时可以重新出发。", { tone: "mint", icon: "✓", title: "回到起点" });
      return;
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.target && event.target.id === "nickname-input" && event.key === "Enter") {
      event.preventDefault();
      saveNickname(event.target);
      event.target.blur();
      return;
    }
    if (event.key === "Escape" && document.body.classList.contains("modal-open")) {
      if (CT._majorPickerMode === "onboarding") CT.dismissOnboarding();
      CT._majorPickerMode = null;
      CT.closeModal();
    }
  });

  document.addEventListener("focusout", function (event) {
    if (event.target && event.target.id === "nickname-input") {
      saveNickname(event.target);
    }
  });

  /* ------------------------------------------------------------------ */
  /* 启动                                                                */
  /* ------------------------------------------------------------------ */

  function boot() {
    if (booted) return;
    booted = true;
    CT.updateStreak();
    render();

    /*
     * 第一次打开时只问一次专业，不预设任何方向。
     * 选过或明确跳过之后不再自动打扰，右上角始终保留「选专业」入口。
     */
    if (!CT.state.major && !CT.state.onboardingSeen) {
      window.setTimeout(function () {
        if (!CT.state.major && !CT.state.onboardingSeen && !CT._majorPickerMode) {
          CT.openMajorPicker({ mode: "onboarding" });
        }
      }, 240);
    }

    window.addEventListener("hashchange", function () {
      render();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
