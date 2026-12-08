module.exports = {
  id: 2,
  title: '变量与输入',
  topic: 'input()、类型转换与交换',
  knowledge: [
    '变量是给数据起的名字，用 = 把值存进去',
    'input() 读入一行内容，得到的总是字符串',
    'int() 把字符串转换成整数',
    '用 + 可以把字符串拼接起来',
    '两个变量的值可以一行交换：a, b = b, a'
  ],
  problems: [
    {
      id: 'w2-1', type: 'choice', title: 'input 得到什么', points: 10,
      desc: '用 `input()` 读入的内容，默认是什么类型？',
      options: ['字符串 str', '整数 int', '浮点数 float', '布尔 bool'],
      answer: 0,
      analysis: 'input() 把用户输入的内容原样当成字符串返回，要参与计算必须先转换类型。'
    },
    {
      id: 'w2-2', type: 'judge', title: 'int 可以把字符串变成整数', points: 10,
      desc: '`int("12") + 3` 的结果是 15。',
      answer: true,
      analysis: 'int("12") 把字符串 "12" 转换成整数 12，12 + 3 就是 15。'
    },
    {
      id: 'w2-3', type: 'output', title: '读程序：交换变量', points: 10,
      desc: '写出下面程序的运行结果。',
      snippet: 'a = 5\nb = 3\na, b = b, a\nprint(a, b)',
      answer: '3 5',
      analysis: 'a, b = b, a 一行完成交换，交换后 a 是 3、b 是 5，print 用空格分隔两个值。'
    },
    {
      id: 'w2-4', type: 'fill', title: '补全类型转换', points: 10,
      desc: '输入 5 时程序应输出 6，请补全 `____` 处的函数名。',
      snippet: 'n = ____(input())\nprint(n + 1)',
      answer: ['int', 'int()'],
      analysis: 'input() 得到字符串，必须用 int() 转成整数才能做加法。'
    },
    {
      id: 'w2-5', type: 'code', title: '输入姓名并问好', points: 20,
      desc: '读入一行姓名，输出「你好，姓名」。\n例如输入「小明」，输出「你好，小明」。',
      snippet: '输入：小明\n输出：你好，小明',
      starter: 'name = input()\n',
      solution: 'name = input()\nprint("你好，" + name)',
      tests: [{ in: '小明' }, { in: 'Python' }],
      analysis: 'input() 读入姓名，用 + 把 "你好，" 和姓名拼成一个字符串。'
    },
    {
      id: 'w2-6', type: 'code', title: '交换两个数', points: 20,
      desc: '一行输入两个整数（用空格分隔），输出交换顺序后的两个数。\n例如输入「3 4」，输出「4 3」。',
      snippet: '输入：3 4\n输出：4 3',
      starter: 'a, b = map(int, input().split())\n# 交换 a 和 b，然后输出\n',
      solution: 'a, b = map(int, input().split())\na, b = b, a\nprint(a, b)',
      tests: [{ in: '3 4' }, { in: '10 20' }],
      analysis: 'input().split() 按空格切分，map(int, ...) 把每个部分转成整数，再用 a, b = b, a 交换。'
    },
    {
      id: 'w2-a1', type: 'code', adv: true, title: '正方形的周长和面积', points: 30,
      desc: '输入一个整数表示正方形边长，第一行输出周长，第二行输出面积。\n例如输入 5，输出 20 和 25。',
      snippet: '输入：5\n输出：\n20\n25',
      starter: 'a = int(input())\n',
      solution: 'a = int(input())\nprint(a * 4)\nprint(a * a)',
      tests: [{ in: '5' }, { in: '7' }],
      analysis: '周长是 4 条边相加，即 a * 4；面积是边长乘边长，即 a * a。'
    },
    {
      id: 'w2-a2', type: 'code', adv: true, title: '平方与立方', points: 30,
      desc: '输入一个整数 n，第一行输出 n 的平方，第二行输出 n 的立方。\n例如输入 3，输出 9 和 27。',
      snippet: '输入：3\n输出：\n9\n27',
      starter: 'n = int(input())\n',
      solution: 'n = int(input())\nprint(n * n)\nprint(n * n * n)',
      tests: [{ in: '3' }, { in: '10' }],
      analysis: '平方是 n * n，立方是 n * n * n，也可以用 n ** 2、n ** 3。'
    }
  ]
};
