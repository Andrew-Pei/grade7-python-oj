module.exports = {
  id: 16,
  title: '期末测评',
  topic: '第 1~15 周综合',
  exam: true,
  knowledge: [
    '输入输出与类型转换',
    '分支与循环的组合使用',
    '列表的遍历、排序与最值',
    '字符串的下标、切片与常用方法',
    '函数的定义、return 与字典的键值对'
  ],
  problems: [
    {
      id: 'w16-1', type: 'choice', title: '表达式求值', points: 10,
      desc: '`len("abc") + 2` 的值是多少？',
      options: ['5', '3', 'abc2', '32'],
      answer: 0,
      analysis: 'len("abc") 是 3，再加 2 得 5。'
    },
    {
      id: 'w16-2', type: 'choice', title: '负下标', points: 10,
      desc: '`[1, 2, 3][-1]` 的值是多少？',
      options: ['3', '1', '2', '报错'],
      answer: 0,
      analysis: '负下标从末尾往前数，-1 表示最后一个元素。'
    },
    {
      id: 'w16-3', type: 'judge', title: 'return 的作用', points: 10,
      desc: '函数中的 return 既返回结果，也会立即结束函数的执行。',
      answer: true,
      analysis: '执行到 return 时函数立刻结束，后面的语句不会再运行。'
    },
    {
      id: 'w16-4', type: 'judge', title: '字典的键', points: 10,
      desc: '列表可以作为字典的键。',
      answer: false,
      analysis: '字典的键必须是不可变的数据，如字符串、数字；列表是可变的，不能作键。'
    },
    {
      id: 'w16-5', type: 'output', title: '读程序：排序后取元素', points: 10,
      desc: '写出下面程序的运行结果。',
      snippet: 'a = [4, 2, 6]\na.sort()\nprint(a[1] + a[2])',
      answer: '10',
      analysis: '排序后是 [2, 4, 6]，a[1] + a[2] = 4 + 6 = 10。'
    },
    {
      id: 'w16-6', type: 'output', title: '读程序：统计字符', points: 10,
      desc: '写出下面程序的运行结果。',
      snippet: 's = "hello"\nprint(s.count("l"))',
      answer: '2',
      analysis: 'count 统计子串出现的次数，"hello" 中有 2 个 l。'
    },
    {
      id: 'w16-7', type: 'code', title: '最大值与最小值', points: 20,
      desc: '第一行输入整数 n，第二行输入 n 个整数，一行输出最大值和最小值（空格分隔）。',
      snippet: '输入：\n5\n3 9 1 7 5\n输出：9 1',
      starter: 'n = int(input())\na = list(map(int, input().split()))\n',
      solution: 'n = int(input())\na = list(map(int, input().split()))\nprint(max(a), min(a))',
      tests: [{ in: '5\n3 9 1 7 5' }, { in: '3\n-2 -8 0' }],
      analysis: 'max(a) 和 min(a) 分别求最大、最小值。'
    },
    {
      id: 'w16-8', type: 'code', title: '字符串反序', points: 20,
      desc: '输入一行字符串，输出它的反序。',
      snippet: '输入：hello\n输出：olleh',
      starter: 's = input()\n',
      solution: 's = input()\nprint(s[::-1])',
      tests: [{ in: 'hello' }, { in: 'Python' }, { in: 'a' }],
      analysis: '切片 s[::-1] 从后往前取，得到反序字符串。'
    }
  ]
};
