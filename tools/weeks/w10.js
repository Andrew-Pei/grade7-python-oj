module.exports = {
  id: 10,
  title: '列表基础',
  topic: '下标、长度与遍历',
  knowledge: [
    '列表用 [ ] 表示，可以存放多个数据',
    '下标从 0 开始，a[0] 是第一个元素',
    'len(a) 得到列表长度',
    'append(x) 在末尾添加元素',
    'for x in a 可以按顺序取出每个元素'
  ],
  problems: [
    {
      id: 'w10-1', type: 'choice', title: '列表取元素', points: 10,
      desc: '已知 `a = [3, 1, 4]`，那么 `a[1]` 的值是多少？',
      options: ['1', '3', '4', '2'],
      answer: 0,
      analysis: '下标从 0 开始，a[0] 是 3，a[1] 是 1，a[2] 是 4。'
    },
    {
      id: 'w10-2', type: 'judge', title: '下标从 0 开始', points: 10,
      desc: 'Python 列表的第一个元素下标是 0。',
      answer: true,
      analysis: '下标从 0 开始，最后一个元素的下标是 len(a) - 1。'
    },
    {
      id: 'w10-3', type: 'output', title: '读程序：append 与 len', points: 10,
      desc: '写出下面程序的运行结果（两行）。',
      snippet: 'a = [3, 1, 4]\na.append(2)\nprint(len(a))\nprint(a[0])',
      answer: '4\n3',
      analysis: '原列表有 3 个元素，append 后变成 4 个，所以 len(a) 是 4；a[0] 仍是 3。'
    },
    {
      id: 'w10-4', type: 'fill', title: '补全添加元素', points: 10,
      desc: '程序要把 0、1、4 依次放进列表并输出 `[0, 1, 4]`，请补全 `____` 处的方法名。',
      snippet: 'a = []\nfor i in range(3):\n    a.____(i * i)\nprint(a)',
      answer: ['append'],
      analysis: '向列表末尾添加元素用 append。'
    },
    {
      id: 'w10-5', type: 'code', title: '求列表元素之和', points: 20,
      desc: '第一行输入整数 n，第二行输入 n 个整数（空格分隔），输出它们的和。',
      snippet: '输入：\n5\n1 2 3 4 5\n输出：15',
      starter: 'n = int(input())\na = list(map(int, input().split()))\n',
      solution: 'n = int(input())\na = list(map(int, input().split()))\ns = 0\nfor x in a:\n    s = s + x\nprint(s)',
      tests: [{ in: '5\n1 2 3 4 5' }, { in: '3\n10 20 30' }],
      analysis: '用 for x in a 遍历列表，把每个元素累加到 s。'
    },
    {
      id: 'w10-6', type: 'code', title: '求平均分', points: 20,
      desc: '第一行输入整数 n，第二行输入 n 个整数，输出它们的平均值。',
      snippet: '输入：\n4\n1 2 3 4\n输出：2.5',
      starter: 'n = int(input())\na = list(map(int, input().split()))\n',
      solution: 'n = int(input())\na = list(map(int, input().split()))\nprint(sum(a) / n)',
      tests: [{ in: '4\n1 2 3 4' }, { in: '3\n1 2 3' }, { in: '2\n90 100' }],
      analysis: 'sum(a) 求总和，再除以个数 n；除法结果是浮点数。'
    },
    {
      id: 'w10-a1', type: 'code', adv: true, title: '列表中的最大值', points: 30,
      desc: '第一行输入整数 n，第二行输入 n 个整数，输出其中的最大值。',
      snippet: '输入：\n5\n3 9 1 7 5\n输出：9',
      starter: 'n = int(input())\na = list(map(int, input().split()))\n',
      solution: 'n = int(input())\na = list(map(int, input().split()))\nm = a[0]\nfor x in a:\n    if x > m:\n        m = x\nprint(m)',
      tests: [{ in: '5\n3 9 1 7 5' }, { in: '3\n-1 -5 -2' }, { in: '1\n8' }],
      analysis: '先把第一个元素当作最大值，再依次比较，遇到更大的就更新。'
    },
    {
      id: 'w10-a2', type: 'code', adv: true, title: '筛出偶数', points: 30,
      desc: '第一行输入整数 n，第二行输入 n 个整数，按原顺序输出其中的偶数（空格分隔）。',
      snippet: '输入：\n6\n1 2 3 4 5 6\n输出：2 4 6',
      starter: 'n = int(input())\na = list(map(int, input().split()))\n',
      solution: 'n = int(input())\na = list(map(int, input().split()))\nr = []\nfor x in a:\n    if x % 2 == 0:\n        r.append(str(x))\nprint(" ".join(r))',
      tests: [{ in: '6\n1 2 3 4 5 6' }, { in: '3\n1 3 5' }],
      analysis: '遍历时判断偶数并 append 到新列表，最后用 " ".join() 拼成一行。'
    }
  ]
};
