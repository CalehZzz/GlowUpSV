// GlowUpSV · Prefijo del sitio cuando GitHub Pages sirve el repo en /GlowUpSV/.
// Las rutas de la app siguen escritas desde la raíz del sitio (/css/..., /mis-pedidos/).
(function (global) {
  'use strict';

  var APP_ROOTS = {
    'mis-pedidos': true,
    seguimiento: true,
    perfil: true,
    'mis-tarjetas': true,
    tarjetas: true,
    admin: true,
    juego: true,
    p: true
  };

  function ensureDir(path) {
    var p = String(path || '/');
    if (p.charAt(0) !== '/') p = '/' + p;
    if (p.charAt(p.length - 1) !== '/') p += '/';
    return p;
  }

  function baseFromScript() {
    var src = '';
    try {
      if (document.currentScript && document.currentScript.src) src = document.currentScript.src;
    } catch (_) {}
    if (!src) {
      var nodes = document.getElementsByTagName('script');
      for (var i = nodes.length - 1; i >= 0; i--) {
        if (nodes[i].src && /\/js\/base-path\.js(?:[?#]|$)/i.test(nodes[i].src)) {
          src = nodes[i].src;
          break;
        }
      }
    }
    if (!src) return '';
    try {
      var url = new URL(src, global.location.href);
      return ensureDir(url.pathname.replace(/\/js\/base-path\.js$/i, '/'));
    } catch (_) {
      return '';
    }
  }

  function baseFromLocation() {
    var host = String((global.location && location.hostname) || '').toLowerCase();
    var segs = String((global.location && location.pathname) || '/').split('/').filter(Boolean);
    if (/\.github\.io$/i.test(host) && segs.length) {
      var user = host.replace(/\.github\.io$/i, '');
      var first = segs[0];
      if (first && first.toLowerCase() !== user && !APP_ROOTS[first.toLowerCase()] && first.indexOf('.') === -1) {
        return '/' + first + '/';
      }
    }
    var i = 0;
    while (i < segs.length && !APP_ROOTS[String(segs[i]).toLowerCase()]) i += 1;
    if (i > 0 && i < segs.length) return '/' + segs.slice(0, i).join('/') + '/';
    return '/';
  }

  var BASE = baseFromScript() || baseFromLocation();
  global.GLOWUP_BASE = BASE;

  global.glowupUrl = function (path) {
    if (path == null) return BASE;
    var s = String(path);
    if (!s) return '';
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(s)) return s;
    if (s.charAt(0) !== '/') s = '/' + s;
    var baseNoTrail = BASE.replace(/\/$/, '');
    if (BASE !== '/' && (s === baseNoTrail || s.indexOf(baseNoTrail + '/') === 0)) return s;
    if (BASE === '/') return s;
    return baseNoTrail + s;
  };

  global.glowupAppPath = function (pathname) {
    var path = String(pathname || (global.location && location.pathname) || '/');
    var baseNoTrail = BASE.replace(/\/$/, '');
    if (BASE === '/') return path;
    if (path === baseNoTrail || path === BASE) return '/';
    if (path.indexOf(baseNoTrail + '/') === 0) return path.slice(baseNoTrail.length) || '/';
    return path;
  };
})(window);
