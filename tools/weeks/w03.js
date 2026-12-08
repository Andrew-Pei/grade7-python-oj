module.exports = {
  id: 3,
  title: '运算与表达式',
  topic: '整除、取余、乘方与类型转换',
  knowledge: [
    '+ - * / 是四则运算，/ 的结果总是浮点数',
    '// 是整除，只要商的整数部分',
    '% 是取余，得到除法的余数',
    '** 是乘方，2 ** 3 等于 8',
    '秒数可以换算成时、分、秒'
  ],
  problems: [
    {
      id: 'w3-1', type: 'choice', title: '整除的结果', points: 10,
      desc: '`17 // 5` 的值是多少？',
      options: ['3', '3.4', '2', '4'],
      answer: 0,
      analysis: '17 ÷ 5 = 3 余 2，// 只取整数部分，所以是 3。'
    },
    {
      id: 'w3-2', type: 'judge', title: '除法的结果是浮点数', points: 10,
      desc: '在 Python 中，`10 / 2` 的结果是 5.0，类型是浮点数。',
      answer: true,
      analysis: '/ 是真正的除法，即使能整除，结果也是浮点数 5.0。'
    },
    {
      id: 'w3-3', type: 'output', title: '读程序：三种运算符', points: 10,
      desc: '写出下面程序的运行结果（三行）。',
      snippet: 'print(17 % 5)\nprint(2 ** 3)\nprint(7 / 2)',
      answer: '2\n8\n3.5',
      analysis: '17 % 5 是余数 2，2 ** 3 是 8，7 / 2 是浮点数 3.5。'
    },
    {
      id: 'w3-4', type: 'fill', title: '补全秒数换算', points: 10,
      desc: '程序要把 3661 秒换算成「1 小时 1 分钟」，请补全 `____` 处的运算符。',
      snippet: 's = 3661\nh = s // 3600\nm = s % 3600 ____ 60\nprint(h, m)',
      answer: ['//'],
      analysis: '先取出不足 1 小时的秒数 s % 3600，再整除 60 得到分钟数。'
    },
    {
      id: 'w3-5', type: 'code', title: '商和余数', points: 20,
      desc: '一行输入两个正整数 a、b，输出 a 除以 b 的商和余数（空格分隔）。\n例如输入「17 5」，输出「3 2」。',
      snippet: '输入：17 5\n输出：3 2',
      starter: 'a, b = map(int, input().split())\n',
      solution: 'a, b = map(int, input().split())\nprint(a // b, a % b)',
      tests: [{ in: '17 5' }, { in: '10 3' }, { in: '20 4' }],
      analysis: '商用 a // b，余数用 a % b，print 用逗号分隔两个表达式。'
    },
    {
      id: 'w3-6', type: 'code', title: '秒数换算', points: 20,
      desc: '输入一个整数表示总秒数，输出「小时 分钟 秒」（空格分隔）。\n例如输入 3661，输出「1 1 1」。',
      snippet: '输入：3661\n输出：1 1 1',
      starter: 's = int(input())\n',
      solution: 's = int(input())\nh = s // 3600\nm = s % 3600 // 60\nsec = s % 60\nprint(h, m, sec)',
      tests: [{ in: '3661' }, { in: '59' }, { in: '3600' }, { in: '7325' }],
      analysis: '小时数 = s // 3600；剩下的秒数对 3600 取余后再 // 60 得到分钟；最后的 s % 60 就是秒。'
    },
    {
      id: 'w3-a1', type: 'code', adv: true, title: '拆出三位数', points: 30,
      desc: '输入一个三位整数，依次输出它的百位、十位、个位，每行一个。\n例如输入 123，输出 1、2、3。',
      snippet: '输入：123\n输出：\n1\n2\n3',
      starter: 'n = int(input())\n',
      solution: 'n = int(input())\nprint(n // 100)\nprint(n // 10 % 10)\nprint(n % 10)',
      tests: [{ in: '123' }, { in: '907' }],
      analysis: '百位是 n // 100；十位可以先 n // 10 再 % 10；个位直接 n % 10。'
    },
    {
      id: 'w3-a2', type: 'code', adv: true, title: '四位数各位之和', points: 30,
      desc: '输入一个四位数，输出它各位数字之和。\n例如输入 1234，输出 10。',
      snippet: '输入：1234\n输出：10',
      starter: 'n = int(input())\n',
      solution: 'n = int(input())\ns = n // 1000 + n // 100 % 10 + n // 10 % 10 + n % 10\nprint(s)',
      tests: [{ in: '1234' }, { in: '2026' }],
      analysis: '依次用 // 和 % 取出千位、百位、十位、个位，再相加。'
    }
  ]
};
