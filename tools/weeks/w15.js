module.exports = {
  id: 15,
  title: '综合项目',
  topic: '完数、计算器与图形',
  knowledge: [
    '把题目拆成「输入—处理—输出」三步',
    '判断因数用 n % i == 0',
    '完数：所有真因数之和等于它本身',
    '多个 elif 可以搭出简易计算器',
    '图形题先找行号与空格、星号数量的规律'
  ],
  problems: [
    {
      id: 'w15-1', type: 'choice', title: '判断因数', points: 10,
      desc: '要判断整数 i 是不是 n 的因数，正确的条件是什么？',
      options: ['n % i == 0', 'n // i == 0', 'i % n == 0', 'n % i == 1'],
      answer: 0,
      analysis: 'n 能被 i 整除（余数为 0），i 就是 n 的因数。'
    },
    {
      id: 'w15-2', type: 'judge', title: '完数的定义', points: 10,
      desc: '如果一个数所有真因数（不包括它本身）之和等于它本身，这个数就叫完数。',
      answer: true,
      analysis: '例如 6 的真因数是 1、2、3，和为 6，所以 6 是完数。'
    },
    {
      id: 'w15-3', type: 'output', title: '读程序：真因数之和', points: 10,
      desc: '写出下面程序的运行结果。',
      snippet: 'def f(n):\n    s = 0\n    for i in range(1, n):\n        if n % i == 0:\n            s += i\n    return s\nprint(f(6))',
      answer: '6',
      analysis: '6 的真因数是 1、2、3，相加得 6。'
    },
    {
      id: 'w15-4', type: 'fill', title: '补全计算器分支', points: 10,
      desc: '这是一个支持 + 和 - 的简易计算器，请补全 `____` 处的关键字。',
      snippet: 'a = int(input())\nb = int(input())\nop = input()\nif op == "+":\n    print(a + b)\n____ op == "-":\n    print(a - b)\nelse:\n    print("不支持")',
      answer: ['elif'],
      analysis: '同一层再判断另一种情况要用 elif。'
    },
    {
      id: 'w15-5', type: 'code', title: '找出 1~500 的完数', points: 20,
      desc: '输出 1 到 500 之间所有的完数，每行一个。',
      snippet: '6\n28\n496',
      starter: '# 遍历 2 到 500\n',
      solution: 'for n in range(2, 501):\n    s = 0\n    for i in range(1, n):\n        if n % i == 0:\n            s = s + i\n    if s == n:\n        print(n)',
      tests: [{ in: '' }],
      analysis: '外层遍历每个数，内层求它的真因数之和，相等就输出。'
    },
    {
      id: 'w15-6', type: 'code', title: '简易计算器', points: 20,
      desc: '分三行输入：整数 a、整数 b、一个运算符（+ - * / 之一）。输出运算结果（除法用 /）。',
      snippet: '输入：\n6\n3\n*\n输出：18',
      starter: 'a = int(input())\nb = int(input())\nop = input()\n',
      solution: 'a = int(input())\nb = int(input())\nop = input()\nif op == "+":\n    print(a + b)\nelif op == "-":\n    print(a - b)\nelif op == "*":\n    print(a * b)\nelif op == "/":\n    print(a / b)',
      tests: [{ in: '3\n5\n+' }, { in: '10\n4\n-' }, { in: '6\n3\n*' }, { in: '7\n2\n/' }],
      analysis: '依次用 elif 判断运算符，注意运算符要用字符串比较。'
    },
    {
      id: 'w15-a1', type: 'code', adv: true, title: '输出 n 以内的素数', points: 30,
      desc: '输入一个正整数 n（n ≥ 2），输出 2 到 n 之间的所有素数，每行一个。\n建议先写一个判断素数的函数。',
      snippet: '输入：20\n输出：\n2\n3\n5\n7\n11\n13\n17\n19',
      starter: 'def is_prime(n):\n    # 补全判断\n\nn = int(input())\n',
      solution: 'def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, n):\n        if n % i == 0:\n            return False\n    return True\n\nn = int(input())\nfor i in range(2, n + 1):\n    if is_prime(i):\n        print(i)',
      tests: [{ in: '20' }, { in: '2' }, { in: '30' }],
      analysis: '复用素数判断函数，再在外层循环里逐个筛选并输出。'
    },
    {
      id: 'w15-a2', type: 'code', adv: true, title: '菱形图案', points: 30,
      desc: '输入一个正整数 n，输出一个菱形：上半部分是 n 行居中的星号塔（第 i 行 n-i 个空格、2*i-1 个星号），下半部分是 n-1 行倒过来。',
      snippet: '输入：3\n输出：\n  *\n ***\n*****\n ***\n  *',
      starter: 'n = int(input())\n',
      solution: 'n = int(input())\nfor i in range(1, n + 1):\n    print(" " * (n - i) + "*" * (2 * i - 1))\nfor i in range(n - 1, 0, -1):\n    print(" " * (n - i) + "*" * (2 * i - 1))',
      tests: [{ in: '3' }, { in: '1' }, { in: '4' }],
      analysis: '上半段 n 行从小到大，下半段用 range(n-1, 0, -1) 倒着来。'
    }
  ]
};
