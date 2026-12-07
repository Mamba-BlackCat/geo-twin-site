/* ============================================================
   filter.js — 案例 / 资源列表的轻量筛选
   结构约定：
   [data-filter]        按钮，值 = all 或类型
   [data-filter-list]   容器
   [data-type]          条目
   [data-filter-count]  计数文案容器（可选）
   ============================================================ */
(function () {
  'use strict';

  var btns = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  if (!btns.length) return;

  var list = document.querySelector('[data-filter-list]');
  if (!list) return;

  var items = Array.prototype.slice.call(list.querySelectorAll('[data-type]'));
  var counter = document.querySelector('[data-filter-count]');

  function apply(type) {
    var shown = 0;

    items.forEach(function (item) {
      var match = type === 'all' || item.getAttribute('data-type') === type;
      item.hidden = !match;
      if (match) shown += 1;
    });

    btns.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-filter') === type ? 'true' : 'false');
    });

    if (counter) {
      counter.textContent = '显示 ' + shown + ' / ' + items.length;
    }
  }

  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      apply(btn.getAttribute('data-filter'));
    });
  });

  var initial = (location.hash || '').replace('#', '');
  var hit = initial && document.querySelector('[data-filter="' + initial + '"]');
  apply(hit ? initial : 'all');
})();
