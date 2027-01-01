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
        window.__stepBankAdded = added;
        if (added) { try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) {} }
      })
      .catch(function () { window.__stepBankAdded = -1; });
  }

  window.addEventListener('hashchange', function () { setTimeout(renderRecs, 60); });

  function boot() { loadBank(); setTimeout(renderRecs, 300); }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
