/* ============================================================
   Vimal & Jenifer — RSVP via WhatsApp
   The form builds a message and opens WhatsApp to the family's number.
   ============================================================ */
(function () {
  'use strict';
  var NUMBER = '917305018144';

  var form = document.getElementById('rsvpForm');
  if (!form) return;
  var nameEl = document.getElementById('rsvpName');
  var wishEl = document.getElementById('rsvpWish');
  var guestsEl = document.getElementById('rsvpGuests');
  var guestsRow = document.getElementById('rsvpGuestsField');
  var errName = document.getElementById('errName');
  var errAttend = document.getElementById('errAttend');
  var success = document.getElementById('rsvpSuccess');

  function attending() {
    var r = form.querySelector('input[name="attend"]:checked');
    return r ? r.value : '';
  }
  function showErr(el, msg) { if (!el) return; el.textContent = msg; el.hidden = !msg; }

  form.addEventListener('change', function (e) {
    if (e.target && e.target.name === 'attend') {
      showErr(errAttend, '');
      if (guestsRow) guestsRow.hidden = attending() === 'no';
    }
  });
  nameEl.addEventListener('input', function () { showErr(errName, ''); nameEl.classList.remove('is-invalid'); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = (nameEl.value || '').trim();
    var att = attending();
    var ok = true;
    if (!name) { showErr(errName, 'Please enter your name.'); nameEl.classList.add('is-invalid'); ok = false; }
    if (!att) { showErr(errAttend, 'Please let us know if you can join us.'); ok = false; }
    if (!ok) return;

    var lines = ['*RSVP: Vimal & Jenifer Wedding*', '30 January 2027, Trichy', '', 'Name: ' + name];
    if (att === 'yes') {
      lines.push('Attending: Joyfully accepts');
      lines.push('Guests: ' + (guestsEl ? guestsEl.value : '1'));
    } else {
      lines.push('Attending: Regretfully declines');
    }
    var wish = (wishEl.value || '').trim();
    if (wish) { lines.push(''); lines.push('Wishes: ' + wish); }

    var url = 'https://wa.me/' + NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
    var w = window.open(url, '_blank');
    if (!w) window.location.href = url;
    if (success) { success.hidden = false; form.hidden = true; }
  });
})();
