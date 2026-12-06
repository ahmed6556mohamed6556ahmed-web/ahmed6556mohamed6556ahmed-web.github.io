(function () {
  var grid = document.querySelector('.aqar-grid');
  if (!grid) return;
  var cards = [].slice.call(grid.querySelectorAll('.aqar-card'));
  var filters = document.querySelector('.aqar-filters');
  if (!filters) return;
  var groups = [].slice.call(filters.querySelectorAll('.aqar-chips'));
  var keys = ['purpose', 'kind', 'area'];
  var countEl = document.querySelector('.aqar-result-count');
  var resultsEl = document.querySelector('.aqar-results');
  var TOTAL = cards.length;

  var data = cards.map(function (c) {
    var badge = c.querySelector('.aqar-badge');
    var kind = c.querySelector('.aqar-card-kind');
    var place = c.querySelector('.aqar-place');
    return {
      el: c,
      purpose: (badge ? badge.textContent : '').trim(),
      kind: (kind ? kind.textContent : '').trim(),
      area: (place ? place.textContent : '').split('،')[0].trim()
    };
  });

  var state = groups.map(function () { return null; });

  var reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'aqar-reset';
  reset.textContent = 'مسح الفلاتر';
  reset.style.display = 'none';
  reset.addEventListener('click', clearAll);
  if (resultsEl) resultsEl.appendChild(reset);

  var empty = document.createElement('div');
  empty.className = 'aqar-empty';
  empty.style.display = 'none';
  var ep = document.createElement('p');
  ep.textContent = 'مفيش وحدات مطابقة للفلتر ده';
  var eh = document.createElement('span');
  eh.className = 'aqar-empty-hint';
  eh.textContent = 'جرّب تغيّر الغرض أو النوع أو المنطقة، أو امسح الفلاتر وشوف كل الوحدات.';
  var eb = document.createElement('button');
  eb.type = 'button';
  eb.className = 'aqar-btn aqar-btn-ghost';
  eb.textContent = 'مسح الفلاتر';
  eb.addEventListener('click', clearAll);
  empty.appendChild(ep);
  empty.appendChild(eh);
  empty.appendChild(eb);
  grid.parentNode.insertBefore(empty, grid.nextSibling);

  function clearAll() {
    state = state.map(function () { return null; });
    groups.forEach(function (g) {
      [].slice.call(g.querySelectorAll('.aqar-chip')).forEach(function (ch, i) {
        var on = i === 0;
        ch.classList.toggle('is-on', on);
        ch.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    });
    apply();
  }

  function apply() {
    var shown = 0;
    data.forEach(function (d) {
      var ok = true;
      for (var i = 0; i < state.length; i++) {
        if (state[i] && d[keys[i]] !== state[i]) { ok = false; break; }
      }
      d.el.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    if (countEl) {
      if (shown === TOTAL) {
        countEl.innerHTML = '<strong>' + TOTAL + ' وحدات</strong>';
      } else if (shown === 1) {
        countEl.innerHTML = '<strong>وحدة واحدة</strong> من ' + TOTAL + ' وحدات';
      } else {
        countEl.innerHTML = '<strong>' + shown + ' وحدات</strong> من ' + TOTAL + ' وحدات';
      }
    }
    var active = state.some(function (v) { return v; });
    reset.style.display = active ? '' : 'none';
    empty.style.display = shown === 0 ? '' : 'none';
    grid.style.display = shown === 0 ? 'none' : '';
  }

  groups.forEach(function (g, gi) {
    var chips = [].slice.call(g.querySelectorAll('.aqar-chip'));
    chips.forEach(function (ch) {
      ch.addEventListener('click', function () {
        var label = ch.textContent.trim();
        var next = label === 'الكل' ? null : label;
        state[gi] = state[gi] === next ? null : next;
        chips.forEach(function (o) {
          var on = state[gi] === null ? o === chips[0] : o === ch && state[gi] !== null;
          o.classList.toggle('is-on', on);
          o.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        apply();
      });
    });
  });

  apply();
})();
