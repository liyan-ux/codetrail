/* C 语言关卡数据 */
(function () {
  "use strict";

  var CT = (window.CT = window.CT || {});
  CT.data = CT.data || { languages: [] };

  CT.data.languages.push({
    id: "c",
    name: "C",
    fullName: "C 语言",
    symbol: "C",
    kicker: "SYSTEM ISLAND",
    tagline: "贴着硬件思考的第一门语言",
    description:
      "C 不替你隐藏内存，也不替你兜底。正因如此，它特别适合看清程序怎样真正控制机器。",
    color: "#F2B84B",
    deep: "#744600",
    tint: "#FFF3D7",
    difficulty: 3,
    difficultyLabel: "有挑战，但回报很实在",
    hours: "约 7 小时",
    suitedFor: ["想点亮第一块开发板", "准备学单片机 / 嵌入式", "想理解内存、指针与底层"],
    outcomes: [
      "独立写出带分支、循环和函数的小程序",
      "读懂并改造常见的嵌入式 C 代码",
      "理解数组、指针、结构体为什么存在"
    ],
    levels: [
      {
        id: "c1",
        order: 1,
        title: "让机器先开口",
        subtitle: "main、printf 与第一条调试信息",
        summary: "找到程序入口，把一句问候送到串口，学会用注释和换行控制输出。",
        minutes: 7,
        xp: 50,
        category: "basics",
        tags: ["main()", "printf", "注释"],
        story: {
          scene: "实验室 · 19:30",
          title: "一块不会说话的开发板",
          text:
            "你刚给开发板上电，串口助手却一片空白。学长把 USB 线推过来：<strong>「先让它说句话。」</strong><br><br>在 C 的世界里，程序不会从文件第一行开始跑，而是从 <code>main</code> 这个登机口出发。今天，你要给机器装上一张嘴。",
          mission: "让串口输出 Hello, EE! 并换行。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "main 是程序的登机口",
            body:
              "C 程序可以有很多函数，但运行时只认一个入口：<code>int main(void)</code>。花括号 <code>{ }</code> 圈出函数的地盘，每条语句用分号 <code>;</code> 收尾。程序从 <code>main</code> 的第一条语句开始执行。",
            code: '#include <stdio.h>\n\nint main(void) {\n    printf("Hello, EE!\\n");\n    return 0;\n}',
            filename: "hello.c",
            output: "Hello, EE!",
            note:
              "<code>#include &lt;stdio.h&gt;</code> 把 printf 的说明书带进来；<code>return 0;</code> 告诉系统：程序正常收工。少一个分号，编译器就会当场抗议。"
          },
          {
            kicker: "CORE 02",
            title: "printf 是机器的打字机",
            body:
              "<code>printf</code> 把双引号里的内容送到屏幕或串口。<code>\\n</code> 是换行符，没有它，下一次输出会挤在同一行。双斜杠 <code>//</code> 后面的内容只是给人看的注释，编译器会直接忽略。",
            code: 'printf("电压: ");\nprintf("3.3 V\\n");\n// 下面这行会另起一行\nprintf("采样完成");',
            filename: "print_demo.c",
            output: "电压: 3.3 V\n采样完成",
            note:
              "源码里的 <code>\\n</code> 是两个字符，输出时才会变成一个换行。注释是写给人看的，不占程序行为。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "下面哪一行是程序真正开始执行的地方？",
            code:
              '#include <stdio.h>\n\nint main(void) {\n    printf("Hello\\n");\n    return 0;\n}',
            options: ["#include <stdio.h>", "int main(void)", 'printf("Hello\\n");', "return 0;"],
            answer: 1,
            explain:
              "main 是 C 程序的入口。include 只是预处理指令，printf 和 return 都要放进 main 里才会被执行。",
            hint: "找那个带圆括号、后面紧跟一对花括号的函数。"
          },
          {
            type: "input",
            prompt: "运行这段代码后，屏幕上会出现几行内容？",
            code:
              'printf("A");\nprintf("B\\n");\nprintf("C");',
            answers: ["2", "两", "两行", "2行"],
            placeholder: "填一个数字",
            explain:
              "第一行输出 A，第二行输出 B 并换行，第三行输出 C。最终是「AB」和「C」两行，所以是 2 行。",
            hint: "数一数代码里出现了几次换行符 \\n。"
          }
        ],
        field: {
          title: "开机时，先让系统报个平安",
          text:
            "在真实设备里，printf 常被重定向到串口。启动时打印版本、时钟频率和外设状态，是嵌入式调试最朴素也最有效的方法。你不一定立刻有屏幕，但一行日志就能告诉你程序活到了哪一步。",
          code:
            'printf("[BOOT] 时钟 72 MHz\\n");\nprintf("[ADC ] 自检通过\\n");\nprintf("[PWM ] 通道 1 就绪\\n");',
          filename: "boot_log.c",
          output: "[BOOT] 时钟 72 MHz\n[ADC ] 自检通过\n[PWM ] 通道 1 就绪",
          takeaway: "先用输出确认「程序在跑」，再谈复杂功能。调试的第一束光，往往就是一行日志。"
        },
        recap: [
          "C 程序从 main 开始执行，语句用分号结束。",
          "printf 负责输出，\\n 控制换行，// 写注释。",
          "编译型语言要先编译再运行：源代码不是机器能直接执行的指令。"
        ]
      },
      {
        id: "c2",
        order: 2,
        title: "给数据找对盒子",
        subtitle: "变量、类型、格式化输出与整数除法",
        summary: "用 int、float、char 保存不同数据，读懂 %d 与 %.2f，避开整数除法陷阱。",
        minutes: 9,
        xp: 60,
        category: "variables",
        tags: ["int / float / char", "%d / %.2f", "整数除法"],
        story: {
          scene: "工位 · 20:10",
          title: "电压为什么变成了 0？",
          text:
            "你把 3.3 存进一个变量，打印出来却是 3。又用 5 除以 2，本想要 2.5，屏幕上却只有一个 2。<br><br>机器没有算错，是你给的「盒子」和「运算规则」不匹配。今天，你要学会给每个数据找到合适的容器。",
          mission: "正确保存占空比、电压与模式，并打印出带单位的结果。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "类型决定盒子装什么",
            body:
              "<code>int</code> 装整数，<code>float</code> 装小数，<code>char</code> 装单个字符。C 是强类型语言：声明变量时必须写清类型。printf 还要用对应的占位符：<code>%d</code> 整数、<code>%.2f</code> 保留两位小数、<code>%c</code> 字符。",
            code:
              'int duty = 75;\nfloat voltage = 3.3f;\nchar mode = \'A\';\n\nprintf("占空比: %d%%\\n", duty);\nprintf("电压: %.2f V\\n", voltage);\nprintf("模式: %c\\n", mode);',
            filename: "variables.c",
            output: "占空比: 75%\n电压: 3.30 V\n模式: A",
            note:
              "<code>3.3f</code> 后缀表示这是一个 float 字面量；<code>%%</code> 才会打印真正的百分号。"
          },
          {
            kicker: "CORE 02",
            title: "整数除法会「悄悄截断」",
            body:
              "两个整数相除，结果仍然是整数，小数部分被直接丢掉，不是四舍五入。<code>7 / 2</code> 得到 3。只要其中一个操作数是小数，结果才会变成小数。<code>%</code> 是取余数，不是百分比。",
            code:
              'int a = 7;\nint b = 2;\nfloat v = 12.0f / 5.0f;\n\nprintf("%d\\n", a / b);\nprintf("%.1f\\n", v);\nprintf("余数: %d\\n", a % b);',
            filename: "math.c",
            output: "3\n2.4\n余数: 1",
            note:
              "需要精确的小数结果时，把其中一个数写成小数，或显式转换：<code>(float)a / b</code>。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "要保存 3.3 V 这个带小数的电压值，哪种声明最合适？",
            options: [
              "int voltage = 3.3;",
              "float voltage = 3.3f;",
              "char voltage = '3.3';",
              "int voltage = 33 / 10;"
            ],
            answer: 1,
            explain:
              "float 用来存小数。赋给 int 会丢失小数部分，char 只能存一个字符，两个 int 相除也仍然是整数。",
            hint: "看哪种类型能完整保留小数点后的信息。"
          },
          {
            type: "input",
            prompt: "下面程序会输出什么？",
            code:
              'int a = 5;\nprintf("%d", a / 2 * 2);',
            answers: ["4"],
            placeholder: "填一个数字",
            explain:
              "先算 5 / 2，两个整数相除得到 2；再乘 2，最终输出 4。整数除法在乘回来之前已经把 0.5 丢掉了。",
            hint: "从左到右，先算除法。整数 5 除以整数 2 会得到什么？"
          }
        ],
        field: {
          title: "把 ADC 的原始值翻译成电压",
          text:
            "12 位 ADC 把 0–3.3 V 映射到 0–4095。读到 2048 只是「计数值」，乘上参考电压再除以满量程，才是能写进实验报告的电压。单位、量程和精度，从变量这一层就要说清楚。",
          code:
            'int raw = 2048;\nfloat v = raw * 3.3f / 4095.0f;\nprintf("ADC=%d, U=%.2f V\\n", raw, v);',
          filename: "adc_to_volt.c",
          output: "ADC=2048, U=1.65 V",
          takeaway: "变量名带上 raw / voltage 这样的语义，比叫 a、b 更能防止未来的自己看错单位。"
        },
        recap: [
          "int、float、char 对应整数、小数和单字符。",
          "printf 的占位符要和变量类型匹配。",
          "整数除法会截断小数；% 是取余。"
        ]
      },
      {
        id: "c3",
        order: 3,
        title: "在岔路口做决定",
        subtitle: "if / else、比较运算与逻辑组合",
        summary: "让程序根据电压、温度做判断，用 && 与 || 组合多个条件。",
        minutes: 9,
        xp: 65,
        category: "conditions",
        tags: ["if / else", "比较运算", "&& / ||"],
        story: {
          scene: "电池测试台 · 20:40",
          title: "差 0.05 V 的过压",
          text:
            "电池电压爬到 4.28 V，充电器还在工作。你想加一道保护：超过 4.25 V 就切断充电，低于 3.00 V 就发出低电告警。<br><br>硬件负责采集，程序负责在正确的那一刻做决定。今天，你写第一段真正会「保护设备」的逻辑。",
          mission: "为电池加上过压与欠压判断。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "if 是程序的路由器",
            body:
              "条件成立时执行 if 后面的大括号，不成立就跳到 else。C 里没有真正的布尔类型传统：<strong>0 表示假，非 0 表示真</strong>。比较运算 <code>&gt;</code>、<code>&lt;</code>、<code>&gt;=</code>、<code>==</code> 会产生 0 或 1。判断相等要用两个等号，一个等号是赋值。",
            code:
              'float v = 4.35f;\n\nif (v > 4.20f) {\n    printf("过压：切断充电\\n");\n} else {\n    printf("电压正常：继续充电\\n");\n}',
            filename: "protect.c",
            output: "过压：切断充电",
            note:
              "<code>if (v = 4.2)</code> 是赋值，不是比较！这类错误编译器可能只给警告，却会让逻辑完全跑偏。"
          },
          {
            kicker: "CORE 02",
            title: "else if 与逻辑组合",
            body:
              "多个区间可以用 <code>else if</code> 串起来，程序只会走其中一条分支。<code>&&</code> 表示「并且」，<code>||</code> 表示「或者」，<code>!</code> 表示取反。把区间写成 <code>temp &gt;= 60 &amp;&amp; temp &lt;= 79</code>，比嵌套一堆 if 更清楚。",
            code:
              'int temp = 68;\n\nif (temp >= 80) {\n    printf("风扇：高速\\n");\n} else if (temp >= 60 && temp <= 79) {\n    printf("风扇：中速\\n");\n} else {\n    printf("风扇：低速\\n");\n}',
            filename: "fan.c",
            output: "风扇：中速",
            note:
              "条件按从上到下的顺序判断。一旦命中某个分支，后面的 else if 就不再检查。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "这段程序的输出是什么？",
            code:
              'int x = 3;\nif (x > 5) {\n    printf("A");\n} else if (x >= 3) {\n    printf("B");\n} else {\n    printf("C");\n}',
            options: ["A", "B", "C", "AB"],
            answer: 1,
            explain:
              "x > 5 不成立，继续判断 x >= 3，成立，所以输出 B。命中后不会再执行后面的分支。",
            hint: "从第一个条件开始往下走，一旦命中就停下。"
          },
          {
            type: "choice",
            prompt: "要判断占空比 duty 是否在 0 到 100（含两端）之间，哪个条件正确？",
            options: [
              "duty > 0 && duty < 100",
              "duty >= 0 || duty <= 100",
              "duty >= 0 && duty <= 100",
              "duty == 0 && duty == 100"
            ],
            answer: 2,
            explain:
              "同时满足「不小于 0」和「不大于 100」才是合法占空比，因此用 && 连接两个条件。|| 会让几乎所有数都通过。",
            hint: "两个边界条件必须同时成立。"
          }
        ],
        field: {
          title: "一条能救电池的保护逻辑",
          text:
            "锂电池过充和过放都可能造成不可逆损伤。真实产品会把阈值、回差和延时一起考虑；但所有复杂保护的骨架，都是先读出电压，再做条件判断。",
          code:
            'float cell = 4.28f;\n\nif (cell > 4.25f) {\n    printf("切断充电\\n");\n} else if (cell < 3.00f) {\n    printf("低电告警\\n");\n} else {\n    printf("继续充电\\n");\n}',
          filename: "battery_guard.c",
          output: "切断充电",
          takeaway: "阈值不是拍脑袋写的。它来自电芯规格书，也需要实验验证；代码只是把规则执行得毫秒不差。"
        },
        recap: [
          "if / else 让程序在不同条件下走不同分支。",
          "C 用 0 表示假、非 0 表示真；== 才是比较。",
          "&& 表示并且，|| 表示或者，区间判断要同时限制两端。"
        ]
      },
      {
        id: "c4",
        order: 4,
        title: "让机器不知疲倦",
        subtitle: "for、while 与累加器",
        summary: "用循环重复采样和计算，理解计数器、终止条件与累加模式。",
        minutes: 10,
        xp: 70,
        category: "loops",
        tags: ["for", "while", "累加"],
        story: {
          scene: "电机实验台 · 21:10",
          title: "100 次采样，不能写 100 行",
          text:
            "老师要求你对传感器连续采样 100 次，再求平均值。手动复制 100 行 printf 当然也能跑，但下次改成 1000 次呢？<br><br>循环不是为了少打几个字，而是为了让「重复」这件事有一个可调的参数。",
          mission: "用循环完成 5 次求和，并让 PWM 占空比从 0 爬到 100。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "for：把重复写成一个节拍",
            body:
              "<code>for (初始化; 条件; 更新)</code> 把循环的三件事写在同一行：从哪开始、何时继续、每轮怎么变。循环体每执行一次，就检查一次条件。计数器变量常命名为 <code>i</code>。",
            code:
              'int sum = 0;\n\nfor (int i = 1; i <= 5; i++) {\n    sum += i;\n}\n\nprintf("sum=%d\\n", sum);',
            filename: "sum.c",
            output: "sum=15",
            note:
              "<code>sum += i</code> 等价于 <code>sum = sum + i</code>。循环结束后，i 不再可用（在 C99 的 for 作用域里）。"
          },
          {
            kicker: "CORE 02",
            title: "while：条件还在，就继续",
            body:
              "当循环次数不确定、只知道「做到条件不成立为止」时，用 while 更自然。<code>while (t &gt; 0)</code> 每轮先检查条件，条件为假就退出。千万别忘了在循环体里改变条件相关的变量，否则程序会陷入死循环。",
            code:
              'int t = 3;\n\nwhile (t > 0) {\n    printf("T-%d ", t);\n    t--;\n}\nprintf("起飞!\\n");',
            filename: "countdown.c",
            output: "T-3 T-2 T-1 起飞!",
            note:
              "<code>t--</code> 表示先使用 t，再把 t 减 1。循环里必须让 t 越来越小，否则条件永远为真。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "这段循环会输出什么？",
            code:
              'for (int i = 0; i < 3; i++) {\n    printf("%d", i);\n}',
            options: ["123", "012", "0123", "3"],
            answer: 1,
            explain:
              "i 从 0 开始，条件 i < 3，依次输出 0、1、2；当 i 变成 3 时条件不成立，循环结束。",
            hint: "注意初始化是 0，条件是不小于 3 就停止。"
          },
          {
            type: "input",
            prompt: "下面程序会输出什么？",
            code:
              'int s = 0;\nfor (int i = 1; i <= 4; i++) {\n    s += i * i;\n}\nprintf("%d", s);',
            answers: ["30"],
            placeholder: "填一个数字",
            explain:
              "i 依次为 1、2、3、4，平方和为 1 + 4 + 9 + 16 = 30。",
            hint: "把每一轮的 i * i 算出来，再加到 s 上。"
          }
        ],
        field: {
          title: "让灯「呼吸」起来",
          text:
            "呼吸灯不是突然变亮，而是让 PWM 占空比在一段时间内平滑上升、再平滑下降。循环把离散的占空比一步步送出去，人眼看到的就是连续变化。",
          code:
            '#include <stdio.h>\n\nint main(void) {\n    for (int duty = 0; duty <= 100; duty += 25) {\n        printf("PWM=%d%%\\n", duty);\n    }\n    for (int duty = 75; duty >= 0; duty -= 25) {\n        printf("PWM=%d%%\\n", duty);\n    }\n    return 0;\n}',
          filename: "breathing.c",
          output:
            "PWM=0%\nPWM=25%\nPWM=50%\nPWM=75%\nPWM=100%\nPWM=75%\nPWM=50%\nPWM=25%\nPWM=0%",
          takeaway: "循环让「重复」变成参数：改步长、改上限，就能改变亮度变化的节奏。"
        },
        recap: [
          "for 适合次数已知的重复，while 适合条件驱动的重复。",
          "循环变量要能推动条件走向结束，避免死循环。",
          "累加器是循环最常见的搭档：先清零，再逐轮累加。"
        ]
      },
      {
        id: "c5",
        order: 5,
        title: "把逻辑打包，把数据排好",
        subtitle: "函数、数组与批量统计",
        summary: "用函数复用转换逻辑，用数组保存一组采样点，并通过循环求平均。",
        minutes: 11,
        xp: 75,
        category: "functions",
        tags: ["函数", "数组", "参数"],
        story: {
          scene: "实验楼 · 21:40",
          title: "同一个公式，复制了三遍",
          text:
            "你发现 ADC 换算的代码在三个文件里各写了一遍。后来量程从 3.3 V 改成 5 V，你漏改了一处，数据全部偏小。<br><br>函数解决的就是这种问题：把一段逻辑取个名字，需要时调用它。数组则把一排同类数据装在一起，让循环有东西可处理。",
          mission: "封装 ADC 转换函数，并算出一组采样的平均值。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "函数：给一段逻辑取名字",
            body:
              "函数有返回类型、名字、参数列表和函数体。调用时把实参传进去，函数执行完用 <code>return</code> 把结果交回来。函数定义通常放在 main 之前，让编译器先认识它。",
            code:
              'float adcToVolt(int raw) {\n    return raw * 3.3f / 4095.0f;\n}\n\nint main(void) {\n    printf("%.2f V\\n", adcToVolt(2048));\n    return 0;\n}',
            filename: "adc.c",
            output: "1.65 V",
            note:
              "参数 <code>int raw</code> 是输入，<code>float</code> 是返回值类型。函数名最好是一个动词短语：adcToVolt 比 f1 清楚得多。"
          },
          {
            kicker: "CORE 02",
            title: "数组：一排连续的盒子",
            body:
              "数组把同类型的数据连续放在一起，用下标访问，下标从 0 开始。5 个元素的数组，合法下标是 0–4。数组和循环是天生一对：用循环遍历每个元素，做求和、找最大值或平均。",
            code:
              'int samples[5] = {512, 518, 509, 515, 520};\nint sum = 0;\n\nfor (int i = 0; i < 5; i++) {\n    sum += samples[i];\n}\n\nprintf("平均: %.1f\\n", sum / 5.0f);',
            filename: "array_avg.c",
            output: "平均: 514.8",
            note:
              "数组长度是 5，循环条件必须用 <code>i &lt; 5</code>。写 <code>i &lt;= 5</code> 会越界，C 不会帮你检查。"
          }
        ],
        checks: [
          {
            type: "input",
            prompt: "如果调用 adcToVolt(4095) 并用 %.1f 打印，输出是什么？",
            code:
              'float adcToVolt(int raw) {\n    return raw * 3.3f / 4095.0f;\n}',
            answers: ["3.3", "3.3 V", "3.3V"],
            placeholder: "例如 2.5",
            explain:
              "4095 × 3.3 ÷ 4095 = 3.3，格式化 %.1f 保留一位小数，输出 3.3。",
            hint: "满量程输入正好对应参考电压。"
          },
          {
            type: "choice",
            prompt: "执行下面的代码，最可能发生什么？",
            code:
              'int x[3] = {10, 20, 30};\nprintf("%d", x[3]);',
            options: [
              "输出 30",
              "输出 0",
              "发生越界访问，结果不可预测",
              "编译器一定拒绝编译"
            ],
            answer: 2,
            explain:
              "合法下标只有 0、1、2。x[3] 已经越界，C 不会自动检查，读到什么是未定义行为，可能崩溃，也可能悄悄拿到垃圾值。",
            hint: "C 的数组下标从哪里开始？长度 3 的最后一个下标是多少？"
          }
        ],
        field: {
          title: "把抖动滤掉，只留下趋势",
          text:
            "传感器读数总有噪声。一个常见的入门做法是取多次采样的平均，或者去掉最大最小值后再平均。函数负责计算，数组负责把样本留住。",
          code:
            'float average(int data[], int n) {\n    int sum = 0;\n    for (int i = 0; i < n; i++) {\n        sum += data[i];\n    }\n    return (float)sum / n;\n}\n\nint samples[5] = {512, 518, 509, 515, 520};\nprintf("%.1f\\n", average(samples, 5));',
          filename: "filter.c",
          output: "514.8",
          takeaway: "把「怎么算」和「对谁算」分开：函数可以复用，数组装的是这一次的真实数据。"
        },
        recap: [
          "函数把可复用逻辑打包，靠参数接收输入，靠 return 交出结果。",
          "数组下标从 0 开始，越界不会自动报错。",
          "数组 + 循环 = 批量数据处理的起点。"
        ]
      },
      {
        id: "c6",
        order: 6,
        title: "摸到内存的把手",
        subtitle: "指针、结构体与 C 的底层视角",
        summary: "理解地址与解引用，用结构体把一台设备的多个参数装在一起。",
        minutes: 12,
        xp: 85,
        category: "systems",
        tags: ["指针", "& / *", "struct"],
        story: {
          scene: "硬件实验室 · 22:00",
          title: "函数改不了外面的变量？",
          text:
            "你写了一个函数想把电压改掉，回到 main 里却发现值完全没变。学长说：把地址传进去。<br><br>在 C 里，函数默认拿到的是值的副本。指针让你直接握住那个变量所在的内存位置。它也是理解数组、链表、嵌入式和操作系统的一把总钥匙。",
          mission: "用指针修改传感器结构体里的电压值。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "指针：保存地址的变量",
            body:
              "<code>&amp;raw</code> 取出 raw 的内存地址，<code>int *p</code> 声明一个能保存 int 地址的指针。用 <code>*p</code> 解引用，就能读写 p 指向的那个变量。可以把它想成一张写着房间号的纸条：顺着号码走进去，就能改房间里的东西。",
            code:
              'int raw = 2048;\nint *p = &raw;\n\n*p = 3000;\nprintf("raw=%d\\n", raw);',
            filename: "pointer.c",
            output: "raw=3000",
            note:
              "<code>*</code> 在声明里表示「这是指针」，在表达式里表示「顺着地址访问」。同一个符号，两种语境。"
          },
          {
            kicker: "CORE 02",
            title: "结构体：把一台设备装进一个变量",
            body:
              "结构体 <code>struct</code> 允许把不同类型的数据打包成一个整体。用 <code>.</code> 访问成员。把电压、电流、温度放进同一个 Sample，函数参数就不用排一长串，语义也更清楚。",
            code:
              'typedef struct {\n    float voltage;\n    float current;\n} Sample;\n\nint main(void) {\n    Sample s = {3.3f, 0.5f};\n    printf("%.2f W\\n", s.voltage * s.current);\n    return 0;\n}',
            filename: "struct.c",
            output: "1.65 W",
            note:
              "<code>typedef</code> 给结构体起了一个可直接使用的别名 Sample，之后不必每次都写 struct Sample。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "执行后 raw 的值是多少？",
            code:
              'int raw = 10;\nint *p = &raw;\n*p = 42;\nprintf("%d", raw);',
            options: ["10", "42", "地址值", "程序崩溃"],
            answer: 1,
            explain:
              "p 保存的是 raw 的地址，*p = 42 就是顺着地址把 raw 改成 42。",
            hint: "解引用 *p 操作的不是指针自己，而是它指向的变量。"
          },
          {
            type: "order",
            prompt: "把下面几行排成一段完整、能表达「定义并读取传感器」的 C 代码。",
            lines: [
              "#include <stdio.h>",
              "int main(void) {",
              "typedef struct {",
              "    float voltage;",
              "} Sample;",
              "Sample s = {3.3f};",
              'printf("%.2f", s.voltage);',
              "return 0;",
              "}"
            ],
            explain:
              "先引入头文件，再定义结构体类型，最后创建变量并访问成员。C 对定义顺序很敏感，类型必须先于使用它的变量出现。",
            hint: "类型定义要放在创建 Sample 变量之前；include 永远在文件最上面。"
          }
        ],
        field: {
          title: "让函数直接修改传感器数据",
          text:
            "在嵌入式代码里，函数经常通过指针修改结构体，而不是返回一整个副本。这样既省内存，也能把「采集、滤波、保护」拆成多个可以独立测试的步骤。",
          code:
            '#include <stdio.h>\n\ntypedef struct {\n    float voltage;\n} Sample;\n\nvoid updateVoltage(Sample *s, float v) {\n    s->voltage = v;\n}\n\nint main(void) {\n    Sample s = {3.3f};\n    updateVoltage(&s, 3.45f);\n    printf("%.2f\\n", s.voltage);\n    return 0;\n}',
          filename: "sensor_update.c",
          output: "3.45",
          takeaway:
            "看到 <code>s-&gt;voltage</code>，就理解成「先找到 s 指向的结构体，再访问它的 voltage 成员」。这是嵌入式 C 的高频语法。"
        },
        recap: [
          "& 取地址，* 解引用；指针让函数可以修改外部数据。",
          "结构体把不同类型的数据组合成一个有意义的整体。",
          "指针和内存是 C 的难点，也是它接近硬件的价值所在。"
        ]
      }
    ]
  });
})();
