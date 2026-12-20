/* C++ 关卡数据 */
(function () {
  "use strict";

  var CT = (window.CT = window.CT || {});
  CT.data = CT.data || { languages: [] };

  CT.data.languages.push({
    id: "cpp",
    name: "C++",
    fullName: "C++",
    symbol: "C++",
    kicker: "SYSTEM ISLAND",
    tagline: "在 C 的速度上，长出对象与抽象",
    description:
      "保留对内存和性能的控制，又提供类、容器与泛型。嵌入式和大型工程都爱用它。",
    color: "#F26B5E",
    deep: "#7A1F17",
    tint: "#FDEDEA",
    difficulty: 3,
    difficultyLabel: "需要一点耐心，回报很硬核",
    hours: "约 8 小时",
    suitedFor: ["已学过一点 C", "要做嵌入式 / 机器人 / 游戏", "在意程序性能"],
    outcomes: [
      "用 iostream 完成输入输出，理解编译与命名空间",
      "用 vector 管理动态数据，用引用避免拷贝",
      "写出带构造函数和封装的小类"
    ],
    levels: [
      {
        id: "cpp1",
        order: 1,
        title: "换一种方式和世界打招呼",
        subtitle: "iostream、cout、cin",
        summary: "从 printf 切换到流式输出，认识 C++ 的编译单元与命名空间。",
        minutes: 8,
        xp: 50,
        category: "basics",
        tags: ["iostream", "cout", "cin"],
        story: {
          scene: "机房 · 19:40",
          title: "多了一个加号，也多了一整套工具箱",
          text:
            "你写过的 C 程序用 <code>printf(\"%d\", x)</code>，格式符一旦写错，输出就会变成乱码。C++ 换了一种思路：把数据「流」进输出通道，让编译器去管类型。<br><br>文件名从 <code>.c</code> 变成 <code>.cpp</code>，编译器换成 g++。第一课，先让这行新代码跑起来。",
          mission: "用 cout 输出一句欢迎语，再用 cin 读入名字。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "cout：把数据流进屏幕",
            body:
              "<code>#include &lt;iostream&gt;</code> 引入输入输出流。<code>cout</code> 代表标准输出，<code>&lt;&lt;</code> 把右边的数据送进去，可以连续接很多段。<code>endl</code> 换行并刷新缓冲区；<code>std::</code> 表明它来自标准命名空间。",
            code: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, CodeTrail!" << endl;
    cout << "2 + 3 = " << 2 + 3 << endl;
    return 0;
}`,
            filename: "hello.cpp",
            output: "Hello, CodeTrail!\n2 + 3 = 5",
            note:
              "C++ 仍然用分号结束语句、用花括号表示代码块。main 的返回值 0 表示程序正常结束。"
          },
          {
            kicker: "CORE 02",
            title: "cin：按类型读入，不用格式符",
            body:
              "<code>cin &gt;&gt; name &gt;&gt; score</code> 会按空格拆分输入，并自动把文本转换成变量的类型。它不需要 <code>%d</code> 或 <code>%s</code>，类型由变量本身决定。字符串用 <code>std::string</code>，比 C 的字符数组省心。",
            code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    int score;
    cin >> name >> score;
    cout << name << " 得分 " << score << endl;
    return 0;
}`,
            filename: "greet.cpp",
            output: "输入：小码 92\n输出：小码 得分 92",
            note:
              "cin 以空白字符分隔，读不了带空格的整行。要读整行用 <code>getline(cin, line)</code>。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "一个标准 C++ 程序的入口应该怎么写？",
            options: ["int main()", "void main()", "function main()", "def main():"],
            answer: 0,
            explain:
              "标准要求 main 返回 int。虽然有些编译器容忍 void main，但它不是可移植的写法。",
            hint: "C 的入口也是 main，C++ 标准要求它返回一个整数状态码。"
          },
          {
            type: "input",
            prompt: "这段代码会输出什么？",
            code: `cout << 3 + 4 << "!" << endl;`,
            answers: ["7!"],
            placeholder: "连标点一起填写",
            explain:
              "先计算 3 + 4 得到 7，再输出感叹号。流运算符会按顺序把每一段接到输出里。",
            hint: "算术表达式会先求值，字符串原样输出。"
          }
        ],
        field: {
          title: "把测量结果排版成报告的一行",
          text:
            "电气实验里经常要输出「电压、电流、功率」。C++ 的 <code>iomanip</code> 可以固定小数位，让终端输出直接贴进报告，不必二次整理。",
          code: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    double voltage = 3.30;
    double current = 0.52;
    cout << fixed << setprecision(2);
    cout << "功率: " << voltage * current << " W" << endl;
    return 0;
}`,
            filename: "power.cpp",
            output: "功率: 1.72 W",
            takeaway: "<code>fixed</code> 固定小数格式，<code>setprecision(2)</code> 保留两位。它们会一直影响后续输出，记得在合适的位置设置。"
        },
        recap: [
          "C++ 用 iostream 提供 cout / cin，不用格式符。",
          "endl 换行并刷新缓冲区，语句仍以分号结束。",
          "using namespace std 省去 std:: 前缀，但大型工程更推荐显式写出。"
        ]
      },
      {
        id: "cpp2",
        order: 2,
        title: "让程序学会分岔与重复",
        subtitle: "bool、if、for 与作用域",
        summary: "用条件处理保护逻辑，用 for 扫描一组数据，理解循环变量的作用域。",
        minutes: 9,
        xp: 60,
        category: "conditions",
        tags: ["if / else", "for", "bool"],
        story: {
          scene: "创新实验室 · 20:10",
          title: "风扇应该转多快？",
          text:
            "温度 68°C，风扇不能全速狂转，也不能无动于衷。你需要几个区间：低温、正常、偏高、危险。<br><br>条件语句负责「选哪条路」，循环负责「重复检查」。这两件事组合起来，就是绝大多数控制逻辑的骨架。",
          mission: "根据温度决定风扇档位，并统计一段采样里有多少个高温点。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "if / else if：只走一条路",
            body:
              "条件为真执行 if 块，否则依次检查 else if。C++ 的布尔类型是 <code>bool</code>，值为 <code>true</code> / <code>false</code>。比较用 <code>==</code>，赋值用 <code>=</code>，这两个符号写错是经典 bug。",
            code: `int temp = 68;

if (temp >= 80) {
    cout << "高档" << endl;
} else if (temp >= 60) {
    cout << "中档" << endl;
} else {
    cout << "低档" << endl;
}`,
            filename: "fan.cpp",
            output: "中档",
            note:
              "条件从上到下判断，命中一个就不再往下走。区间的先后顺序会直接影响结果。"
          },
          {
            kicker: "CORE 02",
            title: "for：把初始化、条件、更新写在一行",
            body:
              "<code>for (int i = 0; i &lt; n; ++i)</code> 依次执行初始化、判断、循环体、更新。循环变量 i 只在循环内有效，这叫作用域。遍历数组或 vector 时，范围 for 更简洁。",
            code: `for (int i = 1; i <= 5; ++i) {
    cout << i * 10 << " ";
}
cout << endl;`,
            filename: "loop.cpp",
            output: "10 20 30 40 50 ",
            note:
              "循环里用 <code>++i</code> 或 <code>i++</code> 在这里效果相同；对复杂迭代器，前置递增通常更直接。"
          }
        ],
        checks: [
          {
            type: "input",
            prompt: "这段代码会输出什么？",
            code: `int sum = 0;
for (int i = 1; i <= 3; ++i) {
    sum += i;
}
cout << sum << endl;`,
            answers: ["6"],
            placeholder: "填一个数字",
            explain: "i 依次取 1、2、3，sum 累加为 6。",
            hint: "把 1 到 3 加起来。"
          },
          {
            type: "choice",
            prompt: "判断 x 是否等于 5，正确的写法是？",
            options: ["if (x = 5)", "if (x == 5)", "if (x === 5)", "if x = 5"],
            answer: 1,
            explain:
              "C++ 用 == 判断相等。单个 = 是赋值，条件会变成「把 5 赋给 x，再判断 5 是否为真」，几乎总是成立。",
            hint: "赋值和相等判断在 C++ 里是两个不同的运算符。"
          }
        ],
        field: {
          title: "给电池包加一层过压保护",
          text:
            "真实的 BMS 不会只比较一个数，而是同时看电压、温度和电流。先写单条件的保护骨架，再逐步加入更多判断，是嵌入式开发的常见路径。",
          code: `double cell = 4.28;

if (cell > 4.25) {
    cout << "过压：断开充电" << endl;
} else if (cell < 3.00) {
    cout << "欠压：进入保护" << endl;
} else {
    cout << "电压正常" << endl;
}`,
            filename: "protect.cpp",
            output: "过压：断开充电",
            takeaway: "保护逻辑要优先处理最危险的工况，并且让每个分支都有明确的动作。"
        },
        recap: [
          "if / else if / else 按顺序判断，最多执行一个分支。",
          "for 把初始化、循环条件、更新放在一行，适合计数循环。",
          "== 判断相等，= 是赋值；循环变量有作用域。"
        ]
      },
      {
        id: "cpp3",
        order: 3,
        title: "一串会自己长大的数据",
        subtitle: "vector、push_back 与范围 for",
        summary: "用 vector 替代固定长度数组，动态保存采样点并遍历统计。",
        minutes: 11,
        xp: 70,
        category: "collections",
        tags: ["vector", "push_back", "size()"],
        story: {
          scene: "实验室 · 20:40",
          title: "采样点到底会有多少个？",
          text:
            "用数组时，你得先猜一个最大长度：猜小了溢出，猜大了浪费。可采样点数量往往要等采集结束才知道。<br><br><code>vector</code> 把「长度」和「容量」分开管理，需要时自动扩容。它是 C++ 里最常用的容器，也是理解动态内存的第一站。",
          mission: "把一批 ADC 采样读进 vector，统计数量和平均值。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "vector：带长度的动态数组",
            body:
              "<code>vector&lt;int&gt; samples</code> 创建空容器，<code>push_back()</code> 在末尾追加，<code>size()</code> 返回元素个数。它支持下标访问，但和数组一样不检查越界，越界访问是未定义行为。",
            code: `#include <vector>
#include <iostream>
using namespace std;

int main() {
    vector<int> samples = {512, 1024, 2048};
    samples.push_back(4095);
    cout << samples.size() << endl;
    cout << samples[3] << endl;
    return 0;
}`,
            filename: "vector.cpp",
            output: "4\n4095",
            note:
              "下标从 0 开始，最后一个元素是 size() - 1。需要越界检查时用 <code>at()</code>，它会抛出异常。"
          },
          {
            kicker: "CORE 02",
            title: "范围 for：不关心下标，只关心元素",
            body:
              "<code>for (int v : samples)</code> 依次取出每个元素。想修改元素时用 <code>for (int &amp;v : samples)</code>；只读时用 <code>const int &amp;v</code> 可以避免拷贝。范围 for 让遍历意图更清楚。",
            code: `vector<int> samples = {512, 1024, 2048, 4095};
int total = 0;

for (int v : samples) {
    total += v;
}

cout << total / samples.size() << endl;`,
            filename: "average.cpp",
            output: "1919",
            note:
              "两个整数相除仍是整数，小数部分被截断。要得到小数平均值，把其中一个操作数改成 double。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "要把 42 追加到 vector<int> values 的末尾，应该用？",
            options: ["values.push_back(42)", "values.append(42)", "values.add(42)", "values += 42"],
            answer: 0,
            explain:
              "C++ vector 用 push_back 在尾部追加元素。append 是 Python 列表的方法，add 常见于集合。",
            hint: "C++ 容器的方法名通常直接描述动作：往背后推。"
          },
          {
            type: "input",
            prompt: "这段代码输出什么？",
            code: `vector<int> v = {1, 2, 3};
v.push_back(4);
cout << v.size() << " " << v[3] << endl;`,
            answers: ["4 4"],
            placeholder: "两个数字，中间一个空格",
            explain:
              "追加后元素是 1、2、3、4，size 为 4，下标 3 对应最后一个元素 4。",
            hint: "先看追加后有几个元素，再看下标 3 是谁。"
          }
        ],
        field: {
          title: "把不可能的采样值筛掉",
          text:
            "传感器尖峰、断线、量程溢出都会产生不可信的数据。把原始数据装进 vector，再筛进另一个 vector，是数据预处理最直观的写法。",
          code: `vector<double> raw = {3.28, 5.10, 0.02, 3.31};
vector<double> clean;

for (double v : raw) {
    if (v > 0.2 && v < 4.8) {
        clean.push_back(v);
    }
}

cout << clean.size() << " 条有效数据" << endl;`,
          filename: "filter.cpp",
          output: "2 条有效数据",
          takeaway: "先保存原始数据，再生成清洗后的副本，排查问题时还能回头对照。"
        },
        recap: [
          "vector 是会自动扩容的动态数组，size() 返回元素个数。",
          "push_back() 在尾部追加，下标访问不做越界检查。",
          "范围 for 遍历元素；加 & 可以修改原元素或避免拷贝。"
        ]
      },
      {
        id: "cpp4",
        order: 4,
        title: "把逻辑变成可调用的工具",
        subtitle: "函数、引用参数与 const",
        summary: "用函数封装换算，用引用让函数直接修改容器，用 const 保护只读数据。",
        minutes: 12,
        xp: 80,
        category: "functions",
        tags: ["函数", "引用 &", "const"],
        story: {
          scene: "小组工位 · 21:10",
          title: "为什么函数改不动我的 vector？",
          text:
            "你写了一个 <code>addSample(data, v)</code>，调用完却发现 data 还是空的。原来参数默认按值传递，函数拿到的是副本，怎么改都影响不到外面。<br><br>引用参数 <code>&amp;</code> 让函数直接操作原对象；<code>const &amp;</code> 则承诺「我只读，不修改」。这两个符号，是 C++ 函数设计的核心手感。",
          mission: "写一个把新采样追加进 vector 的函数，再写一个只读的平均值函数。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "函数：返回类型、参数、函数体",
            body:
              "函数必须先声明或定义，才能在主函数里调用。返回类型写在函数名前面，参数写在括号里。和 C 一样，C++ 的函数也不会自动把结果「打印」出来，必须 <code>return</code>。",
            code: `#include <iostream>
#include <iomanip>
using namespace std;

double adcToVolt(int raw) {
    return raw * 3.3 / 4095.0;
}

int main() {
    cout << fixed << setprecision(4) << adcToVolt(2048) << endl;
    return 0;
}`,
            filename: "adc_func.cpp",
            output: "1.6504",
            note:
              "4095.0 是 double 字面量，保证除法按浮点进行。若写 4095，表达式会先做整数除法。fixed + setprecision(4) 控制小数位。"
          },
          {
            kicker: "CORE 02",
            title: "引用参数：直接改原对象",
            body:
              "<code>vector&lt;double&gt;&amp; data</code> 中的 <code>&amp;</code> 表示引用，函数拿到的是原对象的别名。只读时写 <code>const vector&lt;double&gt;&amp;</code>，既避免拷贝，又防止误改。大对象传参尤其需要这个习惯。",
            code: `#include <vector>
using namespace std;

void addSample(vector<double>& data, double v) {
    data.push_back(v);
}

double average(const vector<double>& data) {
    double total = 0;
    for (double v : data) total += v;
    return total / data.size();
}`,
            filename: "samples.cpp",
            output: "调用 addSample 后，原 vector 会多一个元素。",
            note:
              "引用不是指针，不用解引用，也不能为空。函数签名里的 & 和调用处的变量写法无关。"
          }
        ],
        checks: [
          {
            type: "input",
            prompt: "这段代码会输出什么？",
            code: `#include <iostream>
using namespace std;

void bump(int& x) {
    x += 1;
}

int main() {
    int a = 4;
    bump(a);
    cout << a << endl;
    return 0;
}`,
            answers: ["5"],
            placeholder: "填一个数字",
            explain:
              "参数是引用，bump 修改的就是 main 里的 a，所以 a 从 4 变成 5。",
            hint: "引用参数让函数直接操作调用者的变量。"
          },
          {
            type: "choice",
            prompt: "哪个函数签名最适合「只读地统计一个大 vector」？",
            options: [
              "double average(vector<double> data)",
              "double average(const vector<double>& data)",
              "double average(vector<double>& data)",
              "double average(vector<double>* data)"
            ],
            answer: 1,
            explain:
              "const & 避免拷贝，又向调用者承诺不修改数据。按值传递会复制整个容器；非 const 引用则允许修改。",
            hint: "既要避免复制，又要保证函数不修改数据。"
          }
        ],
        field: {
          title: "把换算和统计拆成可测试的小函数",
          text:
            "嵌入式项目里，最容易被复用的往往不是整个程序，而是几个纯函数：ADC 换算、均值、限幅。它们不依赖全局状态，输入确定，输出就确定，测试起来非常直接。",
          code: `#include <iostream>
using namespace std;

double clampValue(double x, double lo, double hi) {
    if (x < lo) return lo;
    if (x > hi) return hi;
    return x;
}

int main() {
    cout << clampValue(4.28, 3.0, 4.25) << endl;
    return 0;
}`,
          filename: "utils.cpp",
          output: "4.25",
          takeaway: "把「限幅」这种小逻辑抽成函数，控制器、显示、通信三处都能复用同一套规则。"
        },
        recap: [
          "函数把输入、处理、输出打包成一个可调用的名字。",
          "引用参数 & 直接操作原对象，const & 用于只读大对象。",
          "大容器传参优先考虑 const 引用，避免昂贵的拷贝。"
        ]
      },
      {
        id: "cpp5",
        order: 5,
        title: "给数据和行为盖一间房子",
        subtitle: "class、构造函数与封装",
        summary: "把电压值和保护逻辑封装成一个类，只暴露必要的接口。",
        minutes: 14,
        xp: 95,
        category: "oop",
        tags: ["class", "构造函数", "封装"],
        story: {
          scene: "项目评审前夜 · 21:40",
          title: "数据和操作它的代码，应该住在一起",
          text:
            "你有一个电压值、一个上限、一个判断函数。它们散落在三个地方，谁都能随手改掉 limit，某次误赋值让保护彻底失效。<br><br>类把「状态」和「操作状态的方法」放进同一个盒子，并决定哪些能从外面看见。封装不是为了隐藏而隐藏，而是为了守住一条规则。",
          mission: "设计一个 VoltageMonitor 类，构造时设定上限，调用时判断是否过压。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "class：成员变量 + 成员函数",
            body:
              "类里可以放变量（成员）和函数（方法）。<code>public</code> 之后的内容外部可访问，<code>private</code> 之后只有类自己能访问。创建对象后，用 <code>.</code> 调用它的方法。",
            code: `class Sensor {
public:
    double voltage = 3.3;

    void report() {
        cout << "电压 " << voltage << " V" << endl;
    }
};

Sensor s;
s.report();`,
            filename: "sensor.cpp",
            output: "电压 3.3 V",
            note:
              "成员函数可以直接访问成员变量，不需要通过对象名。类定义末尾的分号不能漏。"
          },
          {
            kicker: "CORE 02",
            title: "构造函数：对象出生时就把规矩定好",
            body:
              "构造函数与类同名、没有返回类型，在创建对象时自动执行。初始化列表 <code>: limit(lim)</code> 在对象构造时直接初始化成员。把 limit 设为 private，外部就只能通过构造函数设定，不能再随意修改。",
            code: `class Battery {
private:
    double cell;

public:
    Battery(double v) : cell(v) {}

    bool overVoltage() const {
        return cell > 4.25;
    }
};

Battery b(4.28);
cout << b.overVoltage() << endl;`,
            filename: "battery.cpp",
            output: "1",
            note:
              "方法末尾的 const 表示它不修改成员。bool 输出时默认显示 1 / 0，需要 true / false 可加 <code>boolalpha</code>。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "下面哪个是 Battery 类的构造函数？",
            options: [
              "Battery(double v)",
              "void Battery(double v)",
              "double Battery()",
              "constructor Battery(double v)"
            ],
            answer: 0,
            explain:
              "构造函数与类同名，且没有返回类型。写成 void Battery 或 double Battery 都不是构造函数。",
            hint: "构造函数的名字必须和类名一样，而且不能写返回类型。"
          },
          {
            type: "input",
            prompt: "这段代码输出什么？",
            code: `class Counter {
public:
    int n = 0;
    void inc() { ++n; }
};

Counter c;
c.inc();
c.inc();
cout << c.n << endl;`,
            answers: ["2"],
            placeholder: "填一个数字",
            explain:
              "每个 Counter 对象有自己的 n。两次 inc() 把它从 0 加到 2。",
            hint: "成员变量 n 属于对象 c，两次调用都在改同一个 n。"
          }
        ],
        field: {
          title: "把保护规则封装成可复用的监控器",
          text:
            "一个 VoltageMonitor 对象只负责「给定上限，判断电压是否越界」。主程序不需要知道比较细节，也不能绕过规则直接改上限。以后要加迟滞、告警计数，都在这一个类里演进。",
          code: `class VoltageMonitor {
private:
    double limit;

public:
    VoltageMonitor(double lim) : limit(lim) {}

    void check(double v) const {
        if (v > limit) {
            cout << "过压" << endl;
        } else {
            cout << "正常" << endl;
        }
    }
};

VoltageMonitor monitor(4.25);
monitor.check(4.28);`,
          filename: "monitor.cpp",
          output: "过压",
          takeaway: "封装让「规则」只有一个入口。调用者不需要理解实现，也不容易破坏约束。"
        },
        recap: [
          "类把成员变量和成员函数组织在一起，用对象访问。",
          "构造函数在创建对象时执行，初始化列表直接初始化成员。",
          "private 保护内部状态，public 暴露稳定接口。"
        ]
      }
    ]
  });
})();
