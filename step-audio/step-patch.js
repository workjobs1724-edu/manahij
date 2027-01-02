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


  /* ---------------- VOA listening (public domain) ---------------- */

  var VOA_BASE = 'https://workjobs1724-edu.github.io/manahij/voa-audio/';

  var VOA = [
    ['voa-l01-welcome.mp3', '1: Welcome!', 'حوار خدمة/معاملة', 29],
    ['voa-l02-hello-i-m-anna.mp3', '2: Hello, I\'m Anna!', 'حوار خدمة/معاملة', 48],
    ['voa-l03-i-m-here.mp3', '3: I\'m Here!', 'حوار خدمة/معاملة', 120],
    ['voa-l04-what-is-it.mp3', '4: What Is It?', 'حوار خدمة/معاملة', 89],
    ['voa-l05-where-are-you.mp3', '5: Where Are You?', 'مواعيد وأرقام', 60],
    ['voa-l06-where-is-the-gym.mp3', '6: Where Is the Gym?', 'مواعيد وأرقام', 108],
    ['voa-l07-what-are-you-doing.mp3', '7: What Are You Doing?', 'حوار خدمة/معاملة', 149],
    ['voa-l08-are-you-busy.mp3', '8: Are You Busy?', 'حوار خدمة/معاملة', 118],
    ['voa-l09-is-it-cold.mp3', '9: Is It Cold?', 'حوار خدمة/معاملة', 121],
    ['voa-l10-come-over-to-my-place.mp3', '10: Come Over to My Place', 'وصف مكان/جولة', 90],
    ['voa-l11-this-is-my-neighborhood.mp3', '11: This Is My Neighborhood', 'وصف مكان/جولة', 110],
    ['voa-l12-meet-my-family.mp3', '12: Meet My Family', 'حوار خدمة/معاملة', 189],
    ['voa-l13-happy-birthday-william-shakespeare.mp3', '13: Happy Birthday, William Shakespeare!', 'مواعيد وأرقام', 130],
    ['voa-l14-how-about-this.mp3', '14: How About This?', 'حوار خدمة/معاملة', 207],
    ['voa-l15-i-love-people-watching.mp3', '15: I Love People-Watching!', 'حوار خدمة/معاملة', 171],
    ['voa-l16-where-are-you-from.mp3', '16: Where Are You From?', 'مواعيد وأرقام', 205],
    ['voa-l18-she-always-does-that.mp3', '18: She Always Does That', 'حوار خدمة/معاملة', 242],
    ['voa-l19-when-do-i-start.mp3', '19: When Do I Start?', 'حوار خدمة/معاملة', 170],
    ['voa-l20-what-can-you-do.mp3', '20: What Can You Do?', 'حوار خدمة/معاملة', 219],
    ['voa-l21-can-you-come-to-the-party.mp3', '21: Can You Come to the Party?', 'حوار خدمة/معاملة', 177],
    ['voa-l22-next-summer.mp3', '22: Next Summer...', 'حوار خدمة/معاملة', 194],
    ['voa-l23-what-do-you-want.mp3', '23: What Do You Want?', 'حوار خدمة/معاملة', 177],
    ['voa-l24-yesterday-was-amazing.mp3', '24: Yesterday Was Amazing!', 'حوار خدمة/معاملة', 157],
    ['voa-l25-watch-out.mp3', '25: Watch Out!', 'حوار خدمة/معاملة', 149],
    ['voa-l26-this-game-is-fun.mp3', '26: This Game Is Fun!', 'حوار خدمة/معاملة', 122],
    ['voa-l27-i-can-t-come-in.mp3', '27: I Can\'t Come In', 'حوار خدمة/معاملة', 201],
    ['voa-l28-i-passed-it.mp3', '28: I Passed It!', 'حوار خدمة/معاملة', 198],
    ['voa-l29-a-long-time-ago.mp3', '29: A Long Time Ago', 'حوار خدمة/معاملة', 200],
    ['voa-l30-rolling-on-the-river.mp3', '30: Rolling on the River', 'حوار خدمة/معاملة', 199],
    ['voa-l31-take-me-out-to-the-ball-game.mp3', '31: Take Me Out to the Ball Game', 'حوار خدمة/معاملة', 209],
    ['voa-l32-welcome-to-the-treehouse.mp3', '32: Welcome to the Treehouse!', 'وصف مكان/جولة', 228],
    ['voa-l34-what-will-i-do.mp3', '34: What Will I Do?', 'حوار خدمة/معاملة', 244],
    ['voa-l35-let-s-make-dinner.mp3', '35: Let’s Make Dinner!', 'حوار خدمة/معاملة', 166],
    ['voa-l36-i-can-fix-this.mp3', '36: I Can Fix This!', 'حوار خدمة/معاملة', 122],
    ['voa-l37-let-s-agree-to-disagree.mp3', '37: Let\'s Agree to Disagree', 'حوار خدمة/معاملة', 217],
    ['voa-l38-she-s-my-best-friend.mp3', '38: She\'s My Best Friend!', 'حوار خدمة/معاملة', 210],
    ['voa-l39-it-s-unbelievable.mp3', '39: It’s Unbelievable!', 'حوار خدمة/معاملة', 207],
    ['voa-l40-the-woods-are-alive.mp3', '40: The Woods Are Alive', 'حوار خدمة/معاملة', 251],
    ['voa-l41-teamwork-works-best-with-a-team.mp3', '41: Teamwork Works Best With a Team', 'حوار خدمة/معاملة', 212],
    ['voa-l42-i-was-minding-my-own-business.mp3', '42: I Was Minding My Own Business', 'حوار خدمة/معاملة', 181],
    ['voa-l43-time-for-plan-b.mp3', '43: Time for Plan B', 'حوار خدمة/معاملة', 218],
    ['voa-l44-making-healthy-choices.mp3', '44: Making Healthy Choices', 'حوار خدمة/معاملة', 214],
    ['voa-l46-may-i-borrow-that.mp3', '46: May I Borrow That?', 'حوار خدمة/معاملة', 179],
    ['voa-l47-how-can-i-help.mp3', '47: How Can I help?', 'حوار خدمة/معاملة', 191],
    ['voa-l48-have-you-ever.mp3', '48: Have You Ever ...?', 'حوار خدمة/معاملة', 217],
    ['voa-l49-operation-spy.mp3', '49: Operation Spy!', 'حوار خدمة/معاملة', 204],
    ['voa-l50-back-to-school.mp3', '50: Back to School', 'حوار خدمة/معاملة', 201],
    ['voa-l51-a-good-habit.mp3', '51: A Good Habit', 'حوار خدمة/معاملة', 185],
    ['voa-l52-taking-chances.mp3', '52: Taking Chances', 'حوار خدمة/معاملة', 221]
  ];

  function fmtDur(s) {
    s = Math.round(s || 0);
    return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
  }

  function renderVOA() {
    if (location.hash.indexOf('#/step/listening') !== 0) return;
    if (document.getElementById('st-voa')) return;
    var app = document.getElementById('app');
    if (!app || !app.innerHTML) return;
    var box = document.createElement('div');
    box.id = 'st-voa';
    box.className = 'st-sec';
    var h = '<h3>تسجيلات استماع VOA Learning English</h3>' +
      '<p class="sub">' + VOA.length + ' تسجيل بصوت بشري حقيقي، مصنّف بنمط سؤال ستيب ومستواه. ' +
      'المصدر: <a href="https://learningenglish.voanews.com" target="_blank" rel="noopener">learningenglish.voanews.com</a> — ' +
      'ملك عام (public domain)، مسموح إعادة النشر بشرط ذكر المصدر.</p>' +
      '<div class="st-grid2">';
    for (var i = 0; i < VOA.length; i++) {
      var v = VOA[i];
      h += '<div class="st-item"><h4>' + esc(v[1]) + '</h4>' +
        '<p>' + esc(v[2]) + ' · مبتدئ · ' + fmtDur(v[3]) + '</p>' +
        '<div class="st-audio"><audio controls preload="none" src="' + VOA_BASE + esc(v[0]) + '"></audio></div></div>';
    }
    h += '</div>' +
      '<p class="sub">الكتالوج الكامل مع فلتر الأنماط: ' +
      '<a href="' + VOA_BASE + 'index.html" target="_blank" rel="noopener">صفحة تسجيلات VOA</a> · ' +
      'وكل التسجيلات من VOA Learning English (ملك عام).</p>';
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
    setTimeout(renderVOA, 70);
    setTimeout(renderShort, 80);
  }

  window.addEventListener('hashchange', onRoute);

  function boot() {
    loadBank();
    loadShort();
    setTimeout(renderRecs, 300);
    setTimeout(renderVOA, 310);
    setTimeout(renderShort, 320);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
