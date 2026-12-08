module.exports = {
  id: 8,
  title: '期中测评',
  topic: '第 1~7 周综合',
  exam: true,
  knowledge: [
    '输出、变量、输入与类型转换',
    '算术运算：// % ** 与 /',
    'if / elif / else 分支',
    'for 与 while 循环',
    '读程序时要一步一步跟踪变量的值'
  ],
  problems: [
    {
      id: 'w8-1', type: 'choice', title: '合法的变量名', points: 10,
      desc: '下面哪个是合法的 Python 变量名？',
      options: ['score1', '1score', 'my score', 'for'],
      answer: 0,
      analysis: '变量名不能以数字开头、不能含空格、不能使用关键字；score1 合法。'
    },
    {
      id: 'w8-2', type: 'choice', title: '运算顺序', points: 10,
      desc: '`9 // 2 * 2` 的结果是多少？',
      options: ['8', '9', '4', '8.0'],
      answer: 0,
      analysis: '// 和 * 优先级相同，从左往右算：9 // 2 得 4，再乘 2 得 8。'
    },
    {
      id: 'w8-3', type: 'judge', title: '等号的含义', points: 10,
      desc: '在 Python 中，`=` 用来判断两个值是否相等。',
      answer: false,
      analysis: '= 是赋值，比较两个值是否相等要用 ==。'
    },
    {
      id: 'w8-4', type: 'judge', title: '代码块与缩进', points: 10,
      desc: 'if 或 for 下面的代码块，通过缩进来表示它属于这个结构。',
      answer: true,
      analysis: 'Python 靠缩进划分代码块，缩进错了程序含义就变了。'
    },
    {
      id: 'w8-5', type: 'output', title: '读程序：表达式计算', points: 10,
      desc: '写出下面程序的运行结果。',
      snippet: 'x = 3\ny = 4\nprint(x * y - x)',
      answer: '9',
      analysis: '3 × 4 = 12，再减 3 等于 9。'
    },
    {
      id: 'w8-6', type: 'output', title: '读程序：步长循环', points: 10,
      desc: '写出下面程序的运行结果。',
      snippet: 's = 0\nfor i in range(1, 10, 2):\n    s += i\nprint(s)',
      answer: '25',
      analysis: 'range(1, 10, 2) 产生 1、3、5、7、9，相加等于 25。'
    },
    {
      id: 'w8-7', type: 'code', title: '是不是 3 的倍数', points: 20,
      desc: '输入一个整数，是 3 的倍数输出「是」，否则输出「否」。',
      snippet: '输入：9\n输出：是',
      starter: 'n = int(input())\n',
      solution: 'n = int(input())\nif n % 3 == 0:\n    print("是")\nelse:\n    print("否")',
      tests: [{ in: '9' }, { in: '10' }, { in: '0' }],
      analysis: 'n % 3 == 0 表示 n 能被 3 整除。'
    },
    {
      id: 'w8-8', type: 'code', title: '1 到 n 的奇数和', points: 20,
      desc: '输入一个正整数 n，输出 1 到 n 之间所有奇数的和。',
      snippet: '输入：10\n输出：25',
      starter: 'n = int(input())\ns = 0\n',
      solution: 'n = int(input())\ns = 0\nfor i in range(1, n + 1):\n    if i % 2 == 1:\n        s = s + i\nprint(s)',
      tests: [{ in: '10' }, { in: '7' }, { in: '1' }],
      analysis: '在循环里判断 i % 2 == 1，成立才累加。'
    }
  ]
};
