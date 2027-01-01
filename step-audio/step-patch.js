(function () {
  var S = window.STEPD;
  if (!S) return;
  var BASE = 'https://workjobs1724-edu.github.io/manahij/step-audio/';

  S.audio = S.audio || {};
  var A = {
    audio4: 'audio4.mp3', audio5: 'audio5.mp3', audio12: 'audio12.mp3',
    books: 'books.mp3', borrow: 'borrow.mp3', car: 'car.mp3', cast: 'cast.mp3',
    chair: 'chair.mp3', class: 'class.mp3', lab: 'lab.mp3', market: 'market.mp3',
    meal: 'meal.mp3', mixed19: 'mixed19.mp3', mixed22: 'mixed22.mp3', mixed24: 'mixed24.mp3',
    parcel: 'parcel.mp3', patient: 'patient.mp3', restaurant: 'restaurant.mp3',
    teacher: 'teacher.mp3', tour: 'tour.mp3', warm: 'warm.mp3',
    stepr01: 'step-r01-research-task.mp3',
    stepr02: 'step-r02-great-mosque-of-cordoba.mp3',
    stepr03: 'step-r03-ikea.mp3',
    stepr04: 'step-r04-new-zealand-housing-crisis.mp3',
    stepr05: 'step-r05-airlines.mp3',
    stepr06: 'step-r06-eiffel-tower.mp3',
    stepr07: 'step-r07-survey.mp3',
    stepr08: 'step-r08-queen-elizabeth-ii.mp3',
    stepr09: 'step-r09-overfishing.mp3',
    stepr10: 'step-r10-pepsi.mp3',
    stepr11: 'step-r11-the-telescope.mp3',
    stepr12: 'step-r12-life-expectancy.mp3',
    stepr13: 'step-r13-music-and-shopping-choices.mp3'
  };
  for (var k in A) {
    if (!S.audio[k]) S.audio[k] = { module: 'audioData', file: A[k], mime: 'audio/mpeg', kind: 'original' };
  }

  var RECS = [
    ['stepr01', 'Research Task', 'محادثة'],
    ['stepr02', 'Great Mosque of Cordoba', 'محاضرة'],
    ['stepr03', 'IKEA', 'محاضرة'],
    ['stepr04', 'New Zealand Housing Crisis', 'محاضرة'],
    ['stepr05', 'Airlines', 'محاضرة'],
    ['stepr06', 'Eiffel Tower', 'محاضرة'],
    ['stepr07', 'Survey', 'حوار'],
    ['stepr08', 'Queen Elizabeth II', 'محاضرة'],
    ['stepr09', 'Overfishing', 'محاضرة'],
    ['stepr10', 'Pepsi', 'محاضرة'],
    ['stepr11', 'The Telescope', 'محاضرة'],
    ['stepr12', 'Life Expectancy (نموذج ٢٦)', 'حوار'],
    ['stepr13', 'Music and Shopping Choices (نموذج ٢٦)', 'حوار']
  ];

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function renderRecs() {
    if (location.hash.indexOf('#/step/listening') !== 0) return;
    if (document.getElementById('st-steprecs')) return;
    var app = document.getElementById('app');
    if (!app || !app.innerHTML) return;
    var box = document.createElement('div');
    box.id = 'st-steprecs';
    box.className = 'st-sec';
    var h = '<h3>تسجيلات STEP الأصلية</h3><p class="sub">' + RECS.length +
      ' تسجيل استماع حقيقي من نماذج STEP. اسمع التسجيل مرة، ثم أجب من غير ما ترجع للنص.</p><div class="st-grid2">';
    for (var i = 0; i < RECS.length; i++) {
      var key = RECS[i][0];
      h += '<div class="st-item"><h4>' + esc(RECS[i][1]) + '</h4><p>' + esc(RECS[i][2]) + '</p>' +
        '<div class="st-audio"><audio controls preload="metadata" src="' + BASE + A[key] + '"></audio></div></div>';
    }
    h += '</div>';
    box.innerHTML = h;
    app.appendChild(box);
  }

  /* ---------------- short answer drill ---------------- */

  var SHORT = null;

  var ARD = '٠١٢٣٤٥٦٧٨٩';

  function norm(s) {
    s = String(s == null ? '' : s).toLowerCase();
    s = s.replace(/[٠-٩]/g, function (c) { return String(ARD.indexOf(c)); });
    s = s.replace(/[إأآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
    s = s.replace(/[^a-z0-9\u0600-\u06FF ]+/g, ' ');
    s = s.replace(/\b(the|a|an)\b/g, ' ');
    return s.replace(/\s+/g, ' ').trim();
  }

  function bigrams(s) {
    var out = {};
    for (var i = 0; i < s.length - 1; i++) {
      var g = s.substr(i, 2);
      out[g] = (out[g] || 0) + 1;
    }
    return out;
  }

  function dice(a, b) {
    if (a === b) return 1;
    if (a.length < 2 || b.length < 2) return a === b ? 1 : 0;
    var A2 = bigrams(a), B2 = bigrams(b), inter = 0, total = 0, g;
    for (g in A2) { if (B2[g]) inter += Math.min(A2[g], B2[g]); total += A2[g]; }
    for (g in B2) total += B2[g];
    return (2 * inter) / total;
  }

  function judge(userText, keyText) {
    var u = norm(userText), kk = norm(keyText);
    if (!u) return { ok: false, near: false };
    if (u === kk) return { ok: true, near: true };
    if (kk.length >= 4 && (u.indexOf(kk) >= 0 || kk.indexOf(u) >= 0) && Math.abs(u.length - kk.length) <= Math.max(12, kk.length * 0.5)) {
      return { ok: true, near: true };
    }
    var d = dice(u, kk);
    if (d >= 0.86) return { ok: true, near: true };
    if (d >= 0.66) return { ok: false, near: true };
    return { ok: false, near: false };
  }

  var SA = { area: 'all', list: [], idx: 0, answered: {}, picked: null };

  function saBuild() {
    var all = (SHORT && SHORT.items) || [];
    SA.list = all.filter(function (x) { return SA.area === 'all' || x.a === SA.area; });
    SA.idx = 0;
    SA.picked = null;
  }

  function saPaint() {
    var box = document.getElementById('st-short-body');
    if (!box) return;
    var it = SA.list[SA.idx];
    if (!it) { box.innerHTML = '<p class="sub">مفيش أسئلة في القسم ده.</p>'; return; }
    var pas = it.p ? (SHORT.passages || {})[it.p] : '';
    var rec = SA.answered[it.id];
    var h = '<p class="sub">السؤال ' + (SA.idx + 1) + ' من ' + SA.list.length + '</p>';
    if (pas) h += '<div class="st-passage"><p>' + esc(pas) + '</p></div>';
    h += '<div class="st-sec"><h3>' + esc(it.q) + '</h3>';
    h += '<input id="st-sa-input" type="text" dir="auto" style="width:100%;padding:10px 12px;border:1px solid var(--line);border-radius:10px;font:inherit;margin:10px 0" placeholder="اكتب إجابتك بالإنجليزي هنا" value="' + (rec ? esc(rec.user) : '') + '">';
    h += '<div class="st-actions"><button class="st-btn" id="st-sa-check">تحقّق</button>' +
      '<button class="st-btn ghost" id="st-sa-next">التالي</button>' +
      '<button class="st-btn soft" id="st-sa-show">ورّيني الإجابة</button></div>';
    if (rec) {
      var cls = rec.ok ? 'st-tag' : 'st-tag';
      h += '<div class="st-sec" style="margin-top:12px">' +
        '<p><strong>' + (rec.ok ? 'إجابة صحيحة ✓' : (rec.near ? 'قريب… راجع الإجابة' : 'مش صح')) + '</strong></p>' +
        '<p class="sub">الإجابة الصح: <span dir="ltr">' + esc(it.k) + '</span></p></div>';
    }
    h += '</div>';
    box.innerHTML = h;
    var inp = document.getElementById('st-sa-input');
    if (inp) {
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') document.getElementById('st-sa-check').click(); });
    }
    document.getElementById('st-sa-check').addEventListener('click', function () {
      var v = (document.getElementById('st-sa-input').value || '').trim();
      if (!v) return;
      var r = judge(v, it.k);
      SA.answered[it.id] = { user: v, ok: r.ok, near: r.near };
      saPaint();
    });
    document.getElementById('st-sa-show').addEventListener('click', function () {
      var v = (document.getElementById('st-sa-input').value || '').trim();
      if (!SA.answered[it.id]) SA.answered[it.id] = { user: v, ok: false, near: false };
      saPaint();
    });
    document.getElementById('st-sa-next').addEventListener('click', function () {
      if (SA.idx + 1 >= SA.list.length) { SA.idx = 0; } else { SA.idx++; }
      saPaint();
    });
  }

  function renderShort() {
    if (location.hash.indexOf('#/step/practice') !== 0) return;
    if (document.getElementById('st-short')) return;
    var app = document.getElementById('app');
    if (!app || !app.innerHTML || !SHORT) return;
    saBuild();
    var box = document.createElement('div');
    box.id = 'st-short';
    box.className = 'st-sec';
    var h = '<h3>بنك الأسئلة — إجابة قصيرة</h3>' +
      '<p class="sub">' + (SHORT.items || []).length + ' سؤال من نماذج STEP: اكتب إجابتك، والتصحيح بمطابقة تقريبية، والإجابة الصح تظهر بعد الإجابة.</p>' +
      '<div class="st-actions" style="margin-bottom:8px">' +
      '<button class="st-btn' + (SA.area === 'all' ? '' : ' ghost') + '" data-sa="all">كل الأقسام</button>' +
      '<button class="st-btn' + (SA.area === 'read' ? '' : ' ghost') + '" data-sa="read">فهم المقروء</button>' +
      '<button class="st-btn' + (SA.area === 'grammar' ? '' : ' ghost') + '" data-sa="grammar">التراكيب النحوية</button>' +
      '</div><div id="st-short-body"></div>';
    box.innerHTML = h;
    app.appendChild(box);
    [].forEach.call(box.querySelectorAll('[data-sa]'), function (b) {
      b.addEventListener('click', function () {
        SA.area = b.getAttribute('data-sa');
        saBuild();
        [].forEach.call(box.querySelectorAll('[data-sa]'), function (x) {
          x.className = 'st-btn' + (x.getAttribute('data-sa') === SA.area ? '' : ' ghost');
        });
        saPaint();
      });
    });
    saPaint();
  }

  /* ---------------- loading ---------------- */

  function loadBank() {
    if (!S.bankItems) S.bankItems = [];
    if (!S.drillIds) S.drillIds = [];
    var have = {}, seen = {}, i;
    for (i = 0; i < S.bankItems.length; i++) have[S.bankItems[i].id] = 1;
    for (i = 0; i < S.drillIds.length; i++) seen[S.drillIds[i]] = 1;
    fetch(BASE + 'step-bank.json', { cache: 'no-cache' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var items = (d && d.items) || [], added = 0;
        for (var n = 0; n < items.length; n++) {
          var it = items[n];
          if (have[it.id]) continue;
          S.bankItems.push(it);
          if (!seen[it.id]) { S.drillIds.push(it.id); seen[it.id] = 1; }
          added++;
        }
        if (added) { try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) {} }
      })
      .catch(function () {});
  }

  function loadShort() {
    fetch(BASE + 'step-short.json', { cache: 'no-cache' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        SHORT = d;
        if (location.hash.indexOf('#/step/practice') === 0) {
          var old = document.getElementById('st-short');
          if (old) old.remove();
          renderShort();
        }
      })
      .catch(function () {});
  }

  function onRoute() {
    setTimeout(renderRecs, 60);
    setTimeout(renderShort, 80);
  }

  window.addEventListener('hashchange', onRoute);

  function boot() {
    loadBank();
    loadShort();
    setTimeout(renderRecs, 300);
    setTimeout(renderShort, 320);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
