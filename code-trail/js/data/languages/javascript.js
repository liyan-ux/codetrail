/* JavaScript 关卡数据 */
(function () {
  "use strict";

  var CT = (window.CT = window.CT || {});
  CT.data = CT.data || { languages: [] };

  function codeLines() {
    return [].slice.call(arguments).join("\n");
  }

  CT.data.languages.push({
    id: "javascript",
    name: "JavaScript",
    fullName: "JavaScript",
    symbol: "JS",
    kicker: "WEB ISLAND",
    tagline: "让网页真的动起来",
    description:
      "浏览器里的母语。学会它，你就能把想法直接变成可点击、可交互、能分享的页面。",
    color: "#E8B93B",
    deep: "#5A4200",
    tint: "#FFF9DF",
    difficulty: 2,
    difficultyLabel: "反馈即时，越玩越上瘾",
    hours: "约 7 小时",
    suitedFor: ["想做网页 / 小工具", "喜欢所见即所得", "想快速做出能分享的作品"],
    outcomes: [
      "在浏览器控制台读写变量与调试输出",
      "用 DOM 事件让按钮和输入框响应操作",
      "用数组、对象、fetch 与 localStorage 做一个小应用"
    ],
    levels: [
      {
        id: "js1",
        order: 1,
        title: "打开浏览器里的实验室",
        subtitle: "console、let / const 与模板字符串",
        summary: "在控制台输出第一行，用 const 和 let 管理变量，用反引号拼出自然语言。",
        minutes: 7,
        xp: 45,
        category: "basics",
        tags: ["console.log", "let / const", "模板字符串"],
        story: {
          scene: "宿舍 · 20:00",
          title: "按 F12，世界多了一个控制台",
          text:
            "你每天都在用浏览器，却很少打开它的后台。按 F12 进入开发者工具，切到 Console，输入一行 <code>console.log(\"你好\")</code>，回车。<br><br>没有安装，没有编译，甚至不用保存文件。浏览器就是一个随时待命的 JavaScript 实验室。",
          mission: "用 const 保存名字和分数，输出一句完整的欢迎语。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "console.log 与两种声明",
            body:
              "<code>console.log()</code> 把内容打印到控制台。<code>const</code> 声明一个不再重新赋值的常量，<code>let</code> 声明可以改变的变量。老代码里的 <code>var</code> 有作用域陷阱，新代码优先用 const / let。",
            code: codeLines(
              'let name = "小码";',
              "const score = 92;",
              "",
              "console.log(`${name} 得分 ${score}`);"
            ),
            filename: "console.js",
            output: "小码 得分 92",
            note:
              "const 只禁止「重新赋值」，如果保存的是对象，对象内部属性仍然可以修改。"
          },
          {
            kicker: "CORE 02",
            title: "模板字符串：把变量缝进句子里",
            body:
              "用反引号包住字符串，<code>${表达式}</code> 会被求值后嵌入。它比用加号拼接更清楚，还能直接换行。数字用 <code>toFixed(2)</code> 控制小数位，结果是字符串。",
            code: codeLines(
              "const voltage = 3.3;",
              "const current = 0.52;",
              "const power = voltage * current;",
              "",
              "console.log(`功率：${power.toFixed(2)} W`);",
              "console.log(typeof voltage);"
            ),
            filename: "power.js",
            output: "功率：1.72 W\nnumber",
            note:
              "JavaScript 只有一种数字类型 number，整数和小数不区分。typeof 用来查看值的类型。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "哪个声明之后不能再把变量指向新的值？",
            options: ["const", "let", "var", "static"],
            answer: 0,
            explain:
              "const 声明的绑定不能被重新赋值。let 可以重新赋值，var 是旧式写法。",
            hint: "它的名字来自 constant（常量）。"
          },
          {
            type: "input",
            prompt: "控制台会输出什么？",
            code: 'console.log(2 + 3 + "!");',
            answers: ["5!"],
            placeholder: "连标点一起填",
            explain:
              "从左到右计算：2 + 3 得 5，再与字符串 \"!\" 拼接，得到 5!。",
            hint: "先做加法，遇到字符串后变成拼接。"
          }
        ],
        field: {
          title: "在控制台里快速算一组实验数据",
          text:
            "写实验报告时，手边不一定有 Python 或 MATLAB。打开浏览器控制台，几行 JavaScript 就能算平均值，还能直接复制结果。",
          code: codeLines(
            "const samples = [3.28, 3.31, 3.30];",
            "let total = 0;",
            "",
            "for (const v of samples) {",
            "  total += v;",
            "}",
            "",
            "console.log(`平均 ${(total / samples.length).toFixed(3)} V`);"
          ),
          filename: "console-average.js",
          output: "平均 3.297 V",
          takeaway: "浏览器控制台是一个被低估的计算器。临时验证公式、检查数据，比打开重型软件快得多。"
        },
        recap: [
          "console.log 输出到开发者工具控制台。",
          "const 声明常量，let 声明可重新赋值的变量。",
          "模板字符串用反引号和 ${} 嵌入表达式。"
        ]
      },
      {
        id: "js2",
        order: 2,
        title: "让按钮真的响应",
        subtitle: "DOM 选择、事件监听与输入框",
        summary: "选中页面元素，监听点击事件，把计算结果写回页面。",
        minutes: 10,
        xp: 60,
        category: "tooling",
        tags: ["DOM", "addEventListener", "textContent"],
        story: {
          scene: "图书馆 · 20:30",
          title: "网页不是一张海报",
          text:
            "静态网页像一张印好的海报，谁看都一样。加上 JavaScript，按钮可以响应、输入可以计算、页面可以随数据变化。<br><br>浏览器把页面解析成一棵 DOM 树，JavaScript 通过选择器找到节点，再监听事件。你写的不是「画界面」，而是「规定交互」。",
          mission: "做一个输入 ADC 值、点击按钮显示电压的小工具。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "选中元素，监听点击",
            body:
              "<code>document.querySelector(\"#btn\")</code> 按 CSS 选择器找到第一个匹配元素。<code>addEventListener(\"click\", 回调)</code> 在点击时执行回调。用 <code>textContent</code> 改文字，比 innerHTML 更安全，不会把内容当成 HTML 执行。",
            code: codeLines(
              '<button id="btn">点我</button>',
              '<p id="out">等待点击</p>',
              "",
              "<script>",
              '  const btn = document.querySelector("#btn");',
              '  const out = document.querySelector("#out");',
              "",
              '  btn.addEventListener("click", () => {',
              '    out.textContent = "你好，网页！";',
              "  });",
              "</script>"
            ),
            filename: "click.html",
            output: "点击按钮后，段落变成：你好，网页！",
            note:
              "脚本要放在元素之后，或给 script 加 defer，否则查询时元素还不存在，会得到 null。"
          },
          {
            kicker: "CORE 02",
            title: "输入框的值是字符串",
            body:
              "<code>input.value</code> 永远是字符串，参与算术前要用 <code>Number()</code> 转换。把结果写回 <code>textContent</code>，页面就会立即更新。事件回调里的代码，要等用户操作才执行。",
            code: codeLines(
              '<input id="raw" type="number" value="2048">',
              '<button id="calc">换算</button>',
              '<p id="result"></p>',
              "",
              "<script>",
              '  const rawInput = document.querySelector("#raw");',
              '  const result = document.querySelector("#result");',
              "",
              '  document.querySelector("#calc").addEventListener("click", () => {',
              "    const raw = Number(rawInput.value);",
              "    const volt = raw * 3.3 / 4095;",
              "    result.textContent = `电压：${volt.toFixed(2)} V`;",
              "  });",
              "</script>"
            ),
            filename: "adc.html",
            output: "点击后显示：电压：1.65 V",
            note:
              "如果用户清空输入框，Number(\"\") 是 0；更严谨的代码会先检查是否为空或 NaN。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "要选中 id 为 out 的元素，正确写法是？",
            options: [
              'document.querySelector("#out")',
              'document.querySelector(".out")',
              "document.getElementById(out)",
              'document.select("out")'
            ],
            answer: 0,
            explain:
              "querySelector 使用 CSS 选择器，id 前面要加 #。.out 选的是 class，getElementById 的参数不应带引号以外的符号。",
            hint: "CSS 里 id 选择器以 # 开头。"
          },
          {
            type: "input",
            prompt: "页面里有 <h1 id=\"title\">旧标题</h1>。控制台会输出什么？",
            code: codeLines(
              '<h1 id="title">旧标题</h1>',
              "<script>",
              'const el = document.querySelector("#title");',
              'el.textContent = "新标题";',
              "console.log(el.textContent);",
              "</script>"
            ),
            answers: ["新标题"],
            placeholder: "填写输出的文字",
            explain:
              "textContent 先被设为「新标题」，随后读取同一个属性，输出自然就是「新标题」。",
            hint: "赋值后立即读取，读到的是刚写入的内容。"
          }
        ],
        field: {
          title: "做一个电压 / 电流 → 功率的小工具",
          text:
            "两个输入框、一个按钮、一行结果。这个结构可以扩展成任何实验计算器：分压电阻、LED 限流、电池续航。界面简单，但已经是一个可交互的真实工具。",
          code: codeLines(
            '<input id="u" type="number" value="3.30"> V',
            '<input id="i" type="number" value="0.52"> A',
            '<button id="go">计算功率</button>',
            '<p id="p"></p>',
            "",
            "<script>",
            '  document.querySelector("#go").addEventListener("click", () => {',
            '    const u = Number(document.querySelector("#u").value);',
            '    const i = Number(document.querySelector("#i").value);',
            '    document.querySelector("#p").textContent = `功率：${(u * i).toFixed(2)} W`;',
            "  });",
            "</script>"
          ),
          filename: "power-tool.html",
          output: "点击后显示：功率：1.72 W",
          takeaway: "把计算逻辑和界面分开想：先确定输入、公式、输出，再决定用哪个元素承载它们。"
        },
        recap: [
          "querySelector 用 CSS 选择器找到元素，id 选择器带 #。",
          "addEventListener 监听事件，回调在事件发生时执行。",
          "input.value 是字符串，计算前用 Number() 转换。"
        ]
      },
      {
        id: "js3",
        order: 3,
        title: "把数据排成队、贴上标签",
        subtitle: "数组、对象、push 与 filter",
        summary: "用数组保存一组采样，用对象描述一条记录，再筛出有效数据。",
        minutes: 11,
        xp: 70,
        category: "collections",
        tags: ["Array", "Object", "push", "filter"],
        story: {
          scene: "自习室 · 21:00",
          title: "一条数据不止一个数",
          text:
            "采到一个点，不只有电压，还有时间、温度、通道号。用五个平行数组维护，迟早会对错行。<br><br>对象把一条记录的所有字段绑在一起，数组负责排列多条记录。数组 + 对象，是 JavaScript 处理数据的通用积木。",
          mission: "把三条采样记录放进数组，筛出电压有效的那些。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "数组：有顺序的容器",
            body:
              "数组用方括号创建，元素有下标，从 0 开始。<code>push()</code> 追加，<code>length</code> 取长度，<code>for...of</code> 逐个遍历。数组可以混合类型，但实际项目里通常只放同一种东西。",
            code: codeLines(
              "const samples = [3.28, 5.10, 0.02, 3.31];",
              "const clean = [];",
              "",
              "for (const v of samples) {",
              "  if (v > 0.2 && v < 4.8) {",
              "    clean.push(v);",
              "  }",
              "}",
              "",
              "console.log(clean.length);",
              "console.log(clean[0]);"
            ),
            filename: "arrays.js",
            output: "2\n3.28",
            note:
              "数组下标越界不会报错，只会得到 undefined。访问前先确认长度，能避免很多隐蔽 bug。"
          },
          {
            kicker: "CORE 02",
            title: "对象：用名字取字段",
            body:
              "对象用花括号写「键: 值」，用点号访问：<code>record.voltage</code>。也可以动态加字段。嵌套对象和数组可以组合出复杂结构，JSON 就是这套结构的文本形式。",
            code: codeLines(
              "const record = {",
              "  voltage: 3.3,",
              "  current: 0.52",
              "};",
              "",
              "record.power = Number((record.voltage * record.current).toFixed(2));",
              "console.log(record.power);",
              'console.log(record["voltage"]);'
            ),
            filename: "object.js",
            output: "1.72\n3.3",
            note:
              "点号适合固定字段名，方括号适合字段名来自变量。JSON.stringify 可以把对象变成字符串保存。"
          }
        ],
        checks: [
          {
            type: "input",
            prompt: "这段代码输出什么？",
            code: codeLines(
              "const a = [10, 20];",
              "a.push(30);",
              "console.log(a.length + a[0]);"
            ),
            answers: ["13"],
            placeholder: "填一个数字",
            explain:
              "push 后数组为 [10, 20, 30]，length 是 3，a[0] 是 10，相加得 13。",
            hint: "先看追加后的长度，再加第一个元素。"
          },
          {
            type: "choice",
            prompt: "要读取对象 row 的 voltage 字段，哪种写法正确？",
            options: ["row.voltage", "row->voltage", "row[voltage]", "row.voltage()"],
            answer: 0,
            explain:
              "JavaScript 对象用点号访问属性。方括号里要写字符串，如 row[\"voltage\"]；箭头 -> 是 C/C++ 的写法。",
            hint: "点号后面直接写字段名。"
          }
        ],
        field: {
          title: "一排带时间戳的采样记录",
          text:
            "真实采样通常是一组对象，每个对象包含时间与数值。先 filter 筛掉异常，再 map 提取需要的列，最后交给图表库。这是前端数据处理的常见流水线。",
          code: codeLines(
            "const rows = [",
            "  { t: 0, v: 3.28 },",
            "  { t: 1, v: 5.10 },",
            "  { t: 2, v: 3.31 }",
            "];",
            "",
            "const valid = rows.filter((r) => r.v > 0.2 && r.v < 4.8);",
            "console.log(valid.length);",
            "console.log(valid[0].v);"
          ),
          filename: "rows.js",
          output: "2\n3.28",
          takeaway:
            "filter 的回调返回 true 就保留该元素。箭头函数 (r) => r.v < 4.8 是匿名函数的简写。"
        },
        recap: [
          "数组有顺序，用下标、push、length、for...of 操作。",
          "对象用键值对描述一条记录，点号或方括号访问。",
          "filter 按条件保留元素，常用于数据清洗。"
        ]
      },
      {
        id: "js4",
        order: 4,
        title: "等一等，数据还在路上",
        subtitle: "函数、Promise 与 fetch",
        summary: "封装换算函数，用 async / await 从文件或接口读取 JSON 数据。",
        minutes: 12,
        xp: 80,
        category: "async",
        tags: ["function", "async / await", "fetch"],
        story: {
          scene: "实验室 · 21:30",
          title: "为什么 console.log 是空的？",
          text:
            "你写 <code>const data = fetch(\"samples.json\")</code>，下一行打印 data，却得到一个 Promise。数据还没到，程序已经继续往下走了。<br><br>网络请求是异步的：发出请求后不阻塞，等结果回来再执行回调。async / await 让这种「等一等」写起来像同步代码。",
          mission: "写一个函数读取 samples.json，并打印最后一条记录的电压。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "函数：打包一段可复用的逻辑",
            body:
              "函数声明用 <code>function</code>，箭头函数用 <code>=&gt;</code>。参数可以有默认值。<code>return</code> 把结果交回调用者；没有 return 时得到 undefined。函数让同一套逻辑可以处理不同输入。",
            code: codeLines(
              "function adcToVolt(raw, vref = 3.3) {",
              "  return raw * vref / 4095;",
              "}",
              "",
              "const average = (values) => {",
              "  let total = 0;",
              "  for (const v of values) total += v;",
              "  return total / values.length;",
              "};",
              "",
              "console.log(adcToVolt(2048).toFixed(2));",
              "console.log(average([3.28, 3.31, 3.30]).toFixed(3));"
            ),
            filename: "functions.js",
            output: "1.65\n3.297",
            note:
              "箭头函数没有自己的 this，适合回调和纯计算；普通函数更适合需要动态 this 的对象方法。"
          },
          {
            kicker: "CORE 02",
            title: "async / await：把异步写成顺读的顺序",
            body:
              "<code>fetch()</code> 返回一个 Promise。在 async 函数里，<code>await</code> 会暂停等待结果，失败则抛出异常。<code>res.ok</code> 为 false 表示 HTTP 状态异常，<code>res.json()</code> 再异步解析正文。",
            code: codeLines(
              "async function loadSamples() {",
              '  const res = await fetch("samples.json");',
              '  if (!res.ok) throw new Error("读取失败");',
              "  const rows = await res.json();",
              "  console.log(rows.length);",
              "}",
              "",
              "loadSamples().catch((err) => console.error(err.message));"
            ),
            filename: "fetch.js",
            output: "假设文件有 320 条记录，输出：320",
            note:
              "async 函数总是返回 Promise。调用处要么 await，要么用 .then / .catch 处理结果和错误。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "调用一个 async 函数，返回值是什么？",
            options: ["Promise", "函数体最后的 return 值", "undefined", "字符串"],
            answer: 0,
            explain:
              "async 函数会把返回值包装成 Promise。要拿到真正的值，需要在外面 await，或用 .then 接收。",
            hint: "async 的本质是把返回值自动包进一种表示「未来结果」的对象。"
          },
          {
            type: "input",
            prompt: "控制台会输出什么？",
            code: codeLines(
              "function square(n) {",
              "  return n * n;",
              "}",
              "console.log(square(4) + 1);"
            ),
            answers: ["17"],
            placeholder: "填一个数字",
            explain: "square(4) 返回 16，加 1 得到 17。",
            hint: "先算 4 的平方，再加 1。"
          }
        ],
        field: {
          title: "从本地 JSON 读取最新一次采样",
          text:
            "很多实验设备会把数据保存成 JSON 或 CSV。前端页面读取文件后，可以立即显示最新值、画出趋势，甚至做成手机也能看的监控面板。",
          code: codeLines(
            "async function showLatest() {",
            '  const res = await fetch("samples.json");',
            "  const rows = await res.json();",
            "  const last = rows[rows.length - 1];",
            "  console.log(`最新电压：${last.voltage} V`);",
            "}",
            "",
            "showLatest();"
          ),
          filename: "latest.js",
          output: "最新电压：3.31 V",
          takeaway:
            "从数组末尾取元素用 rows[rows.length - 1]。现代浏览器也支持 rows.at(-1)，语义更直接。"
        },
        recap: [
          "函数把参数变成返回值，箭头函数是常用简写。",
          "fetch 返回 Promise，await 等待响应，res.json() 再解析数据。",
          "async 函数总是返回 Promise，错误用 try/catch 或 .catch 处理。"
        ]
      },
      {
        id: "js5",
        order: 5,
        title: "让数据住进浏览器",
        subtitle: "localStorage 与一个小型记录应用",
        summary: "把记录序列化成 JSON 存进 localStorage，刷新页面后仍能读回来。",
        minutes: 13,
        xp: 90,
        category: "tooling",
        tags: ["localStorage", "JSON", "小应用"],
        story: {
          scene: "宿舍 · 22:00",
          title: "刷新一下，记录全没了",
          text:
            "你做了一个实验记录小页面，输入电压、点击保存，列表很漂亮。可刷新后一片空白——变量只活在当前页面里。<br><br>localStorage 提供一块按域名隔离的持久存储，关闭浏览器也不会丢。它只能存字符串，所以对象要先 <code>JSON.stringify</code>，读出来再 <code>JSON.parse</code>。",
          mission: "做一个能保存多条实验记录、刷新后仍存在的小应用。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "localStorage：最简单的持久化",
            body:
              "<code>setItem(key, value)</code> 写入，<code>getItem(key)</code> 读取，<code>removeItem(key)</code> 删除。键和值都必须是字符串。读取不存在的键返回 <code>null</code>，不是 undefined。",
            code: codeLines(
              'localStorage.setItem("major", "electrical");',
              'const major = localStorage.getItem("major");',
              "console.log(major);",
              "",
              'localStorage.removeItem("major");',
              'console.log(localStorage.getItem("major"));'
            ),
            filename: "storage.js",
            output: "electrical\nnull",
            note:
              "localStorage 按域名隔离，容量通常约 5 MB。不要存密码、令牌等敏感信息。"
          },
          {
            kicker: "CORE 02",
            title: "JSON：对象与字符串之间的桥",
            body:
              "<code>JSON.stringify(obj)</code> 把对象变成字符串，<code>JSON.parse(text)</code> 把字符串还原成对象。读取时先判断有没有旧数据，没有就用空数组作为起点，这样第一次运行也不会报错。",
            code: codeLines(
              'const KEY = "ct-notes";',
              "const saved = localStorage.getItem(KEY);",
              "const notes = saved ? JSON.parse(saved) : [];",
              "",
              'notes.push({ text: "复习数组", done: false });',
              "localStorage.setItem(KEY, JSON.stringify(notes));",
              "",
              "console.log(notes.length);"
            ),
            filename: "notes.js",
            output: "1",
            note:
              "JSON 不支持函数、undefined 和循环引用。只保存纯数据：字符串、数字、布尔、数组、对象。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "localStorage.getItem(\"missing\") 在键不存在时返回什么？",
            options: ["null", "undefined", "空字符串", "会直接报错"],
            answer: 0,
            explain:
              "getItem 找不到键时返回 null。空字符串表示「键存在，但值是空字符串」，两者含义不同。",
            hint: "这是 Web Storage 规范定义的「不存在」值。"
          },
          {
            type: "input",
            prompt: "这段代码输出什么？",
            code: codeLines(
              'localStorage.setItem("n", "3");',
              'const n = Number(localStorage.getItem("n")) + 2;',
              "console.log(n);"
            ),
            answers: ["5"],
            placeholder: "填一个数字",
            explain:
              "getItem 读到字符串 \"3\"，Number 转成数字 3，加 2 得到 5。",
            hint: "localStorage 里存的都是字符串，先转换再相加。"
          }
        ],
        field: {
          title: "一个刷新不丢的实验记录本",
          text:
            "把每次测量的时间与电压追加到数组，整体写回 localStorage。刷新页面后重新读取，就能恢复历史记录。再加一个清空按钮，就是一个完整的小应用。",
          code: codeLines(
            'const KEY = "ct-lab-records";',
            'const rows = JSON.parse(localStorage.getItem(KEY) || "[]");',
            "",
            "rows.push({",
            "  time: new Date().toISOString(),",
            "  voltage: 3.30",
            "});",
            "",
            "localStorage.setItem(KEY, JSON.stringify(rows));",
            "console.log(`已保存 ${rows.length} 条记录`);"
          ),
          filename: "lab-records.js",
          output: "已保存 1 条记录（再次运行会累加）",
          takeaway:
            "先读旧数组、追加、再整体写回。每次操作都保持存储里的 JSON 是合法结构，刷新后才不会解析失败。"
        },
        recap: [
          "localStorage 用字符串键值持久保存数据，按域名隔离。",
          "对象存入前用 JSON.stringify，读取后用 JSON.parse。",
          "先读旧数据再追加，能让小应用在刷新后保留历史。"
        ]
      }
    ]
  });
})();
