/* Python 关卡数据 */
(function () {
  "use strict";

  var CT = (window.CT = window.CT || {});
  CT.data = CT.data || { languages: [] };

  CT.data.languages.push({
    id: "python",
    name: "Python",
    fullName: "Python",
    symbol: "Py",
    kicker: "TOOL ISLAND",
    tagline: "最像人类语言的瑞士军刀",
    description:
      "语法轻、生态厚。你可以用很少的代码读数据、画图、写自动化脚本，把注意力放在问题上。",
    color: "#69C9A3",
    deep: "#0C5B45",
    tint: "#E8F9F1",
    difficulty: 2,
    difficultyLabel: "上手友好，上限很高",
    hours: "约 6 小时",
    suitedFor: ["第一次写代码", "要处理实验数据 / 表格", "想做 AI、自动化或小工具"],
    outcomes: [
      "写出带输入、判断、循环与函数的脚本",
      "用列表和字典组织一组真实数据",
      "读懂 CSV 读取、统计与绘图的基本流程"
    ],
    levels: [
      {
        id: "python1",
        order: 1,
        title: "和计算机聊第一句",
        subtitle: "print、变量与 f-string",
        summary: "用 print 输出结果，用变量保存数据，再把它们编成一句自然的话。",
        minutes: 7,
        xp: 45,
        category: "basics",
        tags: ["print()", "变量", "f-string"],
        story: {
          scene: "宿舍 · 21:00",
          title: "不用编译，先跑一句",
          text:
            "你打开一个黑底白字的窗口，输入第一行 <code>print(\"你好，大学\")</code>，按下回车。屏幕立刻回了你一句话。<br><br>没有编译按钮，没有一堆配置。Python 把「想法 → 结果」的距离缩得很短。今天，你只需要学会让它听懂你。",
          mission: "输出一句带名字和分数的欢迎语。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "print 是你的第一支话筒",
            body:
              "<code>print()</code> 把括号里的内容输出到屏幕。文本要放在引号里，单引号双引号都可以。Python 用缩进表示代码块，不用分号收尾；一行就是一条语句，读起来接近自然语言。",
            code: `print("你好，大学")
print("这是你的第一行 Python")

# 井号后面是注释，只写给人看
print(1 + 2)`,
            filename: "hello.py",
            output: "你好，大学\n这是你的第一行 Python\n3",
            note:
              "Python 对大小写敏感：<code>Print</code> 和 <code>print</code> 不是一回事。引号外的内容和数字运算也不需要分号。"
          },
          {
            kicker: "CORE 02",
            title: "变量不报类型，f-string 会拼话",
            body:
              "给变量赋值不需要写类型：<code>name = \"小码\"</code>，Python 自己知道它是字符串。f-string 在字符串前加 <code>f</code>，就能把变量塞进花括号里，拼出自然的一句话。",
            code: `name = "小码"
score = 92

print(f"{name} 的得分：{score}")
print("下一关！")`,
            filename: "intro.py",
            output: "小码 的得分：92\n下一关！",
            note:
              "<code>input()</code> 拿到的是字符串。<code>int(input())</code> 才能变成整数；这会在下一关正式遇到。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "哪一行能正确输出 Python 这个词（不带引号）？",
            options: ['print("Python")', "print(Python)", '"Python"', 'console.log("Python")'],
            answer: 0,
            explain:
              "print 是函数，文本要放在引号里作为参数。直接写 Python 会被当成变量名，而它并不存在。",
            hint: "Python 的文本必须放在引号里，并且要用 print 输出。"
          },
          {
            type: "input",
            prompt: "这段代码会输出什么？",
            code: 'print("2 + 3 =", 2 + 3)',
            answers: ["2 + 3 = 5", "2+3=5"],
            placeholder: "按屏幕上的样子填写",
            explain:
              "print 用空格分隔多个参数，所以先输出字符串「2 + 3 =」，再输出计算结果 5。",
            hint: "字符串部分原样输出，逗号后面的表达式会被计算。"
          }
        ],
        field: {
          title: "让实验数据自己开口",
          text:
            "在实验报告里，你经常要写「电压 3.30 V，电流 0.52 A，功率 1.72 W」。Python 可以把计算和格式化一次完成，避免手算出错。",
          code: `voltage = 3.30
current = 0.52
power = voltage * current

print(f"电压 {voltage:.2f} V")
print(f"功率 {power:.2f} W")`,
          filename: "report.py",
          output: "电压 3.30 V\n功率 1.72 W",
          takeaway: "f-string 的 <code>:.2f</code> 控制小数点位数。单位写在花括号外，才能既好算又好看。"
        },
        recap: [
          "print() 把内容输出到屏幕，文本要放在引号中。",
          "变量不需要声明类型，f-string 可以嵌入变量和表达式。",
          "Python 用缩进组织代码块，注释从 # 开始。"
        ]
      },
      {
        id: "python2",
        order: 2,
        title: "会算，也会选",
        subtitle: "类型转换、if / elif / else",
        summary: "把输入从字符串变成数字，用条件让程序做出不同反应。",
        minutes: 9,
        xp: 55,
        category: "conditions",
        tags: ["int()", "if / elif / else", "布尔表达式"],
        story: {
          scene: "自习室 · 21:20",
          title: "为什么 18 + 1 不是 19？",
          text:
            "你让用户输入电量 18，再想加 1，程序却报错了；如果直接把文本「18」和「1」相加，又会得到「181」。原来 input 拿回来的是字符串，字符串不能直接和数字相加，两个字符串相加才会拼接。<br><br>数据类型不是课本里的名词，它决定了程序到底在做加法，还是在做拼接。今天，你要让代码学会先转换，再判断。",
          mission: "把 ADC 读数转换为电压，并判断电池状态。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "先转换，再运算",
            body:
              "<code>input()</code> 永远返回字符串。<code>int()</code> 把整数字符串变成整数，<code>float()</code> 变成小数。数字才能做算术运算，字符串的 <code>+</code> 只是拼接。写代码时要先问：我现在拿到的是文本，还是数值？",
            code: `raw_text = input("ADC 读数：")
raw = int(raw_text)
voltage = raw * 3.3 / 4095

print(f"{voltage:.2f} V")`,
            filename: "adc.py",
            output: "1.65 V",
            note:
              "示例假设输入 2048。真实程序还要处理用户输入了字母的情况，这会用到异常处理，后面再学。"
          },
          {
            kicker: "CORE 02",
            title: "if 是程序的分岔口",
            body:
              "条件成立执行 if 下面的缩进块，否则看 elif，最后是 else。Python 用 <code>==</code> 判断相等，用 <code>&gt;=</code>、<code>&lt;</code> 比较大小。布尔值只有 True 和 False，注意首字母大写。",
            code: `soc = 18

if soc < 20:
    print("低电量，请充电")
elif soc < 80:
    print("电量正常")
else:
    print("电量充足")`,
            filename: "battery.py",
            output: "低电量，请充电",
            note:
              "每一层缩进通常用 4 个空格。缩进错了，代码块的归属就变了，这是 Python 新手最常见的错误之一。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "input() 读到的内容，默认是什么类型？",
            options: ["整数 int", "小数 float", "字符串 str", "布尔 bool"],
            answer: 2,
            explain:
              "input() 永远返回字符串。即使你输入 123，拿到的也是 \"123\"，需要 int() 或 float() 转换。",
            hint: "想一想：键盘输入的一串按键，对程序来说首先是什么？"
          },
          {
            type: "input",
            prompt: "score 为 58 时，程序会输出什么？",
            code: `score = 58
if score >= 60:
    print("PASS")
else:
    print("FAIL")`,
            answers: ["FAIL"],
            placeholder: "填写输出内容",
            explain: "58 >= 60 不成立，因此走 else 分支，输出 FAIL。",
            hint: "先判断 58 是否大于等于 60。"
          }
        ],
        field: {
          title: "给电池做一次快速体检",
          text:
            "电压过高会损坏电芯，过低会触发电量保护。程序先读取一个电压值，再按区间给出状态。简单，但这是所有电池管理系统（BMS）最核心的判断骨架。",
          code: `cell = 4.28

if cell > 4.25:
    print("过压：停止充电")
elif cell < 3.00:
    print("欠压：进入保护")
else:
    print("电压正常")`,
          filename: "bms_check.py",
          output: "过压：停止充电",
          takeaway: "区间判断的顺序很重要。先排除最危险的情况，再处理正常范围。"
        },
        recap: [
          "input() 返回字符串，数字运算前要转换类型。",
          "if / elif / else 从上到下判断，命中即停止。",
          "Python 用缩进表示代码块，条件行末尾有冒号。"
        ]
      },
      {
        id: "python3",
        order: 3,
        title: "把重复交给循环",
        subtitle: "列表、for、while 与 append",
        summary: "把一组采样点装进列表，用循环求出平均值，并筛选异常数据。",
        minutes: 10,
        xp: 65,
        category: "collections",
        tags: ["list", "for", "while", "append()"],
        story: {
          scene: "实验楼 · 21:50",
          title: "四个数据，难道写四行？",
          text:
            "你手上有 4 个采样点，还能复制粘贴。可老师说明天要处理 400 个，下周可能是一万条。<br><br>列表把「一排数据」装进一个变量，循环负责逐个访问。从此，处理 4 个和 4 万个，代码几乎一样长。",
          mission: "保存一串电压采样，算出平均值，并挑出异常值。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "列表：一条会伸长的数据带",
            body:
              "列表用方括号表示，元素之间用逗号分隔。下标从 0 开始，<code>len()</code> 得到长度。列表可以随时 <code>append()</code> 新元素，特别适合边采集边保存。",
            code: `samples = [3.28, 3.31, 3.30, 3.29]
total = 0

for v in samples:
    total += v

print(round(total / len(samples), 3))`,
            filename: "average.py",
            output: "3.295",
            note:
              "<code>round(x, 3)</code> 保留 3 位小数。<code>for v in samples</code> 会依次把每个元素交给 v。"
          },
          {
            kicker: "CORE 02",
            title: "while 与 append 的采集循环",
            body:
              "当循环次数由条件决定时，用 while 更自然。<code>duties = []</code> 创建空列表，每次循环 <code>append()</code> 一个值。注意循环体里要改变条件变量，否则会一直循环。",
            code: `duties = []
duty = 0

while duty <= 100:
    duties.append(duty)
    duty += 25

print(duties)`,
            filename: "duty_list.py",
            output: "[0, 25, 50, 75, 100]",
            note:
              "<code>duty += 25</code> 等价于 <code>duty = duty + 25</code>。列表打印出来会带方括号和逗号。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "list(range(1, 4)) 的结果是什么？",
            options: ["[1, 2, 3, 4]", "[1, 2, 3]", "[0, 1, 2, 3]", "[4]"],
            answer: 1,
            explain:
              "range(1, 4) 包含起点 1，不包含终点 4，所以是 1、2、3。转成 list 后显示为 [1, 2, 3]。",
            hint: "range 的右端点不包含在结果里。"
          },
          {
            type: "input",
            prompt: "这段程序会输出什么？",
            code: `total = 0
for n in [2, 4, 6]:
    total += n
print(total)`,
            answers: ["12"],
            placeholder: "填一个数字",
            explain: "循环把 2、4、6 依次加到 total，最终是 12。",
            hint: "把列表里的三个数字加起来。"
          }
        ],
        field: {
          title: "从一串数据里挑出可疑值",
          text:
            "传感器偶尔会冒出 0 或超量程的尖峰。与其直接平均，不如先筛掉不可能的值，再计算。列表、循环和条件组合在一起，就形成了最基础的数据清洗。",
          code: `samples = [3.28, 5.10, 0.02, 3.31]
clean = []

for v in samples:
    if 0.2 < v < 4.8:
        clean.append(v)

print(clean)`,
          filename: "clean_data.py",
          output: "[3.28, 3.31]",
          takeaway: "在真实数据分析里，「清洗」往往比「算平均」更重要。先保证数据可信，再谈结论。"
        },
        recap: [
          "列表用方括号创建，下标从 0 开始。",
          "for 适合遍历已知集合，while 适合条件驱动的循环。",
          "append() 向列表末尾添加元素，len() 返回元素个数。"
        ]
      },
      {
        id: "python4",
        order: 4,
        title: "把能力装进函数",
        subtitle: "def、参数、返回值与复用",
        summary: "把 ADC 换算和平均值计算封装成函数，让同一套逻辑可以被反复调用。",
        minutes: 10,
        xp: 70,
        category: "functions",
        tags: ["def", "参数", "return"],
        story: {
          scene: "小组讨论室 · 22:10",
          title: "复制粘贴带来的第三个 bug",
          text:
            "你把同一段换算逻辑复制到了三个脚本里。改量程时漏了一个，三份结果对不上，排查了一晚上。<br><br>函数不是为了让代码看起来高级，而是为了让「只改一处」成为可能。今天，你把一段逻辑变成一个可调用的名字。",
          mission: "封装一个 ADC 转换函数，并复用它处理多个读数。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "def：先定义，再调用",
            body:
              "用 <code>def</code> 定义函数：括号里是参数，冒号下面是缩进的函数体，<code>return</code> 把结果交回调用者。函数没有调用时不会执行，像一张写好的菜谱，叫到才开火。",
            code: `def adc_to_volt(raw):
    return raw * 3.3 / 4095

print(f"{adc_to_volt(2048):.2f} V")`,
            filename: "adc_func.py",
            output: "1.65 V",
            note:
              "参数是函数的输入，return 是输出。没有 return 的函数默认返回 None，别把「打印」和「返回」混为一谈。"
          },
          {
            kicker: "CORE 02",
            title: "函数让重复逻辑只写一遍",
            body:
              "好的函数只做一件事，名字能说明意图。把「求平均」封装后，换一组数据只要重新调用。默认参数可以给常用配置一个合理起点，比如 <code>vref=3.3</code>。",
            code: `def average(values):
    return round(sum(values) / len(values), 3)

samples = [3.28, 3.31, 3.30]
print(average(samples))`,
            filename: "average_func.py",
            output: "3.297",
            note:
              "函数应尽量不偷偷修改外部变量。输入通过参数进，结果通过 return 出，最容易测试和复用。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "哪个函数定义能正确返回两个数的和？",
            options: [
              "def add(a, b): return a + b",
              "function add(a, b) { return a + b }",
              "def add(a, b): print(a + b)",
              "def add(a, b) = a + b"
            ],
            answer: 0,
            explain:
              "Python 用 def、冒号和缩进定义函数。print 只显示结果，不会把值返回给调用者；等号不能用来定义函数。",
            hint: "注意 Python 的函数关键字、冒号和 return 分别在哪。"
          },
          {
            type: "input",
            prompt: "这段程序会输出什么？",
            code: `def double(x):
    return x * 2

print(double(3) + 1)`,
            answers: ["7"],
            placeholder: "填一个数字",
            explain:
              "double(3) 返回 6，再加 1 得到 7。函数调用会先被求值，然后参与外层运算。",
            hint: "先算 double(3)，再把返回值加 1。"
          }
        ],
        field: {
          title: "一套换算，服务所有传感器",
          text:
            "不同传感器的量程、参考电压和分辨率可能不同。把换算写成带参数的函数，就可以用同一套代码服务多个通道；换了硬件，只改参数，不改逻辑。",
          code: `def adc_to_volt(raw, vref=3.3, full_scale=4095):
    return raw * vref / full_scale

for raw in [0, 1024, 2048, 4095]:
    print(f"{adc_to_volt(raw):.2f} V")`,
          filename: "sensor_tool.py",
          output: "0.00 V\n0.83 V\n1.65 V\n3.30 V",
          takeaway: "参数化让函数从「一次性脚本」变成「可复用工具」。默认值则让常见场景少写几个参数。"
        },
        recap: [
          "def 定义函数，参数接收输入，return 交回结果。",
          "函数把重复逻辑集中到一处，修改和维护都更安全。",
          "默认参数适合大多数调用都相同的配置。"
        ]
      },
      {
        id: "python5",
        order: 5,
        title: "打开真实的数据世界",
        subtitle: "字典、CSV、统计与绘图",
        summary: "用字典保存一条记录，读取 CSV，统计极值，并把数据交给绘图库。",
        minutes: 13,
        xp: 85,
        category: "data",
        tags: ["dict", "csv", "matplotlib"],
        story: {
          scene: "实验室 · 22:30",
          title: "数据不在练习册里，它在一个 CSV 里",
          text:
            "老师发来一个 <code>samples.csv</code>：第一列是时间，第二列是电压，几百行。你不可能手抄，也不该只算一个平均值就交差。<br><br>真实的数据分析有固定套路：读取 → 清洗 → 计算 → 可视化。今天，你把这四步串起来。",
          mission: "读取一组电压数据，找出最大值，并准备画出趋势图。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "字典：用名字取数据",
            body:
              "列表用数字下标，字典用键取值。一条实验记录适合写成字典：<code>{\"voltage\": 3.3, \"current\": 0.5}</code>。用键访问值，语义比 <code>row[2]</code> 清楚得多。",
            code: `readings = {"voltage": 3.30, "current": 0.52}
readings["power"] = round(readings["voltage"] * readings["current"], 2)

print(readings["power"])
print(readings.keys())`,
            filename: "record.py",
            output: "1.72\ndict_keys(['voltage', 'current', 'power'])",
            note:
              "字典的键通常用字符串。用不存在的键取值会报 KeyError；赋值一个新键则会自动添加。"
          },
          {
            kicker: "CORE 02",
            title: "CSV：表格世界的通用语言",
            body:
              "CSV 用逗号分隔每一列，第一行通常是表头。<code>csv.DictReader</code> 把每一行变成字典，用列名取值。读进来的数字默认仍是字符串，要参与计算必须 <code>float()</code>。",
            code: `import csv

rows = []
with open("samples.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        rows.append(float(row["voltage"]))

print(f"共 {len(rows)} 条，最高 {max(rows):.2f} V")`,
            filename: "read_csv.py",
            output: "共 320 条，最高 3.36 V",
            note:
              "<code>with open(...)</code> 会在用完后自动关闭文件。绘图可以用 matplotlib：<code>plt.plot(rows); plt.show()</code>。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "csv.DictReader 读到的 row[\"voltage\"] 通常是什么类型？",
            options: [
              "字符串，需要 float() 转换",
              "自动就是 float",
              "一定是整数",
              "无法读取"
            ],
            answer: 0,
            explain:
              "CSV 文件里没有类型信息，读出来都是字符串。参与数值计算前必须用 float() 或 int() 转换。",
            hint: "CSV 是纯文本，它并不知道哪一列「应该」是数字。"
          },
          {
            type: "order",
            prompt: "把读取 CSV 的步骤排成正确顺序。",
            lines: [
              "import csv",
              'with open("samples.csv", newline="") as f:',
              "    reader = csv.DictReader(f)",
              "    rows = list(reader)",
              "print(len(rows))"
            ],
            explain:
              "先导入模块，再打开文件；DictReader 接受文件对象，list() 把迭代器展开成列表，最后才能读取长度。缩进表示这些语句都在 with 的代码块里。",
            hint: "先 import，再 open；reader 要在 with 块里创建，最后才能使用 rows。"
          }
        ],
        field: {
          title: "把实验数据变成一张能交的报告图",
          text:
            "一次完整的实验分析，代码通常只占很小一部分，更多时间花在确认列名、单位、缺失值和异常点上。读取后先统计，再画图，心里才有底。",
          code: `import csv

values = []
with open("samples.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        values.append(float(row["voltage"]))

print(f"平均 {sum(values)/len(values):.3f} V")
print(f"最大 {max(values):.2f} V")`,
          filename: "analyze.py",
          output: "平均 3.302 V\n最大 3.36 V",
          takeaway: "先确认单位与量程，再相信统计量。一张图能暴露很多平均值看不出的异常。"
        },
        recap: [
          "字典用有意义的键保存一条结构化记录。",
          "CSV 读入后是字符串，计算前要转换成数值。",
          "真实数据分析的流程是：读取、清洗、统计、可视化。"
        ]
      }
    ]
  });
})();
