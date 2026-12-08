module.exports = {
  id: 6,
  title: 'for 循环与 range',
  topic: '重复执行与累加',
  knowledge: [
    'for 循环让一段代码重复执行',
    'range(n) 产生 0 到 n-1 的整数',
    'range(a, b) 产生 a 到 b-1 的整数',
    'range(a, b, 2) 可以指定步长',
    '循环前把累加变量设为 0，循环里不断累加'
  ],
  problems: [
    {
      id: 'w6-1', type: 'choice', title: 'range 产生哪些数', points: 10,
      desc: '`range(1, 5)` 会产生哪些整数？',
      options: ['1, 2, 3, 4', '1, 2, 3, 4, 5', '0, 1, 2, 3, 4', '2, 3, 4'],
      answer: 0,
      analysis: 'range(a, b) 从 a 开始，到 b 之前结束，不包含 b。'
    },
    {
      id: 'w6-2', type: 'judge', title: 'for i in range(5)', points: 10,
      desc: '`for i in range(5):` 中，i 依次取 0、1、2、3、4。',
      answer: true,
      analysis: '只写一个参数时从 0 开始，到 5 之前结束，所以是 0 到 4。'
    },
    {
      id: 'w6-3', type: 'output', title: '读程序：累加', points: 10,
      desc: '写出下面程序的运行结果。',
      snippet: 's = 0\nfor i in range(1, 6):\n    s = s + i\nprint(s)',
      answer: '15',
      analysis: 's 依次加上 1、2、3、4、5，结果是 15。'
    },
    {
      id: 'w6-4', type: 'fill', title: '补全循环范围', points: 10,
      desc: '程序要输出 1 到 10，请补全 `____` 处的函数名。',
      snippet: 'for i in ____(1, 11):\n    print(i)',
      answer: ['range'],
      analysis: 'range(1, 11) 产生 1 到 10。'
    },
    {
      id: 'w6-5', type: 'code', title: '1 到 n 求和', points: 20,
      desc: '输入一个正整数 n，输出 1 + 2 + … + n 的结果。',
      snippet: '输入：5\n输出：15',
      starter: 'n = int(input())\ns = 0\n',
      solution: 'n = int(input())\ns = 0\nfor i in range(1, n + 1):\n    s = s + i\nprint(s)',
      tests: [{ in: '5' }, { in: '100' }, { in: '1' }],
      analysis: '循环变量 i 依次取 1 到 n，每次把 i 加到 s 上。'
    },
    {
      id: 'w6-6', type: 'code', title: 'n 的阶乘', points: 20,
      desc: '输入一个正整数 n，输出 n!（即 1 × 2 × … × n）。',
      snippet: '输入：5\n输出：120',
      starter: 'n = int(input())\nr = 1\n',
      solution: 'n = int(input())\nr = 1\nfor i in range(1, n + 1):\n    r = r * i\nprint(r)',
      tests: [{ in: '5' }, { in: '1' }, { in: '10' }],
      analysis: '累乘的初值要设为 1（不能设 0），循环中每次乘以 i。'
    },
    {
      id: 'w6-a1', type: 'code', adv: true, title: '1 到 n 的偶数和', points: 30,
      desc: '输入一个正整数 n，输出 1 到 n 之间所有偶数的和。',
      snippet: '输入：10\n输出：30',
      starter: 'n = int(input())\ns = 0\n',
      solution: 'n = int(input())\ns = 0\nfor i in range(1, n + 1):\n    if i % 2 == 0:\n        s = s + i\nprint(s)',
      tests: [{ in: '10' }, { in: '7' }, { in: '1' }],
      analysis: '在循环里用 if i % 2 == 0 判断偶数，成立才累加。也可以 range(2, n + 1, 2)。'
    },
    {
      id: 'w6-a2', type: 'code', adv: true, title: '平方和', points: 30,
      desc: '输入一个正整数 n，输出 1² + 2² + … + n²。',
      snippet: '输入：3\n输出：14',
      starter: 'n = int(input())\ns = 0\n',
      solution: 'n = int(input())\ns = 0\nfor i in range(1, n + 1):\n    s = s + i * i\nprint(s)',
      tests: [{ in: '3' }, { in: '10' }, { in: '1' }],
      analysis: '把每次累加的内容从 i 换成 i * i 即可，1 + 4 + 9 = 14。'
    }
  ]
};
