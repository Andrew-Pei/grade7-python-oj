/* 题库构建脚本（教师本地运行：node tools/build.js）
 * 1. 用 vendor 里与网页完全相同的 Skulpt 解释器实跑每道编程题的标准答案，生成测试点期望输出
 * 2. 校验每道「读程序写结果」题的答案与真实运行输出一致
 * 3. 生成 js/data.js（部署用，已剥离标准答案代码）
 * 4. 生成 js/answers.js（答案数据，Base64）与 tools/answer-key.md（教师参考答案）
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');

// 与网页同一份解释器
eval(fs.readFileSync(path.join(ROOT, 'vendor/skulpt.min.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'vendor/skulpt-stdlib.js'), 'utf8'));

const TEACHER_PASSWORD = 'python2026';

function hashPwd(s) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(16).padStart(8, '0');
}

function runPython(code, input, timeout) {
  const out = [];
  const lines = String(input || '').split('\n');
  let li = 0;
  const consoleOut = [];
  try {
    Sk.configure({
      output: s => out.push(s),
      read: x => {
        if (Sk.builtinFiles === undefined || Sk.builtinFiles.files[x] === undefined) {
          throw 'File not found: ' + x;
        }
        return Sk.builtinFiles.files[x];
      },
      inputfun: () => (li < lines.length ? lines[li++] : ''),
      __future__: Sk.python3,
      execLimit: timeout || 3000
    });
    return Sk.misceval.asyncToPromise(function () {
      return Sk.importMainWithBody('<stdin>', false, code, true);
    }).then(
      () => ({ ok: true, out: out.join('') }),
      e => ({ ok: false, err: String(e) })
    );
  } catch (e) {
    return Promise.resolve({ ok: false, err: String(e) });
  }
}

function normalize(s) {
  return String(s == null ? '' : s)
    .replace(/\r\n/g, '\n').replace(/\r/g, '\n')
    .split('\n').map(l => l.replace(/[ \t]+$/, '')).join('\n')
    .replace(/\n+$/, '');
}

const weeks = [];
for (let i = 1; i <= 16; i++) {
  const file = path.join(__dirname, 'weeks', 'w' + String(i).padStart(2, '0') + '.js');
  const w = require(file);
  if (Number(w.id) !== i) throw new Error(`${file} 的 id 应为 ${i}`);
  weeks.push(w);
}

const allProblems = weeks.flatMap(w => w.problems);
const errors = [];
const ids = new Set();
let codePoints = 0, outputChecks = 0;
const answerMap = {};

async function main() {
  for (const p of allProblems) {
    if (ids.has(p.id)) errors.push(`题目 id 重复: ${p.id}`);
    ids.add(p.id);
    const ans = { analysis: p.analysis || '' };

    if (p.type === 'code') {
      if (!p.solution) { errors.push(`${p.id} 缺少 solution`); continue; }
      if (!Array.isArray(p.tests) || !p.tests.length) { errors.push(`${p.id} 缺少测试用例`); continue; }
      ans.outs = [];
      for (let i = 0; i < p.tests.length; i++) {
        const r = await runPython(p.solution, p.tests[i].in, 3000);
        if (!r.ok) {
          errors.push(`${p.id} 标准答案在测试点 ${i + 1} 运行失败: ${r.err.split('\n')[0]}`);
          ans.outs.push('');
        } else {
          ans.outs.push(r.out);
          codePoints++;
        }
      }
    } else if (p.type === 'output') {
      const r = await runPython(p.snippet, '', 3000);
      if (!r.ok) {
        errors.push(`${p.id} 读程序题代码无法运行: ${r.err.split('\n')[0]}`);
      } else {
        outputChecks++;
        if (normalize(r.out) !== normalize(p.answer)) {
          errors.push(`${p.id} 答案不一致: 题目写的是 ${JSON.stringify(p.answer)}，实际运行是 ${JSON.stringify(normalize(r.out))}`);
        }
      }
      ans.answer = p.answer;
    } else if (p.type === 'choice') {
      if (!Array.isArray(p.options) || !Number.isInteger(p.answer) || p.answer < 0 || p.answer >= p.options.length) {
        errors.push(`${p.id} 选择题答案或选项有误`);
      }
      ans.answer = p.answer;
    } else if (p.type === 'judge') {
      if (typeof p.answer !== 'boolean') errors.push(`${p.id} 判断题答案必须是 true/false`);
      ans.answer = p.answer;
    } else if (p.type === 'fill') {
      if (!Array.isArray(p.answer) || !p.answer.length) errors.push(`${p.id} 填空题缺少答案`);
      ans.answer = p.answer || [];
    } else {
      errors.push(`${p.id} 未知题型 ${p.type}`);
    }
    answerMap[p.id] = ans;
  }

  if (errors.length) {
    console.error('\n构建失败，共 ' + errors.length + ' 个问题：');
    errors.forEach(e => console.error(' - ' + e));
    process.exitCode = 1;
    return;
  }

  const dataProblems = weeks.map(w => ({
    id: w.id,
    title: w.title,
    topic: w.topic,
    exam: !!w.exam,
    knowledge: w.knowledge,
    problems: w.problems.map(p => {
      const q = {
        id: p.id, type: p.type, title: p.title, points: p.points, desc: p.desc
      };
      if (p.adv) q.adv = true;
      if (p.options) q.options = p.options;
      if (p.snippet) q.snippet = p.snippet;
      if (p.starter) q.starter = p.starter;
      if (p.tests) q.tests = p.tests.map(t => ({ in: t.in || '' }));
      return q;
    })
  }));

  const totalPoints = weeks.reduce((a, w) => a + w.problems.reduce((b, p) => b + p.points, 0), 0);
  const totalProblems = allProblems.length;
  const data = {
    meta: {
      title: '初一信息科技 Python OJ',
      school: '初一信息科技',
      teacherPassword: hashPwd(TEACHER_PASSWORD),
      version: 1,
      totalProblems,
      totalPoints
    },
    weeks: dataProblems
  };

  fs.writeFileSync(path.join(ROOT, 'js/data.js'),
    '/* 由 tools/build.js 自动生成，请勿直接编辑；改题请改 tools/weeks/*.js 后重新构建 */\n' +
    'window.OJ_DATA = ' + JSON.stringify(data, null, 2) + ';\n', 'utf8');

  const b64 = Buffer.from(JSON.stringify(answerMap), 'utf8').toString('base64');
  fs.writeFileSync(path.join(ROOT, 'js/answers.js'),
    '/* 由 tools/build.js 自动生成：判题答案数据 */\nwindow.OJ_ANSWERS_B64 = ' + JSON.stringify(b64) + ';\n', 'utf8');

  // 教师参考答案
  const lines = ['# 初一信息科技 Python OJ · 教师参考答案', '', `共 ${totalProblems} 题 / ${totalPoints} 分`, ''];
  weeks.forEach(w => {
    lines.push(`## 第 ${w.id} 周 · ${w.title}（${w.topic}）`);
    w.problems.forEach(p => {
      lines.push(`### ${p.id} ${p.title}（${p.points} 分）`);
      if (p.type === 'choice') lines.push(`答案：${String.fromCharCode(65 + p.answer)}. ${p.options[p.answer]}`);
      else if (p.type === 'judge') lines.push(`答案：${p.answer ? '正确' : '错误'}`);
      else if (p.type === 'output') lines.push('答案：\n```\n' + p.answer + '\n```');
      else if (p.type === 'fill') lines.push('答案：`' + p.answer.join('` 或 `') + '`');
      else if (p.type === 'code') lines.push('参考代码：\n```python\n' + p.solution + '\n```');
      if (p.analysis) lines.push('讲评：' + p.analysis);
      lines.push('');
    });
  });
  fs.writeFileSync(path.join(__dirname, 'answer-key.md'), lines.join('\n'), 'utf8');

  console.log(`构建完成：${totalProblems} 题 / ${totalPoints} 分`);
  console.log(`已实跑编程题测试点 ${codePoints} 个，校验读程序题 ${outputChecks} 道。`);
}

main();
