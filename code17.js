/* code17: written items with no machine-checkable answer are shown as "show the model answer",
   never graded right/wrong, and excluded from the score total. */
(function () {
  function ungraded(q) {
    if (!q) return false;
    if (q.t === 'open') return true;
    if (['mc', 'tf', 'match', 'order', 'multi'].indexOf(q.t) >= 0) return false;
    if (q.acc && q.acc.length) return false;
    if (typeof q.a === 'string' && q.a) return false;
    return true;
  }
  window.__ungraded = ungraded;

  function relabel() {
    try {
      if (typeof items !== 'function' || typeof st === 'undefined' || !st || !st.l) return;
      ['q', 'g', 'e'].forEach(function (key) {
        var arr = items(key) || [];
        arr.forEach(function (q, k) {
          if (!ungraded(q)) return;
          var sel = 'button[onclick="chk(\'' + key + '\',' + k + ')"]';
          var btns = document.querySelectorAll(sel);
          for (var i = 0; i < btns.length; i++) {
            if (btns[i].textContent.trim() !== 'شوف الإجابة') btns[i].textContent = 'شوف الإجابة';
          }
          if (!btns.length) {
            var fb = document.getElementById('fb' + key + k);
            if (!fb || !fb.parentNode) return;
            if (fb.parentNode.querySelector('button[data-open="' + key + k + '"]')) return;
            var b = document.createElement('button');
            b.className = 'btn alt';
            b.setAttribute('data-open', key + k);
            b.textContent = 'شوف الإجابة';
            b.onclick = function () { window.chk(key, k); };
            fb.parentNode.insertBefore(b, fb);
          }
        });
      });
    } catch (e) {}
  }
  window.__relabelOpen = relabel;

  ['quiz', 'prac', 'render', 'setTab'].forEach(function (name) {
    var orig = window[name];
    if (typeof orig !== 'function') return;
    window[name] = function () {
      var r = orig.apply(this, arguments);
      try { relabel(); } catch (e) {}
      return r;
    };
  });

  /* some banks have shifted fields: acc holds the difficulty word and hint holds
     the accepted answers. Repair that in memory before grading so the page never
     freezes on (q.acc||[]).concat(...) and the model answer is a value, not a letter. */
  function repairItem(q) {
    try {
      if (!q) return q;
      if (typeof q.acc === 'string') {
        var v = q.acc.trim();
        if (/^(سهل|متوسط|صعب|easy|medium|hard)$/i.test(v) && Array.isArray(q.hint)) {
          q.acc = q.hint.slice();
          q.hint = q.lvl;
          q.lvl = v;
        } else {
          q.acc = v ? [v] : [];
        }
      } else if (q.acc && !Array.isArray(q.acc)) {
        q.acc = [];
      }
    } catch (e) {}
    return q;
  }
  window.__repairItem = repairItem;
  ['q', 'g', 'e'].forEach(function (key) {
    var orig = window.items;
    if (typeof orig !== 'function') return;
  });
  var oItems = window.items;
  if (typeof oItems === 'function') {
    window.items = function (key) {
      var arr = oItems.apply(this, arguments);
      try { if (arr && arr.length) for (var i = 0; i < arr.length; i++) repairItem(arr[i]); } catch (e) {}
      return arr;
    };
  }
  var oc = window.chk;
  if (typeof oc === 'function') {
    window.chk = function (key, k) {
      try {
        var q = (typeof items === 'function') ? items(key)[k] : null;
        if (q && ungraded(q)) {
          var fb = document.getElementById('fb' + key + k);
          var txt = q.answer_key || q.a || '';
          if (fb) {
            fb.className = 'fb ok';
            fb.textContent = 'الإجابة النموذجية: ' + txt;
          }
          var btns = document.querySelectorAll('button[onclick="chk(\'' + key + '\',' + k + ')"]');
          for (var i = 0; i < btns.length; i++) { btns[i].disabled = true; }
          return;
        }
      } catch (e) {}
      return oc.apply(this, arguments);
    };
  }

  setTimeout(relabel, 400);
})();

