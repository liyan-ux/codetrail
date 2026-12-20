/* MATLAB 关卡数据 */
(function () {
  "use strict";

  var CT = (window.CT = window.CT || {});
  CT.data = CT.data || { languages: [] };

  CT.data.languages.push({
    id: "matlab",
    name: "MATLAB",
    fullName: "MATLAB",
    symbol: "M",
    kicker: "SIGNAL ISLAND",
    tagline: "把矩阵变成工程直觉",
    description:
      "为工程计算而生的矩阵语言。信号、控制、电力系统的分析，很多时候几行代码就能看到曲线。",
    color: "#C65D3B",
    deep: "#5A2418",
    tint: "#FBEDE8",
    difficulty: 3,
    difficultyLabel: "数学好帮手，工程通用语",
    hours: "约 7 小时",
    suitedFor: ["电气 / 自动化专业", "要处理信号与系统", "喜欢画图看趋势"],
    outcomes: [
      "创建矩阵、用下标与逻辑筛选数据",
      "画出带标注的工程曲线",
      "写脚本与函数，完成统计和控制系统仿真"
    ],
    levels: [
      {
        id: "matlab1",
        order: 1,
        title: "一切都从矩阵开始",
        subtitle: "矩阵、下标与冒号",
        summary: "创建矩阵，用行列下标取值，用冒号生成等间隔向量。",
        minutes: 9,
        xp: 50,
        category: "matrix",
        tags: ["矩阵", "下标", "冒号表达式"],
        story: {
          scene: "电气实验室 · 10:00",
          title: "一张表，就是一个矩阵",
          text:
            "实验记录本上，一行是一次采样，一列是一个变量。MATLAB 把这张表直接当成一个矩阵，不用你写循环逐格搬运。<br><br>它的下标从 1 开始，和数学课本一致；分号换行，空格分列。今天先学会「把数据摆成矩阵」，再学会「从矩阵里取数」。",
          mission: "创建一个 2 行 3 列的矩阵，取出第二行第三列的元素。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "矩阵：分号换行，空格分列",
            body:
              "<code>[1 2 3; 4 5 6]</code> 创建 2 行 3 列矩阵。分号表示换到下一行，空格或逗号分隔同一行的元素。<code>size(A)</code> 返回行数和列数，<code>A(2,3)</code> 取第二行第三列。MATLAB 下标从 1 开始。",
            code: `A = [1 2 3; 4 5 6];
disp(size(A))
disp(A(2,3))`,
            filename: "matrix.m",
            output: "2     3\n6",
            note:
              "不加分号的语句会自动显示结果。脚本里通常加分号抑制输出，需要时再用 disp 或 fprintf 打印。"
          },
          {
            kicker: "CORE 02",
            title: "冒号：生成一串等间隔的数",
            body:
              "<code>0:0.5:2</code> 表示从 0 开始、步长 0.5、到 2 结束，得到 <code>[0 0.5 1 1.5 2]</code>。省略步长时默认为 1。冒号是画信号、设时间轴最常用的工具。",
            code: `t = 0:0.5:2;
v = 3.3 * sin(t);
disp(t)
disp(v)`,
            filename: "signal.m",
            output: "0  0.5000  1.0000  1.5000  2.0000\n0  1.5821  2.7769  3.2917  3.0007",
            note:
              "MATLAB 对向量做 <code>sin(t)</code> 会逐元素计算，不需要写循环。这就是「向量化」的威力。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "A = [1 2 3; 4 5 6]，A(2,1) 等于多少？",
            options: ["4", "2", "5", "会报错"],
            answer: 0,
            explain:
              "第一个下标是行、第二个是列，所以 A(2,1) 是第二行第一列，值为 4。MATLAB 下标从 1 开始。",
            hint: "先定位第二行，再取第一列。"
          },
          {
            type: "input",
            prompt: "sum(1:4) 的结果是多少？",
            code: "disp(sum(1:4))",
            answers: ["10"],
            placeholder: "填一个数字",
            explain: "1:4 生成 1、2、3、4，sum 把它们加起来得到 10。",
            hint: "先展开冒号表达式，再求和。"
          }
        ],
        field: {
          title: "把实验记录写成矩阵",
          text:
            "三列分别是时间、电压、电流。MATLAB 可以一次取出两列做逐元素乘法，得到功率列，再求平均。整个过程不需要循环。",
          code: `data = [0 3.30 0.52;
        1 3.28 0.51;
        2 3.31 0.50];

power = data(:,2) .* data(:,3);
disp(power)
fprintf("平均功率 %.3f W\\n", mean(power))`,
          filename: "power_table.m",
          output: "1.7160\n1.6728\n1.6550\n平均功率 1.681 W",
          takeaway:
            "<code>data(:,2)</code> 取第二列全部行，<code>.*</code> 表示逐元素相乘。矩阵运算让「按列处理」变得非常自然。"
        },
        recap: [
          "MATLAB 以矩阵为基本单位，分号换行、空格分列。",
          "下标从 1 开始，A(行, 列) 取出单个元素。",
          "冒号生成等间隔向量，向量运算默认逐元素进行。"
        ]
      },
      {
        id: "matlab2",
        order: 2,
        title: "从数据里挑出想要的点",
        subtitle: "逻辑索引与工程绘图",
        summary: "用条件筛选向量，用 plot 画出带标注的电压波形。",
        minutes: 11,
        xp: 65,
        category: "data",
        tags: ["逻辑索引", "plot", "标注"],
        story: {
          scene: "信号实验室 · 10:40",
          title: "一段波形，胜过一列数字",
          text:
            "示波器上是一条曲线，导出到电脑却变成几百行数字。你要做的，是从中挑出异常点，再画一张能放进报告的图。<br><br>MATLAB 的逻辑索引让「挑出满足条件的元素」像写数学条件一样自然；plot 则把抽象数字还原成直觉。",
          mission: "筛掉超量程的采样，并画出电压随时间变化的曲线。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "逻辑索引：把条件直接放进括号",
            body:
              "<code>v(v &gt; 0.2 &amp; v &lt; 4.8)</code> 会返回所有满足条件的元素。括号里的比较生成一个逻辑数组，true 的位置被保留。多个条件用 <code>&amp;</code>（与）、<code>|</code>（或）连接。",
            code: `v = [3.28 5.10 0.02 3.31];
valid = v(v > 0.2 & v < 4.8);
disp(valid)`,
            filename: "filter.m",
            output: "3.2800    3.3100",
            note:
              "逻辑数组的长度必须和原向量一致。条件里用 &，不要误写成 &&；后者主要用于标量短路判断。"
          },
          {
            kicker: "CORE 02",
            title: "plot：给数据一副骨架",
            body:
              "<code>plot(x, y)</code> 画折线，<code>xlabel</code> / <code>ylabel</code> 加坐标轴名称，<code>grid on</code> 打开网格，<code>title</code> 加标题。单位要写进标签，图才有工程意义。",
            code: `t = 0:0.001:0.1;
v = 3.3 * sin(2*pi*50*t);

plot(t, v, "LineWidth", 1.5);
xlabel("时间 / s");
ylabel("电压 / V");
title("50 Hz 正弦波");
grid on;`,
            filename: "wave.m",
            output: "弹出图窗，显示一个周期为 0.02 s 的正弦波。",
            note:
              "50 Hz 的周期是 1/50 = 0.02 s。采样步长 0.001 s 表示每周期 20 个点，足够看出形状。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "v = [3 5 1]，v(v > 2) 的结果是？",
            options: ["[3 5]", "[5]", "[1]", "[3 5 1]"],
            answer: 0,
            explain:
              "条件 v > 2 在 3 和 5 的位置为 true，逻辑索引保留这两个元素，得到 [3 5]。",
            hint: "逐个数判断是否大于 2。"
          },
          {
            type: "input",
            prompt: "A = [10 20 30]，A(end-1) 等于多少？",
            code: "disp(A(end-1))",
            answers: ["20"],
            placeholder: "填一个数字",
            explain:
              "end 表示最后一个元素的下标 3，end-1 就是 2，A(2) 等于 20。",
            hint: "先确定 end 是几，再减 1。"
          }
        ],
        field: {
          title: "画一张能交的实验曲线",
          text:
            "把时间、电压两组数据画出来，标上单位和最大值点。报告里的图不必花哨，但必须让人一眼看懂「横轴是什么、纵轴是什么、异常在哪里」。",
          code: `t = [0 1 2 3 4];
v = [3.28 3.31 4.60 3.30 3.29];

plot(t, v, "-o", "LineWidth", 1.5);
xlabel("时间 / s");
ylabel("电压 / V");
title("电池电压采样");
grid on;

[pk, idx] = max(v);
fprintf("最高 %.2f V，出现在 %d s\\n", pk, t(idx))`,
          filename: "report_plot.m",
          output: "最高 4.60 V，出现在 2 s",
          takeaway:
            "max 返回最大值和它的下标，再用 t(idx) 找到对应时间。这个「值 + 位置」的返回形式在 MATLAB 里很常见。"
        },
        recap: [
          "逻辑索引 v(条件) 直接筛选满足条件的元素。",
          "plot 画曲线，xlabel / ylabel / title / grid 让图可读。",
          "max 可以同时返回最大值及其下标。"
        ]
      },
      {
        id: "matlab3",
        order: 3,
        title: "让脚本替你重复",
        subtitle: "for、while 与脚本结构",
        summary: "用循环扫描一组采样，统计过压次数，理解脚本与命令窗口的区别。",
        minutes: 10,
        xp: 70,
        category: "loops",
        tags: ["for", "while", "脚本"],
        story: {
          scene: "自习室 · 11:20",
          title: "同样的判断，写了二十遍",
          text:
            "老师让你检查 20 个采样点是否过压。你复制了 20 段 if，改到第 13 段时漏了一个下标。<br><br>循环把「对每个元素做同一件事」压缩成几行。MATLAB 虽然擅长向量化，但涉及状态累积、提前退出时，循环仍然清楚直接。",
          mission: "遍历一组电压，统计过压次数，并找出第一次过压的位置。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "for：按给定序列逐个执行",
            body:
              "<code>for k = 1:5</code> 让 k 依次取 1 到 5，循环体到 <code>end</code> 结束。循环变量不必是整数，也可以是向量元素。缩进不是语法要求，但能让嵌套结构更好读。",
            code: `total = 0;

for k = 1:5
    total = total + k;
end

disp(total)`,
            filename: "sum_loop.m",
            output: "15",
            note:
              "MATLAB 的循环用 end 收尾，不用花括号。循环前预分配数组（如 zeros(1,n)）可以显著提升速度。"
          },
          {
            kicker: "CORE 02",
            title: "while：条件还成立就继续",
            body:
              "当循环次数事先未知时用 while。每轮都要更新条件变量，否则可能死循环。按 Ctrl+C 可以中断正在运行的脚本。",
            code: `n = 0;
v = 0;

while v < 3.0
    n = n + 1;
    v = 0.5 * n;
end

disp(n)`,
            filename: "while_loop.m",
            output: "6",
            note:
              "n 从 0 开始，每轮加 1；v 依次为 0.5、1.0、…、3.0。条件在 v < 3.0 不成立时退出，此时 n 为 6。"
          }
        ],
        checks: [
          {
            type: "input",
            prompt: "这段脚本输出什么？",
            code: `s = 0;
for k = 1:4
    s = s + k^2;
end
disp(s)`,
            answers: ["30"],
            placeholder: "填一个数字",
            explain: "k 取 1 到 4，平方和为 1 + 4 + 9 + 16 = 30。",
            hint: "分别算 1、4、9、16，再相加。"
          },
          {
            type: "choice",
            prompt: "MATLAB 的 for 循环用什么标记循环体结束？",
            options: ["end", "}", "done", "next"],
            answer: 0,
            explain:
              "MATLAB 用 end 结束 for、while、if 和函数。花括号是 C / Java / JavaScript 的写法。",
            hint: "和 if 语句的收尾方式一样。"
          }
        ],
        field: {
          title: "统计一组采样里的过压次数",
          text:
            "循环里做判断、累加计数，是最基础的状态统计。工业监控里「告警次数」「连续异常次数」都是这个模式的变体。",
          code: `v = [3.28 4.28 3.31 4.30];
count = 0;
first = 0;

for k = 1:length(v)
    if v(k) > 4.25
        count = count + 1;
        if first == 0
            first = k;
        end
    end
end

fprintf("过压 %d 次，首次在第 %d 个点\\n", count, first)`,
          filename: "overvoltage.m",
          output: "过压 2 次，首次在第 2 个点",
          takeaway:
            "用 first == 0 表示「还没记录过」。真实数据里如果 0 是合法下标，应改用 NaN 或空数组作为哨兵值。"
        },
        recap: [
          "for 按序列循环，while 按条件循环，二者都用 end 结束。",
          "循环前预分配数组，能避免反复扩容带来的性能损失。",
          "计数器与「首次位置」是状态统计的常用组合。"
        ]
      },
      {
        id: "matlab4",
        order: 4,
        title: "把算法写成一个函数",
        subtitle: "function、返回值与统计量",
        summary: "写一个 ADC 换算函数和一个统计分析函数，理解局部作用域。",
        minutes: 12,
        xp: 80,
        category: "functions",
        tags: ["function", "返回值", "mean / std"],
        story: {
          scene: "小组工位 · 13:30",
          title: "这段换算，三个脚本都在用",
          text:
            "你在三个脚本里复制了同一段 ADC 换算。老师换了参考电压，你改了两处，漏了第三处，三张图对不上。<br><br>MATLAB 的函数文件可以把算法独立出来，输入参数、返回结果，内部变量不会污染工作区。函数名和文件名一致，调用时就像使用内置命令。",
          mission: "写一个 adc2volt 函数，再写一个返回平均值与峰值的分析函数。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "function：文件名就是函数名",
            body:
              "函数文件第一行写 <code>function 输出 = 函数名(输入)</code>，文件名必须是 <code>函数名.m</code>。函数内部的变量是局部的，调用结束后消失。支持多个返回值：<code>[a, b] = analyze(x)</code>。",
            code: `function y = adc2volt(raw, vref)
    y = raw .* vref ./ 4095;
end`,
            filename: "adc2volt.m",
            output: "在命令窗口调用：adc2volt(2048, 3.3) 得到 1.6504",
            note:
              "用 <code>.*</code> 和 <code>./</code> 让函数同时支持标量和向量输入。函数文件不能直接运行，要从命令窗口或其他脚本调用。"
          },
          {
            kicker: "CORE 02",
            title: "统计量：先看分布，再看结论",
            body:
              "<code>mean</code> 求平均，<code>std</code> 求标准差，<code>median</code> 求中位数，<code>max</code> / <code>min</code> 求极值。标准差默认按样本（除以 n-1）计算；数据整体而非抽样时，可传第二个参数 1 改为总体标准差。",
            code: `x = [3.28 3.31 3.30 3.29];

fprintf("均值 %.4f V\\n", mean(x));
fprintf("标准差 %.4f V\\n", std(x));
fprintf("极差 %.4f V\\n", max(x) - min(x));`,
            filename: "stats.m",
            output: "均值 3.2950 V\n标准差 0.0129 V\n极差 0.0300 V",
            note:
              "平均值相同，标准差可能差别很大。报告里同时给出均值和波动范围，比只写一个平均数更可信。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "函数 adc2volt 应该保存在哪个文件里？",
            options: ["adc2volt.m", "function.m", "main.m", "adc2volt.txt"],
            answer: 0,
            explain:
              "MATLAB 通过文件名找到函数，所以函数名与文件名必须一致，扩展名是 .m。",
            hint: "函数名和文件名要完全相同。"
          },
          {
            type: "input",
            prompt: "mean([2 4 6]) 的结果是多少？",
            code: "disp(mean([2 4 6]))",
            answers: ["4"],
            placeholder: "填一个数字",
            explain: "(2 + 4 + 6) / 3 = 4。",
            hint: "三个数相加再除以 3。"
          }
        ],
        field: {
          title: "一个函数完成清洗与统计",
          text:
            "函数内部先筛掉无效值，再返回均值和峰值。调用者不必关心中间步骤，只拿到两个可信的数字。多返回值让这种「一次计算、多个结果」很自然。",
          code: `function [avg, peak] = analyze(v)
    valid = v(v > 0.2 & v < 4.8);
    avg = mean(valid);
    peak = max(valid);
end`,
          filename: "analyze.m",
          output: "在命令窗口调用 [a, p] = analyze([3.28 5.10 0.02 3.31]) 得到：\n平均 3.295 V，峰值 3.310 V",
          takeaway:
            "函数把「清洗规则」集中在一处。以后量程变了，只改 analyze 里的两个边界，所有调用者自动受益。"
        },
        recap: [
          "函数文件第一行声明 function，文件名与函数名一致。",
          "函数内部变量是局部的，通过参数和返回值与外界交换数据。",
          "mean / std / median / max 是描述数据分布的基本工具。"
        ]
      },
      {
        id: "matlab5",
        order: 5,
        title: "让系统在屏幕上跑起来",
        subtitle: "传递函数、阶跃响应与 PI 控制",
        summary: "用 tf 建立一阶系统，观察阶跃响应，并比较开环与闭环的差别。",
        minutes: 15,
        xp: 100,
        category: "systems",
        tags: ["tf", "step", "feedback", "PI"],
        story: {
          scene: "控制实验室 · 14:30",
          title: "在接电路之前，先看它怎么响应",
          text:
            "电机、电源、温度系统，很多都可以近似成一阶或二阶环节。真正搭硬件之前，先用传递函数仿真：上升多快、有没有超调、稳态误差多大。<br><br>这一关需要 Control System Toolbox。你写的每一行，都在把「微分方程」翻译成「一条可以观察的曲线」。",
          mission: "建立一个一阶系统，比较开环与 PI 闭环的阶跃响应。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "tf：用分子分母描述系统",
            body:
              "<code>s = tf('s')</code> 创建传递函数变量。<code>G = 1 / (0.5*s + 1)</code> 表示时间常数为 0.5 s 的一阶系统。<code>step(G)</code> 画单位阶跃响应，稳态值趋于 1。",
            code: `s = tf('s');
G = 1 / (0.5*s + 1);

step(G);
title("一阶系统阶跃响应");
grid on;`,
            filename: "first_order.m",
            output: "曲线从 0 上升，约 0.5 s 达到 63.2%，最终稳定在 1。",
            note:
              "时间常数 τ 是响应达到最终值 63.2% 所需时间。τ 越小，系统越快。需要 Control System Toolbox。"
          },
          {
            kicker: "CORE 02",
            title: "feedback 与 PI：把误差拉回来",
            body:
              "<code>feedback(C*G, 1)</code> 构成单位负反馈闭环。<code>C = Kp + Ki/s</code> 是 PI 控制器：比例项快速响应，积分项消除稳态误差。增大 Kp 通常更快但更易振荡；增大 Ki 消差更快但可能超调。",
            code: `s = tf('s');
G = 0.8 / (0.2*s + 1);
C = 1 + 9/s;        % Kp = 1, Ki = 9
T = feedback(C*G, 1);

step(T, 1);
title("PI 闭环阶跃响应");
grid on;`,
            filename: "pi_control.m",
            output: "闭环曲线在 1 s 内稳定在 1，上升比开环快，并出现约 4% 的超调。",
            note:
              "参数不是越大越好。实际整定还要考虑执行器饱和、噪声放大和稳定裕度。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "G = 1 / (0.5*s + 1) 的时间常数是多少？",
            options: ["0.5 s", "1 s", "2 s", "0.25 s"],
            answer: 0,
            explain:
              "一阶系统标准形式为 1 / (τs + 1)，分母中 s 的系数就是时间常数 τ，所以是 0.5 s。",
            hint: "对照 1/(τs+1) 的标准形式。"
          },
          {
            type: "input",
            prompt: "G = tf(2, [1 2]) 的阶跃稳态值是多少？",
            code: "disp(dcgain(tf(2, [1 2])))",
            answers: ["1"],
            placeholder: "填一个数字",
            explain:
              "传递函数为 2/(s+2)，令 s = 0 得直流增益 2/2 = 1，所以阶跃最终稳定在 1。",
            hint: "把 s = 0 代入传递函数。"
          }
        ],
        field: {
          title: "比较开环与闭环：一张图讲清控制的价值",
          text:
            "同一个被控对象，开环响应慢，最终停在 0.8；加入 PI 后，上升时间缩短、稳态值到 1，代价是约 4% 的超调。把两条曲线画在一起，就是控制课报告里最有说服力的一张图。",
          code: `s = tf('s');
G = 0.8 / (0.2*s + 1);
C = 1 + 9/s;        % Kp = 1, Ki = 9
T = feedback(C*G, 1);

info = stepinfo(T);
fprintf("上升时间 %.3f s\\n", info.RiseTime);
fprintf("超调量 %.1f %%\\n", info.Overshoot);

step(G, T, 2);
legend("开环（稳态 0.8）", "PI 闭环");
grid on;`,
          filename: "compare_control.m",
          output: "上升时间 0.295 s\n超调量 4.3 %",
          takeaway:
            "stepinfo 把曲线特征变成数字。调参时不要只盯着图，记录上升时间、超调、调节时间，才能比较不同方案的优劣。"
        },
        recap: [
          "tf 用分子分母描述线性系统，step 观察阶跃响应。",
          "feedback 构成闭环，PI 控制器兼顾快速性与稳态误差。",
          "stepinfo 提取上升时间、超调和调节时间等指标。"
        ]
      }
    ]
  });
})();
