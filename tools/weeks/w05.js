module.exports = {
  id: 5,
  title: '多分支与逻辑运算',
  topic: 'elif、and / or / not',
  knowledge: [
    'elif 用来检查更多种情况，从上往下依次判断',
    'if–elif–else 中只会执行第一个成立的分支',
    'and 表示「并且」，两个条件都成立才为真',
    'or 表示「或者」，有一个成立就为真',
    'not 表示「取反」'
  ],
  problems: [
    {
      id: 'w5-1', type: 'choice', title: 'not 的结果', points: 10,
      desc: '`not True` 的值是什么？',
      options: ['False', 'True', '0', 'None'],
      answer: 0,
      analysis: 'not 把真假反过来，not True 就是 False。'
    },
    {
      id: 'w5-2', type: 'judge', title: 'elif 的判断顺序', points: 10,
      desc: '在 if–elif 结构中，如果前面的条件已经成立，后面的 elif 就不会再判断。',
      answer: true,
      analysis: '整条 if–elif–else 只会执行第一个成立的分支，执行完就跳出。'
    },
    {
      id: 'w5-3', type: 'output', title: '读程序：成绩等级', points: 10,
      desc: '写出下面程序的运行结果。',
      snippet: 'score = 85\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelif score >= 60:\n    print("C")\nelse:\n    print("D")',
      answer: 'B',
      analysis: '85 不满足 ≥90，满足 ≥80，输出 B 后就不再判断后面的分支。'
    },
    {
      id: 'w5-4', type: 'fill', title: '补全闰年条件', points: 10,
      desc: '闰年的规则是「能被 4 整除且不能被 100 整除」或「能被 400 整除」，请补全 `____` 处的逻辑运算符。',
      snippet: 'y = int(input())\nif (y % 4 == 0 ____ y % 100 != 0) or y % 400 == 0:\n    print("闰年")\nelse:\n    print("平年")',
      answer: ['and'],
      analysis: '「且」用 and 连接两个条件，用括号保证先算这一组。'
    },
    {
      id: 'w5-5', type: 'code', title: '成绩等级', points: 20,
      desc: '输入一个整数成绩：≥90 输出 A，≥80 输出 B，≥60 输出 C，其余输出 D。',
      snippet: '输入：85\n输出：B',
      starter: 's = int(input())\n',
      solution: 's = int(input())\nif s >= 90:\n    print("A")\nelif s >= 80:\n    print("B")\nelif s >= 60:\n    print("C")\nelse:\n    print("D")',
      tests: [{ in: '95' }, { in: '85' }, { in: '72' }, { in: '50' }],
      analysis: '从高分到低分依次判断，谁先成立就输出谁。'
    },
    {
      id: 'w5-6', type: 'code', title: '闰年判断', points: 20,
      desc: '输入一个年份，闰年输出「闰年」，否则输出「平年」。\n闰年：能被 4 整除且不能被 100 整除，或者能被 400 整除。',
      snippet: '输入：2024\n输出：闰年',
      starter: 'y = int(input())\n',
      solution: 'y = int(input())\nif (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:\n    print("闰年")\nelse:\n    print("平年")',
      tests: [{ in: '2024' }, { in: '1900' }, { in: '2000' }],
      analysis: '注意 1900 能被 4 整除但也能被 100 整除，所以不是闰年。'
    },
    {
      id: 'w5-a1', type: 'code', adv: true, title: '能否组成三角形', points: 30,
      desc: '输入三条边的长度（三个整数），能组成三角形输出「能」，否则输出「不能」。\n任意两边之和大于第三边才能组成三角形。',
      snippet: '输入：3 4 5\n输出：能',
      starter: 'a, b, c = map(int, input().split())\n',
      solution: 'a, b, c = map(int, input().split())\nif a + b > c and a + c > b and b + c > a:\n    print("能")\nelse:\n    print("不能")',
      tests: [{ in: '3 4 5' }, { in: '1 2 3' }, { in: '2 2 2' }],
      analysis: '三个条件必须同时成立，所以用 and 全部连起来。'
    },
    {
      id: 'w5-a2', type: 'code', adv: true, title: '星期几', points: 30,
      desc: '输入 1~7 的整数，输出对应的中文星期（星期一 ~ 星期日）。',
      snippet: '输入：3\n输出：星期三',
      starter: 'n = int(input())\n',
      solution: 'n = int(input())\nweek = ["星期一", "星期二", "星期三", "星期四", "星期五", "星期六", "星期日"]\nprint(week[n - 1])',
      tests: [{ in: '3' }, { in: '7' }, { in: '1' }],
      analysis: '把 7 个名字放进列表，下标从 0 开始，所以用 n - 1 取对应项。'
    }
  ]
};
