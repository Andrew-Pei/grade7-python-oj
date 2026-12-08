module.exports = {
  id: 4,
  title: '分支结构',
  topic: 'if / else 与条件判断',
  knowledge: [
    'if 后面的条件成立才执行缩进的语句',
    'else 处理条件不成立的情况',
    '条件是能判断真假（True / False）的表达式',
    '比较运算符：> < >= <= == !=',
    '代码块靠缩进表示，一般缩进 4 个空格'
  ],
  problems: [
    {
      id: 'w4-1', type: 'choice', title: '判断偶数', points: 10,
      desc: '要判断整数 a 是偶数，下面哪个条件正确？',
      options: ['a % 2 == 0', 'a // 2 == 0', 'a % 2 = 0', 'a / 2 == 0'],
      answer: 0,
      analysis: '偶数除以 2 余数为 0，所以用 a % 2 == 0；比较相等要用 == 而不是 =。'
    },
    {
      id: 'w4-2', type: 'judge', title: '缩进表示代码块', points: 10,
      desc: 'if 条件成立时要执行的多条语句，必须保持相同的缩进。',
      answer: true,
      analysis: 'Python 用缩进来划分代码块，同一代码块的语句缩进必须一致。'
    },
    {
      id: 'w4-3', type: 'output', title: '读程序：if 与 else', points: 10,
      desc: '写出下面程序的运行结果。',
      snippet: 'x = 7\nif x > 5:\n    print("大")\nelse:\n    print("小")',
      answer: '大',
      analysis: '7 > 5 成立，执行 if 下面的 print("大")，else 部分不执行。'
    },
    {
      id: 'w4-4', type: 'fill', title: '补全判断条件', points: 10,
      desc: '输入 5 输出「正数」，输入 -3 输出「不是正数」，请补全 `____` 处的运算符。',
      snippet: 'n = int(input())\nif n ____ 0:\n    print("正数")\nelse:\n    print("不是正数")',
      answer: ['>'],
      analysis: '正数大于 0，所以条件是 n > 0。'
    },
    {
      id: 'w4-5', type: 'code', title: '及格判断', points: 20,
      desc: '输入一个整数成绩，大于等于 60 输出「及格」，否则输出「不及格」。',
      snippet: '输入：75\n输出：及格',
      starter: 's = int(input())\n',
      solution: 's = int(input())\nif s >= 60:\n    print("及格")\nelse:\n    print("不及格")',
      tests: [{ in: '75' }, { in: '59' }, { in: '60' }],
      analysis: '条件是 s >= 60，成立输出「及格」，不成立走 else。'
    },
    {
      id: 'w4-6', type: 'code', title: '求绝对值', points: 20,
      desc: '输入一个整数，输出它的绝对值（负数变正数，其他不变）。',
      snippet: '输入：-5\n输出：5',
      starter: 'n = int(input())\n',
      solution: 'n = int(input())\nif n < 0:\n    n = -n\nprint(n)',
      tests: [{ in: '-5' }, { in: '3' }, { in: '0' }],
      analysis: '如果 n 小于 0，就把它变成 -n，再统一输出。'
    },
    {
      id: 'w4-a1', type: 'code', adv: true, title: '三个数中的最大数', points: 30,
      desc: '一行输入三个整数，输出其中最大的一个。',
      snippet: '输入：3 7 5\n输出：7',
      starter: 'a, b, c = map(int, input().split())\n',
      solution: 'a, b, c = map(int, input().split())\nm = a\nif b > m:\n    m = b\nif c > m:\n    m = c\nprint(m)',
      tests: [{ in: '3 7 5' }, { in: '10 2 8' }, { in: '4 4 4' }],
      analysis: '先假设 a 最大，再依次和 b、c 比较，发现更大的就更新 m。'
    },
    {
      id: 'w4-a2', type: 'code', adv: true, title: '三个数从大到小', points: 30,
      desc: '一行输入三个整数，按从大到小的顺序输出（空格分隔）。',
      snippet: '输入：3 1 2\n输出：3 2 1',
      starter: 'a, b, c = map(int, input().split())\n',
      solution: 'a, b, c = map(int, input().split())\nif a < b:\n    a, b = b, a\nif b < c:\n    b, c = c, b\nif a < b:\n    a, b = b, a\nprint(a, b, c)',
      tests: [{ in: '3 1 2' }, { in: '5 5 1' }, { in: '7 8 9' }],
      analysis: '像冒泡一样两两比较、交换，三轮之后就是 a ≥ b ≥ c。'
    }
  ]
};
