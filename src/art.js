/* ============================================================
   ART: everything drawn, as SVG strings
   ============================================================ */

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const lum = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const INK = '#15181c';
const on = h => contrast(h, '#ffffff') >= 3.9 ? '#ffffff' : INK;
/* the second colour if it reads on the first, otherwise black or white */
const second = (c1, c2) => contrast(c1, c2) >= 3 ? c2 : on(c1);
function shade(h, k) { const f = i => { const v = parseInt(h.slice(i, i + 2), 16); return Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k).toString(16).padStart(2, '0'); }; return '#' + f(1) + f(3) + f(5); }

/* ---------- helmet badges: 24 x 24, c = mark, b = helmet showing through ---------- */
const ICON = {
  girder: (c, b) => `<path d="M3 4h18v4.500h-6.300v7H21V20H3v-4.500h6.300v-7H3z" fill="${c}"/><g fill="${b}"><circle cx="5.500" cy="6.200" r=".9"/><circle cx="18.500" cy="6.200" r=".9"/><circle cx="5.500" cy="17.800" r=".9"/><circle cx="18.500" cy="17.800" r=".9"/></g>`,
  lamp: (c, b) => `<path d="M8.500 6a3.500 3.500 0 0 1 7 0" fill="none" stroke="${c}" stroke-width="1.600"/><path d="M7.500 6h9l2 3.500h-13zM7 10.500h10L15.800 20H8.200zM7 21h10v1.500H7z" fill="${c}"/><path d="M12 11.500c1.800 2 2.600 3.200 2.600 4.600a2.600 2.600 0 0 1-5.200 0c0-1.400.8-2.600 2.600-4.600z" fill="${b}"/>`,
  plow: c => `<path d="M12 3L23 17.500l-4.300 2.800L12 11.500l-6.700 8.800L1 17.500z" fill="${c}"/><path d="M12 15l3.200 4.500H8.800z" fill="${c}"/>`,
  canoe: c => `<path d="M1.500 10.500c5 2 16 2 21 0-.8 5.700-4 8-10.500 8S2.300 16.200 1.500 10.500z" fill="${c}"/><path d="M7.500 21L15 5" stroke="${c}" stroke-width="1.700"/><ellipse cx="16.300" cy="3.600" rx="1.900" ry="3.300" transform="rotate(25 16.300 3.600)" fill="${c}"/>`,
  flame: (c, b) => `<path d="M12.500 1.500c.7 4.200 6.500 6.500 6.500 13a7 7 0 0 1-14 .2c0-3.700 2.500-4.900 2.500-8.200 1.900.9 2.900 2.400 3 4.300 1.600-2.300 2.300-5.400 2-9.300z" fill="${c}"/><path d="M12 13c2 1.800 2.900 3.200 2.900 4.900a2.900 2.900 0 0 1-5.800 0c0-1.700 1.200-2.700 2.900-4.900z" fill="${b}"/>`,
  anvil: c => `<path d="M2 5.500h14.500c.3 1.800 2 2.700 5.500 2.700-1 3.400-3.800 4.600-7.400 4.600l1 3.200h2.900v3.500h-13V16h2.900l1-3.200C5.500 12.500 2.700 9.700 2 5.500z" fill="${c}"/>`,
  boat: (c, b) => `<path d="M1 15.500h15v4.500H4zM3.500 11.500H14V15H3.500zM5 8h7v3H5zM5.500 1.500h2v6h-2zM9.500 1.500h2v6h-2z" fill="${c}"/><circle cx="18" cy="15" r="5.300" fill="${c}"/><path d="M18 11v8M14 15h8M15.200 12.200l5.600 5.600M20.800 12.200l-5.600 5.600" stroke="${b}" stroke-width="1.100"/>`,
  bird: c => `<path d="M12 7.500C9 3.200 5 2.300.5 3.800c3 .8 4.300 2.700 5.300 5 1.200 2.800 2.700 4 4.400 4.300L8 20.500l4-2.900 4 2.900-2.200-7.400c1.700-.3 3.200-1.500 4.400-4.300 1-2.300 2.300-4.200 5.300-5C19 2.300 15 3.200 12 7.500z" fill="${c}"/>`,
  moon: c => `<path d="M14 2.500a9.700 9.700 0 1 0 7.300 14.800A9 9 0 0 1 14 2.500z" fill="${c}"/><path d="M18.500 4l.9 2.300 2.400.2-1.900 1.500.6 2.400-2-1.300-2.100 1.300.6-2.400L15.100 6.500l2.500-.2z" fill="${c}"/>`,
  horseshoe: (c, b) => `<path d="M4 2.500h4.800v10a3.200 3.200 0 0 0 6.400 0v-10H20v10.300a8 8 0 0 1-16 0z" fill="${c}"/><g fill="${b}"><circle cx="6.400" cy="6" r=".9"/><circle cx="6.400" cy="10.500" r=".9"/><circle cx="17.600" cy="6" r=".9"/><circle cx="17.600" cy="10.500" r=".9"/><circle cx="8.300" cy="15.800" r=".9"/><circle cx="15.700" cy="15.800" r=".9"/></g>`,
  banjo: (c, b) => `<path d="M10.500 11.800l7.700-8.200 2.200 2-7.700 8.300z" fill="${c}"/><path d="M17.300 2.200l2.300-1.700 4 3.700-1.900 2.200z" fill="${c}"/><circle cx="11.300" cy="12.500" r="4.200" fill="${c}"/><circle cx="7.300" cy="16.700" r="5.900" fill="${c}"/><circle cx="9.200" cy="14.700" r="2" fill="${b}"/><path d="M4.500 17.500l2.900 2.900" stroke="${b}" stroke-width="1.600"/>`,
  heron: c => `<path d="M13.500 2.500c-3.300 0-4.700 2.200-3.700 5.200.8 2.400.7 3.700-1.300 4.700-3 1.500-5.200 3-6.500 6 6 .8 10.900-.2 12.800-3.700 1.200-2.200.5-4.400-.7-6.500-.8-1.400-.3-2.300.8-2.300l7.600-1.400c-3-.7-5.500-2-9-2z" fill="${c}"/><path d="M10 17.500V23M13 16.500V23" stroke="${c}" stroke-width="1.300"/>`,
  sunset: c => `<path d="M2.500 13.500a9.500 9.500 0 0 1 19 0z" fill="${c}"/><path d="M4 15.300h16v2H4zM6.500 18.700h11v1.700h-11zM9 21.700h6v1.300H9z" fill="${c}"/>`,
  paw: c => `<path d="M6 13.500c0-3 2.500-4.500 6-4.500s6 1.500 6 4.500c0 4-1.500 9-6 9s-6-5-6-9z" fill="${c}"/><g fill="${c}"><ellipse cx="4.200" cy="7.700" rx="1.700" ry="2.500"/><ellipse cx="8.300" cy="4.600" rx="1.800" ry="2.700"/><ellipse cx="13" cy="4" rx="1.800" ry="2.700"/><ellipse cx="17.300" cy="5.300" rx="1.700" ry="2.500"/><ellipse cx="20.600" cy="8.600" rx="1.500" ry="2.200"/></g>`,
  grill: c => `<path d="M2 11h20a10 8.500 0 0 1-20 0z" fill="${c}"/><path d="M7 18l-2.500 5M17 18l2.500 5M7.500 8.500c-1.500-2 1.500-3 0-5.500M12 8.500c-1.500-2 1.500-3 0-5.500M16.500 8.500c-1.500-2 1.500-3 0-5.500" fill="none" stroke="${c}" stroke-width="1.800" stroke-linecap="round"/>`,
  ring: (c, b) => `<circle cx="12" cy="12" r="10" fill="${c}"/><circle cx="12" cy="12" r="4.300" fill="${b}"/><path d="M12 2v5.700M12 16.300V22M2 12h5.700M16.300 12H22" stroke="${b}" stroke-width="3.600"/>`,
  kite: (c, b) => `<path d="M13.500 1.500L21 9l-9.500 8.500L6 7z" fill="${c}"/><path d="M13.500 1.500l-2 16M6 7l15 2" stroke="${b}" stroke-width="1.100"/><path d="M11.500 17.500c-3 .5-1 3-3.500 3.500S5 19 2.500 21.500" fill="none" stroke="${c}" stroke-width="1.700"/>`,
  podium: c => `<path d="M4 9.500h16l-1.600 4h-1.400V22H7v-8.500H5.600z" fill="${c}"/><path d="M12 9.500L8.500 4.500M12 9.500l3.500-5" stroke="${c}" stroke-width="1.500"/><circle cx="8.200" cy="3.700" r="1.900" fill="${c}"/><circle cx="15.800" cy="3.700" r="1.900" fill="${c}"/>`,
  lasso: c => `<ellipse cx="12" cy="7.500" rx="9.500" ry="5" fill="none" stroke="${c}" stroke-width="2.500"/><path d="M17.500 11.500c2.500 4-3 4-6 5.300s-2 4.700 2 5" fill="none" stroke="${c}" stroke-width="2.500" stroke-linecap="round"/>`,
  umbrella: c => `<path d="M1.500 12.500C1.500 6.500 6 3 12 3s10.500 3.500 10.500 9.500c-1.800-1.600-3.600-1.600-5.200 0-1.700-1.600-3.500-1.600-5.300 0-1.800-1.600-3.600-1.600-5.300 0-1.600-1.600-3.400-1.600-5.200 0z" fill="${c}"/><path d="M12 1.500v18a2.200 2.200 0 0 0 4.400 0" fill="none" stroke="${c}" stroke-width="1.700" stroke-linecap="round"/>`,
  wind: c => `<path d="M2 8h12.500a3 3 0 1 0-3-3M2 12.500h17a3 3 0 1 1-3 3M2 17h8.500a2.700 2.700 0 1 1-2.700 2.700" fill="none" stroke="${c}" stroke-width="2.500" stroke-linecap="round"/>`,
  gear: (c, b) => `<g fill="${c}"><circle cx="12" cy="12" r="7.500"/>${[0, 45, 90, 135].map(a => `<rect x="10" y="1.500" width="4" height="21" rx=".6" transform="rotate(${a} 12 12)"/>`).join('')}</g><circle cx="12" cy="12" r="3.300" fill="${b}"/>`,
  cheese: (c, b) => `<path d="M1.500 13.500L14 4.500c5 0 8.500 3.500 8.500 9zM1.500 15h21v5.500h-21z" fill="${c}"/><g fill="${b}"><circle cx="13.500" cy="10" r="1.700"/><circle cx="18" cy="11.500" r="1.100"/><circle cx="7" cy="17.800" r="1.500"/><circle cx="15.500" cy="17.500" r="1.200"/></g>`,
  mosquito: c => `<path d="M12 9L2 22" stroke="${c}" stroke-width="1.300"/><ellipse cx="14.500" cy="13" rx="2.300" ry="6.500" transform="rotate(-28 14.500 13)" fill="${c}"/><circle cx="11.500" cy="7.500" r="2.200" fill="${c}"/><path d="M13 9C16 3 20 1.500 23 3c-1 4-4.500 6.500-9 7.500zM12.500 10C8 6 4 6 1.500 8.500 4 11.500 8 12 12.500 11.500z" fill="${c}" opacity=".85"/><path d="M15 12l6 1.500M16 15l5 3.500M14 16l-3.500 6" stroke="${c}" stroke-width="1.100"/>`,
  cone: (c, b) => `<path d="M10 2h4l5 16.500H5zM2.500 18.500h19V22h-19z" fill="${c}"/><path d="M8.600 7.500h6.800l1 3.400H7.600zM6.700 13.500h10.600l.8 2.500H5.900z" fill="${b}"/>`,
  trombone: c => `<path d="M8 8.500h10.500a3.200 3.200 0 0 1 0 6.400H4" fill="none" stroke="${c}" stroke-width="2"/><path d="M8.500 10.500L1 4v9z" fill="${c}"/><path d="M13 7v9.500" stroke="${c}" stroke-width="2"/><path d="M4 13.200v3.400" stroke="${c}" stroke-width="2.200" stroke-linecap="round"/>`,
  sun: c => `<circle cx="12" cy="12" r="5.300" fill="${c}"/><g stroke="${c}" stroke-width="2.600" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M12 4V2" transform="rotate(${a} 12 12)"/>`).join('')}</g>`,
  ledger: (c, b) => `<path d="M4 2h13l3.500 3.500V22H4z" fill="${c}"/><path d="M7 7.500h7M7 11h4" stroke="${b}" stroke-width="1.600"/><path d="M8 16l2.700 2.700 6-7" fill="none" stroke="${b}" stroke-width="2.300"/>`,
  star: c => `<path d="M14.500 2l2.300 5.600 6 .5-4.600 3.900 1.500 5.900-5.200-3.200-5.100 3.200 1.400-5.900-4.600-3.900 6-.5z" fill="${c}"/><path d="M1 13h5M2.500 17h5M5 21h6" stroke="${c}" stroke-width="1.900" stroke-linecap="round"/>`,
  loaf: (c, b) => `<path d="M1.500 14c0-5.500 4.500-9 10.500-9s10.500 3.500 10.500 9c0 3.300-2 5-5 5h-11c-3 0-5-1.700-5-5z" fill="${c}"/><path d="M7 8.500c1.500 1 2 2.700 1.800 5M11.500 7.500c1.500 1.200 2 3 1.800 5.500M16 8c1.400 1.200 1.900 2.800 1.700 5" fill="none" stroke="${b}" stroke-width="1.600" stroke-linecap="round"/>`,
  ferry: c => `<path d="M2 13.500h20l-3 5H5zM5 8.500h14v4H5zM9 4h6v3.500H9z" fill="${c}"/><path d="M1.500 21c2-1.500 3.500-1.500 5.300 0 1.700 1.400 3.400 1.400 5.200 0 1.800-1.400 3.500-1.400 5.200 0 1.800 1.500 3.300 1.500 5.300 0" fill="none" stroke="${c}" stroke-width="1.500"/>`,
  cactus: c => `<path d="M9.700 4.500a2.300 2.300 0 0 1 4.600 0v9.700h2.200V9a1.900 1.900 0 0 1 3.800 0v5.200a3.800 3.800 0 0 1-3.800 3.800h-2.200v4.500H9.700v-6.700H7.500A3.800 3.800 0 0 1 3.700 12V7.500a1.900 1.900 0 0 1 3.800 0V12h2.200z" fill="${c}"/>`,
};

/* a helmet, facing right */
function helmet(t, size = 40, cls = '') {
  const T = TEAMS[t], c = T.c1, m = second(T.c1, T.c2), bar = contrast(T.c2, '#ffffff') < 1.35 ? '#8b939b' : T.c2, dk = shade(c, -.32);
  const lined = cls.includes('stick');
  return `<svg class="helm ${cls}" width="${size}" height="${Math.round(size * (lined ? .86 : .875))}" viewBox="${lined ? '1 -1.500 66 57' : '0 0 64 56'}" role="img" aria-label="${full(t)}">
  ${lined ? `<path d="M7 32C5.500 14.500 19 3 35 3c15.500 0 25 10.500 25 23.500V31l1.500 5.700c.5 5-.6 9.300-3.500 13.300H18C10 49.500 7.700 41 7 32z" fill="#fff" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>` : ''}
  <path d="M7 32C5.500 14.500 19 3 35 3c15.500 0 25 10.500 25 23.500V31l-13.500 1c-3 .2-4.200 2-3.600 4.600l1.700 7.200c.8 3.500-1.200 5.700-4.600 5.700H18C10 49.500 7.700 41 7 32z" fill="${c}"/>
  <path d="M7 32c.7 9 3 17.500 11 17.500h22c3.400 0 5.400-2.200 4.600-5.700l-.6-2.600C34 45.500 15 43 7 32z" fill="${dk}"/>
  <path d="M20 8.500C28 3.500 43 3 52 11" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2.600" stroke-linecap="round"/>
  <path d="M45 35.500l16.500 1.200c.5 5-.6 9.300-3.500 13.300H46M61.500 43H45.500" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".25"/>
  <path d="M45 35.500l16.500 1.200c.5 5-.6 9.300-3.500 13.300H46M61.500 43H45.500" fill="none" stroke="${bar}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(14.500 11.500) scale(1.080)">${ICON[T.icon](m, c)}</g></svg>`;
}
/* a felt pennant for colleges */
function pennant(id, size = 44, cls = '') {
  const C = COLLEGES[id], m = second(C.c1, C.c2), ini = C.name.replace(/[^A-Za-z ]/g, '').split(' ').map(w => w[0]).join('').slice(0, 3).toUpperCase();
  return `<svg class="penn ${cls}" width="${size}" height="${Math.round(size * .68)}" viewBox="0 0 66 45" role="img" aria-label="${C.name}">
  ${cls.includes('stick') ? '<path d="M5 3l58 17.500c1.600.5 1.600 2.500 0 3L5 42z" fill="#fff" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>' : ''}
  <path d="M5 3l58 17.500c1.600.5 1.600 2.500 0 3L5 42z" fill="${C.c1}"/><path d="M5 3v39l3.500-1.100V4.100z" fill="${C.c2}"/><path d="M5 42l58-18.500c.8-.2 1.200-.8 1.200-1.500L5 38z" fill="${shade(C.c1, -.28)}"/>
  <text x="${ini.length > 2 ? 12 : 13}" y="${ini.length > 2 ? 29 : 31}" font-family="Alumni Sans Collegiate One, Impact, sans-serif" font-size="${ini.length > 2 ? 21 : 25}" fill="${m}">${ini}</text></svg>`;
}
const badge = (b, size) => !b ? '' : b[0] === 'team' ? helmet(b[1], size) : pennant(b[1], size + 4);

/* ---------- the player, from behind. Same paths for the page and the saved card ---------- */
const BODY = {
  armL: 'M15 146C8 166 4 184 9 203c4 15 11 27 17 38l21-8c-4-13-9-24-10-36 0-13 4-26 9-40z',
  armR: 'M225 146c7 20 11 38 6 57-4 15-11 27-17 38l-21-8c4-13 9-24 10-36 0-13-4-26-9-40z',
  gloveL: 'M24 236c-3 9-1 21 6 27 7 5 19 3 22-5 2-8-1-18-5-28z', gloveR: 'M216 236c3 9 1 21-6 27-7 5-19 3-22-5-2-8 1-18 5-28z',
  legs: 'M60 226h120c5 28 7 56 6 92h-57l-9-52-9 52H54c-1-36 1-64 6-92z', legShade: 'M180 226c5 28 7 56 6 92h-32c4-34 2-62-4-92z',
  stripeL: 'M60 226l8 0c-5 28-7 56-6 92h-8c-1-36 1-64 6-92z', stripeR: 'M180 226l-8 0c5 28 7 56 6 92h8c1-36-1-64-6-92z',
  shirt: 'M98 76C80 80 56 84 40 92 22 101 14 122 9 148l37 13 12-18c2 30 2 58-2 90 20 6 108 6 128 0-4-32-4-60-2-90l12 18 37-13c-5-26-13-47-31-56-16-8-40-12-58-16z',
  shirtShade: 'M184 233c-4-32-4-60-2-90l12 18 37-13c-5-26-13-47-31-56-6-3-13-5.500-20-7.500 6 20 5 40-6 58-9 26-12 62-30 92.500 18-.7 33-3 40-6z',
  fold: 'M58 143c10 10 16 12 26 12-10 4-18 4-26 0zM182 143c-10 10-16 12-26 12 10 4 18 4 26 0zM60 212c18 8 34 10 52 9-18 5-36 5-52-1z',
  cuffL: 'M11.500 137L9 148l37 13 6-9.500z', cuffR: 'M228.500 137l2.500 11-37 13-6-9.500z',
  helm: 'M88 52C86 22 102 8 120 8s34 14 32 44c0 12-3 20-7 27-14 6-36 6-50 0-4-7-7-15-7-27z', helmShade: 'M120 8c18 0 34 14 32 44 0 12-3 20-7 27-6 2.500-13 4-20 4.300 12-20 14-52-5-75.300z',
  helmStripe: 'M113 8.500c4.500-.7 9.500-.7 14 0 3 24 3 49 0 74.800-4.500.4-9.500.4-14 0-3-25.800-3-50.800 0-74.800z', rim: 'M91 71c14 9 44 9 58 0-1 3-2.500 6-4 9-14 6-36 6-50 0-1.500-3-3-6-4-9z',
  light: 'M44 91c16-7 36-11 54-14M142 77c18 3 38 7 54 14M92 34c4-14 14-23 28-23s24 9 28 23',
};
const SKINS = ['#f2cba8', '#dba67d', '#b67d54', '#8a5a3c', '#5b3826'], SKIN = SKINS[3];
function numFont(n) { return String(n).length > 1 ? 104 : 112; }
function figure(c1, c2, num, name, opt = {}) {
  const m = second(c1, c2), pant = lum(c2) > .55 ? c2 : '#f2f3f1', dk = shade(c1, -.3), nm = String(name || '').toUpperCase().slice(0, 16), id = opt.id || 'nm', fs = clamp(150 / Math.max(6, nm.length) * 1.250, 10, 19), sk = opt.skin || SKIN;
  return `<g>
  <path d="${BODY.armL}" fill="${sk}"/><path d="${BODY.armR}" fill="${shade(sk, -.25)}"/><path d="${BODY.gloveL}" fill="${INK}"/><path d="${BODY.gloveR}" fill="${INK}"/>
  <path d="${BODY.legs}" fill="${pant}"/><path d="${BODY.legShade}" fill="#000" opacity=".12"/><path d="${BODY.stripeL}" fill="${c1}"/><path d="${BODY.stripeR}" fill="${c1}"/>
  <path d="${BODY.shirt}" fill="${c1}"/><path d="${BODY.shirtShade}" fill="${dk}" opacity=".62"/><path d="${BODY.fold}" fill="${dk}" opacity=".55"/><path d="${BODY.cuffL}" fill="${m}"/><path d="${BODY.cuffR}" fill="${m}" opacity=".85"/>
  <path d="${BODY.helm}" fill="${c1}"/><path d="${BODY.helmStripe}" fill="${m}"/><path d="${BODY.helmShade}" fill="#000" opacity=".22"/><path d="${BODY.rim}" fill="${INK}" opacity=".75"/>
  <path d="${BODY.light}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="${opt.glow ?? .55}"/>
  <path id="${id}" d="M52 118Q120 103 188 118" fill="none"/>
  <text font-family="Libre Franklin, Arial Narrow, sans-serif" font-weight="900" font-size="${fs}" fill="${m}" text-anchor="middle" letter-spacing=".6"><textPath href="#${id}" startOffset="50%">${esc(nm)}</textPath></text>
  <text x="120" y="207" font-family="Alumni Sans Collegiate One, Impact, sans-serif" font-size="${numFont(num)}" fill="${m}" text-anchor="middle">${esc(num)}</text></g>`;
}
const jersey = (c1, c2, num, name, w = 84, skin) => `<svg class="jersey" width="${w}" height="${Math.round(w * .78)}" viewBox="4 72 232 181" aria-hidden="true">${figure(c1, c2, num, name, { id: 'arcHud', skin })}</svg>`;

/* ---------- the tunnel ---------- */
function dots(seed, n, w, h, cols, r) { let s = seed, o = ''; const f = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) o += `<circle cx="${(f() * w).toFixed(1)}" cy="${(f() * h).toFixed(1)}" r="${(r * (.7 + f() * .6)).toFixed(1)}" fill="${cols[Math.floor(f() * cols.length)]}"/>`; return o; }
function tunnel(c1, c2, num, name, skin, drop = 96) {   // drop: how far down the player stands
  const crowd = ['#33507f', '#3f6098', '#33507f', '#4d70aa', '#2c466f', '#3f6098', '#7f9ac6'];
  const lamp = x => `<circle cx="${x}" cy="88" r="62" fill="url(#glow)"/><rect x="${x - 24}" y="76" width="48" height="24" rx="2" fill="#fffbe8"/>`;
  const lines = [[264, 1], [288, 1.6], [326, 2.4], [384, 3.4]].map(([y, w]) => `<path d="M0 ${y}H400" stroke="#fff" stroke-width="${w}" opacity=".5"/>`).join('');
  return `<svg class="tunnel" viewBox="0 0 400 440" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Your player, seen from behind, about to walk out of the tunnel into a full stadium">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#122449"/><stop offset="1" stop-color="#3f679f"/></linearGradient>
  <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f8f47"/><stop offset="1" stop-color="#276831"/></linearGradient>
  <linearGradient id="wallL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#171d27"/><stop offset="1" stop-color="#2b3442"/></linearGradient>
  <linearGradient id="wallR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#171d27"/><stop offset="1" stop-color="#2b3442"/></linearGradient>
  <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#161c27"/><stop offset="1" stop-color="#232c3a"/></linearGradient>
  <radialGradient id="glow"><stop offset="0" stop-color="#fff6cf" stop-opacity=".7"/><stop offset=".4" stop-color="#ffeeb0" stop-opacity=".22"/><stop offset="1" stop-color="#ffeeb0" stop-opacity="0"/></radialGradient>
  <radialGradient id="fog"><stop offset="0" stop-color="#eef5fa" stop-opacity=".5"/><stop offset="1" stop-color="#eef5fa" stop-opacity="0"/></radialGradient>
  <pattern id="crowd" width="68" height="34" patternUnits="userSpaceOnUse">${dots(77, 70, 68, 34, crowd, 1.700)}</pattern></defs>
  <rect width="400" height="440" fill="url(#sky)"/>${lamp(112)}${lamp(288)}
  <path d="M0 152C90 122 310 122 400 152V245H0z" fill="#22386a"/><path d="M0 157C90 127 310 127 400 157V228H0z" fill="url(#crowd)"/>
  <rect y="230" width="400" height="9" fill="${c1}"/><rect y="238" width="400" height="202" fill="url(#grass)"/>${lines}
  <path d="M0 0h400v62l-46-10H46L0 62z" fill="url(#roof)"/><path d="M0 40l46 12v388H0z" fill="url(#wallL)"/><path d="M400 40l-46 12v388h46z" fill="url(#wallR)"/>
  <g transform="translate(62 ${drop}) scale(1.150)">${figure(c1, c2, num, name, { id: 'arcHero', glow: .7, skin })}</g>
  <ellipse cx="200" cy="448" rx="230" ry="42" fill="url(#fog)"/></svg>`;
}

/* ============================================================
   THE FIELD: a career as a drive. One bar a season, 0 to 100.
   ============================================================ */
const yardWords = y => y >= 100 ? 'In the end zone' : y < 1 ? 'Your own goal line' : y >= 49.500 && y < 50.500 ? 'Midfield' : y < 50 ? `Your own ${Math.max(1, Math.round(y))}-yard line` : `Their ${Math.round(100 - y)}-yard line`;
function field(segs, now, opt = {}) {
  const W = opt.w || 400, L = 14, R = 32, k = (W - L - R) / 100, X = y => +(L + Math.min(y, 100 + R / k * .5) * k).toFixed(1), H = 58, mid = 21, foot = 39, next = MARKS.find(m => m[0] > now + .05);
  let s = `<path d="M${X(0)} 0V${H}" stroke="#fff" stroke-width="2"/>`;
  for (let i = 1; i < 10; i++) s += `<path d="M${X(i * 10)} 0V${foot}" stroke="#fff" stroke-width="1" opacity=".5"/><text x="${X(i * 10)}" y="${H - 6}" class="yd">${i < 6 ? i * 10 : 100 - i * 10}</text>`;
  const b = X(now), from = segs.length ? X(segs[0].a) : b;
  const bars = segs.map((g, i) => { const a = X(g.a), w = Math.max(1, X(g.b) - a); return `<rect${i === segs.length - 1 && opt.grow ? ' class="gain"' : ''} x="${a}" y="${mid - 5}" width="${w.toFixed(1)}" height="10" fill="${g.c1}"/>`; }).join('');
  return `<svg class="field" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Your career as a drive down the field. ${yardWords(now)}.${next ? ` The next mark is ${next[1].toLowerCase()}.` : ''}">
  <rect width="${W}" height="${H}" fill="#2f7f3d"/>${s}<rect x="${X(100)}" width="${R + 1}" height="${H}" fill="#14233f"/>${now < 97 ? `<text transform="translate(${X(100) + 12} ${H / 2}) rotate(90)" class="ez">HALL</text>` : ''}
  ${next ? `<path d="M${X(next[0])} 0V${foot}" stroke="#ffd21f" stroke-width="4"/>` : ''}
  ${b - from > 1 ? `<rect x="${from - 1.500}" y="${mid - 6.500}" width="${(b - from + 1.500).toFixed(1)}" height="13" fill="#fff"/>${bars}` : ''}
  <g transform="translate(${b} ${mid})"><g class="ball"><ellipse rx="10" ry="6.500" fill="#7a3f1d" stroke="#fff" stroke-width="1.500"/><path d="M-4 0H4M-2-1.800v3.600M2-1.800v3.600" stroke="#fff" stroke-width="1.100"/></g></g></svg>`;
}

/* ============================================================
   THE LAST PLAY: chalk on turf
   ============================================================ */
const LINEUP = {
  o: [[140, 158], [160, 158], [180, 158], [200, 158], [220, 158], [242, 160], [180, 186], [180, 212], [46, 158], [318, 158], [276, 164]],
  d: [[148, 140], [170, 140], [192, 140], [238, 142], [138, 116], [184, 114], [226, 116], [46, 130], [316, 128], [122, 70], [246, 66]],
};
/* you: ['o' or 'd', index], paths: one per option, goal: y of the goal line if you can see it */
const PLAYS = {
  QB0: { vb: [0, 24, 364, 208], you: ['o', 6], goal: 120, p: ['M180 186L322 62', 'M180 186L92 104', 'M180 186C214 192 250 176 268 108'], run: ['M318 158L322 74', 'M46 158V136L104 98', ''] },
  QB1: { vb: [0, 0, 364, 224], you: ['o', 6], p: ['M180 186L346 96', 'M180 186L250 14', 'M180 186L196 106'], run: ['M318 158V104H350', 'M276 164C270 110 256 60 250 20', 'M180 212C214 206 214 130 196 112'] },
  RB0: { vb: [84, 64, 262, 164], you: ['o', 7], goal: 134, p: ['M180 212V176Q182 128 186 96', 'M180 212C230 214 286 190 296 100', 'M180 212L156 172 152 96'], run: ['', '', 'M160 158L150 128'] },
  RB1: { vb: [0, 6, 336, 222], you: ['o', 7], p: ['M180 212C130 210 84 196 92 176S98 100 84 22', 'M180 212C110 214 66 184 58 22', 'M180 212C150 208 128 200 120 188L128 22'], run: ['M160 158L112 150', 'M140 158L96 146', ''] },
  WR0: { vb: [96, 0, 268, 200], you: ['o', 9], goal: 44, p: ['M318 158C318 100 300 60 262 26', 'M318 158C312 110 288 66 262 56', 'M318 158C322 90 306 34 262 8'], ball: 'M180 186Q200 60 262 26' },
  WR1: { vb: [150, 40, 214, 140], you: ['o', 9], p: ['M318 158V92H352', 'M318 158L330 138V84L352 74', 'M318 158V126L204 92'], run: ['', '', ''] },
  EDGE0: { vb: [104, 92, 190, 122], you: ['d', 3], p: ['M238 142C262 158 252 192 190 188', 'M238 142L190 184', 'M238 142L212 146 188 178'] },
  EDGE1: { vb: [104, 84, 190, 126], you: ['d', 3], p: ['M238 142L206 176', 'M238 142C256 160 236 190 188 188', 'M238 142L242 120 212 110'], goal: 118 },
  CB0: { vb: [0, 10, 230, 162], you: ['d', 7], p: ['M46 130L78 112', 'M46 130L48 24', 'M46 130V148'], foe: 'M46 158V116L74 106L62 26' },
  CB1: { vb: [0, 56, 190, 122], you: ['d', 7], p: ['M46 130L54 98 30 82', 'M46 130L96 118 78 84 44 74', 'M46 130L22 112 14 92'], foe: 'M46 158V96L16 78' },
};
function play(pos, i, sel, c1, c2) {
  if (pos === 'K') return kick(i, sel, c1);
  const D = PLAYS[pos + i], me = LINEUP[D.you[0]][D.you[1]], W = 364, H = 232;
  let s = `<rect width="${W}" height="${H}" fill="#2b7238"/>`;
  for (let y = -10, k = 0; y < H; y += 32, k++) s += `<rect y="${y + 14}" width="${W}" height="16" fill="#317d40"/><path d="M0 ${y + 14}H${W}" stroke="#fff" stroke-width="1" opacity=".4"/><path d="M126 ${y + 30}h10M228 ${y + 30}h10" stroke="#fff" stroke-width="1.500" opacity=".5"/>`;
  if (D.goal) s += `<rect width="${W}" height="${D.goal}" fill="#14233f"/><path d="M0 ${D.goal}H${W}" stroke="#fff" stroke-width="5"/><text x="${W / 2}" y="${Math.min(D.goal - 14, 54)}" text-anchor="middle" class="ezt">FOUNDERS</text>`;
  const O = (x, y) => `<circle cx="${x}" cy="${y}" r="7.500" fill="none" stroke="#fff" stroke-width="2.600"/>`, X = (x, y) => `<path d="M${x - 6} ${y - 6}l12 12M${x + 6} ${y - 6}l-12 12" stroke="#fff" stroke-width="2.800" stroke-linecap="round"/>`;
  s += LINEUP.o.map((p, k) => D.you[0] === 'o' && D.you[1] === k ? '' : O(...p)).join('') + LINEUP.d.map((p, k) => D.you[0] === 'd' && D.you[1] === k ? '' : X(...p)).join('');
  if (D.foe) s += `<path d="${D.foe}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 5" opacity=".85"/>`;
  if (D.ball) s += `<path d="${D.ball}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="2 6" opacity=".9"/>`;
  s += D.p.map((d, k) => `<g class="route${sel === k ? ' on' : sel != null ? ' off' : ''}">${D.run && D.run[k] ? `<path d="${D.run[k]}" class="mate"/>` : ''}<path d="${d}" class="line" marker-end="url(#tip${sel === k ? 'Y' : 'W'})"/></g>`).join('');
  s += `<circle cx="${me[0]}" cy="${me[1]}" r="13" fill="${c1}" stroke="#fff" stroke-width="3"/><text x="${me[0]}" y="${me[1] + 6}" text-anchor="middle" class="me" fill="${second(c1, c2)}">${esc(G.p.num)}</text>`;
  return `<svg class="play" viewBox="${D.vb.join(' ')}" role="img" aria-label="The play, drawn in chalk. You're number ${esc(G.p.num)}."><defs>${['Y#ffd21f', 'W#ffffff'].map(t => `<marker id="tip${t[0]}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5 0 10z" fill="${t.slice(1)}"/></marker>`).join('')}</defs>${s}</svg>`;
}
function kick(i, sel, c1) {
  const W = 364, H = 232, snow = i === 1, P3 = [['M182 206C182 150 182 100 182 46', 'M182 206C100 150 110 80 186 44', 'M182 206C184 130 184 60 183 12'], ['M182 206C182 160 180 110 178 74', 'M182 206C190 150 200 90 186 46', 'M182 206C170 130 176 60 184 14']][i];
  let s = `<defs><linearGradient id="kg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b9450"/><stop offset="1" stop-color="#276831"/></linearGradient><marker id="tipY" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5 0 10z" fill="#ffd21f"/></marker><marker id="tipW" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5 0 10z" fill="${snow ? INK : '#fff'}"/></marker></defs>
  <rect width="${W}" height="${H}" fill="${snow ? '#6d7f98' : '#1b2f5c'}"/><rect y="70" width="${W}" height="52" fill="${snow ? '#50617c' : '#24396b'}"/>${dots(9 + i, 260, W, 50, ['#f3d9b8', '#8d5a3a', '#e9eef5', '#5f7fb8', '#c9503f', '#e8b948'], 1.900).replace(/cy="([\d.]+)"/g, (m, y) => `cy="${(+y + 71).toFixed(1)}"`)}
  <path d="M0 120h${W}v112H0z" fill="${snow ? '#dfe8ee' : 'url(#kg)'}"/>${[126, 138, 156, 184].map((y, k) => `<path d="M0 ${y}H${W}" stroke="${snow ? '#b9c7d2' : '#fff'}" stroke-width="${1 + k}" opacity=".7"/>`).join('')}
  <path d="M182 122V96M146 96h72M146 96V20M218 96V20" stroke="#ffd21f" stroke-width="5" stroke-linecap="round" fill="none"/>`;
  s += P3.map((d, k) => `<g class="route${sel === k ? ' on' : sel != null ? ' off' : ''}"><path d="${d}" class="line" marker-end="url(#tip${sel === k ? 'Y' : 'W'})"/></g>`).join('');
  s += `<ellipse cx="182" cy="209" rx="7" ry="10" fill="#7a3f1d"/><path d="M182 203v12M179.500 206h5M179.500 209h5M179.500 212h5" stroke="#fff" stroke-width="1.200"/>`;
  if (snow) s += dots(31, 90, W, H, ['#ffffff'], 1.900);
  return `<svg class="play${snow ? ' snow' : ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="The kick. The posts are straight ahead.">${s}</svg>`;
}

