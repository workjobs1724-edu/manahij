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
