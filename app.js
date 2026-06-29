(function () {
  'use strict';

  // localStorage-Schlüssel (pro Browser/Besucher gespeichert)
  var KEY = { letters: 'ts_letters', case: 'ts_case', theme: 'ts_theme' };

  var elCode    = document.getElementById('code');
  var elUnix    = document.getElementById('unix');
  var elHex     = document.getElementById('hex');
  var elLetters = document.getElementById('letters');
  var elCase    = document.getElementById('caseToggle');
  var elTheme   = document.getElementById('themeToggle');
  var elCopy    = document.getElementById('copyBtn');
  var elCopyMsg = document.getElementById('copyMsg');

  function load(key, fallback) {
    try {
      var v = localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }
  function save(key, val) {
    try { localStorage.setItem(key, val); } catch (e) { /* z. B. Privatmodus */ }
  }

  // Nur Buchstaben a–z / A–Z erlauben
  function sanitize(s) {
    return (s || '').replace(/[^a-zA-Z]/g, '');
  }

  // --- gespeicherte Werte laden ---
  elLetters.value = sanitize(load(KEY.letters, 'abc'));
  elCase.checked  = load(KEY.case, 'lower') === 'upper';
  elTheme.checked = (document.documentElement.getAttribute('data-theme') || 'light') === 'dark';

  // Aktuellen Code aus der Live-Unixzeit zusammensetzen
  function build() {
    var unix = Math.floor(Date.now() / 1000);
    var hex = unix.toString(16);
    var code = '0' + hex + sanitize(elLetters.value);
    return {
      unix: unix,
      hex: elCase.checked ? hex.toUpperCase() : hex.toLowerCase(),
      code: elCase.checked ? code.toUpperCase() : code.toLowerCase()
    };
  }

  function render() {
    var b = build();
    elUnix.textContent = b.unix;
    elHex.textContent  = b.hex;
    elCode.textContent = b.code;
  }

  // --- Eingabe der Buchstaben ---
  elLetters.addEventListener('input', function () {
    var clean = sanitize(elLetters.value);
    if (clean !== elLetters.value) elLetters.value = clean; // ungültige Zeichen entfernen
    save(KEY.letters, clean);
    render();
  });

  // --- Groß-/Kleinschreibung (ganzer Code) ---
  elCase.addEventListener('change', function () {
    save(KEY.case, elCase.checked ? 'upper' : 'lower');
    render();
  });

  // --- Dark/Light ---
  elTheme.addEventListener('change', function () {
    var t = elTheme.checked ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    save(KEY.theme, t);
  });

  // --- Kopieren ---
  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'absolute';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  var msgTimer;
  function flash(msg, isError) {
    elCopyMsg.textContent = msg;
    elCopyMsg.style.color = isError ? '#e0563b' : '';
    elCopyMsg.classList.add('show');
    clearTimeout(msgTimer);
    msgTimer = setTimeout(function () { elCopyMsg.classList.remove('show'); }, 2400);
  }

  elCopy.addEventListener('click', function () {
    var code = build().code; // Wert im Moment des Klicks
    function ok()   { flash('Kopiert: ' + code, false); }
    function fail() { flash('Kopieren fehlgeschlagen', true); }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(ok, function () {
        legacyCopy(code) ? ok() : fail();
      });
    } else {
      legacyCopy(code) ? ok() : fail();
    }
  });

  // --- Live mitlaufen lassen ---
  render();
  setInterval(render, 250);
})();
