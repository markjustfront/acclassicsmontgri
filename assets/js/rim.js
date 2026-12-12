// Llanta de la setmana — element lateral petit sota el Disc de la setmana (només Revolucions).
// Dades: assets/data/rim.js
(function () {
  var box = document.getElementById('rimWeek');
  var r = window.LLANTA_SETMANA;
  if (!box) return;
  if (!r || !r.name) { box.hidden = true; return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  var specs = (r.specs || []).filter(function (s) { return s && s[1]; });
  box.innerHTML = '<div class="rim-card">' +
    '<p class="mag-kicker">Llanta de la setmana</p>' +
    '<div class="rim-row">' +
      (r.image ? '<figure class="rim-photo"><img src="' + esc(r.image) + '" alt="' + esc(r.alt || r.name) + '" loading="lazy" decoding="async" width="800" height="800"></figure>' : '') +
      '<div class="rim-info">' +
        '<h4 class="rim-name">' + esc(r.name) + '</h4>' +
        (r.design ? '<p class="rim-design">' + esc(r.design) + '</p>' : '') +
        (specs.length ? '<dl class="rim-specs">' + specs.map(function (s) { return '<div><dt>' + esc(s[0]) + '</dt><dd>' + esc(s[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
      '</div>' +
    '</div>' +
    (r.note ? '<p class="rim-note">' + esc(r.note) + '</p>' : '') +
    (r.credit ? '<p class="img-credit rim-credit">' + esc(r.credit) + '</p>' : '') +
  '</div>';
})();
