module.exports = {
  id: 7,
  title: 'while 循环',
  topic: '条件循环、break 与 continue',
  knowledge: [
    'while 在条件成立时一直重复',
    '循环体里必须让条件有变化，否则会死循环',
    'break 立即结束整个循环',
    'continue 跳过本次循环剩下的语句，进入下一次',
    '不知道要循环多少次时，更适合用 while'
  ],
  problems: [
    {
      id: 'w7-1', type: 'choice', title: 'while 什么时候继续', points: 10,
      desc: 'while 循环在什么情况下会继续重复执行？',
      options: ['条件为真时继续', '条件为假时继续', '永远只执行一次', '至少执行两次'],
      answer: 0,
      analysis: 'while 每轮开始前判断条件，为 True 就执行循环体，为 False 就结束。'
    },
    {
      id: 'w7-2', type: 'judge', title: 'break 的作用', points: 10,
      desc: '`break` 会立即结束当前所在的整个循环。',
      answer: true,
      analysis: 'break 直接跳出循环，后面的循环体语句和剩余轮次都不再执行。'
    },
    {
      id: 'w7-3', type: 'output', title: '读程序：while 计数', points: 10,
      desc: '写出下面程序的运行结果（三行）。',
      snippet: 'i = 1\nwhile i <= 3:\n    print(i)\n    i = i + 1',
      answer: '1\n2\n3',
      analysis: 'i 从 1 开始，每次输出后加 1，到 4 时条件不成立，循环结束。'
    },
    {
      id: 'w7-4', type: 'fill', title: '补全循环条件', points: 10,
      desc: '程序要输出 0、1、2，请补全 `____` 处的运算符。',
      snippet: 'i = 0\nwhile i ____ 3:\n    print(i)\n    i = i + 1',
      answer: ['<'],
      analysis: 'i 取 0、1、2 时小于 3，循环执行；i 变成 3 时结束。'
    },
    {
      id: 'w7-5', type: 'code', title: '存钱翻倍', points: 20,
      desc: '现在有 100 元，每年翻一倍（乘 2）。问多少年后钱会超过 1000 元？输出这个年数。',
      snippet: '输出：4',
      starter: 'money = 100\nyear = 0\n',
      solution: 'money = 100\nyear = 0\nwhile money <= 1000:\n    money = money * 2\n    year = year + 1\nprint(year)',
      tests: [{ in: '' }],
      analysis: '只要钱还没超过 1000 就继续翻倍并数一年，100→200→400→800→1600，共 4 年。'
    },
    {
      id: 'w7-6', type: 'code', title: '各位数字之和', points: 20,
      desc: '输入一个正整数，输出它各位数字之和。\n例如输入 123，输出 6。',
      snippet: '输入：123\n输出：6',
      starter: 'n = int(input())\ns = 0\n',
      solution: 'n = int(input())\ns = 0\nwhile n > 0:\n    s = s + n % 10\n    n = n // 10\nprint(s)',
      tests: [{ in: '123' }, { in: '1000' }, { in: '9' }],
      analysis: 'n % 10 取出最后一位，n // 10 去掉最后一位，直到 n 变成 0。'
    },
    {
      id: 'w7-a1', type: 'code', adv: true, title: '最大公约数', points: 30,
      desc: '一行输入两个正整数，输出它们的最大公约数。\n提示：用辗转相除法，a、b 不断变成 b 和 a % b，直到 b 为 0。',
      snippet: '输入：12 18\n输出：6',
      starter: 'a, b = map(int, input().split())\n',
      solution: 'a, b = map(int, input().split())\nwhile b != 0:\n    a, b = b, a % b\nprint(a)',
      tests: [{ in: '12 18' }, { in: '17 5' }, { in: '100 75' }],
      analysis: 'a, b = b, a % b 一次完成两个更新，b 变成 0 时 a 就是最大公约数。'
    },
    {
      id: 'w7-a2', type: 'code', adv: true, title: '除以 2 直到奇数', points: 30,
      desc: '输入一个正整数，只要它是偶数就除以 2，直到变成奇数，输出最后的奇数。\n例如 48 → 24 → 12 → 6 → 3，输出 3。',
      snippet: '输入：48\n输出：3',
      starter: 'n = int(input())\n',
      solution: 'n = int(input())\nwhile n % 2 == 0:\n    n = n // 2\nprint(n)',
      tests: [{ in: '48' }, { in: '5' }, { in: '64' }],
      analysis: '循环条件是 n % 2 == 0，只有偶数才继续除以 2。'
    }
  ]
};
