/* 判题引擎：Python 用浏览器内 Skulpt 解释器，客观题直接比对 */
(function () {
  'use strict';

  var worker = null;
  var pending = {};
  var seq = 0;
  var workerBroken = false;

  function normalize(s) {
    return String(s == null ? '' : s)
      .replace(/\r\n/g, '\n').replace(/\r/g, '\n')
      .split('\n').map(function (l) { return l.replace(/[ \t]+$/g, ''); }).join('\n')
      .replace(/\n+$/, '');
  }

  function noSpace(s) {
    return String(s == null ? '' : s).replace(/\s+/g, '').toLowerCase();
  }

  /* 输出比对：逐行、逐词；数字按数值比较，允许 1e-6 误差 */
  function compareOutput(actual, expected) {
    var a = normalize(actual), b = normalize(expected);
    if (a === b) return true;
    var la = a.split('\n'), lb = b.split('\n');
    if (la.length !== lb.length) return false;
    for (var i = 0; i < la.length; i++) {
      var ta = la[i].trim().split(/\s+/).filter(Boolean);
      var tb = lb[i].trim().split(/\s+/).filter(Boolean);
      if (ta.length !== tb.length) return false;
      for (var j = 0; j < ta.length; j++) {
        var x = ta[j], y = tb[j];
        if (x === y) continue;
        var nx = Number(x), ny = Number(y);
        if (!isNaN(nx) && !isNaN(ny) && x.trim() !== '' && y.trim() !== '' && Math.abs(nx - ny) <= 1e-6) continue;
        return false;
      }
    }
    return true;
  }

  function classify(err) {
    var s = String(err || '');
    if (/Time limit exceeded|run time limit/i.test(s)) return 'TLE';
    if (/SyntaxError|IndentationError|TabError|ParseError|invalid syntax|unexpected indent|unexpected token|bad input|invalid character/i.test(s)) return 'CE';
    return 'RE';
  }

  function cleanError(err) {
    var s = String(err || '').replace(/^ERROR:\s*/i, '');
    var lines = s.split('\n').filter(function (l) {
      var t = l.trim();
      return t && !/^-+$/.test(t) && !/^\s*at\s/.test(t);
    });
    return lines.slice(0, 5).join(' / ').slice(0, 300);
  }

  /* 主线程执行：Worker 不可用时（例如本地 file:// 打开）的降级方案 */
  function runLocal(code, input, timeout) {
    return new Promise(function (resolve) {
      var out = [], lines = String(input || '').split('\n'), li = 0;
      try {
        /* global Sk */
        Sk.configure({
          output: function (s) { out.push(s); },
          read: function (x) {
            if (Sk.builtinFiles === undefined || Sk.builtinFiles.files[x] === undefined) {
              throw 'File not found: ' + x;
            }
            return Sk.builtinFiles.files[x];
          },
          inputfun: function () { return li < lines.length ? lines[li++] : ''; },
          __future__: Sk.python3,
          execLimit: timeout || 2000
        });
        Sk.misceval.asyncToPromise(function () {
          return Sk.importMainWithBody('<stdin>', false, code, true);
        }).then(function () {
          resolve({ status: 'OK', output: out.join('') });
        }, function (err) {
          resolve({ status: classify(err), output: '', error: cleanError(err) });
        });
      } catch (err) {
        resolve({ status: classify(err), output: '', error: cleanError(err) });
      }
    });
  }

  function spawnWorker() {
    if (workerBroken || typeof Worker === 'undefined') return null;
    try {
      if (worker) { try { worker.terminate(); } catch (e) {} }
      worker = new Worker('js/judge-worker.js');
      worker.onmessage = function (e) {
        var d = e.data, p = pending[d.id];
        if (!p) return;
        delete pending[d.id];
        clearTimeout(p.timer);
        p.resolve(d.ok ? { status: 'OK', output: d.out } : { status: classify(d.err), output: '', error: cleanError(d.err) });
      };
      worker.onerror = function () {
        // 本地 file:// 打开时 Worker 常被浏览器拒绝，降级到主线程判题
        workerBroken = true;
        try { worker.terminate(); } catch (e) {}
        worker = null;
        Object.keys(pending).forEach(function (k) {
          var p = pending[k]; delete pending[k]; clearTimeout(p.timer);
          runLocal(p.code, p.input, p.timeout).then(p.resolve);
        });
      };
      return worker;
    } catch (e) { workerBroken = true; return null; }
  }

  function runCode(code, input, timeout) {
    var t = timeout || 2000;
    var w = worker || spawnWorker();
    if (!w) return runLocal(code, input, t);
    return new Promise(function (resolve) {
      var id = ++seq;
      var timer = setTimeout(function () {
        var p = pending[id];
        if (!p) return;
        delete pending[id];
        resolve({ status: 'TLE', output: '', error: '程序运行超过 ' + (t / 1000).toFixed(1) + ' 秒，可能有死循环' });
        try { worker.terminate(); } catch (e) {}
        worker = null;
      }, t + 1200);
      pending[id] = { resolve: resolve, timer: timer, code: code, input: input || '', timeout: t };
      try { w.postMessage({ id: id, code: code, input: input || '', timeout: t }); }
      catch (e) {
        delete pending[id]; clearTimeout(timer);
        workerBroken = true; worker = null;
        runLocal(code, input, t).then(resolve);
      }
    });
  }

  /* 客观题判题（答案从打包数据读取） */
  function checkAnswer(problem, answer) {
    var key = window.OJAnswers.get(problem.id).answer;
    if (problem.type === 'choice') {
      var ok = Number(answer) === key;
      return { pass: ok, expected: String.fromCharCode(65 + key) + '. ' + problem.options[key] };
    }
    if (problem.type === 'judge') {
      var ok2 = (answer === true || answer === 'true') === key;
      return { pass: ok2, expected: key ? '正确' : '错误' };
    }
    if (problem.type === 'output') {
      return { pass: compareOutput(answer, key), expected: key };
    }
    if (problem.type === 'fill') {
      var v = noSpace(answer);
      var hit = (key || []).some(function (a) { return noSpace(a) === v; });
      return { pass: hit, expected: key[0] };
    }
    return { pass: false, expected: '' };
  }

  /* 编程题判题：逐测试点运行，按通过比例给分 */
  async function judgeCode(problem, code) {
    var tests = problem.tests || [];
    var outs = window.OJAnswers.outs(problem.id);
    var details = [];
    var passCount = 0;
    var fatal = null;
    for (var i = 0; i < tests.length; i++) {
      var t = tests[i], expected = outs[i] == null ? '' : outs[i];
      var r = await runCode(code, t.in, 2500);
      if (r.status !== 'OK') {
        details.push({ index: i + 1, pass: false, status: r.status, input: t.in, expected: expected, actual: '', error: r.error });
        if (!fatal || r.status === 'CE') fatal = r.status;
        // 语法错误在每组都一样，不必重复跑完
        if (r.status === 'CE') break;
        continue;
      }
      var ok = compareOutput(r.output, expected);
      if (ok) passCount++;
      details.push({ index: i + 1, pass: ok, status: ok ? 'AC' : 'WA', input: t.in, expected: expected, actual: r.output, error: '' });
    }
    // 若语法错误提前中断，剩余测试点标记同状态
    while (details.length < tests.length) {
      details.push({ index: details.length + 1, pass: false, status: fatal || 'CE', input: '', expected: '', actual: '', error: '同上' });
    }
    var status = 'WA';
    if (fatal) status = fatal;
    else if (passCount === tests.length) status = 'AC';
    var score = Math.round(problem.points * passCount / tests.length);
    return { status: status, score: score, maxScore: problem.points, details: details, passed: passCount, total: tests.length };
  }

  window.OJJudge = {
    runCode: runCode,
    checkAnswer: checkAnswer,
    judgeCode: judgeCode,
    compareOutput: compareOutput,
    normalize: normalize
  };
})();
