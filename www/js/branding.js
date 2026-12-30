(function () {
  var KEY = 'erp_b_mode';
  var d = function (s) { return atob(s); };

  var DEMO = {
    mode: 'demo',
    name: 'Crestview Public School',
    shortName: 'Crestview',
    upperName: 'CRESTVIEW PUBLIC SCHOOL',
    sealName: 'CRESTVIEW',
    portalTitle: 'Crestview Portal - School Management ERP',
    aiTitle: 'Crestview AI',
    aiTooltip: 'Crestview AI Assistant',
    aiSupport: 'Crestview Support',
    logo: 'demo_logo.svg',
    favicon: 'demo_favicon.svg',
    appleIcon: 'demo_favicon.svg',
    mainCampus: 'Crestview Main',
    eastCampus: 'Crestview East',
    qbasicGreeting: 'Hello Crestview',
    teacherEmail: 'halsey.c@crestviewpublic.edu',
    roseEmail: 'rose.vance@crestviewpublic.edu',
    receiptBoard: 'Affiliated to Central Board of Secondary Education',
    receiptAddress: '45 Academic Avenue, Green Park - 500001',
    principalSign: 'R. Kulkarni',
    certBoard: 'Recognised by State Education Board',
    certAddress: '45 Academic Avenue, Green Park, India',
    certPhone: 'Ph : 9848012345, 9848054321',
    certEmail: 'e-mail : office@crestviewpublic.edu',
    certSlogan: 'EXCELLENCE THROUGH KNOWLEDGE'
  };

  function getReal() {
    var name = d('TW91bnQgQ2FybWVsIFNjaG9vbA==');
    var shortName = d('TW91bnQgQ2FybWVs');
    return {
      mode: 'real',
      name: name,
      shortName: shortName,
      upperName: d('TU9VTlQgQ0FSTUVMIFNDSE9PTA=='),
      sealName: d('TVQuIENBUk1FTA=='),
      portalTitle: d('TW91bnQgQ2FybWVsIFBvcnRhbCAtIFNjaG9vbCBNYW5hZ2VtZW50IEVSUA=='),
      aiTitle: shortName + ' AI',
      aiTooltip: shortName + ' AI Assistant',
      aiSupport: shortName + ' Support',
      logo: 'school_logo.png',
      favicon: 'icons/favicon.png',
      appleIcon: 'icons/apple-touch-icon.png',
      mainCampus: shortName + ' Main',
      eastCampus: shortName + ' East',
      qbasicGreeting: 'Hello ' + shortName,
      teacherEmail: d('aGFsc2V5LmNAbW91bnRjYXJtZWxzY2hvb2wuZWR1'),
      roseEmail: d('cm9zZS52YW5jZUBtb3VudGNhcm1lbHNjaG9vbC5lZHU='),
      receiptBoard: 'Affiliated to Central Board of Secondary Education',
      receiptAddress: d('MTIgTWFpbiBSZXNpZGVuY3kgUm9hZCwgQmFuZ2Fsb3JlLCBLYXJuYXRha2EgLSA1NjAwMDE='),
      principalSign: d('QWxleGFuZGVyIFAu'),
      certBoard: 'Recongised by Govt. of A.P.',
      certAddress: d('SW5kcmFwYWxlbSwgS2FraW5hZGEsIEFuZGhyYSBQcmFkZXNoLCBJbmRpYQ=='),
      certPhone: d('UGggOiA5MjQ4MTA0NTY3LCA5NDk0OTkwNzc3'),
      certEmail: d('ZS1tYWlsIDogbW91bnRjYXJtZWxrYWtpbmFkYUByZWRpZmZtYWlsLmNvbQ=='),
      certSlogan: 'A MISSION WITH A VISSION'
    };
  }

  function isReal() {
    try {
      return sessionStorage.getItem(KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function get() {
    return isReal() ? getReal() : DEMO;
  }

  var _realNameRegex = null;
  var _realShortRegex = null;
  var _realEmailRegex = null;
  var _realDomainRegex = null;
  var _realMtRegex = null;

  function ensureRegexes() {
    if (_realNameRegex) return;
    _realNameRegex = new RegExp(d('TW91bnQgQ2FybWVsIFNjaG9vbA=='), 'gi');
    _realShortRegex = new RegExp(d('TW91bnQgQ2FybWVs'), 'gi');
    _realEmailRegex = new RegExp(d('bW91bnRjYXJtZWxrYWtpbmFkYUByZWRpZmZtYWlsLmNvbQ=='), 'gi');
    _realDomainRegex = new RegExp(d('bW91bnRjYXJtZWxzY2hvb2wuZWR1'), 'gi');
    _realMtRegex = new RegExp(d('TVRcLiBDQVJNRUw='), 'gi');
  }

  function sanitizeText(str) {
    if (!str || typeof str !== 'string' || isReal()) return str;
    ensureRegexes();
    return str
      .replace(_realEmailRegex, 'office@crestviewpublic.edu')
      .replace(_realDomainRegex, 'crestviewpublic.edu')
      .replace(_realNameRegex, DEMO.name)
      .replace(_realShortRegex, DEMO.shortName)
      .replace(_realMtRegex, DEMO.sealName);
  }

  function sanitizeNode(root) {
    if (!root || isReal()) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var val = node.nodeValue;
      if (!val || val.length < 4) continue;
      var updated = sanitizeText(val);
      if (updated !== val) node.nodeValue = updated;
    }
  }

  function apply() {
    var b = get();
    document.title = b.portalTitle;

    var appleTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (appleTitle) appleTitle.setAttribute('content', b.shortName);

    var iconLink = document.querySelector('link[rel="icon"]');
    if (iconLink) {
      iconLink.setAttribute('type', b.favicon.endsWith('.svg') ? 'image/svg+xml' : 'image/png');
      iconLink.setAttribute('href', b.favicon);
    }

    var appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
    if (appleIcon) appleIcon.setAttribute('href', b.appleIcon);

    document.querySelectorAll('[data-brand-logo]').forEach(function (img) {
      if (img.getAttribute('src') !== b.logo) img.setAttribute('src', b.logo);
      img.setAttribute('alt', b.name);
    });

    document.querySelectorAll('[data-brand-text]').forEach(function (el) {
      var key = el.getAttribute('data-brand-text');
      if (b[key] !== undefined) el.textContent = b[key];
    });

    document.querySelectorAll('[data-brand-title]').forEach(function (el) {
      var key = el.getAttribute('data-brand-title');
      if (b[key] !== undefined) el.setAttribute('title', b[key]);
    });

    var secretBtn = document.getElementById('portal-mode-btn');
    if (secretBtn) {
      secretBtn.setAttribute('data-active', isReal() ? '1' : '0');
    }

    if (!isReal()) {
      sanitizeNode(document.body);
    }
  }

  function toggle() {
    var next = !isReal();
    try {
      if (next) sessionStorage.setItem(KEY, '1');
      else sessionStorage.removeItem(KEY);
    } catch (e) {}

    // Reset QBasic starter snippet if user hasn't customized it
    if (window.CSState && window.CSState.qbasicState) {
      var cur = window.CSState.qbasicState.code || '';
      if (!cur || cur.indexOf('Hello ') !== -1) {
        window.CSState.qbasicState.code = 'PRINT "' + get().qbasicGreeting + '"\nEND';
      }
    }

    // Update leaderboard campus names if loaded
    var b = get();
    if (window.AppState) {
      try {
        var fixSchools = function (arr) {
          if (!Array.isArray(arr)) return;
          arr.forEach(function (item) {
            if (!item || !item.school) return;
            if (item.school.indexOf('Main') !== -1) item.school = b.mainCampus;
            else if (item.school.indexOf('East') !== -1) item.school = b.eastCampus;
          });
        };
        if (window.AppState.iit && window.AppState.iit.leaderboard) fixSchools(window.AppState.iit.leaderboard.school);
        if (window.AppState.neet && window.AppState.neet.leaderboard) fixSchools(window.AppState.neet.leaderboard.school);
      } catch (e) {}
    }

    apply();
    return next;
  }

  window.AppBranding = {
    isReal: isReal,
    get: get,
    apply: apply,
    toggle: toggle,
    sanitizeText: sanitizeText
  };

  // Keep any dynamically rendered database text sanitized in Demo Mode
  var observerStarted = false;
  function startObserver() {
    if (observerStarted || !document.body || typeof MutationObserver === 'undefined') return;
    observerStarted = true;
    var obs = new MutationObserver(function (mutations) {
      if (isReal()) return;
      for (var i = 0; i < mutations.length; i++) {
        var m = mutations[i];
        if (m.type === 'childList') {
          for (var j = 0; j < m.addedNodes.length; j++) {
            var n = m.addedNodes[j];
            if (n.nodeType === 3) {
              var u = sanitizeText(n.nodeValue);
              if (u !== n.nodeValue) n.nodeValue = u;
            } else if (n.nodeType === 1) {
              sanitizeNode(n);
            }
          }
        } else if (m.type === 'characterData' && m.target) {
          var v = m.target.nodeValue;
          var uv = sanitizeText(v);
          if (uv !== v) m.target.nodeValue = uv;
        }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      apply();
      startObserver();
      var secretBtn = document.getElementById('portal-mode-btn');
      if (secretBtn) {
        secretBtn.addEventListener('click', function () {
          toggle();
        });
      }
    });
  } else {
    apply();
    startObserver();
    var secretBtn = document.getElementById('portal-mode-btn');
    if (secretBtn) {
      secretBtn.addEventListener('click', function () {
        toggle();
      });
    }
  }
})();
