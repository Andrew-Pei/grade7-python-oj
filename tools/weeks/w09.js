module.exports = {
  id: 9,
  title: '循环嵌套与图案',
  topic: 'print(end=)、双重循环与规律',
  knowledge: [
    'print(x, end="") 输出后不换行',
    '嵌套循环：外层管行，内层管每行输出几个',
    '"*" * n 可以快速得到 n 个星号',
    '换行由空的 print() 或默认的 print 完成',
    '找规律：行号 i 与空格数、星号数的关系'
  ],
  problems: [
    {
      id: 'w9-1', type: 'choice', title: 'end 参数', points: 10,
      desc: '`print("*", end="")` 的作用是什么？',
      options: ['输出星号后不换行', '输出空行', '输出星号并换行', '输出两个星号'],
      answer: 0,
      analysis: 'print 默认末尾加换行，end="" 把换行改成空字符串，所以不换行。'
    },
    {
      id: 'w9-2', type: 'judge', title: '嵌套循环的执行次数', points: 10,
      desc: '两层嵌套循环中，内层循环总共执行的次数等于外层次数乘以内层次数。',
      answer: true,
      analysis: '外层每执行一次，内层都要完整执行一遍，所以是乘积。'
    },
    {
      id: 'w9-3', type: 'output', title: '读程序：直角三角形', points: 10,
      desc: '写出下面程序的运行结果（三行）。',
      snippet: 'for i in range(1, 4):\n    for j in range(i):\n        print("*", end="")\n    print()',
      answer: '*\n**\n***',
      analysis: 'i 为 1、2、3 时，内层分别输出 1、2、3 个星号，每行结束后 print() 换行。'
    },
    {
      id: 'w9-4', type: 'fill', title: '补全不换行输出', points: 10,
      desc: '程序要在一行里输出 3 个星号，请补全 `____` 处的参数名。',
      snippet: 'for i in range(3):\n    print("*", ____="")\nprint()',
      answer: ['end'],
      analysis: '不换行输出要写 end=""。'
    },
    {
      id: 'w9-5', type: 'code', title: '直角三角形', points: 20,
      desc: '输入一个正整数 n，输出 n 行直角三角形：第 1 行 1 个 *，第 2 行 2 个 *，依此类推。',
      snippet: '输入：3\n输出：\n*\n**\n***',
      starter: 'n = int(input())\n',
      solution: 'n = int(input())\nfor i in range(1, n + 1):\n    for j in range(i):\n        print("*", end="")\n    print()',
      tests: [{ in: '3' }, { in: '1' }, { in: '5' }],
      analysis: '外层控制行号 i，内层循环 i 次输出星号，每行结束用 print() 换行。'
    },
    {
      id: 'w9-6', type: 'code', title: '九九乘法表', points: 20,
      desc: '输出标准的九九乘法表，共 9 行。\n第 i 行输出 j*i=结果（j 从 1 到 i），同一行的式子之间用一个空格分隔。\n例如第 3 行是：1*3=3 2*3=6 3*3=9',
      snippet: '1*1=1\n1*2=2 2*2=4\n1*3=3 2*3=6 3*3=9\n…',
      starter: 'for i in range(1, 10):\n    # 内层输出第 i 行\n',
      solution: 'for i in range(1, 10):\n    for j in range(1, i + 1):\n        print(str(j) + "*" + str(i) + "=" + str(i * j), end=" ")\n    print()',
      tests: [{ in: '' }],
      analysis: '注意乘号两边是 j 在前、i 在后，内层每个式子后加空格且不换行。'
    },
    {
      id: 'w9-a1', type: 'code', adv: true, title: '水仙花数', points: 30,
      desc: '水仙花数是一个三位数，它各位数字的立方和等于它本身，例如 153 = 1³+5³+3³。\n输出 100~999 之间所有的水仙花数，每行一个。',
      snippet: '153\n370\n371\n407',
      starter: '# 遍历 100 到 999\n',
      solution: 'for n in range(100, 1000):\n    a = n // 100\n    b = n // 10 % 10\n    c = n % 10\n    if a * a * a + b * b * b + c * c * c == n:\n        print(n)',
      tests: [{ in: '' }],
      analysis: '用 // 和 % 拆出百位、十位、个位，再比较立方和与原数。'
    },
    {
      id: 'w9-a2', type: 'code', adv: true, title: '居中的星号塔', points: 30,
      desc: '输入一个正整数 n，输出 n 行星号塔：第 i 行有 n-i 个空格，接着是 2*i-1 个星号。',
      snippet: '输入：3\n输出：\n  *\n ***\n*****',
      starter: 'n = int(input())\n',
      solution: 'n = int(input())\nfor i in range(1, n + 1):\n    print(" " * (n - i) + "*" * (2 * i - 1))',
      tests: [{ in: '3' }, { in: '1' }, { in: '5' }],
      analysis: '空格数 = n - i，星号数 = 2 * i - 1，字符串乘整数可以重复输出。'
    }
  ]
};
