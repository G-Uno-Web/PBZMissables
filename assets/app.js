(function () {
  var KEY = 'pbz-missables-v1';
  var items = Array.prototype.slice.call(document.querySelectorAll('.item input[type="checkbox"]'));
  var totalEl = document.getElementById('doneCount');
  var totalAllEl = document.getElementById('totalCount');
  var fillEl = document.getElementById('barFill');
  var resetBtn = document.getElementById('resetBtn');
  var filters = Array.prototype.slice.call(document.querySelectorAll('.filters button[data-filter]'));
  var backtop = document.getElementById('backtop');
  var state = {};

  try { state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { state = {}; }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function paintItem(input) {
    var on = !!state[input.id];
    input.checked = on;
    input.closest('.item').classList.toggle('done', on);
  }

  function update() {
    var done = 0;
    items.forEach(function (input) { if (state[input.id]) done++; });
    totalEl.textContent = done;
    totalAllEl.textContent = items.length;
    fillEl.style.width = items.length ? (done / items.length * 100).toFixed(1) + '%' : '0%';

    document.querySelectorAll('.rcount').forEach(function (el) {
      var region = el.getAttribute('data-region');
      var list = items.filter(function (i) { return i.closest('section').id === region; });
      var d = list.filter(function (i) { return state[i.id]; }).length;
      el.textContent = d + ' / ' + list.length;
    });

    document.querySelectorAll('.chip').forEach(function (chip) {
      var href = chip.getAttribute('href').slice(1);
      var list = items.filter(function (i) { return i.closest('section').id === href; });
      var d = list.filter(function (i) { return state[i.id]; }).length;
      var em = chip.querySelector('em');
      if (em) em.textContent = d + '/' + list.length;
    });
  }

  items.forEach(function (input) {
    paintItem(input);
    input.addEventListener('change', function () {
      state[input.id] = input.checked;
      if (!input.checked) delete state[input.id];
      save();
      input.closest('.item').classList.toggle('done', input.checked);
      update();
    });
  });

  document.querySelectorAll('.item .body').forEach(function (body) {
    body.addEventListener('click', function (e) {
      if (e.target.closest('details') || e.target.closest('a') || e.target.closest('label')) return;
      var input = body.parentElement.querySelector('input[type="checkbox"]');
      if (!input) return;
      input.checked = !input.checked;
      input.dispatchEvent(new Event('change'));
    });
  });

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      items.forEach(function (input) {
        var tags = input.closest('.item').getAttribute('data-tags') || '';
        var show = f === 'all' || (f === 'todo' && !state[input.id]) || tags.indexOf(f) > -1;
        input.closest('.item').classList.toggle('hide', !show);
      });
      document.querySelectorAll('section.region').forEach(function (sec) {
        var visible = sec.querySelectorAll('.item:not(.hide)').length;
        sec.style.display = visible ? '' : 'none';
      });
    });
  });

  resetBtn.addEventListener('click', function () {
    var isEN = document.documentElement.lang.toLowerCase().indexOf('en') === 0;
    var msg = isEN
      ? 'Clear the checklist progress saved in this browser? This cannot be undone.'
      : '清空本机保存的勾选进度？此操作不可撤销。';
    if (!confirm(msg)) return;
    state = {};
    save();
    items.forEach(paintItem);
    update();
  });

  window.addEventListener('scroll', function () {
    backtop.style.display = window.scrollY > 600 ? 'block' : 'none';
  });
  backtop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  update();
})();
