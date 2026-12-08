/* 由 tools/build.js 自动生成，请勿直接编辑；改题请改 tools/weeks/*.js 后重新构建 */
window.OJ_DATA = {
  "meta": {
    "title": "初一信息科技 Python OJ",
    "school": "初一信息科技",
    "teacherPassword": "676b4e91",
    "version": 1,
    "totalProblems": 128,
    "totalPoints": 2160
  },
  "weeks": [
    {
      "id": 1,
      "title": "走进 Python",
      "topic": "第一个程序与输出",
      "exam": false,
      "knowledge": [
        "程序是一串按顺序执行的指令",
        "Python 用 print() 向屏幕输出内容",
        "字符串要用英文引号括起来",
        "# 开头的是注释，不会被执行",
        "缩进是 Python 语法的一部分"
      ],
      "problems": [
        {
          "id": "w1-1",
          "type": "choice",
          "title": "输出用哪个函数",
          "points": 10,
          "desc": "在 Python 中，把内容显示到屏幕上使用哪个函数？",
          "options": [
            "print()",
            "input()",
            "cout()",
            "echo()"
          ]
        },
        {
          "id": "w1-2",
          "type": "judge",
          "title": "print 会自动换行",
          "points": 10,
          "desc": "`print(\"你好\")` 会输出「你好」，并自动换到下一行。"
        },
        {
          "id": "w1-3",
          "type": "output",
          "title": "读程序：两行输出",
          "points": 10,
          "desc": "写出下面程序的运行结果（两行）。",
          "snippet": "print(\"Python\")\nprint(\"很有趣\")"
        },
        {
          "id": "w1-4",
          "type": "fill",
          "title": "补全输出语句",
          "points": 10,
          "desc": "下面程序想输出「你好，Python」，请补全 `____` 处（只填函数名）。",
          "snippet": "____(\"你好，Python\")"
        },
        {
          "id": "w1-5",
          "type": "code",
          "title": "打印我的名片",
          "points": 20,
          "desc": "用三条 print 输出三行：\n姓名：李小明\n班级：初一(1)班\n爱好：编程\n（姓名、班级、爱好可换成你自己的信息，但格式要与示例一致）",
          "snippet": "姓名：李小明\n班级：初一(1)班\n爱好：编程",
          "starter": "# 用三条 print 输出名片\n",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "w1-6",
          "type": "code",
          "title": "打印星号三角形",
          "points": 20,
          "desc": "输出下面 3 行图案，每行结束后换行。",
          "snippet": "*\n**\n***",
          "starter": "# 输出 3 行星号\n",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "w1-a1",
          "type": "code",
          "title": "数字金字塔",
          "points": 30,
          "desc": "只使用 print 输出下面 5 行图案，注意每行开头的空格数量，行末换行。",
          "adv": true,
          "snippet": "    1\n   121\n  12321\n 1234321\n123454321",
          "starter": "# 5 行数字金字塔\n",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "w1-a2",
          "type": "code",
          "title": "空心方框",
          "points": 30,
          "desc": "只使用 print 输出 5 行、每行 8 个字符的空心方框：四条边是 `*`，中间全是空格，行末换行。",
          "adv": true,
          "snippet": "********\n*      *\n*      *\n*      *\n********",
          "starter": "# 5 行空心方框，每行 8 个字符\n",
          "tests": [
            {
              "in": ""
            }
          ]
        }
      ]
    },
    {
      "id": 2,
      "title": "变量与输入",
      "topic": "input()、类型转换与交换",
      "exam": false,
      "knowledge": [
        "变量是给数据起的名字，用 = 把值存进去",
        "input() 读入一行内容，得到的总是字符串",
        "int() 把字符串转换成整数",
        "用 + 可以把字符串拼接起来",
        "两个变量的值可以一行交换：a, b = b, a"
      ],
      "problems": [
        {
          "id": "w2-1",
          "type": "choice",
          "title": "input 得到什么",
          "points": 10,
          "desc": "用 `input()` 读入的内容，默认是什么类型？",
          "options": [
            "字符串 str",
            "整数 int",
            "浮点数 float",
            "布尔 bool"
          ]
        },
        {
          "id": "w2-2",
          "type": "judge",
          "title": "int 可以把字符串变成整数",
          "points": 10,
          "desc": "`int(\"12\") + 3` 的结果是 15。"
        },
        {
          "id": "w2-3",
          "type": "output",
          "title": "读程序：交换变量",
          "points": 10,
          "desc": "写出下面程序的运行结果。",
          "snippet": "a = 5\nb = 3\na, b = b, a\nprint(a, b)"
        },
        {
          "id": "w2-4",
          "type": "fill",
          "title": "补全类型转换",
          "points": 10,
          "desc": "输入 5 时程序应输出 6，请补全 `____` 处的函数名。",
          "snippet": "n = ____(input())\nprint(n + 1)"
        },
        {
          "id": "w2-5",
          "type": "code",
          "title": "输入姓名并问好",
          "points": 20,
          "desc": "读入一行姓名，输出「你好，姓名」。\n例如输入「小明」，输出「你好，小明」。",
          "snippet": "输入：小明\n输出：你好，小明",
          "starter": "name = input()\n",
          "tests": [
            {
              "in": "小明"
            },
            {
              "in": "Python"
            }
          ]
        },
        {
          "id": "w2-6",
          "type": "code",
          "title": "交换两个数",
          "points": 20,
          "desc": "一行输入两个整数（用空格分隔），输出交换顺序后的两个数。\n例如输入「3 4」，输出「4 3」。",
          "snippet": "输入：3 4\n输出：4 3",
          "starter": "a, b = map(int, input().split())\n# 交换 a 和 b，然后输出\n",
          "tests": [
            {
              "in": "3 4"
            },
            {
              "in": "10 20"
            }
          ]
        },
        {
          "id": "w2-a1",
          "type": "code",
          "title": "正方形的周长和面积",
          "points": 30,
          "desc": "输入一个整数表示正方形边长，第一行输出周长，第二行输出面积。\n例如输入 5，输出 20 和 25。",
          "adv": true,
          "snippet": "输入：5\n输出：\n20\n25",
          "starter": "a = int(input())\n",
          "tests": [
            {
              "in": "5"
            },
            {
              "in": "7"
            }
          ]
        },
        {
          "id": "w2-a2",
          "type": "code",
          "title": "平方与立方",
          "points": 30,
          "desc": "输入一个整数 n，第一行输出 n 的平方，第二行输出 n 的立方。\n例如输入 3，输出 9 和 27。",
          "adv": true,
          "snippet": "输入：3\n输出：\n9\n27",
          "starter": "n = int(input())\n",
          "tests": [
            {
              "in": "3"
            },
            {
              "in": "10"
            }
          ]
        }
      ]
    },
    {
      "id": 3,
      "title": "运算与表达式",
      "topic": "整除、取余、乘方与类型转换",
      "exam": false,
      "knowledge": [
        "+ - * / 是四则运算，/ 的结果总是浮点数",
        "// 是整除，只要商的整数部分",
        "% 是取余，得到除法的余数",
        "** 是乘方，2 ** 3 等于 8",
        "秒数可以换算成时、分、秒"
      ],
      "problems": [
        {
          "id": "w3-1",
          "type": "choice",
          "title": "整除的结果",
          "points": 10,
          "desc": "`17 // 5` 的值是多少？",
          "options": [
            "3",
            "3.4",
            "2",
            "4"
          ]
        },
        {
          "id": "w3-2",
          "type": "judge",
          "title": "除法的结果是浮点数",
          "points": 10,
          "desc": "在 Python 中，`10 / 2` 的结果是 5.0，类型是浮点数。"
        },
        {
          "id": "w3-3",
          "type": "output",
          "title": "读程序：三种运算符",
          "points": 10,
          "desc": "写出下面程序的运行结果（三行）。",
          "snippet": "print(17 % 5)\nprint(2 ** 3)\nprint(7 / 2)"
        },
        {
          "id": "w3-4",
          "type": "fill",
          "title": "补全秒数换算",
          "points": 10,
          "desc": "程序要把 3661 秒换算成「1 小时 1 分钟」，请补全 `____` 处的运算符。",
          "snippet": "s = 3661\nh = s // 3600\nm = s % 3600 ____ 60\nprint(h, m)"
        },
        {
          "id": "w3-5",
          "type": "code",
          "title": "商和余数",
          "points": 20,
          "desc": "一行输入两个正整数 a、b，输出 a 除以 b 的商和余数（空格分隔）。\n例如输入「17 5」，输出「3 2」。",
          "snippet": "输入：17 5\n输出：3 2",
          "starter": "a, b = map(int, input().split())\n",
          "tests": [
            {
              "in": "17 5"
            },
            {
              "in": "10 3"
            },
            {
              "in": "20 4"
            }
          ]
        },
        {
          "id": "w3-6",
          "type": "code",
          "title": "秒数换算",
          "points": 20,
          "desc": "输入一个整数表示总秒数，输出「小时 分钟 秒」（空格分隔）。\n例如输入 3661，输出「1 1 1」。",
          "snippet": "输入：3661\n输出：1 1 1",
          "starter": "s = int(input())\n",
          "tests": [
            {
              "in": "3661"
            },
            {
              "in": "59"
            },
            {
              "in": "3600"
            },
            {
              "in": "7325"
            }
          ]
        },
        {
          "id": "w3-a1",
          "type": "code",
          "title": "拆出三位数",
          "points": 30,
          "desc": "输入一个三位整数，依次输出它的百位、十位、个位，每行一个。\n例如输入 123，输出 1、2、3。",
          "adv": true,
          "snippet": "输入：123\n输出：\n1\n2\n3",
          "starter": "n = int(input())\n",
          "tests": [
            {
              "in": "123"
            },
            {
              "in": "907"
            }
          ]
        },
        {
          "id": "w3-a2",
          "type": "code",
          "title": "四位数各位之和",
          "points": 30,
          "desc": "输入一个四位数，输出它各位数字之和。\n例如输入 1234，输出 10。",
          "adv": true,
          "snippet": "输入：1234\n输出：10",
          "starter": "n = int(input())\n",
          "tests": [
            {
              "in": "1234"
            },
            {
              "in": "2026"
            }
          ]
        }
      ]
    },
    {
      "id": 4,
      "title": "分支结构",
      "topic": "if / else 与条件判断",
      "exam": false,
      "knowledge": [
        "if 后面的条件成立才执行缩进的语句",
        "else 处理条件不成立的情况",
        "条件是能判断真假（True / False）的表达式",
        "比较运算符：> < >= <= == !=",
        "代码块靠缩进表示，一般缩进 4 个空格"
      ],
      "problems": [
        {
          "id": "w4-1",
          "type": "choice",
          "title": "判断偶数",
          "points": 10,
          "desc": "要判断整数 a 是偶数，下面哪个条件正确？",
          "options": [
            "a % 2 == 0",
            "a // 2 == 0",
            "a % 2 = 0",
            "a / 2 == 0"
          ]
        },
        {
          "id": "w4-2",
          "type": "judge",
          "title": "缩进表示代码块",
          "points": 10,
          "desc": "if 条件成立时要执行的多条语句，必须保持相同的缩进。"
        },
        {
          "id": "w4-3",
          "type": "output",
          "title": "读程序：if 与 else",
          "points": 10,
          "desc": "写出下面程序的运行结果。",
          "snippet": "x = 7\nif x > 5:\n    print(\"大\")\nelse:\n    print(\"小\")"
        },
        {
          "id": "w4-4",
          "type": "fill",
          "title": "补全判断条件",
          "points": 10,
          "desc": "输入 5 输出「正数」，输入 -3 输出「不是正数」，请补全 `____` 处的运算符。",
          "snippet": "n = int(input())\nif n ____ 0:\n    print(\"正数\")\nelse:\n    print(\"不是正数\")"
        },
        {
          "id": "w4-5",
          "type": "code",
          "title": "及格判断",
          "points": 20,
          "desc": "输入一个整数成绩，大于等于 60 输出「及格」，否则输出「不及格」。",
          "snippet": "输入：75\n输出：及格",
          "starter": "s = int(input())\n",
          "tests": [
            {
              "in": "75"
            },
            {
              "in": "59"
            },
            {
              "in": "60"
            }
          ]
        },
        {
          "id": "w4-6",
          "type": "code",
          "title": "求绝对值",
          "points": 20,
          "desc": "输入一个整数，输出它的绝对值（负数变正数，其他不变）。",
          "snippet": "输入：-5\n输出：5",
          "starter": "n = int(input())\n",
          "tests": [
            {
              "in": "-5"
            },
            {
              "in": "3"
            },
            {
              "in": "0"
            }
          ]
        },
        {
          "id": "w4-a1",
          "type": "code",
          "title": "三个数中的最大数",
          "points": 30,
          "desc": "一行输入三个整数，输出其中最大的一个。",
          "adv": true,
          "snippet": "输入：3 7 5\n输出：7",
          "starter": "a, b, c = map(int, input().split())\n",
          "tests": [
            {
              "in": "3 7 5"
            },
            {
              "in": "10 2 8"
            },
            {
              "in": "4 4 4"
            }
          ]
        },
        {
          "id": "w4-a2",
          "type": "code",
          "title": "三个数从大到小",
          "points": 30,
          "desc": "一行输入三个整数，按从大到小的顺序输出（空格分隔）。",
          "adv": true,
          "snippet": "输入：3 1 2\n输出：3 2 1",
          "starter": "a, b, c = map(int, input().split())\n",
          "tests": [
            {
              "in": "3 1 2"
            },
            {
              "in": "5 5 1"
            },
            {
              "in": "7 8 9"
            }
          ]
        }
      ]
    },
    {
      "id": 5,
      "title": "多分支与逻辑运算",
      "topic": "elif、and / or / not",
      "exam": false,
      "knowledge": [
        "elif 用来检查更多种情况，从上往下依次判断",
        "if–elif–else 中只会执行第一个成立的分支",
        "and 表示「并且」，两个条件都成立才为真",
        "or 表示「或者」，有一个成立就为真",
        "not 表示「取反」"
      ],
      "problems": [
        {
          "id": "w5-1",
          "type": "choice",
          "title": "not 的结果",
          "points": 10,
          "desc": "`not True` 的值是什么？",
          "options": [
            "False",
            "True",
            "0",
            "None"
          ]
        },
        {
          "id": "w5-2",
          "type": "judge",
          "title": "elif 的判断顺序",
          "points": 10,
          "desc": "在 if–elif 结构中，如果前面的条件已经成立，后面的 elif 就不会再判断。"
        },
        {
          "id": "w5-3",
          "type": "output",
          "title": "读程序：成绩等级",
          "points": 10,
          "desc": "写出下面程序的运行结果。",
          "snippet": "score = 85\nif score >= 90:\n    print(\"A\")\nelif score >= 80:\n    print(\"B\")\nelif score >= 60:\n    print(\"C\")\nelse:\n    print(\"D\")"
        },
        {
          "id": "w5-4",
          "type": "fill",
          "title": "补全闰年条件",
          "points": 10,
          "desc": "闰年的规则是「能被 4 整除且不能被 100 整除」或「能被 400 整除」，请补全 `____` 处的逻辑运算符。",
          "snippet": "y = int(input())\nif (y % 4 == 0 ____ y % 100 != 0) or y % 400 == 0:\n    print(\"闰年\")\nelse:\n    print(\"平年\")"
        },
        {
          "id": "w5-5",
          "type": "code",
          "title": "成绩等级",
          "points": 20,
          "desc": "输入一个整数成绩：≥90 输出 A，≥80 输出 B，≥60 输出 C，其余输出 D。",
          "snippet": "输入：85\n输出：B",
          "starter": "s = int(input())\n",
          "tests": [
            {
              "in": "95"
            },
            {
              "in": "85"
            },
            {
              "in": "72"
            },
            {
              "in": "50"
            }
          ]
        },
        {
          "id": "w5-6",
          "type": "code",
          "title": "闰年判断",
          "points": 20,
          "desc": "输入一个年份，闰年输出「闰年」，否则输出「平年」。\n闰年：能被 4 整除且不能被 100 整除，或者能被 400 整除。",
          "snippet": "输入：2024\n输出：闰年",
          "starter": "y = int(input())\n",
          "tests": [
            {
              "in": "2024"
            },
            {
              "in": "1900"
            },
            {
              "in": "2000"
            }
          ]
        },
        {
          "id": "w5-a1",
          "type": "code",
          "title": "能否组成三角形",
          "points": 30,
          "desc": "输入三条边的长度（三个整数），能组成三角形输出「能」，否则输出「不能」。\n任意两边之和大于第三边才能组成三角形。",
          "adv": true,
          "snippet": "输入：3 4 5\n输出：能",
          "starter": "a, b, c = map(int, input().split())\n",
          "tests": [
            {
              "in": "3 4 5"
            },
            {
              "in": "1 2 3"
            },
            {
              "in": "2 2 2"
            }
          ]
        },
        {
          "id": "w5-a2",
          "type": "code",
          "title": "星期几",
          "points": 30,
          "desc": "输入 1~7 的整数，输出对应的中文星期（星期一 ~ 星期日）。",
          "adv": true,
          "snippet": "输入：3\n输出：星期三",
          "starter": "n = int(input())\n",
          "tests": [
            {
              "in": "3"
            },
            {
              "in": "7"
            },
            {
              "in": "1"
            }
          ]
        }
      ]
    },
    {
      "id": 6,
      "title": "for 循环与 range",
      "topic": "重复执行与累加",
      "exam": false,
      "knowledge": [
        "for 循环让一段代码重复执行",
        "range(n) 产生 0 到 n-1 的整数",
        "range(a, b) 产生 a 到 b-1 的整数",
        "range(a, b, 2) 可以指定步长",
        "循环前把累加变量设为 0，循环里不断累加"
      ],
      "problems": [
        {
          "id": "w6-1",
          "type": "choice",
          "title": "range 产生哪些数",
          "points": 10,
          "desc": "`range(1, 5)` 会产生哪些整数？",
          "options": [
            "1, 2, 3, 4",
            "1, 2, 3, 4, 5",
            "0, 1, 2, 3, 4",
            "2, 3, 4"
          ]
        },
        {
          "id": "w6-2",
          "type": "judge",
          "title": "for i in range(5)",
          "points": 10,
          "desc": "`for i in range(5):` 中，i 依次取 0、1、2、3、4。"
        },
        {
          "id": "w6-3",
          "type": "output",
          "title": "读程序：累加",
          "points": 10,
          "desc": "写出下面程序的运行结果。",
          "snippet": "s = 0\nfor i in range(1, 6):\n    s = s + i\nprint(s)"
        },
        {
          "id": "w6-4",
          "type": "fill",
          "title": "补全循环范围",
          "points": 10,
          "desc": "程序要输出 1 到 10，请补全 `____` 处的函数名。",
          "snippet": "for i in ____(1, 11):\n    print(i)"
        },
        {
          "id": "w6-5",
          "type": "code",
          "title": "1 到 n 求和",
          "points": 20,
          "desc": "输入一个正整数 n，输出 1 + 2 + … + n 的结果。",
          "snippet": "输入：5\n输出：15",
          "starter": "n = int(input())\ns = 0\n",
          "tests": [
            {
              "in": "5"
            },
            {
              "in": "100"
            },
            {
              "in": "1"
            }
          ]
        },
        {
          "id": "w6-6",
          "type": "code",
          "title": "n 的阶乘",
          "points": 20,
          "desc": "输入一个正整数 n，输出 n!（即 1 × 2 × … × n）。",
          "snippet": "输入：5\n输出：120",
          "starter": "n = int(input())\nr = 1\n",
          "tests": [
            {
              "in": "5"
            },
            {
              "in": "1"
            },
            {
              "in": "10"
            }
          ]
        },
        {
          "id": "w6-a1",
          "type": "code",
          "title": "1 到 n 的偶数和",
          "points": 30,
          "desc": "输入一个正整数 n，输出 1 到 n 之间所有偶数的和。",
          "adv": true,
          "snippet": "输入：10\n输出：30",
          "starter": "n = int(input())\ns = 0\n",
          "tests": [
            {
              "in": "10"
            },
            {
              "in": "7"
            },
            {
              "in": "1"
            }
          ]
        },
        {
          "id": "w6-a2",
          "type": "code",
          "title": "平方和",
          "points": 30,
          "desc": "输入一个正整数 n，输出 1² + 2² + … + n²。",
          "adv": true,
          "snippet": "输入：3\n输出：14",
          "starter": "n = int(input())\ns = 0\n",
          "tests": [
            {
              "in": "3"
            },
            {
              "in": "10"
            },
            {
              "in": "1"
            }
          ]
        }
      ]
    },
    {
      "id": 7,
      "title": "while 循环",
      "topic": "条件循环、break 与 continue",
      "exam": false,
      "knowledge": [
        "while 在条件成立时一直重复",
        "循环体里必须让条件有变化，否则会死循环",
        "break 立即结束整个循环",
        "continue 跳过本次循环剩下的语句，进入下一次",
        "不知道要循环多少次时，更适合用 while"
      ],
      "problems": [
        {
          "id": "w7-1",
          "type": "choice",
          "title": "while 什么时候继续",
          "points": 10,
          "desc": "while 循环在什么情况下会继续重复执行？",
          "options": [
            "条件为真时继续",
            "条件为假时继续",
            "永远只执行一次",
            "至少执行两次"
          ]
        },
        {
          "id": "w7-2",
          "type": "judge",
          "title": "break 的作用",
          "points": 10,
          "desc": "`break` 会立即结束当前所在的整个循环。"
        },
        {
          "id": "w7-3",
          "type": "output",
          "title": "读程序：while 计数",
          "points": 10,
          "desc": "写出下面程序的运行结果（三行）。",
          "snippet": "i = 1\nwhile i <= 3:\n    print(i)\n    i = i + 1"
        },
        {
          "id": "w7-4",
          "type": "fill",
          "title": "补全循环条件",
          "points": 10,
          "desc": "程序要输出 0、1、2，请补全 `____` 处的运算符。",
          "snippet": "i = 0\nwhile i ____ 3:\n    print(i)\n    i = i + 1"
        },
        {
          "id": "w7-5",
          "type": "code",
          "title": "存钱翻倍",
          "points": 20,
          "desc": "现在有 100 元，每年翻一倍（乘 2）。问多少年后钱会超过 1000 元？输出这个年数。",
          "snippet": "输出：4",
          "starter": "money = 100\nyear = 0\n",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "w7-6",
          "type": "code",
          "title": "各位数字之和",
          "points": 20,
          "desc": "输入一个正整数，输出它各位数字之和。\n例如输入 123，输出 6。",
          "snippet": "输入：123\n输出：6",
          "starter": "n = int(input())\ns = 0\n",
          "tests": [
            {
              "in": "123"
            },
            {
              "in": "1000"
            },
            {
              "in": "9"
            }
          ]
        },
        {
          "id": "w7-a1",
          "type": "code",
          "title": "最大公约数",
          "points": 30,
          "desc": "一行输入两个正整数，输出它们的最大公约数。\n提示：用辗转相除法，a、b 不断变成 b 和 a % b，直到 b 为 0。",
          "adv": true,
          "snippet": "输入：12 18\n输出：6",
          "starter": "a, b = map(int, input().split())\n",
          "tests": [
            {
              "in": "12 18"
            },
            {
              "in": "17 5"
            },
            {
              "in": "100 75"
            }
          ]
        },
        {
          "id": "w7-a2",
          "type": "code",
          "title": "除以 2 直到奇数",
          "points": 30,
          "desc": "输入一个正整数，只要它是偶数就除以 2，直到变成奇数，输出最后的奇数。\n例如 48 → 24 → 12 → 6 → 3，输出 3。",
          "adv": true,
          "snippet": "输入：48\n输出：3",
          "starter": "n = int(input())\n",
          "tests": [
            {
              "in": "48"
            },
            {
              "in": "5"
            },
            {
              "in": "64"
            }
          ]
        }
      ]
    },
    {
      "id": 8,
      "title": "期中测评",
      "topic": "第 1~7 周综合",
      "exam": true,
      "knowledge": [
        "输出、变量、输入与类型转换",
        "算术运算：// % ** 与 /",
        "if / elif / else 分支",
        "for 与 while 循环",
        "读程序时要一步一步跟踪变量的值"
      ],
      "problems": [
        {
          "id": "w8-1",
          "type": "choice",
          "title": "合法的变量名",
          "points": 10,
          "desc": "下面哪个是合法的 Python 变量名？",
          "options": [
            "score1",
            "1score",
            "my score",
            "for"
          ]
        },
        {
          "id": "w8-2",
          "type": "choice",
          "title": "运算顺序",
          "points": 10,
          "desc": "`9 // 2 * 2` 的结果是多少？",
          "options": [
            "8",
            "9",
            "4",
            "8.0"
          ]
        },
        {
          "id": "w8-3",
          "type": "judge",
          "title": "等号的含义",
          "points": 10,
          "desc": "在 Python 中，`=` 用来判断两个值是否相等。"
        },
        {
          "id": "w8-4",
          "type": "judge",
          "title": "代码块与缩进",
          "points": 10,
          "desc": "if 或 for 下面的代码块，通过缩进来表示它属于这个结构。"
        },
        {
          "id": "w8-5",
          "type": "output",
          "title": "读程序：表达式计算",
          "points": 10,
          "desc": "写出下面程序的运行结果。",
          "snippet": "x = 3\ny = 4\nprint(x * y - x)"
        },
        {
          "id": "w8-6",
          "type": "output",
          "title": "读程序：步长循环",
          "points": 10,
          "desc": "写出下面程序的运行结果。",
          "snippet": "s = 0\nfor i in range(1, 10, 2):\n    s += i\nprint(s)"
        },
        {
          "id": "w8-7",
          "type": "code",
          "title": "是不是 3 的倍数",
          "points": 20,
          "desc": "输入一个整数，是 3 的倍数输出「是」，否则输出「否」。",
          "snippet": "输入：9\n输出：是",
          "starter": "n = int(input())\n",
          "tests": [
            {
              "in": "9"
            },
            {
              "in": "10"
            },
            {
              "in": "0"
            }
          ]
        },
        {
          "id": "w8-8",
          "type": "code",
          "title": "1 到 n 的奇数和",
          "points": 20,
          "desc": "输入一个正整数 n，输出 1 到 n 之间所有奇数的和。",
          "snippet": "输入：10\n输出：25",
          "starter": "n = int(input())\ns = 0\n",
          "tests": [
            {
              "in": "10"
            },
            {
              "in": "7"
            },
            {
              "in": "1"
            }
          ]
        }
      ]
    },
    {
      "id": 9,
      "title": "循环嵌套与图案",
      "topic": "print(end=)、双重循环与规律",
      "exam": false,
      "knowledge": [
        "print(x, end=\"\") 输出后不换行",
        "嵌套循环：外层管行，内层管每行输出几个",
        "\"*\" * n 可以快速得到 n 个星号",
        "换行由空的 print() 或默认的 print 完成",
        "找规律：行号 i 与空格数、星号数的关系"
      ],
      "problems": [
        {
          "id": "w9-1",
          "type": "choice",
          "title": "end 参数",
          "points": 10,
          "desc": "`print(\"*\", end=\"\")` 的作用是什么？",
          "options": [
            "输出星号后不换行",
            "输出空行",
            "输出星号并换行",
            "输出两个星号"
          ]
        },
        {
          "id": "w9-2",
          "type": "judge",
          "title": "嵌套循环的执行次数",
          "points": 10,
          "desc": "两层嵌套循环中，内层循环总共执行的次数等于外层次数乘以内层次数。"
        },
        {
          "id": "w9-3",
          "type": "output",
          "title": "读程序：直角三角形",
          "points": 10,
          "desc": "写出下面程序的运行结果（三行）。",
          "snippet": "for i in range(1, 4):\n    for j in range(i):\n        print(\"*\", end=\"\")\n    print()"
        },
        {
          "id": "w9-4",
          "type": "fill",
          "title": "补全不换行输出",
          "points": 10,
          "desc": "程序要在一行里输出 3 个星号，请补全 `____` 处的参数名。",
          "snippet": "for i in range(3):\n    print(\"*\", ____=\"\")\nprint()"
        },
        {
          "id": "w9-5",
          "type": "code",
          "title": "直角三角形",
          "points": 20,
          "desc": "输入一个正整数 n，输出 n 行直角三角形：第 1 行 1 个 *，第 2 行 2 个 *，依此类推。",
          "snippet": "输入：3\n输出：\n*\n**\n***",
          "starter": "n = int(input())\n",
          "tests": [
            {
              "in": "3"
            },
            {
              "in": "1"
            },
            {
              "in": "5"
            }
          ]
        },
        {
          "id": "w9-6",
          "type": "code",
          "title": "九九乘法表",
          "points": 20,
          "desc": "输出标准的九九乘法表，共 9 行。\n第 i 行输出 j*i=结果（j 从 1 到 i），同一行的式子之间用一个空格分隔。\n例如第 3 行是：1*3=3 2*3=6 3*3=9",
          "snippet": "1*1=1\n1*2=2 2*2=4\n1*3=3 2*3=6 3*3=9\n…",
          "starter": "for i in range(1, 10):\n    # 内层输出第 i 行\n",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "w9-a1",
          "type": "code",
          "title": "水仙花数",
          "points": 30,
          "desc": "水仙花数是一个三位数，它各位数字的立方和等于它本身，例如 153 = 1³+5³+3³。\n输出 100~999 之间所有的水仙花数，每行一个。",
          "adv": true,
          "snippet": "153\n370\n371\n407",
          "starter": "# 遍历 100 到 999\n",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "w9-a2",
          "type": "code",
          "title": "居中的星号塔",
          "points": 30,
          "desc": "输入一个正整数 n，输出 n 行星号塔：第 i 行有 n-i 个空格，接着是 2*i-1 个星号。",
          "adv": true,
          "snippet": "输入：3\n输出：\n  *\n ***\n*****",
          "starter": "n = int(input())\n",
          "tests": [
            {
              "in": "3"
            },
            {
              "in": "1"
            },
            {
              "in": "5"
            }
          ]
        }
      ]
    },
    {
      "id": 10,
      "title": "列表基础",
      "topic": "下标、长度与遍历",
      "exam": false,
      "knowledge": [
        "列表用 [ ] 表示，可以存放多个数据",
        "下标从 0 开始，a[0] 是第一个元素",
        "len(a) 得到列表长度",
        "append(x) 在末尾添加元素",
        "for x in a 可以按顺序取出每个元素"
      ],
      "problems": [
        {
          "id": "w10-1",
          "type": "choice",
          "title": "列表取元素",
          "points": 10,
          "desc": "已知 `a = [3, 1, 4]`，那么 `a[1]` 的值是多少？",
          "options": [
            "1",
            "3",
            "4",
            "2"
          ]
        },
        {
          "id": "w10-2",
          "type": "judge",
          "title": "下标从 0 开始",
          "points": 10,
          "desc": "Python 列表的第一个元素下标是 0。"
        },
        {
          "id": "w10-3",
          "type": "output",
          "title": "读程序：append 与 len",
          "points": 10,
          "desc": "写出下面程序的运行结果（两行）。",
          "snippet": "a = [3, 1, 4]\na.append(2)\nprint(len(a))\nprint(a[0])"
        },
        {
          "id": "w10-4",
          "type": "fill",
          "title": "补全添加元素",
          "points": 10,
          "desc": "程序要把 0、1、4 依次放进列表并输出 `[0, 1, 4]`，请补全 `____` 处的方法名。",
          "snippet": "a = []\nfor i in range(3):\n    a.____(i * i)\nprint(a)"
        },
        {
          "id": "w10-5",
          "type": "code",
          "title": "求列表元素之和",
          "points": 20,
          "desc": "第一行输入整数 n，第二行输入 n 个整数（空格分隔），输出它们的和。",
          "snippet": "输入：\n5\n1 2 3 4 5\n输出：15",
          "starter": "n = int(input())\na = list(map(int, input().split()))\n",
          "tests": [
            {
              "in": "5\n1 2 3 4 5"
            },
            {
              "in": "3\n10 20 30"
            }
          ]
        },
        {
          "id": "w10-6",
          "type": "code",
          "title": "求平均分",
          "points": 20,
          "desc": "第一行输入整数 n，第二行输入 n 个整数，输出它们的平均值。",
          "snippet": "输入：\n4\n1 2 3 4\n输出：2.5",
          "starter": "n = int(input())\na = list(map(int, input().split()))\n",
          "tests": [
            {
              "in": "4\n1 2 3 4"
            },
            {
              "in": "3\n1 2 3"
            },
            {
              "in": "2\n90 100"
            }
          ]
        },
        {
          "id": "w10-a1",
          "type": "code",
          "title": "列表中的最大值",
          "points": 30,
          "desc": "第一行输入整数 n，第二行输入 n 个整数，输出其中的最大值。",
          "adv": true,
          "snippet": "输入：\n5\n3 9 1 7 5\n输出：9",
          "starter": "n = int(input())\na = list(map(int, input().split()))\n",
          "tests": [
            {
              "in": "5\n3 9 1 7 5"
            },
            {
              "in": "3\n-1 -5 -2"
            },
            {
              "in": "1\n8"
            }
          ]
        },
        {
          "id": "w10-a2",
          "type": "code",
          "title": "筛出偶数",
          "points": 30,
          "desc": "第一行输入整数 n，第二行输入 n 个整数，按原顺序输出其中的偶数（空格分隔）。",
          "adv": true,
          "snippet": "输入：\n6\n1 2 3 4 5 6\n输出：2 4 6",
          "starter": "n = int(input())\na = list(map(int, input().split()))\n",
          "tests": [
            {
              "in": "6\n1 2 3 4 5 6"
            },
            {
              "in": "3\n1 3 5"
            }
          ]
        }
      ]
    },
    {
      "id": 11,
      "title": "列表应用",
      "topic": "排序、查找与统计",
      "exam": false,
      "knowledge": [
        "max / min / sum 可以求最大、最小和总和",
        "sorted(a) 返回排好序的新列表",
        "a.sort() 直接在原列表上排序，没有返回值",
        "查找就是从头到尾比较，找到就停",
        "排序常用「冒泡」：相邻两个比较并交换"
      ],
      "problems": [
        {
          "id": "w11-1",
          "type": "choice",
          "title": "sorted 的结果",
          "points": 10,
          "desc": "`sorted([3, 1, 2])` 的结果是什么？",
          "options": [
            "[1, 2, 3]",
            "[3, 2, 1]",
            "[3, 1, 2]",
            "None"
          ]
        },
        {
          "id": "w11-2",
          "type": "judge",
          "title": "sort 的返回值",
          "points": 10,
          "desc": "`a.sort()` 会返回排好序的新列表。"
        },
        {
          "id": "w11-3",
          "type": "output",
          "title": "读程序：最值与总和",
          "points": 10,
          "desc": "写出下面程序的运行结果（两行）。",
          "snippet": "a = [5, 2, 8]\nprint(max(a) - min(a))\nprint(sum(a))"
        },
        {
          "id": "w11-4",
          "type": "fill",
          "title": "补全排序函数",
          "points": 10,
          "desc": "程序要输出 `[1, 2, 3]`，请补全 `____` 处的函数名（要求返回新列表）。",
          "snippet": "a = [3, 1, 2]\na = ____(a)\nprint(a)"
        },
        {
          "id": "w11-5",
          "type": "code",
          "title": "从小到大排序",
          "points": 20,
          "desc": "第一行输入整数 n，第二行输入 n 个整数，按从小到大的顺序输出（空格分隔）。",
          "snippet": "输入：\n5\n5 3 1 4 2\n输出：1 2 3 4 5",
          "starter": "n = int(input())\na = list(map(int, input().split()))\n",
          "tests": [
            {
              "in": "5\n5 3 1 4 2"
            },
            {
              "in": "3\n9 9 1"
            }
          ]
        },
        {
          "id": "w11-6",
          "type": "code",
          "title": "查找元素位置",
          "points": 20,
          "desc": "第一行输入整数 n，第二行输入 n 个整数，第三行输入一个目标值。\n输出目标值第一次出现的下标（从 0 开始），找不到输出 -1。",
          "snippet": "输入：\n5\n10 20 30 40 50\n30\n输出：2",
          "starter": "n = int(input())\na = list(map(int, input().split()))\nt = int(input())\n",
          "tests": [
            {
              "in": "5\n10 20 30 40 50\n30"
            },
            {
              "in": "3\n1 2 3\n9"
            },
            {
              "in": "4\n7 7 8 9\n7"
            }
          ]
        },
        {
          "id": "w11-a1",
          "type": "code",
          "title": "第二大的数",
          "points": 30,
          "desc": "第一行输入整数 n（n ≥ 2），第二行输入 n 个整数，输出第二大的数（相同的数算同一个名次）。",
          "adv": true,
          "snippet": "输入：\n5\n1 3 9 9 2\n输出：3",
          "starter": "n = int(input())\na = list(map(int, input().split()))\n",
          "tests": [
            {
              "in": "5\n1 3 9 9 2"
            },
            {
              "in": "3\n5 5 1"
            },
            {
              "in": "2\n4 8"
            }
          ]
        },
        {
          "id": "w11-a2",
          "type": "code",
          "title": "成绩统计",
          "points": 30,
          "desc": "第一行输入整数 n，第二行输入 n 个 0~100 的整数成绩。\n第一行输出最高分，第二行输出最低分，第三行输出平均分（保留两位小数）。",
          "adv": true,
          "snippet": "输入：\n4\n80 90 70 100\n输出：\n100\n70\n85.00",
          "starter": "n = int(input())\na = list(map(int, input().split()))\n",
          "tests": [
            {
              "in": "4\n80 90 70 100"
            },
            {
              "in": "3\n60 60 61"
            }
          ]
        }
      ]
    },
    {
      "id": 12,
      "title": "字符串",
      "topic": "下标、切片与常用方法",
      "exam": false,
      "knowledge": [
        "字符串是字符的序列，下标同样从 0 开始",
        "s[a:b] 切片，包含 a 不包含 b",
        "s[::-1] 可以得到反序字符串",
        "len(s) 求长度，s.upper() 变大写",
        "s.count(x) 统计 x 出现的次数"
      ],
      "problems": [
        {
          "id": "w12-1",
          "type": "choice",
          "title": "字符串取字符",
          "points": 10,
          "desc": "`\"Python\"[1]` 的值是什么？",
          "options": [
            "y",
            "P",
            "Py",
            "o"
          ]
        },
        {
          "id": "w12-2",
          "type": "judge",
          "title": "字符串可以用 + 拼接",
          "points": 10,
          "desc": "`\"Py\" + \"thon\"` 的结果是 `\"Python\"`。"
        },
        {
          "id": "w12-3",
          "type": "output",
          "title": "读程序：切片与长度",
          "points": 10,
          "desc": "写出下面程序的运行结果（两行）。",
          "snippet": "s = \"abcdef\"\nprint(s[1:4])\nprint(len(s))"
        },
        {
          "id": "w12-4",
          "type": "fill",
          "title": "补全转大写方法",
          "points": 10,
          "desc": "输入 abc 时程序要输出 ABC，请补全 `____` 处的方法名。",
          "snippet": "s = input()\nprint(s.____())"
        },
        {
          "id": "w12-5",
          "type": "code",
          "title": "字符串长度",
          "points": 20,
          "desc": "输入一行字符串（可能含空格），输出它的长度。",
          "snippet": "输入：hello\n输出：5",
          "starter": "s = input()\n",
          "tests": [
            {
              "in": "hello"
            },
            {
              "in": "Python 3"
            },
            {
              "in": "你好"
            }
          ]
        },
        {
          "id": "w12-6",
          "type": "code",
          "title": "全部变大写",
          "points": 20,
          "desc": "输入一行字符串，输出它的大写形式。",
          "snippet": "输入：abc\n输出：ABC",
          "starter": "s = input()\n",
          "tests": [
            {
              "in": "abc"
            },
            {
              "in": "Python 3"
            }
          ]
        },
        {
          "id": "w12-a1",
          "type": "code",
          "title": "回文字符串",
          "points": 30,
          "desc": "输入一行字符串，如果正着读和反着读相同（回文）输出「是」，否则输出「不是」。",
          "adv": true,
          "snippet": "输入：abcba\n输出：是",
          "starter": "s = input()\n",
          "tests": [
            {
              "in": "abcba"
            },
            {
              "in": "abc"
            },
            {
              "in": "a"
            }
          ]
        },
        {
          "id": "w12-a2",
          "type": "code",
          "title": "统计数字字符",
          "points": 30,
          "desc": "输入一行字符串，输出其中数字字符（0~9）的个数。",
          "adv": true,
          "snippet": "输入：a1b2c3\n输出：3",
          "starter": "s = input()\n",
          "tests": [
            {
              "in": "a1b2c3"
            },
            {
              "in": "abc"
            },
            {
              "in": "2026年"
            }
          ]
        }
      ]
    },
    {
      "id": 13,
      "title": "函数",
      "topic": "def、return 与递归",
      "exam": false,
      "knowledge": [
        "用 def 定义函数，把一段代码封装起来",
        "参数让函数可以处理不同的数据",
        "return 把结果返回给调用处",
        "没有 return 的函数返回 None",
        "函数自己调用自己叫递归，一定要有结束条件"
      ],
      "problems": [
        {
          "id": "w13-1",
          "type": "choice",
          "title": "返回结果的关键字",
          "points": 10,
          "desc": "函数要把计算结果交回调用处，使用哪个关键字？",
          "options": [
            "return",
            "print",
            "def",
            "break"
          ]
        },
        {
          "id": "w13-2",
          "type": "judge",
          "title": "没有 return 的返回值",
          "points": 10,
          "desc": "一个函数如果没有写 return，它默认返回 None。"
        },
        {
          "id": "w13-3",
          "type": "output",
          "title": "读程序：函数调用",
          "points": 10,
          "desc": "写出下面程序的运行结果。",
          "snippet": "def f(x):\n    return x * x\nprint(f(3) + f(4))"
        },
        {
          "id": "w13-4",
          "type": "fill",
          "title": "补全返回值",
          "points": 10,
          "desc": "程序要输出 5，请补全 `____` 处的关键字。",
          "snippet": "def add(a, b):\n    ____ a + b\nprint(add(2, 3))"
        },
        {
          "id": "w13-5",
          "type": "code",
          "title": "用函数求和",
          "points": 20,
          "desc": "定义函数 sum_to(n)，返回 1 + 2 + … + n；输入一个正整数 n，输出 sum_to(n) 的结果。",
          "snippet": "输入：5\n输出：15",
          "starter": "def sum_to(n):\n    # 补全函数\n\nn = int(input())\nprint(sum_to(n))\n",
          "tests": [
            {
              "in": "5"
            },
            {
              "in": "1"
            },
            {
              "in": "100"
            }
          ]
        },
        {
          "id": "w13-6",
          "type": "code",
          "title": "素数判断",
          "points": 20,
          "desc": "输入一个整数，是素数输出「素数」，否则输出「不是素数」。\n（素数：大于 1 且只能被 1 和自身整除的数）",
          "snippet": "输入：7\n输出：素数",
          "starter": "def is_prime(n):\n    # 补全判断\n\nn = int(input())\nif is_prime(n):\n    print(\"素数\")\nelse:\n    print(\"不是素数\")\n",
          "tests": [
            {
              "in": "7"
            },
            {
              "in": "9"
            },
            {
              "in": "1"
            },
            {
              "in": "2"
            }
          ]
        },
        {
          "id": "w13-a1",
          "type": "code",
          "title": "递归求斐波那契",
          "points": 30,
          "desc": "斐波那契数列：1, 1, 2, 3, 5, 8, …，第 n 项等于前两项之和。\n输入 n（1 ≤ n ≤ 20），输出第 n 项（要求用递归函数实现）。",
          "adv": true,
          "snippet": "输入：10\n输出：55",
          "starter": "def fib(n):\n    # 补全递归\n\nprint(fib(int(input())))\n",
          "tests": [
            {
              "in": "10"
            },
            {
              "in": "1"
            },
            {
              "in": "20"
            }
          ]
        },
        {
          "id": "w13-a2",
          "type": "code",
          "title": "递归求阶乘",
          "points": 30,
          "desc": "输入一个正整数 n（n ≤ 12），用递归函数输出 n!。",
          "adv": true,
          "snippet": "输入：5\n输出：120",
          "starter": "def fact(n):\n    # 补全递归\n\nprint(fact(int(input())))\n",
          "tests": [
            {
              "in": "5"
            },
            {
              "in": "1"
            },
            {
              "in": "10"
            }
          ]
        }
      ]
    },
    {
      "id": 14,
      "title": "字典与综合应用",
      "topic": "键值对、get 与频次统计",
      "exam": false,
      "knowledge": [
        "字典用 {键: 值} 存放成对的数据",
        "d[键] 取值，d[键] = 值 添加或修改",
        "len(d) 得到键值对的个数",
        "d.get(键, 默认值) 取值，键不存在时返回默认值",
        "统计频次常用：d[x] = d.get(x, 0) + 1"
      ],
      "problems": [
        {
          "id": "w14-1",
          "type": "choice",
          "title": "字典取值",
          "points": 10,
          "desc": "已知 `d = {\"a\": 1, \"b\": 2}`，那么 `d[\"a\"]` 的值是多少？",
          "options": [
            "1",
            "2",
            "a",
            "键错误"
          ]
        },
        {
          "id": "w14-2",
          "type": "judge",
          "title": "字典的键",
          "points": 10,
          "desc": "同一个字典中，键是唯一的，不会出现两个相同的键。"
        },
        {
          "id": "w14-3",
          "type": "output",
          "title": "读程序：增与查",
          "points": 10,
          "desc": "写出下面程序的运行结果（两行）。",
          "snippet": "d = {\"语文\": 90, \"数学\": 95}\nd[\"英语\"] = 88\nprint(len(d))\nprint(d[\"数学\"])"
        },
        {
          "id": "w14-4",
          "type": "fill",
          "title": "补全安全取值",
          "points": 10,
          "desc": "程序要输出 0（键 \"c\" 不存在时用默认值 0），请补全 `____` 处的方法名。",
          "snippet": "d = {\"a\": 1, \"b\": 2}\nprint(d.____(\"c\", 0))"
        },
        {
          "id": "w14-5",
          "type": "code",
          "title": "统计字母出现次数",
          "points": 20,
          "desc": "输入一行只含小写字母的字符串，统计每个字母出现的次数，按字母顺序输出，每行「字母 次数」。",
          "snippet": "输入：banana\n输出：\na 3\nb 1\nn 2",
          "starter": "s = input()\nd = {}\n",
          "tests": [
            {
              "in": "banana"
            },
            {
              "in": "apple"
            }
          ]
        },
        {
          "id": "w14-6",
          "type": "code",
          "title": "成绩查询",
          "points": 20,
          "desc": "第一行输入整数 n，接下来 n 行每行是「姓名 成绩」，最后一行输入要查询的姓名，输出他的成绩。\n保证查询的姓名一定存在。",
          "snippet": "输入：\n3\n小明 90\n小红 85\n小刚 78\n小红\n输出：85",
          "starter": "n = int(input())\nd = {}\n",
          "tests": [
            {
              "in": "3\n小明 90\n小红 85\n小刚 78\n小红"
            },
            {
              "in": "2\na 60\nb 70\na"
            }
          ]
        },
        {
          "id": "w14-a1",
          "type": "code",
          "title": "出现最多的单词",
          "points": 30,
          "desc": "输入一行用空格分隔的英文单词，输出出现次数最多的单词（数据保证答案唯一）。",
          "adv": true,
          "snippet": "输入：a b a c a\n输出：a",
          "starter": "words = input().split()\nd = {}\n",
          "tests": [
            {
              "in": "a b a c a"
            },
            {
              "in": "cat dog dog"
            }
          ]
        },
        {
          "id": "w14-a2",
          "type": "code",
          "title": "重复出现的单词",
          "points": 30,
          "desc": "输入一行用空格分隔的英文单词，按字母顺序输出出现次数不少于 2 次的单词，每行一个。",
          "adv": true,
          "snippet": "输入：b a b c a\n输出：\na\nb",
          "starter": "words = input().split()\nd = {}\n",
          "tests": [
            {
              "in": "b a b c a"
            },
            {
              "in": "one two three"
            }
          ]
        }
      ]
    },
    {
      "id": 15,
      "title": "综合项目",
      "topic": "完数、计算器与图形",
      "exam": false,
      "knowledge": [
        "把题目拆成「输入—处理—输出」三步",
        "判断因数用 n % i == 0",
        "完数：所有真因数之和等于它本身",
        "多个 elif 可以搭出简易计算器",
        "图形题先找行号与空格、星号数量的规律"
      ],
      "problems": [
        {
          "id": "w15-1",
          "type": "choice",
          "title": "判断因数",
          "points": 10,
          "desc": "要判断整数 i 是不是 n 的因数，正确的条件是什么？",
          "options": [
            "n % i == 0",
            "n // i == 0",
            "i % n == 0",
            "n % i == 1"
          ]
        },
        {
          "id": "w15-2",
          "type": "judge",
          "title": "完数的定义",
          "points": 10,
          "desc": "如果一个数所有真因数（不包括它本身）之和等于它本身，这个数就叫完数。"
        },
        {
          "id": "w15-3",
          "type": "output",
          "title": "读程序：真因数之和",
          "points": 10,
          "desc": "写出下面程序的运行结果。",
          "snippet": "def f(n):\n    s = 0\n    for i in range(1, n):\n        if n % i == 0:\n            s += i\n    return s\nprint(f(6))"
        },
        {
          "id": "w15-4",
          "type": "fill",
          "title": "补全计算器分支",
          "points": 10,
          "desc": "这是一个支持 + 和 - 的简易计算器，请补全 `____` 处的关键字。",
          "snippet": "a = int(input())\nb = int(input())\nop = input()\nif op == \"+\":\n    print(a + b)\n____ op == \"-\":\n    print(a - b)\nelse:\n    print(\"不支持\")"
        },
        {
          "id": "w15-5",
          "type": "code",
          "title": "找出 1~500 的完数",
          "points": 20,
          "desc": "输出 1 到 500 之间所有的完数，每行一个。",
          "snippet": "6\n28\n496",
          "starter": "# 遍历 2 到 500\n",
          "tests": [
            {
              "in": ""
            }
          ]
        },
        {
          "id": "w15-6",
          "type": "code",
          "title": "简易计算器",
          "points": 20,
          "desc": "分三行输入：整数 a、整数 b、一个运算符（+ - * / 之一）。输出运算结果（除法用 /）。",
          "snippet": "输入：\n6\n3\n*\n输出：18",
          "starter": "a = int(input())\nb = int(input())\nop = input()\n",
          "tests": [
            {
              "in": "3\n5\n+"
            },
            {
              "in": "10\n4\n-"
            },
            {
              "in": "6\n3\n*"
            },
            {
              "in": "7\n2\n/"
            }
          ]
        },
        {
          "id": "w15-a1",
          "type": "code",
          "title": "输出 n 以内的素数",
          "points": 30,
          "desc": "输入一个正整数 n（n ≥ 2），输出 2 到 n 之间的所有素数，每行一个。\n建议先写一个判断素数的函数。",
          "adv": true,
          "snippet": "输入：20\n输出：\n2\n3\n5\n7\n11\n13\n17\n19",
          "starter": "def is_prime(n):\n    # 补全判断\n\nn = int(input())\n",
          "tests": [
            {
              "in": "20"
            },
            {
              "in": "2"
            },
            {
              "in": "30"
            }
          ]
        },
        {
          "id": "w15-a2",
          "type": "code",
          "title": "菱形图案",
          "points": 30,
          "desc": "输入一个正整数 n，输出一个菱形：上半部分是 n 行居中的星号塔（第 i 行 n-i 个空格、2*i-1 个星号），下半部分是 n-1 行倒过来。",
          "adv": true,
          "snippet": "输入：3\n输出：\n  *\n ***\n*****\n ***\n  *",
          "starter": "n = int(input())\n",
          "tests": [
            {
              "in": "3"
            },
            {
              "in": "1"
            },
            {
              "in": "4"
            }
          ]
        }
      ]
    },
    {
      "id": 16,
      "title": "期末测评",
      "topic": "第 1~15 周综合",
      "exam": true,
      "knowledge": [
        "输入输出与类型转换",
        "分支与循环的组合使用",
        "列表的遍历、排序与最值",
        "字符串的下标、切片与常用方法",
        "函数的定义、return 与字典的键值对"
      ],
      "problems": [
        {
          "id": "w16-1",
          "type": "choice",
          "title": "表达式求值",
          "points": 10,
          "desc": "`len(\"abc\") + 2` 的值是多少？",
          "options": [
            "5",
            "3",
            "abc2",
            "32"
          ]
        },
        {
          "id": "w16-2",
          "type": "choice",
          "title": "负下标",
          "points": 10,
          "desc": "`[1, 2, 3][-1]` 的值是多少？",
          "options": [
            "3",
            "1",
            "2",
            "报错"
          ]
        },
        {
          "id": "w16-3",
          "type": "judge",
          "title": "return 的作用",
          "points": 10,
          "desc": "函数中的 return 既返回结果，也会立即结束函数的执行。"
        },
        {
          "id": "w16-4",
          "type": "judge",
          "title": "字典的键",
          "points": 10,
          "desc": "列表可以作为字典的键。"
        },
        {
          "id": "w16-5",
          "type": "output",
          "title": "读程序：排序后取元素",
          "points": 10,
          "desc": "写出下面程序的运行结果。",
          "snippet": "a = [4, 2, 6]\na.sort()\nprint(a[1] + a[2])"
        },
        {
          "id": "w16-6",
          "type": "output",
          "title": "读程序：统计字符",
          "points": 10,
          "desc": "写出下面程序的运行结果。",
          "snippet": "s = \"hello\"\nprint(s.count(\"l\"))"
        },
        {
          "id": "w16-7",
          "type": "code",
          "title": "最大值与最小值",
          "points": 20,
          "desc": "第一行输入整数 n，第二行输入 n 个整数，一行输出最大值和最小值（空格分隔）。",
          "snippet": "输入：\n5\n3 9 1 7 5\n输出：9 1",
          "starter": "n = int(input())\na = list(map(int, input().split()))\n",
          "tests": [
            {
              "in": "5\n3 9 1 7 5"
            },
            {
              "in": "3\n-2 -8 0"
            }
          ]
        },
        {
          "id": "w16-8",
          "type": "code",
          "title": "字符串反序",
          "points": 20,
          "desc": "输入一行字符串，输出它的反序。",
          "snippet": "输入：hello\n输出：olleh",
          "starter": "s = input()\n",
          "tests": [
            {
              "in": "hello"
            },
            {
              "in": "Python"
            },
            {
              "in": "a"
            }
          ]
        }
      ]
    }
  ]
};
