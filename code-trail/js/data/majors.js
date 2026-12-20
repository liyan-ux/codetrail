/*
 * 专业罗盘数据
 * 每条 recommendation 都包含：推荐语言、定位、建议深度（1–5）、预计投入与理由。
 * lens 会把当前关卡的语法点翻译成该专业里的真实使用场景。
 */
(function () {
  "use strict";

  var CT = (window.CT = window.CT || {});
  CT.data = CT.data || { languages: [] };

  CT.data.majors = [
    {
      id: "electrical",
      name: "电气工程及其自动化",
      shortName: "电气",
      icon: "⚡",
      color: "#FFB84D",
      tint: "#FFF1D5",
      tagline: "让电流听懂指令，让系统稳定运行。",
      intro:
        "你会和电路、电机、电源、电网与控制器打交道。代码对你不是一张网页，而是能让硬件动起来的控制指令。",
      recommendations: [
        {
          langId: "c",
          role: "主修",
          depth: 4,
          hours: "60–80 小时",
          reason:
            "直接操作寄存器、定时器和中断，是单片机、电源与电机控制的主力语言。先把 C 学到能读懂并改写的程度。"
        },
        {
          langId: "python",
          role: "辅修",
          depth: 3,
          hours: "30–40 小时",
          reason:
            "把串口数据、示波器波形和实验记录变成可复现的图表与脚本，性价比极高。"
        },
        {
          langId: "matlab",
          role: "专业工具",
          depth: 3,
          hours: "20–30 小时",
          reason:
            "控制、信号与电力系统课程常用它做建模和仿真。跟着课程边用边学，不必单独刷完。"
        }
      ],
      applications: [
        {
          tag: "C · STM32",
          title: "让电机按你的节奏转",
          text: "配置定时器输出 PWM，改变占空比，就能控制直流电机转速与舵机角度。"
        },
        {
          tag: "Python · NumPy",
          title: "把示波器数据变成结论",
          text: "读入 CSV，计算有效值、THD 或拟合曲线，让实验报告有图有数、可以复现。"
        },
        {
          tag: "MATLAB · Simulink",
          title: "在电脑里先调稳控制器",
          text: "搭一个传递函数，观察阶跃响应和稳定裕度，再上真实电路，少烧几个功率管。"
        }
      ],
      sequence:
        "先用 C 建立「程序如何控制硬件」的直觉；再用 Python 把实验数据变成图表；遇到控制、信号类课程，用 MATLAB 做仿真。",
      note:
        "优先级很清楚：C 主线 > Python 工具 > MATLAB 按课取用。大一不必追 C++ 高级特性或前端框架。",
      depths: { c: 4, python: 3, cpp: 2, java: 1, javascript: 1, matlab: 3 }
    },
    {
      id: "cs",
      name: "计算机科学与技术",
      shortName: "计算机",
      icon: "⌘",
      color: "#7C9BFF",
      tint: "#EDF1FF",
      tagline: "把想法写成系统，把系统做得可靠。",
      intro:
        "你会学习算法、操作系统、网络与软件工程。语言是你的工具带，不是终点；底层思维和工程能力才是护城河。",
      recommendations: [
        {
          langId: "c",
          role: "主修",
          depth: 4,
          hours: "70–90 小时",
          reason:
            "内存、指针、编译与系统调用都从 C 这里长出根。它让你知道代码在机器上究竟发生了什么。"
        },
        {
          langId: "python",
          role: "主修",
          depth: 4,
          hours: "50–70 小时",
          reason:
            "算法实验、脚本自动化、AI 与数据分析的通用语言。重点练「把问题拆成函数」。"
        },
        {
          langId: "java",
          role: "方向主修",
          depth: 3,
          hours: "40–60 小时",
          reason:
            "大型后端与工程化项目的常见选择。类、接口、集合和异常处理值得完整走一遍。"
        }
      ],
      applications: [
        {
          tag: "C · Linux",
          title: "看懂系统真正在做什么",
          text: "操作系统实验、编译器、网络协议栈与嵌入式，都会回到内存布局和指针。"
        },
        {
          tag: "Python · AI",
          title: "把算法快速跑起来",
          text: "从课程实验到机器学习，Python 让你把注意力放在问题与数据，而不是样板代码。"
        },
        {
          tag: "Java · 后端",
          title: "搭一个能承接流量的服务",
          text: "Spring 生态、数据库连接和并发处理，让课堂上的「学生管理系统」变成真正的后端。"
        }
      ],
      sequence:
        "大一把 C 和数据结构学扎实；大二用 Python 做算法和项目；确定方向后，再深入 Java 后端或 JavaScript 前端。",
      note:
        "不要同时开六门语言。主语言要能独立完成一个小项目，其他语言按项目需要补。",
      depths: { c: 4, python: 4, cpp: 3, java: 3, javascript: 3, matlab: 1 }
    },
    {
      id: "mechanical",
      name: "机械工程",
      shortName: "机械",
      icon: "⚙",
      color: "#7DD3B0",
      tint: "#E8FBF3",
      tagline: "让机构动起来，也让数据说话。",
      intro:
        "从 CAD、机构运动到机器人、智能制造，机械工程师越来越需要写一点代码，把重复工作和实验数据接住。",
      recommendations: [
        {
          langId: "python",
          role: "主修工具",
          depth: 3,
          hours: "40–60 小时",
          reason:
            "处理实验数据、做优化计算、连接 CAD 与自动化流程都很顺手，入门门槛低。"
        },
        {
          langId: "c",
          role: "辅修",
          depth: 3,
          hours: "35–50 小时",
          reason:
            "单片机、传感器与运动控制的基础。做智能小车、机械臂或毕设时几乎绕不开。"
        },
        {
          langId: "matlab",
          role: "专业工具",
          depth: 3,
          hours: "20–30 小时",
          reason:
            "机构运动学、控制系统和信号分析课程常用，适合配合专业课边学边用。"
        }
      ],
      applications: [
        {
          tag: "C · 单片机",
          title: "让传感器和电机接上",
          text: "读取编码器、驱动电机、跑限位保护，都是机械电控项目的基础动作。"
        },
        {
          tag: "Python · 自动化",
          title: "把重复的工程计算交给脚本",
          text: "批量处理实验数据、生成图表，甚至自动填写测试记录，省下大量手工时间。"
        },
        {
          tag: "MATLAB · 仿真",
          title: "机构还没造出来，就能先看运动",
          text: "用矩阵描述位姿与轨迹，仿真控制参数，减少试错成本。"
        }
      ],
      sequence:
        "Python 先上手做数据与脚本；做电控项目时补 C；专业课需要仿真时再用 MATLAB。",
      note:
        "机械专业不需要把每门语言学到专家级。能用代码解决一个具体工程问题，比刷完语法更重要。",
      depths: { c: 3, python: 3, cpp: 2, java: 1, javascript: 1, matlab: 3 }
    },
    {
      id: "automation",
      name: "自动化",
      shortName: "自动化",
      icon: "◎",
      color: "#B7A6F6",
      tint: "#F1EDFF",
      tagline: "感知、决策、执行，让系统自己运转。",
      intro:
        "自动化横跨控制、嵌入式、机器人与工业互联网。你写的代码，最后会变成电机的动作、产线的节拍和系统的稳定。",
      recommendations: [
        {
          langId: "c",
          role: "主修",
          depth: 4,
          hours: "60–80 小时",
          reason:
            "MCU、传感器和实时控制的基础。中断、定时器与寄存器配置需要 C 的底层能力。"
        },
        {
          langId: "python",
          role: "辅修",
          depth: 3,
          hours: "35–50 小时",
          reason:
            "上位机、数据处理、机器视觉和算法验证的通用工具，能让项目更快成型。"
        },
        {
          langId: "cpp",
          role: "方向主修",
          depth: 3,
          hours: "40–60 小时",
          reason:
            "机器人、运动控制与高性能工程常需要 C++。先学完 C，再补类与 STL 更顺。"
        }
      ],
      applications: [
        {
          tag: "C / C++ · 机器人",
          title: "让关节按轨迹运动",
          text: "读取编码器、计算控制量、输出 PWM。实时性和内存管理决定动作是否稳定。"
        },
        {
          tag: "Python · 视觉",
          title: "让相机看懂工件",
          text: "OpenCV、数据标注与算法验证，常用 Python 快速搭出原型。"
        },
        {
          tag: "MATLAB · 控制",
          title: "先把控制器在模型里调稳",
          text: "用传递函数、状态空间和阶跃响应观察系统，再把参数迁移到真实设备。"
        }
      ],
      sequence:
        "C 打底，Python 做工具；做机器人或复杂控制项目时再进入 C++。MATLAB 跟着控制课程走。",
      note:
        "自动化的核心不是语言，而是「感知—决策—执行」闭环。每学一个语法点，都问自己它能接到闭环的哪一段。",
      depths: { c: 4, python: 3, cpp: 3, java: 2, javascript: 2, matlab: 3 }
    },
    {
      id: "medicine",
      name: "临床医学",
      shortName: "临床医学",
      icon: "✚",
      color: "#FF8C94",
      tint: "#FFF0F1",
      tagline: "让数据成为证据，让判断更可复核。",
      intro:
        "临床医学的主战场在病人床边。编程更像一副望远镜：帮你处理数据、理解影像与信号，也帮你读懂 AI 辅助工具。",
      recommendations: [
        {
          langId: "python",
          role: "主修工具",
          depth: 2,
          hours: "20–30 小时",
          reason:
            "医学数据清洗、统计绘图和影像入门都常用。目标不是造软件，而是能看懂并改造分析流程。"
        },
        {
          langId: "matlab",
          role: "选修工具",
          depth: 2,
          hours: "15–25 小时",
          reason:
            "生理信号与医学影像课程可能用到。会在课程中调用现成函数即可，不必单独深挖。"
        }
      ],
      applications: [
        {
          tag: "Python · pandas",
          title: "把临床表格整理干净",
          text: "合并随访数据、处理缺失值、计算分组统计，让研究结论可追溯。"
        },
        {
          tag: "Python · 影像",
          title: "看懂影像 AI 的数据管线",
          text: "图像本质是矩阵：读取、归一化、分割与特征提取，都有代码参与。"
        },
        {
          tag: "MATLAB · 信号",
          title: "分析心电、脑电与生理信号",
          text: "滤波、找峰值、看频谱，把「波形看起来不对」变成可量化的指标。"
        }
      ],
      sequence:
        "先学 Python 的表格处理与画图，把统计课和研究数据接起来；需要处理信号影像时，再按课题补 MATLAB 或 Python 库。",
      note:
        "建议深度是「会改、会解释」，不是「从零造框架」。永远优先保证数据隐私、伦理与可复核性。",
      depths: { c: 1, python: 2, cpp: 1, java: 1, javascript: 1, matlab: 2 }
    },
    {
      id: "business",
      name: "经济管理",
      shortName: "经管",
      icon: "↗",
      color: "#F4C542",
      tint: "#FFF9E2",
      tagline: "把商业问题，翻译成可验证的数字。",
      intro:
        "市场、财务、运营与创业都离不开数据。编程不是为了当程序员，而是为了更快地回答「发生了什么、为什么、接下来怎么办」。",
      recommendations: [
        {
          langId: "python",
          role: "主修工具",
          depth: 3,
          hours: "30–45 小时",
          reason:
            "pandas 处理表格、matplotlib 画图、自动化生成报表，是经管学生最直接的生产力工具。"
        },
        {
          langId: "javascript",
          role: "选修",
          depth: 2,
          hours: "15–25 小时",
          reason:
            "想把分析结果做成可交互看板或网页 demo 时，JavaScript 能让结果被更多人看见。"
        }
      ],
      applications: [
        {
          tag: "Python · pandas",
          title: "从流水账里找出经营信号",
          text: "按地区、品类、月份聚合订单，计算同比与毛利率，定位异常门店。"
        },
        {
          tag: "Python · 自动化",
          title: "让周报自己长出来",
          text: "每天定时读取数据、生成图表和邮件，把重复劳动交给脚本。"
        },
        {
          tag: "JavaScript · 看板",
          title: "把分析变成可交互的决策界面",
          text: "筛选、悬停和联动图表，让非技术同事也能自己探索数据。"
        }
      ],
      sequence:
        "Python 是主线，先学表格与可视化；等需要做数据库查询时补 SQL，需要展示成果时再了解 JavaScript。",
      note:
        "对经管而言，业务理解 > 统计判断 > 编程实现。不要把时间全花在语言细节上。",
      depths: { c: 1, python: 3, cpp: 1, java: 2, javascript: 2, matlab: 1 }
    },
    {
      id: "media",
      name: "新闻传播",
      shortName: "新闻传播",
      icon: "◉",
      color: "#FF9E6D",
      tint: "#FFF1E8",
      tagline: "用代码采访数据，用交互讲好故事。",
      intro:
        "内容不再只是文字和视频。数据新闻、互动叙事和内容工具，都在要求传播人懂一点代码。",
      recommendations: [
        {
          langId: "javascript",
          role: "主修",
          depth: 4,
          hours: "50–70 小时",
          reason:
            "浏览器就是你的发布平台。学会 DOM、事件和数据可视化，才能把故事做成可交互的作品。"
        },
        {
          langId: "python",
          role: "辅修",
          depth: 2,
          hours: "20–30 小时",
          reason:
            "抓取公开数据、清洗表格、批量分析文本，是数据新闻的常用采访工具。"
        }
      ],
      applications: [
        {
          tag: "JavaScript · 网页",
          title: "让读者在故事里自己探索",
          text: "滚动触发、筛选与图表联动，比一张静态长图更能留住读者。"
        },
        {
          tag: "Python · 数据新闻",
          title: "从公开数据里找到新闻",
          text: "抓取、清洗、交叉验证，再用图表把复杂议题讲清楚。"
        },
        {
          tag: "Python · 内容工具",
          title: "把编辑室的重复劳动自动化",
          text: "批量整理采访记录、生成标签、监控信息源，把时间还给采访与写作。"
        }
      ],
      sequence:
        "先学 JavaScript 和 HTML/CSS 做出第一个互动页面；再用 Python 补数据获取与清洗。",
      note:
        "技术服务于叙事。每学一个语法点，都试着问：它能让读者多理解哪一层？",
      depths: { c: 1, python: 2, cpp: 1, java: 1, javascript: 4, matlab: 1 }
    },
    {
      id: "design",
      name: "数字媒体艺术",
      shortName: "数媒",
      icon: "✦",
      color: "#F49AC1",
      tint: "#FFF0F7",
      tagline: "把审美变成规则，让规则长出画面。",
      intro:
        "你会在视觉、交互与代码之间来回切换。编程不是替代设计，而是给你的想象力装上一台可以无限复制的机器。",
      recommendations: [
        {
          langId: "javascript",
          role: "主修",
          depth: 3,
          hours: "40–60 小时",
          reason:
            "浏览器、p5.js 与创意编程都从 JavaScript 出发。即时可见的反馈特别适合做视觉实验。"
        },
        {
          langId: "python",
          role: "辅修",
          depth: 2,
          hours: "20–30 小时",
          reason:
            "生成艺术、图像批处理和参数化设计常用。会调用库、会改脚本就能打开很多玩法。"
        }
      ],
      applications: [
        {
          tag: "JavaScript · p5.js",
          title: "用规则生成一张不会重复的海报",
          text: "循环、随机数和颜色映射，让每一帧都成为新的构图。"
        },
        {
          tag: "Python · 生成艺术",
          title: "批量处理图像与素材",
          text: "统一尺寸、提取配色、生成变体，把重复劳动交给脚本。"
        },
        {
          tag: "JavaScript · 互动装置",
          title: "让观众的动作成为作品的一部分",
          text: "监听鼠标、摄像头与传感器，把输入实时转译成画面和声音。"
        }
      ],
      sequence:
        "先用 JavaScript 做能立刻看到反馈的小作品；需要处理素材和数据时再补 Python。",
      note:
        "不必先啃完语法再创作。带着一个小作品去学，进步会快很多。",
      depths: { c: 1, python: 2, cpp: 1, java: 1, javascript: 3, matlab: 1 }
    }
  ];

  /*
   * 专业 × 概念类别的应用镜头。
   * 每个关卡带一个 category，渲染专业副本时自动取用对应句子。
   */
  CT.data.majorLenses = {
    electrical: {
      basics: "串口里的一行启动信息，往往是排查一块新板子时最先看到的「电路心跳」。",
      variables: "电压、电流、温度都要先变成变量；量程和精度从一开始就决定了控制是否可信。",
      conditions: "过压、欠压、过流保护，本质都是采样值越过阈值后的分支判断。",
      loops: "定时器每 1 ms 触发一次采样，循环几十次做滑动平均，是滤波和控制的日常。",
      functions: "把 PID 计算封装成函数，电机环、电源环和温控环就能复用同一套逻辑。",
      collections: "把一天 96 个采样点放进数组，才方便找峰值、算有效值、画曲线。",
      oop: "一台逆变器可以被抽象成对象：状态、参数和保护动作都收进同一个模型。",
      systems: "控制系统最终要落到单片机上：模型再漂亮，也要在有限的 RAM 和采样周期里跑起来。",
      data: "示波器 CSV、串口日志和器件手册表格，都需要程序读取、清洗与归档。",
      tooling: "MATLAB 仿真、Python 画图、Git 管版本，是工程从「能跑」到「可交付」的常见组合。",
      async: "上位机同时等待串口数据和操作界面时，异步能避免程序卡成「未响应」。",
      matrix: "电力电子与信号课程里的向量、矩阵运算，适合先用 MATLAB 把模型跑通。"
    },
    cs: {
      basics: "从第一行输出开始，你就在建立「输入—处理—输出」的程序直觉。",
      variables: "类型决定了数据的表示范围和精度，也是排查溢出、精度丢失的第一现场。",
      conditions: "权限校验、边界判断和状态机，都是条件分支在系统里的真实样子。",
      loops: "遍历、批处理和事件循环，本质都是让计算机重复做该做的事。",
      functions: "把一块逻辑封装成函数，是控制复杂度、写测试和复用的起点。",
      collections: "列表、哈希表、栈和队列，决定了你组织数据的效率边界。",
      oop: "类和接口把现实规则映射成可维护的软件结构，也是大型项目的通用语言。",
      systems: "指针、引用和内存模型，是理解操作系统、编译器和性能问题的底层入口。",
      data: "文件、JSON、数据库和日志，是程序与真实世界交换信息的方式。",
      tooling: "命令行、Git、调试器和测试框架，决定了你写代码的速度与可靠度。",
      async: "网络请求和并发任务不会按你的代码顺序完成，异步模型就是处理这种不确定性。",
      matrix: "图像、机器学习和图形学都建立在向量与矩阵运算上，值得补一点线性代数。"
    },
    mechanical: {
      basics: "传感器读数、设备状态和加工参数，先从一行输出开始被你看见。",
      variables: "转速、扭矩、温度和位移都有量纲，变量命名与单位是工程代码的底线。",
      conditions: "限位、过载和急停逻辑，靠条件判断把机械风险挡在动作之前。",
      loops: "扫描工位、轮询传感器、重复加工，循环是自动化节拍的骨架。",
      functions: "把运动学计算、单位换算和报警逻辑封装起来，不同设备就能复用。",
      collections: "一批零件、一组测点和一段轨迹，都需要数组或列表来批量处理。",
      oop: "一台电机、一个夹具、一条产线，都可以抽象成带状态和方法的对象。",
      systems: "嵌入式控制器资源有限，内存与实时性决定了控制周期能不能守住。",
      data: "加工参数、检测结果和设备日志，需要被记录、分析并反馈到工艺。",
      tooling: "Python 脚本、MATLAB 仿真和 CAD 二次开发，能把重复工作变成自动化。",
      async: "设备通信和界面刷新同时进行时，异步能避免上位机卡顿漏掉报警。",
      matrix: "机器人位姿、坐标变换和有限元计算，都绕不开矩阵。"
    },
    automation: {
      basics: "产线上的第一行状态日志，是判断传感器、PLC 与上位机是否握上手的最快方式。",
      variables: "编码器计数、占空比、设定值与误差都需要变量承载；单位、量程和刷新周期要一起设计。",
      conditions: "急停、限位、超差和联锁条件，决定了设备在异常时是安全停下还是继续动作。",
      loops: "一个控制周期里要采样、计算、输出，循环和定时节拍构成了实时控制的心跳。",
      functions: "把滤波、PID、轨迹插补封装成函数，不同轴和工位才能复用同一套控制逻辑。",
      collections: "多轴位置、传感器阵列和一批工件，需要数组、队列或列表来统一管理。",
      oop: "一台电机、一个工位、一条产线都可以对象化，状态、参数和动作各归其位。",
      systems: "实时性比平均速度更重要：一次错过控制周期，可能比算得慢更危险。",
      data: "产线日志、传感器时序和视觉检测结果，需要被采集、清洗并回流到工艺。",
      tooling: "Python 做上位机与数据分析，MATLAB 调控制参数，Git 管理版本，是自动化项目的常见工具箱。",
      async: "上位机要同时刷新界面、读串口和写数据库，异步与并发让系统不被单点等待拖住。",
      matrix: "机器人位姿、坐标变换、状态空间和卡尔曼滤波，都建立在矩阵运算上。"
    },
    medicine: {
      basics: "从打印一条结果开始，你学会让程序把观察变成可复核的记录。",
      variables: "年龄、体温、剂量和检验值都有单位与范围，变量设计错了，结论就会错。",
      conditions: "参考区间、危急值和用药禁忌，都可以写成清晰的条件规则。",
      loops: "批量处理病历、逐个分析切片，循环让重复的统计工作交给机器。",
      functions: "把清洗、计算和绘图封装成函数，研究流程才可重复、可审阅。",
      collections: "一组病人、一列指标、一批影像切片，需要结构化的数据容器。",
      oop: "病人、样本和检查项目可以被建模成对象，但医疗数据要特别小心隐私边界。",
      systems: "临床更关注结果可靠性而非底层性能；理解内存限制有助于判断设备端程序能力。",
      data: "医学研究离不开表格、影像和信号数据，清洗质量往往决定结论质量。",
      tooling: "Python 的 pandas、NumPy 与可视化库，是临床数据分析和科研绘图的常用工具。",
      async: "远程监护和影像传输需要同时处理多路数据，异步让系统不因等待而停摆。",
      matrix: "CT/MRI 图像本质是矩阵，滤波、分割和特征提取都在矩阵上运算。"
    },
    business: {
      basics: "把一笔业务、一个指标打印出来，是数据思维的第一步：先让事实可见。",
      variables: "营收、成本、转化率和日期，都要有清晰的类型与口径。",
      conditions: "分层定价、风控规则和异常订单，都可以由条件判断自动分流。",
      loops: "批量对账、逐日汇总和滚动预测，都是循环在业务里的样子。",
      functions: "把指标计算封装成函数，保证不同报表用的是同一套口径。",
      collections: "订单、客户和商品清单，需要列表与字典来组织和聚合。",
      oop: "客户、账户和订单可以被抽象成对象，方便系统扩展与权限控制。",
      systems: "业务系统更在意可维护性和数据一致性；理解底层有助于判断性能瓶颈。",
      data: "Excel、CSV、数据库和 API，是商业分析的原料仓库。",
      tooling: "Python 与电子表格、SQL 配合，能从重复报表里省下大量时间。",
      async: "多个数据接口同时拉取时，异步能缩短看板加载时间。",
      matrix: "多指标对比、组合分析和简单预测模型，都可以写成矩阵运算。"
    },
    media: {
      basics: "一行文字、一个标题、一段提示，都是内容产品与用户对话的起点。",
      variables: "阅读量、发布时间、作者和标签，先被准确地记录，才能被准确地讲述。",
      conditions: "不同设备、不同用户看到的界面不同，背后是条件渲染与权限判断。",
      loops: "批量生成图表、卡片和推文，循环让内容生产从手工变成流水线。",
      functions: "把一次数据抓取或一个交互封装成函数，编辑室才能复用工具。",
      collections: "文章列表、标签集合和评论队列，是内容系统最常见的数据形状。",
      oop: "一篇文章、一个栏目、一个媒体账号，都可以成为有属性和行为的对象。",
      systems: "理解浏览器与服务器如何分配资源，能帮你判断页面为什么慢。",
      data: "公开数据、采访记录和社交平台接口，是数据新闻的原材料。",
      tooling: "浏览器开发者工具、Python 爬虫与可视化库，是数字记者的新采访包。",
      async: "页面不能因为等一个接口就白屏，异步加载决定了阅读体验。",
      matrix: "文本向量、推荐权重和可视化布局，背后常是矩阵计算。"
    },
    design: {
      basics: "每一次 console.log 都是一次小实验：先让系统回应，再谈风格。",
      variables: "颜色、尺寸、间距和节奏，变成变量后才能形成可调的设计系统。",
      conditions: "响应式布局和交互状态，本质是针对不同条件给出不同视觉答案。",
      loops: "重复的图形、粒子和网格，用循环生成比手动复制有趣得多。",
      functions: "把动画、配色和布局规则封装起来，作品才能被复用和迭代。",
      collections: "一组图层、一组颜色、一组粒子，都是可被程序操作的设计元素。",
      oop: "组件、角色和场景可以对象化，让复杂交互保持结构清晰。",
      systems: "理解渲染与内存限制，能让你在炫酷效果和流畅体验之间做取舍。",
      data: "用户行为、色彩偏好和内容数据，可以让设计决策更有依据。",
      tooling: "p5.js、Figma 插件与浏览器调试工具，是创意编码的画笔和尺子。",
      async: "图片、字体和数据的加载顺序会改变第一眼体验，异步控制很重要。",
      matrix: "生成艺术里的旋转、缩放、粒子运动，都建立在坐标变换与矩阵上。"
    }
  };

  CT.getMajor = function (id) {
    return CT.data.majors.find(function (m) { return m.id === id; }) || null;
  };

  CT.getLens = function (majorId, category) {
    var lenses = CT.data.majorLenses[majorId];
    if (!lenses) return "";
    return lenses[category] || lenses.basics || "";
  };
})();
