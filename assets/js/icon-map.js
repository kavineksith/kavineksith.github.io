/**
 * ICON MAP — Bootstrap Icons only (no Font Awesome).
 *
 * This site previously used Font Awesome 6 via CDN. It now ships Bootstrap
 * Icons 1.11.3 from vendor/bootstrap-icons/ and every icon name below has
 * been validated against that release's bootstrap-icons.json.
 *
 * Two jobs:
 *  1. window.ICON aliases used by JS templates (project-core.js,
 *     project-catalog.js, main.js, footer.js).
 *  2. window.mapIconClasses(str) translates any legacy 'fa-*' class string
 *     that still arrives from JSON data files into the Bootstrap Icons
 *     equivalent, so data files can migrate at their own pace.
 *
 * Load AFTER project-core.js but BEFORE the renderers.
 */
(function (window) {
  'use strict';

  // Canonical icon names used across this site (Bootstrap Icons 1.11.3).
  var ICON = {
    // navigation & actions
    arrowRight: 'bi-arrow-right',
    arrowLeft: 'bi-arrow-left',
    arrowUp: 'bi-arrow-up',
    external: 'bi-box-arrow-up-right',
    chevronDown: 'bi-chevron-down',
    chevronUp: 'bi-chevron-up',
    menu: 'bi-list',
    close: 'bi-x-lg',
    search: 'bi-search',
    zoomOut: 'bi-zoom-out',
    reset: 'bi-arrow-counterclockwise',

    // status
    check: 'bi-check-lg',
    checkCircle: 'bi-check-circle-fill',
    errorCircle: 'bi-x-circle-fill',
    pauseCircle: 'bi-pause-circle-fill',
    spinner: 'bi-arrow-repeat',
    warning: 'bi-exclamation-triangle-fill',

    // social
    linkedin: 'bi-linkedin',
    github: 'bi-github',
    globe: 'bi-globe2',
    medium: 'bi-medium',
    freeCodeCamp: 'bi-bar-chart-steps',
    codepen: 'bi-code-square',
    code: 'bi-code-slash',
    link: 'bi-link-45deg',

    // categories & misc
    briefcase: 'bi-briefcase',
    userGear: 'bi-person-gear',
    idCard: 'bi-person-vcard',
    flask: 'bi-droplet-half',
    star: 'bi-star-fill',
    shieldUser: 'bi-shield-check',
    listCheck: 'bi-list-check',
    toolbox: 'bi-tools',
    terminal: 'bi-terminal',
    server: 'bi-server',
    network: 'bi-ethernet',
    leaf: 'bi-front',
    vial: 'bi-eyedropper',
    fileCode: 'bi-filetype-html',
    graduate: 'bi-mortarboard',
    graduateFill: 'bi-mortarboard-fill',
    branch: 'bi-git',
    diagram: 'bi-diagram-3-fill',
    eye: 'bi-eye',
    lock: 'bi-lock-fill',
    magic: 'bi-stars',
    shieldHalved: 'bi-shield-lock',
    laptopCode: 'bi-code-square',
    language: 'bi-translate',
    bolt: 'bi-lightning-charge-fill',
    cash: 'bi-cash-coin',
    calendar: 'bi-calendar3',
    user: 'bi-person',
    clock: 'bi-clock',
    phone: 'bi-telephone'
  };

  /**
   * Legacy Font Awesome class string -> Bootstrap Icons class string.
   * Keys are the FA name after the fa- prefix (solid/regular/brands all map
   * the same way). Unknown names fall back to a neutral icon.
   */
  var FA_TO_BI = {
    // navigation & actions
    'arrow-right': 'bi-arrow-right',
    'arrow-left': 'bi-arrow-left',
    'arrow-up': 'bi-arrow-up',
    'arrow-up-right-from-square': 'bi-box-arrow-up-right',
    'chevron-down': 'bi-chevron-down',
    'chevron-up': 'bi-chevron-up',
    'bars': 'bi-list',
    'xmark': 'bi-x-lg',
    'x': 'bi-x-lg',
    'magnifying-glass': 'bi-search',
    'magnifying-glass-minus': 'bi-zoom-out',
    'search': 'bi-search',

    // status
    'check': 'bi-check-lg',
    'circle-check': 'bi-check-circle-fill',
    'circle-xmark': 'bi-x-circle-fill',
    'circle-pause': 'bi-pause-circle-fill',
    'spinner': 'bi-arrow-repeat',
    'triangle-exclamation': 'bi-exclamation-triangle-fill',

    // social
    'linkedin': 'bi-linkedin',
    'github': 'bi-github',
    'globe': 'bi-globe2',
    'medium': 'bi-medium',
    'free-code-camp': 'bi-bar-chart-steps',
    'codepen': 'bi-code-square',
    'code': 'bi-code-slash',
    'link': 'bi-link-45deg',
    'phone': 'bi-telephone',

    // categories & misc
    'briefcase': 'bi-briefcase',
    'user-gear': 'bi-person-gear',
    'id-card': 'bi-person-vcard',
    'flask': 'bi-droplet-half',
    'star': 'bi-star-fill',
    'user-shield': 'bi-shield-check',
    'list-check': 'bi-list-check',
    'toolbox': 'bi-tools',
    'terminal': 'bi-terminal',
    'server': 'bi-server',
    'network-wired': 'bi-ethernet',
    'leaf': 'bi-front',
    'vial': 'bi-eyedropper',
    'file-code': 'bi-filetype-html',
    'graduation-cap': 'bi-mortarboard',
    'user-graduate': 'bi-mortarboard-fill',
    'code-branch': 'bi-git',
    'diagram-project': 'bi-diagram-3-fill',
    'eye': 'bi-eye',
    'lock': 'bi-lock-fill',
    'wand-magic-sparkles': 'bi-stars',
    'shield-halved': 'bi-shield-lock',
    'laptop-code': 'bi-code-square',
    'language': 'bi-translate',
    'bolt': 'bi-lightning-charge-fill',
    'cash-register': 'bi-cash-coin',
    'calendar': 'bi-calendar3',
    'user': 'bi-person',
    'clock': 'bi-clock'
  };

  var SAFE_ICON = /^[a-z0-9 -]+$/i;
  var FALLBACK_ICON = 'bi-link-45deg';

  /**
   * Convert any icon class string to a safe Bootstrap Icons class string.
   * Accepts:
   *   - already-migrated 'bi bi-x' strings (returned as-is when safe)
   *   - legacy 'fa-solid fa-x' / 'fa-regular fa-x' / 'fa-brands fa-x'
   *     (translated through FA_TO_BI)
   */
  function mapIconClasses(str) {
    var value = String(str == null ? '' : str).trim();
    if (!value) return FALLBACK_ICON;

    // Already Bootstrap Icons?
    if (value.indexOf('bi-') === 0 || value.indexOf('bi ') === 0) {
      return SAFE_ICON.test(value) ? value : FALLBACK_ICON;
    }

    // Legacy Font Awesome: take every fa-* token and translate it.
    var tokens = value.split(/\s+/);
    var out = [];
    var biSeen = false;
    tokens.forEach(function (token) {
      if (/^fa-(solid|regular|brands|light|duotone|thin)$/.test(token)) return; // style prefix: drop
      var m = token.match(/^fa-([a-z0-9-]+)$/i);
      if (m) {
        var mapped = FA_TO_BI[m[1].toLowerCase()];
        if (mapped) { out.push(mapped); biSeen = true; }
        return;
      }
      if (token === 'fa') return;
      out.push(token); // unknown token — keep only if it looks like a class
    });

    var result = (biSeen ? out : [FALLBACK_ICON]).join(' ');
    return SAFE_ICON.test(result) ? result : FALLBACK_ICON;
  }

  window.ICON = ICON;
  window.mapIconClasses = mapIconClasses;
})(window);
