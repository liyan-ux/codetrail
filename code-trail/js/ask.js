/* 码途 CodeTrail · 拍照问小码（图片问答） */
(function () {
  "use strict";

  var CT = window.CT;
  var esc = CT.escapeHtml;
  var STORE_KEY = "codetrail:ask:v1";
  var MAX_FILE = 12 * 1024 * 1024;
  var MAX_EDGE = 1500;
  var PRESETS = {
    openai: { endpoint: "https://api.openai.com/v1", model: "gpt-4o-mini" },
    qwen: { endpoint: "https://dashscope.aliyuncs.com/compatible-mode/v1", model: "qwen-vl-plus" },
    zhipu: { endpoint: "https://open.bigmodel.cn/api/paas/v4", model: "glm-4v-flash" }
  };

  var state = {
    file: null,
    dataUrl: "",
    meta: null,
    busy: false,
    answer: "",
    lastQuestion: ""
  };

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function readSettings() {
    var fallback = { endpoint: "https://api.openai.com/v1", model: "gpt-4o-mini", apiKey: "" };
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (!raw) return fallback;
      var saved = JSON.parse(raw) || {};
      return {
        endpoint: String(saved.endpoint || fallback.endpoint),
        model: String(saved.model || fallback.model),
        apiKey: String(saved.apiKey || "")
      };
    } catch (err) {
      return fallback;
    }
  }

  function writeSettings(settings) {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(settings));
      return true;
    } catch (err) {
      return false;
    }
  }

  function hasKey() {
    return !!readSettings().apiKey.trim();
  }

  function maskKey(key) {
    key = String(key || "");
    if (!key) return "未填写";
    if (key.length <= 8) return "••••••••";
    return key.slice(0, 3) + "••••" + key.slice(-4);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
      area.remove();
      if (ok) resolve(); else reject(new Error("copy failed"));
    });
  }

  function compressImage(file) {
    return new Promise(function (resolve, reject) {
      if (file.type && file.type.indexOf("image/") !== 0) {
        reject(new Error("请选择一张图片（JPG、PNG 或手机相机拍的照片）。"));
        return;
      }
      if (file.size > MAX_FILE) {
        reject(new Error("这张图片超过 12 MB，换一张小一点的吧。"));
        return;
      }

      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var scale = Math.min(1, MAX_EDGE / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
          var width = Math.max(1, Math.round((img.naturalWidth || 1) * scale));
          var height = Math.max(1, Math.round((img.naturalHeight || 1) * scale));
          var canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          var ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          var dataUrl = canvas.toDataURL("image/jpeg", 0.84);
          URL.revokeObjectURL(url);
          resolve({
            dataUrl: dataUrl,
            width: width,
            height: height,
            bytes: Math.round((dataUrl.length - dataUrl.indexOf(",") - 1) * 0.75)
          });
        } catch (err) {
          URL.revokeObjectURL(url);
          reject(new Error("这张图片读不出来，换一张 JPG 或 PNG 试试。"));
        }
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("这张图片读不出来，换一张 JPG 或 PNG 试试。"));
      };
      img.src = url;
    });
  }

  function fileSizeLabel(bytes) {
    if (!bytes) return "";
    if (bytes < 1024 * 1024) return Math.max(1, Math.round(bytes / 1024)) + " KB";
    return (bytes / 1024 / 1024).toFixed(1) + " MB";
  }

  function questionText() {
    var input = $("#ask-question");
    return input ? input.value.trim() : "";
  }

  function buildPrompt(question) {
    var text = question || "请解释这张图里的代码或报错，指出最可能的问题。";
    return "我的问题：" + text + "\n\n" +
      "请先描述你在图里看到的关键代码/报错，再解释原因，最后给最小修改。";
  }

  var SYSTEM_PROMPT =
    "你是「码途 CodeTrail」的编程助教小码，服务对象是大学新生。" +
    "请根据用户上传的图片和问题回答：\n" +
    "1. 先用一两句话复述你看到的关键代码、报错或题目信息；看不清就明说，不要编造。\n" +
    "2. 用初学者能懂的中文解释原因，先讲人话，再补术语。\n" +
    "3. 给出最小修改；代码用 ```语言 包裹。\n" +
    "4. 最后给一个一句话的检查点或小练习。\n" +
    "回答控制在 450 字以内，不要输出无关的寒暄。";

  function formatAnswer(text) {
    var chunks = String(text || "").split(/```/);
    var html = "";
    for (var i = 0; i < chunks.length; i++) {
      if (i % 2 === 1) {
        var code = chunks[i].replace(/^[a-zA-Z0-9_+\-#.]*\s*\n/, "");
        html += '<pre class="ask-code"><code>' + esc(code) + "</code></pre>";
      } else {
        var paragraphs = chunks[i].split(/\n{2,}/);
        paragraphs.forEach(function (paragraph) {
          var safe = esc(paragraph.trim()).replace(/\n/g, "<br>");
          if (safe) html += "<p>" + safe + "</p>";
        });
      }
    }
    return html || "<p>小码没有读到文字内容，请再问一次。</p>";
  }

  function updateAiStatus() {
    var settings = readSettings();
    var badge = $("#ask-ai-badge");
    var line = $("#ask-ai-state");
    var keyed = !!settings.apiKey.trim();

    if (badge) {
      badge.className = "ask-ai-badge " + (keyed ? "is-on" : "is-off");
      badge.innerHTML = '<i></i>' + (keyed ? "AI 已配置" : "AI 未配置");
    }
    if (line) {
      line.className = "ask-ai-state " + (keyed ? "is-on" : "is-off");
      line.innerHTML = keyed
        ? "当前接口：<strong>" + esc(settings.model) + "</strong> · 密钥 " + esc(maskKey(settings.apiKey))
        : "想让小码直接看图回答，需要先配置一个支持视觉的 AI 接口。";
    }
  }

  function setBusy(busy) {
    state.busy = busy;
    var button = $("#ask-send");
    var share = $("#ask-share");
    if (button) {
      button.disabled = busy;
      button.classList.toggle("is-loading", busy);
      button.innerHTML = busy
        ? '<span class="ask-spinner" aria-hidden="true"></span> 小码正在看…'
        : CT.icon("send") + " 问小码";
    }
    if (share) share.disabled = busy;
    var panel = $(".ask-page");
    if (panel) panel.classList.toggle("is-busy", busy);
  }

  function showPreview() {
    var drop = $("#ask-drop");
    var empty = $("#ask-drop-empty");
    var preview = $("#ask-preview");
    var meta = $("#ask-preview-meta");
    var save = $("#ask-save-image");
    if (!drop || !preview) return;

    if (state.dataUrl) {
      drop.classList.add("has-image");
      if (empty) empty.hidden = true;
      preview.hidden = false;
      preview.src = state.dataUrl;
      if (meta && state.meta) {
        meta.textContent = state.meta.width + " × " + state.meta.height + " px · " + fileSizeLabel(state.meta.bytes);
      }
      if (save) {
        save.hidden = false;
        save.href = state.dataUrl;
      }
    } else {
      drop.classList.remove("has-image");
      if (empty) empty.hidden = false;
      preview.hidden = true;
      preview.removeAttribute("src");
      if (meta) meta.textContent = "";
      if (save) save.hidden = true;
    }
  }

  function setAnswer(html) {
    var answer = $("#ask-answer");
    if (answer) answer.innerHTML = html;
  }

  function answerEmpty() {
    return '<div class="ask-empty">' +
      '<div class="ask-empty-art">' + CT.mascot("thinking", "mascot-xs") + "</div>" +
      "<span class=\"ask-empty-kicker\">XIAOMA IS LISTENING</span>" +
      "<h3>拍一张，问一句。</h3>" +
      "<p>小码会先指出图里的关键代码或报错，再解释原因，最后给你一个最小修改。</p>" +
      '<ul class="ask-empty-list">' +
      "<li>把代码和报错拍完整，别裁掉行号</li>" +
      "<li>写一句你卡住的地方，比只发图更有效</li>" +
      "<li>AI 也可能会错，修改前先自己跑一遍</li>" +
      "</ul>" +
      "</div>";
  }

  function loadingHtml() {
    return '<div class="ask-loading">' +
      '<div class="ask-loading-dots"><i></i><i></i><i></i></div>' +
      "<strong>小码正在看这张图…</strong>" +
      "<p>先读代码，再想怎么讲到你能听懂。通常要几秒。</p>" +
      "</div>";
  }

  function errorHtml(title, text) {
    return '<div class="ask-error">' +
      '<span class="ask-error-icon">!</span>' +
      "<div><strong>" + esc(title) + "</strong><p>" + esc(text) + "</p></div>" +
      '<button type="button" class="text-link" id="ask-retry">再试一次</button>' +
      "</div>";
  }

  function renderAnswer(text) {
    state.answer = text;
    setAnswer(
      '<div class="ask-answer-head">' +
      '<span class="ask-answer-kicker">XIAOMA · 看图回答</span>' +
      '<span class="ask-answer-safe">AI 生成 · 可能出错</span>' +
      "</div>" +
      '<div class="ask-answer-body">' + formatAnswer(text) + "</div>" +
      '<div class="ask-answer-actions">' +
      '<button type="button" class="btn btn-ghost btn-sm" id="ask-copy-answer">' + CT.icon("copy") + " 复制回答</button>" +
      '<button type="button" class="text-link" id="ask-new-question">再问一题</button>' +
      "</div>"
    );
    var copy = $("#ask-copy-answer");
    if (copy) {
      copy.addEventListener("click", function () {
        copyText(text).then(function () {
          CT.toast("回答已复制，可以贴到笔记里。", { tone: "mint", icon: "✓", duration: 2400 });
        }).catch(function () {
          CT.toast("复制失败，请手动选中回答。", { tone: "coral", icon: "!" });
        });
      });
    }
    var again = $("#ask-new-question");
    if (again) {
      again.addEventListener("click", function () {
        state.answer = "";
        setAnswer(answerEmpty());
        bindEmptyActions();
        var q = $("#ask-question");
        if (q) q.focus();
        var panel = $(".ask-answer-panel");
        if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  function bindEmptyActions() {
    /* 空状态没有按钮，保留给以后扩展；这里刻意不做重复绑定。 */
  }

  function aiErrorMessage(error) {
    if (error && error.name === "AbortError") {
      return { title: "等太久了", text: "接口一直没有返回。可以换一个模型或稍后再试。" };
    }
    if (error && error.status === 401) {
      return { title: "密钥没有通过", text: "检查 API Key 是否填完整，或它是否属于这个接口。" };
    }
    if (error && error.status === 403) {
      return { title: "这个接口拒绝访问", text: "密钥可能没有该模型的权限，或账户余额/额度不足。" };
    }
    if (error && error.status === 404) {
      return { title: "接口或模型没有找到", text: "检查接口地址是否以 /v1 结尾，以及模型名是否正确。" };
    }
    if (error && error.status === 429) {
      return { title: "请求太频繁了", text: "稍等半分钟再试，或换一个模型/账户。" };
    }
    if (error && error.name === "TypeError") {
      return {
        title: "浏览器没能连上接口",
        text: "常见原因是接口不允许网页跨域调用。换用支持浏览器调用的 OpenAI 兼容接口，或在电脑上通过本地代理转发。"
      };
    }
    return {
      title: "这次没有问成功",
      text: (error && error.message) || "网络或接口出了点问题，稍后再试。"
    };
  }

  function requestAI(settings, question) {
    var endpoint = settings.endpoint.trim().replace(/\/+$/, "");
    if (!/\/chat\/completions$/.test(endpoint)) endpoint += "/chat/completions";

    var content = [{ type: "text", text: buildPrompt(question) }];
    if (state.dataUrl) {
      content.push({ type: "image_url", image_url: { url: state.dataUrl } });
    }

    var controller = new AbortController();
    var timer = window.setTimeout(function () { controller.abort(); }, 90000);

    return fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + settings.apiKey.trim()
      },
      body: JSON.stringify({
        model: settings.model.trim(),
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: content }
        ],
        temperature: 0.25,
        max_tokens: 900
      }),
      signal: controller.signal
    }).then(function (response) {
      return response.text().then(function (raw) {
        var data = null;
        try { data = JSON.parse(raw); } catch (err) { data = null; }
        if (!response.ok) {
          var message = data && data.error && (data.error.message || data.error.code);
          var error = new Error(message || ("接口返回 " + response.status));
          error.status = response.status;
          throw error;
        }
        if (!data) throw new Error("接口返回的不是 JSON，检查接口地址是否填错。");
        var messageNode = data.choices && data.choices[0] && data.choices[0].message;
        var result = messageNode && messageNode.content;
        if (Array.isArray(result)) {
          result = result.map(function (part) { return part && (part.text || part.content) || ""; }).join("\n");
        }
        if (!result || !String(result).trim()) {
          throw new Error("接口没有返回文字，可能是模型不支持图片输入。");
        }
        return String(result).trim();
      });
    }).finally(function () {
      window.clearTimeout(timer);
    });
  }

  function submitQuestion() {
    if (state.busy) return;
    var question = questionText();
    if (!state.dataUrl && !question) {
      CT.toast("先拍一张照片，或写一句问题。", { tone: "yellow", icon: "📷" });
      return;
    }
    var settings = readSettings();
    if (!settings.apiKey.trim()) {
      openSettings();
      CT.toast("先给小码接一个支持看图的接口，才能直接回答照片。", {
        tone: "yellow", icon: "🔑", title: "还差一个 AI 接口", duration: 4600
      });
      return;
    }

    state.lastQuestion = question;
    setBusy(true);
    setAnswer(loadingHtml());
    CT.sound("click");

    requestAI(settings, question).then(function (answer) {
      setBusy(false);
      renderAnswer(answer);
      CT.sound("correct");
    }).catch(function (error) {
      setBusy(false);
      var message = aiErrorMessage(error);
      setAnswer(errorHtml(message.title, message.text));
      var retry = $("#ask-retry");
      if (retry) retry.addEventListener("click", submitQuestion);
      CT.sound("wrong");
    });
  }

  function shareQuestion() {
    var question = questionText();
    if (!state.dataUrl && !question) {
      CT.toast("先拍一张照片，或写一句问题。", { tone: "yellow", icon: "📷" });
      return;
    }
    var text = "码途 CodeTrail · 拍照提问\n" +
      (question ? "我的问题：" + question + "\n" : "请帮我看看这张图里的代码/报错。\n") +
      "请帮我指出问题，并给一个最小修改。";

    if (navigator.share) {
      var canShareFile = state.file && navigator.canShare && navigator.canShare({ files: [state.file] });
      var payload = canShareFile ? { files: [state.file], text: text } : { text: text };
      navigator.share(payload).then(function () {
        CT.toast("已经交给系统分享。", { tone: "mint", icon: "↗", duration: 2200 });
      }).catch(function (error) {
        if (error && error.name === "AbortError") return;
        copyText(text).then(function () {
          CT.toast("分享没有打开，提问文字已复制。", { tone: "yellow", icon: "⧉" });
        }).catch(function () { /* noop */ });
      });
      return;
    }

    copyText(text).then(function () {
      CT.toast("提问文字已复制。图片可以长按保存，再一起发给老师。", {
        tone: "mint", icon: "⧉", title: "提问卡已复制", duration: 4200
      });
    }).catch(function () {
      CT.toast("复制失败，请手动选中问题文字。", { tone: "coral", icon: "!" });
    });
  }

  function openSettings() {
    var settings = readSettings();
    CT.openModal(
      '<button type="button" class="modal-close" data-action="close-modal" aria-label="关闭">×</button>' +
      '<span class="modal-eyebrow">AI VISION · 接口设置</span>' +
      '<h2 class="modal-title">给小码接一双眼睛</h2>' +
      '<p class="modal-lead">填一个兼容 OpenAI Chat Completions 的视觉模型接口。照片会发送到这个接口；密钥只保存在本机浏览器，不会写进项目文件。</p>' +
      '<div class="ask-field">' +
      '<label for="ai-preset">快速填入</label>' +
      '<select id="ai-preset">' +
      '<option value="">手动填写</option>' +
      '<option value="openai">OpenAI · gpt-4o-mini</option>' +
      '<option value="qwen">阿里云百炼 · qwen-vl-plus</option>' +
      '<option value="zhipu">智谱 · glm-4v-flash</option>' +
      "</select>" +
      "</div>" +
      '<div class="ask-field">' +
      '<label for="ai-endpoint">接口地址</label>' +
      '<input id="ai-endpoint" type="url" spellcheck="false" value="' + esc(settings.endpoint) + '" placeholder="https://api.openai.com/v1">' +
      '<small>一般以 /v1 结尾；程序会自动补 /chat/completions。</small>' +
      "</div>" +
      '<div class="ask-field">' +
      '<label for="ai-model">模型名</label>' +
      '<input id="ai-model" type="text" spellcheck="false" value="' + esc(settings.model) + '" placeholder="gpt-4o-mini">' +
      '<small>必须选支持图片输入的模型，例如 gpt-4o-mini、qwen-vl-plus 或 glm-4v-flash。</small>' +
      "</div>" +
      '<div class="ask-field">' +
      '<label for="ai-key">API Key</label>' +
      '<div class="ask-key-row"><input id="ai-key" type="password" autocomplete="off" spellcheck="false" value="' + esc(settings.apiKey) + '" placeholder="sk-…">' +
      '<button type="button" class="btn btn-ghost btn-sm" id="ai-toggle-key">显示</button></div>' +
      '<small>公开电脑上不建议保存密钥；它只存在当前浏览器的 localStorage。</small>' +
      "</div>" +
      '<div class="modal-actions">' +
      '<button type="button" class="btn btn-ghost" data-action="close-modal">取消</button>' +
      '<button type="button" class="btn btn-primary" id="ai-save">保存设置</button>' +
      "</div>" +
      '<p class="ask-settings-note">如果浏览器提示「无法连接」，通常是接口没有开放跨域调用。换一个支持浏览器直连的接口，或在电脑上做一层本地代理。</p>',
      { label: "AI 接口设置" }
    );

    var preset = $("#ai-preset");
    var endpoint = $("#ai-endpoint");
    var model = $("#ai-model");
    var key = $("#ai-key");
    var save = $("#ai-save");
    var toggle = $("#ai-toggle-key");

    if (preset) {
      preset.addEventListener("change", function () {
        var found = PRESETS[preset.value];
        if (!found) return;
        endpoint.value = found.endpoint;
        model.value = found.model;
      });
    }
    if (toggle && key) {
      toggle.addEventListener("click", function () {
        key.type = key.type === "password" ? "text" : "password";
        toggle.textContent = key.type === "password" ? "显示" : "隐藏";
      });
    }
    if (save) {
      save.addEventListener("click", function () {
        var next = {
          endpoint: endpoint.value.trim(),
          model: model.value.trim(),
          apiKey: key.value.trim()
        };
        if (!next.endpoint || !next.model) {
          CT.toast("接口地址和模型名都要填。", { tone: "yellow", icon: "!" });
          return;
        }
        try { new URL(next.endpoint); } catch (err) {
          CT.toast("接口地址看起来不是一个完整网址。", { tone: "yellow", icon: "!" });
          return;
        }
        if (!writeSettings(next)) {
          CT.toast("浏览器不允许写入本地存储，设置没有保存。", { tone: "coral", icon: "!" });
          return;
        }
        CT.closeModal();
        updateAiStatus();
        CT.toast(next.apiKey ? "AI 接口已保存。" : "设置已保存，但还没有填密钥。", {
          tone: "mint", icon: "✓", title: "设置已更新", duration: 2600
        });
      });
    }
  }

  CT.views.ask = function () {
    return '<div class="page standalone-page ask-page" id="ask-page">' +
      '<nav class="breadcrumb" aria-label="面包屑"><a href="#/">首页</a><span>/</span><strong>拍照问小码</strong></nav>' +
      '<section class="ask-hero">' +
      '<div class="ask-hero-copy">' +
      '<span class="section-kicker">ASK XIAOMA · 看图答疑</span>' +
      '<h1>拍下来，<span class="marker">问小码<svg class="marker-stroke" viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true"><path d="M3 12C70 4 160 3 297 9" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"></path></svg></span></h1>' +
      '<p>代码报错、题目截图、看不懂的一行——拍清楚，写一句问题。小码会先指出关键代码，再解释原因，最后给一个最小修改。</p>' +
      '<div class="ask-hero-badges">' +
      '<span><i></i> 图文一起问</span>' +
      '<span><i></i> 中文讲解</span>' +
      '<span><i></i> 不替代自己运行</span>' +
      "</div>" +
      "</div>" +
      '<div class="ask-hero-art" aria-hidden="true">' +
      '<div class="ask-camera-card">' +
      '<span class="ask-camera-top">CODE TRAIL · ASK CAM</span>' +
      '<div class="ask-viewfinder">' +
      '<i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>' +
      '<div class="ask-viewfinder-mascot">' + CT.mascot("happy", "mascot-sm") + "</div>" +
      '<span class="ask-scan-line"></span>' +
      "</div>" +
      '<span class="ask-camera-caption">对准代码 · 拍清楚 · 问一句</span>' +
      "</div>" +
      "</div>" +
      "</section>" +

      '<div class="ask-layout">' +
      '<section class="ask-panel ask-capture" aria-labelledby="ask-capture-title">' +
      '<div class="ask-panel-head">' +
      '<div><span class="ask-step">STEP 01</span><h2 id="ask-capture-title">拍照或选图</h2></div>' +
      '<span class="ask-panel-hint">支持 JPG / PNG · 最大 12 MB</span>' +
      "</div>" +

      '<input class="ask-file-input" id="ask-camera-input" type="file" accept="image/*" capture="environment">' +
      '<input class="ask-file-input" id="ask-gallery-input" type="file" accept="image/*">' +

      '<div class="ask-drop" id="ask-drop" tabindex="0" role="button" aria-label="选择一张代码照片">' +
      '<div class="ask-drop-empty" id="ask-drop-empty">' +
      '<span class="ask-drop-icon">' + CT.icon("camera") + "</span>" +
      "<strong>把代码或报错拍进来</strong>" +
      "<span>也可以把截图拖到这里</span>" +
      "</div>" +
      '<img class="ask-preview" id="ask-preview" alt="待提问的代码照片" hidden>' +
      '<span class="ask-preview-meta" id="ask-preview-meta"></span>' +
      '<button type="button" class="ask-remove" id="ask-remove" aria-label="移除图片" hidden>' + CT.icon("close") + "</button>" +
      "</div>" +

      '<div class="ask-pick-row">' +
      '<button type="button" class="btn btn-primary" id="ask-take-photo">' + CT.icon("camera") + " 拍照</button>" +
      '<button type="button" class="btn btn-ghost" id="ask-pick-photo">' + CT.icon("image") + " 从相册选</button>" +
      '<a class="ask-save-image" id="ask-save-image" download="codetrail-question.jpg" hidden>保存图片</a>' +
      "</div>" +

      '<div class="ask-question-wrap">' +
      '<label for="ask-question">你的问题 <span>可不填，但写一句会更准</span></label>' +
      '<textarea id="ask-question" maxlength="500" rows="3" placeholder="比如：这段代码为什么输出 0？ / 这个报错要怎么改？"></textarea>' +
      '<div class="ask-question-meta"><span class="ask-suggestions">' +
      '<button type="button" data-ask-suggestion="这段代码为什么输出 0？">为什么输出 0？</button>' +
      '<button type="button" data-ask-suggestion="这个报错要怎么改？">报错怎么改？</button>' +
      '<button type="button" data-ask-suggestion="帮我解释这行代码。">解释这行代码</button>' +
      '</span><span id="ask-count">0 / 500</span></div>' +
      "</div>" +

      '<div class="ask-submit-row">' +
      '<button type="button" class="btn btn-primary ask-send" id="ask-send">' + CT.icon("send") + " 问小码</button>" +
      '<button type="button" class="btn btn-ghost" id="ask-share">分享问题</button>' +
      "</div>" +
      '<p class="ask-privacy">' + CT.icon("lock") + ' 图片会发送到你配置的 AI 接口；本应用不保存照片，也不会上传到码途的服务器。没有配置接口时，可以先把问题分享给老师或同学。</p>' +
      "</section>" +

      '<aside class="ask-panel ask-answer-panel" aria-labelledby="ask-answer-title">' +
      '<div class="ask-panel-head">' +
      '<div><span class="ask-step">STEP 02</span><h2 id="ask-answer-title">小码的回答</h2></div>' +
      '<button type="button" class="ask-settings-btn" id="ask-settings" title="设置 AI 接口">' + CT.icon("settings") + " AI 设置</button>" +
      "</div>" +
      '<div class="ask-ai-state is-off" id="ask-ai-state">想让小码直接看图回答，需要先配置一个支持视觉的 AI 接口。</div>' +
      '<div class="ask-ai-badge is-off" id="ask-ai-badge"><i></i>AI 未接通</div>' +
      '<div class="ask-answer" id="ask-answer" aria-live="polite">' + answerEmpty() + "</div>" +
      "</aside>" +
      "</div>" +

      '<section class="ask-tips">' +
      '<article><span>01</span><div><strong>拍清楚</strong><p>把代码、行号和完整报错都拍进去，别只拍最后一行。</p></div></article>' +
      '<article><span>02</span><div><strong>问具体</strong><p>「为什么输出 0」比「帮我看看」更容易得到有用的答案。</p></div></article>' +
      '<article><span>03</span><div><strong>自己再跑一遍</strong><p>AI 是陪练，不是裁判。修改后要回到编译器或解释器里验证。</p></div></article>' +
      "</section>" +
      "</div>";
  };

  CT.ask = {};

  CT.ask.mount = function () {
    var page = $("#ask-page");
    if (!page) return;

    var camera = $("#ask-camera-input");
    var gallery = $("#ask-gallery-input");
    var take = $("#ask-take-photo");
    var pick = $("#ask-pick-photo");
    var drop = $("#ask-drop");
    var remove = $("#ask-remove");
    var send = $("#ask-send");
    var share = $("#ask-share");
    var settings = $("#ask-settings");
    var question = $("#ask-question");
    var count = $("#ask-count");

    updateAiStatus();
    showPreview();
    if (state.answer) renderAnswer(state.answer);
    if (question) {
      question.value = state.lastQuestion || "";
      if (count) count.textContent = question.value.length + " / 500";
    }

    function chooseFile(file) {
      if (!file) return;
      compressImage(file).then(function (result) {
        state.file = file;
        state.dataUrl = result.dataUrl;
        state.meta = result;
        showPreview();
        CT.toast("照片准备好了。再写一句你的问题。", {
          tone: "mint", icon: "✓", duration: 2600
        });
        if (question) question.focus();
      }).catch(function (error) {
        CT.toast(error.message || "这张图片处理失败。", { tone: "coral", icon: "!" });
      });
    }

    if (take && camera) {
      take.addEventListener("click", function () {
        camera.value = "";
        camera.click();
      });
      camera.addEventListener("change", function () {
        chooseFile(camera.files && camera.files[0]);
      });
    }
    if (pick && gallery) {
      pick.addEventListener("click", function () {
        gallery.value = "";
        gallery.click();
      });
      gallery.addEventListener("change", function () {
        chooseFile(gallery.files && gallery.files[0]);
      });
    }

    if (drop) {
      drop.addEventListener("click", function (event) {
        if (event.target.closest("button")) return;
        if (!state.dataUrl && gallery) {
          gallery.value = "";
          gallery.click();
        }
      });
      drop.addEventListener("keydown", function (event) {
        if ((event.key === "Enter" || event.key === " ") && !state.dataUrl && gallery) {
          event.preventDefault();
          gallery.value = "";
          gallery.click();
        }
      });
      ["dragenter", "dragover"].forEach(function (name) {
        drop.addEventListener(name, function (event) {
          event.preventDefault();
          drop.classList.add("is-drag");
        });
      });
      ["dragleave", "drop"].forEach(function (name) {
        drop.addEventListener(name, function (event) {
          event.preventDefault();
          drop.classList.remove("is-drag");
        });
      });
      drop.addEventListener("drop", function (event) {
        var file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
        chooseFile(file);
      });
    }

    if (remove) {
      remove.addEventListener("click", function (event) {
        event.stopPropagation();
        state.file = null;
        state.dataUrl = "";
        state.meta = null;
        if (camera) camera.value = "";
        if (gallery) gallery.value = "";
        showPreview();
        CT.toast("照片已移除。", { tone: "ink", icon: "↺", duration: 2000 });
      });
    }

    if (question) {
      question.addEventListener("input", function () {
        state.lastQuestion = question.value;
        if (count) count.textContent = question.value.length + " / 500";
      });
      question.addEventListener("keydown", function (event) {
        if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
          event.preventDefault();
          submitQuestion();
        }
      });
    }

    page.querySelectorAll("[data-ask-suggestion]").forEach(function (button) {
      button.addEventListener("click", function () {
        if (!question) return;
        question.value = button.getAttribute("data-ask-suggestion");
        question.dispatchEvent(new Event("input", { bubbles: true }));
        question.focus();
      });
    });

    if (send) send.addEventListener("click", submitQuestion);
    if (share) share.addEventListener("click", shareQuestion);
    if (settings) settings.addEventListener("click", openSettings);
  };
})();
