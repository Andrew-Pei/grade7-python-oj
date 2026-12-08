module.exports = {
  id: 11,
  title: '列表应用',
  topic: '排序、查找与统计',
  knowledge: [
    'max / min / sum 可以求最大、最小和总和',
    'sorted(a) 返回排好序的新列表',
    'a.sort() 直接在原列表上排序，没有返回值',
    '查找就是从头到尾比较，找到就停',
    '排序常用「冒泡」：相邻两个比较并交换'
  ],
  problems: [
    {
      id: 'w11-1', type: 'choice', title: 'sorted 的结果', points: 10,
      desc: '`sorted([3, 1, 2])` 的结果是什么？',
      options: ['[1, 2, 3]', '[3, 2, 1]', '[3, 1, 2]', 'None'],
      answer: 0,
      analysis: 'sorted 默认从小到大排序并返回新列表。'
    },
    {
      id: 'w11-2', type: 'judge', title: 'sort 的返回值', points: 10,
      desc: '`a.sort()` 会返回排好序的新列表。',
      answer: false,
      analysis: 'a.sort() 直接在原列表上排序，返回值为 None；要新列表用 sorted(a)。'
    },
    {
      id: 'w11-3', type: 'output', title: '读程序：最值与总和', points: 10,
      desc: '写出下面程序的运行结果（两行）。',
      snippet: 'a = [5, 2, 8]\nprint(max(a) - min(a))\nprint(sum(a))',
      answer: '6\n15',
      analysis: '最大值 8、最小值 2，差是 6；总和 5 + 2 + 8 = 15。'
    },
    {
      id: 'w11-4', type: 'fill', title: '补全排序函数', points: 10,
      desc: '程序要输出 `[1, 2, 3]`，请补全 `____` 处的函数名（要求返回新列表）。',
      snippet: 'a = [3, 1, 2]\na = ____(a)\nprint(a)',
      answer: ['sorted'],
      analysis: 'sorted(a) 返回新列表并赋值给 a。'
    },
    {
      id: 'w11-5', type: 'code', title: '从小到大排序', points: 20,
      desc: '第一行输入整数 n，第二行输入 n 个整数，按从小到大的顺序输出（空格分隔）。',
      snippet: '输入：\n5\n5 3 1 4 2\n输出：1 2 3 4 5',
      starter: 'n = int(input())\na = list(map(int, input().split()))\n',
      solution: 'n = int(input())\na = list(map(int, input().split()))\na.sort()\nprint(" ".join(map(str, a)))',
      tests: [{ in: '5\n5 3 1 4 2' }, { in: '3\n9 9 1' }],
      analysis: 'a.sort() 原地排序，再用 " ".join 把整数列表拼成一行（先 map 成字符串）。'
    },
    {
      id: 'w11-6', type: 'code', title: '查找元素位置', points: 20,
      desc: '第一行输入整数 n，第二行输入 n 个整数，第三行输入一个目标值。\n输出目标值第一次出现的下标（从 0 开始），找不到输出 -1。',
      snippet: '输入：\n5\n10 20 30 40 50\n30\n输出：2',
      starter: 'n = int(input())\na = list(map(int, input().split()))\nt = int(input())\n',
      solution: 'n = int(input())\na = list(map(int, input().split()))\nt = int(input())\nidx = -1\nfor i in range(n):\n    if a[i] == t:\n        idx = i\n        break\nprint(idx)',
      tests: [{ in: '5\n10 20 30 40 50\n30' }, { in: '3\n1 2 3\n9' }, { in: '4\n7 7 8 9\n7' }],
      analysis: '用下标 i 遍历，找到相等就记录 i 并 break，没找到保持 -1。'
    },
    {
      id: 'w11-a1', type: 'code', adv: true, title: '第二大的数', points: 30,
      desc: '第一行输入整数 n（n ≥ 2），第二行输入 n 个整数，输出第二大的数（相同的数算同一个名次）。',
      snippet: '输入：\n5\n1 3 9 9 2\n输出：3',
      starter: 'n = int(input())\na = list(map(int, input().split()))\n',
      solution: 'n = int(input())\na = list(map(int, input().split()))\na.sort()\nm = a[-1]\nfor i in range(n - 2, -1, -1):\n    if a[i] != m:\n        print(a[i])\n        break',
      tests: [{ in: '5\n1 3 9 9 2' }, { in: '3\n5 5 1' }, { in: '2\n4 8' }],
      analysis: '排序后从倒数第二个往前找，第一个不等于最大值的数就是第二大。'
    },
    {
      id: 'w11-a2', type: 'code', adv: true, title: '成绩统计', points: 30,
      desc: '第一行输入整数 n，第二行输入 n 个 0~100 的整数成绩。\n第一行输出最高分，第二行输出最低分，第三行输出平均分（保留两位小数）。',
      snippet: '输入：\n4\n80 90 70 100\n输出：\n100\n70\n85.00',
      starter: 'n = int(input())\na = list(map(int, input().split()))\n',
      solution: 'n = int(input())\na = list(map(int, input().split()))\nprint(max(a))\nprint(min(a))\nprint("%.2f" % (sum(a) / n))',
      tests: [{ in: '4\n80 90 70 100' }, { in: '3\n60 60 61' }],
      analysis: '"%.2f" % 数字 可以把结果格式化成保留两位小数。'
    }
  ]
};
