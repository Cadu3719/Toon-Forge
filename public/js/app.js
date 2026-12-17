const MUS=window.__MUS,CLK='T2dnUwACAAAAAAAAAADrBgAAAAAAAFsmUEQBHgF2b3JiaXMAAAAAAoC7AAAAAAAAAOgDAAAAAAC4AU9nZ1MAAAAAAAAAAAAA6wYAAAEAAADLBDuJETv///////////////////8kA3ZvcmJpcysAAABYaXBoLk9yZyBsaWJWb3JiaXMgSSAyMDEyMDIwMyAoT21uaXByZXNlbnQpAAAAAAEFdm9yYmlzK0JDVgEACAAAADFMIMWA0JBVAAAQAABgJCkOk2ZJKaWUoSh5mJRISSmllMUwiZiUicUYY4wxxhhjjDHGGGOMIDRkFQAABACAKAmOo+ZJas45ZxgnjnKgOWlOOKcgB4pR4DkJwvUmY26mtKZrbs4pJQgNWQUAAAIAQEghhRRSSCGFFGKIIYYYYoghhxxyyCGnnHIKKqigggoyyCCDTDLppJNOOumoo4466ii00EILLbTSSkwx1VZjrr0GXXxzzjnnnHPOOeecc84JQkNWAQAgAAAEQgYZZBBCCCGFFFKIKaaYcgoyyIDQkFUAACAAgAAAAABHkRRJsRTLsRzN0SRP8ixREzXRM0VTVE1VVVVVdV1XdmXXdnXXdn1ZmIVbuH1ZuIVb2IVd94VhGIZhGIZhGIZh+H3f933f930gNGQVACABAKAjOZbjKaIiGqLiOaIDhIasAgBkAAAEACAJkiIpkqNJpmZqrmmbtmirtm3LsizLsgyEhqwCAAABAAQAAAAAAKBpmqZpmqZpmqZpmqZpmqZpmqZpmmZZlmVZlmVZlmVZlmVZlmVZlmVZlmVZlmVZlmVZlmVZlmVZlmVZQGjIKgBAAgBAx3Ecx3EkRVIkx3IsBwgNWQUAyAAACABAUizFcjRHczTHczzHczxHdETJlEzN9EwPCA1ZBQAAAgAIAAAAAABAMRzFcRzJ0SRPUi3TcjVXcz3Xc03XdV1XVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVYHQkFUAAAQAACGdZpZqgAgzkGEgNGQVAIAAAAAYoQhDDAgNWQUAAAQAAIih5CCa0JrzzTkOmuWgqRSb08GJVJsnuamYm3POOeecbM4Z45xzzinKmcWgmdCac85JDJqloJnQmnPOeRKbB62p0ppzzhnnnA7GGWGcc85p0poHqdlYm3POWdCa5qi5FJtzzomUmye1uVSbc84555xzzjnnnHPOqV6czsE54Zxzzonam2u5CV2cc875ZJzuzQnhnHPOOeecc84555xzzglCQ1YBAEAAAARh2BjGnYIgfY4GYhQhpiGTHnSPDpOgMcgppB6NjkZKqYNQUhknpXSC0JBVAAAgAACEEFJIIYUUUkghhRRSSCGGGGKIIaeccgoqqKSSiirKKLPMMssss8wyy6zDzjrrsMMQQwwxtNJKLDXVVmONteaec645SGultdZaK6WUUkoppSA0ZBUAAAIAQCBkkEEGGYUUUkghhphyyimnoIIKCA1ZBQAAAgAIAAAA8CTPER3RER3RER3RER3RER3P8RxREiVREiXRMi1TMz1VVFVXdm1Zl3Xbt4Vd2HXf133f141fF4ZlWZZlWZZlWZZlWZZlWZZlCUJDVgEAIAAAAEIIIYQUUkghhZRijDHHnINOQgmB0JBVAAAgAIAAAAAAR3EUx5EcyZEkS7IkTdIszfI0T/M00RNFUTRNUxVd0RV10xZlUzZd0zVl01Vl1XZl2bZlW7d9WbZ93/d93/d93/d93/d939d1IDRkFQAgAQCgIzmSIimSIjmO40iSBISGrAIAZAAABACgKI7iOI4jSZIkWZImeZZniZqpmZ7pqaIKhIasAgAAAQAEAAAAAACgaIqnmIqniIrniI4oiZZpiZqquaJsyq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7rukBoyCoAQAIAQEdyJEdyJEVSJEVyJAcIDVkFAMgAAAgAwDEcQ1Ikx7IsTfM0T/M00RM90TM9VXRFFwgNWQUAAAIACAAAAAAAwJAMS7EczdEkUVIt1VI11VItVVQ9VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV1TRN0zSB0JCVAAAZAABDseZchBKSclBKy0lZSinnqBblKWQUk9iDyBRSDFpOpmNKKQYxtxI6pgySHGPqlDKCWdC9dI4paMkImUoJqQZCQ1YEAFEAAAZJIkkkSdI0okf0LE3jiTwRgCR6PI/nSZ7I83geAEn0eB7PkzyR5/E8AQAAAQ4AAAEWQqEhKwKAOAEAiyR5HknyPJLkeTRNFCGKkqaJIk8zRZ5mikxTVaGqkqaJIs0TTZonmkxTVaGqniiqJtV0VarpumTZtmHLniiaKlN1XabqumTZtiHbAAAAJE9TTZpmmjTNNImiaUI1Jc0zVZpmmjTNNImiacI0PVN0XabpqkzTdbmu7EJ2PdF0XaapukxTdbmuLMOVAQAAWJ6mmjTNNGmaaRJFU4VpWppnqjTNNGmaaRJF04RpiqboukzTdZmmq3JdWYbseqLpukzTdZmm6nJdWYYrAwAA0ExTlomi6xJF12WargvX1UxTlomi6xJF12WargvXFVXVlpmm7FJN2eW6sgtZFlVVtpmqKzNVWea6rgxZBgAAAAAAAAAAgKiqts1UZZlqyjLVlWXIrqiqtk01ZZmpyjLXlWW4sgAAgAEHAIAAE8pAoSErAYAoAACH40iSpokix7EsTRNFjmNZmiaKJMmyPM80YVmeZ5rQNFE0TWia55kmAAACAAAKHAAAAmzQlFgcoNCQlQBASACAxXEkSdM8z/NE0TRVleNYlqZ5nuiZpqqqKsexLE3zPFE0TVVVVZZkWZomiqJomqrqurAsTRNFUTRNVXVdaJrniaJpqqrqui40zfNE0TRVVXVdF5rmeaJomqrqurIMPE8UTVNVXVeWAQAAAAAAAAAAAAAAAAAAAAAEAAAcOAAABBhBJxlVFmGjCRcegEJDVgQAUQAAgDGIMcWYYUpKKaU0SkkpJZRISkippJRJSa211jIpqbXWWiWltFZay6Sk1lprmZTUWmutAACwAwcAsAMLodCQlQBAHgAAgpBSjDnnHDVIKcacc44ipBRjzjloEVKKMecgtNYqxZhzEFJKlWLMOecopUox5pxzlFLGmHPOOUoppYw55xyllFLGGHOOUkopY4w5JwAAqMABACDARpHNCUaCCg1ZCQCkAgAYHMeyNM3zRNE0LUnSNM8TRdNUVUuSNM3zRNE0VZWmaZoomqZpqipN0zRRNE3TVFWqKoqmqaqq6rpcVxRNU1Vd13UBAAAAAAAAAAAAAQDgCQ4AQAU2rI5wUjQWWGjISgAgAwAAMQYhZAxCyBiEFEIIKaUQEgAAMOAAABBgQhkoNGQlAJAKAAAYo5RjEEpprUKIMeekpNRahhBjzklJqbWoMcYclJJSa1FjjEEopbUYo0qdg5BSazFGlToHIaXWYoxSmlJKSi3GGKU0pZSUYqwxSiljSq3FWGuU0taUWoux1iildDLGVmvPzTnnZIyxxpwLAEBocAAAO7BhdYSTorHAQkNWAgB5AAAMUkoxxhhjTinFGGOMMaeUUowxxphTijHGGGPMOccYY4wx5pxjjDHGGHPOMcYYY4w55xhjjDHGnHPOMcYYY8455xhjjDHnnHOMMcaYAACgAgcAgAAbRTYnGAkqNGQlABAOAAAYw5RzjkEnJZUKIcYgdE5KSi1VCDEGIYRSUmqtec45CCGUklJrzXPOSQihlJRaa66FUEopJbXWWnMthFJKSam1GJtzIoSQSkqttdiUEiGElFJrLcaklIylpNRajDEmpWxMJaXWWowxKaWUa63FGGONSSmlXGuptVhrTUop5XNsMcZaa1JKKSFki6nGnAsAMHlwAIBKsHGGlaSzwtHgQkNWAgC5AQAMQowx5pxzzjnnnHPOSaUYc845CCGEEEIIIZRKMeacc85BCCGEEEIoGXPOOQghhBBCCCGEUErpnHMQQgghhBBCCKGU0jkHIYQQQgghhBBCKaVzzkEIIYQQQgghhFJKCCGEEEIIIYQQQgillFJCCCGEEEIIIYQQSimlhBBCCCGUEEIIIZRSSgkhhBBCCCGEEEIopZQSQgghhFBKCSGEUEoppZQQQgillBBCCKGUUkopoZRQSimhhFJCKaWUUkIppZQSQimhlFJKKaWUUkopIYQSQgillFJKKaWUUkoIJZRQSimllFJKKaWUEkIJIZRSSimllFJCCCGEEkIppZRSSimllFJCCaGEUEoppZRSSiklhFJCCaEAAKADBwCAACMqLcROM648AkcUMkxAhYasBABCAgAAQyillFJKKaWUUsMYpZRSSimllFJqHKWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFIqpZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKAYDRGQ6A0RNG0ElGlUXYaMKFB6DQkJUAQFoAAGAMU4wx5hyEUkpJqVLKOegck45KS63FGCHlHITOSUiptRhjDJ6DEEIIJbTSWmwxBtFBCCGEUlprLcYYg4whlFJKSi3FFmPNQcbQSSglpdZqzLHmIIQooaTUWmsx1ppzEEJ00FFqrbUaa605COFqKCm1VmOsOeYchJCpdBRiizHGWGsNQgihWkox1phrzD0HIYRQqXXYagw211yDEELo3Fprsdaaa7BBCCF8cC22GGuttdYghBBC2BpbjDnXmIMQQgghZI0xxppzrjkIIYQQPscaY6251h6EEEII32ONsdZccy0AIDfCAQBxwUhC6izDSiNuPAFDBFJoyCoAIAYAYAiAgXh0AABgggMAQIAV7MosrdoobuokL/og8AkdsRkZcikVMzkR9EgNtVgJdmgFN3gBWGjISgCADAAAcRZrrbHWyiAnJaUaQ2QQc1BibBkySDloMYYKIcQg1VYyhYxikloKHUNISYmthE4p5KTG1lIJmZMWa40thVACAAAgCAAwECEzgUABFBjIAIADhAQpAKCwwNAxXAQE5BIyCgwKx4Rz0mkDABCEyAyRiFgMEhOqgaJiOgBYXGDIB4AMjY20iwvoMsAFXdx1IIQgBCGIxQEUkICDE2544g1PuMEJOkWlDgQAAAAAAAIAHgAAkg0gIpqZOY4Ojw+QEJERkhKTE5QUFQEAAAAAAASADwCAZAWIiGZmjqPD4wMkRGSEpMTkBCVFJQAAEEAAAAAAAAQQgICAAAAAAABAAAAAgIBPZ2dTAATFBwAAAAAAAOsGAAACAAAA5wkTjwzCwrv///8e//84/xREbsXVAyGtC875uNUt9qjy+yFkvAapqFRbud2jQpkha9vT1tROXdQc665pb1+1T7rPyqgfZ+OfOr/66ow6E5ljYqI6eVKpnea7Tq/++Tr7/+4Tp7dpRG2ejGl+9Ztcv9ueamKyLB6fb7fO7XLYTCBMbTGbltsGi8xUk3oUivGX/u6Rd7sUhXAFNfwPkYThcY/38+Yv9Hb6ES72XMOyMZAg+Z9PdcSQlwyB5j36FeIX766xldUaVnxc0MjdthuWOIRvDIRS85BKhrjwTqPSOKNU7kvaVGcuK1rlM1sVzW2dytryX32Znq/dL7tVe1uP5/F5zvPBufKaEV9Ze7ksRr8dhxinc6un3o89/bpE/TiKH+eLbx6R5/dtfU5ex0PZ+jE/s/vc7iJFElr+sG5fKo+62ySbjtdO1dx+cfh+6O7P8uTl4XfmLnLckzzoilO1o8eB9IKeFjDBYkrIaKjU1iKs9D8K9O4v93a5bjba1fbgui1SdI+brI3pmY+v9Fw7bGQh1soA9B3RZhsqE3/w9pqwG0cn8w3DeK6a9fzTH/Hbz/3TsVgZ/xaXvdfP/evd6v+867Xxt59v/bn9ul1e/5/XVtQvudPDxj2ynmvWG6f7voy/TVPs+NIUfcnytibVl4lwSw32XZeilq9SQKIfmlN9ut5jVmT4+Q61lxzxhTVhjdqGS/pcUDMuoEyCR7Y2zrDFwTHdK33o/HbDB+bK8LPXmXM+ulg3/vysk+PzyPha1tML/9zl0zAYrecMANfzClpGVEAzQBRqFgHga5glJ7hen4EU2Q8HfqO2Wlu54ut2v7x7/7L/++otGKP+LQ7G18rj0xr988Onr2bt1cdutLv1WiuzldFTc+6XcRt9fQ6vdWsv1vGwD9nb0VwY3XmNznjF+sRg9Pff648/H31r7j1j7z7Wj/vF8xPrcr2N+K6rcKw+3IZm/Ph5EWvP0Wj62HB9Hc7YY4/L6OU/H8aP62tpoOf78/R3nMNxiXw/P2uPns/soxl9XK6iuW6zrVmwWfP1szYKDFQA7mcecD0UfsnuK2O/X2tfX+N27wBasLCv3V5kNBADF/ChAYgLgB0AeAN4B7CGDmCVGUD73LG+vK0j04yW/qpscTfdvnajMVeym1Gs1gVLZS9nuB+7dpYLjbAgtPlRXx6E3Pqcx2M9gqhBXvPz1cad28eUYX8hPr3fdAh0rQnv6zV87SrQ1deG2KfRvrH/cP1Ne79+o3oM9Lm9fN7wDUbX/s0Fitti2X6VfnT1J+9z7/+z//w2tY+9Wq0YX/5xu7H56eP86Cl9Csq5j3oy/4M99Yd/7bbEG3ZRpP/4to16t6STYwo/QYiJ3bYulo/fRe/ZExqauiSzXA/+JSSRMGSX7/bi4uI42K389iEW10J0UTh3TFN4FXdm15fyXeHseK7GVhvbFXV2BvTQJf3wIs3QtTCDpewfT3uWA7/3oQ5Su+LfhWMuFws/FYuInAG2z//tk9lJwLv+3c/FRl/nTqNkgoVxdOxTvd3dawIv9/McTvu512zvtvUe+b50tSJFSKgEAK+EEnk7DZZVwPTLo6cL7NphxCmcbvLFsvpvsIQCEA0Xv0vGpL4Kjsf/Xsf/HwvF70MwyerZrO9iP/easvxxL8dOyMPPHVDf30c3pqu72O9/G8N78rTEsM5IAOb+368E+KC1eW2xbyAjV+zVnv9dZBNw//Q798Xqqb/g+eLL5gk+Jq+/33ntuB8AjsxgbAy85axWjGp+4vf/PwAA5iRffvUuGMBfYDAY4EYBWIePHwBmg/HjKL4n+/BQjR76Ohbc45jLXZDJPLHg3CewgY8NfrFmAX5FJOHkAFQFzXRKZ+Hj1NAixu1aV1RtNimhMTl9aEbP24cf29BP/bTXhNHT6Xjb99o07FsffTT4zoDNuFzJbm2kDyjAWTrA3AIAnwHO/3QFkDtQ8w4FBcBNHSC2lq1aVgYAAEoIy25x0lP17mK6YwLP49GTwXUP+NurpuDB3SMqX9qZ/+lD2hsgPaV9romlls+1b4+5YgsmTgiiRLw29i05nxSbqd/PY+O27XKRSuHIhpFzL7KiQbxbvrwPuikQPNo1Skuot9Pv+9l2n3ffSTvECZW3LHzXKxUa8/HKYpOT+nvwFA1Oc+9lqMTQ7PXi+Or/70Cri0X33FFMm/uObnemRp06KbU+Pe8Do0XsyXLC5+LFrGTY5Rkgu73PwgNSJZEKoKqr2nmH5bcGfndz+5zcFaFFKLrh03Ix2trZ/HQplq/Dx+R/P+W0tVcfW72T3N73w1aGQOxfNn2znvji20t3c4NPsx54ebwjTnm+v9sWq9i/e+gBkte3Kjp5xW1RX6+jv++3T1v5NL9+iz6y3vP+d+8TAJh74vvb+Xq/3kdqJHP/30P37x4SAOIMCchGSB0OoO7FXa/VUa7X+fVMlajsvyBXfO6JL3Kxf3vtleu7YO1hcfhPLpRMGRk59xDnhwvz5AkSJ+TOb0mob29vMLy9iYTpadZePXpF6+9+1fu1wgjcQHpMFg+eeC1Qoy75QP//rQwymIZWB8lhjTtXD8FbuE99Z09MF282AAB6mwCAPXor8MMGHiX8sx15lx5UvGV61BSbhL+Pxi05mPhCTTFyH33bR3Szk9FtdCvBfMpZVwHQABSAjg8iABMIlBgAAAAAAAAAHCxLPgL//wcHocdx3lstWtl2c8Guu/XqbIzzT3xH5SUDvtHa/CB0mIo7d7/V+91vRRz7LcaH32/wHiy3zDlvzOyia77Fi639kdMcJz9XqSYTjRWmOU4+nvz55H7T4ofv2X/n+RHPb3ym9JnEuq8+8rTx7zhP8gMASaQe7b/M+ZOtr/v8yft5ffO3jT+77/0vHls+8v7YPn/0e5h+No+b/NTKdlnWKFZqxi/D3kfV71989XXnknyk9fx0mH+7ClDqOrLz71bRKl+5aNwr+9Szu2SfGgE=',FNT=window.__FNT;
let W = 720, H = 480;
const FXD = { op: 100, sat: 0, lum: 0, hue: 0, tint: 0, tc: '#ff0000', ow: 0, oc: '#ffffff', gb: 0 };
const fxd = (f, k) => (f && f[k] !== undefined ? f[k] : FXD[k]);
const mixHex = (a, b, u) => {
  const p = h => [1, 3, 5].map(i => parseInt(String(h || '#000000').slice(i, i + 2), 16) || 0);
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join('');
};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const cv = $('#cv'), cx = cv.getContext('2d'), stage = $('#stage'), R = Math.round;

let BK = null, nextLayerId = 1, folders = [], fclosed = {}, pendFiles = null, repIdx = -1, foIdx = -1;
let syms = [], layers = [], frames = 1, durs = [1], fk = [0], dirty = 0, mEl = null, E = null, an = [];
let onion = 1, sel = -1, cur = 0, tool = 'size', railTool = 'move', fps = 12, gi = -1, imode = 'sym';
let hist = [], redo = [], ex = {}, drag = null, pan = null, pin = null, Z = { z: 1, x: 0, y: 0 };
let pr = [0, 0, 0], pt = 0, pp = 0, ptm = 0, playing = 0, playT = 0, exPrevT = 0, exPrevTick = 0;
let poseClip = null, rnMode = 'sym', rnIdx = -1, npMode = 'new', inspTab = 'lay', inspOpen = true, symOpen = true;
let snapG = { x: null, y: null }, baseScale = 1, activeSpop = -1, activeFpop = -1;
let hudT = 0, autoPlaceNext = false, multiTap = null, lastPivTap = null, lastEmptyTap = null;
let currentProjId = null, bgImgEl = null, playTick = 0, exporting = false, rnCustomCb = null;
let symFolderFilter = '__all__', symBatchMode = false;
const symSelSet = new Set();

const PAL = { c1: '#ff4d6d', c2: '#ff758c', c3: '#22b8a6', c4: '#e6395a' };
const DEF = {
  themeV: 5,
  m: 'dark',
  ...PAL,
  base: '',
  bgAnim: 1,
  mus: 0,
  sfx: 1,
  vol: 0.3,
  pn: 'Animation',
  fs: 14,
  hs: 10,
  bgc: '#ffffff',
  bgt: 0,
  bgPat: 'solid',
  bgImg: '',
  grid: 0,
  gsz: 48,
  snap: 1,
  onp: 2,
  onf: 1,
  onop: 40,
  oncol: 1,
  mb: 0,
  sbar: 0,
  simple: 0,
  tlo: 0,
  inf: 0,
  fad: 1,
  tlMode: 'cards',
  lang: 'en',
  eco: 0,
  xq: 1,
  xi: 'high',
  xa: 1,
  xo: 1,
  symW: 260,
  inspW: 292,
  tlch: 66,
  sheetH: 62,
  symSort: 'manual',
  symView: 'grid',
  hubProjDetails: 1,
  hubMovieDetails: 1,
  hubProjSort: 'updated',
  hubProjDir: -1,
  hubMovieSort: 'created',
  hubMovieDir: -1,
};

let cfg = { ...DEF };
try {
  const saved = JSON.parse(localStorage.getItem('animcfg') || 'null');
  if (saved && typeof saved === 'object') {
    Object.assign(cfg, saved);
    if ((saved.themeV || 0) < 5) {
      const c1Low = (saved.c1 || '').toLowerCase();
      if (!saved.c1 || c1Low === '#f5cc00' || c1Low === '#e5482e' || c1Low === '#6288e2' || (saved.c4 || '').toLowerCase() === '#ff2a50') {
        Object.assign(cfg, PAL);
        cfg.base = '';
      }
      if (saved.bgAnim === undefined) cfg.bgAnim = 1;
      if (saved.oncol === undefined) cfg.oncol = 1;
      cfg.lang = 'en';
      cfg.mb = 0;
      cfg.sbar = 0;
      cfg.tlMode = 'cards';
      delete cfg.icons;
      delete cfg.cur;
      delete cfg.murl;
      cfg.themeV = 5;
      localStorage.setItem('animcfg', JSON.stringify(cfg));
    }
  }
} catch (_) {}

const saveCfg = () => { try { localStorage.setItem('animcfg', JSON.stringify(cfg)); } catch (_) {} };

const THEMES = [
  { id: 'studio-coral', name: 'Studio Coral', m: 'dark', c1: '#ff4d6d', c2: '#ff758c', c3: '#22b8a6', c4: '#e6395a', base: '', sw: ['#1d1d1f', '#ff4d6d', '#22b8a6'] },
  { id: 'paper-light', name: 'Paper Light', m: 'light', c1: '#ff4d6d', c2: '#ff758c', c3: '#0f8c81', c4: '#e6395a', base: '', sw: ['#ffffff', '#ff4d6d', '#0f8c81'] },
  { id: 'studio-yellow', name: 'Studio Yellow', m: 'dark', c1: '#f5cc00', c2: '#ffe03d', c3: '#22b8a6', c4: '#eab800', base: '', sw: ['#1d1d1f', '#f5cc00', '#22b8a6'] },
  { id: 'ocean-slate', name: 'Ocean Slate', m: 'dark', c1: '#3b82f6', c2: '#60a5fa', c3: '#14b8a6', c4: '#2563eb', base: '#141923', sw: ['#141923', '#3b82f6', '#14b8a6'] },
  { id: 'olive-pad', name: 'Olive Pad', m: 'dark', c1: '#d97706', c2: '#f59e0b', c3: '#65a30d', c4: '#b45309', base: '#191c18', sw: ['#191c18', '#d97706', '#65a30d'] },
  { id: 'classic', name: 'Classic Indigo', m: 'dark', c1: '#6288e2', c2: '#62a4e2', c3: '#7562e2', c4: '#3d4bcd', base: '#150d2e', sw: ['#150d2e', '#7562e2', '#62a4e2'] },
];

// Easing curves
const EZB = {
  linear: u => u,
  quad: u => u * u,
  cubic: u => u ** 3,
  quart: u => u ** 4,
  quint: u => u ** 5,
  sine: u => 1 - Math.cos(u * Math.PI / 2),
  expo: u => (u === 0 ? 0 : 2 ** (10 * u - 10)),
  circ: u => 1 - Math.sqrt(1 - u * u),
  back: u => 2.70158 * u ** 3 - 1.70158 * u * u,
  elastic: u => (u === 0 ? 0 : u === 1 ? 1 : -(2 ** (10 * u - 10)) * Math.sin((u * 10 - 10.75) * 2 * Math.PI / 3)),
  bounce: u => 1 - bo(1 - u),
};
function bo(u) {
  const n = 7.5625, d = 2.75;
  if (u < 1 / d) return n * u * u;
  if (u < 2 / d) return n * (u -= 1.5 / d) * u + 0.75;
  if (u < 2.5 / d) return n * (u -= 2.25 / d) * u + 0.9375;
  return n * (u -= 2.625 / d) * u + 0.984375;
}
const LEG = { 1: 'linear:in', 2: 'cubic:inout', 3: 'cubic:in', 4: 'cubic:out', 5: 'back:out', 6: 'bounce:out', 7: 'elastic:out' };
const ezk = e => (!e ? '' : typeof e === 'number' ? LEG[e] || '' : String(e));
function ezf(e) {
  const [t, m] = ezk(e).split(':');
  const f = EZB[t] || EZB.linear;
  return m === 'out' ? u => 1 - f(1 - u)
    : m === 'inout' ? u => (u < 0.5 ? f(2 * u) / 2 : 1 - f(2 - 2 * u) / 2)
    : m === 'outin' ? u => (u < 0.5 ? (1 - f(1 - 2 * u)) / 2 : (f(2 * u - 1) + 1) / 2)
    : f;
}

const TW_PRESETS = [
  { v: '', n: 'None', d: 'M3 18 H18 V4 H31' },
  { v: 'linear:in', n: 'Linear', d: 'M3 18 L31 4' },
  { v: 'sine:inout', n: 'Smooth', d: 'M3 18 C13 18, 21 4, 31 4' },
  { v: 'cubic:in', n: 'Ease in', d: 'M3 18 C19 18, 27 14, 31 4' },
  { v: 'cubic:out', n: 'Ease out', d: 'M3 18 C7 8, 15 4, 31 4' },
  { v: 'back:out', n: 'Back', d: 'M3 18 C11 2, 23 1, 31 6' },
  { v: 'bounce:out', n: 'Bounce', d: 'M3 18 Q13 2 18 18 Q22 10 25 18 Q28 14 31 18' },
  { v: 'elastic:out', n: 'Elastic', d: 'M3 18 C9 2, 13 12, 17 3 C21 8, 25 3, 31 5' },
];

const FX_PRESETS = [
  { n: 'Original', v: { ...FXD } },
  { n: 'Ghost', v: { ...FXD, op: 50, tint: 28, tc: '#93c5fd', gb: 8, oc: '#93c5fd' } },
  { n: 'B&W', v: { ...FXD, sat: -100 } },
  { n: 'Silhouette', v: { ...FXD, tint: 100, tc: '#09090b' } },
  { n: 'Black outline', v: { ...FXD, ow: 4, oc: '#09090b' } },
  { n: 'White outline', v: { ...FXD, ow: 5, oc: '#ffffff' } },
  { n: 'Glow', v: { ...FXD, gb: 16, oc: '#fde047', lum: 12 } },
];

// Default stubs overridden by timeline.js
var LEN = l => (l.len == null ? frames : Math.min(l.len, frames));
window.pjPut = () => {};
window.openPj = () => toast('Loading projects...');
window.tickify = () => {};
window.sfSet = (l, i) => {
  const f = l && l.f[cur];
  if (!f) return;
  if (f.nk) f.sfo = i;
  else { f.sf = i; delete f.sfo; }
};
window.addFL = kind => addF(kind);
window.duplicateFrame = () => {};
window.copyFrame = () => {};
window.pasteFrame = () => {};
window.insertFrameBefore = () => {};
window.addTick = () => dd(1);
window.subTick = () => dd(-1);
window.setTlMode = () => {};
window.vmSet = () => {};

// Timeline math
const ptrs = new Map();
const ts = i => {
  let a = 0;
  for (let k = 0; k < i && k < durs.length; k++) a += durs[k];
  return a;
};
const t0 = () => ts(cur);
const fi = t => {
  let a = 0;
  for (let i = 0; i < frames; i++) {
    a += durs[i] || 1;
    if (t < a) return i;
  }
  return Math.max(0, frames - 1);
};
const fp = (l, i) => l.f[kidx(l, i)] || l.f[0];
const pose0 = (l, t = t0()) => {
  const i0 = fi(t), i = kidx(l, i0), a = l.f[i];
  if (!a) return D();
  const e = a.tw != null ? a.tw : fk[i];
  const j = kn(l, i);
  if (!e || j >= LEN(l)) return a;
  const denom = ts(j) - ts(i);
  if (denom <= 0) return a;
  const u = Math.min(1, (t - ts(i)) / denom);
  if (u <= 0) return a;
  const b = fp(l, j), w = ezf(e)(u), o = { ...a }, same = (a.pv || 0) === (b.pv || 0);
  if (same) {
    for (const k of ['x', 'y', 'sx', 'sy', 'kx', 'ky']) {
      const A = a[k], B = b[k];
      o[k] = A + (B - A) * w;
    }
    o.r = a.r + ((((b.r - a.r) % 360) + 540) % 360 - 180) * w;
    const axA = axOf(a), ayA = ayOf(a), axB = axOf(b), ayB = ayOf(b);
    if (axA !== axB || ayA !== ayB) {
      o.ax = axA + (axB - axA) * w;
      o.ay = ayA + (ayB - ayA) * w;
    }
  }
  for (const k of ['p', 'op', 'sat', 'lum', 'hue', 'tint', 'ow', 'gb']) {
    const A = fxd(a, k), B = fxd(b, k);
    o[k] = A + (B - A) * w;
  }
  for (const k of ['tc', 'oc']) o[k] = mixHex(fxd(a, k), fxd(b, k), w);
  return o;
};
const tot = () => Math.max(1, ts(frames), ...layers.map(l => (l.ed || !syms[l.s] ? 0 : syms[l.s].fr.length)));
const sk = (l, t) => {
  if (l.ed) return fi(t);
  const s = syms[l.s];
  if (!s || !s.fr.length) return 0;
  const n = s.fr.length, m = l.lp || 'LP', o = l.o || 0;
  if (m === 'SF') return ((((pose(l, t).sf ?? o) % n) + n) % n);
  if (m === 'PO') return Math.max(0, Math.min(o + t, n - 1));
  return (((o + t) % n) + n) % n;
};
function bake(i) {
  layers.forEach(l => { l.f[i] = { ...fp(l, i), tw: '' }; });
  fk[i] = 0;
}

// Icons (crisp vector-only inline SVGs)
const IC = {
  menu: 'M4 6h16M4 12h16M4 18h16',
  play: 'M7 5l12 7-12 7z',
  pause: 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z',
  undo: 'M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11',
  redo: 'M15 14l5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13',
  up: 'M12 16V4M7 9l5-5 5 5M4 20h16',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  x: 'M6 6l12 12M18 6L6 18',
  check: 'M5 13l4 4L19 7',
  caretup: 'M6 15l6-6 6 6',
  caretdown: 'M6 9l6 6 6-6',
  fit: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  expand: 'M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7',
  move: 'M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20',
  rot: 'M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5',
  size: 'M5 19L19 5M13 5h6v6M11 19H5v-6',
  skew: 'M8 6h13l-5 12H3z',
  persp: 'M8 5h8l4 14H4z',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.65 1.65 0 0 0-1.8-.3 1.65 1.65 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.65 1.65 0 0 0-1-1.5 1.65 1.65 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.65 1.65 0 0 0 .3-1.8 1.65 1.65 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.65 1.65 0 0 0 1.5-1 1.65 1.65 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.65 1.65 0 0 0 1.8.3h.1a1.65 1.65 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.65 1.65 0 0 0 1 1.5 1.65 1.65 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l.1.1a1.65 1.65 0 0 0-.3 1.8v.1a1.65 1.65 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.65 1.65 0 0 0-1.5 1z',
  cam: 'M23 7l-7 5 7 5V7zM3 5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z',
  lib: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  layers: 'M12 2L2 7l10 5 10-5-10-5zM2 12l10 5 10-5M2 17l10 5 10-5',
  cards: 'M3 6h5v12H3zM10 6h5v12h-5zM17 6h4v12h-4z',
  film: 'M3 5h18v14H3zM7 5v14M17 5v14M3 9h4M17 9h4M3 15h4M17 15h4',
  sliders: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',
  sel: 'M5 3h3M12 3h3M19 3h2v2M21 10v3M21 18v3h-3M14 21h-3M6 21H3v-3M3 13v-3M3 6V3',
  fx: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',
  onion: 'M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9zm0 4a5 5 0 1 0 5 5 5 5 0 0 0-5-5zM12 12m-1.5 0a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0',
  grid: 'M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18',
  snap: 'M12 2v4M12 18v4M2 12h4M18 12h4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  music: 'M9 18V5l12-2v13M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  musicoff: 'M9 18V5l12-2v10M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 3l18 18',
  panel: 'M3 4h18v16H3zM15 4v16',
  copy: 'M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
  trash: 'M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6',
  eye: 'M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  eyeoff: 'M17.9 17.9A10.1 10.1 0 0 1 12 19c-6.2 0-10-7-10-7a18.5 18.5 0 0 1 5.1-5.9M9.9 4.2A9.1 9.1 0 0 1 12 4c6.2 0 10 8 10 8a18.5 18.5 0 0 1-2.2 3.2M14.1 14.1a3 3 0 1 1-4.2-4.2M3 3l18 18',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
  unlock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 7.5-2',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  morev: 'M12 5h.01M12 12h.01M12 19h.01',
  back: 'M15 18l-6-6 6-6',
  caretright: 'M9 18l6-6-6-6',
  paste: 'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 2h6v4H9z',
  prevf: 'M6 5v14M18 6l-9 6 9 6V6z',
  nextf: 'M18 5v14M6 6l9 6-9 6V6z',
  fliph: 'M12 3v3M12 10v4M12 18v3M8 7l-5 5 5 5V7zM16 7l5 5-5 5V7z',
  flipv: 'M3 12h3M10 12h4M18 12h3M7 8l5-5 5 5H7zM7 16l5 5 5-5H7z',
  pivot: 'M12 2v6M12 16v6M2 12h6M16 12h6M12 12m-2.5 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
  mask: 'M12 3a9 9 0 1 0 0 18V3z',
  folder: 'M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z',
  diamond: 'M12 3l9 9-9 9-9-9 9-9z',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35',
  home: 'M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  bookmark: 'M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z',
  bucket: 'M19 11l-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11zM5 2l5 5M2 13h15M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4z',
  image: 'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21',
  checker: 'M4 4h16v16H4zM12 4v16M4 12h16M4 8l4-4M4 12l8-8M8 12l4-4M12 16l4-4M12 20l8-8M16 20l4-4',
  link: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
  unlink: 'M18.84 12.25l1.72-1.71a5 5 0 0 0-7.07-7.07l-1.72 1.71M5.17 11.75l-1.71 1.71a5 5 0 0 0 7.07 7.07l1.71-1.71M8 2v3M2 8h3M16 19v3M19 16h3',
  swap: 'M7 16V4M7 4L3 8M7 4l4 4M17 8v12M17 20l4-4M17 20l-4-4',
  sort: 'M4 6h16M4 12h10M4 18h6M18 10v10M15 17l3 3 3-3',
  calendar: 'M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6zM16 2v4M8 2v4M3 10h18',
  az: 'M4 17l4-10 4 10M5.5 14h5M15 7h5l-5 10h5',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
  download: 'M12 4v12M7 11l5 5 5-5M4 20h16',
  share: 'M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v13',
  palette: 'M12 2a10 10 0 0 0 0 20 2 2 0 0 0 2-2v-.5a2 2 0 0 1 2-2h2a4 4 0 0 0 4-4A10 10 0 0 0 12 2zM7.5 10.5h.01M10.5 7.5h.01M14.5 7.5h.01M17.5 10.5h.01',
  volume: 'M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
  keyboard: 'M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6zM6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M10 13h.01M14 13h.01M18 13h.01M8 17h8',
  help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01',
  smartphone: 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM12 18h.01',
  refresh: 'M3 12a9 9 0 0 1 15.36-6.36L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.36 6.36L3 16M3 21v-5h5',
  edit: 'M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z',
  save: 'M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2zM17 21v-8H7v8M7 3v5h8',
  lasso: 'M7 16.5C4.2 15.1 3 12.7 3 10.2 3 6.2 7 3.5 12 3.5s9 2.7 9 6.7c0 3.7-4 6.5-9 6.5-1.1 0-2.1-.1-3-.4M7 16.5a2.2 2.2 0 1 0 3.6 2.1M9.2 18.2c.6 1.7 2.2 2.8 4.3 2.8',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  shuffle: 'M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5',
  repeat: 'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3',
  repeat1: 'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3M11 10h1v4',
  maximize: 'M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3',
  minimize: 'M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7',
  checksq: 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
  info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01',
};
const FILLED_IC = new Set(['play', 'pause']);

const sv = (d, f) => `<svg class="ic" viewBox="0 0 24 24" ${f ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true"><path d="${d}"/></svg>`;
const icHTML = k => sv(IC[k] || IC.more, FILLED_IC.has(k));
function renderIcons(root = document) {
  root.querySelectorAll('[data-ic]').forEach(el => {
    el.innerHTML = icHTML(el.dataset.ic);
  });
}
window.renderIcons = renderIcons;

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => '&#' + c.charCodeAt(0) + ';');
const P = {
  move: [['x', 'X', -2 * W, 3 * W], ['y', 'Y', -2 * H, 3 * H]],
  rot: [['r', 'Rotation', -180, 180]],
  size: [['sx', 'Width %', -500, 500], ['sy', 'Height %', -500, 500]],
  skew: [['kx', 'Skew X', -60, 60], ['ky', 'Skew Y', -60, 60]],
  persp: [['p', 'Perspective', -80, 80]],
};
const PFX = [
  ['op', 'Opacity', 0, 100],
  ['sat', 'Saturation', -100, 200],
  ['lum', 'Brightness', -100, 100],
  ['hue', 'Hue', -180, 180],
  ['tc', 'Tint color', 'color'],
  ['tint', 'Tint', 0, 100],
  ['ow', 'Outline', 0, 20],
  ['oc', 'Outline color', 'color'],
  ['gb', 'Glow', 0, 40],
];
const UN = { r: '°', sx: '%', sy: '%', kx: '°', ky: '°' };
const D = () => ({ x: W / 2, y: H / 2, r: 0, sx: 100, sy: 100, kx: 0, ky: 0, p: 0, ...FXD });

const toast = (m, vars) => {
  const t = $('#toast');
  if (!t) return;
  t.textContent = typeof tr === 'function' ? tr(m, vars) : m;
  t.classList.remove('off');
  clearTimeout(toast.h);
  toast.h = setTimeout(() => t.classList.add('off'), 2500);
};

function showHud(text, lingerMs = 0) {
  const h = $('#hud');
  if (!h) return;
  h.textContent = text;
  h.classList.remove('off');
  clearTimeout(hudT);
  if (lingerMs > 0) hudT = setTimeout(() => h.classList.add('off'), lingerMs);
}
function hideHud(delayMs = 0) {
  const h = $('#hud');
  if (!h) return;
  clearTimeout(hudT);
  if (delayMs > 0) hudT = setTimeout(() => h.classList.add('off'), delayMs);
  else h.classList.add('off');
}
window.showHud = showHud;
window.hideHud = hideHud;

function syncSelBar() {
  const bar = $('#selbar');
  if (!bar) return;
  const l = layers[sel];
  const seling = !!(window.__SMM_SEL && window.__SMM_SEL.active);
  const camOn = !!(window.CAM && window.CAM.on);
  const show = !!(l && l.vis && pose(l).v !== 0 && !playing && !(drag && drag.moved) && !pin && !seling && !camOn && !window.__SMM_VM);
  bar.classList.toggle('off', !show);
  if (!show) return;
  const lk = !!l.lk;
  ['#sb-fliph', '#sb-flipv', '#sb-adj', '#sb-del'].forEach(q => {
    const el = $(q);
    if (el) el.hidden = lk;
  });
  const ul = $('#sb-unlock');
  if (ul) ul.hidden = !lk;
}
window.syncSelBar = syncSelBar;

// Viewport fit, zoom & crisp HiDPI tool overlay (#uiov)
const uiov = $('#uiov');
const uix = uiov ? uiov.getContext('2d') : null;
const DK = matchMedia('(min-width: 1024px)');
function getStageMap() {
  const sr = stage.getBoundingClientRect();
  const cr = cv.getBoundingClientRect();
  const sx = cr.width > 0.5 ? cr.width / Math.max(1, W) : 1;
  const sy = cr.height > 0.5 ? cr.height / Math.max(1, H) : 1;
  const ox = cr.left - sr.left;
  const oy = cr.top - sr.top;
  return {
    sw: Math.max(1, Math.round(sr.width)),
    sh: Math.max(1, Math.round(sr.height)),
    sx, sy, ox, oy,
    c2s: (x, y) => [ox + x * sx, oy + y * sy],
  };
}
function drawOverlay() {
  if (!uiov || !uix) return;
  const dpr = Math.min(3, window.devicePixelRatio || 1);
  const map = getStageMap();
  const pw = Math.max(1, Math.round(map.sw * dpr));
  const ph = Math.max(1, Math.round(map.sh * dpr));
  if (uiov.width !== pw || uiov.height !== ph) {
    uiov.width = pw;
    uiov.height = ph;
  }
  uix.setTransform(dpr, 0, 0, dpr, 0, 0);
  uix.clearRect(0, 0, map.sw, map.sh);
  if (snapG.x !== null || snapG.y !== null) {
    uix.save();
    uix.strokeStyle = cfg.c1 || PAL.c1;
    uix.lineWidth = 1.5;
    uix.setLineDash([6, 4]);
    uix.beginPath();
    if (snapG.x !== null) {
      const [x0, y0] = map.c2s(snapG.x, 0);
      const [x1, y1] = map.c2s(snapG.x, H);
      uix.moveTo(x0, y0); uix.lineTo(x1, y1);
    }
    if (snapG.y !== null) {
      const [x0, y0] = map.c2s(0, snapG.y);
      const [x1, y1] = map.c2s(W, snapG.y);
      uix.moveTo(x0, y0); uix.lineTo(x1, y1);
    }
    uix.stroke();
    uix.restore();
  }
  const seling = !!(window.__SMM_SEL && window.__SMM_SEL.active);
  const camOn = !!(window.CAM && window.CAM.on);
  const l = layers[sel];
  if (l && !playing && !seling && !camOn && !window.__SMM_VM) {
    drawHandles(uix, l, map);
  }
  if (seling && !playing && typeof window.__SMM_SEL.drawOv === 'function') {
    window.__SMM_SEL.drawOv(uix, map.c2s, map);
  }
  if (camOn && !playing && window.__SMM_CAM && typeof window.__SMM_CAM.drawOv === 'function') {
    window.__SMM_CAM.drawOv(uix, map.c2s, map);
  }
}
window.__SMM_SYNC_OV = drawOverlay;

function fit() {
  const sw = stage.clientWidth || 320;
  const sh = stage.clientHeight || 240;
  const padX = sw < 640 ? 20 : 56;
  const padY = sh < 440 ? 116 : 138;
  baseScale = Math.max(0.05, Math.min((sw - padX) / W, (sh - padY) / H));
  cv.style.width = (W * baseScale) + 'px';
  cv.style.height = (H * baseScale) + 'px';
  drawOverlay();
}
new ResizeObserver(() => { fit(); draw(); }).observe(stage);
DK.addEventListener('change', () => {
  if (!DK.matches) {
    symOpen = false;
    inspOpen = false;
    syncPanels();
  }
  fit();
  draw();
});

const clampZ = z => Math.min(8, Math.max(0.2, z));
function applyZ() {
  cv.style.transform = `translate(${Z.x}px,${Z.y}px) scale(${Z.z})`;
  const zp = $('#zpct');
  if (zp) zp.textContent = Math.round(Z.z * 100) + '%';
  status();
  draw();
}

// Pivot / anchor helpers & geometry (preserved for 100% atlas/export fidelity)
const axOf = f => (f && typeof f.ax === 'number' && isFinite(f.ax) ? f.ax : 0.5);
const ayOf = f => (f && typeof f.ay === 'number' && isFinite(f.ay) ? f.ay : 0.5);
function setAnchor(f, s, nax, nay, ref = f) {
  if (!f || !s) return;
  const ax = Math.round(Math.max(-2, Math.min(3, nax)) * 1000) / 1000;
  const ay = Math.round(Math.max(-2, Math.min(3, nay)) * 1000) / 1000;
  const p = mat(ref, s).transformPoint(new DOMPoint(ax * s.w, ay * s.h));
  f.x = p.x;
  f.y = p.y;
  if (Math.abs(ax - 0.5) < 0.001) delete f.ax; else f.ax = ax;
  if (Math.abs(ay - 0.5) < 0.001) delete f.ay; else f.ay = ay;
}
function mat(f, s) {
  const t = a => Math.tan(a * Math.PI / 180);
  return new DOMMatrix()
    .translate(f.x, f.y)
    .rotate(f.r)
    .multiply(new DOMMatrix([1, t(f.ky), t(f.kx), 1, 0, 0]))
    .scale(f.sx / 100, f.sy / 100)
    .translate(-s.w * axOf(f), -s.h * ayOf(f));
}
function body(c, s, p, j = 0) {
  const m = s.fr[j] || s.fr[0];
  if (!m) return;
  if (!p) { c.drawImage(m, 0, 0); return; }
  for (let y = 0; y < s.h; y += 2) {
    const h = Math.min(2, s.h - y);
    const k = 1 + p / 100 * (y / s.h - 0.5);
    c.drawImage(m, 0, y, s.w, h, s.w * (1 - k) / 2, y, s.w * k, h + 0.6);
  }
}
function layerMat(l, t, seen = new Set()) {
  const s = syms[l.s], f = pose(l, t), m = mat(f, s);
  if (!f.pv || seen.has(l.id)) return m;
  const par = layers.find(q => q.id === f.pv);
  if (!par || !syms[par.s]) return m;
  seen.add(l.id);
  const ps = syms[par.s], pm = layerMat(par, t, seen);
  return pm.translate(ps.w / 2, ps.h / 2).multiply(m);
}
const lc = (l, x, y) => {
  const pv = pose(l).pv;
  if (!pv) return [x, y];
  const par = layers.find(q => q.id === pv);
  if (!par || !syms[par.s]) return [x, y];
  const ps = syms[par.s];
  const p = layerMat(par, t0()).translate(ps.w / 2, ps.h / 2).inverse().transformPoint(new DOMPoint(x, y));
  return [p.x, p.y];
};
const hasFx = f => fxd(f, 'op') !== 100 || fxd(f, 'sat') !== 0 || fxd(f, 'lum') !== 0 || fxd(f, 'hue') !== 0 || fxd(f, 'tint') !== 0 || fxd(f, 'ow') !== 0 || fxd(f, 'gb') !== 0;
const fxMap = new WeakMap();
function fxGet(s, k, f) {
  const src = s.fr[k] || s.fr[0];
  let m = fxMap.get(src);
  if (!m) { m = new Map(); fxMap.set(src, m); }
  const K = ['op', 'sat', 'lum', 'hue', 'tint', 'tc', 'ow', 'oc', 'gb'];
  const key = [f.p || 0, s.w, s.h, ...K.map(q => fxd(f, q))].join('|');
  if (m.has(key)) return m.get(key);
  let baseC = src;
  if (f.p) {
    baseC = document.createElement('canvas');
    baseC.width = s.w; baseC.height = s.h;
    body(baseC.getContext('2d'), s, f.p, k);
  }
  const r = fxCanvas(baseC, Object.fromEntries(K.map(q => [q, fxd(f, q)])));
  m.set(key, r);
  if (m.size > 16) m.delete(m.keys().next().value);
  return r;
}
function fxCanvas(src, f) {
  const pad = Math.ceil(f.ow + f.gb * 2) + 1;
  const w = src.width + pad * 2, h = src.height + pad * 2;
  const baseC = document.createElement('canvas');
  baseC.width = src.width; baseC.height = src.height;
  const bg = baseC.getContext('2d', { willReadFrequently: true });
  bg.drawImage(src, 0, 0);
  if (f.sat || f.lum || f.hue || f.tint) {
    const im = bg.getImageData(0, 0, baseC.width, baseC.height), d = im.data;
    const hr = f.hue * Math.PI / 180, co = Math.cos(hr), si = Math.sin(hr);
    const T = [1, 3, 5].map(i => parseInt(f.tc.slice(i, i + 2), 16));
    const sa = 1 + f.sat / 100, ti = f.tint / 100;
    const m = [
      0.213 + co * 0.787 - si * 0.213, 0.715 - co * 0.715 - si * 0.715, 0.072 - co * 0.072 + si * 0.928,
      0.213 - co * 0.213 + si * 0.143, 0.715 + co * 0.285 + si * 0.140, 0.072 - co * 0.072 - si * 0.283,
      0.213 - co * 0.213 - si * 0.787, 0.715 - co * 0.715 + si * 0.715, 0.072 + co * 0.928 + si * 0.072,
    ];
    for (let i = 0; i < d.length; i += 4) {
      if (!d[i + 3]) continue;
      let r = d[i], g = d[i + 1], b = d[i + 2];
      if (f.hue) {
        const r2 = m[0] * r + m[1] * g + m[2] * b;
        const g2 = m[3] * r + m[4] * g + m[5] * b;
        const b2 = m[6] * r + m[7] * g + m[8] * b;
        r = r2; g = g2; b = b2;
      }
      if (f.sat) {
        const y = 0.299 * r + 0.587 * g + 0.114 * b;
        r = y + (r - y) * sa; g = y + (g - y) * sa; b = y + (b - y) * sa;
      }
      if (f.lum) {
        const lv = f.lum / 100;
        if (lv > 0) { r += (255 - r) * lv; g += (255 - g) * lv; b += (255 - b) * lv; }
        else { r *= 1 + lv; g *= 1 + lv; b *= 1 + lv; }
      }
      if (ti) { r += (T[0] - r) * ti; g += (T[1] - g) * ti; b += (T[2] - b) * ti; }
      d[i] = r < 0 ? 0 : r > 255 ? 255 : r;
      d[i + 1] = g < 0 ? 0 : g > 255 ? 255 : g;
      d[i + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
    }
    bg.putImageData(im, 0, 0);
  }
  const c0 = document.createElement('canvas'); c0.width = w; c0.height = h;
  const g0 = c0.getContext('2d');
  if (f.ow || f.gb) {
    const sil = document.createElement('canvas'); sil.width = baseC.width; sil.height = baseC.height;
    const sg_ = sil.getContext('2d');
    sg_.drawImage(baseC, 0, 0);
    sg_.globalCompositeOperation = 'source-in';
    sg_.fillStyle = f.oc;
    sg_.fillRect(0, 0, sil.width, sil.height);
    if (f.gb) {
      g0.shadowColor = f.oc; g0.shadowBlur = f.gb;
      g0.drawImage(sil, pad, pad); g0.drawImage(sil, pad, pad);
      g0.shadowBlur = 0;
    }
    if (f.ow) {
      const n = Math.max(16, Math.ceil(f.ow * 4));
      for (let a = 0; a < n; a++) {
        const t = a / n * Math.PI * 2;
        g0.drawImage(sil, pad + Math.cos(t) * f.ow, pad + Math.sin(t) * f.ow);
      }
    }
  }
  g0.drawImage(baseC, pad, pad);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.globalAlpha = f.op / 100;
  g.drawImage(c0, 0, 0);
  return { c, pad };
}
function paintLayer(c, l, t) {
  const s = syms[l.s];
  if (!s || !l.vis) return;
  const f = pose(l, t);
  if (f.v === 0) return;
  if (BK && BK.ip) applySmooth(c, BK.ip);
  c.setTransform(BK ? BK.m.multiply(layerMat(l, t)) : layerMat(l, t));
  const k = sk(l, t);
  if (hasFx(f)) {
    const e = fxGet(s, k, f);
    c.drawImage(e.c, -e.pad, -e.pad);
  } else {
    body(c, s, f.p, k);
  }
}
let _paperTile = null;
function getPaperTile() {
  if (_paperTile) return _paperTile;
  const t = mkc(128, 128), g = t.getContext('2d');
  g.fillStyle = '#faf8f3';
  g.fillRect(0, 0, 128, 128);
  let s = 1337;
  const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  for (let i = 0; i < 820; i++) {
    const x = rnd() * 128, y = rnd() * 128, v = rnd() > 0.5 ? 192 : 224;
    g.fillStyle = `rgba(${v},${v - 4},${v - 10},${(0.08 + rnd() * 0.14).toFixed(2)})`;
    g.fillRect(x, y, 1 + rnd(), 1);
  }
  _paperTile = t;
  return t;
}
function setBgImg(dataUrl) {
  cfg.bgImg = dataUrl || '';
  if (!cfg.bgImg) { bgImgEl = null; return Promise.resolve(null); }
  return new Promise(ok => {
    const img = new Image();
    img.onload = () => { bgImgEl = img; ok(img); };
    img.onerror = () => { bgImgEl = null; ok(null); };
    img.src = cfg.bgImg;
  });
}
function drawCanvasBg(c, w, h, opts = {}) {
  const trans = opts.trans !== undefined ? !!opts.trans : !!cfg.bgt;
  const opaque = !!opts.opaque;
  const pat = opts.pat !== undefined ? opts.pat : (cfg.bgPat || 'solid');
  const col = opts.color !== undefined ? opts.color : (cfg.bgc || '#ffffff');
  const img = opts.img !== undefined ? opts.img : bgImgEl;
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  if ((trans || pat === 'transparent') && !opaque) {
    c.clearRect(0, 0, w, h);
    c.restore();
    return;
  }
  if (pat === 'paper') {
    const p = c.createPattern(getPaperTile(), 'repeat');
    c.fillStyle = p || '#faf8f3';
    c.fillRect(0, 0, w, h);
  } else if (pat === 'grid') {
    c.fillStyle = '#ffffff';
    c.fillRect(0, 0, w, h);
    const step = Math.max(12, Math.round(Math.min(w, h) / 14));
    c.strokeStyle = '#e5e7eb';
    c.lineWidth = 1;
    c.beginPath();
    for (let x = step; x < w; x += step) { c.moveTo(x + 0.5, 0); c.lineTo(x + 0.5, h); }
    for (let y = step; y < h; y += step) { c.moveTo(0, y + 0.5); c.lineTo(w, y + 0.5); }
    c.stroke();
  } else if (pat === 'dots') {
    c.fillStyle = '#ffffff';
    c.fillRect(0, 0, w, h);
    const step = Math.max(12, Math.round(Math.min(w, h) / 18));
    c.fillStyle = '#d1d5db';
    for (let y = step; y < h; y += step) {
      for (let x = step; x < w; x += step) c.fillRect(x - 1, y - 1, 2, 2);
    }
  } else if (pat === 'studio') {
    c.fillStyle = '#d4d4d8';
    c.fillRect(0, 0, w, h);
  } else if (pat === 'dark') {
    c.fillStyle = '#1f1f23';
    c.fillRect(0, 0, w, h);
  } else if (pat === 'image' && img && img.complete && img.naturalWidth) {
    c.fillStyle = '#111114';
    c.fillRect(0, 0, w, h);
    const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    c.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
  } else {
    c.fillStyle = (trans || pat === 'transparent') ? '#ffffff' : col;
    c.fillRect(0, 0, w, h);
  }
  c.restore();
}
window.drawCanvasBg = drawCanvasBg;
window.setBgImg = setBgImg;

function render(c, t, bg = 1) {
  const rw = BK ? BK.w : W, rh = BK ? BK.h : H;
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (bg === 2) {
    drawCanvasBg(c, rw, rh, { opaque: true });
  } else if (bg) {
    drawCanvasBg(c, rw, rh, { opaque: false });
  }
  layers.forEach(l => {
    if (!l.vis || !syms[l.s]) return;
    const f = pose(l, t);
    if (f.v === 0) return;
    const mask = f.cl && layers.find(q => q.id === f.cl);
    if (!mask) { paintLayer(c, l, t); return; }
    const tmp = document.createElement('canvas');
    tmp.width = rw; tmp.height = rh;
    const tc = tmp.getContext('2d');
    if (BK && BK.ip) applySmooth(tc, BK.ip);
    paintLayer(tc, l, t);
    tc.globalCompositeOperation = 'destination-in';
    const mc = document.createElement('canvas');
    mc.width = rw; mc.height = rh;
    const mctx = mc.getContext('2d');
    if (BK && BK.ip) applySmooth(mctx, BK.ip);
    paintLayer(mctx, mask, t);
    tc.setTransform(1, 0, 0, 1, 0, 0);
    tc.drawImage(mc, 0, 0);
    tc.globalCompositeOperation = 'source-over';
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.drawImage(tmp, 0, 0);
  });
  c.setTransform(1, 0, 0, 1, 0, 0);
}

// Handles & hit-testing
const HL = {
  size: ['tl', 'tr', 'br', 'bl', 't', 'r', 'b', 'l', 'rot', 'piv'],
  move: ['piv'],
  skew: ['t', 'r', 'b', 'l', 'piv'],
  persp: ['tl', 'tr', 'br', 'bl', 'piv'],
  rot: ['rot', 'piv'],
};
const HP = { tl: [0, 0], tr: [1, 0], br: [1, 1], bl: [0, 1], t: [0.5, 0], r: [1, 0.5], b: [0.5, 1], l: [0, 0.5] };
const ks = () => {
  const rw = cv.getBoundingClientRect().width;
  return rw > 1 ? W / rw : 1;
};
const lp = (l, u, v) => {
  const s = syms[l.s], f = pose(l);
  return layerMat(l, t0()).transformPoint(new DOMPoint((0.5 + (u - 0.5) * (1 + f.p / 100 * (v - 0.5))) * s.w, v * s.h));
};
const lpRaw = (l, u, v) => {
  const s = syms[l.s];
  return layerMat(l, t0()).transformPoint(new DOMPoint(u * s.w, v * s.h));
};
function hpos(l, id) {
  if (id === 'piv') {
    const f = pose(l);
    return lpRaw(l, axOf(f), ayOf(f));
  }
  const [a, b] = id === 'rot' ? [0.5, 0] : HP[id];
  const t = lp(l, a, b);
  if (id !== 'rot') return t;
  const c = lp(l, 0.5, 0.5);
  const d = Math.hypot(t.x - c.x, t.y - c.y) || 1;
  const k = ks() * 36 / d;
  return new DOMPoint(t.x + (t.x - c.x) * k, t.y + (t.y - c.y) * k);
}

const hitC = document.createElement('canvas');
hitC.width = hitC.height = 1;
const hitG = hitC.getContext('2d', { willReadFrequently: true });
function hitLayerAt(x, y) {
  for (let i = layers.length - 1; i >= 0; i--) {
    const l = layers[i];
    if (!l || !l.vis || l.lk || !syms[l.s] || pose(l).v === 0) continue;
    const s = syms[l.s];
    try {
      const q = layerMat(l, t0()).inverse().transformPoint(new DOMPoint(x, y));
      if (q.x < 0 || q.y < 0 || q.x >= s.w || q.y >= s.h) continue;
      hitG.clearRect(0, 0, 1, 1);
      hitG.drawImage(s.fr[Math.min(sk(l, t0()), s.fr.length - 1)], -Math.floor(q.x), -Math.floor(q.y));
      if (hitG.getImageData(0, 0, 1, 1).data[3] > 10) return i;
    } catch (_) {}
  }
  return -1;
}

const oc = document.createElement('canvas');
oc.width = W; oc.height = H;
const ocx = oc.getContext('2d');
function onionDraw() {
  const baseOp = Math.max(0.08, Math.min(0.85, (cfg.onop == null ? 40 : cfg.onop) / 100));
  for (const o of ONL()) {
    const j = cur + o;
    if (j < 0 || j >= frames) continue;
    ocx.setTransform(1, 0, 0, 1, 0, 0);
    ocx.clearRect(0, 0, W, H);
    render(ocx, ts(j), 0);
    if (cfg.oncol !== 0) {
      ocx.globalCompositeOperation = 'source-in';
      ocx.fillStyle = o < 0 ? '#ef4444' : '#10b981';
      ocx.fillRect(0, 0, W, H);
      ocx.globalCompositeOperation = 'source-over';
    }
    cx.globalAlpha = baseOp / Math.pow(Math.abs(o), 0.75);
    cx.drawImage(oc, 0, 0);
  }
  cx.globalAlpha = 1;
}

function gridDraw(c) {
  const step = Math.max(8, Math.min(512, cfg.gsz || 48));
  const k = ks();
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.lineWidth = Math.max(0.8, 1 * k);
  c.strokeStyle = cfg.bgt ? 'rgba(0,0,0,0.14)' : 'rgba(120,120,140,0.22)';
  c.beginPath();
  for (let x = step; x < W; x += step) { c.moveTo(x, 0); c.lineTo(x, H); }
  for (let y = step; y < H; y += step) { c.moveTo(0, y); c.lineTo(W, y); }
  c.stroke();
  c.strokeStyle = 'rgba(34,160,148,0.38)';
  c.lineWidth = Math.max(1, 1.2 * k);
  c.beginPath();
  c.moveTo(W / 2, 0); c.lineTo(W / 2, H);
  c.moveTo(0, H / 2); c.lineTo(W, H / 2);
  c.stroke();
  c.restore();
}

function drawHandles(c, l, map) {
  if (!l || !syms[l.s] || pose(l).v === 0 || !l.vis) return;
  const k = map ? 1 : ks();
  const P2 = p => (map ? map.c2s(p.x, p.y) : [p.x, p.y]);
  const acc = cfg.c1 || PAL.c1;
  const q = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, v]) => P2(lp(l, u, v)));
  c.save();

  // Dashed bounding box with crisp dark casing
  const dash = [7 * k, 5 * k];
  c.beginPath();
  q.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py)));
  c.closePath();
  c.setLineDash(dash);
  c.lineCap = 'round';
  c.lineWidth = 3.4 * k;
  c.strokeStyle = 'rgba(0,0,0,0.78)';
  c.stroke();
  c.lineWidth = 1.8 * k;
  c.strokeStyle = l.lk ? '#a1a1aa' : acc;
  c.stroke();
  c.setLineDash([]);

  if (!l.lk) {
    const ids = HL[tool] || [];

    // Live rotation angle guide & wedge while rotating
    if (drag && drag.id === 'rot' && drag.moved && drag.wA0 !== undefined) {
      const [pivX, pivY] = P2(hpos(l, 'piv'));
      const a0 = drag.wA0;
      const dr = (((pose(l).r - drag.o.r) % 360) + 540) % 360 - 180;
      const a1 = a0 + dr * Math.PI / 180;
      const rad = 48 * k;
      c.save();
      if (Math.abs(dr) > 0.05) {
        c.beginPath();
        c.moveTo(pivX, pivY);
        c.arc(pivX, pivY, rad, a0, a1, dr < 0);
        c.closePath();
        c.globalAlpha = 0.2;
        c.fillStyle = acc;
        c.fill();
      }
      c.globalAlpha = 0.85;
      c.setLineDash([4 * k, 4 * k]);
      c.lineWidth = 1.4 * k;
      c.strokeStyle = 'rgba(0,0,0,0.65)';
      c.beginPath();
      c.moveTo(pivX, pivY);
      c.lineTo(pivX + Math.cos(a0) * (rad + 10 * k), pivY + Math.sin(a0) * (rad + 10 * k));
      c.stroke();
      c.setLineDash([]);
      c.lineWidth = 1.8 * k;
      c.strokeStyle = acc;
      c.beginPath();
      c.moveTo(pivX, pivY);
      c.lineTo(pivX + Math.cos(a1) * (rad + 14 * k), pivY + Math.sin(a1) * (rad + 14 * k));
      c.stroke();
      c.restore();
    }

    // Rotation lollipop stem
    if (ids.includes('rot')) {
      const [tx, ty] = P2(lp(l, 0.5, 0));
      const [rx, ry] = P2(hpos(l, 'rot'));
      c.beginPath();
      c.moveTo(tx, ty);
      c.lineTo(rx, ry);
      c.lineWidth = 3.2 * k;
      c.strokeStyle = 'rgba(0,0,0,0.82)';
      c.stroke();
      c.lineWidth = 1.8 * k;
      c.strokeStyle = acc;
      c.stroke();
    }

    // Square resize/warp handles & round rotation knob
    const hs = Math.max(5.5, (cfg.hs || 10) * 0.68) * k;
    ids.forEach(id => {
      if (id === 'piv') return;
      const [px, py] = P2(hpos(l, id));
      c.beginPath();
      if (id === 'rot') {
        c.arc(px, py, hs * 0.86, 0, Math.PI * 2);
      } else {
        const sz = id.length === 2 ? hs * 1.55 : hs * 1.4;
        c.rect(px - sz / 2, py - sz / 2, sz, sz);
      }
      c.fillStyle = acc;
      c.fill();
      c.lineWidth = 1.6 * k;
      c.strokeStyle = 'rgba(0,0,0,0.88)';
      c.stroke();
    });

    // Hollow pivot ring (drawn last so it stays crisp on top)
    if (ids.includes('piv')) {
      const [px, py] = P2(hpos(l, 'piv'));
      const r = Math.max(6.5, (cfg.hs || 10) * 0.72) * k;
      const draggingPiv = !!(drag && drag.id === 'piv');
      c.beginPath();
      c.arc(px, py, r, 0, Math.PI * 2);
      c.lineWidth = 5.2 * k;
      c.strokeStyle = 'rgba(0,0,0,0.86)';
      c.stroke();
      c.lineWidth = 2.6 * k;
      c.strokeStyle = acc;
      c.stroke();
      if (draggingPiv) {
        c.beginPath();
        const t0_ = r + 3 * k, t1_ = r + 9 * k;
        c.moveTo(px - t1_, py); c.lineTo(px - t0_, py);
        c.moveTo(px + t0_, py); c.lineTo(px + t1_, py);
        c.moveTo(px, py - t1_); c.lineTo(px, py - t0_);
        c.moveTo(px, py + t0_); c.lineTo(px, py + t1_);
        c.lineWidth = 2.8 * k;
        c.strokeStyle = 'rgba(0,0,0,0.8)';
        c.stroke();
        c.lineWidth = 1.5 * k;
        c.strokeStyle = acc;
        c.stroke();
      }
    }
  }
  c.restore();
}
window.drawHandles = drawHandles;

function draw() {
  cx.setTransform(1, 0, 0, 1, 0, 0);
  if (cfg.bgt || cfg.bgPat === 'transparent') {
    cx.clearRect(0, 0, W, H);
  } else {
    drawCanvasBg(cx, W, H, { opaque: false });
  }
  if (cfg.grid && !playing) gridDraw(cx);
  if (onion && !playing && frames > 1) onionDraw();
  render(cx, playing ? playTick : t0(), 0);
  drawOverlay();
  syncSelBar();
  clearTimeout(draw.h);
  if (!playing) draw.h = setTimeout(() => { if (typeof thumbs === 'function') thumbs(); }, 220);
}

// Placeholder timeline renderer (overridden by timeline.js)
function thumbs() {
  const box = $('#fs');
  if (!box) return;
  box.innerHTML = '';
}

// UI sync
const rowH = ([k, n, a, b]) => (
  a === 'color'
    ? `<label><span>${esc(tr(n))}</span><input type="color" data-k="${k}" class="cp"><span></span><button data-r="${k}" aria-label="${esc(tr('Reset'))}">↺</button></label>`
    : `<label><span>${esc(tr(n))}</span><input type="range" min="${a}" max="${b}" step="1" data-k="${k}"><input type="number" class="nb" data-k="${k}" step="any"><button data-r="${k}" aria-label="${esc(tr('Reset'))}">↺</button></label>`
);

const linkRows = () => {
  const l = layers[sel];
  if (!l) return '';
  const f = fp(l, cur);
  const opts = v => '<option value="">—</option>' + layers
    .filter(q => q.id !== l.id)
    .map(q => `<option value="${q.id}"${q.id === v ? ' selected' : ''}>${esc(q.n)}</option>`)
    .join('');
  return `<label class="lk"><span>${esc(tr('Parent'))}</span><select data-lk="pv">${opts(f.pv)}</select><button data-all="pv" title="${esc(tr('Apply to all frames'))}">${esc(tr('all'))}</button></label>` +
    `<label class="lk"><span>${esc(tr('Mask'))}</span><select data-lk="cl">${opts(f.cl)}</select><button data-all="cl" title="${esc(tr('Apply to all frames'))}">${esc(tr('all'))}</button></label>`;
};

function sync() {
  const l = layers[sel];
  if (!l) return;
  const f = pose(l);
  $$('#params input, #fxrows input').forEach(i => {
    if (i === document.activeElement) return;
    const k = i.dataset.k;
    if (!k) return;
    if (k === 'pvx') { i.value = Math.round(axOf(f) * 100 * 10) / 10; return; }
    if (k === 'pvy') { i.value = Math.round(ayOf(f) * 100 * 10) / 10; return; }
    const v = f[k] !== undefined ? f[k] : (FXD[k] !== undefined ? FXD[k] : 0);
    i.value = i.type === 'color' ? v : Math.round(Number(v) * 10) / 10;
  });
}

function cardHTML(s, i, usedSet) {
  const inUse = usedSet && usedSet.has(i);
  const isSel = symBatchMode && symSelSet.has(i);
  return `<div class="sc${isSel ? ' in-sel' : ''}" data-s="${i}">` +
    (symBatchMode ? `<span class="sc-chk" aria-hidden="true">${isSel ? icHTML('check') : ''}</span>` : '') +
    `<div class="sc-thumb"><img src="${s.th}" alt="${esc(s.name)}"></div>` +
    `<div class="sc-meta"><span class="sc-name" title="${esc(s.name)}">${esc(s.name)}</span>` +
    `<span style="display:flex;align-items:center;gap:4px;flex:none">` +
    (inUse ? `<i class="sc-inuse" title="${esc(tr('Used on stage'))}"></i>` : '') +
    (s.fr.length > 1 ? `<span class="sc-qd">${s.fr.length}f</span>` : '') +
    `</span></div>` +
    `<button class="sc-more" data-sm="${i}" aria-label="${esc(tr('Part options'))}" title="${esc(tr('More options'))}">${icHTML('more')}</button>` +
    `</div>`;
}

function sortSymPairs(pairs) {
  const mode = cfg.symSort || 'manual';
  if (mode === 'name') return [...pairs].sort((a, b) => String(a[0].name || '').localeCompare(String(b[0].name || ''), undefined, { numeric: true, sensitivity: 'base' }));
  if (mode === 'newest') return [...pairs].sort((a, b) => (b[0].createdAt || b[1]) - (a[0].createdAt || a[1]));
  if (mode === 'anim') return [...pairs].sort((a, b) => (b[0].fr.length > 1 ? 1 : 0) - (a[0].fr.length > 1 ? 1 : 0) || b[0].fr.length - a[0].fr.length || a[1] - b[1]);
  return pairs;
}

function sg() {
  const q = ($('#ssearch') ? $('#ssearch').value : '').trim().toLowerCase();
  const h = [];
  const ti = E && edL() ? edL().s : -1;
  const usedSet = new Set(layers.map(l => l.s));
  const match = s => !q || (s.name || '').toLowerCase().includes(q);
  const allPairs = syms.map((s, i) => [s, i]).filter(([, i]) => i !== ti);
  const inF = n => sortSymPairs(allPairs.filter(([s]) => (s.fold || '') === n && match(s)));
  const totalCount = allPairs.length;

  const scEl = $('#scount');
  if (scEl) scEl.textContent = String(totalCount);
  const scB = $('#scount-b');
  if (scB) { scB.textContent = String(totalCount); scB.hidden = totalCount === 0; }
  const swEl = $('#ssearchw');
  if (swEl) swEl.hidden = totalCount === 0 && !folders.length && !q;
  const sortW = $('#ssortw');
  if (sortW) sortW.hidden = totalCount < 2;
  if ($('#ssort')) $('#ssort').value = cfg.symSort || 'manual';

  const isList = cfg.symView === 'list';
  const sgEl = $('#sg');
  if (sgEl) sgEl.classList.toggle('sym-list', isList);
  const svB = $('#sview');
  if (svB) {
    const ic = isList ? 'lib' : 'list';
    svB.dataset.ic = ic;
    svB.innerHTML = icHTML(ic);
    svB.classList.toggle('on', isList);
  }
  const sbB = $('#sbatch');
  if (sbB) sbB.classList.toggle('on', symBatchMode);

  // Clean out stale batch indices
  for (const idx of [...symSelSet]) if (!syms[idx] || idx === ti) symSelSet.delete(idx);
  const sbar = $('#sbatchbar');
  if (sbar) {
    sbar.hidden = !symBatchMode;
    if ($('#sb-cnt')) $('#sb-cnt').textContent = tr('{n} selected', { n: symSelSet.size });
    ['#sb-add', '#sb-mov', '#sbatch-del'].forEach(sel_ => { if ($(sel_)) $(sel_).disabled = symSelSet.size === 0; });
  }

  // Folder filter chips
  const chips = $('#schips');
  if (chips) {
    if (symFolderFilter !== '__all__' && symFolderFilter !== '' && !folders.includes(symFolderFilter)) {
      symFolderFilter = '__all__';
    }
    if (folders.length > 0) {
      chips.hidden = false;
      const chipBtns = [
        ['__all__', `${tr('All')} (${totalCount})`],
        ...folders.map(n => [n, `${n} (${allPairs.filter(([s]) => (s.fold || '') === n).length})`]),
      ];
      const unfiled = allPairs.filter(([s]) => !(s.fold || '')).length;
      if (unfiled) chipBtns.push(['', `${tr('Unfiled')} (${unfiled})`]);
      chips.innerHTML = chipBtns.map(([val, lbl]) =>
        `<button type="button" class="sym-chip${symFolderFilter === val ? ' on' : ''}" data-sc="${esc(val)}">${esc(lbl)}</button>`
      ).join('');
    } else {
      chips.hidden = true;
      chips.innerHTML = '';
    }
  }

  if (!totalCount && !folders.length) {
    h.push(`<p class="sg-empty">${esc(tr('No parts yet.'))}<br>${esc(tr('Import PNGs below or drop images onto the canvas.'))}</p>`);
  } else if (symFolderFilter !== '__all__') {
    const c = inF(symFolderFilter);
    if (c.length) c.forEach(([s, i]) => h.push(cardHTML(s, i, usedSet)));
    else h.push(`<p class="sg-empty">${esc(tr('No parts found.'))}</p>`);
  } else {
    folders.forEach(n => {
      const c = inF(n);
      if (q && !c.length && !n.toLowerCase().includes(q)) return;
      const op = q ? true : !fclosed[n];
      h.push(`<div class="fh" data-fh="${esc(n)}"><b>${op ? '▾' : '▸'} ${esc(n)}</b><small>${c.length}</small><u data-fx="${esc(n)}" title="${esc(tr('Remove folder'))}">×</u></div>`);
      if (op) c.forEach(([s, i]) => h.push(cardHTML(s, i, usedSet)));
    });
    inF('').forEach(([s, i]) => h.push(cardHTML(s, i, usedSet)));
    if (q && !h.length) h.push(`<p class="sg-empty">${esc(tr('No parts found.'))}</p>`);
  }
  if (sgEl) sgEl.innerHTML = h.join('');
}

function syncTweenUI() {
  const v = ezk(fk[cur]);
  const selEz = $('#ez');
  if (selEz) selEz.value = v;
  const curLbl = $('#twcur');
  if (curLbl) {
    const preset = TW_PRESETS.find(p => p.v === v);
    curLbl.textContent = preset ? tr(preset.n) : (v ? v.replace(':', ' ') : tr('None'));
  }
  $$('#twgrid .twb').forEach(b => b.classList.toggle('on', b.dataset.tw === v));
  const ezl = $('#ezl');
  if (ezl) {
    const l = layers[sel];
    ezl.disabled = !l;
    ezl.value = l ? (fp(l, cur).tw != null ? ezk(fp(l, cur).tw) : '__g') : '__g';
  }
}

function syncMoreBtn() {
  const bm = $('#bmore');
  if (!bm) return;
  const mp = $('#morepop');
  bm.classList.toggle('on', !!(mp && !mp.classList.contains('off')));
}

function syncRail() {
  const selOn = !!(window.__SMM_SEL && window.__SMM_SEL.active);
  const camOn = !!(window.CAM && window.CAM.on);
  let active = 'move';
  if (selOn) active = 'sel';
  else if (camOn) active = 'cam';
  else if (tool === 'skew') active = 'skew';
  else if (tool === 'persp') active = 'persp';
  railTool = active;
  $$('#tdock button[data-rt]').forEach(b => b.classList.toggle('on', b.dataset.rt === active));
  syncMoreBtn();
}
window.syncRail = syncRail;

function syncInspDet() {
  const l = layers[sel];
  const nm = $('#insp-lname');
  if (nm) nm.textContent = l ? l.n : tr('Layer');
  const eyeB = $('#insp-eye');
  const lkB = $('#insp-lock');
  const dupB = $('#insp-dup');
  const delB = $('#insp-del');
  if (!l) return;
  const f = fp(l, cur);
  const v = l.vis && f.v !== 0;
  if (eyeB) {
    eyeB.dataset.ic = v ? 'eye' : 'eyeoff';
    eyeB.innerHTML = icHTML(v ? 'eye' : 'eyeoff');
    eyeB.classList.toggle('on', !v);
  }
  if (lkB) {
    lkB.dataset.ic = l.lk ? 'lock' : 'unlock';
    lkB.innerHTML = icHTML(l.lk ? 'lock' : 'unlock');
    lkB.classList.toggle('on', !!l.lk);
  }
  if (dupB) dupB.disabled = !!l.ed;
  if (delB) delB.disabled = !!l.ed;
}

function syncPanels() {
  const sym = $('#sym'), insp = $('#insp'), ws = $('#workspace');
  if (sym) sym.classList.toggle('open', symOpen);
  if (insp) {
    insp.classList.toggle('open', inspOpen);
    insp.dataset.tab = inspTab;
    insp.dataset.mode = inspTab === 'lay' ? 'list' : 'detail';
  }
  if (ws) ws.classList.toggle('insp-open', inspOpen);
  const btab = $('#btab');
  if (btab) btab.classList.toggle('on', symOpen);
  const blay = $('#blayers');
  if (blay) blay.classList.toggle('on', inspOpen);
  $$('.itabs button[data-it]').forEach(b => b.classList.toggle('on', b.dataset.it === inspTab));
  $$('.ipane[data-ip]').forEach(p => p.classList.toggle('off', p.dataset.ip !== inspTab));
  syncInspDet();
  syncMoreBtn();
  setTimeout(fit, 10);
}

function openInsp(tabName) {
  if (tabName) {
    inspTab = (tabName !== 'lay' && !layers[sel]) ? 'lay' : tabName;
  }
  inspOpen = true;
  if (!DK.matches) symOpen = false;
  syncPanels();
  if (inspTab === 'adj') renderParams();
  else if (inspTab === 'fx') sync();
}

function setRailTool(rt, opts = {}) {
  closePopovers();
  if (rt !== 'sel' && window.__SMM_SEL && window.__SMM_SEL.active) {
    window.__SMM_SEL.set(0);
  }
  if (rt !== 'cam' && window.CAM && window.CAM.on) {
    if (window.__SMM_CAM) window.__SMM_CAM.set(0);
    else window.CAM.on = 0;
  }
  if (rt === 'move') {
    tool = opts.sub || 'size';
  } else if (rt === 'skew') {
    tool = 'skew';
  } else if (rt === 'persp') {
    tool = 'persp';
  } else if (rt === 'warp') {
    tool = opts.sub || (tool === 'skew' ? 'persp' : 'skew');
  } else if (rt === 'sel') {
    if (cfg.simple) return toast('Enable selection in Settings (turn off Simple mode)');
    if (window.__SMM_SEL) window.__SMM_SEL.set(opts.toggle ? !window.__SMM_SEL.active : 1);
  } else if (rt === 'cam') {
    if (cfg.simple) return toast('Enable camera in Settings (turn off Simple mode)');
    if (window.__SMM_CAM) window.__SMM_CAM.toggle();
    else toast('Camera unavailable');
  }
  syncRail();
  $$('#tt button').forEach(b => b.classList.toggle('on', b.dataset.t === tool));
  if (inspOpen && inspTab === 'adj') renderParams();
  draw();
}
window.setRailTool = setRailTool;

function status() {
  const s1 = $('#s1'), s2 = $('#s2');
  const l = layers[sel];
  if (s1) s1.textContent = l ? `${l.n} · ${tr('frame')} ${cur + 1}/${frames}` : `${tr('Frame')} ${cur + 1}/${frames}`;
  if (s2) s2.textContent = `${W}×${H} · ${fps} fps · ${Math.round(Z.z * 100)}%`;
}

function renderParams() {
  const params = $('#params');
  if (!params) return;
  const l = layers[sel];
  if (!l) {
    params.innerHTML = `<p class="empty-note">${esc(tr('Tap a part on stage or a layer to adjust position, rotation, pivot, and size.'))}</p>`;
    return;
  }
  let rows;
  if (tool === 'skew') rows = P.skew;
  else if (tool === 'persp') rows = P.persp;
  else if (tool === 'move') rows = P.move;
  else if (tool === 'rot') rows = [...P.move, ...P.rot];
  else rows = [...P.move, ...P.rot, ...P.size];
  const pivRows = [['pvx', 'Pivot X (%)', -50, 150], ['pvy', 'Pivot Y (%)', -50, 150]];
  const f = fp(l, cur);
  const hasLink = !!(f && (f.pv || f.cl));
  params.innerHTML = rows.map(rowH).join('') +
    `<div class="sec-head"><h4>${esc(tr('Rotation pivot'))}</h4></div>` +
    pivRows.map(rowH).join('') +
    `<div class="piv-acts"><button type="button" class="qchip" data-piv="ctr">${esc(tr('Center pivot'))}</button><button type="button" class="qchip" data-piv="all">${esc(tr('Apply to all'))}</button></div>` +
    (layers.length > 1 || hasLink
      ? `<details class="tw-more"${hasLink ? ' open' : ''}><summary>${esc(tr('Parent & mask'))}</summary>${linkRows()}</details>`
      : '');
  sync();
}

function ui() {
  if (!layers[sel] && inspTab !== 'lay') {
    inspTab = 'lay';
    const insp = $('#insp');
    if (insp) { insp.dataset.tab = 'lay'; insp.dataset.mode = 'list'; }
    $$('.ipane[data-ip]').forEach(p => p.classList.toggle('off', p.dataset.ip !== 'lay'));
  }
  $$('#tt button').forEach(b => b.classList.toggle('on', b.dataset.t === tool));
  const hint = $('#hint');
  if (hint) hint.hidden = layers.length > 0;

  renderParams();
  const fxrows = $('#fxrows');
  if (fxrows) {
    if (layers[sel]) {
      fxrows.innerHTML = PFX.map(rowH).join('');
    } else {
      fxrows.innerHTML = `<p class="empty-note">${esc(tr('Select a layer to adjust opacity, color, outline, or glow.'))}</p>`;
    }
  }
  sync();

  const lcEl = $('#lcount');
  if (lcEl) lcEl.textContent = String(layers.length);
  const lcB = $('#lcount-b');
  if (lcB) { lcB.textContent = String(layers.length); lcB.hidden = layers.length === 0; }

  const ll = $('#ll');
  if (ll) {
    if (!layers.length) {
      ll.innerHTML = `<p class="empty-note">${esc(tr('No layers yet.'))}<br>${esc(tr('Tap + below to import a PNG or pick a part.'))}</p>`;
    } else {
      ll.innerHTML = [...layers].map((l, i) => ({ l, i })).reverse().map(({ l, i }) => {
        const f = fp(l, cur);
        const v = l.vis && f.v !== 0;
        const opPct = Math.round(fxd(f, 'op'));
        const tags = [];
        if (l.ed) tags.push(tr('editing'));
        if (f.pv) {
          const par = layers.find(q => q.id === f.pv);
          if (par) tags.push('↳ ' + par.n);
        }
        if (f.cl) {
          const mk = layers.find(q => q.id === f.cl);
          if (mk) tags.push('◐ ' + mk.n);
        }
        const th = syms[l.s] ? syms[l.s].th : '';
        return `<div class="lr${i === sel ? ' on' : ''}${v ? '' : ' is-hidden'}" data-l="${i}">` +
          `<button type="button" class="lr-drag" data-drag="${i}" aria-label="${esc(tr('Reorder layer'))}" title="${esc(tr('Drag to reorder'))}">${icHTML('menu')}</button>` +
          `<div class="lr-thumb">${th ? `<img src="${th}" alt="">` : ''}${l.lk ? `<span class="lr-lock-dot" aria-label="${esc(tr('Locked'))}">${icHTML('lock')}</span>` : ''}</div>` +
          `<div class="lr-info"><span class="lr-name" title="${esc(l.n)}">${esc(l.n)}</span>${tags.length ? `<span class="lr-tags">${esc(tags.join(' · '))}</span>` : ''}</div>` +
          `<button type="button" class="lr-op${v ? '' : ' off'}" data-op="${i}" aria-label="${esc(tr('Opacity and visibility'))}" title="${esc(tr('Tap to hide · drag for opacity · hold for whole layer'))}">${v ? opPct + '%' : esc(tr('Hidden'))}</button>` +
          `<button type="button" class="lr-more" data-det="${i}" aria-label="${esc(tr('Adjust & effects'))}" title="${esc(tr('Adjust & effects'))}">${icHTML('caretright')}</button>` +
          `</div>`;
      }).join('');
    }
  }

  const fcnt = $('#fcnt');
  if (fcnt) fcnt.textContent = `${cur + 1} / ${frames}`;
  const fpB = $('#fprev'), fnB = $('#fnext');
  if (fpB) fpB.disabled = cur <= 0;
  if (fnB) fnB.disabled = cur >= frames - 1;
  ensureFpsOpt($('#fpst'), fps, true);
  const cinfo = $('#cinfo');
  if (cinfo) cinfo.textContent = `${W}×${H} · ${fps} fps`;
  const pname = $('#pname');
  if (pname && pname !== document.activeElement) pname.value = cfg.pn || 'Animation';
  const unB = $('#un'), reB = $('#re');
  if (unB) unB.disabled = !hist.length;
  if (reB) reB.disabled = !redo.length;
  const cpB = $('#bcopy'), psB = $('#bpaste');
  if (cpB) cpB.disabled = !layers[sel];
  if (psB) psB.disabled = !poseClip || !layers[sel];

  syncInspDet();
  syncTweenUI();
  syncRail();
  symStrip();
  status();
  if (typeof thumbs === 'function') thumbs();
  draw();
}
const pick = i => { sel = i; };

// History
const stSnap = () => ({
  L: JSON.stringify(layers),
  cur, sel, frames,
  durs: [...durs],
  fk: [...fk],
  an: JSON.stringify(an),
  fr: E && edL() && syms[edL().s] ? [...syms[edL().s].fr] : 0,
});
const snap = (b = 1) => {
  unNk();
  hist.push(stSnap());
  if (hist.length > 60) hist.shift();
  redo = [];
  dirty++;
  scheduleSave();
};
const loadSnap = o => {
  layers = JSON.parse(o.L);
  layers.forEach(l => { if (!l.id) l.id = nextLayerId++; });
  migL(layers);
  nextLayerId = Math.max(nextLayerId, 1, ...layers.map(l => l.id + 1));
  cur = Math.min(o.cur, o.frames - 1);
  sel = Math.min(o.sel, layers.length - 1);
  frames = o.frames;
  durs = o.durs;
  fk = o.fk;
  an = JSON.parse(o.an || '[]');
  if (E && o.fr && edL() && syms[edL().s]) syms[edL().s].fr = o.fr;
  ui();
};
$('#un').onclick = () => {
  if (hist.length) { redo.push(stSnap()); loadSnap(hist.pop()); }
};
$('#re').onclick = () => {
  if (redo.length) { hist.push(stSnap()); loadSnap(redo.pop()); }
};

// Symbol library & image loading
const tab = o => {
  symOpen = !!o;
  if (symOpen && !DK.matches) inspOpen = false;
  syncPanels();
};
if ($('#btab')) $('#btab').onclick = () => { closePopovers(); tab(!symOpen); };
if ($('#blayers')) $('#blayers').onclick = () => {
  closePopovers();
  if (inspOpen) { inspOpen = false; syncPanels(); }
  else openInsp('lay');
};
if ($('#symx')) $('#symx').onclick = () => tab(false);
if ($('#inspx')) $('#inspx').onclick = () => { inspOpen = false; syncPanels(); };
if ($('#inspx2')) $('#inspx2').onclick = () => { inspOpen = false; syncPanels(); };
if ($('#insp-back')) $('#insp-back').onclick = () => { inspTab = 'lay'; syncPanels(); };
if ($('#insp-lname')) $('#insp-lname').onclick = () => { if (layers[sel]) openRn('lay', sel); };
if ($('#insp-lock')) $('#insp-lock').onclick = () => {
  const l = layers[sel];
  if (!l) return;
  l.lk = l.lk ? 0 : 1;
  scheduleSave();
  ui();
};
if ($('#insp-dup')) $('#insp-dup').onclick = () => dupLayer();
if ($('#insp-del')) $('#insp-del').onclick = () => delAll();
if ($('#insp-eye')) {
  let et = 0, eh = false;
  const eb = $('#insp-eye');
  eb.addEventListener('pointerdown', () => {
    eh = false;
    clearTimeout(et);
    et = setTimeout(() => {
      eh = true;
      const l = layers[sel];
      if (!l) return;
      snap(0);
      l.vis = l.vis ? 0 : 1;
      ui();
      toast(l.vis ? 'Layer visible' : 'Layer hidden on all frames');
    }, 520);
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => eb.addEventListener(ev, () => clearTimeout(et)));
  eb.onclick = () => {
    if (eh) { eh = false; return; }
    const l = layers[sel];
    if (!l) return;
    snap(0);
    if (!l.vis) l.vis = 1;
    else { const f = fp(l, cur); f.v = f.v === 0 ? 1 : 0; }
    ui();
  };
}

// Mobile bottom sheets (#sym, #insp): drag .sheet-grip to resize (snap 42/64/86vh), drag .phead to dismiss
$$('#sym, #insp').forEach(panel => {
  let sy = 0, pid = -1, dy = 0, h0 = 0, isGrip = false;
  panel.addEventListener('pointerdown', e => {
    if (DK.matches || !panel.classList.contains('open')) return;
    if (!e.target.closest('.sheet-grip, .phead')) return;
    if (e.target.closest('button, input, select')) return;
    isGrip = !!e.target.closest('.sheet-grip');
    sy = e.clientY; dy = 0; pid = e.pointerId;
    h0 = panel.getBoundingClientRect().height;
    panel.style.transition = 'none';
    try { panel.setPointerCapture(pid); } catch (_) {}
  });
  panel.addEventListener('pointermove', e => {
    if (e.pointerId !== pid) return;
    dy = e.clientY - sy;
    if (isGrip) {
      const vh = Math.max(320, innerHeight);
      const nh = Math.max(vh * 0.24, Math.min(vh * 0.88, h0 - dy));
      panel.style.height = Math.round(nh) + 'px';
    } else {
      panel.style.transform = `translateY(${Math.max(0, dy)}px)`;
    }
  });
  const endSw = e => {
    if (e.pointerId !== pid) return;
    pid = -1;
    panel.style.transition = '';
    panel.style.transform = '';
    if (isGrip) {
      const vh = Math.max(320, innerHeight);
      const pct = ((h0 - dy) / vh) * 100;
      panel.style.removeProperty('height');
      if (pct < 30 || dy > 140) {
        if (panel.id === 'sym') tab(false);
        else { inspOpen = false; syncPanels(); }
      } else {
        const snaps = [42, 64, 86];
        const best = snaps.reduce((a, b) => (Math.abs(b - pct) < Math.abs(a - pct) ? b : a));
        cfg.sheetH = best;
        document.documentElement.style.setProperty('--sheet-h', best + 'vh');
        saveCfg();
      }
    } else if (dy > 56) {
      if (panel.id === 'sym') tab(false);
      else { inspOpen = false; syncPanels(); }
    }
    dy = 0;
  };
  panel.addEventListener('pointerup', endSw);
  panel.addEventListener('pointercancel', endSw);
});

if ($('#ssearch')) $('#ssearch').oninput = () => sg();
if ($('#ssort')) $('#ssort').onchange = e => { cfg.symSort = e.target.value; saveCfg(); sg(); };
if ($('#sview')) $('#sview').onclick = () => { cfg.symView = cfg.symView === 'list' ? 'grid' : 'list'; saveCfg(); sg(); };
if ($('#sbatch')) $('#sbatch').onclick = () => { symBatchMode = !symBatchMode; if (!symBatchMode) symSelSet.clear(); sg(); };
if ($('#sb-done')) $('#sb-done').onclick = () => { symBatchMode = false; symSelSet.clear(); sg(); };
if ($('#sb-add')) $('#sb-add').onclick = () => {
  const ids = [...symSelSet].sort((a, b) => a - b);
  ids.forEach(i => { if (syms[i]) placeSym(i); });
  symBatchMode = false; symSelSet.clear(); sg();
  if (!DK.matches && ids.length) tab(false);
};
if ($('#sb-mov')) $('#sb-mov').onclick = () => { if (symSelSet.size) openFo(-2); };
if ($('#sbatch-del')) $('#sbatch-del').onclick = () => {
  const ids = [...symSelSet].sort((a, b) => b - a);
  if (!ids.length) return;
  const ti = E && edL() ? edL().s : -1;
  snap(0);
  ids.forEach(i => {
    if (i === ti || !syms[i]) return;
    syms.splice(i, 1);
    layers = layers.filter(l => l.s !== i);
    layers.forEach(l => { if (l.s > i) l.s--; });
  });
  sel = Math.min(sel, layers.length - 1);
  symSelSet.clear(); symBatchMode = false;
  scheduleSave(); sg(); ui();
  toast('Parts deleted');
};
if ($('#schips')) $('#schips').onclick = e => {
  const b = e.target.closest('[data-sc]');
  if (!b) return;
  symFolderFilter = b.dataset.sc;
  sg();
};
if ($('#ns')) $('#ns').onclick = () => { imode = 'sym'; autoPlaceNext = false; $('#fi').click(); };
if ($('#na')) $('#na').onclick = () => { imode = 'anim'; autoPlaceNext = false; $('#fi').click(); };
if ($('#h-imp')) $('#h-imp').onclick = () => { imode = 'sym'; autoPlaceNext = true; $('#fi').click(); };
if ($('#ladd-imp')) $('#ladd-imp').onclick = e => {
  const pop = $('#addlaypop');
  if (!syms.length) {
    closePopovers();
    imode = 'sym';
    autoPlaceNext = true;
    $('#fi').click();
    return;
  }
  if (pop && !pop.classList.contains('off')) { pop.classList.add('off'); return; }
  closePopovers();
  if (pop) placePopover(pop, e.currentTarget, true);
};
if ($('#addlaypop')) $('#addlaypop').onclick = e => {
  const b = e.target.closest('[data-al]');
  if (!b) return;
  const a = b.dataset.al;
  closePopovers();
  if (a === 'imp') { imode = 'sym'; autoPlaceNext = true; $('#fi').click(); }
  else if (a === 'sym') tab(true);
};

const loadC = fl => new Promise((ok, no) => {
  const r = new FileReader();
  r.onload = () => {
    const i = new Image();
    i.onload = () => {
      const c = document.createElement('canvas');
      c.width = i.naturalWidth; c.height = i.naturalHeight;
      c.getContext('2d', { willReadFrequently: true }).drawImage(i, 0, 0);
      ok(c);
    };
    i.onerror = no;
    i.src = r.result;
  };
  r.onerror = no;
  r.readAsDataURL(fl);
});

const bbox = c => {
  const w = c.width, h = c.height;
  if (!w || !h) return null;
  const d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
  let a = w, b = h, e = -1, f = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (d[(y * w + x) * 4 + 3] > 8) {
        if (x < a) a = x;
        if (x > e) e = x;
        if (y < b) b = y;
        if (y > f) f = y;
      }
    }
  }
  return e < 0 ? null : [a, b, e + 1, f + 1];
};

function trimSet(cs) {
  const bs = cs.map(bbox).filter(Boolean);
  if (!bs.length) return null;
  const B = [
    Math.min(...bs.map(v => v[0])),
    Math.min(...bs.map(v => v[1])),
    Math.max(...bs.map(v => v[2])),
    Math.max(...bs.map(v => v[3])),
  ];
  const w = B[2] - B[0], h = B[3] - B[1];
  return {
    w, h,
    fr: cs.map(c => {
      const o = document.createElement('canvas');
      o.width = w; o.height = h;
      o.getContext('2d').drawImage(c, B[0], B[1], w, h, 0, 0, w, h);
      return o;
    }),
  };
}

const fitInto = (c, w, h) => {
  const o = document.createElement('canvas');
  o.width = w; o.height = h;
  const k = Math.min(w / c.width, h / c.height, 1);
  o.getContext('2d').drawImage(c, (w - c.width * k) / 2, (h - c.height * k) / 2, c.width * k, c.height * k);
  return o;
};

function addSymbolCanvas(name, c, addToStage = false, x = W / 2, y = H / 2) {
  const b = bbox(c);
  if (!b) return -1;
  const w = b[2] - b[0], h = b[3] - b[1];
  const o = document.createElement('canvas');
  o.width = w; o.height = h;
  o.getContext('2d').drawImage(c, b[0], b[1], w, h, 0, 0, w, h);
  syms.push({ name, w, h, fr: [o], th: o.toDataURL(), createdAt: Date.now() });
  const si = syms.length - 1;
  if (addToStage) {
    placeSym(si, x, y);
  } else {
    dirty++; scheduleSave();
    sg();
  }
  return si;
}
window.addSymbolCanvas = addSymbolCanvas;

function placeSym(si, px, py) {
  const s = syms[si];
  if (!s) return;
  snap(0);
  const k = Math.min(1, (W * 0.65) / Math.max(1, s.w), (H * 0.65) / Math.max(1, s.h));
  const useScale = (px !== undefined && py !== undefined) ? 100 : Math.round(k * 100);
  const cx_ = px !== undefined ? px : W / 2;
  const cy_ = py !== undefined ? py : H / 2;
  const f = [];
  for (let i = 0; i < frames; i++) {
    f.push({ ...D(), x: cx_, y: cy_, sx: useScale, sy: useScale, v: i === 0 || i >= cur ? 1 : 0, ...(i > 0 && i !== cur ? { nk: true } : {}) });
  }
  const nl = { id: nextLayerId++, s: si, vis: 1, n: s.name, o: 0, lp: 'LP', f };
  layers.push(nl);
  sel = layers.length - 1;
  sg();
  ui();
}
window.placeSym = placeSym;

async function importImageFiles(fileList, autoPlace = false) {
  const fs = [...fileList].filter(f => /^image\//i.test(f.type) || /\.(png|webp|jpg|jpeg|gif)$/i.test(f.name))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  if (!fs.length) return;
  const cs = [];
  for (const fl of fs) {
    try { cs.push([fl.name.replace(/\.[^.]+$/, '') || 'part', await loadC(fl)]); }
    catch (_) { toast('Could not open {name}', { name: fl.name }); }
  }
  const mk = (name, list) => {
    const r = trimSet(list);
    if (!r) { toast('{name} is empty', { name }); return -1; }
    syms.push({ name, w: r.w, h: r.h, fr: r.fr, th: r.fr[0].toDataURL(), createdAt: Date.now() });
    return syms.length - 1;
  };
  let added = 0;
  if (imode === 'anim' && cs.length > 1) {
    const si = mk(cs[0][0].replace(/[\s_-]*\d+$/, '') || 'animation', cs.map(v => v[1]));
    if (si >= 0) { added = 1; if (autoPlace) placeSym(si); }
  } else {
    cs.forEach(([nm, c]) => {
      const si = mk(nm, [c]);
      if (si >= 0) { added++; if (autoPlace) placeSym(si); }
    });
  }
  imode = 'sym';
  if (added) {
    if (!autoPlace) { dirty++; scheduleSave(); }
    sg();
    toast(added === 1 ? 'Part imported!' : '{n} parts imported!', { n: added });
  }
}

$('#fi').onchange = async e => {
  const fs = [...e.target.files];
  e.target.value = '';
  const wantAuto = autoPlaceNext;
  autoPlaceNext = false;
  if (!fs.length) return;
  const shouldPlace = (wantAuto || !layers.length) && (imode === 'anim' || fs.length <= 6);
  const prevLen = layers.length;
  await importImageFiles(fs, shouldPlace);
  if ((wantAuto || !prevLen) && !shouldPlace && syms.length) {
    tab(true);
    toast('Parts imported! Tap them in Parts to place on stage.');
  } else if (!DK.matches && wantAuto && shouldPlace && layers.length > prevLen && layers.length - prevLen <= 2) {
    inspOpen = false;
    syncPanels();
  }
};

// Drag & drop PNGs on stage + Ctrl+V paste
let dzDepth = 0;
const dz = $('#dropzone');
stage.addEventListener('dragenter', e => {
  if (![...(e.dataTransfer?.types || [])].includes('Files')) return;
  e.preventDefault();
  dzDepth++;
  dz.classList.remove('off');
});
stage.addEventListener('dragover', e => {
  if (![...(e.dataTransfer?.types || [])].includes('Files')) return;
  e.preventDefault();
});
stage.addEventListener('dragleave', () => {
  dzDepth = Math.max(0, dzDepth - 1);
  if (!dzDepth) dz.classList.add('off');
});
stage.addEventListener('drop', async e => {
  e.preventDefault();
  dzDepth = 0;
  dz.classList.add('off');
  const fs = [...(e.dataTransfer?.files || [])];
  if (fs.length) {
    if (fs.some(f => /\.json$/i.test(f.name)) && fs.some(f => /\.png$/i.test(f.name))) {
      pendFiles = fs;
      $('#imp').classList.remove('off');
    } else {
      await importImageFiles(fs, true);
    }
  }
});

addEventListener('paste', async e => {
  const tg = e.target && e.target.tagName;
  if (tg === 'INPUT' || tg === 'TEXTAREA') return;
  const items = [...(e.clipboardData?.items || [])];
  const files = items.filter(it => it.kind === 'file' && /^image\//.test(it.type)).map(it => it.getAsFile()).filter(Boolean);
  if (files.length) {
    e.preventDefault();
    await importImageFiles(files, true);
  }
});

// Symbol grid interactions & context popover
$('#sg').onclick = e => {
  const t = e.target;
  const fx = t.closest('[data-fx]');
  if (fx) {
    e.stopPropagation();
    const n = fx.dataset.fx;
    syms.forEach(s => { if (s.fold === n) s.fold = ''; });
    folders = folders.filter(x => x !== n);
    if (symFolderFilter === n) symFolderFilter = '__all__';
    dirty++; scheduleSave();
    sg();
    return;
  }
  const fh = t.closest('[data-fh]');
  if (fh) {
    const n = fh.dataset.fh;
    fclosed[n] = !fclosed[n];
    sg();
    return;
  }
  const sm = t.closest('[data-sm]');
  if (sm) {
    e.stopPropagation();
    openSymPop(+sm.dataset.sm, sm);
    return;
  }
  const card = t.closest('[data-s]');
  if (card) {
    const si = +card.dataset.s;
    if (symBatchMode) {
      if (symSelSet.has(si)) symSelSet.delete(si); else symSelSet.add(si);
      sg();
      return;
    }
    placeSym(si);
    if (!DK.matches) tab(false);
  }
};

function closePopovers() {
  $$('#dd, .pop').forEach(p => p.classList.add('off'));
  activeSpop = -1;
  activeFpop = -1;
  syncMoreBtn();
}
window.closePopovers = closePopovers;

function placePopover(pop, anchor, preferAbove = false) {
  pop.classList.remove('off');
  const ar = anchor.getBoundingClientRect();
  const pr = pop.getBoundingClientRect();
  let left = ar.left;
  let top = preferAbove ? ar.top - pr.height - 6 : ar.bottom + 6;
  if (left + pr.width > innerWidth - 10) left = innerWidth - pr.width - 10;
  if (left < 10) left = 10;
  if (top + pr.height > innerHeight - 10) top = ar.top - pr.height - 6;
  if (top < 10) top = 10;
  pop.style.left = Math.round(left) + 'px';
  pop.style.top = Math.round(top) + 'px';
}
window.placePopover = placePopover;

function openSymPop(i, anchor) {
  closePopovers();
  activeSpop = i;
  const pop = $('#spop');
  pop.innerHTML = [
    ['ed', 'Edit frames'],
    ['rn', 'Rename'],
    ['dup', 'Duplicate part'],
    ['rep', 'Replace image'],
    ['fo', 'Move to folder'],
    ['sep'],
    ['del', 'Delete part', true],
  ].map(it => it[0] === 'sep' ? '<div class="pop-sep"></div>' : `<button class="pmi${it[2] ? ' danger' : ''}" data-sa="${it[0]}">${esc(tr(it[1]))}</button>`).join('');
  placePopover(pop, anchor);
}

$('#spop').onclick = e => {
  const b = e.target.closest('[data-sa]');
  if (!b || activeSpop < 0) return;
  const i = activeSpop, a = b.dataset.sa;
  closePopovers();
  if (a === 'ed') openEd(i);
  else if (a === 'rn') openRn('sym', i);
  else if (a === 'dup') {
    const s = syms[i];
    if (!s) return;
    const fr = s.fr.map(c => { const o = mkc(c.width, c.height); o.getContext('2d').drawImage(c, 0, 0); return o; });
    syms.push({ name: s.name + ' ' + tr('copy'), w: s.w, h: s.h, fold: s.fold || '', fr, th: fr[0].toDataURL(), createdAt: Date.now() });
    dirty++; scheduleSave();
    sg();
    toast('Part duplicated');
  } else if (a === 'rep') {
    repIdx = i;
    $('#frp').click();
  } else if (a === 'fo') {
    openFo(i);
  } else if (a === 'del') {
    delSym(i);
  }
};

function delSym(i) {
  if (E && edL() && edL().s === i) return toast('Part is currently being edited');
  snap(0);
  syms.splice(i, 1);
  layers = layers.filter(l => l.s !== i);
  layers.forEach(l => { if (l.s > i) l.s--; });
  sel = Math.min(sel, layers.length - 1);
  sg();
  ui();
  toast('Part deleted');
}

// Folders & rename & replace (foIdx === -2 moves batch-selected parts)
function openFo(i) {
  foIdx = i;
  $('#fol').innerHTML = (i >= 0 || i === -2 ? `<button data-fv="">${esc(tr('No folder'))}</button>` : '') +
    folders.map(n => `<button data-fv="${esc(n)}">${esc(n)}</button>`).join('');
  $('#fon').value = '';
  $('#fo').classList.remove('off');
  $('#fon').focus();
}
$('#nf').onclick = () => openFo(-1);
$('#fox').onclick = () => $('#fo').classList.add('off');
$('#fol').onclick = e => {
  const b = e.target.closest('[data-fv]');
  if (!b) return;
  if (foIdx === -2) {
    symSelSet.forEach(idx => { if (syms[idx]) syms[idx].fold = b.dataset.fv; });
    symSelSet.clear(); symBatchMode = false;
    dirty++; scheduleSave();
    $('#fo').classList.add('off');
    sg();
    toast('Parts moved');
    return;
  }
  if (foIdx < 0 || !syms[foIdx]) return;
  syms[foIdx].fold = b.dataset.fv;
  dirty++; scheduleSave();
  $('#fo').classList.add('off');
  sg();
};
$('#foc').onclick = () => {
  const n = $('#fon').value.trim();
  if (!n) return;
  if (!folders.includes(n)) folders.push(n);
  let batch = false;
  if (foIdx === -2) {
    symSelSet.forEach(idx => { if (syms[idx]) syms[idx].fold = n; });
    symSelSet.clear(); symBatchMode = false;
    batch = true;
  } else if (foIdx >= 0 && syms[foIdx]) {
    syms[foIdx].fold = n;
  }
  dirty++; scheduleSave();
  $('#fon').value = '';
  $('#fo').classList.add('off');
  sg();
  if (batch) toast('Parts moved');
};

function openRn(mode, i, customCb, customTitle, customVal) {
  rnMode = mode;
  rnIdx = i;
  rnCustomCb = typeof customCb === 'function' ? customCb : null;
  const curName = mode === 'custom' ? (customVal || '') : (mode === 'lay' ? (layers[i]?.n || '') : (syms[i]?.name || ''));
  $('#rnt').textContent = mode === 'custom' ? tr(customTitle || 'Rename') : tr(mode === 'lay' ? 'Rename layer' : 'Rename part');
  $('#rnn').value = curName;
  $('#rn').classList.remove('off');
  setTimeout(() => { $('#rnn').focus(); $('#rnn').select(); }, 30);
}
window.openRn = openRn;
$('#rny').onclick = () => {
  const n = $('#rnn').value.trim();
  const cb = rnCustomCb;
  rnCustomCb = null;
  if (n) {
    if (rnMode === 'custom' && cb) {
      cb(n);
    } else if (rnMode === 'lay' && layers[rnIdx]) {
      snap(0);
      layers[rnIdx].n = n;
      ui();
    } else if (rnMode === 'sym' && syms[rnIdx]) {
      syms[rnIdx].name = n;
      dirty++; scheduleSave();
      sg();
    }
  }
  $('#rn').classList.add('off');
};
$('#rnx').onclick = () => { rnCustomCb = null; $('#rn').classList.add('off'); };
$('#rnn').onkeydown = e => { if (e.key === 'Enter') $('#rny').click(); };

$('#frp').onchange = async e => {
  const fs = [...e.target.files].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  e.target.value = '';
  if (repIdx < 0 || !fs.length || !syms[repIdx]) return;
  try {
    const cs = [];
    for (const f of fs) cs.push(await loadC(f));
    const r = trimSet(cs);
    if (!r) return toast('The file is empty');
    const s = syms[repIdx];
    snap(0);
    s.fr = r.fr; s.w = r.w; s.h = r.h; s.th = r.fr[0].toDataURL();
    layers.forEach(l => { if (l.s === repIdx && r.fr.length > 1 && !l.lp) l.lp = 'LP'; });
    sg(); ui();
    toast('Part replaced');
  } catch (_) {
    toast('Could not open that file');
  }
};

// Stage pointer interactions (drag, transform handles, direct hit-select, pinch, pan, center snap)
const pc = e => {
  const r = cv.getBoundingClientRect();
  const k = r.width > 1 ? W / r.width : 1;
  return [(e.clientX - r.left) * k, (e.clientY - r.top) * k];
};

function zoomAt(clientX, clientY, newZ) {
  const nz = clampZ(newZ);
  const sr = stage.getBoundingClientRect();
  const cx0 = sr.left + sr.width / 2, cy0 = sr.top + sr.height / 2;
  const ratio = nz / (Z.z || 1);
  Z.x = (clientX - cx0) - ((clientX - cx0) - Z.x) * ratio;
  Z.y = (clientY - cy0) - ((clientY - cy0) - Z.y) * ratio;
  Z.z = nz;
  applyZ();
  showHud(R(Z.z * 100) + '%', 900);
}

stage.onpointerdown = e => {
  if (e.target !== stage && e.target !== cv) return;
  closePopovers();
  if (!DK.matches && (symOpen || inspOpen)) {
    symOpen = false;
    inspOpen = false;
    syncPanels();
    return;
  }
  const isTouch = e.pointerType === 'touch';
  ptrs.set(e.pointerId, [e.clientX, e.clientY]);
  try { stage.setPointerCapture(e.pointerId); } catch (_) {}

  if (isTouch) {
    if (ptrs.size === 1) {
      multiTap = { max: 1, t: performance.now(), start: new Map([[e.pointerId, [e.clientX, e.clientY]]]), moved: false };
    } else if (multiTap) {
      multiTap.max = Math.max(multiTap.max, ptrs.size);
      multiTap.start.set(e.pointerId, [e.clientX, e.clientY]);
    }
  } else {
    multiTap = null;
  }

  if (ptrs.size === 2) {
    drag = null; pan = null; snapG = { x: null, y: null };
    const [a, b] = [...ptrs.values()];
    pin = {
      d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1,
      z: Z.z,
      mx: (a[0] + b[0]) / 2,
      my: (a[1] + b[1]) / 2,
      x: Z.x,
      y: Z.y,
      moved: false,
    };
    syncSelBar();
    return;
  }
  if (ptrs.size > 1) {
    drag = null; pan = null; pin = null;
    return;
  }

  const dead = isTouch ? 5 : 3;

  // Middle mouse or Alt-drag -> pan
  if (e.button === 1 || e.altKey) {
    pan = { x: e.clientX, y: e.clientY, zx: Z.x, zy: Z.y, moved: false, dead };
    document.body.classList.add('gr');
    return;
  }

  const [x, y] = pc(e);
  const l0 = layers[sel];
  if (l0 && !l0.lk && l0.vis && pose(l0).v !== 0) {
    const k = ks();
    const rad = (isTouch ? Math.max(26, (cfg.hs || 10) + 18) : ((cfg.hs || 10) + 12)) * k;
    let bestId = null, bestScore = Infinity;
    for (const id of HL[tool] || []) {
      const p = hpos(l0, id);
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < rad) {
        const bonus = id === 'piv' ? 8 * k : id === 'rot' ? 6 * k : 0;
        if (d - bonus < bestScore) { bestScore = d - bonus; bestId = id; }
      }
    }
    if (bestId) {
      stopPlay();
      const f = pose(l0);
      const [lx, ly] = lc(l0, x, y);
      const pivW = hpos(l0, 'piv');
      drag = {
        id: bestId,
        x: lx, y: ly,
        wx: x, wy: y,
        sx: e.clientX, sy: e.clientY,
        dead, moved: false, isTouch,
        o: { ...f },
        a0: Math.atan2(ly - f.y, lx - f.x),
        wA0: Math.atan2(y - pivW.y, x - pivW.x),
        d0: Math.hypot(lx - f.x, ly - f.y) || 1,
      };
      document.body.classList.add('gr');
      return;
    }
  }

  // Hit-test visible unlocked parts: drag selected to move, drag unselected to pan, tap unselected to select
  const hitIdx = hitLayerAt(x, y);
  if (hitIdx >= 0) {
    stopPlay();
    if (hitIdx === sel) {
      const l1 = layers[sel];
      const [lx, ly] = lc(l1, x, y);
      drag = {
        id: null,
        x: lx, y: ly,
        sx: e.clientX, sy: e.clientY,
        dead, moved: false, isTouch,
        o: { ...pose(l1) },
      };
    } else {
      pan = { x: e.clientX, y: e.clientY, zx: Z.x, zy: Z.y, moved: false, dead, pendingSel: hitIdx };
    }
    document.body.classList.add('gr');
    return;
  }

  // Empty area -> pan viewport (tap deselects, double-tap fits zoom)
  pan = { x: e.clientX, y: e.clientY, zx: Z.x, zy: Z.y, moved: false, dead, pendingSel: -1 };
  document.body.classList.add('gr');
};

stage.onpointermove = e => {
  if (!ptrs.has(e.pointerId)) return;
  ptrs.set(e.pointerId, [e.clientX, e.clientY]);

  if (multiTap && multiTap.start.has(e.pointerId)) {
    const st = multiTap.start.get(e.pointerId);
    if (Math.hypot(e.clientX - st[0], e.clientY - st[1]) > 14) multiTap.moved = true;
  }

  if (pin && ptrs.size === 2) {
    const [a, b] = [...ptrs.values()];
    const nd = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
    const nmx = (a[0] + b[0]) / 2, nmy = (a[1] + b[1]) / 2;
    if (!pin.moved && Math.abs(nd - pin.d) < 6 && Math.hypot(nmx - pin.mx, nmy - pin.my) < 6) return;
    pin.moved = true;
    const sr = stage.getBoundingClientRect();
    const cx0 = sr.left + sr.width / 2, cy0 = sr.top + sr.height / 2;
    const nz = clampZ(pin.z * nd / pin.d);
    const ratio = nz / (pin.z || 1);
    Z.z = nz;
    Z.x = (nmx - cx0) - ((pin.mx - cx0) - pin.x) * ratio;
    Z.y = (nmy - cy0) - ((pin.my - cy0) - pin.y) * ratio;
    applyZ();
    showHud(R(Z.z * 100) + '%');
    return;
  }

  if (pan && ptrs.size === 1) {
    const dx = e.clientX - pan.x, dy = e.clientY - pan.y;
    if (!pan.moved && Math.hypot(dx, dy) < pan.dead) return;
    pan.moved = true;
    Z.x = pan.zx + dx;
    Z.y = pan.zy + dy;
    applyZ();
    return;
  }

  if (!drag || !layers[sel] || ptrs.size !== 1) return;
  if (!drag.moved) {
    if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < drag.dead) return;
    drag.moved = true;
    snap();
    drag.o = { ...fp(layers[sel], cur) };
    if (drag.id === 'rot') {
      drag.a0 = Math.atan2(drag.y - drag.o.y, drag.x - drag.o.x);
    }
    syncSelBar();
  }

  const l = layers[sel];
  const [wx, wy] = pc(e);
  const [x, y] = lc(l, wx, wy);
  const f = fp(l, cur);
  const o = drag.o;
  const s = syms[l.s];
  const k = ks();
  snapG = { x: null, y: null };

  if (!drag.id) {
    let nx = o.x + x - drag.x;
    let ny = o.y + y - drag.y;
    if (cfg.snap && !f.pv && s) {
      const thr = 8 * k;
      const off = mat({ ...o, x: 0, y: 0 }, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
      if (Math.abs(nx + off.x - W / 2) < thr) { nx = W / 2 - off.x; snapG.x = W / 2; }
      else if (Math.abs(nx - W / 2) < thr) { nx = W / 2; snapG.x = W / 2; }
      if (Math.abs(ny + off.y - H / 2) < thr) { ny = H / 2 - off.y; snapG.y = H / 2; }
      else if (Math.abs(ny - H / 2) < thr) { ny = H / 2; snapG.y = H / 2; }
    }
    f.x = nx; f.y = ny;
    showHud(`x:${R(f.x)} y:${R(f.y)}`);
  } else if (drag.id === 'piv') {
    try {
      const inv = mat(o, s).inverse();
      const q = inv.transformPoint(new DOMPoint(x, y));
      let nax = q.x / Math.max(1, s.w);
      let nay = q.y / Math.max(1, s.h);
      if (cfg.snap) {
        const thr = (drag.isTouch ? 12 : 9) * k;
        const cp = mat(o, s).transformPoint(new DOMPoint(0.5 * s.w, 0.5 * s.h));
        if (Math.hypot(x - cp.x, y - cp.y) < thr * 1.2) {
          nax = 0.5; nay = 0.5;
        } else {
          const sxA = Math.max(0.05, Math.abs(o.sx) / 100) * Math.max(1, s.w);
          const syA = Math.max(0.05, Math.abs(o.sy) / 100) * Math.max(1, s.h);
          for (const g of [0, 0.5, 1]) {
            if (Math.abs(nax - g) * sxA < thr * 0.75) { nax = g; break; }
          }
          for (const g of [0, 0.5, 1]) {
            if (Math.abs(nay - g) * syA < thr * 0.75) { nay = g; break; }
          }
        }
      }
      setAnchor(f, s, nax, nay, o);
      showHud(`${tr('pivot')} x:${R(f.x)} y:${R(f.y)}`);
    } catch (_) {}
  } else {
    const id = drag.id;
    const dg = Math.PI / 180;
    const cl = (v, a, b) => Math.min(b, Math.max(a, v));

    if (id === 'rot') {
      const vx = x - o.x, vy = y - o.y;
      if (Math.hypot(vx, vy) > 2 * k) {
        let r = o.r + (Math.atan2(vy, vx) - drag.a0) / dg;
        r = ((r + 180) % 360 + 360) % 360 - 180;
        if (e.shiftKey) {
          r = Math.round(r / 15) * 15;
        } else if (cfg.snap) {
          for (const ang of [0, 45, 90, 135, 180, -45, -90, -135, -180]) {
            if (Math.abs(r - ang) <= 3) { r = ang; break; }
          }
        }
        if (r === -180) r = 180;
        f.r = Math.abs(R(r)) === 0 ? 0 : R(r);
      }
      showHud(`${f.r}°`);
    } else {
      const oC = mat(o, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
      const vx = x - oC.x, vy = y - oC.y;
      const th = o.r * dg;
      const X = vx * Math.cos(th) + vy * Math.sin(th);
      const Y = -vx * Math.sin(th) + vy * Math.cos(th);

      if (tool === 'size') {
        const sgx = o.sx < 0 ? -1 : 1, sgy = o.sy < 0 ? -1 : 1;
        const asx = Math.max(5, Math.abs(o.sx)), asy = Math.max(5, Math.abs(o.sy));
        const hw = asx / 100 * s.w / 2, hh = asy / 100 * s.h / 2;
        const placeCenter = (dx, dy) => {
          const ncx = oC.x + dx * Math.cos(th) - dy * Math.sin(th);
          const ncy = oC.y + dx * Math.sin(th) + dy * Math.cos(th);
          const curC = mat({ ...f, x: 0, y: 0 }, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
          f.x = ncx - curC.x;
          f.y = ncy - curC.y;
        };
        if (id.length === 2) {
          const A = [id[1] === 'r' ? -hw : hw, id[0] === 'b' ? -hh : hh];
          const denom = 2 * Math.hypot(hw, hh) || 1;
          const sc = cl(Math.hypot(X - A[0], Y - A[1]) / denom, Math.max(5 / asx, 5 / asy), Math.min(500 / asx, 500 / asy));
          f.sx = sgx * asx * sc;
          f.sy = sgy * asy * sc;
          placeCenter(A[0] * (1 - sc), A[1] * (1 - sc));
        } else if (id === 'l' || id === 'r') {
          const A = id === 'r' ? -hw : hw;
          const z = cl(Math.abs(X - A) / s.w * 100, 5, 500) / 100 * s.w;
          const P2 = A + (X > A ? 1 : -1) * z;
          f.sx = sgx * z / s.w * 100;
          placeCenter((P2 + A) / 2, 0);
        } else {
          const A = id === 'b' ? -hh : hh;
          const z = cl(Math.abs(Y - A) / s.h * 100, 5, 500) / 100 * s.h;
          const P2 = A + (Y > A ? 1 : -1) * z;
          f.sy = sgy * z / s.h * 100;
          placeCenter(0, (P2 + A) / 2);
        }
        showHud(`${R(Math.abs(f.sx))}% × ${R(Math.abs(f.sy))}%`);
      } else if (tool === 'skew') {
        const asx = Math.max(5, Math.abs(o.sx)), asy = Math.max(5, Math.abs(o.sy));
        if (id === 't' || id === 'b') f.kx = cl(Math.atan(X / (asy / 100 * (id === 't' ? -1 : 1) * s.h / 2)) / dg, -60, 60);
        else f.ky = cl(Math.atan(Y / (asx / 100 * (id === 'r' ? 1 : -1) * s.w / 2)) / dg, -60, 60);
        showHud(`${tr('skew')} x:${R(f.kx)}° y:${R(f.ky)}°`);
      } else if (tool === 'persp') {
        const fw = Math.max(1, s.w * Math.abs(o.sx) / 100), hw = Math.abs(X);
        f.p = cl(id[0] === 't' ? 200 * (1 - 2 * hw / fw) : 200 * (2 * hw / fw - 1), -80, 80);
        showHud(`persp: ${R(f.p)}`);
      }
    }
  }
  draw();
  sync();
};

stage.onpointerup = stage.onpointercancel = e => {
  ptrs.delete(e.pointerId);
  if (ptrs.size < 2 && pin) {
    if (pin.moved) hideHud(550);
    pin = null;
  }
  if (!ptrs.size) {
    const d = drag, p = pan, mt = multiTap;
    drag = null; pan = null; multiTap = null;
    snapG = { x: null, y: null };
    document.body.classList.remove('gr');

    const isUp = e.type === 'pointerup';
    const now = performance.now();

    if (isUp && mt && !mt.moved && now - mt.t < 280 && mt.max >= 2) {
      if (mt.max === 2) {
        if (hist.length) { $('#un').click(); toast('Undone'); }
      } else {
        if (redo.length) { $('#re').click(); toast('Redone'); }
      }
      syncSelBar();
      return;
    }

    if (d) {
      if (d.moved) {
        hideHud(550);
        draw();
      } else if (isUp && d.id === 'piv' && layers[sel] && syms[layers[sel].s]) {
        if (lastPivTap && lastPivTap.sel === sel && now - lastPivTap.t < 360) {
          lastPivTap = null;
          snap();
          setAnchor(fp(layers[sel], cur), syms[layers[sel].s], 0.5, 0.5);
          showHud(tr('pivot centered'), 1100);
          draw();
          sync();
        } else {
          lastPivTap = { sel, t: now };
        }
      }
      syncSelBar();
      return;
    }

    if (p && !p.moved && isUp && (!mt || mt.max === 1)) {
      if (p.pendingSel >= 0 && layers[p.pendingSel]) {
        lastEmptyTap = null;
        sel = p.pendingSel;
        ui();
      } else if (lastEmptyTap && now - lastEmptyTap.t < 320 && Math.hypot(e.clientX - lastEmptyTap.x, e.clientY - lastEmptyTap.y) < 28) {
        lastEmptyTap = null;
        Z = { z: 1, x: 0, y: 0 };
        applyZ();
        showHud('100%', 800);
      } else {
        lastEmptyTap = { t: now, x: e.clientX, y: e.clientY };
        if (sel >= 0) { sel = -1; ui(); }
      }
    }
    syncSelBar();
  }
};

stage.onwheel = e => {
  e.preventDefault();
  zoomAt(e.clientX, e.clientY, Z.z * (e.deltaY < 0 ? 1.12 : 0.89));
};
const resetZoom = () => { Z = { z: 1, x: 0, y: 0 }; applyZ(); showHud('100%', 800); };
$('#zp').onclick = () => { Z.z = clampZ(Z.z * 1.25); applyZ(); showHud(R(Z.z * 100) + '%', 800); };
$('#zm').onclick = () => { Z.z = clampZ(Z.z / 1.25); applyZ(); showHud(R(Z.z * 100) + '%', 800); };
$('#zf').onclick = resetZoom;
$('#zpct').onclick = resetZoom;

// Quick transform actions
function withSel(fn) {
  const l = layers[sel];
  if (!l) return toast('Select a part first');
  if (l.lk) return toast('This layer is locked');
  stopPlay();
  snap();
  fn(fp(l, cur), l);
  draw();
  sync();
}
const flipH = () => withSel((f, l) => {
  const s = syms[l.s];
  if (!s) { f.sx = -(f.sx || 100); return; }
  const c0 = mat(f, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
  f.sx = -(f.sx || 100);
  const c1 = mat({ ...f, x: 0, y: 0 }, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
  f.x = c0.x - c1.x; f.y = c0.y - c1.y;
});
const flipV = () => withSel((f, l) => {
  const s = syms[l.s];
  if (!s) { f.sy = -(f.sy || 100); return; }
  const c0 = mat(f, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
  f.sy = -(f.sy || 100);
  const c1 = mat({ ...f, x: 0, y: 0 }, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
  f.x = c0.x - c1.x; f.y = c0.y - c1.y;
});
const centerSel = () => withSel((f, l) => {
  const s = syms[l.s];
  const curC = s ? mat({ ...f, x: 0, y: 0 }, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2)) : { x: 0, y: 0 };
  f.x = (f.pv ? 0 : W / 2) - curC.x;
  f.y = (f.pv ? 0 : H / 2) - curC.y;
});
const resetSel = () => withSel(f => {
  const d = D();
  Object.assign(f, { x: f.pv ? 0 : d.x, y: f.pv ? 0 : d.y, r: 0, sx: 100, sy: 100, kx: 0, ky: 0, p: 0 });
  delete f.ax; delete f.ay;
});
const dupLayer = () => {
  const l = layers[sel];
  if (!l || l.ed) return;
  snap(0);
  const c = JSON.parse(JSON.stringify(l));
  c.id = nextLayerId++;
  c.n = l.n + ' ' + tr('copy');
  layers.splice(sel + 1, 0, c);
  sel = sel + 1;
  ui();
  toast('Layer duplicated');
};
const copyPose = () => {
  const l = layers[sel];
  if (!l) return;
  poseClip = { ...pose(l) };
  delete poseClip.nk;
  if ($('#bpaste')) $('#bpaste').disabled = false;
  toast('Pose copied');
};
const pastePose = () => {
  if (!poseClip) return toast('No pose copied');
  withSel(f => { Object.assign(f, { ...poseClip }); });
  toast('Pose pasted');
};

if ($('#a-fliph')) $('#a-fliph').onclick = flipH;
if ($('#a-flipv')) $('#a-flipv').onclick = flipV;
if ($('#a-ctr')) $('#a-ctr').onclick = centerSel;
if ($('#a-rst')) $('#a-rst').onclick = resetSel;
if ($('#a-cpp')) $('#a-cpp').onclick = copyPose;
if ($('#a-psp')) $('#a-psp').onclick = pastePose;
if ($('#bcopy')) $('#bcopy').onclick = copyPose;
if ($('#bpaste')) $('#bpaste').onclick = pastePose;
if ($('#bfit')) $('#bfit').onclick = resetZoom;
if ($('#sb-fliph')) $('#sb-fliph').onclick = flipH;
if ($('#sb-flipv')) $('#sb-flipv').onclick = flipV;
if ($('#sb-adj')) $('#sb-adj').onclick = () => openInsp('adj');
if ($('#sb-del')) $('#sb-del').onclick = delAll;
if ($('#sb-unlock')) $('#sb-unlock').onclick = () => {
  const l = layers[sel];
  if (!l) return;
  l.lk = 0;
  dirty++; scheduleSave();
  ui();
};

$$('#tt button').forEach(b => {
  b.onclick = () => {
    tool = b.dataset.t;
    if (window.__SMM_SEL && window.__SMM_SEL.active) window.__SMM_SEL.set(0);
    if (window.CAM && window.CAM.on && window.__SMM_CAM) window.__SMM_CAM.set(0);
    syncRail();
    ui();
  };
});

// Floating tool dock & inspector tabs
$$('#tdock button[data-rt]').forEach(b => {
  b.onclick = () => setRailTool(b.dataset.rt, { toggle: b.dataset.rt === 'sel' });
});
$$('.itabs button[data-it]').forEach(b => {
  b.onclick = () => { inspTab = b.dataset.it; syncPanels(); };
});

function syncLayerOpBadge(li) {
  const l = layers[li];
  if (!l) return;
  const el = document.querySelector(`#ll .lr-op[data-op="${li}"]`);
  const f = fp(l, cur);
  const v = l.vis && f.v !== 0;
  if (el) {
    el.textContent = v ? Math.round(fxd(f, 'op')) + '%' : tr('Hidden');
    el.classList.toggle('off', !v);
  }
}

// Parameter & FX slider wiring
$('#params').onpointerdown = e => { if (e.target.dataset.k && layers[sel]) snap(); };
$('#params').oninput = e => {
  const k = e.target.dataset.k;
  if (!k || e.target.value === '' || !layers[sel]) return;
  const l = layers[sel], f = fp(l, cur), s = syms[l.s];
  if ((k === 'pvx' || k === 'pvy') && s) {
    const val = (+e.target.value || 0) / 100;
    setAnchor(f, s, k === 'pvx' ? val : axOf(f), k === 'pvy' ? val : ayOf(f));
    showHud(`${tr('pivot')} x:${R(f.x)} y:${R(f.y)}`, 1100);
  } else {
    f[k] = e.target.type === 'color' ? e.target.value : +e.target.value;
    if (k === 'op') syncLayerOpBadge(sel);
    if (k === 'r') showHud(`${R(f.r)}°`, 900);
    else if (k === 'x' || k === 'y') showHud(`x:${R(f.x)} y:${R(f.y)}`, 900);
    else if (k === 'sx' || k === 'sy') showHud(`${R(Math.abs(f.sx))}% × ${R(Math.abs(f.sy))}%`, 900);
  }
  draw();
  sync();
};
$('#params').onclick = e => {
  const l = layers[sel];
  if (!l) return;
  const pvAct = e.target.closest('[data-piv]');
  if (pvAct && syms[l.s]) {
    const s = syms[l.s];
    if (pvAct.dataset.piv === 'ctr') {
      snap();
      setAnchor(fp(l, cur), s, 0.5, 0.5);
      showHud(tr('pivot centered'), 1100);
      draw(); sync();
    } else if (pvAct.dataset.piv === 'all') {
      const cf = fp(l, cur), ax = axOf(cf), ay = ayOf(cf);
      snap(0);
      l.f.forEach(fk_ => { if (!fk_.nk) setAnchor(fk_, s, ax, ay); });
      draw(); sync();
      toast('Pivot applied to all frames');
    }
    return;
  }
  const al = e.target.dataset.all;
  if (al) {
    const v = fp(l, cur)[al] || null;
    snap(0);
    if (al === 'pv') { for (let i = 0; i < frames; i++) if (i !== cur) reparent(l, i, v); }
    else l.f.forEach(f => { f.cl = v; });
    ui();
    return;
  }
  const k = e.target.dataset.r;
  if (k) {
    snap();
    if ((k === 'pvx' || k === 'pvy') && syms[l.s]) {
      const f = fp(l, cur);
      setAnchor(f, syms[l.s], k === 'pvx' ? 0.5 : axOf(f), k === 'pvy' ? 0.5 : ayOf(f));
    } else {
      fp(l, cur)[k] = D()[k];
      if (k === 'op') syncLayerOpBadge(sel);
    }
    draw();
    sync();
  }
};
$('#params').onchange = e => {
  const t = e.target;
  if (!t.dataset.lk || !layers[sel]) return;
  const l = layers[sel], v = t.value ? +t.value : null;
  snap(0);
  if (t.dataset.lk === 'pv') reparent(l, cur, v);
  else fp(l, cur).cl = v;
  ui();
};
['oninput', 'onpointerdown', 'onclick', 'onchange'].forEach(h => { $('#fxrows')[h] = $('#params')[h]; });

function renderFxPresets() {
  const el = $('#fxpre');
  if (!el) return;
  el.innerHTML = FX_PRESETS.map((p, i) => `<button data-fxp="${i}">${esc(tr(p.n))}</button>`).join('');
}
renderFxPresets();
$('#fxpre').onclick = e => {
  const b = e.target.closest('[data-fxp]');
  if (!b || !layers[sel]) return;
  snap();
  Object.assign(fp(layers[sel], cur), FX_PRESETS[+b.dataset.fxp].v);
  sync();
  draw();
};
$('#fxrst').onclick = () => {
  if (!layers[sel]) return;
  snap();
  Object.assign(fp(layers[sel], cur), FXD);
  sync();
  draw();
};

// Tween selector & visual SVG curve presets
function renderTweenPresets() {
  const g = $('#twgrid');
  if (g) {
    g.innerHTML = TW_PRESETS.map(p =>
      `<button class="twb" data-tw="${p.v}"><svg viewBox="0 0 34 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${p.d}"/></svg><span>${esc(tr(p.n))}</span></button>`
    ).join('');
  }
  const ez = $('#ez');
  if (ez) {
    const prev = ez.value;
    ez.innerHTML = `<option value="">${esc(tr('No tween'))}</option>` + Object.keys(EZB).map(t => {
      const T = t[0].toUpperCase() + t.slice(1);
      return `<optgroup label="${T}">` + ['in', 'out', 'inout', 'outin']
        .map(m => `<option value="${t}:${m}">${T} ${{ in: 'In', out: 'Out', inout: 'InOut', outin: 'OutIn' }[m]}</option>`).join('') + '</optgroup>';
    }).join('');
    ez.value = prev;
  }
}
renderTweenPresets();
$('#twgrid').onclick = e => {
  const b = e.target.closest('[data-tw]');
  if (!b) return;
  if (!layers.length) return toast('Add a part first');
  snap(0);
  fk[cur] = b.dataset.tw || 0;
  if (fk[cur] && cur >= frames - 1) toast('Add another frame after this to see motion');
  ui();
};
$('#ez').onchange = e => {
  if (!layers.length) return;
  snap(0);
  fk[cur] = e.target.value || 0;
  if (fk[cur] && cur >= frames - 1) toast('Tween needs a frame after this one');
  ui();
};

// Layer list & buttons
function press(q, sel_, tap, hold) {
  const b = $(q);
  if (!b) return;
  let t, h = 0, sx = 0, sy = 0;
  b.addEventListener('pointerdown', e => {
    const el = e.target.closest(sel_);
    if (!el) return;
    h = 0; sx = e.clientX; sy = e.clientY;
    clearTimeout(t);
    t = setTimeout(() => { h = 1; hold(el); }, 550);
  });
  b.addEventListener('pointermove', e => {
    if (Math.abs(e.clientX - sx) > 8 || Math.abs(e.clientY - sy) > 8) {
      clearTimeout(t);
      if (!h) h = 2;
    }
  });
  b.addEventListener('pointerup', e => {
    clearTimeout(t);
    const el = e.target.closest(sel_);
    if (el && !h) tap(el);
    h = 0;
  });
  ['pointercancel', 'pointerleave'].forEach(n => b.addEventListener(n, () => clearTimeout(t)));
}

function delHere() {
  const l = layers[sel];
  if (!l) return;
  if (l.ed) return toast('This is the symbol layer currently being edited');
  snap(0);
  fp(l, cur).v = 0;
  if (l.f.every(f => f.v === 0)) {
    layers.splice(sel, 1);
    sel = Math.min(sel, layers.length - 1);
    toast('Layer removed');
  } else {
    toast('Hidden on this frame only');
  }
  ui();
}
function delAll() {
  if (sel < 0 || !layers[sel]) return;
  if (layers[sel].ed) return toast('This is the symbol layer currently being edited');
  snap(0);
  layers.splice(sel, 1);
  sel = Math.min(sel, layers.length - 1);
  if (sel < 0) cur = 0;
  ui();
  toast('Layer deleted');
}

// Layers sheet interactions: drag-to-reorder, opacity scrub / vis tap, select, detail
(() => {
  const ll = $('#ll');
  if (!ll) return;
  let ldg = null;
  let opdg = null;

  const clearDrop = () => ll.querySelectorAll('.lr-drop-above,.lr-drop-below').forEach(r => {
    r.classList.remove('lr-drop-above', 'lr-drop-below');
  });

  ll.addEventListener('pointerdown', e => {
    const dragBtn = e.target.closest('.lr-drag[data-drag]');
    if (dragBtn) {
      e.preventDefault();
      e.stopPropagation();
      const li = +dragBtn.dataset.drag;
      const row = dragBtn.closest('.lr');
      const rows = [...ll.querySelectorAll('.lr[data-l]')];
      const fromDom = rows.indexOf(row);
      if (fromDom < 0) return;
      row.classList.add('dragging');
      ldg = { pid: e.pointerId, li, fromDom, toDom: fromDom, row };
      try { dragBtn.setPointerCapture(e.pointerId); } catch (_) {}
      return;
    }
    const opBtn = e.target.closest('.lr-op[data-op]');
    if (opBtn) {
      e.stopPropagation();
      const li = +opBtn.dataset.op;
      const l = layers[li];
      if (!l) return;
      const startOp = fxd(pose(l), 'op');
      opdg = { pid: e.pointerId, li, el: opBtn, sx: e.clientX, sy: e.clientY, startOp, scrubbed: false, held: false, t: 0 };
      opdg.t = setTimeout(() => {
        if (!opdg || opdg.scrubbed) return;
        opdg = null;
        snap(0);
        l.vis = l.vis ? 0 : 1;
        ui();
        toast(l.vis ? 'Layer visible' : 'Layer hidden on all frames');
      }, 520);
      try { opBtn.setPointerCapture(e.pointerId); } catch (_) {}
    }
  });

  ll.addEventListener('pointermove', e => {
    if (ldg && e.pointerId === ldg.pid) {
      const rows = [...ll.querySelectorAll('.lr[data-l]')];
      clearDrop();
      let target = rows.length;
      for (let i = 0; i < rows.length; i++) {
        const r = rows[i].getBoundingClientRect();
        if (e.clientY < r.top + r.height / 2) { target = i; break; }
      }
      ldg.toDom = target;
      if (target < rows.length) rows[target].classList.add('lr-drop-above');
      else if (rows.length) rows[rows.length - 1].classList.add('lr-drop-below');
      return;
    }
    if (opdg && e.pointerId === opdg.pid && !opdg.held) {
      const dx = e.clientX - opdg.sx, dy = e.clientY - opdg.sy;
      if (!opdg.scrubbed && Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        clearTimeout(opdg.t);
        opdg.held = true;
        return;
      }
      if (!opdg.scrubbed && Math.abs(dx) >= 6) {
        clearTimeout(opdg.t);
        opdg.scrubbed = true;
        sel = opdg.li;
        snap();
        const l = layers[opdg.li];
        if (l) { l.vis = 1; fp(l, cur).v = 1; }
      }
      if (opdg.scrubbed) {
        const l = layers[opdg.li];
        if (!l) return;
        const val = Math.max(0, Math.min(100, Math.round(opdg.startOp + dx * 0.6)));
        fp(l, cur).op = val;
        opdg.el.textContent = val + '%';
        opdg.el.classList.remove('off');
        const row = opdg.el.closest('.lr');
        if (row) row.classList.remove('is-hidden');
        showHud(`${tr('Opacity').toLowerCase()} ${val}%`, 600);
        draw();
      }
    }
  });

  const endLL = e => {
    if (ldg && e.pointerId === ldg.pid) {
      const d = ldg; ldg = null;
      clearDrop();
      if (d.row) d.row.classList.remove('dragging');
      if (e.type === 'pointerup' && d.toDom !== d.fromDom && d.toDom !== d.fromDom + 1) {
        const n = layers.length;
        const adjDom = d.toDom > d.fromDom ? d.toDom - 1 : d.toDom;
        const newIdx = Math.max(0, Math.min(n - 1, (n - 1) - adjDom));
        if (newIdx !== d.li) {
          snap(0);
          const selId = layers[sel] ? layers[sel].id : null;
          const [item] = layers.splice(d.li, 1);
          layers.splice(newIdx, 0, item);
          sel = selId != null ? layers.findIndex(q => q.id === selId) : newIdx;
          ui();
        }
      }
      return;
    }
    if (opdg && e.pointerId === opdg.pid) {
      clearTimeout(opdg.t);
      const d = opdg; opdg = null;
      if (d.scrubbed) {
        hideHud(450);
        ui();
      } else if (!d.held && e.type === 'pointerup') {
        const l = layers[d.li];
        if (l) {
          snap(0);
          if (!l.vis) l.vis = 1;
          else { const f = fp(l, cur); f.v = f.v === 0 ? 1 : 0; }
          ui();
        }
      }
    }
  };
  ll.addEventListener('pointerup', endLL);
  ll.addEventListener('pointercancel', endLL);

  ll.addEventListener('click', e => {
    if (e.target.closest('.lr-drag, .lr-op')) return;
    const det = e.target.closest('.lr-more[data-det]');
    if (det) {
      sel = +det.dataset.det;
      ui();
      openInsp('adj');
      return;
    }
    const row = e.target.closest('.lr[data-l]');
    if (row) {
      pick(+row.dataset.l);
      ui();
    }
  });

  ll.addEventListener('dblclick', e => {
    const row = e.target.closest('.lr[data-l]');
    if (!row || e.target.closest('button')) return;
    openRn('lay', +row.dataset.l);
  });
})();

function reparent(l, fr, pvId) {
  const t = ts(fr), s = syms[l.s];
  const f = fp(l, fr);
  const W0 = layerMat(l, t).translate(s.w * axOf(f), s.h * ayOf(f));
  let M = W0;
  if (pvId) {
    const par = layers.find(q => q.id === pvId);
    if (!par || par === l || !syms[par.s]) return;
    const ps = syms[par.s];
    M = layerMat(par, t).translate(ps.w / 2, ps.h / 2).inverse().multiply(W0);
  }
  f.pv = pvId || null;
  f.x = M.e; f.y = M.f;
  f.r = Math.atan2(M.b, M.a) * 180 / Math.PI;
  f.sx = Math.hypot(M.a, M.b) * 100;
  f.sy = (M.a * M.d - M.b * M.c < 0 ? -1 : 1) * Math.hypot(M.c, M.d) * 100;
}

// Frame manipulation
function addF(kind) {
  if (!layers.length) return toast('Import and add a part first');
  snap(0);
  layers.forEach(l => {
    const base = fp(l, cur);
    const nf = { ...base, ...(kind === 2 ? { v: 0 } : {}) };
    delete nf.nk;
    l.f.splice(cur + 1, 0, nf);
    if (l.len != null) l.len++;
  });
  durs.splice(cur + 1, 0, 1);
  fk.splice(cur + 1, 0, 0);
  an = an.map(a => ({ ...a, s: a.s > cur ? a.s + 1 : a.s, e: a.e >= cur ? a.e + 1 : a.e }));
  const L0 = edL();
  if (L0 && syms[L0.s]) {
    const c = syms[L0.s].fr[cur];
    const o = mkc(syms[L0.s].w, syms[L0.s].h);
    if (kind !== 2 && c) o.getContext('2d').drawImage(c, 0, 0);
    syms[L0.s].fr.splice(cur + 1, 0, o);
  }
  frames++;
  cur++;
  ui();
}
function delFrame(i) {
  if (frames < 2) return toast('Keep at least 1 frame');
  snap(0);
  layers.forEach(l => {
    l.f.splice(i, 1);
    if (l.len != null) l.len = Math.max(1, Math.min(l.len, l.f.length));
  });
  durs.splice(i, 1);
  fk.splice(i, 1);
  an = an.map(a => ({ ...a, s: a.s > i ? a.s - 1 : a.s, e: a.e >= i ? a.e - 1 : a.e })).filter(a => a.e >= a.s);
  const L0 = edL();
  if (L0 && syms[L0.s]) syms[L0.s].fr.splice(i, 1);
  frames--;
  cur = Math.min(cur, frames - 1);
  ui();
  toast('Frame deleted');
}
const dd = d => {
  if (!layers.length) return;
  snap(0);
  durs[cur] = Math.max(1, Math.min(60, (durs[cur] || 1) + d));
  ui();
};
const go = d => {
  const n = Math.max(0, Math.min(frames - 1, cur + d));
  if (n !== cur) {
    cur = n; ui();
  }
};
const mv = d => {
  const j = cur + d;
  if (j < 0 || j >= frames) return;
  snap(0);
  layers.forEach(l => { [l.f[cur], l.f[j]] = [l.f[j], l.f[cur]]; });
  [durs[cur], durs[j]] = [durs[j], durs[cur]];
  [fk[cur], fk[j]] = [fk[j], fk[cur]];
  const L0 = edL();
  if (L0 && syms[L0.s]) [syms[L0.s].fr[cur], syms[L0.s].fr[j]] = [syms[L0.s].fr[j], syms[L0.s].fr[cur]];
  cur = j;
  ui();
};
const eye = () => {
  if (!layers[sel]) return;
  snap(0);
  const f = fp(layers[sel], cur);
  f.v = f.v === 0 ? 1 : 0;
  ui();
};

if ($('#fprev')) $('#fprev').onclick = () => { stopPlay(); go(-1); };
if ($('#fnext')) $('#fnext').onclick = () => { stopPlay(); go(1); };
$('#af').onclick = () => addFL(0);
$('#ae').onclick = () => addFL(2);
$('#dm').onclick = () => subTick();
$('#dp').onclick = () => addTick();
if ($('#ml')) $('#ml').onclick = () => mv(-1);
if ($('#mr')) $('#mr').onclick = () => mv(1);
function ensureFpsOpt(el, val, withUnit) {
  if (!el) return;
  const v = Math.max(1, Math.min(60, Math.round(+val || 12)));
  if (![...el.options].some(o => +o.value === v)) {
    const opt = document.createElement('option');
    opt.value = String(v);
    opt.textContent = withUnit ? (v + ' fps') : String(v);
    el.appendChild(opt);
  }
  el.value = String(v);
}
if ($('#fpst')) $('#fpst').onchange = e => {
  fps = Math.max(1, Math.min(60, +e.target.value || 12));
  ensureFpsOpt($('#fp'), fps, false);
  if ($('#cinfo')) $('#cinfo').textContent = `${W}×${H} · ${fps} fps`;
  if ($('#set-proj-sub')) $('#set-proj-sub').textContent = `${W}×${H} · ${fps} fps`;
  dirty++; scheduleSave();
  if (playing) { stopPlay(); togglePlay(); }
};

// Inline playback on stage (respects hold durations and tweens)
function stopPlay() {
  if (!playing) return;
  playing = 0;
  document.body.classList.remove('playing');
  clearInterval(playT);
  playT = 0;
  const b = $('#playline');
  if (b) { b.classList.remove('on', 'playing'); b.dataset.ic = 'play'; b.innerHTML = icHTML('play'); }
  if (typeof window.syncPlayhead === 'function') window.syncPlayhead();
  draw();
}
function togglePlay() {
  if (!layers.length) return toast('Import and add a part first');
  if (playing) { stopPlay(); return; }
  playing = 1;
  playTick = t0();
  document.body.classList.add('playing');
  const b = $('#playline');
  if (b) { b.classList.add('on'); b.dataset.ic = 'pause'; b.innerHTML = icHTML('pause'); }
  draw();
  playT = setInterval(() => {
    const T = Math.max(1, tot());
    playTick = (playTick + 1) % T;
    cur = Math.max(0, Math.min(frames - 1, fi(playTick)));
    const fcnt = $('#fcnt');
    if (fcnt) fcnt.textContent = `${cur + 1} / ${frames}`;
    const fpB = $('#fprev'), fnB = $('#fnext');
    if (fpB) fpB.disabled = cur <= 0;
    if (fnB) fnB.disabled = cur >= frames - 1;
    if (typeof window.syncPlayhead === 'function') window.syncPlayhead();
    draw();
  }, Math.max(16, Math.round(1000 / (fps || 12))));
}
$('#playline').onclick = togglePlay;

// Modal preview (renders virtual camera!)
function pshow() {
  const pc = $('#pc');
  const isTr = !!(cfg.bgt || cfg.bgPat === 'transparent');
  pc.classList.toggle('trans', isTr);
  const g = pc.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, W, H);
  render(g, pt, 1);
  $('#sc').value = pt;
  $('#pp').innerHTML = icHTML(pp ? 'pause' : 'play');
  $('#pnum').textContent = `${pt + 1} / ${pr[1] + 1}`;
}
function ptick() {
  clearInterval(ptm);
  ptm = 0;
  if (pp && pr[1] > pr[0]) {
    ptm = setInterval(() => {
      pt = pt >= pr[1] ? pr[0] : pt + 1;
      pshow();
    }, Math.max(16, Math.round(1000 / (pr[2] || fps))));
  }
}
$('#pl').onclick = () => {
  if (!layers.length) return toast('Place at least one part on the stage');
  stopPlay();
  pr = [0, tot() - 1, 0];
  pt = 0; pp = 1;
  $('#sc').min = 0; $('#sc').max = Math.max(0, tot() - 1);
  ensureFpsOpt($('#fp'), fps, false);
  $('#prev').classList.remove('off');
  ptick();
  pshow();
};
$('#pp').onclick = () => { pp ^= 1; ptick(); pshow(); };
$('#sc').oninput = e => { pp = 0; ptick(); pt = +e.target.value; pshow(); };
$('#fp').onchange = e => {
  fps = Math.max(1, Math.min(60, +e.target.value || 12));
  ensureFpsOpt($('#fpst'), fps, true);
  if ($('#cinfo')) $('#cinfo').textContent = `${W}×${H} · ${fps} fps`;
  if ($('#set-proj-sub')) $('#set-proj-sub').textContent = `${W}×${H} · ${fps} fps`;
  dirty++; scheduleSave();
  ptick();
};
$('#pcl').onclick = () => { $('#prev').classList.add('off'); clearInterval(ptm); ptm = 0; };

// Topbar quick toggles & popovers
function openOnionPop(anchor) {
  const pop = $('#onionpop');
  if (!pop) return;
  closePopovers();
  if ($('#onp')) $('#onp').value = cfg.onp == null ? 2 : cfg.onp;
  if ($('#onf')) $('#onf').value = cfg.onf == null ? 1 : cfg.onf;
  if ($('#onop')) $('#onop').value = cfg.onop == null ? 40 : cfg.onop;
  if ($('#oncol')) $('#oncol').checked = cfg.oncol !== 0;
  placePopover(pop, anchor || $('#bonion') || $('#bmore'), false);
}
const bonion = $('#bonion');
if (bonion) {
  let lpT = 0, lpFired = false;
  bonion.onclick = () => {
    if (lpFired) { lpFired = false; return; }
    onion ^= 1;
    bonion.classList.toggle('on', !!onion);
    draw();
  };
  bonion.oncontextmenu = e => { e.preventDefault(); openOnionPop(bonion); };
  bonion.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'touch') return;
    lpFired = false;
    lpT = setTimeout(() => { lpFired = true; openOnionPop(bonion); }, 420);
  });
  bonion.addEventListener('pointerup', () => clearTimeout(lpT));
  bonion.addEventListener('pointercancel', () => clearTimeout(lpT));
  bonion.addEventListener('pointerleave', () => clearTimeout(lpT));
}
if ($('#bonionc')) $('#bonionc').onclick = () => {
  $('#set').classList.add('off');
  if (document.body.classList.contains('hub-open')) return toast('Open a project to adjust onion skin');
  openOnionPop($('#bonion'));
};
$('#onp').oninput = e => { cfg.onp = Math.max(0, Math.min(10, +e.target.value || 0)); saveCfg(); draw(); };
$('#onf').oninput = e => { cfg.onf = Math.max(0, Math.min(10, +e.target.value || 0)); saveCfg(); draw(); };
$('#onop').oninput = e => { cfg.onop = Math.max(10, Math.min(80, +e.target.value || 40)); saveCfg(); draw(); };
if ($('#oncol')) $('#oncol').onchange = e => { cfg.oncol = e.target.checked ? 1 : 0; saveCfg(); draw(); };

function openMorePop(anchor) {
  const pop = $('#morepop');
  if (!pop) return;
  if (!pop.classList.contains('off')) { pop.classList.add('off'); syncMoreBtn(); return; }
  closePopovers();
  const isSheet = cfg.tlMode === 'sheet';
  const items = [
    ['projcfg', 'Project settings', false],
    ['exp', 'Export', false],
    ['sep'],
    ['onionc', 'Onion skin settings', false],
    ['grid', 'Guide grid', !!cfg.grid],
    ['snap', 'Guides & snapping', !!cfg.snap],
    ['bga', 'Striped background', cfg.bgAnim !== 0],
    ['sep'],
    ['grp', 'Animations (groups)', false],
    ['tlm', isSheet ? 'Frame card timeline' : 'Layer sheet timeline', false],
    ['prev', 'Camera preview', false],
    ['mus', 'Music playlist', !!(window.__SMM_MUS_PLAYING && window.__SMM_MUS_PLAYING())],
    ['view', 'View mode', false],
    ['sep'],
    ['save', 'Save project', false],
    ['backup', 'Export backup (.json)', false],
    ['open', 'Open file (.json)', false],
    ['imp', 'Import spritemap', false],
    ['sep'],
    ['set', 'App settings', false],
    ['hub', 'Back to projects', false],
  ];
  pop.innerHTML = items.map(it => it[0] === 'sep'
    ? '<div class="pop-sep"></div>'
    : `<button class="pmi" data-ma="${it[0]}">${it[2] ? '✓ ' : ''}${esc(tr(it[1]))}</button>`
  ).join('');
  placePopover(pop, anchor || $('#bmore'), false);
  syncMoreBtn();
}
if ($('#bmore')) {
  $('#bmore').onclick = e => {
    e.stopPropagation();
    openMorePop(e.currentTarget);
  };
}
if ($('#morepop')) {
  $('#morepop').onclick = async e => {
    const b = e.target.closest('[data-ma]');
    if (!b) return;
    const a = b.dataset.ma;
    closePopovers();
    if (a === 'exp') openExport();
    else if (a === 'projcfg') openNp('resize');
    else if (a === 'onionc') openOnionPop($('#bonion'));
    else if (a === 'grid') { cfg.grid = cfg.grid ? 0 : 1; applyCfg(); }
    else if (a === 'snap') { cfg.snap = cfg.snap ? 0 : 1; applyCfg(); }
    else if (a === 'bga') { cfg.bgAnim = cfg.bgAnim === 0 ? 1 : 0; applyCfg(); syncCfg(); }
    else if (a === 'grp') openGrp();
    else if (a === 'tlm') setTlMode(cfg.tlMode === 'sheet' ? 'cards' : 'sheet');
    else if (a === 'prev') { if ($('#pl')) $('#pl').click(); }
    else if (a === 'mus') { if (typeof window.openMusicModal === 'function') window.openMusicModal(); }
    else if (a === 'view') vmSet(1);
    else if (a === 'save') saveProj(false);
    else if (a === 'backup') saveProj(true);
    else if (a === 'open') $('#fpj').click();
    else if (a === 'imp') $('#fsm').click();
    else if (a === 'hub') {
      if (typeof window.openHub === 'function') {
        stopPlay();
        if (!E && (layers.length || syms.length || currentProjId) && typeof window.pjPut === 'function') {
          await window.pjPut(true);
        }
        window.openHub();
      }
    }
    else if (a === 'set') { syncCfg(); $('#set').classList.remove('off'); }
  };
}

$('#pname').oninput = e => {
  cfg.pn = e.target.value;
  const pn2 = $('#projectName');
  if (pn2) pn2.value = cfg.pn;
  dirty++; scheduleSave();
  saveCfg();
};
if ($('#cinfo')) $('#cinfo').onclick = () => openNp('resize');

// Export modal + live preview + codecs
const bboxT=(c,thr)=>{const w=c.width,h=c.height;if(!w||!h)return null;const d=c.getContext('2d').getImageData(0,0,w,h).data;let a=w,b=h,e=-1,f=-1;for(let y=0;y<h;y++){const r=y*w*4;for(let x=0;x<w;x++)if(d[r+x*4+3]>thr){if(x<a)a=x;if(x>e)e=x;if(y<b)b=y;if(y>f)f=y}}return e<0?null:[a,b,e+1,f+1]};
function hashC(c,q){const w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data;let h1=2166136261,h2=5381;for(let i=0;i<d.length;i+=4){let a=d[i+3],r=0,g=0,b=0;if(a){r=d[i];g=d[i+1];b=d[i+2];if(q){r>>=3;g>>=3;b>>=3;a>>=3}}else a=0;h1=Math.imul(h1^r,16777619);h1=Math.imul(h1^g,16777619);h1=Math.imul(h1^b,16777619);h1=Math.imul(h1^a,16777619);h2=((h2<<5)+h2+r*31+g*17+b*7+a)|0}return w+'x'+h+':'+(h1>>>0)+':'+(h2>>>0)}
function packBest(items,gap){if(!items.length)return{w:1,h:1};const ord=items.map((_,i)=>i).sort((a,b)=>items[b].c.height-items[a].c.height||items[b].c.width-items[a].c.width),mw=Math.max(...items.map(t=>t.c.width)),area=items.reduce((a,t)=>a+(t.c.width+gap)*(t.c.height+gap),0),step=Math.max(8,Math.round(mw/16));
const shelf=Wd=>{const pos=[];let x=0,y=0,rh=0,uw=0;for(const i of ord){const c=items[i].c;if(x>0&&x+c.width>Wd){x=0;y+=rh+gap;rh=0}pos[i]=[x,y];x+=c.width+gap;rh=Math.max(rh,c.height);uw=Math.max(uw,x-gap)}return{pos,w:uw,h:y+rh}};
let best=null;for(let Wd=mw;Wd<=Math.max(mw,8192);Wd+=step){const r=shelf(Wd);if(!best||r.w*r.h<best.w*best.h||(r.w*r.h==best.w*best.h&&Math.max(r.w,r.h)<Math.max(best.w,best.h)))best=r;if(Wd>Math.sqrt(area)*2.5+mw)break}
best.pos.forEach((p,i)=>{items[i].x=p[0];items[i].y=p[1]});return{w:best.w,h:best.h}}
const XQ={q:1,ip:'high',aa:1,ob:1};
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
function applySmooth(g,ip=XQ.ip){if(!g)return;if(ip==='nn')g.imageSmoothingEnabled=false;else{g.imageSmoothingEnabled=true;g.imageSmoothingQuality=ip==='bil'?'low':ip==='bic'?'medium':'high'}}
function exportDims(even=false){const q=Math.max(0.25,Math.min(4,+XQ.q||1)),maxSide=8192;let ow=Math.max(1,Math.round(W*q)),oh=Math.max(1,Math.round(H*q));if(Math.max(ow,oh)>maxSide){const s=maxSide/Math.max(ow,oh);ow=Math.max(1,Math.round(ow*s));oh=Math.max(1,Math.round(oh*s))}if(even){ow=Math.max(2,Math.round(ow/2)*2);oh=Math.max(2,Math.round(oh/2)*2)}return{ow,oh}}
function makeExportRenderer(ow,oh,maxSsCap=6){const wantAa=XQ.ip==='nn'?1:Math.max(1,Math.min(maxSsCap,+XQ.aa||1));const aa=Math.max(1,Math.min(wantAa,Math.floor(4096/Math.max(ow,oh,1))||1));const rw=ow*aa,rh=oh*aa;const out=mkc(ow,oh),og=out.getContext('2d',{willReadFrequently:true});const hi=aa>1?mkc(rw,rh):null,hg=hi?hi.getContext('2d'):og;const drawFrame=(t,bgMode)=>{const prev=BK;BK={m:new DOMMatrix().scale(rw/W,rh/H),w:rw,h:rh,ip:XQ.ip};try{hg.setTransform(1,0,0,1,0,0);hg.clearRect(0,0,rw,rh);applySmooth(hg);render(hg,t,bgMode)}finally{BK=prev}if(hi){const down=rsz(hi,ow/rw);og.setTransform(1,0,0,1,0,0);og.clearRect(0,0,ow,oh);applySmooth(og);og.drawImage(down,0,0,ow,oh)}return out};return{out,og,ow,oh,aa,drawFrame}}
function rsz(c,f){if(Math.abs(f-1)<1e-4)return c;const w=Math.max(1,Math.round(c.width*f)),h=Math.max(1,Math.round(c.height*f));let o=c;if(XQ.ip!=='nn'){while(f<1&&o.width/2>w&&o.height/2>h){const t=mkc(Math.ceil(o.width/2),Math.ceil(o.height/2)),g=t.getContext('2d');applySmooth(g);g.drawImage(o,0,0,t.width,t.height);o=t}}const r=mkc(w,h),g=r.getContext('2d');applySmooth(g);g.drawImage(o,0,0,w,h);return r}
const am=(r,q)=>{q=q||1;return[1/q,0,0,0,0,1/q,0,0,0,0,1,0,r.ox/q,r.oy/q,0,1]};
class Atl{constructor(eco,nf){this.eco=eco;this.nf=nf;this.items=[];this.map=new Map();this.raw=0;this.emp=0}
add(c,copy,pre){this.raw++;{const f=(this.q||1)/(pre||1);if(Math.abs(f-1)>1e-4){c=rsz(c,f);copy=0}}const b=bboxT(c,this.eco?2:0);if(!b){this.emp++;return null}const w=b[2]-b[0],h=b[3]-b[1];let t=c;if(w!=c.width||h!=c.height||copy){t=document.createElement('canvas');t.width=w;t.height=h;t.getContext('2d').drawImage(c,b[0],b[1],w,h,0,0,w,h)}
const k=hashC(t,false);let i=this.map.get(k);if(i===undefined){i=this.items.length;this.items.push({c:t});this.map.set(k,i)}return{i,N:this.nf(i),ox:b[0],oy:b[1]}}
empty(){let i=this.map.get('empty');if(i===undefined){i=this.items.length;const c=document.createElement('canvas');c.width=1;c.height=1;this.items.push({c});this.map.set('empty',i)}return i}
finish(gap){const r=packBest(this.items,gap),at=document.createElement('canvas');at.width=r.w;at.height=r.h;const g=at.getContext('2d');this.items.forEach(t=>g.drawImage(t.c,t.x,t.y));
return{at,sprites:this.items.map((t,i)=>({SPRITE:{name:this.nf(i),x:t.x,y:t.y,w:t.c.width,h:t.c.height,rotated:false}})),w:r.w,h:r.h,info:`${this.items.length} ${tr('unique sprites')} (${Math.max(0,this.raw-this.emp-this.items.length)} ${tr('reused')}), atlas ${r.w}×${r.h}`}}}
function colorFx(f,onlyAlpha){const r=v=>Math.round(v*1e4)/1e4,op=fxd(f,'op')/100,l=onlyAlpha?0:fxd(f,'lum')/100,ti=onlyAlpha?0:fxd(f,'tint')/100;if(op===1&&!l&&!ti)return null;
if(!l&&!ti)return{M:'CA',AM:r(op)};if(op===1&&!ti)return{M:'CBRT',BRT:r(l)};if(op===1&&!l)return{M:'T',TC:fxd(f,'tc'),TM:r(ti)};
let m=1,o=[0,0,0];if(l>0){m=1-l;o=[255*l,255*l,255*l]}else if(l<0)m=1+l;if(ti){const T=[1,3,5].map(i=>parseInt(fxd(f,'tc').slice(i,i+2),16));m*=1-ti;o=o.map((v,i)=>v*(1-ti)+T[i]*ti)}
return{M:'AD',AM:r(op),AO:0,RM:r(m),GM:r(m),BM:r(m),RO:Math.round(o[0]),GO:Math.round(o[1]),BO:Math.round(o[2])}}
const needBake=f=>f.p||fxd(f,'sat')||fxd(f,'hue')||fxd(f,'ow')||fxd(f,'gb'),fxBake=f=>fxd(f,'sat')||fxd(f,'hue')||fxd(f,'ow')||fxd(f,'gb');
function build(eco){
const vis=layers.filter(l=>l.vis),T=tot(),used=[...new Set(vis.map(l=>l.s))],seen=new Set(),nm={},AT=Object.assign(new Atl(eco,i=>String(i).padStart(4,'0')),{q:XQ.q}),r4=v=>Math.round(v*1e4)/1e4,M3=m=>[m.a,m.b,0,0,m.c,m.d,0,0,0,0,1,0,m.e,m.f,0,1].map(r4),ID=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],pc=new Map(),wp=new Map();
used.forEach(si=>{let n=syms[si].name;while(seen.has(n))n+='_';seen.add(n);nm[si]=n});
const piece=(si,k,p,op)=>{op=op==null?100:op;const key=si+'_'+k+'_'+(p||0)+'_'+op;if(!pc.has(key)){const s=syms[si],A=p?(XQ.ip==='nn'?1:Math.min(6,Math.max(XQ.aa,Math.ceil(XQ.q)))):1,c=mkc(s.w*A,s.h*A),g=c.getContext('2d');applySmooth(g);g.scale(A,A);g.globalAlpha=op/100;body(g,s,p||0,k);pc.set(key,AT.add(c,0,A))}return pc.get(key)};
const wrap=r=>{const w='~'+r.N+'_'+r.ox+'_'+r.oy;if(!wp.has(w))wp.set(w,{SN:w,TL:{L:[{LN:'Layer_1',FR:[{I:0,DU:1,E:[{ASI:{N:r.N,M3D:am(r,AT.q)}}]}]}]}});return w};
const clip=(l,t)=>{const mask=layers.find(q=>q.id===pose(l,t).cl),tmp=document.createElement('canvas'),mc=document.createElement('canvas');const rawA=XQ.ip==='nn'?Math.max(1,Math.ceil(XQ.q)):Math.max(XQ.aa,XQ.q),A=Math.max(1,Math.min(4,rawA,4096/Math.max(W,H,1))),bw=Math.max(1,Math.round(W*A)),bh=Math.max(1,Math.round(H*A)),oB=BK;BK={m:new DOMMatrix().scale(bw/W,bh/H),w:bw,h:bh,ip:XQ.ip};tmp.width=mc.width=bw;tmp.height=mc.height=bh;const tc=tmp.getContext('2d'),mctx=mc.getContext('2d');applySmooth(tc);applySmooth(mctx);try{paintLayer(tc,l,t);if(mask)paintLayer(mctx,mask,t)}finally{BK=oB}tc.globalCompositeOperation='destination-in';tc.setTransform(1,0,0,1,0,0);tc.drawImage(mc,0,0);tc.globalCompositeOperation='source-over';return AT.add(tmp,0,bw/W)};
const SDp=used.map(si=>({SN:nm[si],TL:{L:[{LN:'Layer_1',FR:syms[si].fr.map((_,k)=>{const r=piece(si,k,0);return{I:k,DU:1,E:r?[{ASI:{N:r.N,M3D:am(r,AT.q)}}]:[]}})}]}}));
const inst=(sn,m,ff,lp,C)=>({SI:{SN:sn,IN:'',ST:'G',FF:ff,LP:lp,TRP:{x:0,y:0},M3D:M3(m),...(C?{C}:{})}});
const el=(l,t)=>{const f=pose(l,t),k=sk(l,t),m=layerMat(l,t),nk=syms[l.s].fr.length;if(f.v===0)return{E:[],key:'h'};
if(f.cl){const r=clip(l,t);if(!r)return{E:[],key:'h'};const q=am(r,AT.q).map(r4);return{E:[{ASI:{N:r.N,M3D:q}}],key:JSON.stringify([r.N,q])}}
const OB=XQ.ob&&fxd(f,'op')<100&&!fxd(f,'lum')&&!fxd(f,'tint');if(needBake(f)||OB){let r,m2=m;if(fxBake(f)){const e=fxGet(syms[l.s],k,OB?f:{...f,op:100});r=AT.add(e.c);m2=m.translate(-e.pad,-e.pad)}else r=piece(l.s,k,f.p,OB?fxd(f,'op'):100);if(!r)return{E:[],key:'h'};
 const C=colorFx(OB?{...f,op:100}:f,true),w=wrap(r);return{E:[inst(w,m2,0,'LP',C)],key:JSON.stringify([w,M3(m2),C])}}
const C=colorFx(f);return{E:[inst(nm[l.s],m,nk>1?k:0,l.lp||'LP',C)],key:JSON.stringify([nm[l.s],M3(m),l.lp=='SF'?k:0,C])}};
const L=[...vis].reverse().map(l=>{const FR=[];for(let t=0;t<T;t++){const{E,key}=el(l,t),z=FR[FR.length-1];if(z&&z.key==key)z.DU++;else FR.push({I:t,DU:1,E,key})}return{LN:l.n,FR:FR.map(({key,...r})=>r)}});
const R=AT.finish(eco?1:2),S={ATLAS:{SPRITES:R.sprites},meta:{app:'Toon Forge',version:'2.4',image:'spritemap1.png',format:'RGBA8888',size:{w:R.w,h:R.h},resolution:'1'}},root=nmz()+' ALL ANIMS';
const A={AN:{N:nmz(),STI:{SI:{SN:root,IN:'',ST:'G',FF:0,LP:'PO',TRP:{x:0,y:0},M3D:ID}},SN:root,TL:{L:[...(an.length?[{LN:'Labels',FR:an.map(a=>({N:a.n,I:ts(a.s),DU:ts(a.e+1)-ts(a.s),E:[]}))}]:[]),...L]}},SD:{S:[...SDp,...wp.values()]},MD:{FRT:fps,W,H}};
return{at:R.at,S,A,T,info:R.info}}

async function sheet(eco){const key='s_'+(eco?'e':'n')+'_'+XQ.q+'_'+XQ.ip+'_'+XQ.aa;if(ex[key])return ex[key];const T=tot(),{ow,oh}=exportDims(false),er=makeExportRenderer(ow,oh);let B=null;
for(let t=0;t<T;t++){er.drawFrame(t,0);const b=bbox(er.out);if(b)B=B?[Math.min(B[0],b[0]),Math.min(B[1],b[1]),Math.max(B[2],b[2]),Math.max(B[3],b[3])]:b;if(t%4===3)await new Promise(r=>setTimeout(r,0))}
B=B||[0,0,ow,oh];const fw=Math.max(1,B[2]-B[0]),fh=Math.max(1,B[3]-B[1]),AT=new Atl(eco,i=>String(i)),cf=mkc(fw,fh),x=cf.getContext('2d'),per=[];
for(let t=0;t<T;t++){er.drawFrame(t,0);x.clearRect(0,0,fw,fh);x.drawImage(er.out,B[0],B[1],fw,fh,0,0,fw,fh);const r=AT.add(cf,true);per.push(r?{i:r.i,ox:r.ox,oy:r.oy}:{i:AT.empty(),ox:0,oy:0});if(t%4===3)await new Promise(r=>setTimeout(r,0))}
const R=AT.finish(eco?1:2),fr=per.map(q=>{const it=AT.items[q.i];return{x:it.x,y:it.y,w:it.c.width,h:it.c.height,fx:-q.ox,fy:-q.oy,fw,fh}}),n=nmz(),
json={meta:{app:'Toon Forge',image:n+'_sheet.png',size:{w:R.w,h:R.h},frame:{w:fw,h:fh},fps,frames:T},frames:fr,animations:Object.fromEntries(an.map(q=>[q.n,{from:ts(q.s),to:ts(q.e+1)-1,fps:q.fps}]))};
return ex[key]={png:await new Promise(r=>R.at.toBlob(r)),json,canvas:R.at,frames:fr,w:fw,h:fh,info:`${T} ${tr('frames')}, ${fw}×${fh} px, ${AT.items.length} ${tr('unique')}, atlas ${R.w}×${R.h}`}}
function xmlSheet(sh,name){const z=sh.json,animations=z.animations||{},names=[];for(let i=0;i<z.frames.length;i++){let anm='idle',idx=i;for(const [n,a] of Object.entries(animations)){if(i>=a.from&&i<=a.to){anm=n;idx=i-a.from;break}}names.push({name:anm+String(idx).padStart(4,'0'),...z.frames[i]})}const escx=v=>String(v).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');return '<?xml version="1.0" encoding="UTF-8"?>\n<TextureAtlas imagePath="'+escx(name)+'.png" width="'+sh.canvas.width+'" height="'+sh.canvas.height+'">\n'+names.map(f=>'  <SubTexture name="'+escx(f.name)+'" x="'+f.x+'" y="'+f.y+'" width="'+f.w+'" height="'+f.h+'" frameX="'+(f.fx||0)+'" frameY="'+(f.fy||0)+'" frameWidth="'+(f.fw||f.w)+'" frameHeight="'+(f.fh||f.h)+'"/>').join('\n')+'\n</TextureAtlas>\n'}
function crc32(bytes){let c=0xffffffff;for(const b of bytes){c^=b;for(let k=0;k<8;k++)c=(c>>>1)^((c&1)?0xedb88320:0)}return(c^0xffffffff)>>>0}
function zipStore(files){const enc=new TextEncoder(),locals=[],centrals=[];let offset=0;for(const file of files){const name=enc.encode(file.name),data=typeof file.data==='string'?enc.encode(file.data):(file.data instanceof Uint8Array?file.data:new Uint8Array(file.data)),crc=crc32(data),lh=new Uint8Array(30+name.length),lv=new DataView(lh.buffer);lv.setUint32(0,0x04034b50,true);lv.setUint16(4,20,true);lv.setUint16(6,0x0800,true);lv.setUint16(8,0,true);lv.setUint32(14,crc,true);lv.setUint32(18,data.length,true);lv.setUint32(22,data.length,true);lv.setUint16(26,name.length,true);lh.set(name,30);locals.push(lh,data);const ch=new Uint8Array(46+name.length),cv=new DataView(ch.buffer);cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0x0800,true);cv.setUint16(10,0,true);cv.setUint32(16,crc,true);cv.setUint32(20,data.length,true);cv.setUint32(24,data.length,true);cv.setUint16(28,name.length,true);cv.setUint32(42,offset,true);ch.set(name,46);centrals.push(ch);offset+=lh.length+data.length}const centralSize=centrals.reduce((a,b)=>a+b.length,0),end=new Uint8Array(22),ev=new DataView(end.buffer);ev.setUint32(0,0x06054b50,true);ev.setUint16(8,files.length,true);ev.setUint16(10,files.length,true);ev.setUint32(12,centralSize,true);ev.setUint32(16,offset,true);return new Blob([...locals,...centrals,end],{type:'application/zip'})}
function lzw(px,min){const CL=1<<min,EOI=CL+1,o=[];let size=min+1,nxt=EOI+1,d=new Map(),acc=0,nb=0;
const put=c=>{acc|=c<<nb;nb+=size;while(nb>=8){o.push(acc&255);acc>>=8;nb-=8}};put(CL);let k=px[0];
for(let i=1;i<px.length;i++){const c=px[i],key=k<<8|c,v=d.get(key);if(v!==undefined){k=v;continue}put(k);
if(nxt==4096){put(CL);d.clear();nxt=EOI+1;size=min+1}else{if(nxt>=(1<<size))size++;d.set(key,nxt++)}k=c}
put(k);put(EOI);if(nb>0)o.push(acc&255);return o}
function gif(fr,w,h,dl,isTr,pal){const o=[],p16=n=>o.push(n&255,n>>8&255),ch=t=>[...t].map(c=>c.charCodeAt(0));o.push(...ch('GIF89a'));p16(w);p16(h);o.push(0xF7,0,0);
for(let i=0;i<256;i++){const c=pal[i]||[0,0,0];o.push(c[0],c[1],c[2])}
o.push(0x21,0xFF,11,...ch('NETSCAPE2.0'),3,1,0,0,0);
fr.forEach((px,ix)=>{o.push(0x21,0xF9,4,isTr?9:4);p16(Array.isArray(dl)?dl[ix]:dl);o.push(255,0,0x2C);p16(0);p16(0);p16(w);p16(h);o.push(0,8);const d=lzw(px,8);for(let i=0;i<d.length;i+=255){const n=Math.min(255,d.length-i);o.push(n);for(let j=0;j<n;j++)o.push(d[i+j])}o.push(0)});o.push(0x3B);return Uint8Array.from(o)}
function medianCut(hist,n){let boxes=[[...hist.values()]];
while(boxes.length<n){let bi=-1,bs=0,ch=0;for(let i=0;i<boxes.length;i++){const b=boxes[i];if(b.length<2)continue;const mn=[255,255,255],mx=[0,0,0];let cnt=0;for(const e of b){cnt+=e.c;const v=[e.r/e.c,e.g/e.c,e.b/e.c];for(let k=0;k<3;k++){if(v[k]<mn[k])mn[k]=v[k];if(v[k]>mx[k])mx[k]=v[k]}}
const rg=[mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2]],k=rg[0]>=rg[1]&&rg[0]>=rg[2]?0:rg[1]>=rg[2]?1:2,sc=rg[k]*Math.sqrt(cnt);if(sc>bs){bs=sc;bi=i;ch=k}}
if(bi<0)break;const b=boxes[bi],key=['r','g','b'][ch];b.sort((x,y)=>x[key]/x.c-y[key]/y.c);const tot_=b.reduce((a,e)=>a+e.c,0);let acc=0,cut=1;for(let j=0;j<b.length;j++){acc+=b[j].c;if(acc>=tot_/2){cut=Math.max(1,Math.min(b.length-1,j+1));break}}boxes.splice(bi,1,b.slice(0,cut),b.slice(cut))}
return boxes.map(b=>{let c=0,r=0,g=0,bl=0;for(const e of b){c+=e.c;r+=e.r;g+=e.g;bl+=e.b}return[Math.round(r/c),Math.round(g/c),Math.round(bl/c)]})}
async function makeGif(){const T=tot(),{ow,oh}=exportDims(false),er=makeExportRenderer(ow,oh,2),isTr=!!($('#gt')&&$('#gt').checked);let B=null;
for(let t=0;t<T;t++){er.drawFrame(t,0);const b=bbox(er.out);if(b)B=B?[Math.min(B[0],b[0]),Math.min(B[1],b[1]),Math.max(B[2],b[2]),Math.max(B[3],b[3])]:b;await new Promise(r=>setTimeout(r,0))}
B=B||[0,0,ow,oh];const w=Math.max(1,B[2]-B[0]),h=Math.max(1,B[3]-B[1]),c=mkc(w,h),x=c.getContext('2d',{willReadFrequently:true}),hist=new Map();
const getD=t=>{er.drawFrame(t,isTr?0:2);x.clearRect(0,0,w,h);x.drawImage(er.out,B[0],B[1],w,h,0,0,w,h);return x.getImageData(0,0,w,h).data};
for(let t=0;t<T;t++){const d=getD(t);for(let i=0;i<d.length;i+=4){if(isTr&&d[i+3]<128)continue;const k=(d[i]>>2)<<12|(d[i+1]>>2)<<6|(d[i+2]>>2);let e=hist.get(k);if(!e){e={c:0,r:0,g:0,b:0};hist.set(k,e)}e.c++;e.r+=d[i];e.g+=d[i+1];e.b+=d[i+2]}await new Promise(r=>setTimeout(r,0))}
const pal=hist.size?medianCut(hist,255):[[255,255,255]],lut=new Int16Array(262144).fill(-1),near=(r,g2,b)=>{let bi=0,bd=1e12;for(let i=0;i<pal.length;i++){const p=pal[i],dr=r-p[0],dg=g2-p[1],db=b-p[2],dd=dr*dr*2+dg*dg*4+db*db*3;if(dd<bd){bd=dd;bi=i}}return bi};
const fr=[],dls=[],d1=Math.max(2,Math.round(100/fps));
for(let t=0;t<T;t++){const d=getD(t),px=new Uint8Array(w*h);for(let i=0,j=0;i<d.length;i+=4,j++){if(isTr&&d[i+3]<128){px[j]=255;continue}const k=(d[i]>>2)<<12|(d[i+1]>>2)<<6|(d[i+2]>>2);let v=lut[k];if(v<0){const e=hist.get(k);v=e?near(e.r/e.c,e.g/e.c,e.b/e.c):near(d[i],d[i+1],d[i+2]);lut[k]=v}px[j]=v}
const pv=fr[fr.length-1];if(pv&&pv.every((v,i)=>v===px[i]))dls[dls.length-1]+=d1;else{fr.push(px);dls.push(d1)}await new Promise(r=>setTimeout(r,0))}
return{blob:new Blob([gif(fr,w,h,dls,isTr,pal)],{type:'image/gif'}),w,h}}

const png = c => new Promise((ok, no) => c.toBlob(b => (b ? ok(b) : no(new Error(tr('Failed to generate PNG')))), 'image/png'));
function syncExportOpts(save = false) {
  if ($('#xq')) XQ.q = Math.max(0.25, Math.min(4, +$('#xq').value || 1));
  if ($('#xi')) XQ.ip = $('#xi').value || 'high';
  if ($('#xa')) XQ.aa = Math.max(1, Math.min(6, +$('#xa').value || 1));
  if ($('#xo')) XQ.ob = +$('#xo').value ? 1 : 0;
  if (save) {
    cfg.xq = XQ.q; cfg.xi = XQ.ip; cfg.xa = XQ.aa; cfg.xo = XQ.ob;
    saveCfg();
  }
  ex = {};
  const sum = $('#exsum');
  if (sum) {
    const { ow, oh } = exportDims(false);
    const qTag = Math.abs(XQ.q - 1) > 1e-4 ? ` (${XQ.q}x)` : '';
    const extra = an.length ? ` · ${an.length} ${tr(an.length === 1 ? 'animation' : 'animations')}` : '';
    sum.textContent = `${ow}×${oh} px${qTag} · ${tot()} ${tr('frames')} · ${fps} fps${extra}`;
  }
}
$('#eco').onchange = e => { cfg.eco = e.target.checked ? 1 : 0; ex = {}; applyCfg(); };
['#xq', '#xi', '#xa', '#xo'].forEach(sel_ => {
  const el_ = $(sel_);
  if (el_) el_.onchange = () => syncExportOpts(true);
});

async function saveExport(filename, data) {
  if (data == null) throw new Error(tr('Generated file is empty.'));
  let blob;
  if (data instanceof Blob) blob = data;
  else if (typeof data === 'string') blob = new Blob([data], { type: filename.endsWith('.json') ? 'application/json;charset=utf-8' : 'text/plain;charset=utf-8' });
  else blob = new Blob([data], { type: filename.endsWith('.png') ? 'image/png' : filename.endsWith('.gif') ? 'image/gif' : filename.endsWith('.zip') ? 'application/zip' : 'application/octet-stream' });
  if (!blob.size) throw new Error(tr('Generated file is empty.'));
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return blob;
}

const nmz = () => (cfg.pn || 'Animation').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '_') || 'Animation';
$('#projectName').oninput = e => {
  cfg.pn = e.target.value;
  $('#pname').value = cfg.pn;
  dirty++; scheduleSave();
  saveCfg();
};

function startExPrev() {
  stopExPrev();
  const c = $('#expv');
  if (!c) return;
  const g = c.getContext('2d');
  const tmp = mkc(W, H), tg = tmp.getContext('2d');
  const T = tot();
  exPrevTick = 0;
  const step = () => {
    const isTr = !!(cfg.bgt || cfg.bgPat === 'transparent');
    tg.setTransform(1, 0, 0, 1, 0, 0);
    tg.clearRect(0, 0, W, H);
    render(tg, exPrevTick % T, isTr ? 0 : 2);
    g.clearRect(0, 0, c.width, c.height);
    const k = Math.min(c.width / W, c.height / H);
    const dw = W * k, dh = H * k;
    g.drawImage(tmp, (c.width - dw) / 2, (c.height - dh) / 2, dw, dh);
    exPrevTick++;
  };
  step();
  if (T > 1) exPrevT = setInterval(step, Math.max(20, Math.round(1000 / (fps || 12))));
}
function stopExPrev() {
  if (exPrevT) { clearInterval(exPrevT); exPrevT = 0; }
}

function openExport() {
  if (!layers.length) return toast('Import and add a part before exporting');
  stopPlay();
  ex = {};
  $('#projectName').value = cfg.pn || 'Animation';
  $('#eco').checked = !!cfg.eco;
  if ($('#xq')) $('#xq').value = String(cfg.xq ?? 1);
  if ($('#xi')) $('#xi').value = String(cfg.xi || 'high');
  if ($('#xa')) $('#xa').value = String(cfg.xa ?? 1);
  if ($('#xo')) $('#xo').value = String(cfg.xo ?? 1);
  if ($('#gt')) $('#gt').checked = !!(cfg.bgt || cfg.bgPat === 'transparent');
  $('#rep').textContent = '';
  $('#msg').textContent = '';
  syncExportOpts(false);
  $('#sheet').classList.remove('off');
  startExPrev();
}
window.openExport = openExport;
$('#ex').onclick = openExport;

async function makeWebM() {
  if (typeof MediaRecorder === 'undefined' || !HTMLCanvasElement.prototype.captureStream) {
    throw new Error(tr('This browser does not support WebM recording'));
  }
  const { ow, oh } = exportDims(true);
  const er = makeExportRenderer(ow, oh, 2);
  const mime = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'].find(m => MediaRecorder.isTypeSupported(m)) || 'video/webm';
  const rate = Math.max(12, fps || 12);
  const bps = Math.round(Math.min(45_000_000, Math.max(1_200_000, ow * oh * rate * 0.55)));
  const stream = er.out.captureStream(rate);
  let rec;
  try { rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: bps }); }
  catch (_) { rec = new MediaRecorder(stream, { videoBitsPerSecond: bps }); }
  const chunks = [];
  rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  const done = new Promise(ok => { rec.onstop = () => ok(new Blob(chunks, { type: 'video/webm' })); });
  const T = tot();
  const dt = Math.max(16, Math.round(1000 / (fps || 12)));
  er.drawFrame(0, 2);
  rec.start();
  for (let t = 0; t < T; t++) {
    if (t > 0) er.drawFrame(t, 2);
    await new Promise(r => setTimeout(r, dt));
  }
  if (T === 1) await new Promise(r => setTimeout(r, 800));
  rec.stop();
  stream.getTracks().forEach(trk => trk.stop());
  return { blob: await done, w: ow, h: oh };
}

async function makePngSeq() {
  const T = tot();
  const { ow, oh } = exportDims(false);
  const er = makeExportRenderer(ow, oh);
  const files = [];
  for (let t = 0; t < T; t++) {
    er.drawFrame(t, 0);
    const blob = await png(er.out);
    files.push({ name: `frame_${String(t + 1).padStart(4, '0')}.png`, data: new Uint8Array(await blob.arrayBuffer()) });
  }
  return { blob: zipStore(files), w: ow, h: oh };
}

$('#sheet').onclick = async e => {
  if (e.target.id === 'sheet' || e.target.closest('#cl')) {
    if (exporting) return;
    $('#sheet').classList.add('off');
    stopExPrev();
    return;
  }
  const btn = e.target.closest('[data-s]');
  if (!btn || exporting) return;
  const k = btn.dataset.s;
  exporting = true;
  $$('#sheet [data-s]').forEach(b => { b.disabled = true; });
  try {
    $('#msg').textContent = tr('Generating file...');
    $('#rep').textContent = '';
    await new Promise(r => setTimeout(r, 30));
    XQ.q = Math.max(0.25, Math.min(4, +$('#xq').value || 1));
    XQ.ip = $('#xi').value || 'high';
    XQ.aa = Math.max(1, Math.min(6, +$('#xa').value || 1));
    XQ.ob = +$('#xo').value ? 1 : 0;
    cfg.xq = XQ.q; cfg.xi = XQ.ip; cfg.xa = XQ.aa; cfg.xo = XQ.ob;
    saveCfg();
    const eco = $('#eco').checked;
    const tag = (eco ? 'e' : 'n') + '_' + XQ.q + '_' + XQ.ip + '_' + XQ.aa + '_' + XQ.ob;
    const n = nmz();
    const J = o => JSON.stringify(o);
    const gen = () => ex['g' + tag] || (ex['g' + tag] = build(eco));
    let fn, d, info = '', outW = W, outH = H;
    if (k === 'png') { const g = gen(); fn = 'spritemap1.png'; d = await png(g.at); info = g.info; outW = g.at.width; outH = g.at.height; }
    else if (k === 'sp') { const g = gen(); fn = 'spritemap1.json'; d = J(g.S); info = g.info; }
    else if (k === 'an') { const g = gen(); fn = 'Animation.json'; d = J(g.A); info = g.info; }
    else if (k === 'atlaszip') {
      const g = gen(); fn = n + '_spritemap.zip';
      d = zipStore([
        { name: 'spritemap1.png', data: new Uint8Array(await (await png(g.at)).arrayBuffer()) },
        { name: 'spritemap1.json', data: J(g.S) },
        { name: 'Animation.json', data: J(g.A) },
      ]);
      info = g.info; outW = g.at.width; outH = g.at.height;
    } else if (k === 'psych') {
      const g = ex['p' + tag] || (ex['p' + tag] = buildPsych(eco));
      const pp_ = 'images/characters/' + g.n + '/';
      fn = g.n + '_psych.zip';
      d = zipStore([
        { name: pp_ + 'Animation.json', data: J(g.A) },
        { name: pp_ + 'spritemap1.json', data: J(g.S) },
        { name: pp_ + 'spritemap1.png', data: new Uint8Array(await (await png(g.at)).arrayBuffer()) },
        { name: 'characters/' + g.n + '.json', data: J(g.ch) },
      ]);
      info = g.info; outW = g.at.width; outH = g.at.height;
    } else if (k === 'sheetzip') {
      const sh = await sheet(eco);
      fn = n + '_spritesheet.zip';
      d = zipStore([
        { name: n + '.png', data: new Uint8Array(await sh.png.arrayBuffer()) },
        { name: n + '.xml', data: xmlSheet(sh, n) },
      ]);
      info = sh.info; outW = sh.w; outH = sh.h;
    } else if (k === 'gf') {
      fn = n + '.gif';
      const res = await makeGif();
      d = res.blob; outW = res.w; outH = res.h;
      info = `${res.w}×${res.h} px, ${tot()} ${tr('frames')}`;
    } else if (k === 'webm') {
      $('#msg').textContent = tr('Recording WebM video...');
      fn = n + '.webm';
      const res = await makeWebM();
      d = res.blob; outW = res.w; outH = res.h;
      info = `${res.w}×${res.h} px, ${tot()} ${tr('frames')}`;
    } else if (k === 'pngseq') {
      fn = n + '_frames.zip';
      const res = await makePngSeq();
      d = res.blob; outW = res.w; outH = res.h;
      info = `${res.w}×${res.h} px, ${tot()} ${tr('transparent PNGs')}`;
    } else if (k === 'framepng') {
      const { ow, oh } = exportDims(false);
      const er = makeExportRenderer(ow, oh);
      const isTr = !!(cfg.bgt || cfg.bgPat === 'transparent');
      er.drawFrame(t0(), isTr ? 0 : 2);
      fn = `${n}_frame_${cur + 1}.png`;
      d = await png(er.out);
      outW = ow; outH = oh;
      info = `${ow}×${oh} px`;
    } else {
      throw new Error(tr('Unknown format'));
    }
    const blob = await saveExport(fn, d);
    const fmtMap = { gf: 'GIF', webm: 'WEBM', framepng: 'PNG', atlaszip: 'ZIP', psych: 'PSYCH', sheetzip: 'SHEET', pngseq: 'ZIP' };
    if (fmtMap[k] && blob && typeof window.movPut === 'function') {
      window.movPut({
        name: cfg.pn || 'Animation',
        filename: fn,
        fmt: fmtMap[k],
        blob,
        durSec: Math.max(0.1, tot() / (fps || 12)),
        fps,
        frames: tot(),
        W: outW,
        H: outH,
      });
    }
    $('#rep').textContent = info;
    const sz = blob ? blob.size : (d.size !== undefined ? d.size : d.length);
    $('#msg').textContent = tr('Download started: {fn} ({kb} KB)', { fn, kb: Math.max(1, Math.round(sz / 1024)) });
  } catch (err) {
    console.error(err);
    $('#msg').textContent = tr('Export failed: {msg}', { msg: err.message || err.code || tr('error') });
  } finally {
    exporting = false;
    $$('#sheet [data-s]').forEach(b => { b.disabled = false; });
  }
};

// Nested animated symbol editor
const edL = () => layers.find(l => l.ed);
const mxm = o => (o.M3D && o.M3D.length >= 16
  ? new DOMMatrix([o.M3D[0], o.M3D[1], o.M3D[4], o.M3D[5], o.M3D[12], o.M3D[13]])
  : new DOMMatrix(o.MX || [1, 0, 0, 1, 0, 0]));

function openEd(si) {
  stopPlay();
  const s = syms[si];
  if (!s) return;
  const q = Math.min(1, (W * 0.85) / Math.max(1, s.w), (H * 0.82) / Math.max(1, s.h));
  const t = { name: s.name, w: s.w, h: s.h, fr: [...s.fr], th: s.th };
  tab(false);
  E = { si, q, main: { fk, an, layers, frames, durs, cur, sel, tool, h: [hist, redo], o: s } };
  an = [];
  syms.push(t);
  layers = [{ id: nextLayerId++, s: syms.length - 1, vis: 1, n: s.name, o: 0, ed: 1, f: t.fr.map(() => ({ ...D(), sx: q * 100, sy: q * 100 })) }];
  frames = t.fr.length;
  durs = Array(frames).fill(1);
  fk = Array(frames).fill(0);
  cur = 0; sel = 0; hist = []; redo = [];
  document.body.classList.add('ed');
  $('#ename').textContent = tr('Editing: {name}', { name: s.name });
  ui();
}
function closeEd(ok) {
  if (!E) return;
  const m = E.main, L = edL();
  if (ok) {
    const bw = Math.ceil(W / E.q), bh = Math.ceil(H / E.q), cs = [];
    BK = { m: new DOMMatrix().scale(1 / E.q), w: bw, h: bh };
    try {
      for (let tk = 0; tk < ts(frames); tk++) {
        const o = mkc(bw, bh);
        render(o.getContext('2d', { willReadFrequently: true }), tk, 0);
        cs.push(o);
      }
    } finally { BK = null; }
    const bs = cs.map(bbox).filter(Boolean);
    if (!bs.length) return toast('All frames are empty');
    const B = [
      Math.min(...bs.map(v => v[0])), Math.min(...bs.map(v => v[1])),
      Math.max(...bs.map(v => v[2])), Math.max(...bs.map(v => v[3])),
    ];
    const w = B[2] - B[0], h = B[3] - B[1];
    const fr = cs.map(c => { const o = mkc(w, h); o.getContext('2d').drawImage(c, B[0], B[1], w, h, 0, 0, w, h); return o; });
    const dx = (B[0] + B[2]) / 2 - bw / 2, dy = (B[1] + B[3]) / 2 - bh / 2;
    m.o.fr = fr; m.o.w = w; m.o.h = h; m.o.th = fr[0].toDataURL();
    m.layers.forEach(l => {
      if (l.s === E.si) l.f.forEach(f => {
        const p = mat(f, { w: 0, h: 0 }).transformPoint(new DOMPoint(dx, dy));
        f.x = p.x; f.y = p.y;
      });
    });
  }
  if (L) syms.splice(L.s, 1);
  an = m.an; fk = m.fk; layers = m.layers; frames = m.frames; durs = m.durs; cur = m.cur; sel = m.sel; tool = m.tool;
  [hist, redo] = m.h;
  E = null;
  document.body.classList.remove('ed');
  if (ok) { dirty++; scheduleSave(); }
  sg(); ui();
  toast(ok ? 'Part updated' : 'Edit canceled');
}
$('#ec').onclick = () => closeEd(false);
$('#eo').onclick = () => closeEd(true);
$('#el').onclick = () => mv(-1);
$('#er').onclick = () => mv(1);
$('#etr').onclick = () => { if (E) $('#fet').click(); };
$('#fet').onchange = async e => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f || !E || !edL()) return;
  try {
    const c = await loadC(f), t = syms[edL().s];
    snap(0);
    t.fr[cur] = fitInto(c, t.w, t.h);
    ui();
    toast('Image replaced');
  } catch (_) { toast('Could not open that file'); }
};
$('#eim').onclick = () => {
  if (!E || !edL()) return;
  $('#pkg').innerHTML = syms.map((s, i) => [s, i])
    .filter(([_, i]) => i !== edL().s && i !== E.si)
    .map(([s, i]) => `<div class="sc" data-pk="${i}"><div class="sc-thumb"><img src="${s.th}" alt=""></div><div class="sc-meta"><span class="sc-name">${esc(s.name)}</span></div></div>`)
    .join('');
  $('#pk').classList.remove('off');
};
$('#pkx').onclick = () => $('#pk').classList.add('off');
$('#pkg').onclick = e => {
  const b = e.target.closest('[data-pk]');
  if (!b || !E || !edL()) return;
  const L0 = edL(), src = syms[+b.dataset.pk], t = syms[L0.s];
  snap(0);
  const add = src.fr.map(c => fitInto(c, t.w, t.h));
  t.fr.splice(cur + 1, 0, ...add);
  add.forEach((_, i) => {
    layers.forEach(l => l.f.splice(cur + 1 + i, 0, l === L0 ? { ...D(), sx: E.q * 100, sy: E.q * 100 } : { ...fp(l, cur) }));
    durs.splice(cur + 1 + i, 0, 1);
    fk.splice(cur + 1 + i, 0, 0);
  });
  frames += add.length;
  cur++;
  $('#pk').classList.add('off');
  ui();
  toast('Part inserted');
};

// Symbol strip for animated symbols
function symStrip() {
  const l = layers[sel], s = l && !E ? syms[l.s] : null, b = $('#sl');
  if (!b) return;
  if (!s || s.fr.length < 2) { b.classList.remove('on'); b.innerHTML = ''; return; }
  const n = s.fr.length, k = sk(l, t0());
  b.classList.add('on');
  b.innerHTML = `<span class="sn">${esc(s.name)}</span>` +
    `<select id="lpm"><option value="LP">${esc(tr('Loop'))}</option><option value="PO">${esc(tr('Play once'))}</option><option value="SF">${esc(tr('Single frame'))}</option></select>` +
    `<div id="sc2">` + [...Array(n)].map((_, i) => `<i data-sk="${i}" class="${i === k ? 'on' : ''}">${i + 1}</i>`).join('') + `</div>`;
  $('#lpm').value = l.lp || 'LP';
}
$('#sl').onclick = e => {
  const c = e.target.closest('[data-sk]'), l = layers[sel];
  if (!c || !l) return;
  const i = +c.dataset.sk, n = syms[l.s].fr.length, m = l.lp || 'LP';
  NB = m === 'SF'; snap(0); NB = 0;
  if (m === 'SF') sfSet(l, i);
  else l.o = m === 'PO' ? i - t0() : (((i - t0()) % n) + n) % n;
  ui();
};
$('#sl').onchange = e => {
  if (e.target.id === 'lpm' && layers[sel]) {
    snap(0);
    layers[sel].lp = e.target.value;
    ui();
  }
};

// Animation groups
function gl() {
  const box = $('#gl');
  if (!box) return;
  if (!an.length) {
    box.innerHTML = `<p class="empty-note">${esc(tr('No animations created yet.'))}</p>`;
    return;
  }
  box.innerHTML = an.map((a, i) =>
    `<div class="ar"><span data-g="${i}"><b>${esc(a.n)}</b><small>${a.s + 1}–${a.e + 1} · ${a.fps} fps</small></span>` +
    `<button class="btn-soft sm" data-p="${i}" aria-label="${esc(tr('Play'))}">▶</button>` +
    `<button class="btn-ghost sm" data-x="${i}" aria-label="${esc(tr('Delete'))}">×</button></div>`
  ).join('');
}
function openGrp(i = -1) {
  gi = i;
  const a = an[i];
  $('#gn').value = a ? a.n : 'Anim ' + (an.length + 1);
  $('#ga').value = a ? a.s + 1 : cur + 1;
  $('#gb').value = a ? a.e + 1 : frames;
  $('#gf').value = String(a ? a.fps : fps);
  $('#gs').textContent = tr(a ? 'Update animation' : 'Create animation');
  gl();
  $('#grp').classList.remove('off');
}
$('#gs').onclick = () => {
  const a = Math.max(1, Math.min(frames, +$('#ga').value || 1)) - 1;
  const b = Math.max(a, Math.min(frames, +$('#gb').value || 1) - 1);
  const o = { n: $('#gn').value.trim() || 'Anim', s: a, e: b, fps: +$('#gf').value || fps };
  snap(0);
  if (gi >= 0 && an[gi]) an[gi] = o; else an.push(o);
  gi = -1;
  $('#gs').textContent = tr('Create animation');
  gl(); ui();
  toast('Animation saved');
};
$('#gl').onclick = e => {
  const t = e.target.closest('[data-g],[data-p],[data-x]');
  if (!t) return;
  const d = t.dataset;
  if (d.g != null) { openGrp(+d.g); }
  else if (d.p != null) {
    const a = an[+d.p];
    $('#grp').classList.add('off');
    pr = [ts(a.s), Math.max(ts(a.s), ts(a.e + 1) - 1), a.fps];
    $('#sc').min = pr[0]; $('#sc').max = pr[1];
    pt = pr[0]; pp = 1;
    $('#prev').classList.remove('off');
    ptick(); pshow();
  } else {
    snap(0);
    an.splice(+d.x, 1);
    gi = -1;
    gl(); ui();
  }
};
$('#gx').onclick = () => $('#grp').classList.add('off');
$('#gr').onclick = () => openGrp();
$('#fs').addEventListener('click', e => {
  const g = e.target.closest('[data-ga]');
  if (g) { e.stopPropagation(); openGrp(+g.dataset.ga); }
});

// Project save/load/new/resize & IndexedDB autosave
function migL(ls) {
  (ls || []).forEach(l => {
    if (l.pivotTo) { l.f.forEach(f => { f.pv = l.pivotTo; }); delete l.pivotTo; }
    if (l.clipTo) { l.f.forEach(f => { f.cl = l.clipTo; }); delete l.clipTo; }
  });
}
function setCanvas(w, h) {
  W = w; H = h;
  cv.width = w; cv.height = h;
  oc.width = w; oc.height = h;
  $('#pc').width = w; $('#pc').height = h;
  P.move = [['x', 'X', -2 * W, 3 * W], ['y', 'Y', -2 * H, 3 * H]];
  Z = { z: 1, x: 0, y: 0 };
  fit();
  applyZ();
}
const idb = (m, k, v) => new Promise((ok, no) => {
  try {
    const r = indexedDB.open('animador', 1);
    r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains('p')) r.result.createObjectStore('p'); };
    r.onsuccess = () => {
      const q = r.result.transaction('p', m === 'get' ? 'readonly' : 'readwrite').objectStore('p');
      const x = m === 'get' ? q.get(k) : q.put(v, k);
      x.onsuccess = () => ok(x.result);
      x.onerror = () => no(x.error);
    };
    r.onerror = () => no(r.error);
  } catch (e) { no(e); }
});

const projData = () => ({
  v: 2, pid: currentProjId || '', W, H, fps, frames, durs, fk, an, cur, sel, nid: nextLayerId, layers,
  pn: cfg.pn, t: Date.now(), folders,
  bgc: cfg.bgc || '#ffffff',
  bgt: cfg.bgt ? 1 : 0,
  bgPat: cfg.bgPat || 'solid',
  bgImg: cfg.bgImg || '',
  cam: window.CAM && window.CAM.kf ? JSON.parse(JSON.stringify(window.CAM.kf)) : {},
  syms: syms.map(s => ({ name: s.name, w: s.w, h: s.h, fold: s.fold || '', fr: s.fr.map(c => c.toDataURL()) })),
});
async function loadProj(o, pid) {
  stopPlay();
  const L = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
  const ss = [];
  for (const s of (o.syms || [])) {
    const fr = [];
    for (const u of (s.fr || [])) {
      const i = await L(u), c = mkc(i.naturalWidth, i.naturalHeight);
      c.getContext('2d').drawImage(i, 0, 0);
      fr.push(c);
    }
    if (fr.length) ss.push({ name: s.name, w: s.w || fr[0].width, h: s.h || fr[0].height, fold: s.fold || '', fr, th: fr[0].toDataURL() });
  }
  currentProjId = pid || o.pid || ('p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6));
  setCanvas(o.W || 1280, o.H || 720);
  syms = ss; folders = o.folders || [];
  layers = o.layers || [];
  migL(layers);
  frames = Math.max(1, o.frames || 1);
  durs = Array.isArray(o.durs) && o.durs.length === frames ? o.durs : Array(frames).fill(1);
  fk = Array.isArray(o.fk) && o.fk.length === frames ? o.fk : Array(frames).fill(0);
  an = o.an || [];
  fps = Math.max(1, Math.min(60, +o.fps || 12));
  cur = Math.max(0, Math.min(o.cur || 0, frames - 1));
  sel = Math.min(o.sel ?? -1, layers.length - 1);
  nextLayerId = o.nid || Math.max(1, ...layers.map(l => (l.id || 0) + 1));
  cfg.pn = o.pn || cfg.pn || 'Animation';
  cfg.bgc = o.bgc || '#ffffff';
  cfg.bgt = o.bgt ? 1 : 0;
  cfg.bgPat = o.bgPat || 'solid';
  await setBgImg(o.bgImg || '');
  if (window.CAM) {
    window.CAM.kf = o.cam && typeof o.cam === 'object' ? JSON.parse(JSON.stringify(o.cam)) : {};
  }
  hist = []; redo = []; E = null; dirty = 0;
  document.body.classList.remove('ed');
  try { tickify(); } catch (_) {}
  applyCfg();
  syncCfg();
  sg(); ui();
  if (typeof thumbs === 'function') thumbs();
}
const saveProj = async (exportJson = false) => {
  if (E) return toast('Finish editing the part before saving');
  if (!currentProjId) currentProjId = 'p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
  try {
    if (exportJson) {
      await saveExport(nmz() + '.animproj.json', JSON.stringify(projData()));
      if (typeof window.pjPut === 'function') await window.pjPut(true);
      toast('Backup exported');
    } else if (typeof window.pjPut === 'function') {
      await window.pjPut(false);
    } else {
      await idb('put', 'auto', projData());
      dirty = 0;
      toast('Project saved');
    }
  } catch (e) {
    toast('Save failed: {msg}', { msg: e.message || tr('error') });
  }
};
window.saveProj = saveProj;
$('#fpj').onchange = async e => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f) return;
  try {
    await loadProj(JSON.parse(await f.text()));
    if (typeof window.closeHub === 'function') window.closeHub();
    if (typeof window.pjPut === 'function') await window.pjPut(true);
    toast('Project opened');
  } catch (_) { toast('Invalid project file'); }
};

function openNp(mode = 'new', projId = null) {
  if (typeof window.__SMM_OPEN_NP === 'function') {
    window.__SMM_OPEN_NP(mode, projId);
    return;
  }
  npMode = mode === 'resize' ? 'resize' : 'new';
  $('#npn').value = mode === 'resize' ? (cfg.pn || 'Animation') : '';
  $('#npw').value = mode === 'resize' ? W : 1280;
  $('#nph').value = mode === 'resize' ? H : 720;
  $('#npf').value = String(mode === 'resize' ? fps : 12);
  $('#npt').textContent = tr(npMode === 'resize' ? 'Project settings' : 'New project');
  $('#npc').textContent = tr(npMode === 'resize' ? 'SAVE CHANGES' : 'CREATE PROJECT');
  $('#np').classList.remove('off');
}
window.openNp = openNp;
$('#npx').onclick = $('#npx2').onclick = () => $('#np').classList.add('off');

// Spritemap import (verbatim original helpers)
function symLen(SD,sn){const s=SD[sn];return s?Math.max(1,...s.TL.L.map(l=>Math.max(0,...l.FR.map(f=>f.I+f.DU)))):1}
function symOps(SD,sn,k,M,out,d=0){const s=SD[sn];if(!s||d>8)return;for(const l of[...s.TL.L].reverse()){const fr=l.FR.find(f=>f.I<=k&&k<f.I+f.DU);if(!fr)continue;for(const e of(fr.E||[])){
if(e.ASI)out.push([e.ASI.N,M.multiply(mxm(e.ASI))]);
else if(e.SI){const q=e.SI,n2=symLen(SD,q.SN),lp=q.LP||'LP',ff=q.FF||0,w=k-fr.I,kk=lp=='SF'?ff:lp=='PO'?Math.min(ff+w,n2-1):(((ff+w)%n2)+n2)%n2;symOps(SD,q.SN,kk,M.multiply(mxm(q)),out,d+1)}}}}
function setProj(w,h,f,ss,ls,nf,du,an2){currentProjId='p_'+Date.now()+'_'+Math.random().toString(36).slice(2,6);setCanvas(w,h);syms=ss;layers=ls;frames=nf;durs=du;fk=Array(nf).fill(0);an=an2||[];fps=Math.max(1,Math.min(60,+f||12));cur=0;sel=ls.length?ls.length-1:-1;if(window.CAM)window.CAM.kf={};hist=[];redo=[];E=null;dirty=1;document.body.classList.remove('ed');sg();ui()}
const KM={ANIMATION:'AN',SYMBOL_DICTIONARY:'SD',Symbols:'S',SYMBOL_name:'SN',TIMELINE:'TL',LAYERS:'L',Layer_name:'LN',Frames:'FR',index:'I',duration:'DU',elements:'E',Symbol_Instance:'SI',Atlas_Sprite_Instance:'ASI',symbolName:'SN',firstFrame:'FF',symbolType:'ST',transformationPoint:'TRP',loop:'LP',Matrix:'MX',Matrix3D:'M3D',name:'N',metadata:'MD',framerate:'FRT',STAGE_INSTANCE:'STI'},VM={graphic:'G',movieclip:'MC',button:'B',loop:'LP',playonce:'PO',singleframe:'SF'};
function normAJ(j){if(!(j.ANIMATION||j.SYMBOL_DICTIONARY))return j;const w=o=>{if(Array.isArray(o))return o.map(w);if(!o||typeof o!='object')return o;if('m00' in o)return[0,1,2,3].flatMap(r=>[0,1,2,3].map(c=>o['m'+r+c]));if('tx' in o&&'a' in o)return[o.a,o.b,o.c,o.d,o.tx,o.ty];const r={};for(const k in o){let v=w(o[k]);if((k=='symbolType'||k=='loop')&&typeof v=='string')v=VM[v.toLowerCase()]||v;r[KM[k]||k]=v}return r};return w(j)}
async function importSpritemap(fs,o){const pngs=[],sms=[];let aj;const nk=(a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}),base=n=>n.replace(/\.[^.]+$/,'');
for(const f of fs){if(/\.png$/i.test(f.name)||f.type=='image/png')pngs.push(f);else{const j=JSON.parse((await f.text()).replace(/^\uFEFF/,''));if(j.ATLAS||j.SPRITES)sms.push({name:f.name,j});else if(j.AN||j.SD||j.ANIMATION||j.SYMBOL_DICTIONARY)aj=normAJ(j)}}
if(!pngs.length||!sms.length)throw new Error('Selecione o(s) PNG e JSON do spritemap juntos (Animation.json é opcional)');
pngs.sort(nk);sms.sort(nk);
const spr={},syms_=[],fname=base(pngs[0].name)||'spritemap',addFold=()=>{if(!folders.includes(fname))folders.push(fname);return fname};
for(let i=0;i<sms.length;i++){const pf=pngs.find(p=>base(p.name)==base(sms[i].name))||pngs[Math.min(i,pngs.length-1)],at=await loadC(pf),sm=sms[i].j;
(sm.ATLAS?sm.ATLAS.SPRITES:sm.SPRITES).map(q=>q.SPRITE||q).forEach(q=>{const rt=!!q.rotated,c=document.createElement('canvas');c.width=Math.max(1,rt?q.h:q.w);c.height=Math.max(1,rt?q.w:q.h);const g=c.getContext('2d');if(rt)g.setTransform(0,-1,1,0,0,q.w);g.drawImage(at,q.x,q.y,q.w,q.h,0,0,q.w,q.h);spr[q.name]=c})}
if(!aj){for(const k in spr){const c=spr[k];syms.push({name:'sprite '+k,w:c.width,h:c.height,fr:[c],th:c.toDataURL(),fold:addFold()})}sg();toast('Symbols importados (experimental): '+Object.keys(spr).length);return}
const SD={};(aj.SD&&aj.SD.S||[]).forEach(x=>SD[x.SN]=x);const TLs=aj.AN.TL.L,MD=aj.MD||{},cache={};
const rast=sn=>{if(cache[sn]!==undefined)return cache[sn];const n=symLen(SD,sn),all=[];for(let k=0;k<n;k++){const oo=[];symOps(SD,sn,k,new DOMMatrix(),oo);all.push(oo)}
let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;all.forEach(oo=>oo.forEach(([N,M])=>{const c=spr[N];if(!c)return;for(const[u,v]of[[0,0],[c.width,0],[c.width,c.height],[0,c.height]]){const p=M.transformPoint(new DOMPoint(u,v));x0=Math.min(x0,p.x);y0=Math.min(y0,p.y);x1=Math.max(x1,p.x);y1=Math.max(y1,p.y)}}));
if(x1<x0)return cache[sn]=null;x0=Math.floor(x0);y0=Math.floor(y0);const w=Math.max(1,Math.ceil(x1-x0)),h=Math.max(1,Math.ceil(y1-y0));if(w*h>2e7)return cache[sn]=null;
const fr=all.map(oo=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');oo.forEach(([N,M])=>{if(!spr[N])return;g.setTransform(new DOMMatrix().translate(-x0,-y0).multiply(M));g.drawImage(spr[N],0,0)});return c});
const r={name:sn,w,h,fr,th:fr[0].toDataURL(),x0,y0,n,idx:syms_.length};syms_.push(r);return cache[sn]=r};
if(o.mode=='sym'){const used=new Set(),leaf=sn=>SD[sn].TL.L.every(l=>l.FR.every(f=>(f.E||[]).every(e=>!e.SI)));
for(const sn in SD){if(!leaf(sn))continue;SD[sn].TL.L.forEach(l=>l.FR.forEach(f=>(f.E||[]).forEach(e=>{if(e.ASI)used.add(e.ASI.N)})));rast(sn)}
syms_.forEach(r=>{r.fold=addFold();syms.push(r)});let extra=0;for(const k in spr)if(!used.has(k)){const c=spr[k];syms.push({name:'sprite '+k,w:c.width,h:c.height,fr:[c],th:c.toDataURL(),fold:addFold()});extra++}
sg();toast('Symbols importados (experimental): '+(syms_.length+extra));return}
if(o.mode=='flat'){for(const sn in SD)rast(sn);syms_.forEach(r=>{r.fold=addFold();syms.push(r)});sg();toast('Symbols importados (experimental): '+syms_.length);return}
const T=Math.max(1,...TLs.map(l=>Math.max(0,...l.FR.map(f=>f.I+f.DU)))),bd=new Set([0,T]);TLs.forEach(l=>l.FR.forEach(f=>{bd.add(f.I);bd.add(f.I+f.DU)}));
const PT=o.mode=='parts',B=PT?Array.from({length:T+1},(_,i)=>i):[...bd].filter(x=>x<=T).sort((a,b)=>a-b),nf=Math.max(1,B.length-1),outL=[],labels=[];
[...TLs].reverse().forEach(l=>{if(l.FR.some(f=>f.N)&&l.FR.every(f=>!(f.E&&f.E.length))){l.FR.forEach(f=>{if(f.N)labels.push(f)});return}if(PT)return;
const per={};l.FR.forEach(f=>(f.E||[]).forEach(e=>{const q=e.SI||(e.ASI&&{SN:'sprite '+e.ASI.N,MX:e.ASI.MX,M3D:e.ASI.M3D,FF:0,LP:'LP'});if(!q)return;if(e.ASI&&!SD[q.SN])SD[q.SN]={TL:{L:[{FR:[{I:0,DU:1,E:[{ASI:{N:e.ASI.N,MX:[1,0,0,1,0,0]}}]}]}]}};(per[q.SN]=per[q.SN]||[]).push([f,q])}));
for(const sn in per){const R=rast(sn);if(!R)continue;const[f0,q0]=per[sn][0],lp=q0.LP||'LP',oo=lp=='SF'?0:((((q0.FF||0)-f0.I)%R.n)+R.n)%R.n,poses=[];
for(let j=0;j<nf;j++){const t=B[j],hit=per[sn].find(([f])=>f.I<=t&&t<f.I+f.DU);if(!hit){poses.push({...D(),v:0});continue}
const q=hit[1],m=mxm(q).translate(R.x0,R.y0).translate(R.w/2,R.h/2),sx=Math.hypot(m.a,m.b),sy=(m.a*m.d-m.b*m.c<0?-1:1)*Math.hypot(m.c,m.d);
poses.push({...D(),x:m.e,y:m.f,r:Math.atan2(m.b,m.a)*180/Math.PI,sx:sx*100,sy:sy*100,v:1,...(lp=='SF'?{sf:q.FF||0}:{})})}
outL.push({id:nextLayerId++,s:R.idx,vis:1,n:sn,f:poses,o:oo,lp})}});
if(PT){const ord=[],inf={},pc={},bm=(o.place=='o'&&aj.AN.STI&&aj.AN.STI.SI)?mxm(aj.AN.STI.SI):new DOMMatrix(),symOf=N=>{if(pc[N])return pc[N];const c=spr[N],r={name:'sprite '+N,w:c.width,h:c.height,fr:[c],th:c.toDataURL()};r.idx=syms_.push(r)-1;return pc[N]=r};
function el2(e,ei,fr,k,M,out,d,pk){const key=pk+'/'+ei+(e.SI?'('+e.SI.SN+')':'');if(e.ASI)out.push([e.ASI.N,M.multiply(mxm(e.ASI)),key]);else if(e.SI){const q=e.SI,n2=symLen(SD,q.SN),lp=q.LP||'LP',ff=q.FF||0,w=k-fr.I,kk=lp=='SF'?ff:lp=='PO'?Math.min(ff+w,n2-1):(((ff+w)%n2)+n2)%n2;op2(q.SN,kk,M.multiply(mxm(q)),out,d+1,key)}}
function op2(sn,k,M,out,d,pk){const s=SD[sn];if(!s||d>8)return;for(let li=s.TL.L.length-1;li>=0;li--){const fr=s.TL.L[li].FR.find(f=>f.I<=k&&k<f.I+f.DU);if(fr)(fr.E||[]).forEach((e,ei)=>el2(e,ei,fr,k,M,out,d,pk+'#'+li))}}
for(let j=0;j<nf;j++){const t=B[j],out=[];for(let li=TLs.length-1;li>=0;li--){const fr=TLs[li].FR.find(f=>f.I<=t&&t<f.I+f.DU);if(fr)(fr.E||[]).forEach((e,ei)=>el2(e,ei,fr,t,bm,out,0,'L'+li))}
let pv=-1;out.forEach(([N,M,k0])=>{if(!spr[N])return;const key=k0+'|'+N;let i=ord.indexOf(key);if(i<0){i=pv+1;ord.splice(i,0,key);inf[key]={N,fr:{}}}pv=i;inf[key].fr[j]=M})}
ord.forEach(key=>{const{N,fr}=inf[key],r=symOf(N),nm=(key.match(/\(([^)]*)\)/g)||[]).pop(),poses=[];
for(let j=0;j<nf;j++){const M=fr[j];if(!M){poses.push({...D(),v:0});continue}const m=M.translate(r.w/2,r.h/2),sx=Math.hypot(m.a,m.b)||1e-6,u=(m.a*m.c+m.b*m.d)/sx,v=(m.a*m.d-m.b*m.c)/sx;poses.push({...D(),x:m.e,y:m.f,r:Math.atan2(m.b,m.a)*180/Math.PI,sx:sx*100,sy:v*100,kx:Math.abs(v)>1e-6?Math.max(-80,Math.min(80,Math.atan(u/v)*180/Math.PI)):0,v:1})}
outL.push({id:nextLayerId++,s:r.idx,vis:1,n:(nm?nm.slice(1,-1)+' · ':'')+'sprite '+N,f:poses,o:0,lp:'LP'})})}
// posição no canvas
const cw=o.useCanvas&&MD.W?MD.W:W,ch=o.useCanvas&&MD.H?MD.H:H;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
outL.forEach(l=>l.f.forEach(f=>{if(f.v===0)return;const m=mat(f,syms_[l.s]);for(const[u,v]of[[0,0],[syms_[l.s].w,0],[syms_[l.s].w,syms_[l.s].h],[0,syms_[l.s].h]]){const p=m.transformPoint(new DOMPoint(u,v));x0=Math.min(x0,p.x);y0=Math.min(y0,p.y);x1=Math.max(x1,p.x);y1=Math.max(y1,p.y)}}));
if(x1>=x0&&o.place!='o'){const tx=o.place=='x'?o.x:cw/2,ty=o.place=='x'?o.y:ch/2,dx=tx-(x0+x1)/2,dy=ty-(y0+y1)/2;outL.forEach(l=>l.f.forEach(f=>{f.x+=dx;f.y+=dy}))}
const idxAt=t=>{let j=0;for(let k=0;k<nf;k++)if(B[k]<=t)j=k;return j},fp2=MD.FRT||24,du=[];for(let j=0;j<nf;j++)du.push(Math.max(1,B[j+1]-B[j]));
syms_.forEach(r=>r.fold=addFold());setProj(cw,ch,fp2,syms_,outL,nf,du,labels.map(f=>({n:f.N,s:idxAt(f.I),e:idxAt(f.I+f.DU-1),fps:fp2})));folders=[fname];sg();toast('Spritemap importado (experimental): '+syms_.length+' symbols, '+outL.length+' camadas')}

$('#fsm').onchange = e => {
  pendFiles = [...e.target.files]; e.target.value = '';
  if (pendFiles.length) $('#imp').classList.remove('off');
};
$('#impm').onchange = () => { $('#impo').hidden = !['all', 'parts'].includes($('#impm').value); };
$('#impx2').onclick = $('#impx3').onclick = () => $('#imp').classList.add('off');
$('#impg').onclick = async () => {
  $('#imp').classList.add('off');
  try {
    await importSpritemap(pendFiles || [], {
      mode: $('#impm').value, place: $('#impp').value,
      x: +$('#impx').value || 0, y: +$('#impy').value || 0,
      useCanvas: $('#impc').checked,
    });
    if (!currentProjId) currentProjId = 'p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    if (document.body.classList.contains('hub-open') && typeof window.closeHub === 'function') window.closeHub();
    if (typeof window.pjPut === 'function') await window.pjPut(true);
  } catch (err) {
    toast(err.message || 'Could not import that spritemap');
  }
};

// Psych Engine export (verbatim original)
function packItems(items){const ord=items.map((_,i)=>i).sort((a,b)=>items[b].c.height-items[a].c.height);let x=0,y=0,rh=0,aw=0;
ord.forEach(i=>{const c=items[i].c;if(x+c.width>1024&&x>0){x=0;y+=rh+2;rh=0}items[i].x=x;items[i].y=y;x+=c.width+2;rh=Math.max(rh,c.height);aw=Math.max(aw,x-2)});
const at=document.createElement('canvas');at.width=Math.max(1,aw);at.height=Math.max(1,y+rh);const g=at.getContext('2d');items.forEach(t=>g.drawImage(t.c,t.x,t.y));return at}
function buildPsych(eco){
const n=nmz(),AT=Object.assign(new Atl(eco,i=>String(i).padStart(4,'0')),{q:XQ.q}),r4=v=>Math.round(v*1e4)/1e4,sh=new DOMMatrix().translate(-W/2,-H/2),ID=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],
M3=m=>{const q=sh.multiply(m);return[q.a,q.b,0,0,q.c,q.d,0,0,0,0,1,0,q.e,q.f,0,1].map(r4)},
vis=layers.filter(l=>l.vis),T=tot(),used=[...new Set(vis.map(l=>l.s))],seen=new Set(),nm={},pc=new Map();
used.forEach(si=>{let x=syms[si].name;while(seen.has(x))x+='_';seen.add(x);nm[si]='~'+x});
const piece=(si,k,p,op)=>{op=op==null?100:op;const key=si+'_'+k+'_'+(p||0)+'_'+op;if(!pc.has(key)){const s=syms[si],A=p?(XQ.ip==='nn'?1:Math.min(6,Math.max(XQ.aa,Math.ceil(XQ.q)))):1,c=mkc(s.w*A,s.h*A),g=c.getContext('2d');applySmooth(g);g.scale(A,A);g.globalAlpha=op/100;body(g,s,p||0,k);pc.set(key,AT.add(c,0,A))}return pc.get(key)};
const clip=(l,t)=>{const mask=layers.find(q=>q.id===pose(l,t).cl),tmp=document.createElement('canvas'),mc=document.createElement('canvas');const rawA=XQ.ip==='nn'?Math.max(1,Math.ceil(XQ.q)):Math.max(XQ.aa,XQ.q),A=Math.max(1,Math.min(4,rawA,4096/Math.max(W,H,1))),bw=Math.max(1,Math.round(W*A)),bh=Math.max(1,Math.round(H*A)),oB=BK;BK={m:new DOMMatrix().scale(bw/W,bh/H),w:bw,h:bh,ip:XQ.ip};tmp.width=mc.width=bw;tmp.height=mc.height=bh;const tc=tmp.getContext('2d'),mctx=mc.getContext('2d');applySmooth(tc);applySmooth(mctx);try{paintLayer(tc,l,t);if(mask)paintLayer(mctx,mask,t)}finally{BK=oB}tc.globalCompositeOperation='destination-in';tc.setTransform(1,0,0,1,0,0);tc.drawImage(mc,0,0);tc.globalCompositeOperation='source-over';return AT.add(tmp,0,bw/W)};
const wp=new Map(),wrap=r=>{const w='~'+r.N+'_'+r.ox+'_'+r.oy;if(!wp.has(w))wp.set(w,{SN:w,TL:{L:[{LN:'Layer_1',FR:[{I:0,DU:1,E:[{ASI:{N:r.N,M3D:am(r,AT.q)}}]}]}]}});return w};
const asi=(r,m)=>{if(!r)return{E:[],key:'h'};const q=M3(m.scale(1/AT.q,1/AT.q).translate(r.ox,r.oy));return{E:[{ASI:{N:r.N,M3D:q}}],key:JSON.stringify([r.N,q])}};
const inst=(sn,m,ff,lp,C)=>({SI:{SN:sn,IN:'',ST:'G',FF:ff,LP:lp,TRP:{x:0,y:0},M3D:M3(m),...(C?{C}:{})}});
const el=(l,t)=>{const f=pose(l,t),k=sk(l,t),m=layerMat(l,t),nk=syms[l.s].fr.length;if(f.v===0)return{E:[],key:'h'};
if(f.cl)return asi(clip(l,t),new DOMMatrix());
const OB=XQ.ob&&fxd(f,'op')<100&&!fxd(f,'lum')&&!fxd(f,'tint');if(needBake(f)||OB){let r,m2=m;if(fxBake(f)){const e=fxGet(syms[l.s],k,OB?f:{...f,op:100});r=AT.add(e.c);m2=m.translate(-e.pad,-e.pad)}else r=piece(l.s,k,f.p,OB?fxd(f,'op'):100);if(!r)return{E:[],key:'h'};
 const C=colorFx(OB?{...f,op:100}:f,true),w=wrap(r);return{E:[inst(w,m2,0,'LP',C)],key:JSON.stringify([w,M3(m2),C])}}
const C=colorFx(f);return{E:[inst(nm[l.s],m,nk>1?k:0,l.lp||'LP',C)],key:JSON.stringify([nm[l.s],M3(m),nk>1?k:0,C])}};
const pieceSyms=used.map(si=>({SN:nm[si],TL:{L:[{LN:'Layer_1',FR:syms[si].fr.map((_,k)=>{const r=piece(si,k,0);return{I:k,DU:1,E:r?[{ASI:{N:r.N,M3D:am(r,AT.q)}}]:[]}})}]}}));
const taken=new Set(),anims=(an.length?an.map(a=>({n:a.n,s:ts(a.s),e:ts(a.e+1),fps:a.fps})):[{n:n,s:0,e:T,fps}]).map(a=>{let x=(a.n||'Anim').trim()||'Anim';while(taken.has(x)||seen.has(x))x+='_';taken.add(x);return{...a,n:x,len:Math.max(1,a.e-a.s)}});
const animSyms=anims.map(a=>{const Ls=[{LN:'Layer_0',FR:[{I:0,DU:a.len,E:[]}]}];[...vis].reverse().forEach(l=>{const FR=[];for(let q=0;q<a.len;q++){const{E,key}=el(l,a.s+q),z=FR[FR.length-1];if(z&&z.key==key)z.DU++;else FR.push({I:q,DU:1,E,key})}Ls.push({LN:l.n,FR:FR.map(({key,...r})=>r)})});return{SN:a.n,TL:{L:Ls}}});
let Rt=0;const lab=[],ins=[];anims.forEach(a=>{lab.push({N:a.n,I:Rt,DU:a.len,E:[]});for(let q=0;q<a.len;q++)ins.push({I:Rt+q,DU:1,E:[{SI:{SN:a.n,IN:'',ST:'G',FF:q,LP:'LP',TRP:{x:0,y:0},M3D:ID}}]});Rt+=a.len});
const root=n+' ALL ANIMS',A={AN:{N:n,STI:{SI:{SN:root,IN:'',ST:'G',FF:0,LP:'PO',TRP:{x:0,y:0},M3D:ID}},SN:root,TL:{L:[{LN:'Layer_2',FR:lab},{LN:'Layer_3',FR:ins}]}},SD:{S:[...animSyms,...pieceSyms,...wp.values()]},MD:{FRT:fps}};
const R=AT.finish(eco?1:2),S={ATLAS:{SPRITES:R.sprites},meta:{app:'Toon Forge',version:'2.4',image:'spritemap1.png',format:'RGBA8888',size:{w:R.w,h:R.h},resolution:'1'}};
const ch={animations:anims.map(a=>({anim:a.n,name:a.n,fps:a.fps,loop:false,indices:[],offsets:[0,0]})),vocals_file:'',no_antialiasing:XQ.ip==='nn',image:'characters/'+n,position:[0,0],healthicon:'face',flip_x:false,healthbar_colors:[161,161,161],camera_position:[0,0],sing_duration:4,scale:1,_editor_isPlayer:false};
return{at:R.at,S,A,ch,n,info:R.info}}

// Autosave to project library (and legacy restore cleanup)
let _saveT = 0;
function scheduleSave() {
  clearTimeout(_saveT);
  _saveT = setTimeout(() => { _saveT = 0; flushAutoSave(); }, 1200);
}
window.scheduleSave = scheduleSave;
function flushAutoSave() {
  if (!dirty || E || document.body.classList.contains('hub-open')) return;
  if (!(layers.length || syms.length || currentProjId)) return;
  if (typeof window.pjPut === 'function') window.pjPut(true);
  else {
    const w = dirty;
    idb('put', 'auto', projData()).then(() => { if (dirty === w) dirty = 0; }).catch(() => {});
  }
}
setInterval(flushAutoSave, 15000);
addEventListener('pagehide', flushAutoSave);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') flushAutoSave();
});
if ($('#rsn')) $('#rsn').onclick = () => {
  $('#rs').classList.add('off');
  idb('put', 'auto', null).catch(() => {});
};

// Settings, theme & profiles
const PRO0 = {
  'Studio Coral': { m: 'dark', c1: '#ff4d6d', c2: '#ff758c', c3: '#22b8a6', c4: '#e6395a', base: '' },
  'Studio Yellow': { m: 'dark', c1: '#f5cc00', c2: '#ffe03d', c3: '#22b8a6', c4: '#eab800', base: '' },
  'Studio Red': { m: 'dark', c1: '#e5482e', c2: '#f26449', c3: '#22a094', c4: '#c9371f', base: '' },
  'Light Paper': { m: 'light', c1: '#ff4d6d', c2: '#ff758c', c3: '#0f8c81', c4: '#e6395a', base: '' },
  'Ocean Graphite': { m: 'dark', c1: '#3b82f6', c2: '#60a5fa', c3: '#14b8a6', c4: '#2563eb', base: '#141923' },
  'Classic Indigo': { m: 'dark', c1: '#6288e2', c2: '#62a4e2', c3: '#7562e2', c4: '#3d4bcd', base: '#150d2e' },
};
const PK = ['m', 'c1', 'c2', 'c3', 'c4', 'fs', 'hs', 'bgc', 'mb', 'sbar', 'base', 'bgAnim'];
let profs = { ...PRO0 };
try { Object.assign(profs, JSON.parse(localStorage.getItem('animprof') || 'null')); } catch (_) {}
const profSave = () => { try { localStorage.setItem('animprof', JSON.stringify(profs)); } catch (_) {} };
function profList() {
  const pf = $('#pf');
  if (!pf) return;
  const v = pf.value;
  pf.innerHTML = Object.keys(profs).map(k => `<option>${esc(k)}</option>`).join('');
  if (v && profs[v]) pf.value = v;
}

$('#tpre').innerHTML = THEMES.map(t =>
  `<button class="tcard" data-tp="${t.id}"><div class="tsw">${t.sw.map(c => `<i style="background:${c}"></i>`).join('')}</div><span>${t.name}</span></button>`
).join('');
$('#tpre').onclick = e => {
  const b = e.target.closest('[data-tp]');
  if (!b) return;
  const t = THEMES.find(x => x.id === b.dataset.tp);
  if (!t) return;
  Object.assign(cfg, { m: t.m, c1: t.c1, c2: t.c2, c3: t.c3, c4: t.c4, base: t.base });
  applyCfg();
  syncCfg();
};

const getSysDark = () => !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
const sysDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
window.getResolvedTheme = () => (cfg.m === 'auto' ? (getSysDark() ? 'dark' : 'light') : (cfg.m === 'light' ? 'light' : 'dark'));
function applyBaseSurface(theme) {
  const st = document.documentElement.style;
  const keys = ['--bg', '--p1', '--p2', '--p3', '--ln', '--ln2', '--ovb', '--ink', '--mut'];
  if (theme === 'light' || !cfg.base) {
    keys.forEach(k => st.removeProperty(k));
    return;
  }
  const B = cfg.base;
  st.setProperty('--p1', B);
  st.setProperty('--p2', `color-mix(in srgb, ${B} 88%, #ffffff)`);
  st.setProperty('--p3', `color-mix(in srgb, ${B} 78%, #ffffff)`);
  st.setProperty('--ln', `color-mix(in srgb, ${B} 82%, #ffffff)`);
  st.setProperty('--ln2', `color-mix(in srgb, ${B} 70%, #ffffff)`);
  st.setProperty('--bg', `color-mix(in srgb, ${B} 72%, #000000)`);
  st.setProperty('--ovb', `color-mix(in srgb, ${B} 94%, transparent)`);
}

function hexLum(hex) {
  const h = String(hex || '#000000').replace('#', '');
  const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h.padEnd(6, '0');
  const [r, g, b] = [0, 2, 4].map(i => {
    const v = (parseInt(full.slice(i, i + 2), 16) || 0) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function applyAccentContrast(theme) {
  const r = document.documentElement;
  const c1 = cfg.c1 || PAL.c1;
  const c4 = cfg.c4 || PAL.c4;
  const c1Light = hexLum(c1) > 0.36;
  const c4Light = hexLum(c4) > 0.36;
  r.style.setProperty('--on-c1', c1Light ? '#141416' : '#ffffff');
  r.style.setProperty('--on-acc', c4Light ? '#141416' : '#ffffff');
  r.style.setProperty('--c1-txt', theme === 'light' && c1Light ? `color-mix(in srgb, ${c1} 58%, #141416)` : c1);
  r.classList.toggle('c1-dark-ink', c1Light);
  r.classList.toggle('acc-dark-ink', c4Light);
}

const ACCENT_NAMES = {
  '#ff4d6d': 'Coral', '#ff00a8': 'Magenta', '#f5cc00': 'Yellow',
  '#7c4dff': 'Violet', '#e838ff': 'Orchid', '#00a8ff': 'Blue', '#00e07a': 'Emerald',
};
function syncSetLabels() {
  const mLbl = cfg.m === 'auto'
    ? tr(getSysDark() ? 'Auto (Dark)' : 'Auto (Light)')
    : tr(cfg.m === 'light' ? 'Light' : 'Dark');
  const cHex = String(cfg.c1 || PAL.c1).toLowerCase();
  const cLbl = ACCENT_NAMES[cHex] ? tr(ACCENT_NAMES[cHex]) : cHex.toUpperCase();
  if ($('#set-app-sub')) $('#set-app-sub').textContent = `${mLbl} · ${cLbl}`;
  if ($('#set-acc-dot')) $('#set-acc-dot').style.background = cfg.c1 || PAL.c1;
  const isTr = !!(cfg.bgt || cfg.bgPat === 'transparent');
  const bgBtn = $('#set-bgc-btn');
  if (bgBtn) {
    bgBtn.classList.toggle('is-tr', isTr);
    bgBtn.style.background = isTr
      ? 'repeating-conic-gradient(#888 0 25%,#ccc 0 50%) 0 0/10px 10px'
      : (cfg.bgc || '#ffffff');
  }
  if ($('#set-bgc-v')) $('#set-bgc-v').textContent = isTr ? tr('Transparent') : String(cfg.bgc || '#FFFFFF').toUpperCase();
  if ($('#set-hs-v')) $('#set-hs-v').textContent = `${cfg.hs || 10} px`;
  if ($('#set-fs-v')) $('#set-fs-v').textContent = `${cfg.fs || 14} px`;
  if ($('#set-vol-v')) $('#set-vol-v').textContent = `${Math.round((cfg.vol ?? 0.3) * 100)}%`;
  if ($('#set-full-v')) $('#set-full-v').textContent = tr(document.fullscreenElement ? 'On' : 'Off');
  if ($('#set-mus-sub') && typeof window.__SMM_MUS_LABEL === 'function') {
    $('#set-mus-sub').textContent = window.__SMM_MUS_LABEL();
  }
  if ($('#set-proj-sub')) $('#set-proj-sub').textContent = `${W}×${H} · ${fps} fps`;
  if ($('#set-open-projcfg')) $('#set-open-projcfg').hidden = document.body.classList.contains('hub-open');
}
window.syncSetLabels = syncSetLabels;

function applyCfg() {
  const r = document.documentElement;
  const theme = window.getResolvedTheme();
  r.dataset.theme = theme;
  const cs = theme === 'light' ? 'only light' : 'dark';
  r.style.colorScheme = cs;
  if (document.body) document.body.style.colorScheme = cs;
  const mcs = $('#meta-cs');
  if (mcs) mcs.setAttribute('content', cs);
  const mt = $('#meta-theme');
  if (mt) mt.setAttribute('content', theme === 'light' ? '#ffffff' : (cfg.base || '#1d1d1f'));
  r.classList.remove('custom-cursors');
  r.classList.toggle('no-bg-anim', cfg.bgAnim === 0);
  r.style.setProperty('--c1', cfg.c1 || PAL.c1);
  r.style.setProperty('--c2', cfg.c2 || PAL.c2);
  r.style.setProperty('--c3', cfg.c3 || PAL.c3);
  r.style.setProperty('--c4', cfg.c4 || PAL.c4);
  if (cfg.symW) r.style.setProperty('--sym-w', Math.max(200, Math.min(460, +cfg.symW)) + 'px');
  else r.style.removeProperty('--sym-w');
  if (cfg.inspW) r.style.setProperty('--insp-w', Math.max(200, Math.min(460, +cfg.inspW)) + 'px');
  else r.style.removeProperty('--insp-w');
  applyAccentContrast(theme);
  document.body.style.fontSize = (cfg.fs || 14) + 'px';
  applyBaseSurface(theme);
  if ($('#mb')) $('#mb').classList.toggle('show', !!cfg.mb);
  if ($('#sb')) $('#sb').classList.toggle('show', !!cfg.sbar);
  cv.classList.toggle('trans', !!(cfg.bgt || cfg.bgPat === 'transparent'));
  if ($('#bonion')) $('#bonion').classList.toggle('on', !!onion);
  syncSetLabels();
  if (typeof window.__SMM_SYNC_HUB_THEME === 'function') window.__SMM_SYNC_HUB_THEME();
  saveCfg();
  draw();
}

function syncCfg() {
  $$('#tpre .tcard').forEach(b => {
    const t = THEMES.find(x => x.id === b.dataset.tp);
    b.classList.toggle('on', !!(t && t.m === cfg.m && t.c1.toLowerCase() === (cfg.c1 || '').toLowerCase() && (t.base || '').toLowerCase() === (cfg.base || '').toLowerCase()));
  });
  $$('#set [data-k]').forEach(i => { if (cfg[i.dataset.k] !== undefined) i.value = cfg[i.dataset.k]; });
  if ($('#abga')) $('#abga').checked = cfg.bgAnim !== 0;
  if ($('#asm')) $('#asm').checked = !!cfg.simple;
  if ($('#atlo')) $('#atlo').checked = !!cfg.tlo;
  if ($('#amb')) $('#amb').checked = !!cfg.mb;
  if ($('#asb')) $('#asb').checked = !!cfg.sbar;
  if ($('#abase')) $('#abase').value = cfg.base || '#1d1d1f';
  if ($('#abgt')) $('#abgt').checked = !!(cfg.bgt || cfg.bgPat === 'transparent');
  if ($('#inf')) $('#inf').checked = !!cfg.inf;
  if ($('#fad')) $('#fad').checked = cfg.fad !== 0;
  if ($('#agsz')) $('#agsz').value = cfg.gsz || 48;
  if ($('#asfx')) $('#asfx').checked = !!cfg.sfx;
  if ($('#avol')) $('#avol').value = Math.round((cfg.vol ?? 0.3) * 100);
  $$('[data-lg]').forEach(b => b.classList.toggle('on', b.dataset.lg === cfg.lang));
  syncSetLabels();
  profList();
}

const onSysTheme = () => { if (cfg.m === 'auto') applyCfg(); };
if (sysDark) {
  if (typeof sysDark.addEventListener === 'function') sysDark.addEventListener('change', onSysTheme);
  else if (typeof sysDark.addListener === 'function') sysDark.addListener(onSysTheme);
}
const recheckAutoTheme = () => {
  if (cfg.m === 'auto' && document.documentElement.dataset.theme !== (getSysDark() ? 'dark' : 'light')) applyCfg();
};
window.recheckAutoTheme = recheckAutoTheme;
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') recheckAutoTheme(); });
addEventListener('focus', recheckAutoTheme);
document.addEventListener('fullscreenchange', syncSetLabels);
if ($('#st')) $('#st').onclick = () => { syncCfg(); $('#set').classList.remove('off'); };
if ($('#sx')) $('#sx').onclick = () => $('#set').classList.add('off');
if ($('#set-open-kbd')) $('#set-open-kbd').onclick = () => $('#kbdmd').classList.remove('off');
if ($('#kbdx')) $('#kbdx').onclick = () => $('#kbdmd').classList.add('off');
if ($('#set-open-app')) $('#set-open-app').onclick = () => { if (typeof window.openAppView === 'function') window.openAppView(); };
if ($('#set-open-projcfg')) $('#set-open-projcfg').onclick = () => openNp('resize');
if ($('#set-open-mus')) $('#set-open-mus').onclick = () => { if (typeof window.openMusicModal === 'function') window.openMusicModal(); };
if ($('#set-fs')) $('#set-fs').onclick = () => {
  if (!document.fullscreenEnabled && !document.documentElement.requestFullscreen) {
    toast('Fullscreen is not supported in this view');
    return;
  }
  const p = document.fullscreenElement
    ? document.exitFullscreen?.()
    : document.documentElement.requestFullscreen?.();
  if (p && typeof p.catch === 'function') {
    p.catch(() => toast('Fullscreen is blocked in this view'));
  }
};
if ($('#set-rlay')) $('#set-rlay').onclick = () => {
  delete cfg.symW;
  delete cfg.inspW;
  delete cfg.tlh;
  const r = document.documentElement.style;
  r.removeProperty('--sym-w');
  r.removeProperty('--insp-w');
  const fsEl = $('#fs');
  if (fsEl) fsEl.style.height = '';
  saveCfg();
  fit();
  applyZ();
  if (typeof thumbs === 'function') thumbs();
  toast('Panel layout reset');
};
if ($('#set-bgc-btn')) $('#set-bgc-btn').onclick = () => {
  if (typeof window.openColorPicker === 'function') {
    window.openColorPicker({
      color: cfg.bgc || '#ffffff',
      transparent: !!(cfg.bgt || cfg.bgPat === 'transparent'),
      allowTransparent: true,
      onApply: (hex, isTr) => {
        cfg.bgt = isTr ? 1 : 0;
        if (isTr) {
          cfg.bgPat = 'transparent';
        } else {
          cfg.bgc = hex;
          cfg.bgPat = 'solid';
        }
        dirty++; scheduleSave();
        applyCfg();
        syncCfg();
        if (typeof thumbs === 'function') thumbs();
      },
    });
  } else {
    const inp = $('#set [data-k="bgc"]');
    if (inp) inp.click();
  }
};
$$('#set [data-k]').forEach(i => {
  i.oninput = () => {
    cfg[i.dataset.k] = i.type === 'range' ? +i.value : i.value;
    if (i.dataset.k === 'bgc') { cfg.bgPat = 'solid'; cfg.bgt = 0; dirty++; scheduleSave(); }
    applyCfg();
    syncCfg();
  };
});
if ($('#abga')) $('#abga').onchange = e => { cfg.bgAnim = e.target.checked ? 1 : 0; applyCfg(); };
if ($('#amb')) $('#amb').onchange = e => { cfg.mb = e.target.checked ? 1 : 0; applyCfg(); };
if ($('#asb')) $('#asb').onchange = e => { cfg.sbar = e.target.checked ? 1 : 0; applyCfg(); };
if ($('#abgt')) $('#abgt').onchange = e => {
  cfg.bgt = e.target.checked ? 1 : 0;
  cfg.bgPat = cfg.bgt ? 'transparent' : (cfg.bgPat === 'transparent' ? 'solid' : cfg.bgPat);
  dirty++; scheduleSave();
  applyCfg();
  syncCfg();
  if (typeof thumbs === 'function') thumbs();
};
if ($('#agsz')) $('#agsz').onchange = e => { cfg.gsz = Math.max(8, Math.min(512, +e.target.value || 48)); applyCfg(); };
if ($('#sr')) $('#sr').onclick = () => {
  const keep = {
    pn: cfg.pn, lang: cfg.lang, bgc: cfg.bgc, bgt: cfg.bgt, bgPat: cfg.bgPat, bgImg: cfg.bgImg,
    hubProjDetails: cfg.hubProjDetails, hubMovieDetails: cfg.hubMovieDetails,
    hubProjSort: cfg.hubProjSort, hubProjDir: cfg.hubProjDir,
    hubMovieSort: cfg.hubMovieSort, hubMovieDir: cfg.hubMovieDir,
  };
  cfg = { ...DEF, ...keep };
  applyCfg(); syncCfg();
  toast('Default appearance restored');
};
if ($('#pfs')) $('#pfs').onclick = () => {
  const n = $('#pfn').value.trim();
  if (!n) return toast('Give the profile a name');
  profs[n] = Object.fromEntries(PK.map(k => [k, cfg[k]]));
  profSave(); profList(); $('#pf').value = n; $('#pfn').value = '';
  toast('Profile saved');
};
if ($('#pfa')) $('#pfa').onclick = () => {
  const p = profs[$('#pf').value];
  if (p) { Object.assign(cfg, p); applyCfg(); syncCfg(); }
};
if ($('#pfd')) $('#pfd').onclick = () => {
  const n = $('#pf').value;
  if (n && !PRO0[n]) { delete profs[n]; profSave(); profList(); }
};

// Audio (lazy WebAudio for click SFX; music playlist managed in timeline.js)
const b64 = x => Uint8Array.from(atob(x), c => c.charCodeAt(0)).buffer;
window.b64 = b64;
window.__SMM_MUS = typeof MUS !== 'undefined' ? MUS : '';
const AU = {};
async function auInit() {
  if (AU.fail) return;
  if (AU.ctx) { if (AU.ctx.state === 'suspended') AU.ctx.resume().catch(() => {}); return; }
  if (typeof CLK === 'undefined' || !CLK) { AU.fail = 1; return; }
  try {
    AU.ctx = new (window.AudioContext || window.webkitAudioContext)();
    AU.clk = await AU.ctx.decodeAudioData(b64(CLK));
  } catch (_) { AU.fail = 1; }
}
function setMus() {
  if (typeof window.openMusicModal === 'function') window.openMusicModal();
}
function clickSfx() {
  if (!AU.ctx || !AU.clk || !cfg.sfx) return;
  try {
    const n = AU.ctx.createBufferSource(), g = AU.ctx.createGain();
    n.buffer = AU.clk; g.gain.value = 0.5;
    n.connect(g).connect(AU.ctx.destination);
    n.start();
  } catch (_) {}
}
document.addEventListener('pointerdown', e => {
  if (cfg.sfx && e.target.closest('button, [data-fr], [data-l], [data-s]')) {
    auInit();
    clickSfx();
  }
}, true);
if ($('#asfx')) $('#asfx').onchange = e => { cfg.sfx = e.target.checked ? 1 : 0; applyCfg(); };
if ($('#avol')) $('#avol').oninput = e => {
  cfg.vol = Math.max(0, Math.min(1, e.target.value / 100));
  if (typeof window.setMusicVolume === 'function') window.setMusicVolume(cfg.vol);
  if ($('#set-vol-v')) $('#set-vol-v').textContent = `${Math.round(cfg.vol * 100)}%`;
  saveCfg();
};

// Classic menu bar & main project popover menu
var MN = {
  File: [
    ['New project', '', () => openNp('new')],
    ['Project settings', '', () => openNp('resize')],
    ['Back to projects', '', () => $('#mbtn').click()],
    ['Save project', 'Ctrl+S', () => saveProj(false)],
    ['Export backup (.json)', '', () => saveProj(true)],
    ['Open project', '', () => $('#fpj').click()],
    ['Import PNGs', 'Ctrl+O', () => { imode = 'sym'; $('#fi').click(); }],
    ['Import animated sequence', '', () => { imode = 'anim'; $('#fi').click(); }],
    ['Import spritemap', '', () => $('#fsm').click()],
    ['Export', 'Ctrl+E', openExport],
  ],
  Edit: [
    ['Undo', 'Ctrl+Z', () => $('#un').click()],
    ['Redo', 'Ctrl+Y', () => $('#re').click()],
    ['Duplicate layer', 'Ctrl+D', dupLayer],
    ['Copy pose', '', copyPose],
    ['Paste pose', '', pastePose],
    ['Delete frame', 'Del', () => delFrame(cur)],
    ['Delete layer', '', delAll],
  ],
  View: [
    ['Zoom in', '+', () => $('#zp').click()],
    ['Zoom out', '−', () => $('#zm').click()],
    ['Fit to screen', '0', () => $('#zf').click()],
    ['Onion skin', 'O', () => { if ($('#bonion')) $('#bonion').click(); }, () => !!onion],
    ['Onion skin settings', '', () => openOnionPop($('#bonion'))],
    ['Guide grid', '#', () => { cfg.grid = cfg.grid ? 0 : 1; applyCfg(); }, () => !!cfg.grid],
    ['Guides & snapping', '', () => { cfg.snap = cfg.snap ? 0 : 1; applyCfg(); }, () => !!cfg.snap],
    ['Striped background', '', () => { cfg.bgAnim = cfg.bgAnim === 0 ? 1 : 0; applyCfg(); }, () => cfg.bgAnim !== 0],
    ['View mode', '', () => vmSet(1)],
    ['Parts', 'Tab', () => tab(!symOpen), () => symOpen],
  ],
  Animation: [
    ['Play / pause', 'Space', togglePlay],
    ['Camera preview', '', () => $('#pl').click()],
    ['New frame', 'N', () => addFL(0)],
    ['Empty frame', 'E', () => addFL(2)],
    ['Animations (groups)', 'G', () => openGrp()],
    ['Music playlist', 'M', () => { if (typeof window.openMusicModal === 'function') window.openMusicModal(); }],
  ],
  Help: [
    ['Keyboard shortcuts', 'F1', () => $('#kbdmd').classList.remove('off')],
    ['Settings', '', () => { syncCfg(); $('#set').classList.remove('off'); }],
  ],
};
const PROJ_MENU = [
  ['Back to projects', '', () => { if (typeof window.openHub === 'function') window.openHub(); }],
  ['New project', '', () => openNp('new')],
  ['Project settings', '', () => openNp('resize')],
  ['sep'],
  ['Save project', 'Ctrl+S', () => saveProj(false)],
  ['Export backup (.json)', '', () => saveProj(true)],
  ['Open project', '', () => $('#fpj').click()],
  ['Import spritemap', '', () => $('#fsm').click()],
  ['sep'],
  ['Onion skin settings', '', () => openOnionPop($('#bonion'))],
  ['Guide grid', '#', () => { cfg.grid = cfg.grid ? 0 : 1; applyCfg(); }, () => !!cfg.grid],
  ['Guides & snapping', '', () => { cfg.snap = cfg.snap ? 0 : 1; applyCfg(); }, () => !!cfg.snap],
  ['Striped background', '', () => { cfg.bgAnim = cfg.bgAnim === 0 ? 1 : 0; applyCfg(); }, () => cfg.bgAnim !== 0],
  ['Music playlist', 'M', () => { if (typeof window.openMusicModal === 'function') window.openMusicModal(); }, () => !!(window.__SMM_MUS_PLAYING && window.__SMM_MUS_PLAYING())],
  ['View mode', '', () => vmSet(1)],
  ['sep'],
  ['Keyboard shortcuts', 'F1', () => $('#kbdmd').classList.remove('off')],
];
let activeDdList = [];

function renderMenuBar() {
  const mb = $('#mb');
  if (!mb) return;
  mb.innerHTML = Object.keys(MN).map(k => `<button data-m="${k}">${esc(tr(k))}</button>`).join('');
}
function showDd(key, items, anchor) {
  const d = $('#dd');
  if (d.dataset.k === key && !d.classList.contains('off')) { d.classList.add('off'); return; }
  closePopovers();
  d.dataset.k = key;
  activeDdList = items;
  d.innerHTML = items.map((m, i) => m[0] === 'sep'
    ? '<div class="pop-sep"></div>'
    : `<button data-i="${i}"><span>${m[3] && m[3]() ? '✓ ' : ''}${esc(tr(m[0]))}</span>${m[1] ? `<kbd>${esc(tr(m[1]))}</kbd>` : ''}</button>`
  ).join('');
  placePopover(d, anchor);
}
renderMenuBar();
$('#mb').onclick = e => {
  const b = e.target.closest('[data-m]');
  if (!b) return;
  showDd(b.dataset.m, MN[b.dataset.m], b);
};
$('#mbtn').onclick = async e => {
  e.stopPropagation();
  if (typeof window.openHub === 'function') {
    stopPlay();
    if (!E && (layers.length || syms.length || currentProjId) && typeof window.pjPut === 'function') {
      await window.pjPut(true);
    }
    window.openHub();
  } else {
    showDd('__proj', PROJ_MENU, $('#mbtn'));
  }
};
$('#dd').onclick = e => {
  const b = e.target.closest('[data-i]');
  if (!b) return;
  const item = activeDdList[+b.dataset.i];
  $('#dd').classList.add('off');
  if (item && item[2]) item[2]();
};
document.addEventListener('pointerdown', e => {
  if (!e.target.closest('#mb, #mbtn, #bmore, #dd, .pop, [data-sm], #ladd-imp, #hcpop, [data-hcm]')) closePopovers();
  if (typeof window.closeAccPop === 'function' && !e.target.closest('#accpop, [data-avc="custom"]')) window.closeAccPop();
}, true);

$$('.md').forEach(m => {
  m.addEventListener('click', e => {
    if (e.target === m && m.id !== 'sheet' && m.id !== 'confmd') {
      m.classList.add('off');
      if (m.id === 'prev') { clearInterval(ptm); ptm = 0; }
      if (m.id === 'rn') rnCustomCb = null;
      if (m.id === 'mview' && typeof window.closeMovieViewer === 'function') window.closeMovieViewer();
    }
  });
});
$$('.fscreen').forEach(fs => {
  fs.addEventListener('click', e => {
    if (e.target === fs) {
      fs.classList.add('off');
      if (fs.id === 'fpspick' && typeof window.stopFpsAnim === 'function') window.stopFpsAnim();
      if (fs.id === 'appview' && typeof window.closeAccPop === 'function') window.closeAccPop();
    }
  });
});

// Keyboard shortcuts
addEventListener('keydown', e => {
  const k = e.key, kl = k.toLowerCase(), c = e.ctrlKey || e.metaKey;
  const tg = e.target.tagName, ty = e.target.type;
  const inText = tg === 'TEXTAREA' || tg === 'SELECT' || (tg === 'INPUT' && ty !== 'range' && ty !== 'checkbox');

  if (k === 'Escape') {
    if (typeof window.closeTopOverlay === 'function' && window.closeTopOverlay()) return;
    const mds = [...document.querySelectorAll('.md:not(.off)')];
    const topMd = mds[mds.length - 1];
    if (topMd) {
      if (topMd.id === 'sheet' && exporting) return;
      topMd.classList.add('off');
      if (topMd.id === 'prev') { clearInterval(ptm); ptm = 0; }
      if (topMd.id === 'sheet') stopExPrev();
      if (topMd.id === 'rn') rnCustomCb = null;
    } else if (window.__SMM_SEL && window.__SMM_SEL.active) {
      window.__SMM_SEL.set(0);
    } else {
      closePopovers();
    }
    return;
  }
  if (inText) return;
  if (document.body.classList.contains('hub-open')) return;
  if (document.querySelector('.fscreen:not(.off), .bsheet-bg:not(.off), .drawer-bg:not(.off)')) return;

  const pv = !$('#prev').classList.contains('off');
  const md = document.querySelector('.md:not(.off)');
  if (k === ' ') {
    e.preventDefault();
    if (pv) $('#pp').click();
    else if (!md) togglePlay();
    return;
  }
  if (md) return;

  if (c) {
    if (kl === 'z') { e.preventDefault(); $(e.shiftKey ? '#re' : '#un').click(); }
    else if (kl === 'y') { e.preventDefault(); $('#re').click(); }
    else if (kl === 's') { e.preventDefault(); saveProj(); }
    else if (kl === 'o') { e.preventDefault(); imode = 'sym'; $('#fi').click(); }
    else if (kl === 'e') { e.preventDefault(); openExport(); }
    else if (kl === 'd') { e.preventDefault(); dupLayer(); }
    return;
  }

  if (kl === 'v') setRailTool('move', { sub: 'size' });
  else if (kl === 's') setRailTool('move', { sub: 'size' });
  else if (kl === 'r') setRailTool('move', { sub: 'rot' });
  else if (kl === 'k') setRailTool('skew');
  else if (kl === 'p') setRailTool('persp');
  else if (kl === 'b') setRailTool('sel', { toggle: true });
  else if (kl === 'c') setRailTool('cam');
  else if (k === 'ArrowLeft') { stopPlay(); e.shiftKey ? mv(-1) : go(-1); }
  else if (k === 'ArrowRight') { stopPlay(); e.shiftKey ? mv(1) : go(1); }
  else if (k === 'ArrowUp' && sel < layers.length - 1) { pick(sel + 1); ui(); }
  else if (k === 'ArrowDown' && sel > 0) { pick(sel - 1); ui(); }
  else if (k === 'Home') { stopPlay(); cur = 0; ui(); }
  else if (k === 'End') { stopPlay(); cur = frames - 1; ui(); }
  else if (kl === 'n') addFL(0);
  else if (kl === 'e') addFL(2);
  else if (k === 'Delete' || k === 'Backspace') { if (e.shiftKey) delHere(); else delFrame(cur); }
  else if (kl === 'l') openInsp('lay');
  else if (kl === 't') openInsp('adj');
  else if (kl === 'f') openInsp('fx');
  else if (kl === 'g') openGrp();
  else if (kl === 'o') { if ($('#bonion')) $('#bonion').click(); }
  else if (kl === 'm') { if (typeof window.openMusicModal === 'function') window.openMusicModal(); }
  else if (k === '#') { cfg.grid = cfg.grid ? 0 : 1; applyCfg(); }
  else if (k === 'Tab') { e.preventDefault(); tab(!symOpen); }
  else if (k === '+' || k === '=') $('#zp').click();
  else if (k === '-') $('#zm').click();
  else if (k === '0') $('#zf').click();
  else if (k === '[' || k === ']') { k === ']' ? addTick() : subTick(); }
  else if (k === 'F1') { e.preventDefault(); $('#kbdmd').classList.remove('off'); }
});

// Translation (English default, Portuguese, Spanish)
var TR = {
  'File': ['Arquivo', 'Archivo'], 'Edit': ['Editar', 'Editar'], 'View': ['Ver', 'Ver'],
  'Animation': ['Animação', 'Animación'], 'Help': ['Ajuda', 'Ayuda'],
  'Projects': ['Projetos', 'Proyectos'], 'Movies': ['Filmes', 'Películas'], 'Movie': ['Filme', 'Película'],
  'Menu': ['Menu', 'Menú'], 'Close': ['Fechar', 'Cerrar'], 'Back': ['Voltar', 'Volver'],
  'Next': ['Próximo', 'Siguiente'], 'Skip': ['Pular', 'Omitir'], 'Finish': ['Concluir', 'Finalizar'],
  'Add': ['Adicionar', 'Añadir'], 'Open': ['Abrir', 'Abrir'], 'Save': ['Salvar', 'Guardar'],
  'Apply': ['Aplicar', 'Aplicar'], 'Cancel': ['Cancelar', 'Cancelar'], 'Done': ['Concluir', 'Listo'],
  'Confirm': ['Confirmar', 'Confirmar'], 'Delete': ['Apagar', 'Borrar'], 'Remove': ['Remover', 'Quitar'],
  'Rename': ['Renomear', 'Renombrar'], 'Duplicate': ['Duplicar', 'Duplicar'], 'Move': ['Mover', 'Mover'],
  'Export': ['Exportar', 'Exportar'], 'Download': ['Baixar', 'Descargar'], 'Share': ['Compartilhar', 'Compartir'],
  'Preview': ['Prévia', 'Vista previa'], 'Play': ['Reproduzir', 'Reproducir'], 'Pause': ['Pausar', 'Pausar'],
  'Got it': ['Entendi', 'Entendido'], 'On': ['Ativado', 'Activado'], 'Off': ['Desativado', 'Desactivado'],
  'Yes': ['Sim', 'Sí'], 'No': ['Não', 'No'], 'All': ['Todas', 'Todas'], 'None': ['Nenhum', 'Ninguno'],
  'Select': ['Selecionar', 'Seleccionar'], 'Selected': ['Selecionado', 'Seleccionado'], 'Clear': ['Limpar', 'Limpiar'],
  'Space': ['Espaço', 'Espacio'], 'error': ['erro', 'error'], 'file': ['arquivo', 'archivo'],
  'Parts': ['Peças', 'Piezas'], 'Layers': ['Camadas', 'Capas'], 'Layer': ['Camada', 'Capa'],
  'Adjust': ['Ajustes', 'Ajustes'], 'Effects': ['Efeitos', 'Efectos'], 'More': ['Mais', 'Más'],
  'Frames': ['Quadros', 'Cuadros'], 'Frame': ['Quadro', 'Cuadro'], 'frames': ['quadros', 'cuadros'],
  'frame': ['quadro', 'cuadro'], 'animations': ['animações', 'animaciones'], 'animation': ['animação', 'animación'],
  'Animations': ['Animações', 'Animaciones'], 'Animations (groups)': ['Animações (grupos)', 'Animaciones (grupos)'],
  'Folders': ['Pastas', 'Carpetas'], 'Folder': ['Pasta', 'Carpeta'], 'No folder': ['Sem pasta', 'Sin carpeta'],
  'Undo': ['Desfazer', 'Deshacer'], 'Redo': ['Refazer', 'Rehacer'],
  'Transform': ['Transformar', 'Transformar'], 'Free': ['Livre', 'Libre'], 'Rotate': ['Girar', 'Girar'],
  'Skew': ['Inclinar', 'Inclinar'], 'Perspective': ['Perspectiva', 'Perspectiva'],
  'Lasso': ['Laço', 'Lazo'], 'Box': ['Caixa', 'Caja'], 'Camera': ['Câmera', 'Cámara'],
  'Lasso select': ['Seleção por laço', 'Selección por lazo'], 'Warp': ['Deformar', 'Deformar'],
  'Onion skin': ['Cebola', 'Papel cebolla'], 'Onion skin settings': ['Configurar cebola', 'Ajustes de papel cebolla'],
  'Before': ['Antes', 'Antes'], 'After': ['Depois', 'Después'], 'Opacity': ['Opacidade', 'Opacidad'],
  'Tint before/after': ['Colorir antes/depois', 'Colorear antes/después'],
  'Guide grid': ['Grade guia', 'Cuadrícula guía'], 'Guides & snapping': ['Guias e encaixe', 'Guías y ajuste'],
  'Striped background': ['Fundo com linhas', 'Fondo con líneas'],
  'Animated striped background': ['Fundo animado com linhas', 'Fondo animado con líneas'],
  'View mode': ['Modo visualização', 'Modo vista'], 'Exit view mode': ['Sair da visualização', 'Salir de vista'],
  'Zoom in': ['Aproximar', 'Acercar'], 'Zoom out': ['Afastar', 'Alejar'], 'Fit to screen': ['Ajustar à tela', 'Ajustar a pantalla'],
  'Import PNG': ['Importar PNG', 'Importar PNG'], 'Import PNGs': ['Importar PNGs', 'Importar PNGs'],
  '+ Sequence': ['+ Sequência', '+ Secuencia'], '+ Folder': ['+ Pasta', '+ Carpeta'],
  'Import animated sequence': ['Importar sequência animada', 'Importar secuencia animada'],
  'Import spritemap': ['Importar spritemap', 'Importar spritemap'],
  'Import your parts': ['Importe suas peças', 'Importa tus piezas'],
  'Search parts...': ['Buscar peças...', 'Buscar piezas...'],
  'Batch select': ['Seleção múltipla', 'Selección múltiple'], 'Move to folder': ['Mover para pasta', 'Mover a carpeta'],
  'Sort by newest': ['Mais recentes', 'Más recientes'], 'Sort by name (A–Z)': ['Nome (A–Z)', 'Nombre (A–Z)'],
  'Sort by frames': ['Mais quadros', 'Más cuadros'], 'Sort by folder': ['Por pasta', 'Por carpeta'],
  'Newest': ['Recentes', 'Recientes'], 'Name': ['Nome', 'Nombre'], 'Name (A–Z)': ['Nome (A–Z)', 'Nombre (A–Z)'],
  'Grid view': ['Grade', 'Cuadrícula'], 'List view': ['Lista', 'Lista'], 'All folders': ['Todas as pastas', 'Todas las carpetas'],
  'Unsorted': ['Sem pasta', 'Sin carpeta'], 'Select all': ['Marcar tudo', 'Seleccionar todo'],
  '+ Frame': ['+ Quadro', '+ Cuadro'], '+ Empty': ['+ Vazio', '+ Vacío'],
  'New frame': ['Novo quadro', 'Nuevo cuadro'], 'Empty frame': ['Quadro vazio', 'Cuadro vacío'],
  'Delete frame': ['Apagar quadro', 'Borrar cuadro'], 'Delete layer': ['Apagar camada', 'Borrar capa'],
  'Duplicate layer': ['Duplicar camada', 'Duplicar capa'], 'Copy pose': ['Copiar pose', 'Copiar pose'],
  'Paste pose': ['Colar pose', 'Pegar pose'], 'Flip H': ['Espelhar H', 'Voltear H'], 'Flip V': ['Espelhar V', 'Voltear V'],
  'Center': ['Centralizar', 'Centrar'], 'Reset': ['Zerar', 'Restablecer'], 'Unlock': ['Destravar', 'Desbloquear'],
  'Lock': ['Travar', 'Bloquear'], 'Pivot X (%)': ['Pivô X (%)', 'Pivote X (%)'], 'Pivot Y (%)': ['Pivô Y (%)', 'Pivote Y (%)'],
  'Center pivot': ['Centralizar pivô', 'Centrar pivote'], 'Apply to all': ['Aplicar em todos', 'Aplicar a todos'],
  'Rotation': ['Rotação', 'Rotación'], 'Width %': ['Largura %', 'Ancho %'], 'Height %': ['Altura %', 'Alto %'],
  'Skew X': ['Inclinar X', 'Inclinar X'], 'Skew Y': ['Inclinar Y', 'Inclinar Y'],
  'Saturation': ['Saturação', 'Saturación'], 'Brightness': ['Luminosidade', 'Brillo'], 'Hue': ['Tom', 'Tono'],
  'Tint': ['Colorir', 'Teñir'], 'Tint color': ['Cor do filtro', 'Color de tinte'],
  'Outline': ['Contorno', 'Contorno'], 'Outline color': ['Cor do contorno', 'Color de contorno'],
  'Glow': ['Brilho', 'Resplandor'], 'Quick styles': ['Estilos rápidos', 'Estilos rápidos'],
  'Motion (Tween)': ['Movimento (Tween)', 'Movimiento (Tween)'], 'No tween': ['Sem tween', 'Sin tween'],
  'Linear': ['Linear', 'Lineal'], 'Smooth': ['Suave', 'Suave'], 'Ease in': ['Acelerar', 'Acelerar'],
  'Ease out': ['Frear', 'Frenar'], 'Bounce': ['Quique', 'Rebote'],
  'Elastic': ['Elástico', 'Elástico'], 'Parent': ['Seguir camada', 'Seguir capa'], 'Mask': ['Máscara', 'Máscara'],
  'Clean': ['Limpo', 'Limpio'], 'Shadow': ['Sombra', 'Sombra'], 'Neon': ['Neon', 'Neón'],
  'White flash': ['Flash branco', 'Destello blanco'], 'Dark': ['Escuro', 'Oscuro'], 'Light': ['Claro', 'Claro'],
  'Auto': ['Automático', 'Automático'], 'Vintage': ['Retrô', 'Retro'], 'Vibrant': ['Vibrante', 'Vibrante'],
  'Silhouette': ['Silhueta', 'Silueta'], 'Grayscale': ['Cinza', 'Grises'], 'Warm': ['Quente', 'Cálido'],
  'Cool': ['Frio', 'Frío'], 'Soft': ['Suave', 'Suave'], 'Ghost': ['Fantasma', 'Fantasma'],
  'Sticker': ['Adesivo', 'Sticker'], 'Hit': ['Dano', 'Golpe'], 'Hit flash': ['Flash de dano', 'Destello de daño'],
  'Frame card timeline': ['Timeline por quadros', 'Línea de tiempo por cuadros'],
  'Layer sheet timeline': ['Timeline por camadas', 'Línea de tiempo por capas'],
  'Camera preview': ['Prévia com câmera', 'Vista previa con cámara'],
  'Play / pause': ['Reproduzir / pausar', 'Reproducir / pausar'],
  'Save project': ['Salvar projeto', 'Guardar proyecto'], 'Export backup (.json)': ['Exportar backup (.json)', 'Exportar respaldo (.json)'],
  'Open project': ['Abrir projeto', 'Abrir proyecto'], 'Open file (.json)': ['Abrir arquivo (.json)', 'Abrir archivo (.json)'],
  'New project': ['Novo projeto', 'Nuevo proyecto'], 'Project settings': ['Configurações do projeto', 'Ajustes del proyecto'],
  'CREATE PROJECT': ['CRIAR PROJETO', 'CREAR PROYECTO'], 'SAVE CHANGES': ['SALVAR ALTERAÇÕES', 'GUARDAR CAMBIOS'],
  'Back to projects': ['Voltar aos projetos', 'Volver a proyectos'], 'Settings': ['Configurações', 'Ajustes'],
  'App settings': ['Configurações do app', 'Ajustes de la app'], 'Appearance': ['Aparência', 'Apariencia'],
  'Light & dark mode': ['Modo claro e escuro', 'Modo claro y oscuro'],
  'Accent color': ['Cor de destaque', 'Color de acento'], 'Custom color': ['Cor personalizada', 'Color personalizado'],
  'Color picker': ['Seletor de cor', 'Selector de color'], 'Canvas': ['Canvas', 'Lienzo'],
  'Canvas color': ['Cor do canvas', 'Color del lienzo'], 'Canvas size': ['Tamanho do canvas', 'Tamaño del lienzo'],
  'Canvas background': ['Fundo do canvas', 'Fondo del lienzo'], 'Transparent': ['Transparente', 'Transparente'],
  'Frames per second': ['Quadros por segundo', 'Cuadros por segundo'],
  'Handle size': ['Tamanho das alças', 'Tamaño de controles'], 'Text size': ['Tamanho do texto', 'Tamaño del texto'],
  'Fullscreen': ['Tela cheia', 'Pantalla completa'], 'Toggle fullscreen': ['Alternar tela cheia', 'Alternar pantalla completa'],
  'Reset panel layout': ['Redefinir painéis', 'Restablecer paneles'],
  'Show tool tips': ['Mostrar dicas das ferramentas', 'Mostrar consejos de herramientas'],
  'Audio': ['Áudio', 'Audio'], 'Volume': ['Volume', 'Volumen'], 'Click sounds': ['Sons de clique', 'Sonidos de clic'],
  'Music playlist': ['Playlist de músicas', 'Lista de música'], 'Language': ['Idioma', 'Idioma'],
  'Shortcuts': ['Atalhos', 'Atajos'], 'Keyboard shortcuts': ['Atalhos de teclado', 'Atajos de teclado'],
  'Quick guide': ['Guia rápido', 'Guía rápida'], 'Guide': ['Guia', 'Guía'],
  'Tools': ['Ferramentas', 'Herramientas'], 'Gestures': ['Gestos', 'Gestos'], 'Workflow': ['Fluxo', 'Flujo'],
  'Start tour': ['Iniciar tour', 'Iniciar tour'], 'Replay tips': ['Rever dicas', 'Repetir consejos'],
  'Toon Forge': ['Toon Forge', 'Toon Forge'],
  'Reset appearance': ['Restaurar aparência', 'Restablecer apariencia'],
  'Classic menu bar': ['Barra de menu clássica', 'Barra de menú clásica'],
  'Status bar': ['Barra de status', 'Barra de estado'], 'Grid size': ['Tamanho da grade', 'Tamaño de cuadrícula'],
  'Transparent background': ['Fundo transparente', 'Fondo transparente'],
  'Coral': ['Coral', 'Coral'], 'Magenta': ['Magenta', 'Magenta'], 'Yellow': ['Amarelo', 'Amarillo'],
  'Violet': ['Violeta', 'Violeta'], 'Orchid': ['Orquídea', 'Orquídea'], 'Blue': ['Azul', 'Azul'], 'Emerald': ['Esmeralda', 'Esmeralda'],
  'Basic': ['Básico', 'Básico'], 'Studio': ['Estúdio', 'Estudio'], 'Retro': ['Retrô', 'Retro'],
  'Neutrals': ['Neutros', 'Neutros'], 'Pastel': ['Pastel', 'Pastel'], 'Chroma': ['Chroma', 'Chroma'],
  'Light paper': ['Papel claro', 'Papel claro'], 'Pure white': ['Branco puro', 'Blanco puro'],
  'Studio gray': ['Cinza estúdio', 'Gris estudio'], 'Dark graphite': ['Grafite escuro', 'Grafito oscuro'],
  'Clean grid': ['Grade limpa', 'Cuadrícula limpia'], 'Dotted': ['Pontilhado', 'Punteado'],
  'Custom image': ['Imagem personalizada', 'Imagen personalizada'],
  'Solid color · {hex}': ['Cor sólida · {hex}', 'Color sólido · {hex}'],
  'Classic (4×3)': ['Clássico (4×3)', 'Clásico (4×3)'],
  'Custom': ['Personalizado', 'Personalizado'], 'Date created': ['Data de criação', 'Fecha de creación'],
  'Last modified': ['Última modificação', 'Última modificación'], 'Export date': ['Data de exportação', 'Fecha de exportación'],
  'Project details': ['Detalhes do projeto', 'Detalles del proyecto'], 'Movie details': ['Detalhes do filme', 'Detalles de la película'],
  ' (newest)': [' (mais recentes)', ' (más recientes)'], ' (oldest)': [' (mais antigos)', ' (más antiguos)'],
  'No projects yet': ['Nenhum projeto ainda', 'Aún no hay proyectos'],
  'No movies yet': ['Nenhum filme ainda', 'Aún no hay películas'],
  'Tap + to create your first project': ['Toque em + para criar seu primeiro projeto', 'Toca + para crear tu primer proyecto'],
  'Export a GIF, WebM, or PNG to see it here': ['Exporte um GIF, WebM ou PNG para vê-lo aqui', 'Exporta un GIF, WebM o PNG para verlo aquí'],
  'Name your project': ['Nome do projeto', 'Nombre del proyecto'], 'Sort & view': ['Ordenar e exibir', 'Ordenar y ver'],
  'Display': ['Exibição', 'Visualización'], 'Sort by': ['Ordenar por', 'Ordenar por'],
  'Rename project': ['Renomear projeto', 'Renombrar proyecto'], 'Project renamed': ['Projeto renomeado', 'Proyecto renombrado'],
  'Project duplicated': ['Projeto duplicado', 'Proyecto duplicado'], 'Project deleted': ['Projeto apagado', 'Proyecto borrado'],
  'Project updated': ['Projeto atualizado', 'Proyecto actualizado'], 'Project saved': ['Projeto salvo', 'Proyecto guardado'],
  'Project opened': ['Projeto aberto', 'Proyecto abierto'], 'Project not found': ['Projeto não encontrado', 'Proyecto no encontrado'],
  'Backup exported': ['Backup exportado', 'Respaldo exportado'], 'Invalid project file': ['Arquivo de projeto inválido', 'Archivo de proyecto inválido'],
  'Delete project?': ['Apagar projeto?', '¿Borrar proyecto?'],
  'Delete "{name}"? This cannot be undone.': ['Tem certeza que deseja apagar "{name}"? Essa ação não pode ser desfeita.', '¿Seguro que quieres borrar "{name}"? Esta acción no se puede deshacer.'],
  'Delete movie?': ['Apagar filme?', '¿Borrar película?'],
  'Remove "{name}" from Movies?': ['Remover "{name}" da aba de filmes?', '¿Quitar "{name}" de Películas?'],
  'Movie deleted': ['Filme apagado', 'Película borrada'], 'Movie not found': ['Filme não encontrado', 'Película no encontrada'],
  'Could not open project': ['Erro ao abrir projeto', 'Error al abrir proyecto'],
  'Could not open movie': ['Erro ao abrir filme', 'Error al abrir película'],
  'Action failed': ['Erro ao executar ação', 'Error al ejecutar la acción'],
  'File unavailable': ['Arquivo indisponível', 'Archivo no disponible'],
  'Download started': ['Download iniciado', 'Descarga iniciada'], 'Download failed': ['Erro ao baixar', 'Error al descargar'],
  'Sharing is not available in this browser': ['Compartilhamento indisponível neste navegador', 'Compartir no está disponible en este navegador'],
  'This browser cannot share this file type': ['Este navegador não permite compartilhar este tipo de arquivo', 'Este navegador no puede compartir este tipo de archivo'],
  'Could not share file': ['Não foi possível compartilhar', 'No se pudo compartir'],
  'Could not load that image': ['Não foi possível carregar essa imagem', 'No se pudo cargar esa imagen'],
  'Project updated ({w}×{h} · {fps} fps)': ['Projeto atualizado ({w}×{h} · {fps} fps)', 'Proyecto actualizado ({w}×{h} · {fps} fps)'],
  'You need 1 frame to make 1 second': ['Você precisa de 1 quadro para criar 1 segundo', 'Necesitas 1 cuadro para crear 1 segundo'],
  'You need {n} frames to make 1 second': ['Você precisa de {n} quadros para criar 1 segundo', 'Necesitas {n} cuadros para crear 1 segundo'],
  'You are offline — local projects stay saved': ['Você está offline — seus projetos locais continuam salvos', 'Estás sin conexión — tus proyectos locales siguen guardados'],
  'Back online': ['Conexão restabelecida', 'Conexión restablecida'],
  'Recovered project': ['Projeto recuperado', 'Proyecto recuperado'],
  'Add a part first': ['Adicione uma peça primeiro', 'Añade una pieza primero'],
  'Import and add a part first': ['Importe e adicione uma peça primeiro', 'Importa y añade una pieza primero'],
  'Place at least one part on the stage': ['Coloque ao menos uma peça no palco', 'Coloca al menos una pieza en el escenario'],
  'Import and add a part before exporting': ['Importe e adicione uma peça antes de exportar', 'Importa y añade una pieza antes de exportar'],
  'Add another frame after this to see motion': ['Adicione um quadro depois para ver o movimento', 'Añade otro cuadro después para ver el movimiento'],
  'Tween needs a frame after this one': ['O tween precisa de um quadro depois deste', 'El tween necesita un cuadro después de este'],
  'This is the symbol layer currently being edited': ['Esta é a camada do symbol em edição', 'Esta es la capa del símbolo en edición'],
  'Layer removed': ['Camada removida', 'Capa quitada'], 'Hidden on this frame only': ['Oculta só neste quadro', 'Oculta solo en este cuadro'],
  'Layer deleted': ['Camada apagada', 'Capa borrada'], 'Layer visible': ['Camada visível', 'Capa visible'],
  'Layer hidden on all frames': ['Camada oculta em todos os quadros', 'Capa oculta en todos los cuadros'],
  'Keep at least 1 frame': ['É preciso manter ao menos 1 quadro', 'Debes mantener al menos 1 cuadro'],
  'Frame deleted': ['Quadro apagado', 'Cuadro borrado'], 'Open a project to adjust onion skin': ['Abra um projeto para ajustar a cebola', 'Abre un proyecto para ajustar el papel cebolla'],
  'Failed to generate PNG': ['Falha ao gerar PNG', 'Error al generar PNG'],
  'Generated file is empty.': ['O arquivo foi gerado vazio.', 'El archivo generado está vacío.'],
  'This browser does not support WebM recording': ['Este navegador não suporta gravação de vídeo WebM', 'Este navegador no admite grabación WebM'],
  'Generating file...': ['Gerando arquivo...', 'Generando archivo...'],
  'Recording WebM video...': ['Gravando vídeo WebM...', 'Grabando video WebM...'],
  'transparent PNGs': ['PNGs transparentes', 'PNGs transparentes'], 'Unknown format': ['Formato desconhecido', 'Formato desconocido'],
  'Download started: {fn} ({kb} KB)': ['Download iniciado: {fn} ({kb} KB)', 'Descarga iniciada: {fn} ({kb} KB)'],
  'Export failed: {msg}': ['Falha ao exportar: {msg}', 'Error al exportar: {msg}'],
  'Save failed: {msg}': ['Falha ao salvar: {msg}', 'Error al guardar: {msg}'],
  'Finish editing the part before saving': ['Conclua a edição da peça antes de salvar', 'Termina de editar la pieza antes de guardar'],
  'Editing: {name}': ['Editando: {name}', 'Editando: {name}'], 'All frames are empty': ['Todos os quadros ficaram vazios', 'Todos los cuadros están vacíos'],
  'Part updated': ['Peça atualizada', 'Pieza actualizada'], 'Edit canceled': ['Edição cancelada', 'Edición cancelada'],
  'Image replaced': ['Imagem trocada', 'Imagen reemplazada'], 'Could not open that file': ['Não consegui abrir esse arquivo', 'No se pudo abrir ese archivo'],
  'Part inserted': ['Peça inserida', 'Pieza insertada'], 'Loop': ['Loop', 'Bucle'], 'Play once': ['Uma vez', 'Una vez'],
  'Single frame': ['Único por quadro', 'Un solo cuadro'],
  'No animations created yet.': ['Nenhuma animação criada ainda.', 'Aún no hay animaciones creadas.'],
  'Update animation': ['Atualizar animação', 'Actualizar animación'], 'Create animation': ['Criar animação', 'Crear animación'],
  'Animation saved': ['Animação salva', 'Animación guardada'],
  'Could not import that spritemap': ['Não consegui importar esse spritemap', 'No se pudo importar ese spritemap'],
  'Fullscreen is not supported in this view': ['Tela cheia não é suportada nesta janela', 'Pantalla completa no compatible en esta vista'],
  'Fullscreen is blocked in this view': ['Tela cheia foi bloqueada nesta janela', 'Pantalla completa bloqueada en esta vista'],
  'Panel layout reset': ['Layout dos painéis redefinido', 'Diseño de paneles restablecido'],
  'Default appearance restored': ['Aparência padrão restaurada', 'Apariencia predeterminada restaurada'],
  'Give the profile a name': ['Dê um nome ao perfil', 'Dale un nombre al perfil'], 'Profile saved': ['Perfil salvo', 'Perfil guardado'],
  'Export animation': ['Exportar animação', 'Exportar animación'], 'Download GIF': ['Baixar GIF', 'Descargar GIF'],
  'Download ZIP': ['Baixar ZIP', 'Descargar ZIP'], 'Download PNG': ['Baixar PNG', 'Descargar PNG'],
  'Download WebM': ['Baixar WebM', 'Descargar WebM'], 'Pick from Parts': ['Escolher de Peças', 'Elegir de Piezas'],
  'No track selected': ['Nenhuma faixa selecionada', 'Ninguna pista seleccionada'],
  'Upload audio files (max 40 MB)': ['Enviar arquivos de áudio (máx. 40 MB)', 'Subir archivos de audio (máx. 40 MB)'],
  'YouTube, Spotify, SoundCloud, or audio URL': ['Link do YouTube, Spotify, SoundCloud ou áudio', 'Enlace de YouTube, Spotify, SoundCloud o audio'],
  'Uploaded tracks stay saved offline on this device. Platform links stream via their official embed player.': ['Faixas enviadas ficam salvas offline neste dispositivo. Links de plataformas tocam pelo player oficial embutido.', 'Las pistas subidas se guardan sin conexión en este dispositivo. Los enlaces reproducen con su reproductor oficial.'],
  'Your playlist is empty. Upload audio or paste a link above.': ['Sua playlist está vazia. Envie um áudio ou cole um link acima.', 'Tu lista está vacía. Sube un audio o pega un enlace arriba.'],
  'Built-in': ['Integrada', 'Integrada'], 'Local': ['Local', 'Local'], 'Audio URL': ['Link de áudio', 'Enlace de audio'],
  'Embed': ['Player', 'Incrustado'], 'Studio Loop': ['Loop do Estúdio', 'Bucle de Estudio'],
  'Paste a valid http(s) link from YouTube, Spotify, SoundCloud, or a direct audio file': ['Cole um link http(s) válido do YouTube, Spotify, SoundCloud ou áudio direto', 'Pega un enlace http(s) válido de YouTube, Spotify, SoundCloud o audio directo'],
  'Track added': ['Faixa adicionada', 'Pista añadida'], 'Track removed': ['Faixa removida', 'Pista eliminada'],
  'Rename track': ['Renomear faixa', 'Renombrar pista'], 'Track renamed': ['Faixa renomeada', 'Pista renombrada'],
  'File exceeds 40 MB limit': ['Arquivo excede o limite de 40 MB', 'El archivo supera el límite de 40 MB'],
  'Could not add audio file': ['Não foi possível adicionar o áudio', 'No se pudo añadir el archivo de audio'],
  'Could not play this track': ['Não foi possível tocar esta faixa', 'No se pudo reproducir esta pista'],
  'Use the embedded player controls above': ['Use os controles do player embutido acima', 'Usa los controles del reproductor incrustado arriba'],
  'Shuffle': ['Aleatório', 'Aleatorio'], 'Repeat': ['Repetir', 'Repetir'], 'Repeat off': ['Repetição desligada', 'Sin repetición'],
  'Repeat all': ['Repetir playlist', 'Repetir lista'], 'Repeat one': ['Repetir faixa', 'Repetir pista'],
  'Previous track': ['Faixa anterior', 'Pista anterior'], 'Next track': ['Próxima faixa', 'Siguiente pista'],
  'Move up': ['Subir', 'Subir'], 'Move down': ['Descer', 'Bajar'],
  '{n} tracks': ['{n} faixas', '{n} pistas'], '1 track': ['1 faixa', '1 pista'], 'Empty': ['Vazia', 'Vacía'],
  'Playing: {name}': ['Tocando: {name}', 'Reproduciendo: {name}'],
  'Tool tips reset': ['Dicas reativadas', 'Consejos restablecidos'],
  'Open a project to start the interactive tour': ['Abra um projeto para iniciar o tour', 'Abre un proyecto para iniciar el tour'],
  'Transform: tap a part to select it, then drag to move, drag corners to scale, or turn the top handle to rotate. Drag empty space (or an unselected part) to pan.': ['Transformar: toque em uma peça para selecionar, arraste para mover, cantos para redimensionar e a alça superior para girar. Arraste fora (ou peça não selecionada) para mover a tela.', 'Transformar: toca una pieza para seleccionarla, arrastra para mover, esquinas para escalar o gira con el control superior. Arrastra fuera para mover el lienzo.'],
  'Skew: drag edge handles to slant the selected part horizontally or vertically for dynamic motion.': ['Inclinar: arraste as alças laterais para inclinar a peça horizontal ou verticalmente.', 'Inclinar: arrastra los bordes para inclinar la pieza horizontal o verticalmente.'],
  'Perspective: drag handles to tilt the selected part toward or away from the viewer.': ['Perspectiva: arraste as alças para inclinar a peça em profundidade.', 'Perspectiva: arrastra los controles para dar profundidad a la pieza.'],
  'Select (Lasso / Box): draw around multiple parts to move, duplicate, hide, or delete them together. Switch modes in the bar above.': ['Selecionar (Laço / Caixa): contorne várias peças para mover, duplicar, ocultar ou apagar juntas. Troque o modo na barra acima.', 'Seleccionar (Lazo / Caja): rodea varias piezas para moverlas, duplicarlas u ocultarlas juntas. Cambia el modo en la barra superior.'],
  'Camera: drag the center reticle to pan and corners to zoom. Add keyframes per frame to animate camera shots.': ['Câmera: arraste o centro para mover e os cantos para aproximar. Crie quadros-chave para animar a câmera.', 'Cámara: arrastra el centro para mover y las esquinas para hacer zoom. Añade fotogramas clave para animar la toma.'],
  'Parts library': ['Biblioteca de peças', 'Biblioteca de piezas'],
  'Import PNG images or sequences here, organize them into folders, and tap any part to drop it on stage.': ['Importe imagens PNG ou sequências aqui, organize em pastas e toque em qualquer peça para colocar no palco.', 'Importa imágenes PNG o secuencias aquí, organízalas en carpetas y toca una pieza para ponerla en escena.'],
  'Tools dock': ['Barra de ferramentas', 'Barra de herramientas'],
  'Switch between Transform, Skew, Perspective, Lasso/Box select, and Virtual Camera.': ['Alterne entre Transformar, Inclinar, Perspectiva, Laço/Caixa e Câmera Virtual.', 'Cambia entre Transformar, Inclinar, Perspectiva, Lazo/Caja y Cámara virtual.'],
  'Animation stage': ['Palco de animação', 'Escenario'],
  'Tap a part to select it, drag the hollow ring to move its rotation pivot, or pinch with two fingers to zoom.': ['Toque em uma peça para selecionar, arraste o anel oco para mudar o pivô de rotação ou use pinça para zoom.', 'Toca una pieza para seleccionarla, arrastra el aro para cambiar el pivote o pellizca con dos dedos para hacer zoom.'],
  'Layers & inspector': ['Camadas e inspetor', 'Capas e inspector'],
  'Reorder layers, scrub opacity, lock pieces, pick tweens, and apply color effects.': ['Reordene camadas, deslize a opacidade, trave peças, escolha tweens e aplique efeitos de cor.', 'Reordena capas, ajusta la opacidad, bloquea piezas, elige tweens y aplica efectos de color.'],
  'Timeline': ['Linha do tempo', 'Línea de tiempo'],
  'Step through frames, add new ones with +, preview playback, or long-press a frame for quick actions.': ['Navegue pelos quadros, adicione novos com +, dê play ou segure um quadro para ações rápidas.', 'Recorre los cuadros, añade nuevos con +, reproduce o mantén pulsado un cuadro para más acciones.'],
  'Add to folder': ['Adicionar à pasta', 'Añadir a carpeta'], 'No parts yet': ['Nenhuma peça ainda', 'Aún no hay piezas'],
  'Save project to library': ['Salvar projeto na biblioteca', 'Guardar proyecto en la biblioteca'],
  'Exported & saved': ['Exportado e salvo', 'Exportado y guardado'], 'copy': ['cópia', 'copia'],
  'Project': ['Projeto', 'Proyecto'],
  'Loading projects...': ['Carregando projetos...', 'Cargando proyectos...'],
  'Apply to all frames': ['Aplicar a todos os quadros', 'Aplicar a todos los cuadros'],
  'all': ['todos', 'todos'],
  'Used on stage': ['Usada no palco', 'Usada en escena'],
  'Part options': ['Opções da peça', 'Opciones de la pieza'],
  'More options': ['Mais opções', 'Más opciones'],
  '{n} selected': ['{n} selecionada(s)', '{n} seleccionada(s)'],
  '0 selected': ['0 selecionadas', '0 seleccionadas'],
  'Unfiled': ['Sem pasta', 'Sin carpeta'],
  'No parts yet.': ['Nenhuma peça ainda.', 'Aún no hay piezas.'],
  'Import PNGs below or drop images onto the canvas.': ['Importe PNGs abaixo ou solte imagens na tela.', 'Importa PNGs abajo o suelta imágenes en el lienzo.'],
  'No parts found.': ['Nenhuma peça encontrada.', 'No se encontraron piezas.'],
  'Remove folder': ['Remover pasta', 'Eliminar carpeta'],
  'Enable selection in Settings (turn off Simple mode)': ['Ative a seleção nas Configurações (desative o modo simples)', 'Activa la selección en Ajustes (desactiva el modo simple)'],
  'Enable camera in Settings (turn off Simple mode)': ['Ative a câmera nas Configurações (desative o modo simples)', 'Activa la cámara en Ajustes (desactiva el modo simple)'],
  'Camera unavailable': ['Câmera indisponível', 'Cámara no disponible'],
  'Tap a part on stage or a layer to adjust position, rotation, pivot, and size.': ['Toque em uma peça no palco ou camada para ajustar posição, rotação, pivô e tamanho.', 'Toca una pieza en escena o capa para ajustar posición, rotación, pivote y tamaño.'],
  'Rotation pivot': ['Pivô de rotação', 'Pivote de rotación'],
  'Parent & mask': ['Pai e máscara', 'Padre y máscara'],
  'Select a layer to adjust opacity, color, outline, or glow.': ['Selecione uma camada para ajustar opacidade, cor, contorno ou brilho.', 'Selecciona una capa para ajustar opacidad, color, contorno o brillo.'],
  'No layers yet.': ['Nenhuma camada ainda.', 'Aún no hay capas.'],
  'Tap + below to import a PNG or pick a part.': ['Toque em + abaixo para importar um PNG ou escolher uma peça.', 'Toca + abajo para importar un PNG o elegir una pieza.'],
  'editing': ['editando', 'editando'],
  'Editing': ['Editando', 'Editando'],
  'Reorder layer': ['Reordenar camada', 'Reordenar capa'],
  'Drag to reorder': ['Arraste para reordenar', 'Arrastra para reordenar'],
  'Locked': ['Travada', 'Bloqueada'],
  'Opacity and visibility': ['Opacidade e visibilidade', 'Opacidad y visibilidad'],
  'Tap to hide · drag for opacity · hold for whole layer': ['Toque para ocultar · arraste para opacidade · segure para a camada inteira', 'Toca para ocultar · arrastra para opacidad · mantén para toda la capa'],
  'Hidden': ['Oculta', 'Oculta'],
  'Adjust & effects': ['Ajustes e efeitos', 'Ajustes y efectos'],
  'Parts deleted': ['Peças apagadas', 'Piezas eliminadas'],
  'Could not open {name}': ['Não foi possível abrir {name}', 'No se pudo abrir {name}'],
  '{name} is empty': ['{name} está vazio', '{name} está vacío'],
  'Parts imported! Tap them in Parts to place on stage.': ['Peças importadas! Toque nelas em Peças para colocar no palco.', '¡Piezas importadas! Tócalas en Piezas para ponerlas en escena.'],
  'Part duplicated': ['Peça duplicada', 'Pieza duplicada'],
  'Part is currently being edited': ['Esta peça está sendo editada', 'Esta pieza se está editando'],
  'Part deleted': ['Peça apagada', 'Pieza eliminada'],
  'Parts moved': ['Peças movidas', 'Piezas movidas'],
  'The file is empty': ['O arquivo está vazio', 'El archivo está vacío'],
  'Part replaced': ['Peça substituída', 'Pieza reemplazada'],
  'pivot': ['pivô', 'pivote'],
  'skew': ['inclinação', 'inclinación'],
  'Undone': ['Desfeito', 'Deshecho'],
  'Redone': ['Refeito', 'Rehecho'],
  'pivot centered': ['pivô centralizado', 'pivote centrado'],
  'Select a part first': ['Selecione uma peça primeiro', 'Selecciona una pieza primero'],
  'This layer is locked': ['Esta camada está travada', 'Esta capa está bloqueada'],
  'Layer duplicated': ['Camada duplicada', 'Capa duplicada'],
  'Pose copied': ['Pose copiada', 'Pose copiada'],
  'No pose copied': ['Nenhuma pose copiada', 'Ninguna pose copiada'],
  'Pose pasted': ['Pose colada', 'Pose pegada'],
  'Pivot applied to all frames': ['Pivô aplicado a todos os quadros', 'Pivote aplicado a todos los cuadros'],
  'This layer only': ['Apenas esta camada', 'Solo esta capa'],
  'Tween for selected layer only': ['Tween apenas para a camada selecionada', 'Interpolación solo para la capa seleccionada'],
  'Use frame curve': ['Usar curva do quadro', 'Usar curva del cuadro'],
  'time': ['tempo', 'tiempo'],
  'Import and place a part first': ['Importe e coloque uma peça primeiro', 'Importa y coloca una pieza primero'],
  'Select a layer first': ['Selecione uma camada primeiro', 'Selecciona una capa primero'],
  'At least 1 frame is required': ['É necessário pelo menos 1 quadro', 'Se requiere al menos 1 cuadro'],
  'Nothing to remove here': ['Nada para remover aqui', 'Nada que eliminar aquí'],
  'This frame has a keyframe. Double-tap it to remove the keyframe first.': ['Este quadro tem um quadro-chave. Toque duas vezes para removê-lo antes.', 'Este cuadro tiene un fotograma clave. Toca dos veces para quitarlo primero.'],
  'Frame duplicated': ['Quadro duplicado', 'Cuadro duplicado'],
  'Frame copied': ['Quadro copiado', 'Cuadro copiado'],
  'No frame copied': ['Nenhum quadro copiado', 'Ningún cuadro copiado'],
  'Frame pasted': ['Quadro colado', 'Cuadro pegado'],
  'The first frame must remain a keyframe': ['O primeiro quadro deve permanecer um quadro-chave', 'El primer cuadro debe ser un fotograma clave'],
  'This frame is already a hold': ['Este quadro já é uma repetição', 'Este cuadro ya es una espera'],
  'Keyframe removed from this layer': ['Quadro-chave removido desta camada', 'Fotograma clave quitado de esta capa'],
  'Keyframes swapped': ['Quadros-chave trocados', 'Fotogramas clave intercambiados'],
  'Layer needs at least one keyframe': ['A camada precisa de pelo menos um quadro-chave', 'La capa necesita al menos un fotograma clave'],
  'Keyframe deleted': ['Quadro-chave apagado', 'Fotograma clave eliminado'],
  'Select a keyframe to move': ['Selecione um quadro-chave para mover', 'Selecciona un fotograma clave para mover'],
  'Frame {n}': ['Quadro {n}', 'Cuadro {n}'],
  'Active tween': ['Tween ativo', 'Interpolación activa'],
  'Add new frame': ['Adicionar novo quadro', 'Añadir nuevo cuadro'],
  'New frame (N)': ['Novo quadro (N)', 'Nuevo cuadro (N)'],
  'No layers': ['Sem camadas', 'Sin capas'],
  'Keyframe created': ['Quadro-chave criado', 'Fotograma clave creado'],
  'Layers moved ({dx}, {dy})': ['Camadas movidas ({dx}, {dy})', 'Capas movidas ({dx}, {dy})'],
  'Exit': ['Sair', 'Salir'],
  'Could not save project (storage full or blocked)': ['Não foi possível salvar o projeto (armazenamento cheio ou bloqueado)', 'No se pudo guardar el proyecto (almacenamiento lleno o bloqueado)'],
  'Storage full — could not keep a copy in Movies': ['Armazenamento cheio — não foi possível salvar cópia em Filmes', 'Almacenamiento lleno — no se pudo guardar copia en Videos'],
  'No projects found': ['Nenhum projeto encontrado', 'No se encontraron proyectos'],
  'No results for "{q}".': ['Sem resultados para "{q}".', 'Sin resultados para "{q}".'],
  'Tap the + button below to create your first animation with PNG parts.': ['Toque no botão + abaixo para criar sua primeira animação com peças PNG.', 'Toca el botón + abajo para crear tu primera animación con piezas PNG.'],
  'Project options': ['Opções do projeto', 'Opciones del proyecto'],
  'Move backward': ['Mover para trás', 'Mover atrás'],
  'Move forward': ['Mover para frente', 'Mover adelante'],
  'No movies found': ['Nenhum filme encontrado', 'No se encontraron videos'],
  'No exported movies yet': ['Nenhum filme exportado ainda', 'Aún no hay videos exportados'],
  'Exported GIFs, WebM videos, and animation packages will appear here ready to preview or share.': ['GIFs, vídeos WebM e pacotes exportados aparecerão aqui prontos para ver ou compartilhar.', 'Los GIFs, videos WebM y paquetes exportados aparecerán aquí listos para ver o compartir.'],
  'Movie options': ['Opções do filme', 'Opciones del video'],
  '+ Add': ['+ Adicionar', '+ Añadir'],
  'Invert': ['Inverter', 'Invertir'],
  'Flatten': ['Achatar', 'Aplanar'],
  'Hide': ['Ocultar', 'Ocultar'],
  'Front': ['Frente', 'Frente'],
  'sel.': ['sel.', 'sel.'],
  'Switch between Lasso and Box': ['Alternar entre Laço e Caixa', 'Cambiar entre Lazo y Caja'],
  'Lasso mode: draw around pieces': ['Modo laço: contorne as peças', 'Modo lazo: rodea las piezas'],
  'Box mode: drag a rectangle': ['Modo caixa: arraste um retângulo', 'Modo caja: arrastra un rectángulo'],
  'Select pieces to flatten': ['Selecione peças para achatar', 'Selecciona piezas para aplanar'],
  'Nothing visible to flatten': ['Nada visível para achatar', 'Nada visible para aplanar'],
  'Selection too large to flatten': ['Seleção grande demais para achatar', 'Selección demasiado grande para aplanar'],
  'flattened': ['achatado', 'aplanado'],
  'Flattened into 1 piece ({n} unique frame(s))': ['Achatado em 1 peça ({n} quadro(s) único(s))', 'Aplanado en 1 pieza ({n} cuadro(s) único(s))'],
  'Set camera keyframe here': ['Definir quadro-chave da câmera aqui', 'Fijar fotograma clave de cámara aquí'],
  'Set key': ['Marcar chave', 'Fijar clave'],
  'Remove camera keyframe here': ['Remover quadro-chave da câmera aqui', 'Quitar fotograma clave de cámara aquí'],
  'Reset camera to center': ['Centralizar câmera', 'Centrar cámara'],
  'Unavailable in Simple mode': ['Indisponível no modo simples', 'No disponible en modo simple'],
  'Camera: drag center to pan, corners to zoom': ['Câmera: arraste o centro para mover e os cantos para zoom', 'Cámara: arrastra el centro para mover y esquinas para zoom'],
  'Camera keyframe set on frame {n}': ['Quadro-chave da câmera definido no quadro {n}', 'Fotograma clave de cámara en el cuadro {n}'],
  'Camera keyframe removed': ['Quadro-chave da câmera removido', 'Fotograma clave de cámara eliminado'],
  'Camera centered': ['Câmera centralizada', 'Cámara centrada'],
  'Manual order': ['Ordem manual', 'Orden manual'],
  'Newest first': ['Mais recentes', 'Más recientes'],
  'Replace image': ['Trocar imagem', 'Cambiar imagen'],
  '+ Part': ['+ Peça', '+ Pieza'],
  'Drop files here or paste with Ctrl+V': ['Solte arquivos aqui ou cole com Ctrl+V', 'Suelta archivos aquí o pega con Ctrl+V'],
  'Drop your PNGs here to import': ['Solte seus PNGs aqui para importar', 'Suelta tus PNGs aquí para importar'],
  'Persp.': ['Persp.', 'Persp.'],
  'More curves & per-layer': ['Mais curvas e por camada', 'Más curvas y por capa'],
  'Frame curve': ['Curva do quadro', 'Curva del cuadro'],
  'hold': ['manter', 'espera'],
  'Previous frames': ['Quadros anteriores', 'Cuadros anteriores'],
  'Next frames': ['Próximos quadros', 'Siguientes cuadros'],
  'Project name': ['Nome do projeto', 'Nombre del proyecto'],
  'Reframe on canvas': ['Reenquadrar na tela', 'Reencuadrar en el lienzo'],
  'Great for sharing. Repeated frames combine duration.': ['Ótimo para compartilhar. Quadros repetidos combinam duração.', 'Ideal para compartir. Los cuadros repetidos combinan duración.'],
  'Ready for YouTube, Discord, or video editors.': ['Pronto para YouTube, Discord ou editores de vídeo.', 'Listo para YouTube, Discord o editores de video.'],
  'Current frame (PNG)': ['Quadro atual (PNG)', 'Cuadro actual (PNG)'],
  'Saves only the currently selected frame.': ['Salva apenas o quadro selecionado.', 'Guarda solo el cuadro seleccionado.'],
  'Modern texture atlas with one symbol per animation. Extract inside your mod.': ['Atlas moderno com um símbolo por animação. Extraia dentro do seu mod.', 'Atlas moderno con un símbolo por animación. Extrae dentro de tu mod.'],
  'Texture Atlas with spritemap1.png, spritemap1.json, and Animation.json.': ['Atlas de textura com spritemap1.png, spritemap1.json e Animation.json.', 'Atlas de textura con spritemap1.png, spritemap1.json y Animation.json.'],
  'Individual files': ['Arquivos individuais', 'Archivos individuales'],
  'Single PNG with Sparrow XML. Repeated frames are reused.': ['PNG único com Sparrow XML. Quadros repetidos são reutilizados.', 'PNG único con Sparrow XML. Los cuadros repetidos se reutilizan.'],
  'Quality & optimization': ['Qualidade e otimização', 'Calidad y optimización'],
  'Max compression': ['Compressão máxima', 'Compresión máxima'],
  'Trims transparent borders and reuses identical sprites.': ['Recorta bordas transparentes e reutiliza sprites iguais.', 'Recorta bordes transparentes y reutiliza sprites idénticos.'],
  'Resolution': ['Resolução', 'Resolución'],
  'Original (MAX)': ['Original (MÁX)', 'Original (MÁX)'],
  'Upscale 2x (sharper)': ['Ampliar 2x (mais nítido)', 'Escalar 2x (más nítido)'],
  'Upscale 3x': ['Ampliar 3x', 'Escalar 3x'],
  'Half (smaller)': ['Metade (menor)', 'Mitad (menor)'],
  'Interpolation': ['Interpolação', 'Interpolación'],
  'High (smooth)': ['Alta (suave)', 'Alta (suave)'],
  'Medium': ['Média', 'Media'],
  'Bilinear': ['Bilinear', 'Bilineal'],
  'Pixel art (crisp)': ['Pixel art (nítido)', 'Pixel art (nítido)'],
  'Antialiasing': ['Suavização', 'Suavizado'],
  'Bake into pixels': ['Gravar nos pixels', 'Hornear en píxeles'],
  'Color effect (CA)': ['Efeito de cor (CA)', 'Efecto de color (CA)'],
  'Transform (V)': ['Transformar (V)', 'Transformar (V)'],
  'Tap a part to select it, then drag to move, drag corners to resize, or turn the top handle to rotate. Live degrees and coordinates appear at the top right.': ['Toque em uma peça para selecionar, arraste para mover, cantos para redimensionar ou gire pela alça superior. Graus e coordenadas aparecem no topo direito.', 'Toca una pieza para seleccionarla, arrastra para mover, esquinas para escalar o gira con el control superior. Los grados y coordenadas aparecen arriba a la derecha.'],
  'Rotation pivot (○)': ['Pivô de rotação (○)', 'Pivote de rotación (○)'],
  'Drag the hollow ring to place the joint where the part rotates. Double-tap it to return to center, or apply it to all frames in Adjust.': ['Arraste o anel oco para posicionar o eixo de rotação da peça. Toque duas vezes para centralizar ou aplique a todos os quadros em Ajustes.', 'Arrastra el aro hueco para colocar el eje donde gira la pieza. Toca dos veces para centrarlo o aplícalo a todos los cuadros en Ajustes.'],
  'Skew & Perspective (K / P)': ['Inclinar e Perspectiva (K / P)', 'Inclinar y Perspectiva (K / P)'],
  'Use Skew edge handles to slant parts for squash-and-stretch, or Perspective corners to tilt limbs toward or away from the viewer.': ['Use as alças de Inclinar para deformar em squash-and-stretch, ou os cantos de Perspectiva para inclinar em profundidade.', 'Usa los bordes de Inclinar para dar dinamismo, o las esquinas de Perspectiva para inclinar en profundidad.'],
  'Lasso & Box select (B)': ['Seleção Laço e Caixa (B)', 'Selección Lazo y Caja (B)'],
  'Draw a freehand loop around multiple parts to move, duplicate, hide, reorder, flatten, or delete them together. Tap Lasso/Box in the bar to switch modes.': ['Contorne várias peças para mover, duplicar, ocultar, reordenar, achatar ou apagar juntas. Toque em Laço/Caixa na barra para alternar.', 'Rodea varias piezas para moverlas, duplicarlas, ocultarlas, reordenarlas, aplanarlas o borrarlas juntas. Toca Lazo/Caja para cambiar de modo.'],
  'Virtual camera (C)': ['Câmera virtual (C)', 'Cámara virtual (C)'],
  'Drag the center reticle to pan and the corner brackets to zoom. Set keyframes per frame to animate camera moves in Preview.': ['Arraste o centro para mover e os cantos para aproximar. Marque quadros-chave para animar a câmera na Prévia.', 'Arrastra el centro para mover y las esquinas para hacer zoom. Fija fotogramas clave para animar la cámara en la vista previa.'],
  'Select vs. pan safely': ['Selecionar ou mover a tela', 'Seleccionar o mover el lienzo'],
  'Tap an unselected part to pick it without shifting it. Dragging empty space or an unselected part pans the canvas; drag an already-selected part to move it.': ['Toque em uma peça não selecionada para escolhê-la sem movê-la. Arrastar fora ou em peça não selecionada move a tela; arraste a peça selecionada para movê-la.', 'Toca una pieza sin seleccionar para elegirla sin moverla. Arrastrar fuera mueve el lienzo; arrastra la pieza ya seleccionada para moverla.'],
  'Zoom & undo taps': ['Zoom e toques para desfazer', 'Zoom y toques para deshacer'],
  'Pinch with two fingers to zoom and pan. Double-tap empty space to reset zoom. Tap with 2 fingers to undo and 3 fingers to redo.': ['Faça pinça com dois dedos para zoom e mover. Toque duas vezes fora para resetar o zoom. Toque com 2 dedos para desfazer e 3 para refazer.', 'Pellizca con dos dedos para zoom y mover. Toca dos veces fuera para restablecer el zoom. Toca con 2 dedos para deshacer y 3 para rehacer.'],
  'Layers quick gestures': ['Gestos rápidos nas camadas', 'Gestos rápidos en capas'],
  'Drag the handle on the left to reorder. Tap the percentage to hide/show, slide it sideways to scrub opacity, or tap the arrow for Adjust, Tween, and Effects.': ['Arraste a alça à esquerda para reordenar. Toque na porcentagem para ocultar/mostrar, deslize para ajustar opacidade ou toque na seta para Ajustes, Tween e Efeitos.', 'Arrastra el control izquierdo para reordenar. Toca el porcentaje para ocultar/mostrar, desliza para opacidad o toca la flecha para Ajustes, Tween y Efectos.'],
  'Resize panels & timeline': ['Redimensionar painéis e linha do tempo', 'Redimensionar paneles y línea de tiempo'],
  'On phones, drag the top pill grip of Parts or Layers to resize or swipe down to close. Drag the timeline top edge to grow or shrink it; on desktop, drag panel edges too.': ['No celular, arraste a barra superior de Peças ou Camadas para redimensionar ou deslize para baixo para fechar. Arraste o topo da linha do tempo para ajustar a altura; no desktop, arraste também as bordas dos painéis.', 'En móvil, arrastra el borde superior de Piezas o Capas para cambiar tamaño o desliza hacia abajo para cerrar. Arrastra el borde de la línea de tiempo; en escritorio, también los bordes de los paneles.'],
  'Organize your parts': ['Organize suas peças', 'Organiza tus piezas'],
  'Import transparent PNGs, sequences, or folders in Parts. Use search, sort, grid/list view, folder filter chips, and batch select to stay tidy. A teal dot marks parts used on stage.': ['Importe PNGs transparentes, sequências ou pastas em Peças. Use busca, ordenação, grade/lista, filtros de pasta e seleção em lote. Um ponto verde-água marca peças usadas no palco.', 'Importa PNGs transparentes, secuencias o carpetas en Piezas. Usa búsqueda, orden, cuadrícula/lista, filtros y selección múltiple. Un punto turquesa marca las piezas usadas.'],
  'Onion skin & frames': ['Papel cebola e quadros', 'Papel cebolla y cuadros'],
  'Tap the active frame thumbnail to duplicate, insert, hold, copy, or delete. Hold or right-click Onion skin to adjust previous/next frames and tint.': ['Toque na miniatura do quadro ativo para duplicar, inserir, manter, copiar ou apagar. Segure ou clique direito no papel cebola para ajustar quadros e cor.', 'Toca la miniatura del cuadro activo para duplicar, insertar, mantener, copiar o borrar. Mantén pulsado el papel cebolla para ajustar cuadros y tinte.'],
  'Open Music playlist from the More menu, Hub drawer, or Settings to upload tracks or add YouTube, Spotify, SoundCloud, or direct audio links while animating.': ['Abra a Playlist de música pelo menu Mais, menu inicial ou Configurações para enviar faixas ou adicionar links do YouTube, Spotify, SoundCloud ou áudio direto enquanto anima.', 'Abre la Lista de música desde el menú Más, menú lateral o Ajustes para subir pistas o añadir enlaces de YouTube, Spotify, SoundCloud o audio directo mientras animas.'],
  'Auto-save & backups': ['Salvamento automático e backups', 'Autoguardado y respaldos'],
  'Projects save automatically to local storage in your browser or installed app. Use Export backup (.json) anytime to keep a copy outside the device.': ['Os projetos são salvos automaticamente no armazenamento local do navegador ou app instalado. Use Exportar backup (.json) para guardar uma cópia fora do dispositivo.', 'Los proyectos se guardan automáticamente en el almacenamiento local del navegador o app instalada. Usa Exportar respaldo (.json) para guardar una copia externa.'],
  'Choose background': ['Escolher fundo', 'Elegir fondo'],
  'Format': ['Formato', 'Formato'],
  'Choose canvas size': ['Escolher tamanho da tela', 'Elegir tamaño del lienzo'],
  'Choose frames per second': ['Escolher quadros por segundo', 'Elegir cuadros por segundo'],
  '12 frames are needed for 1 second of animation': ['12 quadros são necessários para 1 segundo de animação', 'Se necesitan 12 cuadros para 1 segundo de animación'],
  'Backgrounds': ['Fundos', 'Fondos'],
  'Width': ['Largura', 'Ancho'],
  'Height': ['Altura', 'Alto'],
  'Restore saved project?': ['Restaurar projeto salvo?', '¿Restaurar proyecto guardado?'],
  'Discard': ['Descartar', 'Descartar'],
  'Restore': ['Restaurar', 'Restaurar'],
  'Create': ['Criar', 'Crear'],
  'Saved projects': ['Projetos salvos', 'Proyectos guardados'],
  '+ New': ['+ Novo', '+ Nuevo'],
  'Insert part': ['Inserir peça', 'Insertar pieza'],
  'What to import': ['O que importar', 'Qué importar'],
  'Separate parts (in a folder)': ['Peças separadas (em pasta)', 'Piezas separadas (en carpeta)'],
  'Complete symbols (flattened)': ['Símbolos completos (achatados)', 'Símbolos completos (aplanados)'],
  'Parts + timeline (new project)': ['Peças + linha do tempo (novo projeto)', 'Piezas + línea de tiempo (nuevo proyecto)'],
  'Flattened symbols + timeline': ['Símbolos achatados + linha do tempo', 'Símbolos aplanados + línea de tiempo'],
  'Canvas position': ['Posição na tela', 'Posición en el lienzo'],
  'Original position': ['Posição original', 'Posición original'],
  'Use file canvas size': ['Usar tamanho de tela do arquivo', 'Usar tamaño de lienzo del archivo'],
  'Import': ['Importar', 'Importar'],
  'Split ranges like Idle, Left, or Jump to export for Psych Engine and FNF.': ['Divida intervalos como Idle, Left ou Jump para exportar ao Psych Engine e FNF.', 'Divide rangos como Idle, Left o Jump para exportar a Psych Engine y FNF.'],
  'From frame': ['Do quadro', 'Desde cuadro'],
  'To frame': ['Até o quadro', 'Hasta cuadro'],
  'Personalization': ['Personalização', 'Personalización'],
  'Dark · Coral': ['Escuro · Coral', 'Oscuro · Coral'],
  'Subtle diagonal lines around the canvas': ['Linhas diagonais sutis ao redor da tela', 'Líneas diagonales sutiles alrededor del lienzo'],
  'Brief hint the first time you pick a tool': ['Dica breve na primeira vez que escolher uma ferramenta', 'Breve consejo la primera vez que eliges una herramienta'],
  'Profiles & advanced colors': ['Perfis e cores avançadas', 'Perfiles y colores avanzados'],
  'Primary': ['Primária', 'Primario'],
  'Highlight': ['Destaque', 'Resaltado'],
  'Tween / Camera': ['Tween / Câmera', 'Tween / Cámara'],
  'Active button': ['Botão ativo', 'Botón activo'],
  'Interface background': ['Fundo da interface', 'Fondo de la interfaz'],
  'Editor & stage': ['Editor e palco', 'Editor y escenario'],
  'Canvas size & FPS': ['Tamanho da tela e FPS', 'Tamaño del lienzo y FPS'],
  'Transparent canvas background': ['Fundo da tela transparente', 'Fondo del lienzo transparente'],
  'Infinite canvas': ['Tela infinita', 'Lienzo infinito'],
  'Show parts outside the border': ['Mostrar peças fora da borda', 'Mostrar piezas fuera del borde'],
  'Fade outside border': ['Esmaecer fora da borda', 'Desvanecer fuera del borde'],
  'Grid size (px)': ['Tamanho da grade (px)', 'Tamaño de cuadrícula (px)'],
  'Previous/next frames and tint': ['Quadros anteriores/próximos e cor', 'Cuadros anteriores/siguientes y tinte'],
  'Simple mode': ['Modo simples', 'Modo simple'],
  'Hide camera and multi-select': ['Ocultar câmera e seleção múltipla', 'Ocultar cámara y selección múltiple'],
  'Single-row timeline': ['Linha do tempo em uma linha', 'Línea de tiempo de una fila'],
  'Bottom status bar': ['Barra de status inferior', 'Barra de estado inferior'],
  'Restore default panel and timeline sizes': ['Restaurar tamanhos padrão dos painéis e linha do tempo', 'Restablecer tamaños predeterminados de paneles y línea de tiempo'],
  'Reframe all layers': ['Reenquadrar todas as camadas', 'Reencuadrar todas las capas'],
  'Move (X, Y)': ['Mover (X, Y)', 'Mover (X, Y)'],
  'Reframe now': ['Reenquadrar agora', 'Reencuadrar ahora'],
  'Drag on canvas to reframe': ['Arraste na tela para reenquadrar', 'Arrastra en el lienzo para reencuadrar'],
  'Upload tracks or paste links': ['Envie faixas ou cole links', 'Sube pistas o pega enlaces'],
  'Click sound': ['Som de clique', 'Sonido de clic'],
  'Music volume': ['Volume da música', 'Volumen de la música'],
  'App & help': ['App e ajuda', 'App y ayuda'],
  'Install app / Android APK': ['Instalar app / APK Android', 'Instalar app / APK Android'],
  'Install fullscreen or generate an APK': ['Instalar em tela cheia ou gerar APK', 'Instalar en pantalla completa o generar APK'],
  'Shortcuts & gestures': ['Atalhos e gestos', 'Atajos y gestos'],
  'Keyboard and touch controls': ['Controles de teclado e toque', 'Controles de teclado y táctiles'],
  'Quick guide & tutorials': ['Guia rápido e tutoriais', 'Guía rápida y tutoriales'],
  'Reset default appearance': ['Restaurar aparência padrão', 'Restablecer apariencia predeterminada'],
  'Undo / redo': ['Desfazer / refazer', 'Deshacer / rehacer'],
  'Undo / redo (touch)': ['Desfazer / refazer (toque)', 'Deshacer / rehacer (táctil)'],
  '2 / 3 fingers': ['2 / 3 dedos', '2 / 3 dedos'],
  'Move / transform': ['Mover / transformar', 'Mover / transformar'],
  'Rotate / skew / persp.': ['Girar / inclinar / persp.', 'Girar / inclinar / persp.'],
  'Move pivot / center': ['Mover pivô / centralizar', 'Mover pivote / centrar'],
  'Drag ○ / 2× ○': ['Arrastar ○ / 2× ○', 'Arrastrar ○ / 2× ○'],
  'Lasso / box select': ['Seleção laço / caixa', 'Selección lazo / caja'],
  'Previous / next frame': ['Quadro anterior / próximo', 'Cuadro anterior / siguiente'],
  'New / empty frame': ['Novo quadro / vazio', 'Nuevo cuadro / vacío'],
  'Grid': ['Grade', 'Cuadrícula'],
  'Zoom + / − / fit': ['Zoom + / − / ajustar', 'Zoom + / − / ajustar'],
  'Open / close parts': ['Abrir / fechar peças', 'Abrir / cerrar piezas'],
  'Open layers / adjust': ['Abrir camadas / ajustes', 'Abrir capas / ajustes'],
  'Save / export': ['Salvar / exportar', 'Guardar / exportar'],
  'Paste image': ['Colar imagem', 'Pegar imagen'],
  'Home': ['Início', 'Inicio'],
  'View options': ['Opções de visualização', 'Opciones de vista'],
  'Sort': ['Ordenar', 'Ordenar'],
  'Uploaded tracks stay stored locally for offline playback. Platform links use official embedded players when online.': ['Faixas enviadas ficam salvas localmente para tocar offline. Links de plataformas usam players oficiais embutidos quando online.', 'Las pistas subidas se guardan localmente para reproducir sin conexión. Los enlaces usan reproductores oficiales al estar en línea.'],
  'Original (1x)': ['Original (1x)', 'Original (1x)'],
  'High (2x)': ['Alta (2x)', 'Alta (2x)'],
  'Ultra (3x)': ['Ultra (3x)', 'Ultra (3x)'],
  'Half (0.5x)': ['Metade (0.5x)', 'Mitad (0.5x)'],
  'Credits': ['Créditos', 'Créditos'],
  'Original project': ['Projeto original', 'Proyecto original'],
  'Fork': ['Fez o fork', 'Hizo el fork'],
  'App': ['App', 'App'],
  'Local files or direct audio links': ['Arquivos locais ou links diretos de áudio', 'Archivos locales o enlaces directos de audio'],
  'Direct audio link (.mp3, .ogg, .wav, .m4a)': ['Link direto de áudio (.mp3, .ogg, .wav, .m4a)', 'Enlace directo de audio (.mp3, .ogg, .wav, .m4a)'],
  'Ad-free playback: upload audio files (saved offline) or paste direct audio file links.': ['Reprodução sem anúncios: envie arquivos de áudio (salvos offline) ou cole links diretos de áudio.', 'Reproducción sin anuncios: sube archivos de audio (guardados sin conexión) o pega enlaces directos de audio.'],
  'Platform links were removed to keep playback ad-free. Upload audio or paste a direct audio file link.': ['Links de plataformas foram removidos para evitar anúncios. Envie o áudio ou cole um link direto de arquivo.', 'Se quitaron los enlaces de plataformas para evitar anuncios. Sube un audio o pega un enlace directo.'],
  'Paste a valid direct http(s) audio file link': ['Cole um link http(s) direto e válido de arquivo de áudio', 'Pega un enlace http(s) directo y válido de archivo de audio'],
  'Your playlist is empty. Upload audio or paste a direct audio link above.': ['Sua playlist está vazia. Envie um áudio ou cole um link direto acima.', 'Tu lista está vacía. Sube un audio o pega un enlace directo arriba.'],
  'Following system: Dark': ['Seguindo o sistema: Escuro', 'Siguiendo al sistema: Oscuro'],
  'Following system: Light': ['Seguindo o sistema: Claro', 'Siguiendo al sistema: Claro'],
  'Auto (Dark)': ['Automático (Escuro)', 'Automático (Oscuro)'],
  'Auto (Light)': ['Automático (Claro)', 'Automático (Claro)'],
  'Unsupported embed — remove': ['Embed removido — apagar', 'Incrustado no compatible — quitar'],
  'Platform embeds are disabled to prevent ads. Remove this item or upload the audio file.': ['Players de plataformas foram desativados para evitar anúncios. Remova este item ou envie o arquivo de áudio.', 'Los reproductores externos se desactivaron para evitar anuncios. Quita este elemento o sube el audio.'],
  'Custom accent color': ['Cor de destaque personalizada', 'Color de acento personalizado'],
  'unique': ['únicos', 'únicos'],
  'unique sprites': ['sprites únicos', 'sprites únicos'],
  'reused': ['reaproveitados', 'reutilizados'],
};
var LANG = (cfg.lang === 'pt' || cfg.lang === 'es') ? cfg.lang : 'en';
function tr(key, vars) {
  const s = String(key == null ? '' : key);
  let out = s;
  const curLang = (LANG === 'pt' || LANG === 'es') ? LANG : 'en';
  if (curLang !== 'en' && TR) {
    const trimmed = s.trim();
    const row = TR[s] || TR[trimmed];
    if (row) {
      const rep = curLang === 'pt' ? row[0] : row[1];
      if (rep) out = TR[s] ? rep : s.replace(trimmed, rep);
    }
  }
  if (vars && typeof vars === 'object') {
    out = out.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
  }
  return out;
}
window.tr = tr;

const origText = new WeakMap();
const origAttr = new WeakMap();
const TR_ATTRS = ['placeholder', 'title', 'aria-label'];
function trNode(n) {
  if (!n) return;
  if (n.nodeType === 3) {
    if (!origText.has(n)) origText.set(n, n.nodeValue);
    const o = origText.get(n);
    if (!o || !o.trim()) return;
    const v = LANG === 'en' ? o : tr(o);
    if (n.nodeValue !== v) n.nodeValue = v;
  } else if (n.nodeType === 1) {
    const tag = n.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'SVG' || tag === 'IFRAME') return;
    let map = origAttr.get(n);
    for (const a of TR_ATTRS) {
      if (!n.hasAttribute(a)) continue;
      if (!map) { map = {}; origAttr.set(n, map); }
      if (!(a in map)) map[a] = n.getAttribute(a) || '';
      const o = map[a];
      const v = LANG === 'en' ? o : tr(o);
      if (n.getAttribute(a) !== v) n.setAttribute(a, v);
    }
    if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
      n.childNodes.forEach(trNode);
    }
  }
}
function setLang(l) {
  if (l) cfg.lang = (l === 'pt' || l === 'es') ? l : 'en';
  LANG = (cfg.lang === 'pt' || cfg.lang === 'es') ? cfg.lang : 'en';
  document.documentElement.lang = LANG === 'pt' ? 'pt-BR' : LANG;
  renderMenuBar();
  renderFxPresets();
  renderTweenPresets();
  trNode(document.body);
  saveCfg();
  syncCfg();
  sg();
  ui();
  if (typeof window.__SMM_ON_LANG === 'function') window.__SMM_ON_LANG(LANG);
}
window.setLang = setLang;
$$('[data-lg]').forEach(b => { b.onclick = () => setLang(b.dataset.lg); });
new MutationObserver(ms => {
  if (LANG === 'en') return;
  ms.forEach(m => { m.addedNodes.forEach(trNode); });
}).observe(document.body, { childList: true, subtree: true });

// Initial panel state & boot (keep canvas wide open on smaller screens)
symOpen = innerWidth >= 1280;
inspOpen = false;
renderIcons();
applyCfg();
syncPanels();
fit();
sg();
ui();
if (cfg.lang && cfg.lang !== 'en') setLang(cfg.lang);
