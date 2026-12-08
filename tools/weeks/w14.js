module.exports = {
  id: 14,
  title: '字典与综合应用',
  topic: '键值对、get 与频次统计',
  knowledge: [
    '字典用 {键: 值} 存放成对的数据',
    'd[键] 取值，d[键] = 值 添加或修改',
    'len(d) 得到键值对的个数',
    'd.get(键, 默认值) 取值，键不存在时返回默认值',
    '统计频次常用：d[x] = d.get(x, 0) + 1'
  ],
  problems: [
    {
      id: 'w14-1', type: 'choice', title: '字典取值', points: 10,
      desc: '已知 `d = {"a": 1, "b": 2}`，那么 `d["a"]` 的值是多少？',
      options: ['1', '2', 'a', '键错误'],
      answer: 0,
      analysis: 'd["a"] 取出键 "a" 对应的值 1。'
    },
    {
      id: 'w14-2', type: 'judge', title: '字典的键', points: 10,
      desc: '同一个字典中，键是唯一的，不会出现两个相同的键。',
      answer: true,
      analysis: '给已存在的键重新赋值只会修改对应的值，不会产生重复的键。'
    },
    {
      id: 'w14-3', type: 'output', title: '读程序：增与查', points: 10,
      desc: '写出下面程序的运行结果（两行）。',
      snippet: 'd = {"语文": 90, "数学": 95}\nd["英语"] = 88\nprint(len(d))\nprint(d["数学"])',
      answer: '3\n95',
      analysis: '新增一个键后共 3 对；d["数学"] 取出的值是 95。'
    },
    {
      id: 'w14-4', type: 'fill', title: '补全安全取值', points: 10,
      desc: '程序要输出 0（键 "c" 不存在时用默认值 0），请补全 `____` 处的方法名。',
      snippet: 'd = {"a": 1, "b": 2}\nprint(d.____("c", 0))',
      answer: ['get'],
      analysis: 'd.get("c", 0) 在键不存在时返回默认值 0，不会报错。'
    },
    {
      id: 'w14-5', type: 'code', title: '统计字母出现次数', points: 20,
      desc: '输入一行只含小写字母的字符串，统计每个字母出现的次数，按字母顺序输出，每行「字母 次数」。',
      snippet: '输入：banana\n输出：\na 3\nb 1\nn 2',
      starter: 's = input()\nd = {}\n',
      solution: 's = input()\nd = {}\nfor ch in s:\n    d[ch] = d.get(ch, 0) + 1\nfor k in sorted(d):\n    print(k, d[k])',
      tests: [{ in: 'banana' }, { in: 'apple' }],
      analysis: '遍历字符累计次数，再 sorted(d) 按字母顺序取键。'
    },
    {
      id: 'w14-6', type: 'code', title: '成绩查询', points: 20,
      desc: '第一行输入整数 n，接下来 n 行每行是「姓名 成绩」，最后一行输入要查询的姓名，输出他的成绩。\n保证查询的姓名一定存在。',
      snippet: '输入：\n3\n小明 90\n小红 85\n小刚 78\n小红\n输出：85',
      starter: 'n = int(input())\nd = {}\n',
      solution: 'n = int(input())\nd = {}\nfor i in range(n):\n    line = input().split()\n    d[line[0]] = int(line[1])\nq = input()\nprint(d[q])',
      tests: [{ in: '3\n小明 90\n小红 85\n小刚 78\n小红' }, { in: '2\na 60\nb 70\na' }],
      analysis: '把姓名作为键、成绩作为值存入字典，查询时直接用姓名取。'
    },
    {
      id: 'w14-a1', type: 'code', adv: true, title: '出现最多的单词', points: 30,
      desc: '输入一行用空格分隔的英文单词，输出出现次数最多的单词（数据保证答案唯一）。',
      snippet: '输入：a b a c a\n输出：a',
      starter: 'words = input().split()\nd = {}\n',
      solution: 'words = input().split()\nd = {}\nfor w in words:\n    d[w] = d.get(w, 0) + 1\nbest = words[0]\nfor w in words:\n    if d[w] > d[best]:\n        best = w\nprint(best)',
      tests: [{ in: 'a b a c a' }, { in: 'cat dog dog' }],
      analysis: '先用字典统计次数，再遍历单词比较次数，保留次数最大的。'
    },
    {
      id: 'w14-a2', type: 'code', adv: true, title: '重复出现的单词', points: 30,
      desc: '输入一行用空格分隔的英文单词，按字母顺序输出出现次数不少于 2 次的单词，每行一个。',
      snippet: '输入：b a b c a\n输出：\na\nb',
      starter: 'words = input().split()\nd = {}\n',
      solution: 'words = input().split()\nd = {}\nfor w in words:\n    d[w] = d.get(w, 0) + 1\nfor w in sorted(d):\n    if d[w] >= 2:\n        print(w)',
      tests: [{ in: 'b a b c a' }, { in: 'one two three' }],
      analysis: '统计后按字母顺序遍历键，次数 ≥ 2 的才输出。'
    }
  ]
};
