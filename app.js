(function () {
  'use strict';
  var KEY = 'habitly.v1';
  var habits = load();
  var $ = function (id) { return document.getElementById(id); };

  function load() {
    try { var v = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(v)) return v; } catch (e) {}
    return [];
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(habits)); }
  function dateKey(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function shift(days) { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + days); return dateKey(d); }
  function doneOn(habit, key) { return (habit.days || []).indexOf(key) !== -1; }
  function streak(habit) {
    var count = 0, i = 0;
    if (!doneOn(habit, shift(0))) i = 1;
    while (doneOn(habit, shift(-i))) { count++; i++; }
    return count;
  }
  function render() {
    var box = $('habits'); box.innerHTML = '';
    $('empty').textContent = habits.length ? '' : 'Add your first habit above.';
    var todayKey = shift(0);
    habits.forEach(function (h, index) {
      var isDone = doneOn(h, todayKey);
      var row = document.createElement('div'); row.className = 'habit' + (isDone ? ' done' : '');
      row.innerHTML = '<button class="check" title="Toggle today">✓</button>' +
        '<span class="info"><strong>' + escapeHtml(h.name) + '</strong><small>🔥 ' + streak(h) + ' day streak · ' + h.days.length + ' total days</small></span>' +
        '<span class="dot" style="background:' + h.color + '"></span><button class="del" title="Delete">×</button>';
      row.querySelector('.check').addEventListener('click', function () {
        h.days = h.days || [];
        var i = h.days.indexOf(todayKey);
        if (i === -1) h.days.push(todayKey); else h.days.splice(i, 1);
        save(); render();
      });
      row.querySelector('.del').addEventListener('click', function () { habits.splice(index, 1); save(); render(); });
      box.appendChild(row);
    });
    renderHeatmap();
  }
  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function renderHeatmap() {
    var map = $('heatmap'); map.innerHTML = '';
    var keys = [];
    habits.forEach(function (h) { (h.days || []).forEach(function (d) { keys.push(d); }); });
    var counts = {};
    keys.forEach(function (k) { counts[k] = (counts[k] || 0) + 1; });
    var max = habits.length || 1;
    var d = new Date(); d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - d.getDay() - 7 * 11);
    for (var i = 0; i < 12 * 7; i++) {
      var key = dateKey(d);
      var n = counts[key] || 0;
      var level = n === 0 ? 0 : Math.max(1, Math.ceil((n / max) * 3));
      var cell = document.createElement('i');
      cell.title = key + ': ' + n + ' habit' + (n === 1 ? '' : 's');
      cell.style.background = ['#232935', '#2f4a6b', '#3f7ab8', '#6c8cff'][level];
      map.appendChild(cell);
      d.setDate(d.getDate() + 1);
    }
  }
  $('add-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('name').value.trim(); if (!name) return;
    habits.push({ name: name, color: $('color').value, days: [] });
    $('name').value = ''; save(); render();
  });
  $('today').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  render();
})();
