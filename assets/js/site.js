/* Dental Point — بلقاس
   سكربت صغير: هيدر عند التمرير، ظهور تدريجي للأقسام، وحالة "مفتوح/مقفول" حسب مواعيد العمل. */
(function () {
  'use strict';

  /* ---------- الهيدر ---------- */
  var header = document.getElementById('siteHeader');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- الظهور التدريجي ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length) {
    if (!('IntersectionObserver' in window)) {
      revealItems.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealItems.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- حالة المواعيد ---------- */
  // 0 = الأحد ... 5 = الجمعة، 6 = السبت
  var HOURS = { 0: [10, 23], 1: [10, 23], 2: [10, 23], 3: [10, 23], 4: [10, 23], 5: [14, 22], 6: [10, 23] };
  var AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  var DAY_INDEX = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  function ar(n) {
    return String(n).replace(/\d/g, function (d) { return AR_DIGITS[+d]; });
  }
  function clock(h) {
    var suffix = h >= 12 ? 'م' : 'ص';
    var h12 = h % 12; if (h12 === 0) h12 = 12;
    return ar(h12) + ' ' + suffix;
  }

  var pill = document.getElementById('openStatus');
  var pillText = document.getElementById('openStatusText');
  var hoursList = document.getElementById('hoursList');

  if (pill && pillText) {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Cairo', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
      }).formatToParts(new Date());
      var get = function (t) {
        for (var i = 0; i < parts.length; i++) { if (parts[i].type === t) return parts[i].value; }
        return '';
      };
      var day = DAY_INDEX[get('weekday')];
      var mins = (parseInt(get('hour'), 10) % 24) * 60 + parseInt(get('minute'), 10);

      if (typeof day === 'number') {
        var today = HOURS[day];
        var openNow = mins >= today[0] * 60 && mins < today[1] * 60;
        var text;
        if (openNow) {
          text = 'مفتوح دلوقتي · يقفل ' + clock(today[1]);
        } else if (mins < today[0] * 60) {
          text = 'مقفول دلوقتي · يفتح ' + clock(today[0]);
        } else {
          var next = HOURS[(day + 1) % 7];
          text = 'مقفول دلوقتي · يفتح بكرة ' + clock(next[0]);
        }
        pillText.textContent = text;
        pill.className = 'status-pill ' + (openNow ? 'status-open' : 'status-closed');
        pill.hidden = false;

        if (hoursList) {
          var row = hoursList.querySelector('.hours-row[data-day="' + day + '"]');
          if (row) row.classList.add('is-today');
        }
      }
    } catch (err) {
      /* لو المتصفح مش داعم للمناطق الزمنية، بنسيب الحالة مخفية */
    }
  }

  /* ---------- السنة ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
