module.exports = {
  id: 13,
  title: '函数',
  topic: 'def、return 与递归',
  knowledge: [
    '用 def 定义函数，把一段代码封装起来',
    '参数让函数可以处理不同的数据',
    'return 把结果返回给调用处',
    '没有 return 的函数返回 None',
    '函数自己调用自己叫递归，一定要有结束条件'
  ],
  problems: [
    {
      id: 'w13-1', type: 'choice', title: '返回结果的关键字', points: 10,
      desc: '函数要把计算结果交回调用处，使用哪个关键字？',
      options: ['return', 'print', 'def', 'break'],
      answer: 0,
      analysis: 'return 返回结果并结束函数；print 只是显示，不会把值交回去。'
    },
    {
      id: 'w13-2', type: 'judge', title: '没有 return 的返回值', points: 10,
      desc: '一个函数如果没有写 return，它默认返回 None。',
      answer: true,
      analysis: 'Python 中所有函数都有返回值，不写 return 时默认返回 None。'
    },
    {
      id: 'w13-3', type: 'output', title: '读程序：函数调用', points: 10,
      desc: '写出下面程序的运行结果。',
      snippet: 'def f(x):\n    return x * x\nprint(f(3) + f(4))',
      answer: '25',
      analysis: 'f(3) 是 9，f(4) 是 16，相加得 25。'
    },
    {
      id: 'w13-4', type: 'fill', title: '补全返回值', points: 10,
      desc: '程序要输出 5，请补全 `____` 处的关键字。',
      snippet: 'def add(a, b):\n    ____ a + b\nprint(add(2, 3))',
      answer: ['return'],
      analysis: '函数要把 a + b 的结果返回，需要写 return。'
    },
    {
      id: 'w13-5', type: 'code', title: '用函数求和', points: 20,
      desc: '定义函数 sum_to(n)，返回 1 + 2 + … + n；输入一个正整数 n，输出 sum_to(n) 的结果。',
      snippet: '输入：5\n输出：15',
      starter: 'def sum_to(n):\n    # 补全函数\n\nn = int(input())\nprint(sum_to(n))\n',
      solution: 'def sum_to(n):\n    s = 0\n    for i in range(1, n + 1):\n        s = s + i\n    return s\n\nn = int(input())\nprint(sum_to(n))',
      tests: [{ in: '5' }, { in: '1' }, { in: '100' }],
      analysis: '把循环写在函数里，用 return 把总和交回，主程序只负责读入和输出。'
    },
    {
      id: 'w13-6', type: 'code', title: '素数判断', points: 20,
      desc: '输入一个整数，是素数输出「素数」，否则输出「不是素数」。\n（素数：大于 1 且只能被 1 和自身整除的数）',
      snippet: '输入：7\n输出：素数',
      starter: 'def is_prime(n):\n    # 补全判断\n\nn = int(input())\nif is_prime(n):\n    print("素数")\nelse:\n    print("不是素数")\n',
      solution: 'def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, n):\n        if n % i == 0:\n            return False\n    return True\n\nn = int(input())\nif is_prime(n):\n    print("素数")\nelse:\n    print("不是素数")',
      tests: [{ in: '7' }, { in: '9' }, { in: '1' }, { in: '2' }],
      analysis: '从 2 试到 n-1，只要有一个能整除就不是素数；函数返回 True/False。'
    },
    {
      id: 'w13-a1', type: 'code', adv: true, title: '递归求斐波那契', points: 30,
      desc: '斐波那契数列：1, 1, 2, 3, 5, 8, …，第 n 项等于前两项之和。\n输入 n（1 ≤ n ≤ 20），输出第 n 项（要求用递归函数实现）。',
      snippet: '输入：10\n输出：55',
      starter: 'def fib(n):\n    # 补全递归\n\nprint(fib(int(input())))\n',
      solution: 'def fib(n):\n    if n <= 2:\n        return 1\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(int(input())))',
      tests: [{ in: '10' }, { in: '1' }, { in: '20' }],
      analysis: 'n 为 1 或 2 时返回 1，否则返回前两项之和，这就是递归的结束条件。'
    },
    {
      id: 'w13-a2', type: 'code', adv: true, title: '递归求阶乘', points: 30,
      desc: '输入一个正整数 n（n ≤ 12），用递归函数输出 n!。',
      snippet: '输入：5\n输出：120',
      starter: 'def fact(n):\n    # 补全递归\n\nprint(fact(int(input())))\n',
      solution: 'def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\n\nprint(fact(int(input())))',
      tests: [{ in: '5' }, { in: '1' }, { in: '10' }],
      analysis: 'n 为 1 时返回 1，否则返回 n * fact(n - 1)。'
    }
  ]
};
