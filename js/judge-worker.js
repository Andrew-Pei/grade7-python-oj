/* 判题 Worker：在独立线程里用 Skulpt 运行 Python 3，死循环不会卡住页面 */
/* global importScripts, Sk, postMessage, onmessage */
importScripts('../vendor/skulpt.min.js', '../vendor/skulpt-stdlib.js');

onmessage = function (e) {
  const msg = e.data;
  const out = [];
  const lines = String(msg.input || '').split('\n');
  let li = 0;
  try {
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
      execLimit: msg.timeout || 2000
    });
    Sk.misceval.asyncToPromise(function () {
      return Sk.importMainWithBody('<stdin>', false, msg.code, true);
    }).then(function () {
      postMessage({ id: msg.id, ok: true, out: out.join('') });
    }, function (err) {
      postMessage({ id: msg.id, ok: false, err: String((err && err.message) || err) });
    });
  } catch (err) {
    postMessage({ id: msg.id, ok: false, err: String((err && err.message) || err) });
  }
};
