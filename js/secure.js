/* 答案数据解码：题干与答案分文件，避免测评答案直接以明文出现在题库文件里 */
(function () {
  'use strict';
  var map = {};
  try {
    var bin = atob(window.OJ_ANSWERS_B64 || '');
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    map = JSON.parse(new TextDecoder('utf-8').decode(bytes));
  } catch (e) {
    console.error('答案数据加载失败，请检查 js/answers.js', e);
  }
  window.OJAnswers = {
    get: function (pid) { return map[pid] || {}; },
    outs: function (pid) { return (map[pid] || {}).outs || []; }
  };
})();
