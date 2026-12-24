/* code17: written items with no machine-checkable answer are shown as "show the model answer",
   never graded right/wrong, and excluded from the score total. */
(function () {
  function ungraded(q) {
    if (!q) return false;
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

/* order items: the rows are listed in the answer's own sequence, so shuffle the row
   order too. Each row keeps its own select id, so grading is unaffected. */
(function () {
  function hash(s) { var h = 2166136261, i; for (i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; } return h; }
  function rng(seed) { var s = seed >>> 0; return function () { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  function shuffleRows() {
    try {
      if (typeof items !== 'function' || typeof st === 'undefined' || !st || !st.l) return;
      var lid = st.l.id || '';
      ['q', 'g', 'e'].forEach(function (key) {
        var arr = items(key) || [];
        arr.forEach(function (q, k) {
          if (!q || q.t !== 'order') return;
          var fb = document.getElementById('fb' + key + k);
          var box = fb && fb.parentNode; if (!box) return;
          var rows = [], kids = box.children, i;
          for (i = 0; i < kids.length; i++) if (kids[i].classList && kids[i].classList.contains('mrow')) rows.push(kids[i]);
          if (rows.length < 2) return;
          var seed = hash(lid + '|order|' + key + k);
          if (box.getAttribute('data-oshuf') === String(seed)) return;
          var r = rng(seed), a = rows.slice(), j, t;
          for (j = a.length - 1; j > 0; j--) { var n = Math.floor(r() * (j + 1)); t = a[j]; a[j] = a[n]; a[n] = t; }
          for (j = 0; j < a.length; j++) box.appendChild(a[j]);
          box.setAttribute('data-oshuf', String(seed));
        });
      });
    } catch (e) {}
  }
  window.__shuffleRows = shuffleRows;
  ['quiz', 'prac', 'render', 'setTab'].forEach(function (name) {
    var orig = window[name];
    if (typeof orig !== 'function') return;
    window[name] = function () { var r = orig.apply(this, arguments); try { shuffleRows(); } catch (e) {} return r; };
  });
  setTimeout(shuffleRows, 600);
})();
