module.exports = {
  id: 1,
  title: '走进 Python',
  topic: '第一个程序与输出',
  knowledge: [
    '程序是一串按顺序执行的指令',
    'Python 用 print() 向屏幕输出内容',
    '字符串要用英文引号括起来',
    '# 开头的是注释，不会被执行',
    '缩进是 Python 语法的一部分'
  ],
  problems: [
    {
      id: 'w1-1', type: 'choice', title: '输出用哪个函数', points: 10,
      desc: '在 Python 中，把内容显示到屏幕上使用哪个函数？',
      options: ['print()', 'input()', 'cout()', 'echo()'],
      answer: 0,
      analysis: 'print() 是 Python 的输出函数；input() 用来读入数据。'
    },
    {
      id: 'w1-2', type: 'judge', title: 'print 会自动换行', points: 10,
      desc: '`print("你好")` 会输出「你好」，并自动换到下一行。',
      answer: true,
      analysis: 'print() 默认在输出末尾加一个换行符，所以下一次输出会从新的一行开始。'
    },
    {
      id: 'w1-3', type: 'output', title: '读程序：两行输出', points: 10,
      desc: '写出下面程序的运行结果（两行）。',
      snippet: 'print("Python")\nprint("很有趣")',
      answer: 'Python\n很有趣',
      analysis: '两条 print 各输出一行，所以结果是两行文字。'
    },
    {
      id: 'w1-4', type: 'fill', title: '补全输出语句', points: 10,
      desc: '下面程序想输出「你好，Python」，请补全 `____` 处（只填函数名）。',
      snippet: '____("你好，Python")',
      answer: ['print', 'print()'],
      analysis: '输出使用 print()，括号里放要显示的内容。'
    },
    {
      id: 'w1-5', type: 'code', title: '打印我的名片', points: 20,
      desc: '用三条 print 输出三行：\n姓名：李小明\n班级：初一(1)班\n爱好：编程\n（姓名、班级、爱好可换成你自己的信息，但格式要与示例一致）',
      snippet: '姓名：李小明\n班级：初一(1)班\n爱好：编程',
      starter: '# 用三条 print 输出名片\n',
      solution: 'print("姓名：李小明")\nprint("班级：初一(1)班")\nprint("爱好：编程")',
      tests: [{ in: '' }],
      analysis: '每条 print 输出一行，注意引号必须是英文引号。'
    },
    {
      id: 'w1-6', type: 'code', title: '打印星号三角形', points: 20,
      desc: '输出下面 3 行图案，每行结束后换行。',
      snippet: '*\n**\n***',
      starter: '# 输出 3 行星号\n',
      solution: 'print("*")\nprint("**")\nprint("***")',
      tests: [{ in: '' }],
      analysis: '三行内容不同，最直接的办法就是写三条 print。'
    },
    {
      id: 'w1-a1', type: 'code', adv: true, title: '数字金字塔', points: 30,
      desc: '只使用 print 输出下面 5 行图案，注意每行开头的空格数量，行末换行。',
      snippet: '    1\n   121\n  12321\n 1234321\n123454321',
      starter: '# 5 行数字金字塔\n',
      solution: 'print("    1")\nprint("   121")\nprint("  12321")\nprint(" 1234321")\nprint("123454321")',
      tests: [{ in: '' }],
      analysis: '第 1 行 4 个空格，第 2 行 3 个空格……逐行观察空格数和数字的对称规律。'
    },
    {
      id: 'w1-a2', type: 'code', adv: true, title: '空心方框', points: 30,
      desc: '只使用 print 输出 5 行、每行 8 个字符的空心方框：四条边是 `*`，中间全是空格，行末换行。',
      snippet: '********\n*      *\n*      *\n*      *\n********',
      starter: '# 5 行空心方框，每行 8 个字符\n',
      solution: 'print("********")\nprint("*      *")\nprint("*      *")\nprint("*      *")\nprint("********")',
      tests: [{ in: '' }],
      analysis: '中间三行是 1 个星号 + 6 个空格 + 1 个星号，共 8 个字符，空格数不能少。'
    }
  ]
};
