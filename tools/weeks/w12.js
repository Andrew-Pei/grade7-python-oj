module.exports = {
  id: 12,
  title: '字符串',
  topic: '下标、切片与常用方法',
  knowledge: [
    '字符串是字符的序列，下标同样从 0 开始',
    's[a:b] 切片，包含 a 不包含 b',
    's[::-1] 可以得到反序字符串',
    'len(s) 求长度，s.upper() 变大写',
    's.count(x) 统计 x 出现的次数'
  ],
  problems: [
    {
      id: 'w12-1', type: 'choice', title: '字符串取字符', points: 10,
      desc: '`"Python"[1]` 的值是什么？',
      options: ['y', 'P', 'Py', 'o'],
      answer: 0,
      analysis: '下标从 0 开始，"Python"[0] 是 P，[1] 是 y。'
    },
    {
      id: 'w12-2', type: 'judge', title: '字符串可以用 + 拼接', points: 10,
      desc: '`"Py" + "thon"` 的结果是 `"Python"`。',
      answer: true,
      analysis: '+ 作用于两个字符串时表示拼接。'
    },
    {
      id: 'w12-3', type: 'output', title: '读程序：切片与长度', points: 10,
      desc: '写出下面程序的运行结果（两行）。',
      snippet: 's = "abcdef"\nprint(s[1:4])\nprint(len(s))',
      answer: 'bcd\n6',
      analysis: 's[1:4] 取下标 1、2、3 的字符，即 bcd；字符串共 6 个字符。'
    },
    {
      id: 'w12-4', type: 'fill', title: '补全转大写方法', points: 10,
      desc: '输入 abc 时程序要输出 ABC，请补全 `____` 处的方法名。',
      snippet: 's = input()\nprint(s.____())',
      answer: ['upper'],
      analysis: 's.upper() 返回全部大写的新字符串。'
    },
    {
      id: 'w12-5', type: 'code', title: '字符串长度', points: 20,
      desc: '输入一行字符串（可能含空格），输出它的长度。',
      snippet: '输入：hello\n输出：5',
      starter: 's = input()\n',
      solution: 's = input()\nprint(len(s))',
      tests: [{ in: 'hello' }, { in: 'Python 3' }, { in: '你好' }],
      analysis: 'len(s) 返回字符个数，空格也算一个字符。'
    },
    {
      id: 'w12-6', type: 'code', title: '全部变大写', points: 20,
      desc: '输入一行字符串，输出它的大写形式。',
      snippet: '输入：abc\n输出：ABC',
      starter: 's = input()\n',
      solution: 's = input()\nprint(s.upper())',
      tests: [{ in: 'abc' }, { in: 'Python 3' }],
      analysis: 'upper() 把字母全部转成大写，数字和空格不变。'
    },
    {
      id: 'w12-a1', type: 'code', adv: true, title: '回文字符串', points: 30,
      desc: '输入一行字符串，如果正着读和反着读相同（回文）输出「是」，否则输出「不是」。',
      snippet: '输入：abcba\n输出：是',
      starter: 's = input()\n',
      solution: 's = input()\nif s == s[::-1]:\n    print("是")\nelse:\n    print("不是")',
      tests: [{ in: 'abcba' }, { in: 'abc' }, { in: 'a' }],
      analysis: 's[::-1] 是反序字符串，和原串比较即可。'
    },
    {
      id: 'w12-a2', type: 'code', adv: true, title: '统计数字字符', points: 30,
      desc: '输入一行字符串，输出其中数字字符（0~9）的个数。',
      snippet: '输入：a1b2c3\n输出：3',
      starter: 's = input()\n',
      solution: 's = input()\nc = 0\nfor ch in s:\n    if "0" <= ch <= "9":\n        c = c + 1\nprint(c)',
      tests: [{ in: 'a1b2c3' }, { in: 'abc' }, { in: '2026年' }],
      analysis: '遍历每个字符，判断它是否在 "0" 到 "9" 之间。'
    }
  ]
};