/* the big prize: a silver ball on a column, with a bite of gold */
const trophyArt = (h = 190) => `<svg class="cup" width="${Math.round(h * .5)}" height="${h}" viewBox="0 0 100 200" aria-hidden="true"><defs><linearGradient id="slv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d99a6"/><stop offset=".35" stop-color="#fbfdff"/><stop offset=".62" stop-color="#c3ccd5"/><stop offset="1" stop-color="#76828f"/></linearGradient></defs>
  <path d="M22 188h56l-8-26H30z" fill="#a87400"/><path d="M50 188h28l-8-26H50z" fill="#7d5600"/><path d="M16 186h68v12H16z" fill="#c98f10"/><path d="M34 164c10-22 12-44 11-66h10c-1 22 1 44 11 66z" fill="url(#slv)"/><path d="M38 98h24l-4 12H42z" fill="#e0a100"/>
  <path d="M50 6c24 14 32 34 32 50S72 92 50 104C28 92 18 72 18 56S26 20 50 6z" fill="url(#slv)" transform="rotate(24 50 55)"/><g transform="rotate(24 50 55)" fill="none" stroke="#6c7885" stroke-width="2.4" stroke-linecap="round"><path d="M50 34v42M44 42h12M44 50h12M44 58h12M44 66h12"/><path d="M27 32c14 8 32 8 46 0M27 80c14-8 32-8 46 0" stroke-width="2"/></g></svg>`;
