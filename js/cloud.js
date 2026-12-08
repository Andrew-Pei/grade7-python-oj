/* 云端同步：基于 Supabase（PostgREST）。
 * 未配置 cloud-config.js 时 init() 返回 false，主程序自动退回纯本机模式。
 * 写入走 RPC 函数 oj_submit（只在分数变高时更新），读取走表查询。 */
(function () {
  'use strict';
  var cfg = window.OJ_CLOUD_CONFIG || {};
  var base = String(cfg.url || '').replace(/\/+$/, '');
  var key = String(cfg.anonKey || '');
  var ok = !!(base && key);
  var listeners = [];

  function headers() {
    var h = { 'apikey': key, 'Content-Type': 'application/json' };
    // 旧版 anon key 是 JWT，可同时放进 Authorization；新版 sb_publishable_ 只需 apikey
    if (/^eyJ/.test(key)) h['Authorization'] = 'Bearer ' + key;
    return h;
  }

  function studentKey(name, klass) {
    return String(name || '').trim() + '|' + String(klass || '').trim();
  }

  function init() { return ok; }

  function onChange(cb) {
    if (typeof cb === 'function') listeners.push(cb);
  }

  function emit(v) {
    listeners.forEach(function (cb) { try { cb(v); } catch (e) {} });
  }

  function request(path, opts) {
    return fetch(base + path, opts).then(function (r) {
      if (!r.ok) return { ok: false, rows: [], error: 'HTTP ' + r.status };
      return r.text().then(function (t) {
        var rows = [];
        try { rows = t ? JSON.parse(t) : []; } catch (e) { rows = []; }
        return { ok: true, rows: rows };
      });
    }).catch(function (e) {
      return { ok: false, rows: [], error: String(e && e.message || e) };
    });
  }

  /* 上报一次提交：score 只会变大不会变小 */
  function push(rec) {
    if (!ok) return Promise.resolve({ ok: false });
    var body = {
      p_name: String(rec.name || ''),
      p_klass: String(rec.klass || ''),
      p_pid: String(rec.pid || ''),
      p_score: Number(rec.score) || 0,
      p_max: Number(rec.maxScore) || 0,
      p_status: String(rec.status || ''),
      p_tries: Number(rec.tries) || 1,
      p_machine: String(rec.machineId || '')
    };
    return request('/rest/v1/rpc/oj_submit', {
      method: 'POST', headers: headers(), body: JSON.stringify(body)
    }).then(function (r) { return { ok: r.ok, error: r.error }; });
  }

  function pullMine(name, klass) {
    if (!ok) return Promise.resolve({ ok: false, rows: [] });
    var q = '/rest/v1/oj_scores?select=*&student_key=eq.' +
      encodeURIComponent(studentKey(name, klass)) + '&order=pid.asc';
    return request(q, { headers: headers() });
  }

  /* sinceIso 为空时全量拉取；否则只取该时间之后有变动的记录（增量）
   * Supabase 单次最多返回 1000 行，这里按页拉取直到取完 */
  function pullAll(sinceIso) {
    if (!ok) return Promise.resolve({ ok: false, rows: [] });
    var PAGE = 1000, all = [];
    function fetchPage(offset) {
      var q = '/rest/v1/oj_scores?select=*&order=submitted_at.asc,id.asc&limit=' + PAGE + '&offset=' + offset;
      if (sinceIso) q += '&submitted_at=gt.' + encodeURIComponent(sinceIso);
      return request(q, { headers: headers() }).then(function (r) {
        if (!r.ok) return { ok: false, rows: [], error: r.error };
        all = all.concat(r.rows);
        if (r.rows.length < PAGE || all.length >= 200000) return { ok: true, rows: all };
        return fetchPage(offset + PAGE);
      });
    }
    return fetchPage(0);
  }

  window.OJCloud = {
    init: init,
    onChange: onChange,
    emit: emit,
    push: push,
    pullMine: pullMine,
    pullAll: pullAll,
    studentKey: studentKey,
    get configured() { return ok; }
  };
})();