/* shuffle option order at render time only: buttons carry their original index in
   onclick, so grading is unchanged; the visible position of the right answer varies. */
(function () {
  function hash(s) { var h = 2166136261, i; for (i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; } return h; }
  function rng(seed) { var s = seed >>> 0; return function () { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  function shuffleAll() {
    try {
      var groups = {}, i;
      var opts = document.querySelectorAll('.opt');
      for (i = 0; i < opts.length; i++) {
        var p = opts[i].parentNode; if (!p) continue;
        if (!p.__gid) { p.__gid = 'g' + i; groups[p.__gid] = { el: p, nodes: [] }; }
        groups[p.__gid].nodes.push(opts[i]);
      }
      var lid = (typeof st !== 'undefined' && st && st.l && st.l.id) || '';
      for (var g in groups) {
        var grp = groups[g], nodes = grp.nodes;
        if (nodes.length < 2) continue;
        var firstId = nodes[0].id || '';
        var seed = hash(lid + '|' + firstId);
        if (grp.el.getAttribute('data-shuf') === String(seed)) continue;
        var r = rng(seed), arr = nodes.slice(), j, t;
        for (j = arr.length - 1; j > 0; j--) { var n = Math.floor(r() * (j + 1)); t = arr[j]; arr[j] = arr[n]; arr[n] = t; }
        var frag = document.createDocumentFragment();
        for (j = 0; j < arr.length; j++) frag.appendChild(arr[j]);
        grp.el.appendChild(frag);
        grp.el.setAttribute('data-shuf', String(seed));
      }
    } catch (e) {}
  }
  window.__shuffleOpts = shuffleAll;
  ['quiz', 'prac', 'render', 'setTab'].forEach(function (name) {
    var orig = window[name];
    if (typeof orig !== 'function') return;
    window[name] = function () { var r = orig.apply(this, arguments); try { shuffleAll(); } catch (e) {} return r; };
  });
  setTimeout(shuffleAll, 500);
})();

/* decimal notation: the same number is stored with «٫», «,» or «.» in different banks,
   and norm() turns «.» into a space and strips «,», so a student writing the book's
   notation is marked wrong. Normalise the separators before norm() sees them. */
(function () {
  var on = window.norm;
  if (typeof on !== 'function') return;
  window.norm = function (s) {
    try {
      if (typeof s === 'string') {
        s = s.replace(/\u066B/g, '.');
        s = s.replace(/([0-9\u0660-\u0669]),(?=[0-9\u0660-\u0669]{1,3}(?![0-9\u0660-\u0669]))/g, '$1.');
      }
    } catch (e) {}
    return on.call(this, s);
  };
})();

/* passage: some banks carry a reading text in q.passage that the question depends on.
   The core renderer does not know the field, so the text is inserted above the
   question of every card that has one. */
(function () {
  function build() {
    try {
      var body = document.getElementById('body');
      if (!body || typeof items !== 'function' || typeof st === 'undefined' || !st) return;
      var list = (st.tab === 'prac') ? (items('g') || []) : ((items('q') || []).concat(items('e') || []));
      var cards = body.querySelectorAll('.q');
      for (var i = 0; i < cards.length && i < list.length; i++) {
        var q = list[i];
        if (!q || !q.passage) continue;
        var card = cards[i];
        if (card.getAttribute('data-psg')) continue;
        var d = document.createElement('div');
        d.className = 'passage';
        d.setAttribute('dir', 'rtl');
        d.style.cssText = 'background:#f2f8f4;border:1px solid #cfe3d6;border-radius:10px;padding:10px 12px;margin:6px 0 10px;line-height:2;white-space:pre-wrap';
        d.textContent = String(q.passage);
        card.insertBefore(d, card.firstChild);
        card.setAttribute('data-psg', '1');
      }
    } catch (e) {}
  }
  window.__passages = build;
  ['quiz', 'prac', 'render', 'setTab'].forEach(function (n) {
    var o = window[n];
    if (typeof o !== 'function') return;
    window[n] = function () { var r = o.apply(this, arguments); try { build(); } catch (e) {} return r; };
  });
  setTimeout(build, 700);
})();

/* bank 404 guard: q6b asks for q<grade><subject>.json on every lesson, but only these
   banks exist. Requesting a missing one costs a failed round trip on every lesson of
   that subject (all of grade 7-9, most of 1-3). Answer from memory instead; add a name
   here when a new bank file ships. */
(function () {
  var HAVE = {'q1ar.json': 1, 'q2ar.json': 1, 'q2en.json': 1, 'q2sci.json': 1, 'q3ar.json': 1, 'q3sci.json': 1, 'q4ar.json': 1, 'q4en.json': 1, 'q4isl.json': 1, 'q4life.json': 1, 'q4math.json': 1, 'q4sci.json': 1, 'q4soc.json': 1, 'q5ar.json': 1, 'q5en.json': 1, 'q5isl.json': 1, 'q5life.json': 1, 'q5math.json': 1, 'q5sci.json': 1, 'q5soc.json': 1, 'q6ar.json': 1, 'q6en.json': 1, 'q6isl.json': 1, 'q6life.json': 1, 'q6math.json': 1, 'q6sci.json': 1, 'q6soc.json': 1, 'q7math.json': 1, 'q7sci.json': 1};
  var of = window.fetch;
  if (typeof of !== 'function') return;
  window.fetch = function (u, o) {
    try {
      var s = (typeof u === 'string') ? u : (u && u.url) || '';
      var m = /^(q\d+[a-z]+\.json)(\?.*)?$/.exec(s);
      if (m && !HAVE[m[1]]) {
        return Promise.resolve(new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } }));
      }
    } catch (e) {}
    return of.apply(this, arguments);
  };
})();