const envelope = () => `<svg width="230" height="156" viewBox="0 0 230 156" aria-hidden="true"><path d="M8 10h214v136H8z" fill="#fff"/><path d="M8 146l78-70M222 146l-78-70" stroke="#c9d1d8" stroke-width="3"/><path d="M8 10l107 84L222 10z" fill="#eef2f4" stroke="#c9d1d8" stroke-width="3" stroke-linejoin="round"/><circle cx="115" cy="86" r="21" fill="#c1272d"/><path d="M115 73l4 8.300 9 1-6.700 6.100 1.900 8.900-8.200-4.600-8.200 4.600 1.900-8.900-6.700-6.100 9-1z" fill="#fff"/></svg>`;
/* small marks for the trophy cabinet */
function medal(kind) {
  const g = '#e0a100', d = '#a87400';
  if (kind === 'cup') return `<svg width="26" height="28" viewBox="0 0 26 28" aria-hidden="true"><path d="M7 2h12v9a6 6 0 0 1-12 0z" fill="${g}"/><path d="M13 2h6v9a6 6 0 0 1-6 6z" fill="${d}" opacity=".5"/><path d="M7 4H3c0 5 1.500 7 5 7M19 4h4c0 5-1.500 7-5 7" fill="none" stroke="${g}" stroke-width="2"/><path d="M11.500 16h3v5h-3zM7 21h12v5H7z" fill="${d}"/></svg>`;
  if (kind === 'star') return `<svg width="26" height="28" viewBox="0 0 26 28" aria-hidden="true"><path d="M13 3l3 7.300 7.800.6-6 5 1.900 7.600L13 19.300l-6.700 4.200 1.900-7.600-6-5 7.800-.6z" fill="${g}"/></svg>`;
  return `<svg width="26" height="28" viewBox="0 0 26 28" aria-hidden="true"><path d="M6 1h6l3 9H9zM20 1h-6l-3 9h6z" fill="#2f6bff"/><circle cx="13" cy="18" r="8.500" fill="${g}"/><circle cx="13" cy="18" r="5.500" fill="none" stroke="${d}" stroke-width="1.500"/></svg>`;
}
const medalFor = a => /champion/i.test(a) ? 'cup' : /All-|MVP|player of the year/i.test(a) ? 'star' : 'ribbon';
