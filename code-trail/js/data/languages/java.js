/* Java 关卡数据 */
(function () {
  "use strict";

  var CT = (window.CT = window.CT || {});
  CT.data = CT.data || { languages: [] };

  CT.data.languages.push({
    id: "java",
    name: "Java",
    fullName: "Java",
    symbol: "Jv",
    kicker: "ENTERPRISE ISLAND",
    tagline: "一次编写，到处运行",
    description:
      "强类型、面向对象、生态成熟。从手机 App 到企业后台，很多大型系统都建立在它之上。",
    color: "#E0A43A",
    deep: "#6B4300",
    tint: "#FFF6E3",
    difficulty: 3,
    difficultyLabel: "规则清晰，适合打工程底子",
    hours: "约 8 小时",
    suitedFor: ["想理解面向对象", "对 Android / 后端感兴趣", "喜欢严谨的类型系统"],
    outcomes: [
      "写出完整的 Java 类和 main 方法",
      "用条件、循环和方法组织业务逻辑",
      "理解对象、封装、ArrayList 与 HashMap"
    ],
    levels: [
      {
        id: "java1",
        order: 1,
        title: "先写一个完整的类",
        subtitle: "class、main 与 System.out",
        summary: "认识 Java 的程序结构：类里放方法，main 是入口，输出靠 System.out。",
        minutes: 8,
        xp: 50,
        category: "basics",
        tags: ["class", "main", "println"],
        story: {
          scene: "教学楼 · 14:00",
          title: "所有代码都住在类里",
          text:
            "在 C 里，函数可以站在文件的最外层。Java 不这么干：每段代码都必须属于某个类，连程序入口 main 也是类里的一个方法。<br><br>多出来的一层包装看似啰嗦，却换来了清晰的命名空间和工程组织方式。今天先接受这个仪式，写出第一个完整的类。",
          mission: "写一个 Hello 类，在 main 里输出欢迎语。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "public class 与 main：程序的入口",
            body:
              "Java 源文件通常以类名命名，<code>public class Hello</code> 要放在 <code>Hello.java</code>。JVM 从 <code>public static void main(String[] args)</code> 开始执行。每个语句以分号结束，代码块用花括号。",
            code: `public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, CodeTrail!");
        System.out.println(2 + 3);
    }
}`,
            filename: "Hello.java",
            output: "Hello, CodeTrail!\n5",
            note:
              "main 的签名不能随便改：public、static、void、String[] 缺一不可，否则 JVM 找不到入口。从下一关起，部分示例只展示 main 内的语句，文件名会标成「main 内片段」；复制时包进类里的 main。"
          },
          {
            kicker: "CORE 02",
            title: "强类型：每个变量都有确定的类型",
            body:
              "Java 要求先声明类型再使用：<code>int score = 92;</code>、<code>String name = \"小码\";</code>。字符串用双引号，字符用单引号。两个字符串用 <code>+</code> 拼接，数字也会被自动转成文本。",
            code: `public class Types {
    public static void main(String[] args) {
        String name = "小码";
        int score = 92;
        double voltage = 3.30;

        System.out.println(name + " 得分 " + score);
        System.out.printf("电压 %.2f V%n", voltage);
    }
}`,
            filename: "Types.java",
            output: "小码 得分 92\n电压 3.30 V",
            note:
              "<code>printf</code> 用格式符控制小数位，<code>%n</code> 是跨平台换行。字符串比较要用 <code>equals</code>，不能用 ==。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "哪个 main 方法签名能被 JVM 识别为入口？",
            options: [
              "public static void main(String[] args)",
              "public void main(String[] args)",
              "static int main()",
              "public static main(String args)"
            ],
            answer: 0,
            explain:
              "入口必须是 public、static、void，参数是 String 数组。缺了 static，JVM 就无法在创建对象前调用它。",
            hint: "入口方法不依赖对象，所以必须是静态的；返回值必须是 void。"
          },
          {
            type: "input",
            prompt: "这段代码输出什么？",
            code: `System.out.println(2 + 3 + "!");`,
            filename: "main 内片段",
            answers: ["5!"],
            placeholder: "连标点一起填",
            explain:
              "从左到右计算：先算 2 + 3 得到 5，再与字符串 \"!\" 拼接，得到 5!。",
            hint: "加号左边先参与运算，遇到字符串后才变成拼接。"
          }
        ],
        field: {
          title: "在终端打印一行规范的实验数据",
          text:
            "Java 的 <code>printf</code> 来自 C 的格式化传统，适合把测量值对齐输出。做串口上位机或实验数据处理时，这种格式化能力很实用。",
          code: `public class Report {
    public static void main(String[] args) {
        double voltage = 3.30;
        double current = 0.52;
        System.out.printf("电压 %.2f V，电流 %.2f A%n", voltage, current);
        System.out.printf("功率 %.2f W%n", voltage * current);
    }
}`,
            filename: "Report.java",
            output: "电压 3.30 V，电流 0.52 A\n功率 1.72 W",
            takeaway: "格式符要和参数一一对应。%.2f 表示保留两位小数，%n 表示换行。"
        },
        recap: [
          "Java 代码组织在类中，main 是程序入口。",
          "变量必须先声明类型，语句以分号结束。",
          "System.out.println 输出并换行，printf 支持格式化。"
        ]
      },
      {
        id: "java2",
        order: 2,
        title: "让对象做出选择",
        subtitle: "if、switch、for 与数组",
        summary: "用条件处理状态，用循环扫描一组电池电压，算出平均值。",
        minutes: 10,
        xp: 60,
        category: "conditions",
        tags: ["if / else", "switch", "for", "数组"],
        story: {
          scene: "实验室 · 14:30",
          title: "三节电芯，不能只看一节",
          text:
            "电池包里每节电芯的电压都要检查。只要有一节过压，整个包就必须停止充电。你需要遍历一组数据，并在循环里做判断。<br><br>Java 的数组长度固定，用 <code>length</code> 获取；增强 for 循环让你不必关心下标。今天把「逐个检查」写成代码。",
          mission: "遍历三节电芯的电压，统计平均值并找出最高的一节。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "if / else 与 switch",
            body:
              "条件必须是 boolean 表达式，Java 不会把整数当成真假。<code>switch</code> 适合按离散值分支，每个 case 后面记得 <code>break</code>，否则会继续往下执行。",
            code: `int mode = 2;

switch (mode) {
    case 1:
        System.out.println("充电");
        break;
    case 2:
        System.out.println("放电");
        break;
    default:
        System.out.println("待机");
}`,
            filename: "main 内片段",
            output: "放电",
            note:
              "这段只展示 main 方法体；完整文件还要包上 public class 和 main。忘记 break 会发生「贯穿」，连续执行后面的 case。Java 14 之后也可以使用更简洁的 switch 表达式。"
          },
          {
            kicker: "CORE 02",
            title: "数组与增强 for",
            body:
              "数组创建后长度固定：<code>double[] cells = {3.72, 3.75, 3.68};</code>，用 <code>cells.length</code> 取长度（注意没有括号）。增强 for 依次取出元素，适合只读遍历。",
            code: `double[] cells = {3.72, 3.75, 3.68};
double sum = 0;

for (double c : cells) {
    sum += c;
}

System.out.printf("平均 %.3f V%n", sum / cells.length);`,
            filename: "main 内片段",
            output: "平均 3.717 V",
            note:
              "这段同样只展示 main 方法体。数组下标从 0 开始。越界访问会抛出 ArrayIndexOutOfBoundsException，而不是悄悄读到别的内存。"
          }
        ],
        checks: [
          {
            type: "input",
            prompt: "这段代码输出什么？",
            code: `int sum = 0;
for (int i = 1; i <= 4; i++) {
    if (i % 2 == 0) {
        sum += i;
    }
}
System.out.println(sum);`,
            filename: "main 内片段",
            answers: ["6"],
            placeholder: "填一个数字",
            explain:
              "i 取 1 到 4，其中偶数 2 和 4 被累加，结果是 6。",
            hint: "只累加能被 2 整除的 i。"
          },
          {
            type: "choice",
            prompt: "遍历数组 cells 时，哪个写法能取得元素个数？",
            options: ["cells.length", "cells.length()", "cells.size", "len(cells)"],
            answer: 0,
            explain:
              "数组用 length 属性，不带括号。ArrayList 才用 size() 方法，字符串用 length() 方法。",
            hint: "数组是 Java 的内置结构，长度是它的属性而不是方法。"
          }
        ],
        field: {
          title: "找出电池包里最弱的一节",
          text:
            "木桶效应在电池包上非常明显：整包的可放容量受最低那节电芯限制。遍历、比较、记录最小值，是最基础也最常用的巡检逻辑。",
          code: `public class WeakCell {
    public static void main(String[] args) {
        double[] cells = {3.72, 3.68, 3.75};
        double min = cells[0];

        for (double c : cells) {
            if (c < min) {
                min = c;
            }
        }

        System.out.printf("最低电芯 %.2f V%n", min);
    }
}`,
          filename: "WeakCell.java",
          output: "最低电芯 3.68 V",
          takeaway: "先把第一个元素当作候选答案，再逐个比较。这个「打擂台」模式适用于最大值、最小值、最早时间等很多场景。"
        },
        recap: [
          "Java 条件必须是 boolean，switch 的 case 通常要 break。",
          "数组长度用 length 属性，下标从 0 开始。",
          "增强 for 适合遍历，需要下标或修改元素时用普通 for。"
        ]
      },
      {
        id: "java3",
        order: 3,
        title: "方法：把一段逻辑命名",
        subtitle: "static 方法、参数与返回值",
        summary: "把 ADC 换算和平均值计算写成静态方法，在 main 中反复调用。",
        minutes: 10,
        xp: 70,
        category: "functions",
        tags: ["方法", "static", "return"],
        story: {
          scene: "小组工位 · 15:00",
          title: "main 越来越长",
          text:
            "所有的换算、判断、打印都堆在 main 里，不到一百行就看不清主线了。你想给每段逻辑起个名字：<code>adcToVolt</code>、<code>average</code>、<code>report</code>。<br><br>方法就是给代码起名字。名字起得好，读 main 就像读一份目录。",
          mission: "把 ADC 换算封装成静态方法，并用它处理多个采样值。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "static 方法：不创建对象也能调用",
            body:
              "方法写在类里，格式是「修饰符 返回类型 方法名(参数)」。<code>static</code> 方法属于类本身，可以直接用 <code>类名.方法名()</code> 调用。main 也是 static，所以它可以直接调用同类中的 static 方法。",
            code: `public class Converter {
    static double adcToVolt(int raw) {
        return raw * 3.3 / 4095.0;
    }

    public static void main(String[] args) {
        System.out.printf("%.2f V%n", adcToVolt(2048));
    }
}`,
            filename: "Converter.java",
            output: "1.65 V",
            note:
              "方法签名包含方法名和参数类型，不包含返回类型。调用时参数个数、类型、顺序都必须匹配。"
          },
          {
            kicker: "CORE 02",
            title: "参数是输入，return 是输出",
            body:
              "方法可以接收多个参数，但只能返回一个值。返回类型写 <code>void</code> 表示不返回值。方法内部的局部变量在调用结束后消失，不会影响外面的同名变量。",
            code: `public class Average {
    static double average(double[] data) {
        double sum = 0;
        for (double v : data) {
            sum += v;
        }
        return sum / data.length;
    }

    public static void main(String[] args) {
        double[] samples = {3.28, 3.31, 3.30};
        System.out.printf("%.3f%n", average(samples));
    }
}`,
            filename: "Average.java",
            output: "3.297",
            note:
              "数组作为参数传递的是引用，方法内修改元素会影响原数组；但给参数重新赋值不会改变调用者的变量。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "在 main 中调用同一个类里的 static 方法 average，正确写法是？",
            options: ["average(samples)", "new average(samples)", "average.samples()", "static average(samples)"],
            answer: 0,
            explain:
              "同一个类中的 static 方法可以直接按名字调用。new 用来创建对象，方法调用不需要再写 static。",
            hint: "static 方法属于类，同一个类里直接写方法名即可。"
          },
          {
            type: "input",
            prompt: "这段代码输出什么？",
            code: `public class SquareDemo {
    static int square(int x) {
        return x * x;
    }

    public static void main(String[] args) {
        System.out.println(square(3) + square(2));
    }
}`,
            filename: "SquareDemo.java",
            answers: ["13"],
            placeholder: "填一个数字",
            explain:
              "square(3) 返回 9，square(2) 返回 4，相加得 13。方法调用先求值，再参与外层运算。",
            hint: "先分别算出两个平方，再相加。"
          }
        ],
        field: {
          title: "做一个传感器换算工具类",
          text:
            "把换算、平均、限幅这些与硬件无关的纯计算集中到一个工具类里，主程序只负责采集和显示。这样换一块开发板，工具类可以原样带走。",
          code: `public class SensorMath {
    static double adcToVolt(int raw, double vref) {
        return raw * vref / 4095.0;
    }

    static double clamp(double x, double lo, double hi) {
        return Math.max(lo, Math.min(hi, x));
    }

    public static void main(String[] args) {
        double v = adcToVolt(3100, 3.3);
        System.out.printf("%.2f V -> %.2f V%n", v, clamp(v, 0, 3.0));
    }
}`,
            filename: "SensorMath.java",
            output: "2.50 V -> 2.50 V",
            takeaway: "把参考电压作为参数传入，同一份换算代码就能适配 3.3 V 和 5 V 系统。"
        },
        recap: [
          "方法定义在类中，包含返回类型、方法名和参数列表。",
          "static 方法属于类，可以直接调用，不需要 new 对象。",
          "return 把一个值交回调用者，void 表示不返回。"
        ]
      },
      {
        id: "java4",
        order: 4,
        title: "对象：把状态和行为装在一起",
        subtitle: "类、构造方法、private 与 getter",
        summary: "设计 Battery 类，用构造方法设定电芯电压，用方法暴露只读状态。",
        minutes: 13,
        xp: 85,
        category: "oop",
        tags: ["对象", "构造方法", "封装"],
        story: {
          scene: "项目组 · 15:40",
          title: "同一个电压，被三个地方改来改去",
          text:
            "电压值原本是一个全局变量。显示模块改它、保护模块改它、测试代码也改它。某次调试时有人直接写成 0，保护逻辑立刻误动作。<br><br>把电压装进对象，设为 private，只允许通过构造方法和 getter 访问。状态就有了边界，bug 也就有了范围。",
          mission: "写一个 Battery 类，构造时传入电压，提供只读的过压判断。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "类与对象：图纸和实物",
            body:
              "类描述「有哪些字段、能做哪些事」，对象是按类创建出来的实例。用 <code>new</code> 创建对象，用 <code>.</code> 访问字段或调用方法。每个对象都有自己的一份字段。",
            code: `class Sensor {
    double voltage;

    void report() {
        System.out.println("电压 " + voltage + " V");
    }
}

public class SensorDemo {
    public static void main(String[] args) {
        Sensor s = new Sensor();
        s.voltage = 3.3;
        s.report();
    }
}`,
            filename: "SensorDemo.java",
            output: "电压 3.3 V",
            note:
              "一个 Java 文件只能有一个 public 类，但可以有多个非 public 类。上面的 Sensor 和包含 main 的类可以放在同一个文件里。"
          },
          {
            kicker: "CORE 02",
            title: "构造方法与封装",
            body:
              "构造方法与类同名、没有返回类型，用 <code>new</code> 时自动执行。字段设为 <code>private</code> 后，外部不能直接改，只能通过公开方法访问。<code>this.cell</code> 区分成员变量和同名参数。",
            code: `class Battery {
    private double cell;

    Battery(double cell) {
        this.cell = cell;
    }

    double getCell() {
        return cell;
    }

    boolean isOverVoltage() {
        return cell > 4.25;
    }
}

public class BatteryDemo {
    public static void main(String[] args) {
        Battery b = new Battery(4.28);
        System.out.println(b.isOverVoltage());
    }
}`,
            filename: "BatteryDemo.java",
            output: "true",
            note:
              "Java 没有 C++ 那样的析构函数，对象由垃圾回收器管理。封装的意义是控制访问入口，而不是单纯把字段藏起来。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "创建 Battery 对象并传入 4.2，正确写法是？",
            options: [
              "Battery b = new Battery(4.2);",
              "Battery b = Battery(4.2);",
              "new Battery b(4.2);",
              "Battery b = create Battery(4.2);"
            ],
            answer: 0,
            explain:
              "Java 用 new 调用构造方法创建对象，左边声明类型和变量名。构造方法没有返回类型。",
            hint: "Java 创建对象必须使用 new 关键字。"
          },
          {
            type: "input",
            prompt: "Counter 的 n 初始为 0，inc() 让 n 加 1，getN() 返回 n。这段代码输出什么？",
            code: `Counter c = new Counter();
c.inc();
c.inc();
System.out.println(c.getN());`,
            filename: "main 内片段",
            answers: ["2"],
            placeholder: "填一个数字",
            explain:
              "每个 Counter 对象有自己的 n，两次 inc() 把它加到 2，getN() 返回该值。",
            hint: "n 是对象的成员变量，两次调用修改的是同一个对象。"
          }
        ],
        field: {
          title: "把保护规则封装成监控对象",
          text:
            "监控器只暴露 <code>check</code> 方法，外部既不能改上限，也不能跳过判断。以后要增加告警计数、迟滞区间，都只改这个类，调用方不受影响。",
          code: `public class MonitorDemo {
    public static void main(String[] args) {
        VoltageMonitor m = new VoltageMonitor(4.25);
        m.check(4.28);
    }
}

class VoltageMonitor {
    private final double limit;

    VoltageMonitor(double limit) {
        this.limit = limit;
    }

    void check(double v) {
        if (v > limit) {
            System.out.println("过压");
        } else {
            System.out.println("正常");
        }
    }
}`,
          filename: "MonitorDemo.java",
          output: "过压",
          takeaway: "<code>final</code> 表示这个字段赋值一次后不能再改。把不变的条件固定下来，能减少很多意外状态。"
        },
        recap: [
          "类描述状态和行为，对象是类的实例，用 new 创建。",
          "构造方法与类同名、无返回类型，负责初始化对象。",
          "private 字段只能通过类内方法访问，public 方法构成接口。"
        ]
      },
      {
        id: "java5",
        order: 5,
        title: "装下更多真实数据",
        subtitle: "ArrayList、HashMap 与泛型",
        summary: "用 ArrayList 保存动态采样，用 HashMap 保存一条带字段的记录。",
        minutes: 14,
        xp: 95,
        category: "collections",
        tags: ["ArrayList", "HashMap", "泛型"],
        story: {
          scene: "实验室 · 16:30",
          title: "数组不够用了",
          text:
            "采集程序事先不知道会来多少条数据，数组开小了会越界，开大了浪费。而且一条记录有电压、电流、时间三个字段，用三个平行数组维护起来非常别扭。<br><br>Java 的集合框架就是为这种场景准备的：ArrayList 管可变长度，HashMap 管「用名字取字段」。它们都带泛型，编译期就能检查类型。",
          mission: "把逗号分隔的采样字符串拆开，筛出有效值并求平均。"
        },
        concepts: [
          {
            kicker: "CORE 01",
            title: "ArrayList：会增长的列表",
            body:
              "<code>ArrayList&lt;Double&gt;</code> 尖括号里写元素类型，这叫泛型。<code>add()</code> 追加，<code>get(i)</code> 按下标取，<code>size()</code> 取长度。它不能像数组那样用 <code>[]</code>，但长度可以动态变化。",
            code: `import java.util.ArrayList;

public class ListDemo {
    public static void main(String[] args) {
        ArrayList<Double> samples = new ArrayList<>();
        samples.add(3.28);
        samples.add(3.31);

        System.out.println(samples.size());
        System.out.println(samples.get(0));
    }
}`,
            filename: "ListDemo.java",
            output: "2\n3.28",
            note:
              "泛型只能写包装类型 Double，不能写 double。Java 会自动装箱和拆箱，但大量数值计算时要注意性能。"
          },
          {
            kicker: "CORE 02",
            title: "HashMap：键值对记录",
            body:
              "<code>HashMap&lt;String, Double&gt;</code> 用字符串键查数值。<code>put(k, v)</code> 写入，<code>get(k)</code> 读取。键不存在时 get 返回 null，取值前可以用 <code>containsKey()</code> 判断。",
            code: `import java.util.HashMap;

public class MapDemo {
    public static void main(String[] args) {
        HashMap<String, Double> record = new HashMap<>();
        record.put("voltage", 3.30);
        record.put("current", 0.52);

        System.out.println(record.get("voltage"));
        System.out.println(record.containsKey("power"));
    }
}`,
            filename: "MapDemo.java",
            output: "3.3\nfalse",
            note:
              "HashMap 不保证键的顺序。需要按插入顺序遍历时用 LinkedHashMap，需要排序时用 TreeMap。"
          }
        ],
        checks: [
          {
            type: "choice",
            prompt: "创建一个保存小数的动态列表，正确写法是？",
            options: [
              "ArrayList<Double> list = new ArrayList<>();",
              "ArrayList<double> list = new ArrayList<>();",
              "list<Double> = new ArrayList();",
              "ArrayList list = new double[];"
            ],
            answer: 0,
            explain:
              "泛型参数必须是引用类型，所以写 Double 而不是 double。右侧的钻石运算符 <> 让编译器推断类型。",
            hint: "Java 泛型不能直接使用基本类型。"
          },
          {
            type: "input",
            prompt: "这段代码输出什么？",
            code: `import java.util.ArrayList;

public class SizeDemo {
    public static void main(String[] args) {
        ArrayList<Integer> nums = new ArrayList<>();
        nums.add(10);
        nums.add(20);
        nums.add(30);
        System.out.println(nums.get(1) + nums.size());
    }
}`,
            filename: "SizeDemo.java",
            answers: ["23"],
            placeholder: "填一个数字",
            explain:
              "get(1) 得到第二个元素 20，size() 为 3，相加得 23。",
            hint: "下标从 0 开始，size 是元素总数。"
          }
        ],
        field: {
          title: "解析一行 CSV 并清洗数据",
          text:
            "串口或文件传来的数据经常是一行逗号分隔的文本。先用 <code>split(\",\")</code> 拆成字符串数组，再逐个转成 double，筛掉超出量程的异常点。这是上位机数据处理的最小闭环。",
          code: `import java.util.ArrayList;

public class ParseCsv {
    public static void main(String[] args) {
        String csv = "3.28,3.31,5.10,0.02";
        String[] parts = csv.split(",");
        ArrayList<Double> clean = new ArrayList<>();

        for (String p : parts) {
            double v = Double.parseDouble(p);
            if (v > 0.2 && v < 4.8) {
                clean.add(v);
            }
        }

        System.out.println(clean);
    }
}`,
          filename: "ParseCsv.java",
          output: "[3.28, 3.31]",
          takeaway: "<code>Double.parseDouble</code> 把字符串转成小数。真实数据还要处理空字段和非法字符，通常配合 try-catch 使用。"
        },
        recap: [
          "ArrayList 是可变长度列表，用 add / get / size 操作。",
          "HashMap 用键值对保存记录，get 不存在的键返回 null。",
          "泛型在编译期检查类型，集合中不能直接放基本类型。"
        ]
      }
    ]
  });
})();