/* two-choice true/false items are written as mc in several banks: two options only,
   and the options are true/false or صح/خطأ. The mc renderer shows the two option
   texts and grades by index; shown as tf the student gets the familiar صح/خطأ
   buttons and the same key. Converted at render time, the data is untouched. */
(function () {
  var T = { 'صح': 1, 'صواب': 1, 'صحيحة': 1, 'صحيح': 1, 'true': 1, 't': 1, 'yes': 1, 'نعم': 1 };
  var F = { 'خطأ': 1, 'خاطئة': 1, 'خطا': 1, 'غير صحيحة': 1, 'غير صحيح': 1, 'غير صواب': 1, 'غلط': 1, 'false': 1, 'f': 1, 'no': 1, 'لا': 1 };
  function k(s) { return String(s == null ? '' : s).trim().toLowerCase().replace(/[.،!]/g, '').replace(/\s+/g, ' '); }
  function coerce(q) {
    if (!q || q.t !== 'mc' || !q.o || q.o.length !== 2) return q;
    var a = k(q.o[0]), b = k(q.o[1]);
    var va = T[a] ? 1 : (F[a] ? 0 : -1), vb = T[b] ? 1 : (F[b] ? 0 : -1);
    if (va < 0 || vb < 0 || va === vb) return q;
    var idx = (typeof q.a === 'number') ? q.a : parseInt(q.a, 10);
    if (idx !== 0 && idx !== 1) return q;
    q.t = 'tf';
    q.a = (idx === 0 ? va : vb);
    return q;
  }
  window.__tfcoerce = coerce;
  var oS = window.setHtml;
  if (typeof oS === 'function') {
    window.setHtml = function (list) {
      try { if (list && list.length) for (var i = 0; i < list.length; i++) coerce(list[i]); } catch (e) {}
      return oS.apply(this, arguments);
    };
  }
})();
