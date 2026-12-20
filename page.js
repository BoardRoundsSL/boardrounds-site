(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var panels = { 'tab-s1': document.getElementById('panel-s1'), 'tab-s2': document.getElementById('panel-s2') };
  function show(id, focus) {
    tabs.forEach(function (t) {
      var on = t.id === id;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      panels[t.id].hidden = !on;
      if (on && focus) t.focus();
    });
  }
  if (tabs.length) {
    var start = location.hash === '#step2' ? 'tab-s2' : 'tab-s1';
    show(start, false);
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(t.id, false); history.replaceState(null, '', t.id === 'tab-s2' ? '#step2' : '#step1'); });
      t.addEventListener('keydown', function (e) {
        var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : -1;
        if (j < 0) return;
        e.preventDefault(); show(tabs[(j + tabs.length) % tabs.length].id, true);
      });
    });
    window.addEventListener('hashchange', function () { if (location.hash === '#step1') show('tab-s1', false); if (location.hash === '#step2') show('tab-s2', false); });
  }

  // Live Founding Member count. Counts only; if the request fails the page keeps its static wording.
  var num = document.getElementById('fm-num');
  if (num && window.fetch) {
    fetch('https://kbyxhfuodzotphtbcgdr.supabase.co/functions/v1/api', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: 'sb_publishable_mWzvxV5j6xF4cZrvs6qNUQ_f3cQRKEX' },
      body: JSON.stringify({ action: 'founders' })
    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d || !Number.isInteger(d.taken) || !Number.isInteger(d.max) || d.max <= 0 || d.taken < 0 || d.taken > d.max) return;
      var left = d.max - d.taken;
      num.textContent = String(d.taken);
      document.getElementById('fm-label').textContent = left > 0 ? 'of ' + d.max + ' taken' : 'All ' + d.max + ' are taken.';
      var meter = document.getElementById('fm-meter');
      meter.hidden = false;
      document.getElementById('fm-fill').parentNode.style.setProperty('--pct', String(Math.round((d.taken / d.max) * 100)));
    }).catch(function () {});
  }
})();
