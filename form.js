// Submits the free-review form in the background and shows a thank-you panel
// in its place. The request goes to the tax desk app, which stores it for
// staff (the Requests page) and passes it on to the Google Form that emails
// the firm. If the app cannot be reached, the form posts straight to the
// Google Form as it always did, so a request is never lost.
(function () {
  var APP = 'https://app.peachpropertytax.com/api/review';
  // The Google Form's question IDs (the field names in index.html) and what the app calls each one.
  var FIELDS = {
    'entry.759031593': 'name',
    'entry.1476513969': 'email',
    'entry.1258971545': 'property',
    'entry.128116479': 'county',
    'entry.396537001': 'type',
    'entry.1347741047': 'notes',
    website: 'website'
  };
  var form = document.querySelector('.review-form');
  if (!form || !window.fetch || !window.URLSearchParams) return;
  var btn = form.querySelector('button[type="submit"]');
  var label = btn.textContent;
  // A field people never see. Only a script fills it in, and the app then keeps nothing.
  var trap = document.createElement('input');
  trap.type = 'text';
  trap.name = 'website';
  trap.className = 'review-trap';
  trap.tabIndex = -1;
  trap.autocomplete = 'off';
  trap.setAttribute('aria-hidden', 'true');
  form.appendChild(trap);

  function thanks() {
    var done = document.createElement('div');
    done.className = 'review-done';
    done.innerHTML = '<h3>Thanks. We have your request.</h3><p>We will pull the record and reply within two business days. Prefer to talk in the meantime? <a href="mailto:hello@peachpropertytax.com">hello@peachpropertytax.com</a></p>';
    form.replaceWith(done);
  }
  function complain(message) {
    var note = form.querySelector('.review-error');
    if (!note) {
      note = document.createElement('p');
      note.className = 'review-error full';
      note.setAttribute('role', 'alert');
      form.insertBefore(note, form.firstChild);
    }
    note.textContent = message;
    btn.disabled = false;
    btn.textContent = label;
  }
  function toGoogle(data) {
    data.delete('website');
    return fetch(form.action, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(data) }).then(thanks);
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    btn.disabled = true;
    btn.textContent = 'Sending…';
    var data = new FormData(form);
    var body = new URLSearchParams();
    data.forEach(function (value, key) {
      if (FIELDS[key]) body.set(FIELDS[key], value);
    });
    fetch(APP, { method: 'POST', body: body })
      .then(function (res) {
        if (res.ok) return thanks();
        // 422: the app read the request and turned it down, and says why.
        if (res.status === 422) {
          return res.json().then(function (answer) {
            complain(answer.message || 'Please check the form and try again.');
          });
        }
        return toGoogle(data);
      })
      .catch(function () {
        return toGoogle(data);
      })
      .catch(function () {
        btn.disabled = false;
        btn.textContent = label;
        form.submit();
      });
  });
})();
