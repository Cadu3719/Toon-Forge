const CLK='T2dnUwACAAAAAAAAAADrBgAAAAAAAFsmUEQBHgF2b3JiaXMAAAAAAoC7AAAAAAAAAOgDAAAAAAC4AU9nZ1MAAAAAAAAAAAAA6wYAAAEAAADLBDuJETv///////////////////8kA3ZvcmJpcysAAABYaXBoLk9yZyBsaWJWb3JiaXMgSSAyMDEyMDIwMyAoT21uaXByZXNlbnQpAAAAAAEFdm9yYmlzK0JDVgEACAAAADFMIMWA0JBVAAAQAABgJCkOk2ZJKaWUoSh5mJRISSmllMUwiZiUicUYY4wxxhhjjDHGGGOMIDRkFQAABACAKAmOo+ZJas45ZxgnjnKgOWlOOKcgB4pR4DkJwvUmY26mtKZrbs4pJQgNWQUAAAIAQEghhRRSSCGFFGKIIYYYYoghhxxyyCGnnHIKKqigggoyyCCDTDLppJNOOumoo4466ii00EILLbTSSkwx1VZjrr0GXXxzzjnnnHPOOeecc84JQkNWAQAgAAAEQgYZZBBCCCGFFFKIKaaYcgoyyIDQkFUAACAAgAAAAABHkRRJsRTLsRzN0SRP8ixREzXRM0VTVE1VVVVVdV1XdmXXdnXXdn1ZmIVbuH1ZuIVb2IVd94VhGIZhGIZhGIZh+H3f933f930gNGQVACABAKAjOZbjKaIiGqLiOaIDhIasAgBkAAAEACAJkiIpkqNJpmZqrmmbtmirtm3LsizLsgyEhqwCAAABAAQAAAAAAKBpmqZpmqZpmqZpmqZpmqZpmqZpmmZZlmVZlmVZlmVZlmVZlmVZlmVZlmVZlmVZlmVZlmVZlmVZlmVZQGjIKgBAAgBAx3Ecx3EkRVIkx3IsBwgNWQUAyAAACABAUizFcjRHczTHczzHczxHdETJlEzN9EwPCA1ZBQAAAgAIAAAAAABAMRzFcRzJ0SRPUi3TcjVXcz3Xc03XdV1XVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVYHQkFUAAAQAACGdZpZqgAgzkGEgNGQVAIAAAAAYoQhDDAgNWQUAAAQAAIih5CCa0JrzzTkOmuWgqRSb08GJVJsnuamYm3POOeecbM4Z45xzzinKmcWgmdCac85JDJqloJnQmnPOeRKbB62p0ppzzhnnnA7GGWGcc85p0poHqdlYm3POWdCa5qi5FJtzzomUmye1uVSbc84555xzzjnnnHPOqV6czsE54Zxzzonam2u5CV2cc875ZJzuzQnhnHPOOeecc84555xzzglCQ1YBAEAAAARh2BjGnYIgfY4GYhQhpiGTHnSPDpOgMcgppB6NjkZKqYNQUhknpXSC0JBVAAAgAACEEFJIIYUUUkghhRRSSCGGGGKIIaeccgoqqKSSiirKKLPMMssss8wyy6zDzjrrsMMQQwwxtNJKLDXVVmONteaec645SGultdZaK6WUUkoppSA0ZBUAAAIAQCBkkEEGGYUUUkghhphyyimnoIIKCA1ZBQAAAgAIAAAA8CTPER3RER3RER3RER3RER3P8RxREiVREiXRMi1TMz1VVFVXdm1Zl3Xbt4Vd2HXf133f141fF4ZlWZZlWZZlWZZlWZZlWZZlCUJDVgEAIAAAAEIIIYQUUkghhZRijDHHnINOQgmB0JBVAAAgAIAAAAAAR3EUx5EcyZEkS7IkTdIszfI0T/M00RNFUTRNUxVd0RV10xZlUzZd0zVl01Vl1XZl2bZlW7d9WbZ93/d93/d93/d93/d939d1IDRkFQAgAQCgIzmSIimSIjmO40iSBISGrAIAZAAABACgKI7iOI4jSZIkWZImeZZniZqpmZ7pqaIKhIasAgAAAQAEAAAAAACgaIqnmIqniIrniI4oiZZpiZqquaJsyq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7rukBoyCoAQAIAQEdyJEdyJEVSJEVyJAcIDVkFAMgAAAgAwDEcQ1Ikx7IsTfM0T/M00RM90TM9VXRFFwgNWQUAAAIACAAAAAAAwJAMS7EczdEkUVIt1VI11VItVVQ9VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV1TRN0zSB0JCVAAAZAABDseZchBKSclBKy0lZSinnqBblKWQUk9iDyBRSDFpOpmNKKQYxtxI6pgySHGPqlDKCWdC9dI4paMkImUoJqQZCQ1YEAFEAAAZJIkkkSdI0okf0LE3jiTwRgCR6PI/nSZ7I83geAEn0eB7PkzyR5/E8AQAAAQ4AAAEWQqEhKwKAOAEAiyR5HknyPJLkeTRNFCGKkqaJIk8zRZ5mikxTVaGqkqaJIs0TTZonmkxTVaGqniiqJtV0VarpumTZtmHLniiaKlN1XabqumTZtiHbAAAAJE9TTZpmmjTNNImiaUI1Jc0zVZpmmjTNNImiacI0PVN0XabpqkzTdbmu7EJ2PdF0XaapukxTdbmuLMOVAQAAWJ6mmjTNNGmaaRJFU4VpWppnqjTNNGmaaRJF04RpiqboukzTdZmmq3JdWYbseqLpukzTdZmm6nJdWYYrAwAA0ExTlomi6xJF12WargvX1UxTlomi6xJF12WargvXFVXVlpmm7FJN2eW6sgtZFlVVtpmqKzNVWea6rgxZBgAAAAAAAAAAgKiqts1UZZlqyjLVlWXIrqiqtk01ZZmpyjLXlWW4sgAAgAEHAIAAE8pAoSErAYAoAACH40iSpokix7EsTRNFjmNZmiaKJMmyPM80YVmeZ5rQNFE0TWia55kmAAACAAAKHAAAAmzQlFgcoNCQlQBASACAxXEkSdM8z/NE0TRVleNYlqZ5nuiZpqqqKsexLE3zPFE0TVVVVZZkWZomiqJomqrqurAsTRNFUTRNVXVdaJrniaJpqqrqui40zfNE0TRVVXVdF5rmeaJomqrqurIMPE8UTVNVXVeWAQAAAAAAAAAAAAAAAAAAAAAEAAAcOAAABBhBJxlVFmGjCRcegEJDVgQAUQAAgDGIMcWYYUpKKaU0SkkpJZRISkippJRJSa211jIpqbXWWiWltFZay6Sk1lprmZTUWmutAACwAwcAsAMLodCQlQBAHgAAgpBSjDnnHDVIKcacc44ipBRjzjloEVKKMecgtNYqxZhzEFJKlWLMOecopUox5pxzlFLGmHPOOUoppYw55xyllFLGGHOOUkopY4w5JwAAqMABACDARpHNCUaCCg1ZCQCkAgAYHMeyNM3zRNE0LUnSNM8TRdNUVUuSNM3zRNE0VZWmaZoomqZpqipN0zRRNE3TVFWqKoqmqaqq6rpcVxRNU1Vd13UBAAAAAAAAAAAAAQDgCQ4AQAU2rI5wUjQWWGjISgAgAwAAMQYhZAxCyBiEFEIIKaUQEgAAMOAAABBgQhkoNGQlAJAKAAAYo5RjEEpprUKIMeekpNRahhBjzklJqbWoMcYclJJSa1FjjEEopbUYo0qdg5BSazFGlToHIaXWYoxSmlJKSi3GGKU0pZSUYqwxSiljSq3FWGuU0taUWoux1iildDLGVmvPzTnnZIyxxpwLAEBocAAAO7BhdYSTorHAQkNWAgB5AAAMUkoxxhhjTinFGGOMMaeUUowxxphTijHGGGPMOccYY4wx5pxjjDHGGHPOMcYYY4w55xhjjDHGnHPOMcYYY8455xhjjDHnnHOMMcaYAACgAgcAgAAbRTYnGAkqNGQlABAOAAAYw5RzjkEnJZUKIcYgdE5KSi1VCDEGIYRSUmqtec45CCGUklJrzXPOSQihlJRaa66FUEopJbXWWnMthFJKSam1GJtzIoSQSkqttdiUEiGElFJrLcaklIylpNRajDEmpWxMJaXWWowxKaWUa63FGGONSSmlXGuptVhrTUop5XNsMcZaa1JKKSFki6nGnAsAMHlwAIBKsHGGlaSzwtHgQkNWAgC5AQAMQowx5pxzzjnnnHPOSaUYc845CCGEEEIIIZRKMeacc85BCCGEEEIoGXPOOQghhBBCCCGEUErpnHMQQgghhBBCCKGU0jkHIYQQQgghhBBCKaVzzkEIIYQQQgghhFJKCCGEEEIIIYQQQgillFJCCCGEEEIIIYQQSimlhBBCCCGUEEIIIZRSSgkhhBBCCCGEEEIopZQSQgghhFBKCSGEUEoppZQQQgillBBCCKGUUkopoZRQSimhhFJCKaWUUkIppZQSQimhlFJKKaWUUkopIYQSQgillFJKKaWUUkoIJZRQSimllFJKKaWUEkIJIZRSSimllFJCCCGEEkIppZRSSimllFJCCaGEUEoppZRSSiklhFJCCaEAAKADBwCAACMqLcROM648AkcUMkxAhYasBABCAgAAQyillFJKKaWUUsMYpZRSSimllFJqHKWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFIqpZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKAYDRGQ6A0RNG0ElGlUXYaMKFB6DQkJUAQFoAAGAMU4wx5hyEUkpJqVLKOegck45KS63FGCHlHITOSUiptRhjDJ6DEEIIJbTSWmwxBtFBCCGEUlprLcYYg4whlFJKSi3FFmPNQcbQSSglpdZqzLHmIIQooaTUWmsx1ppzEEJ00FFqrbUaa605COFqKCm1VmOsOeYchJCpdBRiizHGWGsNQgihWkox1phrzD0HIYRQqXXYagw211yDEELo3Fprsdaaa7BBCCF8cC22GGuttdYghBBC2BpbjDnXmIMQQgghZI0xxppzrjkIIYQQPscaY6251h6EEEII32ONsdZccy0AIDfCAQBxwUhC6izDSiNuPAFDBFJoyCoAIAYAYAiAgXh0AABgggMAQIAV7MosrdoobuokL/og8AkdsRkZcikVMzkR9EgNtVgJdmgFN3gBWGjISgCADAAAcRZrrbHWyiAnJaUaQ2QQc1BibBkySDloMYYKIcQg1VYyhYxikloKHUNISYmthE4p5KTG1lIJmZMWa40thVACAAAgCAAwECEzgUABFBjIAIADhAQpAKCwwNAxXAQE5BIyCgwKx4Rz0mkDABCEyAyRiFgMEhOqgaJiOgBYXGDIB4AMjY20iwvoMsAFXdx1IIQgBCGIxQEUkICDE2544g1PuMEJOkWlDgQAAAAAAAIAHgAAkg0gIpqZOY4Ojw+QEJERkhKTE5QUFQEAAAAAAASADwCAZAWIiGZmjqPD4wMkRGSEpMTkBCVFJQAAEEAAAAAAAAQQgICAAAAAAABAAAAAgIBPZ2dTAATFBwAAAAAAAOsGAAACAAAA5wkTjwzCwrv///8e//84/xREbsXVAyGtC875uNUt9qjy+yFkvAapqFRbud2jQpkha9vT1tROXdQc665pb1+1T7rPyqgfZ+OfOr/66ow6E5ljYqI6eVKpnea7Tq/++Tr7/+4Tp7dpRG2ejGl+9Ztcv9ueamKyLB6fb7fO7XLYTCBMbTGbltsGi8xUk3oUivGX/u6Rd7sUhXAFNfwPkYThcY/38+Yv9Hb6ES72XMOyMZAg+Z9PdcSQlwyB5j36FeIX766xldUaVnxc0MjdthuWOIRvDIRS85BKhrjwTqPSOKNU7kvaVGcuK1rlM1sVzW2dytryX32Znq/dL7tVe1uP5/F5zvPBufKaEV9Ze7ksRr8dhxinc6un3o89/bpE/TiKH+eLbx6R5/dtfU5ex0PZ+jE/s/vc7iJFElr+sG5fKo+62ySbjtdO1dx+cfh+6O7P8uTl4XfmLnLckzzoilO1o8eB9IKeFjDBYkrIaKjU1iKs9D8K9O4v93a5bjba1fbgui1SdI+brI3pmY+v9Fw7bGQh1soA9B3RZhsqE3/w9pqwG0cn8w3DeK6a9fzTH/Hbz/3TsVgZ/xaXvdfP/evd6v+867Xxt59v/bn9ul1e/5/XVtQvudPDxj2ynmvWG6f7voy/TVPs+NIUfcnytibVl4lwSw32XZeilq9SQKIfmlN9ut5jVmT4+Q61lxzxhTVhjdqGS/pcUDMuoEyCR7Y2zrDFwTHdK33o/HbDB+bK8LPXmXM+ulg3/vysk+PzyPha1tML/9zl0zAYrecMANfzClpGVEAzQBRqFgHga5glJ7hen4EU2Q8HfqO2Wlu54ut2v7x7/7L/++otGKP+LQ7G18rj0xr988Onr2bt1cdutLv1WiuzldFTc+6XcRt9fQ6vdWsv1vGwD9nb0VwY3XmNznjF+sRg9Pff648/H31r7j1j7z7Wj/vF8xPrcr2N+K6rcKw+3IZm/Ph5EWvP0Wj62HB9Hc7YY4/L6OU/H8aP62tpoOf78/R3nMNxiXw/P2uPns/soxl9XK6iuW6zrVmwWfP1szYKDFQA7mcecD0UfsnuK2O/X2tfX+N27wBasLCv3V5kNBADF/ChAYgLgB0AeAN4B7CGDmCVGUD73LG+vK0j04yW/qpscTfdvnajMVeym1Gs1gVLZS9nuB+7dpYLjbAgtPlRXx6E3Pqcx2M9gqhBXvPz1cad28eUYX8hPr3fdAh0rQnv6zV87SrQ1deG2KfRvrH/cP1Ne79+o3oM9Lm9fN7wDUbX/s0Fitti2X6VfnT1J+9z7/+z//w2tY+9Wq0YX/5xu7H56eP86Cl9Csq5j3oy/4M99Yd/7bbEG3ZRpP/4to16t6STYwo/QYiJ3bYulo/fRe/ZExqauiSzXA/+JSSRMGSX7/bi4uI42K389iEW10J0UTh3TFN4FXdm15fyXeHseK7GVhvbFXV2BvTQJf3wIs3QtTCDpewfT3uWA7/3oQ5Su+LfhWMuFws/FYuInAG2z//tk9lJwLv+3c/FRl/nTqNkgoVxdOxTvd3dawIv9/McTvu512zvtvUe+b50tSJFSKgEAK+EEnk7DZZVwPTLo6cL7NphxCmcbvLFsvpvsIQCEA0Xv0vGpL4Kjsf/Xsf/HwvF70MwyerZrO9iP/easvxxL8dOyMPPHVDf30c3pqu72O9/G8N78rTEsM5IAOb+368E+KC1eW2xbyAjV+zVnv9dZBNw//Q798Xqqb/g+eLL5gk+Jq+/33ntuB8AjsxgbAy85axWjGp+4vf/PwAA5iRffvUuGMBfYDAY4EYBWIePHwBmg/HjKL4n+/BQjR76Ohbc45jLXZDJPLHg3CewgY8NfrFmAX5FJOHkAFQFzXRKZ+Hj1NAixu1aV1RtNimhMTl9aEbP24cf29BP/bTXhNHT6Xjb99o07FsffTT4zoDNuFzJbm2kDyjAWTrA3AIAnwHO/3QFkDtQ8w4FBcBNHSC2lq1aVgYAAEoIy25x0lP17mK6YwLP49GTwXUP+NurpuDB3SMqX9qZ/+lD2hsgPaV9romlls+1b4+5YgsmTgiiRLw29i05nxSbqd/PY+O27XKRSuHIhpFzL7KiQbxbvrwPuikQPNo1Skuot9Pv+9l2n3ffSTvECZW3LHzXKxUa8/HKYpOT+nvwFA1Oc+9lqMTQ7PXi+Or/70Cri0X33FFMm/uObnemRp06KbU+Pe8Do0XsyXLC5+LFrGTY5Rkgu73PwgNSJZEKoKqr2nmH5bcGfndz+5zcFaFFKLrh03Ix2trZ/HQplq/Dx+R/P+W0tVcfW72T3N73w1aGQOxfNn2znvji20t3c4NPsx54ebwjTnm+v9sWq9i/e+gBkte3Kjp5xW1RX6+jv++3T1v5NL9+iz6y3vP+d+8TAJh74vvb+Xq/3kdqJHP/30P37x4SAOIMCchGSB0OoO7FXa/VUa7X+fVMlajsvyBXfO6JL3Kxf3vtleu7YO1hcfhPLpRMGRk59xDnhwvz5AkSJ+TOb0mob29vMLy9iYTpadZePXpF6+9+1fu1wgjcQHpMFg+eeC1Qoy75QP//rQwymIZWB8lhjTtXD8FbuE99Z09MF282AAB6mwCAPXor8MMGHiX8sx15lx5UvGV61BSbhL+Pxi05mPhCTTFyH33bR3Szk9FtdCvBfMpZVwHQABSAjg8iABMIlBgAAAAAAAAAHCxLPgL//wcHocdx3lstWtl2c8Guu/XqbIzzT3xH5SUDvtHa/CB0mIo7d7/V+91vRRz7LcaH32/wHiy3zDlvzOyia77Fi639kdMcJz9XqSYTjRWmOU4+nvz55H7T4ofv2X/n+RHPb3ym9JnEuq8+8rTx7zhP8gMASaQe7b/M+ZOtr/v8yft5ffO3jT+77/0vHls+8v7YPn/0e5h+No+b/NTKdlnWKFZqxi/D3kfV71989XXnknyk9fx0mH+7ClDqOrLz71bRKl+5aNwr+9Szu2SfGgE=',FNT=window.__FNT;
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
const R2 = v => { const n = Math.round((+v || 0) * 100) / 100; return Object.is(n, -0) ? 0 : n; };
const parseNumDec = v => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(n) ? n : NaN; };

let BK = null, nextLayerId = 1, folders = [], fclosed = {}, pendFiles = null, repIdx = -1, foIdx = -1;
let syms = [], layers = [], frames = 1, durs = [1], fk = [0], dirty = 0, mEl = null, E = null, an = [];
let onion = 1, sel = -1, cur = 0, tool = 'size', railTool = 'move', fps = 12, gi = -1, imode = 'sym';
let hist = [], redo = [], ex = {}, drag = null, pan = null, pin = null, Z = { z: 1, x: 0, y: 0, r: 0 };
let pr = [0, 0, 0], pt = 0, pp = 0, ptm = 0, playing = 0, playT = 0, exPrevT = 0, exPrevTick = 0;
let poseClip = null, rnMode = 'sym', rnIdx = -1, npMode = 'new', inspTab = 'lay', inspOpen = true, symOpen = true;
let snapG = { x: null, y: null }, baseScale = 1, activeSpop = -1, activeFpop = -1;
let hudT = 0, autoPlaceNext = false, multiTap = null, lastPivTap = null, lastEmptyTap = null, pivotMode = false, slowMoveMode = false;
const isFbfRotRef = () => cfg.animMethod !== 'kf';
const getDispRot = o => (o ? R2((o.r || 0) - (isFbfRotRef() && isFinite(o.rRef) ? o.rRef : 0)) : 0);
const commitRotRef = o => {
  if (!o || !isFbfRotRef()) return;
  const r = R2(o.r || 0);
  if (Math.abs(r) < 0.005) delete o.rRef;
  else o.rRef = r;
};
const commitActiveRotRef = () => {
  if (!isFbfRotRef()) return;
  const fld = typeof getActiveSelFolder === 'function' ? getActiveSelFolder() : null;
  if (fld && folderHasXform(fld) && fld.f && fld.f[cur]) {
    commitRotRef(fld.f[cur]);
    return;
  }
  const l = layers[sel];
  if (l && l.f && l.f[cur] && !l.f[cur].nk) commitRotRef(l.f[cur]);
};
let currentProjId = null, bgImgEl = null, playTick = 0, exporting = false, rnCustomCb = null;
let symFolderFilter = '__all__', symBatchMode = false;
const symSelSet = new Set();
let lfolders = [], _idbP = null, onionRev = 0, _maskTmp = null, _maskMc = null, _fldTmp = null, _outTmp = null, activeLpop = null;
let selFolderId = null, loopRange = null, emfRange = null, activePfPop = null;
const ocCache = document.createElement('canvas');
let ocCacheKey = '';
let _fxRowsBuilt = false, _fxRowsHadSel = false, _gridRedrawT = 0;

const _IS_COARSE = typeof matchMedia === 'function' && matchMedia('(hover: none), (pointer: coarse)').matches;
let _layersDirty = true;
const PAL = { c1: '#e5486d', c2: '#f0708d', c3: '#2d9b8f', c4: '#cc3559' };
const DEF = {
  themeV: 7,
  m: 'gray',
  ...PAL,
  base: '',
  panel: '',
  rainbowAcc: 0,
  bgAnim: _IS_COARSE ? 0 : 1,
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
  onout: 0,
  onkf: 0,
  oncolB: '#ef4444',
  oncolA: '#10b981',
  mb: 1,
  sbar: 0,
  simple: 0,
  tlo: 0,
  inf: 0,
  fad: 1,
  tlMode: 'cards',
  lang: 'en',
  eco: 0,
  xq: 1,
  xqual: 'high',
  gdith: 1,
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
  drawMode: 1,
  animMethod: 'fbf',
  perfMode: 0,
  gestures: 1,
  canvasRotate: 1,
  stylusOnly: 0,
  gamepad: 1,
  colorMode: 'normal',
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
      if (saved.bgAnim === undefined) cfg.bgAnim = _IS_COARSE ? 0 : 1;
      if (saved.oncol === undefined) cfg.oncol = 1;
      cfg.lang = 'en';
      cfg.sbar = 0;
      cfg.tlMode = 'cards';
      delete cfg.icons;
      delete cfg.cur;
      delete cfg.murl;
    }
    if ((saved.themeV || 0) < 6) {
      cfg.mb = 1;
      cfg.themeV = 6;
    }
    if ((saved.themeV || 0) < 7) {
      const oldC1 = String(saved.c1 || '').toLowerCase();
      if (!oldC1 || ['#ff4d6d', '#ff00a8', '#f5cc00', '#00e07a', '#00a8ff', '#e838ff'].includes(oldC1)) {
        cfg.c1 = PAL.c1;
        cfg.c2 = PAL.c2;
        cfg.c4 = PAL.c4;
      }
      if (!saved.c3 || String(saved.c3).toLowerCase() === '#22b8a6') cfg.c3 = PAL.c3;
      cfg.themeV = 7;
      localStorage.setItem('animcfg', JSON.stringify(cfg));
    }
    if (saved.rainbowBg !== undefined) delete cfg.rainbowBg;
  }
} catch (_) {}

const saveCfg = () => { try { localStorage.setItem('animcfg', JSON.stringify(cfg)); } catch (_) {} };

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
  const raw = ezk(e);
  if ((raw.startsWith('bez:') || raw.startsWith('spr:') || raw.startsWith('step:')) && window.TFBezier && window.TFBezier.evalCurve) {
    return u => window.TFBezier.evalCurve(raw, u);
  }
  if (raw.startsWith('bez:')) {
    const parts = raw.slice(4).split(',').map(Number);
    if (parts.length === 4 && parts.every(Number.isFinite)) {
      const [x1, y1, x2, y2] = parts;
      return u => (window.TFBezier ? window.TFBezier.eval(x1, y1, x2, y2, u) : u);
    }
  }
  const [t, m] = raw.split(':');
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
  { v: 'back:out', n: 'Back ease', d: 'M3 18 C11 2, 23 1, 31 6' },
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
  const rawTw = a.tw != null && a.tw !== '' ? a.tw : fk[i];
  const isKf = typeof cfg !== 'undefined' && cfg.animMethod === 'kf';
  const e = (!rawTw && isKf) ? 'linear:in' : rawTw;
  const j = kn(l, i);
  if (!e || e === 'hold' || j >= LEN(l)) return a;
  const denom = ts(j) - ts(i);
  if (denom <= 0) return a;
  const u = Math.min(1, (t - ts(i)) / denom);
  if (u <= 0) return a;
  const b = fp(l, j), w = ezf(e)(u), o = { ...a }, same = (a.pv || 0) === (b.pv || 0);
  if (same) {
    const mp = window.TFMotionPoints;
    const hasCubic = isFinite(a.houtx) || isFinite(a.houty) || isFinite(b.hinx) || isFinite(b.hiny);
    const hasQuad = isFinite(a.mpx) || isFinite(a.mpy);
    let orientTangent = null;
    if ((hasCubic || hasQuad) && mp && typeof mp.evalCubicPoint === 'function') {
      const h = mp.getSegmentBezierHandles(a, b);
      const pt = mp.evalCubicPoint(a.x, a.y, h.outx, h.outy, b.x, b.y, h.inx, h.iny, w);
      o.x = pt.x;
      o.y = pt.y;
      if (l.orientPath && typeof mp.evalCubicTangentDeg === 'function') {
        orientTangent = mp.evalCubicTangentDeg(a.x, a.y, h.outx, h.outy, b.x, b.y, h.inx, h.iny, w);
      }
    } else if (hasQuad && Math.hypot(a.mpx || 0, a.mpy || 0) > 0.01) {
      const inv = 1 - w;
      const cxp = (a.x + b.x) / 2 + (a.mpx || 0);
      const cyp = (a.y + b.y) / 2 + (a.mpy || 0);
      o.x = inv * inv * a.x + 2 * inv * w * cxp + w * w * b.x;
      o.y = inv * inv * a.y + 2 * inv * w * cyp + w * w * b.y;
    } else {
      o.x = a.x + (b.x - a.x) * w;
      o.y = a.y + (b.y - a.y) * w;
      if (l.orientPath && Math.hypot(b.x - a.x, b.y - a.y) > 0.01) {
        orientTangent = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      }
    }
    for (const k of ['sx', 'sy', 'kx', 'ky']) {
      const A = a[k], B = b[k];
      o[k] = A + (B - A) * w;
    }
    if (orientTangent != null) {
      o.r = orientTangent + (l.orientOff || 0);
    } else {
      const rt = Math.max(0, Math.min(20, Math.round(a.rotTimes || 0)));
      let dr;
      if (isKf && !a.rotDir && !rt) {
        dr = (b.r || 0) - (a.r || 0);
      } else {
        dr = (((b.r - a.r) % 360) + 540) % 360 - 180;
        if (a.rotDir === 'cw') dr = (dr < 0 ? dr + 360 : dr) + rt * 360;
        else if (a.rotDir === 'ccw') dr = (dr > 0 ? dr - 360 : dr) - rt * 360;
        else if (rt) dr += (dr >= 0 ? 1 : -1) * rt * 360;
      }
      o.r = (a.r || 0) + dr * w;
    }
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
const tot = () => Math.max(1, ts(frames), ...layers.map(l => (l.ed || l.draw || !syms[l.s] ? 0 : syms[l.s].fr.length)));
const sk = (l, t) => {
  if (l.ed) return fi(t);
  const s = syms[l.s];
  if (!s || !s.fr.length) return 0;
  const n = s.fr.length, m = l.lp || 'LP', o = l.o || 0, ti = Math.floor(t);
  if (m === 'SF') return ((((pose(l, t).sf ?? o) % n) + n) % n);
  if (m === 'PO') return Math.max(0, Math.min(o + ti, n - 1));
  if (m === 'LR') return (((o - ti) % n) + n) % n;
  if (m === 'PR') return Math.max(0, Math.min(n - 1, (n - 1 - (o % n)) - ti));
  if (m === 'PP') {
    if (n <= 1) return 0;
    const p = (n - 1) * 2;
    const raw = (((o + ti) % p) + p) % p;
    return raw < n ? raw : p - raw;
  }
  return (((o + ti) % n) + n) % n;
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
  gamepad: 'M6 11h4M8 9v4M15 12h.01M18 10h.01M17.3 5H6.7a4 4 0 0 0-3.9 3.1L2 13a4 4 0 0 0 3.9 4.8c1.5 0 2.7-.8 3.4-2l.6-1a1.4 1.4 0 0 1 1.2-.8h1.8a1.4 1.4 0 0 1 1.2.8l.6 1c.7 1.2 1.9 2 3.4 2A4 4 0 0 0 22 13l-.8-4.9A4 4 0 0 0 17.3 5z',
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
  alphalock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M14 15.5a2 2 0 1 1-1.2-1.8M14 13.5v4',
  brush: 'M18.4 2.6a2.1 2.1 0 0 1 3 3L11 16l-4 1 1-4L18.4 2.6zM7 17c-1.8 0-3 1.2-3 2.8 0 .7-.4 1.2-1 1.2 2.2.8 6 .4 7.2-1.6',
  clipmask: 'M9 14l4 4 4-4M13 18V9a4 4 0 0 0-4-4H5',
  curve: 'M3 19C9 19 8 5 21 5M3 19h5M21 5h-5M8 19a1.5 1.5 0 1 0 0-.01M16 5a1.5 1.5 0 1 0 0-.01',
  dropper: 'M2 22l4-1 10-10-3-3L3 18l-1 4zM14 6l4 4M15.5 4.5l1.8-1.8a2.1 2.1 0 0 1 3 3l-1.8 1.8',
  eraser: 'M20 20H7L3 16a2 2 0 0 1 0-2.8l9.9-9.9a2 2 0 0 1 2.8 0l5 5a2 2 0 0 1 0 2.8L12 20M6 10.2l7.8 7.8',
  folderplus: 'M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6zM12 10v6M9 13h6',
  grad: 'M4 4h16v16H4zM4 20L20 4M4 13l9-9M11 20l9-9',
  invert: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 3v18M12 7l5-2M12 11l7-2.8M12 15l7-2.8M12 19l4-1.6',
  merge: 'M12 3v11M8 10l4 4 4-4M4 18h16M4 21h16',
  mic: 'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3M8 22h8',
  shape: 'M3 11a4.5 4.5 0 1 0 9 0 4.5 4.5 0 0 0-9 0zM12 12h8v8h-8zM14 4l3.5 6h-7z',
  split: 'M12 3v4M12 10v4M12 17v4M4 8h4v8H4zM16 8h4v8h-4z',
  symmetry: 'M12 3v3M12 10v4M12 18v3M3 7l6 5-6 5V7zM21 7l-6 5 6 5V7z',
  text: 'M4 7V4h16v3M9 20h6M12 4v16',
  volumeoff: 'M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6',
  border: 'M4 4h16v16H4zM8 8h8v8H8z',
  group: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7zM8 13h8M12 10v6',
  nullobj: 'M5 5h14v14H5zM12 2v4M12 18v4M2 12h4M18 12h4M9 9l6 6M15 9l-6 6',
  points: 'M5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM19 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6.5 15.5l11-9M7 17h10M19 9v6',
  triml: 'M5 4v16M19 12H9M13 8l-4 4 4 4',
  trimr: 'M19 4v16M5 12h10M11 8l4 4-4 4',
  star: 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1z',
  upload: 'M12 16V4M7 9l5-5 5 5M4 20h16',
  guide: 'M4 4l16 16M4 12h4M10 12h4M16 12h4M12 4v4M12 16v4',
  outline: 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6z',
  sparkle: 'M14.5 4.5l5 5L8 21H3v-5L14.5 4.5zM5 3v4M3 5h4M19 14v4M17 16h4',
  canvas: 'M4 4h2M9 4h2M14 4h2M19 4h1v1M20 9v2M20 14v2M20 19v1h-1M4 9v2M4 14v6h11M8 10h8v10H8z',
  crop: 'M6 2v14a2 2 0 0 0 2 2h14M18 22V8a2 2 0 0 0-2-2H2',
  dpi: 'M4 4h16v16H4zM7 10v4h1.6a2 2 0 0 0 0-4H7zM12 14v-4h1.5a1.2 1.2 0 0 1 0 2.4H12M17 10v4',
  rgb: 'M12 9a4 4 0 1 0 0-0.01M9.5 14a4 4 0 1 0 0-0.01M14.5 14a4 4 0 1 0 0-0.01',
  rotl90: 'M4 12a8 8 0 1 0 2.4-5.7L4 8.7M4 4v5h5',
  rotr90: 'M20 12a8 8 0 1 1-2.4-5.7l2.4 2.4M20 4v5h-5',
  gauge: 'M12 14l4-4M4.9 18.5A9 9 0 1 1 19.1 18.5M12 5v2M6.2 8.5l1.4 1M17.8 8.5l-1.4 1',
  pen: 'M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.5 7.5M11 11a1.5 1.5 0 1 0 0 .01',
  template: 'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5zM3 9h18M9 9v12',
  elem: 'M9 4l5.5 9.5H3.5L9 4zM15.5 11.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z',
  viewopt: 'M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4M8 8h8v8H8z',
  layadd: 'M8 8h11v11H8zM5 14H4V4h10v1M5 18h6M8 15v6',
  grip: 'M4 8h16M4 12h16M4 16h16',
  jumpstart: 'M6 5v14M18 12H9M13 8l-4 4 4 4',
  jumpend: 'M18 5v14M6 12h9M11 8l4 4-4 4',
  safearea: 'M4 4h16v16H4zM16 20A12 12 0 0 0 4 8',
  zoomfit: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5L21 21M7.5 10.5h6M10.5 7.5v6',
  parent: 'M4 4h8v8H4zM11 11h9v9h-9z',
  brushfree: 'M16.5 3.5a2.1 2.1 0 0 1 3 3L10 16l-4 1 1-4 9.5-9.5zM3 20c2-1.5 4.5-1.5 6.5 0s4.5 1.5 6.5 0',
};
const FILLED_IC = new Set(['play', 'pause']);

const sv = (d, f) => `<svg class="ic" viewBox="0 0 24 24" ${f ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true"><path d="${d}"/></svg>`;
const icHTML = k => sv(IC[k] || IC.more, FILLED_IC.has(k));
function renderIcons(root = document) {
  root.querySelectorAll('[data-ic]').forEach(el => {
    el.innerHTML = icHTML(el.dataset.ic);
  });
}
window.icHTML = icHTML;
window.renderIcons = renderIcons;

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => '&#' + c.charCodeAt(0) + ';');
window.esc = esc;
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

// Abby mascot first-person phrases: 10 situations x 10 phrases = 100 total.
// Energetic, goofy, slightly tsundere artist speaking directly to the user!
const TF_ABBY_POOLS = {
  open: [
    "Hold on, I'm grabbing your project!",
    "Welcome back! I saved the best spot for you!",
    "I kept your layers safe while you were gone.",
    "Wait, don't peek while I tidy your canvas!",
    "Dusting off your sketches... okay, I'm ready!",
    "Ooh, you're opening this one? I love it!",
    "I put all your frames in a neat stack for you.",
    "I tidied everything up—look how shiny it is!",
    "Oops, I dropped your sketchbook! Picking it up!",
    "Don't rush me, I'm lining up your doodles!",
  ],
  file: [
    "Ooh, a mystery file! Let me peek inside!",
    "Careful, I'm unwrapping your project gently.",
    "I hope you didn't tangle the layers in here...",
    "Reading your file... my glasses slipped again!",
    "Unpacking your art... whoa, this looks awesome!",
    "I'm checking every corner so nothing gets lost.",
    "Tadaa—wait, it's still opening, don't clap yet!",
    "Ooh, fancy file! I'll open it super fast!",
    "Whoa, heavy file! Glad I stretched my arms!",
    "Let me unfold your project without crumpling it.",
  ],
  export_video: [
    "Stand back, I'm filming your masterpiece!",
    "I'm gluing every frame together just for you!",
    "Don't blink! I'm polishing the final video.",
    "I'm putting extra love into your video today!",
    "Oops, I sneezed on a frame—wiping it clean!",
    "I'm making your animation move silky smooth!",
    "Hey, stop pacing! I'm rendering as fast as I can!",
    "I sneaked a tiny sparkle into your video... shh!",
    "Wait until you see this! I'm SO hyped!",
    "Packing your video! Okay, you can brag a little!",
  ],
  export_frames: [
    "I'm cutting out every single frame for you!",
    "Stacking your pictures neat and tidy... almost!",
    "Hold still, I'm snapping photos of your art!",
    "I kept every single edge super crisp for you!",
    "Whoa, I almost spilled the frames on the floor!",
    "I'm packing these sprites like a pro artist.",
    "Making your GIF loop nice... don't look yet!",
    "Numbering every picture so you won't lose any.",
    "Lining these up is weirdly satisfying—watch me!",
    "Just a sec, I'm zipping up your shiny frames!",
  ],
  import_img: [
    "Ooh, new drawings! Let me trim the edges!",
    "I'm welcoming your pictures into the studio!",
    "Hey, nice art! Mind if I take notes?",
    "Let me place your parts somewhere safe.",
    "Careful, wet ink! Don't touch your images yet.",
    "I'm sizing your drawings so they fit right in.",
    "Don't drop that! Got it—I caught your picture!",
    "Adding your art to the shelf... one sec!",
    "I sharpened my scissors just for your imports!",
    "Wait, which way is up on this picture? Found it!",
  ],
  import_media: [
    "Whoa, a video! I'm rolling out the film reel!",
    "Hold on, I'm syncing your clip to the stage!",
    "Don't let the tape tangle! I've got it!",
    "I'm loading your clip... grab some popcorn!",
    "Scooting my pencils over to fit your clip!",
    "Checking every frame of your clip for you!",
    "Oops, I rewound it too far! Going back!",
    "I cleaned the projector lens so you see it sharp!",
    "Almost ready—I'm pinning your media in place!",
    "Good pick! Let me plug this clip in for you.",
  ],
  import_audio: [
    "Ooh, music! Let me put on my headphones!",
    "I'm catching every beat for your project!",
    "Whoa, catchy! Wait—I'm totally dancing!",
    "Careful, I'm wiring your audio in neatly.",
    "I'm measuring the sound waves just for you!",
    "Don't turn it up yet—still testing the sound!",
    "I dropped a musical note... okay, got it back!",
    "Ooh, your soundtrack is gonna sound awesome!",
    "Let me sync this track so your timing hits!",
    "Taping your song onto the timeline... hold tight!",
  ],
  import_brush: [
    "Ooh, new brushes! Let me test the bristles!",
    "I'm organizing your shiny new art tools!",
    "Hands off! I'm putting your brushes in the jar.",
    "Wait—can I borrow this brush after you?",
    "I'm unpacking your pack without making a mess!",
    "Ooh, soft tip! You're gonna love sketching with it.",
    "I washed your brush cup just for this moment.",
    "Nice pick! You've got awesome brush taste!",
    "Oops, got paint on my nose! Almost done!",
    "Sorting your brushes and erasers neatly for you.",
  ],
  save: [
    "Hold on, I'm tucking your project in safely!",
    "Don't worry, I won't lose a single line you drew.",
    "I'm stamping your sketchbook so it stays safe!",
    "Saved every pixel! I'm basically a superhero!",
    "Wrapping your art up tight—good job today!",
    "Wait, let me double-check every single layer!",
    "I'm locking your doodles in the safe right now.",
    "Hey, be super proud of what you made—I am!",
    "Putting your pencils away... wait, almost done!",
    "All tucked away! Saved extra safe... just for you.",
  ],
  general: [
    "Wait for me! I'm working on it right now!",
    "Don't stare, I draw faster when you don't look!",
    "I'm stretching my fingers... okay, let's go!",
    "I'm always cheering for your art over here!",
    "Oops, I tripped over a pencil—I'm fine!",
    "Give me a sec, I'm fixing things behind the scenes!",
    "I promise I'm not doodling on the side... mostly!",
    "Stay right there, I'm almost done for you!",
    "I sharpened my pencil twice just to be ready!",
    "Hey, you're gonna love this! I can feel it!",
  ],
};
// Abby first-person completion ("Done!") phrases: 10 situations x 3 phrases = 30 total.
const TF_ABBY_DONE_POOLS = {
  open: [
    "Done! All set for you!",
    "Ta-da! Your project is ready!",
    "Finished! Have fun drawing!",
  ],
  file: [
    "Done! Unpacked without a scratch!",
    "All open! That was fun!",
    "Ta-da! Your file is ready to go!",
  ],
  export_video: [
    "Done! Your video looks awesome!",
    "Finished! Go show it off!",
    "All done! Popcorn time!",
  ],
  export_frames: [
    "Done! Every frame is packed!",
    "Finished! Crisp and shiny!",
    "All done! Not a single frame spilled!",
  ],
  import_img: [
    "Done! Your art moved right in!",
    "All set! Love the new drawings!",
    "Finished! Right side up too!",
  ],
  import_media: [
    "Done! Your clip is on stage!",
    "All set! Action!",
    "Finished! No tangled tape!",
  ],
  import_audio: [
    "Done! Ready to jam!",
    "All synced! That beat slaps!",
    "Finished! Headphones off... mostly!",
  ],
  import_brush: [
    "Done! Try out your new brushes!",
    "All sorted! Happy sketching!",
    "Finished! Only a little paint on me!",
  ],
  save: [
    "Saved! Nice and safe!",
    "Done! Every line is tucked away!",
    "All saved! Great job today!",
  ],
  general: [
    "Done!",
    "All finished for you!",
    "Ta-da! All done!",
  ],
};
const TF_ABBY_PHRASES = Object.values(TF_ABBY_POOLS).flat();
const TF_ABBY_DONE_PHRASES = Object.values(TF_ABBY_DONE_POOLS).flat();
const TF_EXPORT_PHRASES = TF_ABBY_POOLS.export_video;
window.TF_ABBY_POOLS = TF_ABBY_POOLS;
window.TF_ABBY_DONE_POOLS = TF_ABBY_DONE_POOLS;
window.TF_ABBY_PHRASES = TF_ABBY_PHRASES;
window.TF_ABBY_DONE_PHRASES = TF_ABBY_DONE_PHRASES;
window.TF_EXPORT_PHRASES = TF_EXPORT_PHRASES;

function pickShuffledPhrases(list = TF_ABBY_POOLS.general) {
  const pool = [...list];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool;
}

// Corner loading indicator: shows rotating first-person Abby jokes + 3 bouncing dots.
// Zero idle overhead: interval timer runs ONLY while visible and stops immediately on end().
const TFLoad = (() => {
  let count = 0;
  let hideT = 0;
  let safeT = 0;
  let rotT = 0;
  let pool = [];
  let idx = 0;
  let curCtx = 'general';
  let curPhrase = '';
  const listeners = new Set();
  const el = () => $('#tf-loader');
  const txtEl = () => $('#tf-loader-txt');
  const translate = raw => (typeof tr === 'function' ? tr(raw) : raw);
  const normCtx = raw => (raw && Object.prototype.hasOwnProperty.call(TF_ABBY_POOLS, raw) ? raw : 'general');

  function setPhrase(raw) {
    curPhrase = translate(raw);
    const t = txtEl();
    if (t) t.textContent = curPhrase;
    listeners.forEach(fn => { try { fn(curPhrase); } catch (_) {} });
  }
  function loadPool(ctx) {
    curCtx = normCtx(ctx);
    pool = pickShuffledPhrases(TF_ABBY_POOLS[curCtx]);
    idx = 0;
    setPhrase(pool[0]);
  }
  function startRot(ctx) {
    const target = normCtx(ctx);
    if (rotT) {
      if (target !== 'general' && target !== curCtx) loadPool(target);
      return;
    }
    loadPool(target);
    rotT = setInterval(() => {
      idx = (idx + 1) % pool.length;
      setPhrase(pool[idx]);
    }, 2400);
  }
  function stopRot() {
    if (rotT) { clearInterval(rotT); rotT = 0; }
  }
  function show(ctx) {
    const node = el();
    if (!node) return;
    clearTimeout(hideT);
    node.classList.remove('done');
    startRot(ctx);
    node.classList.remove('off');
    node.setAttribute('aria-hidden', 'false');
    clearTimeout(safeT);
    safeT = setTimeout(() => { count = 0; hideNow(); }, 45000);
  }
  function hideNow() {
    stopRot();
    curCtx = 'general';
    const node = el();
    if (!node) return;
    node.classList.add('off');
    node.classList.remove('done');
    node.setAttribute('aria-hidden', 'true');
  }
  function pickDonePhrase(ctx) {
    const list = TF_ABBY_DONE_POOLS[normCtx(ctx)] || TF_ABBY_DONE_POOLS.general;
    return list[Math.floor(Math.random() * list.length)];
  }
  return {
    begin(ctx = 'general') {
      count++;
      clearTimeout(hideT);
      const node = el();
      if (node) node.classList.remove('done');
      if (count === 1) {
        show(ctx);
      } else {
        const target = normCtx(ctx);
        if (target !== 'general' && target !== curCtx) loadPool(target);
        else if (!rotT) startRot(target);
      }
    },
    end(opts) {
      count = Math.max(0, count - 1);
      if (count > 0) return;
      clearTimeout(safeT);
      clearTimeout(hideT);
      stopRot();
      const silent = !!(opts && opts.silent);
      const node = el();
      if (!silent && node && !node.classList.contains('off')) {
        node.classList.add('done');
        setPhrase(pickDonePhrase(curCtx));
        hideT = setTimeout(() => { if (count === 0) hideNow(); }, 1350);
      } else {
        hideT = setTimeout(() => { if (count === 0) hideNow(); }, 180);
      }
    },
    currentContext() {
      return curCtx;
    },
    currentPhrase() {
      return curPhrase || translate(TF_ABBY_POOLS[curCtx]?.[0] || TF_ABBY_POOLS.general[0]);
    },
    onPhrase(fn) {
      if (typeof fn !== 'function') return () => {};
      listeners.add(fn);
      if (curPhrase) fn(curPhrase);
      return () => listeners.delete(fn);
    },
    async wrap(fnOrPromise, ctx = 'general') {
      this.begin(ctx);
      try { return await (typeof fnOrPromise === 'function' ? fnOrPromise() : fnOrPromise); }
      finally { this.end(); }
    },
  };
})();
window.TFLoad = TFLoad;

// Full-screen ToonForge vertical up/down door curtain for boot & opening projects/files (no Abby jokes)
const TFDoor = (() => {
  let active = null;
  let seq = 0;

  const SFX_URLS = {
    close: '/assets/sfx/door-close.mp3',
    open: '/assets/sfx/door-open.mp3',
  };
  const sfxRaw = {};
  const sfxBuf = {};
  const sfxHtml = {};
  let sfxFetching = false;
  let sfxDecoding = false;
  let doorCtx = null;
  let activeSfx = null;
  let activeHtml = null;
  let activeHtmlMeta = null;
  let activeHtmlTimer = 0;
  let activeHtmlFade = 0;

  const sfxEnabled = () => !(typeof cfg === 'object' && cfg && !cfg.sfx);
  const sfxVol = () => {
    const v = typeof cfg === 'object' && cfg && typeof cfg.vol === 'number' ? cfg.vol : 0.85;
    return Math.max(0, Math.min(1, v));
  };
  // Exact waveform-aligned timing:
  // close (0.720s): slam hits at 0.125-0.175s, rattle at 0.325s -> locks to 46% squash (156ms normal / 83ms perf)
  // open  (2.706s, silence 0-0.215s & >1.05s): click at 0.225-0.30s, main clank at 0.575s, bounce at 0.825s
  const getSfxParams = (kind, perf) => {
    if (kind === 'close') {
      return perf
        ? { offset: 0.03, rate: 1.48, dur: 0.44, fadeAt: 0.3, level: 0.62 }
        : { offset: 0.018, rate: 1.0, dur: 0.68, fadeAt: 0.5, level: 0.62 };
    }
    return perf
      ? { offset: 0.555, rate: 1.32, dur: 0.38, fadeAt: 0.24, level: 0.68 }
      : { offset: 0.215, rate: 1.24, dur: 0.72, fadeAt: 0.56, level: 0.68 };
  };
  const getCtx = (create = false) => {
    try {
      if (typeof AU !== 'undefined' && AU && AU.ctx) return AU.ctx;
    } catch (_) {}
    if (!doorCtx && create) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        try { doorCtx = new AC(); } catch (_) {}
      }
    }
    return doorCtx;
  };
  const ensureHtmlAudio = (key) => {
    if (sfxHtml[key]) return sfxHtml[key];
    try {
      const a = new Audio(SFX_URLS[key]);
      a.preload = 'auto';
      a.setAttribute('playsinline', '');
      a.load();
      sfxHtml[key] = a;
      return a;
    } catch (_) {
      return null;
    }
  };
  const fetchSfx = () => {
    if (sfxFetching) return;
    sfxFetching = true;
    ['close', 'open'].forEach(key => {
      fetch(SFX_URLS[key])
        .then(r => (r.ok ? r.arrayBuffer() : null))
        .then(ab => {
          if (!ab) return;
          sfxRaw[key] = ab;
          decodeSfx();
        })
        .catch(() => {});
    });
  };
  const decodeSfx = () => {
    const ctx = getCtx(true);
    if (!ctx || sfxDecoding) return;
    const pending = ['close', 'open'].filter(k => sfxRaw[k] && !sfxBuf[k]);
    if (!pending.length) return;
    sfxDecoding = true;
    Promise.all(pending.map(k => (
      ctx.decodeAudioData(sfxRaw[k].slice(0))
        .then(buf => { sfxBuf[k] = buf; })
        .catch(() => {})
    ))).finally(() => { sfxDecoding = false; });
  };
  const unlockSfx = () => {
    fetchSfx();
    const ctx = getCtx(true);
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().then(() => decodeSfx()).catch(() => {});
    } else {
      decodeSfx();
    }
  };
  const stopSfx = () => {
    if (activeHtmlMeta) {
      try { activeHtmlMeta.el.removeEventListener('loadedmetadata', activeHtmlMeta.fn); } catch (_) {}
      activeHtmlMeta = null;
    }
    if (activeHtmlTimer) { clearTimeout(activeHtmlTimer); activeHtmlTimer = 0; }
    if (activeHtmlFade) { clearInterval(activeHtmlFade); activeHtmlFade = 0; }
    if (activeHtml) {
      try { activeHtml.pause(); } catch (_) {}
      activeHtml = null;
    }
    if (!activeSfx) return;
    const prev = activeSfx;
    activeSfx = null;
    try {
      const ctx = prev.ctx;
      const now = ctx.currentTime;
      prev.gain.gain.cancelScheduledValues(now);
      prev.gain.gain.setValueAtTime(Math.max(0.0001, prev.gain.gain.value), now);
      prev.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      prev.src.stop(now + 0.05);
    } catch (_) {
      try { prev.src.stop(); } catch (_) {}
    }
  };
  const playHtmlFallback = (kind, p, vol) => {
    const el = ensureHtmlAudio(kind);
    if (!el) return;
    try {
      const peak = Math.max(0, Math.min(1, vol * p.level));
      const seekAndPlay = () => {
        if (activeHtmlMeta && activeHtmlMeta.fn === seekAndPlay) activeHtmlMeta = null;
        try {
          if (el.duration && isFinite(el.duration)) {
            el.currentTime = Math.min(p.offset, Math.max(0, el.duration - 0.05));
          } else {
            el.currentTime = p.offset;
          }
        } catch (_) {}
        try { el.playbackRate = p.rate; } catch (_) {}
        el.volume = peak;
        activeHtml = el;
        const playRes = el.play();
        if (playRes && typeof playRes.catch === 'function') {
          playRes.catch(() => {
            if (activeHtml === el) {
              activeHtml = null;
              if (activeHtmlTimer) { clearTimeout(activeHtmlTimer); activeHtmlTimer = 0; }
              if (activeHtmlFade) { clearInterval(activeHtmlFade); activeHtmlFade = 0; }
            }
          });
        }
        const fadeStartMs = Math.max(20, p.fadeAt * 1000);
        const durMs = Math.max(fadeStartMs + 40, p.dur * 1000);
        activeHtmlTimer = setTimeout(() => {
          const steps = 6;
          let step = 0;
          const stepMs = Math.max(15, (durMs - fadeStartMs) / steps);
          activeHtmlFade = setInterval(() => {
            step++;
            if (activeHtml !== el) { clearInterval(activeHtmlFade); activeHtmlFade = 0; return; }
            el.volume = Math.max(0, peak * (1 - step / steps));
            if (step >= steps) {
              clearInterval(activeHtmlFade);
              activeHtmlFade = 0;
              try { el.pause(); } catch (_) {}
              activeHtml = null;
            }
          }, stepMs);
        }, fadeStartMs);
      };
      if (el.readyState >= 1) {
        seekAndPlay();
      } else {
        activeHtmlMeta = { el, fn: seekAndPlay };
        el.addEventListener('loadedmetadata', seekAndPlay, { once: true });
        try { if (el.readyState === 0 && el.networkState !== 2) el.load(); } catch (_) {}
      }
    } catch (_) {}
  };
  const playSfx = (kind, perf = false) => {
    if (!sfxEnabled()) return;
    const vol = sfxVol();
    if (vol <= 0.001) return;
    fetchSfx();
    const p = getSfxParams(kind, perf);
    const ctx = getCtx(true);
    if (ctx && ctx.state === 'suspended') {
      try { ctx.resume().then(() => decodeSfx()).catch(() => {}); } catch (_) {}
    }
    const buf = sfxBuf[kind];
    stopSfx();
    if (ctx && ctx.state === 'running' && buf) {
      try {
        const src = ctx.createBufferSource();
        const gain = ctx.createGain();
        src.buffer = buf;

        const maxAvail = Math.max(0.05, (buf.duration - p.offset) / p.rate);
        const playDur = Math.min(p.dur, maxAvail);
        const fadeStart = Math.min(p.fadeAt, Math.max(0.02, playDur - 0.08));
        const peakGain = vol * p.level;
        const now = ctx.currentTime;

        src.playbackRate.value = p.rate;
        gain.gain.setValueAtTime(peakGain, now);
        gain.gain.setValueAtTime(peakGain, now + fadeStart);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + playDur);

        src.connect(gain).connect(ctx.destination);
        const entry = { src, gain, ctx };
        activeSfx = entry;
        src.onended = () => { if (activeSfx === entry) activeSfx = null; };
        src.start(now, p.offset);
        src.stop(now + playDur + 0.02);
        return;
      } catch (_) {}
    }
    if (!buf) decodeSfx();
    // Immediate HTMLAudio fallback so the very first boot/opening plays whenever allowed
    playHtmlFallback(kind, p, vol);
  };

  // Preload immediately (even before first gesture) and unlock Web Audio on first user interaction
  fetchSfx();
  getCtx(true);
  const onFirstGesture = () => unlockSfx();
  document.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true, once: true });
  document.addEventListener('keydown', onFirstGesture, { capture: true, passive: true, once: true });

  const isReduced = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const createEl = () => {
    const old = document.getElementById('tf-intro');
    if (old) old.remove();
    const el = document.createElement('div');
    el.id = 'tf-intro';
    el.className = 'tf-intro is-pre';
    el.setAttribute('role', 'presentation');
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML =
      '<div class="tfi-door" aria-hidden="true"></div>' +
      '<div class="tfi-content" data-notr>' +
        '<div class="tfi-word">Toon<span>Forge</span></div>' +
        '<div class="tfi-track" aria-hidden="true"><div class="tfi-fill"></div></div>' +
        '<div class="tfi-meta">' +
          '<span class="tfi-status"></span>' +
          '<span class="tfi-pct">0%</span>' +
        '</div>' +
      '</div>';
    document.body.appendChild(el);
    return el;
  };
  const setProgress = (el, p, label, file) => {
    if (!el || !el.isConnected) return;
    const clamped = Math.max(0.02, Math.min(1, Number(p) || 0.02));
    el.style.setProperty('--tfi-p', clamped.toFixed(3));
    const pct = Math.round(clamped * 100);
    const pctEl = el.querySelector('.tfi-pct');
    if (pctEl && el._lastPct !== pct) {
      el._lastPct = pct;
      pctEl.textContent = pct + '%';
    }
    if (label !== undefined || file !== undefined) {
      const statusEl = el.querySelector('.tfi-status');
      const lbl = label !== undefined ? (typeof tr === 'function' ? tr(label) : label) : (el._lastLbl || '');
      const fl = file !== undefined ? String(file) : (el._lastFile || '');
      if (statusEl && (lbl !== el._lastLbl || fl !== el._lastFile)) {
        el._lastLbl = lbl;
        el._lastFile = fl;
        statusEl.innerHTML = `${esc(lbl)}${fl ? ` <b class="tfi-file">${esc(fl)}</b>` : ''}`;
      }
    }
  };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const withTimeout = (p, ms) => Promise.race([Promise.resolve(p).catch(() => {}), wait(ms)]);
  const waitFrames = (n = 2) => new Promise(resolve => {
    let left = Math.max(1, n | 0);
    const step = () => { if (--left <= 0) resolve(); else requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
  const waitImages = (root, timeoutMs = 450, maxCount = 0) => {
    if (!root || !root.querySelectorAll) return Promise.resolve();
    let imgs = [...root.querySelectorAll('img')].filter(img => !!img.getAttribute('src'));
    if (maxCount > 0 && imgs.length > maxCount) imgs = imgs.slice(0, maxCount);
    if (!imgs.length) return Promise.resolve();
    return withTimeout(Promise.all(imgs.map(img => new Promise(res => {
      if (img.complete) {
        if (typeof img.decode === 'function') img.decode().then(res, res);
        else res();
        return;
      }
      const done = () => {
        img.removeEventListener('load', done);
        img.removeEventListener('error', done);
        if (typeof img.decode === 'function') img.decode().then(res, res);
        else res();
      };
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    }))), timeoutMs);
  };
  const waitFonts = (timeoutMs = 800) => (
    document.fonts && document.fonts.ready ? withTimeout(document.fonts.ready, timeoutMs) : Promise.resolve()
  );
  const waitLoad = (timeoutMs = 2500) => {
    if (document.readyState === 'complete') return Promise.resolve();
    return withTimeout(new Promise(res => addEventListener('load', res, { once: true })), timeoutMs);
  };
  const waitEditorReady = async () => {
    const ws = document.getElementById('workspace');
    if (ws) void ws.offsetWidth;
    try { if (typeof window.invalidateStageRect === 'function') window.invalidateStageRect(); } catch (_) {}
    try { if (typeof fit === 'function') fit(); } catch (_) {}
    try { if (typeof applyZ === 'function') applyZ(); } catch (_) {}
    try { if (typeof thumbs === 'function') thumbs(); } catch (_) {}
    try { if (typeof draw === 'function') draw(true); } catch (_) {}
    await waitImages(document.getElementById('workspace'), 500, 10);
    await waitFrames(1);
  };
  const waitHubReady = async () => {
    const hub = document.getElementById('hub');
    await waitImages(hub, 450, 8);
    await waitFrames(1);
  };
  const openEl = async (el, mySeq, opts = {}) => {
    if (!el || !el.isConnected || mySeq !== seq || el._opened) return;
    el._opened = true;
    const perf = !!(typeof cfg === 'object' && cfg && cfg.perfMode);
    if (!opts.immediate) {
      const elapsed = performance.now() - (el._closedAt || performance.now());
      const minDwell = perf ? 0 : 16;
      if (elapsed < minDwell) await wait(minDwell - elapsed);
      if (!el.isConnected || mySeq !== seq) return;
      setProgress(el, 1, opts.label || 'Ready', opts.file !== undefined ? opts.file : el._lastFile);
      await waitFrames(1);
      if (!el.isConnected || mySeq !== seq) return;
    }
    el.classList.remove('is-pre', 'is-enter');
    const doorEl = el.querySelector('.tfi-door');
    el.classList.add('is-exit');
    playSfx('open', perf);
    const exitMs = perf ? 260 : 510;
    const finish = () => {
      if (el.parentNode) el.remove();
      if (active && active.el === el) active = null;
    };
    if (doorEl) {
      doorEl.addEventListener('animationend', e => {
        if (e.target === doorEl && e.animationName === 'tfiDoorBoingUp') finish();
      });
    }
    setTimeout(finish, exitMs);
  };

  return {
    setProgress,
    playSfx,
    unlockSfx,
    waitFrames,
    waitImages,
    waitFonts,
    waitLoad,
    waitEditorReady,
    waitHubReady,
    async close(label = 'Reading file...', file = '') {
      const mySeq = ++seq;
      if (isReduced()) {
        const old = document.getElementById('tf-intro');
        if (old) old.remove();
        active = null;
        return { progress() {}, async open() {} };
      }
      const el = createEl();
      const perf = !!(typeof cfg === 'object' && cfg && cfg.perfMode);
      el._closedAt = performance.now();
      el._opened = false;
      active = { el, seq: mySeq };
      setProgress(el, 0.06, label, file);
      void el.offsetHeight;
      // Wait one paint frame so is-pre (-106%) commits before starting tfiDoorSlam
      await waitFrames(1);
      if (!el.isConnected || mySeq !== seq) {
        return { progress() {}, async open() {} };
      }
      el.classList.remove('is-pre');
      el.classList.add('is-enter');
      playSfx('close', perf);
      await wait(perf ? 190 : 350);
      if (el.isConnected && mySeq === seq && !el._opened) {
        el._closedAt = performance.now();
      }
      return {
        progress: (p, l, f) => { if (mySeq === seq) setProgress(el, p, l, f); },
        open: (opts) => openEl(el, mySeq, opts),
      };
    },
    progress(p, label, file) {
      if (active && active.el) setProgress(active.el, p, label, file);
    },
    async open(opts) {
      if (active) await openEl(active.el, active.seq, opts);
    },
  };
})();
window.TFDoor = TFDoor;

function createFunPhraseRotator(intervalMs = 2400, onChange = null) {
  const pool = pickShuffledPhrases();
  let idx = 0;
  const pick = () => (typeof tr === 'function' ? tr(pool[idx % pool.length]) : pool[idx % pool.length]);
  let curPhrase = pick();
  if (typeof onChange === 'function') onChange(curPhrase);
  const timer = setInterval(() => {
    idx++;
    curPhrase = pick();
    if (typeof onChange === 'function') onChange(curPhrase);
  }, Math.max(1200, intervalMs));
  return {
    current: () => curPhrase,
    stop: () => clearInterval(timer),
  };
}
window.createFunPhraseRotator = createFunPhraseRotator;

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

function getActiveSelFolder() {
  if (!selFolderId || layers[sel]) return null;
  return lfolders.find(f => f.id === selFolderId && f.vis !== 0) || null;
}
function isCurrentKeyframe() {
  const l = layers[sel];
  if (l) return !!(l.f && l.f[cur] && !l.f[cur].nk);
  const fld = getActiveSelFolder();
  if (fld) {
    if (!folderHasXform(fld)) return cur === 0;
    return !!(fld.f[cur] && !fld.f[cur].nk);
  }
  return false;
}
function syncSelBar() {
  const bar = $('#selbar');
  if (!bar) return;
  const l = layers[sel];
  const fld = getActiveSelFolder();
  const seling = !!(window.__SMM_SEL && window.__SMM_SEL.active);
  const camOn = !!(window.CAM && window.CAM.on);
  const drawOn = !!(window.__TF_DRAW && window.__TF_DRAW.active);
  const activeLayer = !!(l && l.vis && !isLayerFolderHidden(l) && pose(l).v !== 0);
  const activeFolder = !!fld;
  if ((!activeLayer && !activeFolder) || (activeLayer && (l.lk || l.isNull)) || (activeFolder && fld.lk)) pivotMode = false;
  const show = !!((activeLayer || activeFolder) && !playing && !(drag && drag.moved) && !pin && !seling && !camOn && !drawOn && !window.__SMM_VM);
  bar.classList.toggle('off', !show);
  if (!show) return;
  const lk = activeFolder ? !!fld.lk : !!l.lk;
  ['#sb-fliph', '#sb-flipv', '#sb-adj', '#sb-del'].forEach(q => {
    const el = $(q);
    if (el) el.hidden = lk;
  });
  const warpB = $('#sb-warp');
  if (warpB) warpB.hidden = lk || activeFolder || !!(l && l.isNull);
  const txtB = $('#sb-edit-txt');
  if (txtB) txtB.hidden = lk || activeFolder || !(l && l.textMeta);
  const pivB = $('#sb-piv');
  if (pivB) {
    pivB.hidden = lk || !!(l && l.isNull);
    pivB.classList.toggle('on', !!pivotMode);
    pivB.setAttribute('aria-pressed', pivotMode ? 'true' : 'false');
  }
  const slowB = $('#sb-slow');
  if (slowB) {
    slowB.hidden = lk || !!(l && l.isNull);
    slowB.classList.toggle('on', !!slowMoveMode);
    slowB.setAttribute('aria-pressed', slowMoveMode ? 'true' : 'false');
  }
  const mpB = $('#sb-mp');
  if (mpB) mpB.hidden = lk || !!(l && l.isNull);
  const ul = $('#sb-unlock');
  if (ul) ul.hidden = !lk;
}
window.syncSelBar = syncSelBar;

// Viewport fit, zoom & crisp HiDPI tool overlay (#uiov)
const uiov = $('#uiov');
const uix = uiov ? uiov.getContext('2d') : null;
const DK = matchMedia('(min-width: 1024px)');
let _stageRect = null;
let _stageMapCache = null;
let _stageMapKey = '';
let _ovRaf = 0;
function invalidateStageRect() { _stageRect = null; _stageMapKey = ''; }
window.invalidateStageRect = invalidateStageRect;
function getStageRect() {
  if (!_stageRect || _stageRect.width < 1 || _stageRect.height < 1) {
    const r = stage.getBoundingClientRect();
    _stageRect = { left: r.left, top: r.top, width: r.width, height: r.height };
    _stageMapKey = '';
  }
  return _stageRect;
}
addEventListener('resize', invalidateStageRect, { passive: true });
addEventListener('scroll', invalidateStageRect, { passive: true });
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', invalidateStageRect, { passive: true });
  window.visualViewport.addEventListener('scroll', invalidateStageRect, { passive: true });
}
function getStageMap() {
  const sr = getStageRect();
  const sc = Math.max(0.01, baseScale * (Z.z || 1));
  const mir = stage.classList.contains('mirror-view') ? -1 : 1;
  const rot = Z.r || 0;
  const key = `${sr.left}|${sr.top}|${sr.width}|${sr.height}|${sc}|${mir}|${rot}|${Z.x}|${Z.y}|${W}|${H}`;
  if (_stageMapCache && _stageMapKey === key) return _stageMapCache;
  const cx0 = sr.width / 2 + mir * Z.x;
  const cy0 = sr.height / 2 + Z.y;
  const m = new DOMMatrix()
    .translate(cx0, cy0)
    .scale(mir, 1)
    .rotate(rot)
    .scale(sc, sc)
    .translate(-W / 2, -H / 2);
  let inv = null;
  try { inv = m.inverse(); } catch (_) { inv = new DOMMatrix(); }
  const ox = cx0 - (W * sc) / 2;
  const oy = cy0 - (H * sc) / 2;
  _stageMapKey = key;
  _stageMapCache = {
    sl: sr.left, st: sr.top,
    sw: Math.max(1, Math.round(sr.width)),
    sh: Math.max(1, Math.round(sr.height)),
    sx: sc, sy: sc, ox, oy, rot, mir, m, inv,
    c2s: (x, y) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f],
    s2c: (x, y) => [inv.a * x + inv.c * y + inv.e, inv.b * x + inv.d * y + inv.f],
  };
  return _stageMapCache;
}
function getGroupBounds(fld, t = t0()) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  layers.forEach(l => {
    if (!l || l.folderId !== fld.id || !syms[l.s] || !l.vis || pose(l, t).v === 0) return;
    const s = syms[l.s], m = layerMat(l, t);
    [[0, 0], [s.w, 0], [s.w, s.h], [0, s.h]].forEach(([px, py]) => {
      const q = m.transformPoint(new DOMPoint(px, py));
      if (q.x < x0) x0 = q.x; if (q.x > x1) x1 = q.x;
      if (q.y < y0) y0 = q.y; if (q.y > y1) y1 = q.y;
    });
  });
  return x1 >= x0 ? { x0, y0, x1, y1 } : null;
}
function getFolderLocalBounds(fld, t = t0()) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const invF = folderHasXformChain(fld) ? (() => { try { return folderMat(fld, t).inverse(); } catch (_) { return new DOMMatrix(); } })() : new DOMMatrix();
  const treeIds = getFolderTreeIds(fld.id);
  layers.forEach(l => {
    if (!l || !l.folderId || !treeIds.has(l.folderId) || !syms[l.s] || !l.vis || pose(l, t).v === 0) return;
    const s = syms[l.s], m = invF.multiply(layerMat(l, t));
    [[0, 0], [s.w, 0], [s.w, s.h], [0, s.h]].forEach(([px, py]) => {
      const q = m.transformPoint(new DOMPoint(px, py));
      if (q.x < x0) x0 = q.x; if (q.x > x1) x1 = q.x;
      if (q.y < y0) y0 = q.y; if (q.y > y1) y1 = q.y;
    });
  });
  return x1 >= x0 ? { x0, y0, x1, y1 } : null;
}
function getFolderHandles(fld, t, map) {
  const lb = getFolderLocalBounds(fld, t);
  if (!lb) return null;
  const fm = folderMat(fld, t);
  const wP = (x, y) => fm.transformPoint(new DOMPoint(x, y));
  const cornersW = [wP(lb.x0, lb.y0), wP(lb.x1, lb.y0), wP(lb.x1, lb.y1), wP(lb.x0, lb.y1)];
  const topW = wP((lb.x0 + lb.x1) / 2, lb.y0);
  const ctrW = wP((lb.x0 + lb.x1) / 2, (lb.y0 + lb.y1) / 2);
  const d = Math.hypot(topW.x - ctrW.x, topW.y - ctrW.y) || 1;
  const rk = ks() * 34 / d;
  const rotW = new DOMPoint(topW.x + (topW.x - ctrW.x) * rk, topW.y + (topW.y - ctrW.y) * rk);
  const cornersS = cornersW.map(p => map ? map.c2s(p.x, p.y) : [p.x, p.y]);
  const topS = map ? map.c2s(topW.x, topW.y) : [topW.x, topW.y];
  const rotS = map ? map.c2s(rotW.x, rotW.y) : [rotW.x, rotW.y];
  const ctrS = map ? map.c2s(ctrW.x, ctrW.y) : [ctrW.x, ctrW.y];
  const handles = { tl: cornersS[0], tr: cornersS[1], br: cornersS[2], bl: cornersS[3], rot: rotS };
  return { lb, fm, cornersW, cornersS, topS, rotS, ctrW, ctrS, handles };
}
function pointInQuadS(px, py, q) {
  if (!q || q.length < 4) return false;
  let pos = 0, neg = 0;
  for (let i = 0; i < 4; i++) {
    const a = q[i], b = q[(i + 1) % 4];
    const cr = (b[0] - a[0]) * (py - a[1]) - (b[1] - a[1]) * (px - a[0]);
    if (cr > 0) pos++;
    else if (cr < 0) neg++;
  }
  return !(pos && neg);
}
function scheduleOverlay() {
  if (_ovRaf) return;
  _ovRaf = requestAnimationFrame(() => {
    _ovRaf = 0;
    drawOverlay();
  });
}
function drawOverlay() {
  if (_ovRaf) { cancelAnimationFrame(_ovRaf); _ovRaf = 0; }
  if (!uiov || !uix) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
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
  // Null object markers on stage when not playing
  if (!playing && !window.__SMM_VM) {
    layers.forEach((nl, ni) => {
      if (!nl || !nl.isNull || !nl.vis || isLayerFolderHidden(nl)) return;
      const s = syms[nl.s];
      if (!s) return;
      const p = layerMat(nl, t0()).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
      const [sx, sy] = map.c2s(p.x, p.y);
      uix.save();
      uix.strokeStyle = ni === sel ? (cfg.c1 || PAL.c1) : '#22b8a6';
      uix.lineWidth = ni === sel ? 2 : 1.5;
      uix.setLineDash([3, 3]);
      uix.strokeRect(sx - 12, sy - 12, 24, 24);
      uix.setLineDash([]);
      uix.beginPath();
      uix.moveTo(sx - 18, sy); uix.lineTo(sx + 18, sy);
      uix.moveTo(sx, sy - 18); uix.lineTo(sx, sy + 18);
      uix.stroke();
      uix.restore();
    });
  }
  const seling = !!(window.__SMM_SEL && window.__SMM_SEL.active);
  const camOn = !!(window.CAM && window.CAM.on);
  const drawOn = !!(window.__TF_DRAW && window.__TF_DRAW.active);
  const l = layers[sel];
  if (selFolderId && !playing && !seling && !camOn && !drawOn && !window.__SMM_VM) {
    const fld = lfolders.find(f => f.id === selFolderId);
    if (fld) {
      const fh = getFolderHandles(fld, t0(), map);
      if (fh) {
        const acc = cfg.c3 || '#22b8a6';
        uix.save();
        uix.strokeStyle = 'rgba(0,0,0,0.65)';
        uix.lineWidth = 3.2;
        uix.beginPath();
        fh.cornersS.forEach(([x, y], i) => { if (i) uix.lineTo(x, y); else uix.moveTo(x, y); });
        uix.closePath(); uix.stroke();
        uix.strokeStyle = acc;
        uix.lineWidth = 1.8;
        uix.setLineDash([7, 4]);
        uix.stroke();
        uix.setLineDash([]);
        if (!fld.lk) {
          // Rotation stem & knob
          uix.beginPath();
          uix.moveTo(fh.topS[0], fh.topS[1]);
          uix.lineTo(fh.rotS[0], fh.rotS[1]);
          uix.lineWidth = 3; uix.strokeStyle = 'rgba(0,0,0,0.75)'; uix.stroke();
          uix.lineWidth = 1.8; uix.strokeStyle = acc; uix.stroke();
          uix.beginPath(); uix.arc(fh.rotS[0], fh.rotS[1], 7, 0, Math.PI * 2);
          uix.fillStyle = acc; uix.fill(); uix.lineWidth = 1.6; uix.strokeStyle = 'rgba(0,0,0,0.85)'; uix.stroke();
          // Corner scale handles
          ['tl', 'tr', 'br', 'bl'].forEach(k => {
            const [hx, hy] = fh.handles[k];
            uix.beginPath(); uix.rect(hx - 6, hy - 6, 12, 12);
            uix.fillStyle = acc; uix.fill(); uix.lineWidth = 1.6; uix.strokeStyle = 'rgba(0,0,0,0.85)'; uix.stroke();
          });
        }
        // Folder pivot marker (draggable crosshair in Pivot mode)
        const fp0 = folderHasXform(fld) ? folderPose(fld, t0()) : null;
        const pivW = fp0 ? new DOMPoint(fp0.x, fp0.y) : fh.ctrW;
        const [ppx, ppy] = map.c2s(pivW.x, pivW.y);
        const pivActive = pivotMode || !!(drag && drag.id === '__grp' && drag.mode === 'piv');
        if (Math.hypot(ppx - fh.ctrS[0], ppy - fh.ctrS[1]) > 8) {
          uix.beginPath();
          uix.setLineDash([3, 3]);
          uix.moveTo(fh.ctrS[0], fh.ctrS[1]);
          uix.lineTo(ppx, ppy);
          uix.lineWidth = 1.2;
          uix.strokeStyle = 'rgba(255,255,255,0.55)';
          uix.stroke();
          uix.setLineDash([]);
        }
        if (pivActive) {
          const r = 8.5;
          uix.beginPath(); uix.arc(ppx, ppy, r, 0, Math.PI * 2);
          uix.lineWidth = 5.2; uix.strokeStyle = 'rgba(0,0,0,0.88)'; uix.stroke();
          uix.lineWidth = 2.6; uix.strokeStyle = acc; uix.stroke();
          uix.beginPath();
          uix.moveTo(ppx - r - 10, ppy); uix.lineTo(ppx - r - 3, ppy);
          uix.moveTo(ppx + r + 3, ppy); uix.lineTo(ppx + r + 10, ppy);
          uix.moveTo(ppx, ppy - r - 10); uix.lineTo(ppx, ppy - r - 3);
          uix.moveTo(ppx, ppy + r + 3); uix.lineTo(ppx, ppy + r + 10);
          uix.lineWidth = 2.8; uix.strokeStyle = 'rgba(0,0,0,0.82)'; uix.stroke();
          uix.lineWidth = 1.6; uix.strokeStyle = acc; uix.stroke();
        } else {
          uix.beginPath(); uix.arc(ppx, ppy, 5, 0, Math.PI * 2);
          uix.fillStyle = '#ffffff'; uix.fill(); uix.lineWidth = 2; uix.strokeStyle = 'rgba(0,0,0,0.85)'; uix.stroke();
          uix.beginPath(); uix.arc(ppx, ppy, 2, 0, Math.PI * 2);
          uix.fillStyle = acc; uix.fill();
        }
        uix.restore();
      }
    }
  } else if (l && !l.isNull && !playing && !seling && !camOn && !drawOn && !window.__SMM_VM) {
    drawHandles(uix, l, map);
  }
  if (seling && !playing && typeof window.__SMM_SEL.drawOv === 'function') {
    window.__SMM_SEL.drawOv(uix, map.c2s, map);
  }
  if (camOn && !playing && window.__SMM_CAM && typeof window.__SMM_CAM.drawOv === 'function') {
    window.__SMM_CAM.drawOv(uix, map.c2s, map);
  }
  if (window.__TF_DRAW && typeof window.__TF_DRAW.drawOv === 'function' && !playing) {
    window.__TF_DRAW.drawOv(uix, map.c2s, map);
  }
  if (window.TFKF && typeof window.TFKF.drawOv === 'function' && !playing) {
    window.TFKF.drawOv(uix, map.c2s, map);
  }
  if (window.TFMotionPoints && typeof window.TFMotionPoints.drawOv === 'function' && !playing && !window.__SMM_VM) {
    window.TFMotionPoints.drawOv(uix, map.c2s, map);
  }
}
window.__SMM_SYNC_OV = scheduleOverlay;

function fit() {
  invalidateStageRect();
  const sw = stage.clientWidth || 320;
  const sh = stage.clientHeight || 240;
  const isCompactLand = sw > sh && window.innerHeight <= 600;
  const drawOn = !!(window.__TF_DRAW && window.__TF_DRAW.active);
  let padX = isCompactLand ? (drawOn ? 96 : 56) : (sw < 640 ? 14 : 42);
  if (!isCompactLand && sw < sh && drawOn && cfg.drawMode !== 0) padX = Math.max(padX, 54);
  let padY = isCompactLand ? 16 : (sh < 440 ? 82 : 94);
  if (cfg.animMethod === 'kf' && !drawOn) { padX = isCompactLand ? 18 : 12; padY = 12; }
  if (playing) { padX = 0; padY = 0; }
  baseScale = Math.max(0.05, Math.min(Math.max(24, sw - padX) / Math.max(1, W), Math.max(24, sh - padY) / Math.max(1, H)));
  cv.style.width = (W * baseScale) + 'px';
  cv.style.height = (H * baseScale) + 'px';
  if (window.__TF_DRAW && typeof window.__TF_DRAW.syncDrov === 'function') window.__TF_DRAW.syncDrov();
  scheduleOverlay();
}
let _roRaf = 0;
new ResizeObserver(() => {
  invalidateStageRect();
  if (document.body.classList.contains('hub-open')) return;
  if (_roRaf) return;
  _roRaf = requestAnimationFrame(() => {
    _roRaf = 0;
    if (document.body.classList.contains('hub-open')) return;
    fit();
    draw(true);
  });
}).observe(stage);
DK.addEventListener('change', () => {
  if (!DK.matches) {
    symOpen = false;
    inspOpen = false;
    syncPanels();
  }
  fit();
  draw(true);
});

const _drovEl = $('#drov');
const clampZ = z => Math.min(32, Math.max(0.1, isFinite(z) ? z : 1));
window.clampZ = clampZ;
let _lastAppliedRot = 0;
let _rotRepaintT = 0;
function applyZ() {
  if (!isFinite(Z.x)) Z.x = 0;
  if (!isFinite(Z.y)) Z.y = 0;
  Z.z = clampZ(Z.z);
  const r = isFinite(Z.r) ? Z.r : 0;
  Z.r = r;
  const tf = `translate3d(${Z.x}px,${Z.y}px,0) rotate(${r}deg) scale(${Z.z})`;
  cv.style.transform = tf;
  if (cv.style.transformOrigin !== 'center center') cv.style.transformOrigin = 'center center';
  if (_drovEl) {
    _drovEl.style.transform = tf;
    if (_drovEl.style.transformOrigin !== 'center center') _drovEl.style.transformOrigin = 'center center';
  }
  const zp = $('#zpct');
  const zrot = $('#zrot');
  const zTxt = Math.round(Z.z * 100) + '%';
  if (zp) zp.textContent = zTxt;
  if (zrot) {
    const hasRot = Math.abs(r) >= 0.5;
    zrot.hidden = !hasRot;
    if (hasRot) zrot.textContent = `↺ ${Math.round(r)}°`;
  }
  status();
  scheduleOverlay();
  if (Math.abs(r - _lastAppliedRot) > 0.05) {
    _lastAppliedRot = r;
    clearTimeout(_rotRepaintT);
    _rotRepaintT = setTimeout(() => { if (!playing) draw(true); }, 110);
  }
  if (cfg.grid || cfg.inf) {
    clearTimeout(_gridRedrawT);
    _gridRedrawT = setTimeout(() => { if (!playing) draw(true); }, 90);
  }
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
function moveLayerPivotDelta(l, f, s, o0, wdx, wdy) {
  if (!l || !f || !s || !o0) return;
  const [x0, y0] = lc(l, 0, 0);
  const [x1, y1] = lc(l, wdx, wdy);
  const nx = o0.x + (x1 - x0);
  const ny = o0.y + (y1 - y0);
  try {
    const q = mat(o0, s).inverse().transformPoint(new DOMPoint(nx, ny));
    setAnchor(f, s, q.x / Math.max(1, s.w), q.y / Math.max(1, s.h), o0);
  } catch (_) {}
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
function folderHasXform(fld) {
  return !!(fld && Array.isArray(fld.f) && fld.f.length > 0);
}
function ensureFolderFrames(fld) {
  if (!fld) return [];
  if (!Array.isArray(fld.f)) fld.f = [];
  if (!fld.f.length) {
    // Initialize origin at the visual center of children so rotation/scale feels natural
    let ox = W / 2, oy = H / 2;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    layers.forEach(l => {
      if (!l || l.folderId !== fld.id || !syms[l.s] || !l.vis) return;
      const s = syms[l.s], m = layerMat(l, t0());
      [[0, 0], [s.w, 0], [s.w, s.h], [0, s.h]].forEach(([px, py]) => {
        const q = m.transformPoint(new DOMPoint(px, py));
        if (q.x < x0) x0 = q.x; if (q.x > x1) x1 = q.x;
        if (q.y < y0) y0 = q.y; if (q.y > y1) y1 = q.y;
      });
    });
    if (x1 >= x0) { ox = (x0 + x1) / 2; oy = (y0 + y1) / 2; }
    fld.ox = ox;
    fld.oy = oy;
  }
  const fbf = typeof isFbfMode === 'function' ? isFbfMode() : (cfg.animMethod !== 'kf');
  const ox = isFinite(fld.ox) ? fld.ox : W / 2;
  const oy = isFinite(fld.oy) ? fld.oy : H / 2;
  while (fld.f.length < frames) {
    const first = fld.f.length === 0;
    const base = first
      ? { x: ox, y: oy, ox, oy, r: 0, sx: 100, sy: 100, kx: 0, ky: 0, op: 100 }
      : { ...fld.f[fld.f.length - 1], ...(fbf ? {} : { nk: true }) };
    if (fbf) delete base.nk;
    fld.f.push(base);
  }
  return fld.f;
}
function folderPose(fld, t = t0()) {
  const ox = fld && isFinite(fld.ox) ? fld.ox : W / 2;
  const oy = fld && isFinite(fld.oy) ? fld.oy : H / 2;
  const def = { x: ox, y: oy, ox, oy, r: 0, sx: 100, sy: 100, kx: 0, ky: 0, op: 100 };
  if (!folderHasXform(fld)) return def;
  const fake = { f: fld.f, len: fld.f.length, orientPath: !!fld.orientPath, orientOff: fld.orientOff || 0 };
  const p = pose0(fake, t);
  const pox = isFinite(p.ox) ? p.ox : ox;
  const poy = isFinite(p.oy) ? p.oy : oy;
  return {
    x: isFinite(p.x) ? p.x : pox,
    y: isFinite(p.y) ? p.y : poy,
    ox: pox,
    oy: poy,
    r: isFinite(p.r) ? p.r : 0,
    sx: isFinite(p.sx) ? p.sx : 100,
    sy: isFinite(p.sy) ? p.sy : 100,
    kx: isFinite(p.kx) ? p.kx : 0,
    ky: isFinite(p.ky) ? p.ky : 0,
    op: isFinite(p.op) ? p.op : 100,
    tw: p.tw,
  };
}
function folderMat(fld, t = t0(), seen = null) {
  if (!fld) return new DOMMatrix();
  const s = seen || new Set();
  if (s.has(fld.id)) return new DOMMatrix();
  s.add(fld.id);
  let m = new DOMMatrix();
  if (folderHasXform(fld)) {
    const fp0 = folderPose(fld, t);
    const tn = a => Math.tan(Math.max(-80, Math.min(80, a || 0)) * Math.PI / 180);
    m = new DOMMatrix()
      .translate(fp0.x, fp0.y)
      .rotate(fp0.r)
      .multiply(new DOMMatrix([1, tn(fp0.ky), tn(fp0.kx), 1, 0, 0]))
      .scale(fp0.sx / 100, fp0.sy / 100)
      .translate(-fp0.ox, -fp0.oy);
  }
  if (fld.parentId) {
    const par = lfolders.find(q => q.id === fld.parentId);
    if (par && !s.has(par.id)) m = folderMat(par, t, s).multiply(m);
  }
  return m;
}
function setFolderPivot(fld, wx, wy) {
  if (!fld || !isFinite(wx) || !isFinite(wy)) return;
  ensureFolderFrames(fld);
  const fm = folderMat(fld, t0());
  let q;
  try { q = fm.inverse().transformPoint(new DOMPoint(wx, wy)); } catch (_) { return; }
  if (!isFinite(q.x) || !isFinite(q.y)) return;
  const fk0 = fld.f[cur];
  if (!fk0) return;
  delete fk0.nk;
  fk0.ox = R2(q.x);
  fk0.oy = R2(q.y);
  fk0.x = R2(wx);
  fk0.y = R2(wy);
  fld.ox = fk0.ox;
  fld.oy = fk0.oy;
}
function centerFolderPivot(fld) {
  if (!fld) return;
  const lb = getFolderLocalBounds(fld, t0());
  if (!lb) return;
  const fm = folderMat(fld, t0());
  const cW = fm.transformPoint(new DOMPoint((lb.x0 + lb.x1) / 2, (lb.y0 + lb.y1) / 2));
  setFolderPivot(fld, cW.x, cW.y);
}
function folderFlip(axis) {
  const fld = getActiveSelFolder();
  if (!fld) return false;
  if (fld.lk) { toast('This folder is locked'); return true; }
  stopPlay();
  snap();
  ensureFolderFrames(fld);
  const fk0 = fld.f[cur];
  if (fk0) {
    delete fk0.nk;
    const k = axis === 'x' ? 'sx' : 'sy';
    fk0[k] = -(fk0[k] == null ? 100 : fk0[k]);
  }
  draw();
  sync();
  return true;
}
function layerMat(l, t, seen = new Set()) {
  const s = syms[l.s];
  if (!s) return new DOMMatrix();
  const te = window.TFFX ? window.TFFX.getEffectiveTime(l, t) : t;
  const f0 = pose(l, te);
  let f = f0;
  if (window.TFFX && Array.isArray(l.effects) && l.effects.length) {
    const pm = window.TFFX.evalPoseMods(l, t, fps, frames);
    if (pm.dx || pm.dy || pm.dr || pm.dsx !== 1 || pm.dsy !== 1) {
      f = { ...f0, x: f0.x + pm.dx, y: f0.y + pm.dy, r: f0.r + pm.dr, sx: f0.sx * pm.dsx, sy: f0.sy * pm.dsy };
    }
  }
  let m = mat(f, s);
  const fld = l.folderId ? getFolderById(l.folderId) : null;
  if (fld && !f.pv && folderHasXformChain(fld)) m = folderMat(fld, t).multiply(m);
  if (!f.pv || seen.has(l.id)) return m;
  const par = layers.find(q => q.id === f.pv);
  if (!par || !syms[par.s]) return m;
  seen.add(l.id);
  const ps = syms[par.s], pm = layerMat(par, t, seen);
  return pm.translate(ps.w / 2, ps.h / 2).multiply(m);
}
const lc = (l, x, y) => {
  const pv = pose(l).pv;
  if (!pv) {
    const fld = l.folderId ? getFolderById(l.folderId) : null;
    if (!fld || !folderHasXformChain(fld)) return [x, y];
    try { const p = folderMat(fld, t0()).inverse().transformPoint(new DOMPoint(x, y)); return [p.x, p.y]; }
    catch (_) { return [x, y]; }
  }
  const par = layers.find(q => q.id === pv);
  if (!par || !syms[par.s]) return [x, y];
  const ps = syms[par.s];
  const p = layerMat(par, t0()).translate(ps.w / 2, ps.h / 2).inverse().transformPoint(new DOMPoint(x, y));
  return [p.x, p.y];
};
const hasFx = f => fxd(f, 'op') !== 100 || fxd(f, 'sat') !== 0 || fxd(f, 'lum') !== 0 || fxd(f, 'hue') !== 0 || fxd(f, 'tint') !== 0 || fxd(f, 'ow') !== 0 || fxd(f, 'gb') !== 0;
const hasColorFx = f => !!(f.p || fxd(f, 'sat') !== 0 || fxd(f, 'lum') !== 0 || fxd(f, 'hue') !== 0 || fxd(f, 'tint') !== 0 || fxd(f, 'ow') !== 0 || fxd(f, 'gb') !== 0);
const fxMap = new WeakMap();
window.__TF_DIRTY_CANVAS = c => { if (c) { c._dirty = 1; c._dataUrl = ''; c._rev = (c._rev || 0) + 1; fxMap.delete(c); } };
function makeMiniSymThumb(c) {
  if (!c || !c.width || !c.height) return '';
  try {
    const k = Math.min(96 / c.width, 96 / c.height, 1);
    const tw = Math.max(1, Math.round(c.width * k)), th = Math.max(1, Math.round(c.height * k));
    const t = document.createElement('canvas');
    t.width = tw; t.height = th;
    t.getContext('2d').drawImage(c, 0, 0, tw, th);
    return t.toDataURL('image/png');
  } catch (_) {
    return '';
  }
}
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
const getFolderById = id => (id ? lfolders.find(x => x.id === id) || null : null);
const getLayerFolder = l => (l && l.folderId ? getFolderById(l.folderId) : null);
function getFolderAncestors(id) {
  const out = [];
  const seen = new Set();
  let curId = id;
  while (curId && !seen.has(curId)) {
    seen.add(curId);
    const f = getFolderById(curId);
    if (!f) break;
    if (f.parentId && !seen.has(f.parentId)) {
      const p = getFolderById(f.parentId);
      if (p) out.push(p);
      curId = f.parentId;
    } else break;
  }
  return out;
}
function folderHasXformChain(fld) {
  if (!fld) return false;
  if (folderHasXform(fld)) return true;
  return getFolderAncestors(fld.id).some(a => folderHasXform(a));
}
function isFolderDescendant(candId, ancId) {
  if (!candId || !ancId) return false;
  if (candId === ancId) return true;
  return getFolderAncestors(candId).some(a => a.id === ancId);
}
function getFolderDepth(id) {
  return getFolderAncestors(id).length;
}
function getFolderTreeIds(id) {
  const ids = new Set();
  if (!id || !getFolderById(id)) return ids;
  const stack = [id];
  while (stack.length) {
    const curId = stack.pop();
    if (ids.has(curId)) continue;
    ids.add(curId);
    lfolders.forEach(f => {
      if (f && f.parentId === curId && !ids.has(f.id)) stack.push(f.id);
    });
  }
  return ids;
}
const isLayerInFolderTree = (l, fid) => !!(l && l.folderId && fid && getFolderTreeIds(fid).has(l.folderId));
function getFolderChildren(parentId) {
  const pid = parentId || '';
  const validIds = new Set(lfolders.map(f => f.id));
  const fKids = lfolders.filter(f => {
    const fp = f.parentId && validIds.has(f.parentId) && f.parentId !== f.id ? f.parentId : '';
    return fp === pid;
  });
  const lKids = [];
  layers.forEach((l, i) => {
    if (!l) return;
    const lp = l.folderId && validIds.has(l.folderId) ? l.folderId : '';
    if (lp === pid) lKids.push({ kind: 'layer', item: l, idx: i, ord: l.order != null ? l.order : i });
  });
  const items = [
    ...fKids.map((f, fi0) => ({ kind: 'folder', item: f, ord: f.order != null ? f.order : (layers.length + fi0 + 1) })),
    ...lKids,
  ];
  // Higher order = higher in panel (drawn on top)
  items.sort((a, b) => (b.ord - a.ord) || (a.kind === 'folder' && b.kind !== 'folder' ? -1 : a.kind !== 'folder' && b.kind === 'folder' ? 1 : (b.idx ?? 0) - (a.idx ?? 0)));
  return items;
}
function nextSiblingOrder(parentId) {
  const kids = getFolderChildren(parentId);
  let mx = -1;
  kids.forEach(k => { if (isFinite(k.ord) && k.ord > mx) mx = k.ord; });
  return mx + 1;
}
function syncLayersZOrderFromTree() {
  const ordered = [];
  const visited = new Set();
  const walk = pid => {
    const kids = getFolderChildren(pid).reverse(); // bottom -> top
    kids.forEach(k => {
      if (k.kind === 'folder') walk(k.item.id);
      else if (k.item && !visited.has(k.item.id)) { visited.add(k.item.id); ordered.push(k.item); }
    });
  };
  walk('');
  layers.forEach(l => { if (l && !visited.has(l.id)) ordered.push(l); });
  if (ordered.length === layers.length) {
    const selId = layers[sel] ? layers[sel].id : null;
    layers = ordered;
    if (selId != null) sel = layers.findIndex(q => q.id === selId);
  }
}
function placeTreeItem(kind, idOrIdx, targetKind, targetId, mode) {
  // mode: 'above' | 'below' | 'into'
  const movingFld = kind === 'folder' ? getFolderById(idOrIdx) : null;
  const movingLay = kind === 'layer' ? layers[idOrIdx] : null;
  if (kind === 'folder' && !movingFld) return false;
  if (kind === 'layer' && !movingLay) return false;
  if (mode === 'into') {
    const tgtFld = getFolderById(targetId);
    if (!tgtFld) return false;
    if (movingFld && isFolderDescendant(tgtFld.id, movingFld.id)) {
      toast('Cannot move folder inside itself');
      return false;
    }
    const oldParent = movingFld ? (movingFld.parentId || '') : (movingLay.folderId || '');
    if (movingFld) { movingFld.parentId = tgtFld.id; movingFld.order = nextSiblingOrder(tgtFld.id); }
    else { movingLay.folderId = tgtFld.id; movingLay.order = nextSiblingOrder(tgtFld.id); }
    tgtFld.folded = false;
    if (oldParent !== tgtFld.id) syncSiblingOrders(oldParent);
    syncSiblingOrders(tgtFld.id);
    syncLayersZOrderFromTree();
    return true;
  }
  const tgtObj = targetKind === 'folder' ? getFolderById(targetId) : layers[+targetId];
  if (!tgtObj) return false;
  const newParent = targetKind === 'folder' ? (tgtObj.parentId || '') : (tgtObj.folderId || '');
  if (movingFld && newParent && isFolderDescendant(newParent, movingFld.id)) {
    toast('Cannot move folder inside itself');
    return false;
  }
  const oldParent = movingFld ? (movingFld.parentId || '') : (movingLay.folderId || '');
  const list = getFolderChildren(newParent).filter(k => {
    if (kind === 'folder') return !(k.kind === 'folder' && k.item.id === movingFld.id);
    return !(k.kind === 'layer' && k.item.id === movingLay.id);
  });
  let at = list.findIndex(k => (targetKind === 'folder' ? (k.kind === 'folder' && k.item.id === tgtObj.id) : (k.kind === 'layer' && k.item.id === tgtObj.id)));
  if (at < 0) at = list.length;
  else if (mode === 'below') at += 1;
  const entry = kind === 'folder' ? { kind: 'folder', item: movingFld } : { kind: 'layer', item: movingLay };
  list.splice(at, 0, entry);
  if (movingFld) movingFld.parentId = newParent;
  else movingLay.folderId = newParent;
  const n = list.length;
  list.forEach((k, i) => { k.item.order = n - 1 - i; });
  if (oldParent !== newParent) syncSiblingOrders(oldParent);
  syncLayersZOrderFromTree();
  return true;
}
function syncSiblingOrders(parentId) {
  const kids = getFolderChildren(parentId);
  const n = kids.length;
  kids.forEach((k, i) => { k.item.order = n - 1 - i; });
}
const isLayerFolderHidden = l => {
  const fld = getLayerFolder(l);
  if (!fld) return false;
  if (fld.vis === 0 || fld.op === 0) return true;
  return getFolderAncestors(fld.id).some(a => a.vis === 0 || a.op === 0);
};
const folderOpacityMul = l => {
  const fld = getLayerFolder(l);
  if (!fld) return 1;
  let mul = 1;
  for (const f of [fld, ...getFolderAncestors(fld.id)]) {
    if (f.vis === 0) return 0;
    mul *= Math.max(0, Math.min(1, (f.op == null ? 100 : f.op) / 100));
  }
  return mul;
};
window.__TF_LF_HIDDEN = id => {
  if (!id) return false;
  const f = getFolderById(id);
  if (!f) return false;
  if (f.vis === 0 || f.op === 0) return true;
  return getFolderAncestors(f.id).some(a => a.vis === 0 || a.op === 0);
};

function isLayerInRange(l, t) {
  if (!l || (l.inF == null && l.outF == null)) return true;
  const fIdx = fi(t);
  if (l.inF != null && fIdx < l.inF) return false;
  if (l.outF != null && fIdx > l.outF) return false;
  return true;
}
function paintLayer(c, l, t, noBlend = false, skipFolderOp = false) {
  const s = syms[l.s];
  if (!s || !l.vis || l.isNull || isLayerFolderHidden(l)) return;
  if (l.guide && window.__TF_EXPORTING) return;
  if (!isLayerInRange(l, t)) return;
  const fMul = skipFolderOp ? 1 : folderOpacityMul(l);
  if (fMul <= 0) return;
  const te = window.TFFX ? window.TFFX.getEffectiveTime(l, t) : t;
  const f = pose(l, te);
  if (f.v === 0) return;
  let modOp = 1;
  if (window.TFFX && Array.isArray(l.effects) && l.effects.length) {
    modOp = window.TFFX.evalPoseMods(l, t, fps, frames).opMul;
    if (modOp <= 0) return;
  }
  c.save();
  if (BK && BK.ip) applySmooth(c, BK.ip);
  const lm = BK ? BK.m.multiply(layerMat(l, t)) : layerMat(l, t);
  if (!isFinite(lm.a) || !isFinite(lm.b) || !isFinite(lm.c) || !isFinite(lm.d) || !isFinite(lm.e) || !isFinite(lm.f)) {
    c.restore();
    return;
  }
  c.setTransform(lm.a, lm.b, lm.c, lm.d, lm.e, lm.f);
  if (l.guide && !window.__TF_EXPORTING) c.globalAlpha *= 0.62;
  if (fMul < 1) c.globalAlpha *= fMul;
  if (modOp < 1) c.globalAlpha *= modOp;
  if (!noBlend && l.blend && l.blend !== 'source-over') c.globalCompositeOperation = l.blend;
  const k = sk(l, te);
  if (l.outline && !window.__TF_EXPORTING) {
    c.strokeStyle = l.outCol || '#22b8a6';
    c.lineWidth = Math.max(1.5, 2 * ks());
    c.strokeRect(0, 0, s.w, s.h);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(s.w, s.h); c.moveTo(s.w, 0); c.lineTo(0, s.h); c.stroke();
    c.restore();
    return;
  }
  if (l.animBgId && window.TFAnimBg && typeof window.TFAnimBg.paintLayer === 'function') {
    const op = fxd(f, 'op') / 100;
    if (op > 0) {
      if (op < 1) c.globalAlpha *= op;
      if (window.TFAnimBg.paintLayer(c, s, l, te)) { c.restore(); return; }
    } else { c.restore(); return; }
  }
  if (l.pngCharId && window.TFPngChars && typeof window.TFPngChars.paintLayer === 'function') {
    const op = fxd(f, 'op') / 100;
    if (op > 0) {
      if (op < 1) c.globalAlpha *= op;
      if (window.TFPngChars.paintLayer(c, s, l, te)) { c.restore(); return; }
    } else { c.restore(); return; }
  }
  const useVfx = !!(window.TFFX && window.TFFX.hasVisualFx(l));
  if (hasColorFx(f) || useVfx) {
    let src, pad = 0;
    if (hasColorFx(f)) {
      const e = fxGet(s, k, f);
      src = e.c; pad = e.pad;
    } else {
      const op = fxd(f, 'op') / 100;
      if (op <= 0) { c.restore(); return; }
      if (op < 1) c.globalAlpha *= op;
      src = s.fr[k] || s.fr[0];
    }
    if (src && src.width > 0 && src.height > 0) {
      if (useVfx) {
        const res = window.TFFX.applyVisualFx(src, l, t, fps, !!window.__TF_EXPORTING);
        if (res && res.c && res.c.width > 0 && res.c.height > 0) {
          c.drawImage(res.c, -pad - (res.padX || 0), -pad - (res.padY || 0), res.drawW || res.c.width, res.drawH || res.c.height);
        }
      } else {
        c.drawImage(src, -pad, -pad);
      }
    }
  } else {
    const op = fxd(f, 'op') / 100;
    const cel = s.fr[k] || s.fr[0];
    if (op > 0 && cel && cel.width > 0 && cel.height > 0) {
      if (op < 1) c.globalAlpha *= op;
      body(c, s, f.p, k);
    }
  }
  c.restore();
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
let _bgCache = null;
let _bgCacheKey = '';
function paintBgPattern(g, w, h, pat, img) {
  if (pat === 'paper') {
    const p = g.createPattern(getPaperTile(), 'repeat');
    g.fillStyle = p || '#faf8f3';
    g.fillRect(0, 0, w, h);
  } else if (pat === 'grid') {
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, h);
    const step = Math.max(12, Math.round(Math.min(w, h) / 14));
    g.strokeStyle = '#e5e7eb';
    g.lineWidth = 1;
    g.beginPath();
    for (let x = step; x < w; x += step) { g.moveTo(x + 0.5, 0); g.lineTo(x + 0.5, h); }
    for (let y = step; y < h; y += step) { g.moveTo(0, y + 0.5); g.lineTo(w, y + 0.5); }
    g.stroke();
  } else if (pat === 'dots') {
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, h);
    const step = Math.max(12, Math.round(Math.min(w, h) / 18));
    g.fillStyle = '#d1d5db';
    for (let y = step; y < h; y += step) {
      for (let x = step; x < w; x += step) g.fillRect(x - 1, y - 1, 2, 2);
    }
  } else if (pat === 'image' && img && img.complete && img.naturalWidth) {
    g.fillStyle = '#111114';
    g.fillRect(0, 0, w, h);
    const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    g.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
  }
}
function drawCanvasBg(c, w, h, opts = {}) {
  const trans = opts.trans !== undefined ? !!opts.trans : !!cfg.bgt;
  const opaque = !!opts.opaque;
  const pat = opts.pat !== undefined ? opts.pat : (cfg.bgPat || 'solid');
  const col = opts.color !== undefined ? opts.color : (cfg.bgc || '#ffffff');
  const img = opts.img !== undefined ? opts.img : bgImgEl;
  if (!opts.noAnim && !(trans && !opaque) && window.TFAnimBg && typeof window.TFAnimBg.render === 'function' && window.TFAnimBg.render(c, w, h, opts.t || 0)) {
    return;
  }
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  if ((trans || pat === 'transparent') && !opaque) {
    c.clearRect(0, 0, w, h);
    c.restore();
    return;
  }
  if (pat === 'paper' || pat === 'grid' || pat === 'dots' || (pat === 'image' && img && img.complete && img.naturalWidth)) {
    const imgSig = pat === 'image' && img ? `${img.naturalWidth}x${img.naturalHeight}:${(img.src || '').length}:${(img.src || '').slice(0, 40)}` : '';
    const key = `${w}x${h}|${pat}|${imgSig}`;
    if (_bgCache && _bgCacheKey === key) {
      c.drawImage(_bgCache, 0, 0);
    } else if (w === W && h === H && w <= 4096 && h <= 4096) {
      if (!_bgCache) _bgCache = document.createElement('canvas');
      if (_bgCache.width !== w || _bgCache.height !== h) { _bgCache.width = w; _bgCache.height = h; }
      paintBgPattern(_bgCache.getContext('2d'), w, h, pat, img);
      _bgCacheKey = key;
      c.drawImage(_bgCache, 0, 0);
    } else {
      paintBgPattern(c, w, h, pat, img);
    }
  } else if (pat === 'studio') {
    c.fillStyle = '#d4d4d8';
    c.fillRect(0, 0, w, h);
  } else if (pat === 'dark') {
    c.fillStyle = '#1f1f23';
    c.fillRect(0, 0, w, h);
  } else {
    c.fillStyle = (trans || pat === 'transparent') ? '#ffffff' : col;
    c.fillRect(0, 0, w, h);
  }
  c.restore();
}
window.drawCanvasBg = drawCanvasBg;
window.setBgImg = setBgImg;

function resolveClipRoot(l, t) {
  const seen = new Set([l.id]);
  let curL = l, base = null;
  while (true) {
    const f = pose(curL, t);
    if (!f || !f.cl || seen.has(f.cl)) break;
    const par = layers.find(q => q.id === f.cl);
    if (!par) break;
    seen.add(par.id);
    base = par;
    curL = par;
  }
  return base;
}
function paintLayerWithClipAndEcho(c, l, t, rw, rh, skipFolderOp) {
  if (!l.vis || l.isNull || !syms[l.s] || isLayerFolderHidden(l)) return;
  if (l.guide && window.__TF_EXPORTING) return;
  if (!isLayerInRange(l, t)) return;
  const f = pose(l, t);
  if (f.v === 0) return;
  const echo = window.TFFX ? window.TFFX.getEchoInfo(l) : null;
  if (echo && echo.count > 0) {
    for (let k = echo.count; k >= 1; k--) {
      const te = t - k * echo.gap;
      if (te < 0) continue;
      c.save();
      c.globalAlpha *= Math.pow(echo.decay, k);
      paintLayer(c, l, te, false, skipFolderOp);
      c.restore();
    }
  }
  const mask = f.cl ? resolveClipRoot(l, t) : null;
  if (!mask) { paintLayer(c, l, t, false, skipFolderOp); return; }
  if (!_maskTmp) _maskTmp = document.createElement('canvas');
  if (_maskTmp.width !== rw || _maskTmp.height !== rh) { _maskTmp.width = rw; _maskTmp.height = rh; }
  const tc = _maskTmp.getContext('2d');
  tc.setTransform(1, 0, 0, 1, 0, 0);
  tc.globalCompositeOperation = 'source-over';
  tc.globalAlpha = 1;
  tc.clearRect(0, 0, rw, rh);
  if (BK && BK.ip) applySmooth(tc, BK.ip);
  paintLayer(tc, l, t, true, skipFolderOp);
  if (!_maskMc) _maskMc = document.createElement('canvas');
  if (_maskMc.width !== rw || _maskMc.height !== rh) { _maskMc.width = rw; _maskMc.height = rh; }
  const mctx = _maskMc.getContext('2d');
  mctx.setTransform(1, 0, 0, 1, 0, 0);
  mctx.globalCompositeOperation = 'source-over';
  mctx.globalAlpha = 1;
  mctx.clearRect(0, 0, rw, rh);
  if (BK && BK.ip) applySmooth(mctx, BK.ip);
  paintLayer(mctx, mask, t, true, true);
  tc.setTransform(1, 0, 0, 1, 0, 0);
  tc.globalCompositeOperation = 'destination-in';
  tc.drawImage(_maskMc, 0, 0);
  tc.globalCompositeOperation = 'source-over';
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (l.blend && l.blend !== 'source-over') c.globalCompositeOperation = l.blend;
  c.drawImage(_maskTmp, 0, 0);
  c.restore();
}
function render(c, t, bg = 1) {
  const rw = BK ? BK.w : W, rh = BK ? BK.h : H;
  const bgMode = (bg && typeof bg === 'object' && bg.skipBg) ? 0 : bg;
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (bgMode === 2) {
    drawCanvasBg(c, rw, rh, { opaque: true, t });
  } else if (bgMode) {
    drawCanvasBg(c, rw, rh, { opaque: false, t });
  }
  if (!window.__TF_ATLAS_PACKING) {
    try {
      if (window.TFPngChars && typeof window.TFPngChars.render === 'function') window.TFPngChars.render(c, rw, rh, t, 'back');
    } catch (err) { console.error('Back studio layer error:', err); }
  }
  const renderedFolders = new Set();
  const folderMap = lfolders.length ? new Map(lfolders.map(f => [f.id, f])) : null;
  layers.forEach(l => {
    if (!l || !l.vis || !syms[l.s] || isLayerFolderHidden(l)) return;
    try {
      const chain = l.folderId && folderMap ? [folderMap.get(l.folderId), ...getFolderAncestors(l.folderId)].filter(Boolean) : [];
      const fld = chain.length ? [...chain].reverse().find(q => (q.op != null && q.op < 100) || (folderHasXform(q) && (folderPose(q, t).op ?? 100) < 100) || (q.blend && q.blend !== 'source-over')) : null;
      if (fld) {
        if (renderedFolders.has(fld.id)) return;
        renderedFolders.add(fld.id);
        const treeIds = getFolderTreeIds(fld.id);
        if (!_fldTmp) _fldTmp = document.createElement('canvas');
        if (_fldTmp.width !== rw || _fldTmp.height !== rh) { _fldTmp.width = rw; _fldTmp.height = rh; }
        const fg = _fldTmp.getContext('2d');
        fg.setTransform(1, 0, 0, 1, 0, 0);
        fg.globalCompositeOperation = 'source-over';
        fg.globalAlpha = 1;
        fg.clearRect(0, 0, rw, rh);
        layers.forEach(child => {
          if (child && child.folderId && treeIds.has(child.folderId)) {
            try { paintLayerWithClipAndEcho(fg, child, t, rw, rh, true); } catch (err) { console.error('Render child error:', err); }
          }
        });
        c.save();
        c.setTransform(1, 0, 0, 1, 0, 0);
        const fp0 = folderHasXform(fld) ? folderPose(fld, t) : { op: 100 };
        c.globalAlpha = Math.max(0, Math.min(1, ((fld.op == null ? 100 : fld.op) / 100) * ((fp0.op == null ? 100 : fp0.op) / 100)));
        if (fld.blend && fld.blend !== 'source-over') c.globalCompositeOperation = fld.blend;
        if (_fldTmp.width > 0 && _fldTmp.height > 0) c.drawImage(_fldTmp, 0, 0);
        c.restore();
        return;
      }
      c.save();
      paintLayerWithClipAndEcho(c, l, t, rw, rh, false);
      c.restore();
    } catch (err) {
      console.error('Render layer error:', err);
      try { c.restore(); } catch (_) {}
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.globalCompositeOperation = 'source-over';
      c.globalAlpha = 1;
    }
  });
  if (!window.__TF_ATLAS_PACKING) {
    try {
      if (window.TFPngChars && typeof window.TFPngChars.render === 'function') window.TFPngChars.render(c, rw, rh, t, 'front');
    } catch (err) { console.error('Front studio layer error:', err); }
  }
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = 'source-over';
  c.globalAlpha = 1;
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
  const sc = baseScale * (Z.z || 1);
  return sc > 0.01 ? 1 / sc : 1;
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
hitC.width = hitC.height = 5;
const hitG = hitC.getContext('2d', { willReadFrequently: true });
function hitAlpha(img, qx, qy, rx, ry) {
  if (!img || !img.width || !img.height) return false;
  if (rx < 1 && ry < 1) {
    const ix = Math.floor(qx), iy = Math.floor(qy);
    if (ix < 0 || iy < 0 || ix >= img.width || iy >= img.height) return false;
    hitG.clearRect(0, 0, 1, 1);
    hitG.drawImage(img, ix, iy, 1, 1, 0, 0, 1, 1);
    return hitG.getImageData(0, 0, 1, 1).data[3] > 10;
  }
  const sx0 = Math.max(0, Math.floor(qx - rx));
  const sy0 = Math.max(0, Math.floor(qy - ry));
  const sx1 = Math.min(img.width, Math.ceil(qx + rx));
  const sy1 = Math.min(img.height, Math.ceil(qy + ry));
  if (sx1 <= sx0 || sy1 <= sy0) return false;
  const sw = Math.min(5, sx1 - sx0);
  const sh = Math.min(5, sy1 - sy0);
  hitG.clearRect(0, 0, sw, sh);
  hitG.drawImage(img, sx0, sy0, sx1 - sx0, sy1 - sy0, 0, 0, sw, sh);
  const d = hitG.getImageData(0, 0, sw, sh).data;
  for (let p = 3; p < d.length; p += 4) {
    if (d[p] > 8) return true;
  }
  return false;
}
function hitLayerAt(x, y, padScr = 0) {
  const k = ks();
  const t = t0();
  const passes = padScr > 0 ? [0, padScr] : [0];
  for (const pad of passes) {
    const padC = pad * k;
    for (let i = layers.length - 1; i >= 0; i--) {
      const l = layers[i];
      if (!l || !l.vis || isLayerFolderHidden(l) || l.lk || !syms[l.s] || pose(l).v === 0) continue;
      const s = syms[l.s];
      if (l.isNull) {
        try {
          const p = layerMat(l, t).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
          if (Math.hypot(p.x - x, p.y - y) <= Math.max(20, 16 + pad) * k) return i;
        } catch (_) {}
        continue;
      }
      try {
        const inv = layerMat(l, t).inverse();
        const q = inv.transformPoint(new DOMPoint(x, y));
        const rx = pad > 0 ? Math.min(28, padC * Math.hypot(inv.a, inv.c)) : 0;
        const ry = pad > 0 ? Math.min(28, padC * Math.hypot(inv.b, inv.d)) : 0;
        if (q.x < -rx || q.y < -ry || q.x > s.w + rx || q.y > s.h + ry) continue;
        const img = s.fr[Math.min(sk(l, t), s.fr.length - 1)];
        if (hitAlpha(img, q.x, q.y, rx, ry)) return i;
      } catch (_) {}
    }
  }
  return -1;
}
function pointInLayerBox(l, x, y, padScr = 0) {
  if (!l || l.isNull || !syms[l.s]) return false;
  const s = syms[l.s];
  try {
    const inv = layerMat(l, t0()).inverse();
    const q = inv.transformPoint(new DOMPoint(x, y));
    const padC = padScr * ks();
    const px = padC * Math.hypot(inv.a, inv.c);
    const py = padC * Math.hypot(inv.b, inv.d);
    return q.x >= -px && q.y >= -py && q.x <= s.w + px && q.y <= s.h + py;
  } catch (_) {
    return false;
  }
}
function getLayerHandles(l, map) {
  const P2 = p => (map ? map.c2s(p.x, p.y) : [p.x, p.y]);
  const q = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, v]) => P2(lp(l, u, v)));
  const swPx = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]);
  const shPx = Math.hypot(q[3][0] - q[0][0], q[3][1] - q[0][1]);
  if (pivotMode) return { q, swPx, shPx, drawIds: ['piv'], hitIds: ['piv'] };
  const raw = HL[tool] || [];
  const drawIds = raw.filter(id => {
    if (id === 'piv') return true;
    if (tool === 'size' && (id === 't' || id === 'b') && swPx < 58) return false;
    if (tool === 'size' && (id === 'l' || id === 'r') && shPx < 58) return false;
    return true;
  });
  const hitIds = drawIds.filter(id => id !== 'piv');
  return { q, swPx, shPx, drawIds, hitIds };
}

const oc = document.createElement('canvas');
oc.width = W; oc.height = H;
const ocx = oc.getContext('2d');
ocCache.width = W; ocCache.height = H;
const ocCacheX = ocCache.getContext('2d');
window.invalidateOnion = () => { onionRev++; ocCacheKey = ''; };
function isAnyKeyframeAt(j) {
  return layers.some(l => l && l.vis && l.f && l.f[j] && !l.f[j].nk);
}
function onionDraw() {
  const colB = cfg.oncolB || '#ef4444', colA = cfg.oncolA || '#10b981';
  const oScale = (W * H > 921600 || _IS_COARSE || innerWidth <= 900 || cfg.perfMode) ? 0.5 : 1;
  const ow = Math.max(16, Math.round(W * oScale));
  const oh = Math.max(16, Math.round(H * oScale));
  const key = `${cur}|${frames}|${cfg.onp ?? 2}|${cfg.onf ?? 1}|${cfg.onop ?? 40}|${cfg.oncol !== 0 ? 1 : 0}|${cfg.onout ? 1 : 0}|${cfg.onkf ? 1 : 0}|${colB}|${colA}|${onionRev}|${ow}x${oh}`;
  if (ocCacheKey !== key) {
    ocCacheKey = key;
    if (oc.width !== ow || oc.height !== oh) { oc.width = ow; oc.height = oh; }
    if (ocCache.width !== ow || ocCache.height !== oh) { ocCache.width = ow; ocCache.height = oh; }
    ocCacheX.setTransform(1, 0, 0, 1, 0, 0);
    ocCacheX.clearRect(0, 0, ow, oh);
    const baseOp = Math.max(0.08, Math.min(0.85, (cfg.onop == null ? 40 : cfg.onop) / 100));
    const list = ONL();
    const prevBK = BK;
    if (oScale < 1) BK = { m: new DOMMatrix().scale(ow / W, oh / H), w: ow, h: oh };
    try {
      for (const o of list) {
        let j = cur + o;
        if (cfg.onkf) {
          const dir = o < 0 ? -1 : 1, want = Math.abs(o);
          let found = 0; j = cur;
          while (j + dir >= 0 && j + dir < frames && found < want) { j += dir; if (isAnyKeyframeAt(j)) found++; }
          if (found < want) continue;
        }
        if (j < 0 || j >= frames) continue;
        ocx.setTransform(1, 0, 0, 1, 0, 0);
        ocx.globalCompositeOperation = 'source-over';
        ocx.globalAlpha = 1;
        ocx.clearRect(0, 0, ow, oh);
        render(ocx, ts(j), 0);
        const tint = o < 0 ? colB : colA;
        if (cfg.onout) {
          if (!_outTmp) _outTmp = document.createElement('canvas');
          if (_outTmp.width !== ow || _outTmp.height !== oh) { _outTmp.width = ow; _outTmp.height = oh; }
          const og = _outTmp.getContext('2d');
          og.setTransform(1, 0, 0, 1, 0, 0);
          og.clearRect(0, 0, ow, oh);
          og.drawImage(oc, 1, 0); og.drawImage(oc, -1, 0); og.drawImage(oc, 0, 1); og.drawImage(oc, 0, -1);
          og.globalCompositeOperation = 'destination-out';
          og.drawImage(oc, 0, 0);
          og.globalCompositeOperation = 'source-in';
          og.fillStyle = tint;
          og.fillRect(0, 0, ow, oh);
          og.globalCompositeOperation = 'source-over';
          ocCacheX.globalAlpha = Math.min(0.95, baseOp * 1.4 / Math.pow(Math.abs(o), 0.7));
          ocCacheX.drawImage(_outTmp, 0, 0);
        } else {
          if (cfg.oncol !== 0) {
            ocx.globalCompositeOperation = 'source-in';
            ocx.fillStyle = tint;
            ocx.fillRect(0, 0, ow, oh);
            ocx.globalCompositeOperation = 'source-over';
          }
          ocCacheX.globalAlpha = baseOp / Math.pow(Math.abs(o), 0.75);
          ocCacheX.drawImage(oc, 0, 0);
        }
      }
    } finally {
      BK = prevBK;
    }
    ocCacheX.globalAlpha = 1;
  }
  cx.setTransform(1, 0, 0, 1, 0, 0);
  cx.globalAlpha = 1;
  cx.drawImage(ocCache, 0, 0, W, H);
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
  if (!l || !syms[l.s] || pose(l).v === 0 || !l.vis || isLayerFolderHidden(l)) return;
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
    const { drawIds: ids } = getLayerHandles(l, map);

    // Live rotation angle guide & wedge while rotating
    if (drag && drag.id === 'rot' && drag.moved && drag.wA0 !== undefined) {
      const [pivX, pivY] = P2(hpos(l, 'piv'));
      const mir = map ? (map.mir || 1) : 1;
      const a0 = drag.sA0 !== undefined ? drag.sA0 : drag.wA0;
      const dr = ((((pose(l).r - drag.o.r) % 360) + 540) % 360 - 180) * mir;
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

    // Pivot marker: matches folder pivot system (dashed tether from center + crisp white/accent dot + active crosshair)
    if (ids.includes('piv')) {
      const [px, py] = P2(hpos(l, 'piv'));
      const [cxp, cyp] = P2(lpRaw(l, 0.5, 0.5));
      const pivActive = pivotMode || !!(drag && drag.id === 'piv');
      if (Math.hypot(px - cxp, py - cyp) > 8 * k) {
        c.beginPath();
        c.setLineDash([3 * k, 3 * k]);
        c.moveTo(cxp, cyp);
        c.lineTo(px, py);
        c.lineWidth = 1.2 * k;
        c.strokeStyle = 'rgba(255,255,255,0.6)';
        c.stroke();
        c.setLineDash([]);
      }
      if (pivActive) {
        const r = Math.max(7.5, (cfg.hs || 10) * 0.78) * k;
        c.beginPath();
        c.arc(px, py, r, 0, Math.PI * 2);
        c.lineWidth = 5.2 * k;
        c.strokeStyle = 'rgba(0,0,0,0.88)';
        c.stroke();
        c.lineWidth = 2.6 * k;
        c.strokeStyle = acc;
        c.stroke();
        c.beginPath();
        const t0_ = r + 3 * k, t1_ = r + 10 * k;
        c.moveTo(px - t1_, py); c.lineTo(px - t0_, py);
        c.moveTo(px + t0_, py); c.lineTo(px + t1_, py);
        c.moveTo(px, py - t1_); c.lineTo(px, py - t0_);
        c.moveTo(px, py + t0_); c.lineTo(px, py + t1_);
        c.lineWidth = 2.8 * k;
        c.strokeStyle = 'rgba(0,0,0,0.82)';
        c.stroke();
        c.lineWidth = 1.6 * k;
        c.strokeStyle = acc;
        c.stroke();
      } else {
        const r = 5 * k;
        c.beginPath();
        c.arc(px, py, r, 0, Math.PI * 2);
        c.fillStyle = '#ffffff';
        c.fill();
        c.lineWidth = 2 * k;
        c.strokeStyle = 'rgba(0,0,0,0.85)';
        c.stroke();
        c.beginPath();
        c.arc(px, py, 2 * k, 0, Math.PI * 2);
        c.fillStyle = acc;
        c.fill();
      }
    }
  }
  c.restore();
}
window.drawHandles = drawHandles;

function renderStageOnly() {
  if (!cx || W < 1 || H < 1) return;
  cx.setTransform(1, 0, 0, 1, 0, 0);
  cx.globalCompositeOperation = 'source-over';
  cx.globalAlpha = 1;
  if (cfg.bgt || cfg.bgPat === 'transparent') {
    cx.clearRect(0, 0, W, H);
  } else {
    drawCanvasBg(cx, W, H, { opaque: false, t: playing ? playTick : t0() });
  }
  if (cfg.grid && !playing) gridDraw(cx);
  if (onion && !playing && frames > 1) {
    try { onionDraw(); } catch (err) { console.error('Onion error:', err); }
  }
  render(cx, playing ? playTick : t0(), 0);
}
window.drawFast = () => {
  renderStageOnly();
  drawOverlay();
};
let _dragDrawRaf = 0;
let _dragDrawSync = false;
function scheduleDragDraw(withSync) {
  if (withSync) _dragDrawSync = true;
  if (_dragDrawRaf) return;
  _dragDrawRaf = requestAnimationFrame(() => {
    _dragDrawRaf = 0;
    const doSync = _dragDrawSync;
    _dragDrawSync = false;
    if (cfg.inf && typeof window.__SMM_OV_DRAW === 'function') window.__SMM_OV_DRAW();
    renderStageOnly();
    drawOverlay();
    if (doSync && inspOpen && (inspTab === 'adj' || inspTab === 'fx')) sync();
  });
}
function draw(skipThumb = false) {
  if (_dragDrawRaf) { cancelAnimationFrame(_dragDrawRaf); _dragDrawRaf = 0; _dragDrawSync = false; }
  renderStageOnly();
  drawOverlay();
  syncSelBar();
  clearTimeout(draw.h);
  if (!playing && !skipThumb) {
    draw.h = setTimeout(() => {
      if (typeof window.paintActiveThumb === 'function') window.paintActiveThumb();
      else if (typeof thumbs === 'function') thumbs();
    }, 180);
  }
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
    : `<label><span>${esc(tr(n))}</span><input type="range" min="${a}" max="${b}" step="${k === 'r' ? '0.01' : ((k === 'kx' || k === 'ky') ? '0.1' : '0.5')}" data-k="${k}"><input type="number" class="nb" data-k="${k}" step="any" inputmode="decimal"><button data-r="${k}" aria-label="${esc(tr('Reset'))}">↺</button></label>`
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
  if (!l) {
    const fld = getActiveSelFolder();
    if (!fld) return;
    const fp0 = folderPose(fld, t0());
    $$('#params input[data-fg]').forEach(i => {
      if (i === document.activeElement) return;
      const k = i.dataset.fg;
      if (k === 'r') { i.value = getDispRot(fp0); return; }
      const v = fp0[k] !== undefined ? fp0[k] : (k === 'sx' || k === 'sy' || k === 'op' ? 100 : 0);
      i.value = k === 'op' ? Math.round(v) : R2(v);
    });
    return;
  }
  const f = pose(l);
  $$('#params input, #fxrows input').forEach(i => {
    if (i === document.activeElement) return;
    const k = i.dataset.k;
    if (!k) return;
    if (k === 'pvx') { i.value = R2(axOf(f) * 100); return; }
    if (k === 'pvy') { i.value = R2(ayOf(f) * 100); return; }
    if (k === 'r') { i.value = getDispRot(f); return; }
    const v = f[k] !== undefined ? f[k] : (FXD[k] !== undefined ? FXD[k] : 0);
    i.value = i.type === 'color' ? v : R2(v);
  });
}

function cardHTML(s, i, usedSet, inFolder) {
  const inUse = usedSet && usedSet.has(i);
  const isSel = symBatchMode && symSelSet.has(i);
  const thumbHtml = s.th && s.th.length > 22 ? `<img src="${s.th}" alt="${esc(s.name)}" draggable="false">` : '';
  return `<div class="sc${isSel ? ' in-sel' : ''}${inFolder ? ' in-folder' : ''}" data-s="${i}" draggable="true">` +
    (symBatchMode ? `<span class="sc-chk" aria-hidden="true">${isSel ? icHTML('check') : ''}</span>` : '') +
    `<div class="sc-thumb">${thumbHtml}</div>` +
    `<div class="sc-meta"><span class="sc-name" title="${esc(s.name)}">${esc(s.name)}</span>` +
    `<span class="sc-meta-r">` +
    (inUse ? `<i class="sc-inuse" title="${esc(tr('Used on stage'))}"></i>` : '') +
    (s.fr.length > 1 ? `<span class="sc-qd">${s.fr.length}f</span>` : '') +
    `</span></div>` +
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
  const allPairs = syms.map((s, i) => [s, i]).filter(([s, i]) => i !== ti && !s.isNull && (!s.draw || s._hasInk || (s.th && s.th.length > 22)));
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
      const thumbs4 = c.slice(0, 4).map(([s]) => `<img src="${s.th}" alt="" draggable="false">`).join('');
      const collage = thumbs4
        ? `<div class="pf-collage${c.length === 1 ? ' one' : ''}">${thumbs4}</div>`
        : `<div class="pf-collage empty">${icHTML('folder')}</div>`;
      h.push(
        `<div class="pf-row${op ? ' open' : ''}" data-fh="${esc(n)}" data-pfold="${esc(n)}">` +
          `<span class="pf-chev" aria-hidden="true">${op ? '▾' : '▸'}</span>` +
          collage +
          `<div class="pf-info"><span class="pf-name" title="${esc(n)}">${esc(n)}</span>` +
          `<span class="pf-sub">${c.length} ${esc(tr(c.length === 1 ? 'part' : 'parts'))}</span></div>` +
        `</div>`
      );
      if (op) c.forEach(([s, i]) => h.push(cardHTML(s, i, usedSet, true)));
    });
    inF('').forEach(([s, i]) => h.push(cardHTML(s, i, usedSet, false)));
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
    curLbl.textContent = v.startsWith('bez:') ? tr('Custom curve') : (preset ? tr(preset.n) : (v ? v.replace(':', ' ') : tr('None')));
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
  const drawOn = !!(window.__TF_DRAW && window.__TF_DRAW.active);
  const selOn = !!(window.__SMM_SEL && window.__SMM_SEL.active);
  const camOn = !!(window.CAM && window.CAM.on);
  let active = 'move';
  if (drawOn) active = window.__TF_DRAW.tool;
  else if (selOn) active = 'sel';
  else if (camOn) active = 'cam';
  else if (tool === 'skew') active = 'skew';
  else if (tool === 'persp') active = 'persp';
  const changed = railTool !== active;
  railTool = active;
  let activeBtn = null;
  $$('#tdock button[data-rt]').forEach(b => {
    const on = b.dataset.rt === active;
    b.classList.toggle('on', on);
    if (on) activeBtn = b;
  });
  if (changed && activeBtn && typeof activeBtn.scrollIntoView === 'function') {
    try { activeBtn.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }); } catch (_) {}
  }
  syncMoreBtn();
}
window.syncRail = syncRail;

function syncInspDet() {
  const l = layers[sel];
  const fld = !l && selFolderId ? lfolders.find(f => f.id === selFolderId) : null;
  const nm = $('#insp-lname');
  if (nm) nm.textContent = l ? l.n : (fld ? fld.name : tr('Layer'));
  const eyeB = $('#insp-eye');
  const lkB = $('#insp-lock');
  const dupB = $('#insp-dup');
  const delB = $('#insp-del');
  if (!l) {
    if (!fld) return;
    const v = fld.vis !== 0;
    if (eyeB) {
      eyeB.dataset.ic = v ? 'eye' : 'eyeoff';
      eyeB.innerHTML = icHTML(v ? 'eye' : 'eyeoff');
      eyeB.classList.toggle('on', !v);
    }
    if (lkB) {
      lkB.dataset.ic = fld.lk ? 'lock' : 'unlock';
      lkB.innerHTML = icHTML(fld.lk ? 'lock' : 'unlock');
      lkB.classList.toggle('on', !!fld.lk);
    }
    if (dupB) dupB.disabled = true;
    if (delB) delB.disabled = false;
    return;
  }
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
  invalidateStageRect();
  if (inspOpen && inspTab === 'lay') {
    if (_layersDirty) renderLayersList(true);
    if (typeof window.updateLayerMiniThumbs === 'function') window.updateLayerMiniThumbs();
  }
  syncInspDet();
  syncMoreBtn();
  setTimeout(fit, 10);
}

function openInsp(tabName) {
  if (tabName) {
    const canFolderAdj = tabName === 'adj' && !!(selFolderId && lfolders.some(f => f.id === selFolderId));
    inspTab = (tabName !== 'lay' && !layers[sel] && !canFolderAdj) ? 'lay' : tabName;
  }
  inspOpen = true;
  if (!DK.matches) symOpen = false;
  syncPanels();
  if (inspTab === 'adj') renderParams();
  else if (inspTab === 'fx') renderFxRows();
  else if (inspTab === 'lay' && typeof window.updateLayerMiniThumbs === 'function') window.updateLayerMiniThumbs();
}

function setRailTool(rt, opts = {}) {
  closePopovers();
  const drawApi = window.__TF_DRAW;
  if (rt !== 'sel' && window.__SMM_SEL && window.__SMM_SEL.active) {
    window.__SMM_SEL.set(0);
  }
  if (rt !== 'cam' && window.CAM && window.CAM.on) {
    if (window.__SMM_CAM) window.__SMM_CAM.set(0);
    else window.CAM.on = 0;
  }
  if (drawApi && drawApi.TOOLS && drawApi.TOOLS.has(rt)) {
    if (cfg.drawMode === 0) {
      if (cfg.animMethod === 'kf') {
        cfg.drawMode = 1;
        applyCfg();
        syncCfg();
      } else {
        return;
      }
    }
    if (cfg.animMethod === 'kf' && ['brush', 'special', 'fill', 'grad', 'shape'].includes(rt)) {
      const curL = layers[sel];
      if (!(curL && curL.draw && !curL.lk)) {
        const existingIdx = layers.findIndex(l => l && l.draw && !l.lk);
        if (existingIdx >= 0) {
          sel = existingIdx;
          window.TFKF?.renderTimeline?.();
        } else if (typeof drawApi.createDrawLayer === 'function') {
          drawApi.createDrawLayer();
        }
      }
    }
    pivotMode = false;
    drawApi.setTool(rt);
    syncRail();
    if (cfg.animMethod === 'kf') window.TFKF?.syncChrome?.();
    return;
  }
  if (drawApi && drawApi.active) {
    drawApi.setTool(null);
  }
  if (rt === 'sel' || rt === 'cam') pivotMode = false;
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
  if (cfg.animMethod === 'kf') window.TFKF?.syncChrome?.();
  draw();
}
window.setRailTool = setRailTool;

function status() {
  const s1 = $('#s1'), s2 = $('#s2');
  const l = layers[sel];
  const fld = !l ? getActiveSelFolder() : null;
  const nm = l ? l.n : (fld ? fld.name : '');
  if (s1) s1.textContent = nm ? `${nm} · ${tr('frame')} ${cur + 1}/${frames}` : `${tr('Frame')} ${cur + 1}/${frames}`;
  if (s2) s2.textContent = `${W}×${H} · ${fps} fps · ${Math.round(Z.z * 100)}%`;
}

function paramsKfBarHTML() {
  if (cfg.animMethod !== 'kf') {
    return `<div class="kf-pbar" style="margin-bottom:8px">` +
      `<button type="button" class="kf-pb-main on" data-kfbar="mp">${icHTML('points')}<span>${esc(tr('Motion Path'))}</span></button>` +
      `<button type="button" class="kf-pb-crv" data-kfbar="float"><span>${esc(tr('Floating window'))}</span></button>` +
      `</div>`;
  }
  return `<div class="kf-pbar" style="margin-bottom:8px">` +
    `<button type="button" class="kf-pb-main on" data-kfbar="mp" title="${esc(tr('Motion Path'))}">${icHTML('points')}<span>${esc(tr('Motion Path'))}</span></button>` +
    `<button type="button" class="kf-pb-crv" data-kfbar="float"><span>${esc(tr('Floating window'))}</span></button>` +
    `</div>`;
}

function renderParams() {
  const params = $('#params');
  if (!params) return;
  const l = layers[sel];
  if (!l) {
    const fld = selFolderId ? lfolders.find(f => f.id === selFolderId) : null;
    if (fld) {
      const fp0 = folderPose(fld, t0());
      params.innerHTML = paramsKfBarHTML() +
        `<div class="sec-head"><h4>${esc(tr('Transform folder'))}: ${esc(fld.name)}</h4></div>` +
        `<div class="fp-inline-grid">` +
        `<label><span>X</span><input type="number" step="any" inputmode="decimal" data-fg="x" value="${R2(fp0.x || 0)}"></label>` +
        `<label><span>Y</span><input type="number" step="any" inputmode="decimal" data-fg="y" value="${R2(fp0.y || 0)}"></label>` +
        `<label><span>${esc(tr('Rotation'))}</span><input type="number" step="0.01" inputmode="decimal" data-fg="r" value="${getDispRot(fp0)}"></label>` +
        `<label><span>${esc(tr('Scale X'))}</span><input type="number" step="any" inputmode="decimal" data-fg="sx" value="${R2(fp0.sx == null ? 100 : fp0.sx)}"></label>` +
        `<label><span>${esc(tr('Scale Y'))}</span><input type="number" step="any" inputmode="decimal" data-fg="sy" value="${R2(fp0.sy == null ? 100 : fp0.sy)}"></label>` +
        `<label><span>${esc(tr('Skew X'))}</span><input type="number" step="0.1" inputmode="decimal" data-fg="kx" value="${R2(fp0.kx || 0)}"></label>` +
        `<label><span>${esc(tr('Skew Y'))}</span><input type="number" step="0.1" inputmode="decimal" data-fg="ky" value="${R2(fp0.ky || 0)}"></label>` +
        `<label><span>${esc(tr('Opacity'))}</span><input type="number" min="0" max="100" step="1" data-fg="op" value="${Math.round(fp0.op == null ? 100 : fp0.op)}"></label>` +
        `</div>` +
        `<div class="sec-head"><h4>${esc(tr('Rotation pivot'))}</h4></div>` +
        `<div class="fp-inline-grid">` +
        `<label><span>${esc(tr('Pivot X'))}</span><input type="number" step="any" inputmode="decimal" data-fg="ox" value="${R2(fp0.ox || 0)}"></label>` +
        `<label><span>${esc(tr('Pivot Y'))}</span><input type="number" step="any" inputmode="decimal" data-fg="oy" value="${R2(fp0.oy || 0)}"></label>` +
        `</div>` +
        `<div class="piv-acts">` +
        `<button type="button" class="qchip${pivotMode ? ' on' : ''}" data-fgpiv="mode">${esc(tr('Move pivot'))}</button>` +
        `<button type="button" class="qchip" data-fgpiv="ctr">${esc(tr('Center pivot'))}</button>` +
        `<button type="button" class="qchip" data-fgflip="x">${esc(tr('Flip H'))}</button>` +
        `<button type="button" class="qchip" data-fgflip="y">${esc(tr('Flip V'))}</button>` +
        `<button type="button" class="qchip" data-fgrst="1">${esc(tr('Reset transform'))}</button>` +
        `</div>` +
        `<p class="empty-note">${esc(tr('Drag directly on the canvas to move, scale, or rotate everything inside this folder together.'))}</p>`;
      return;
    }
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
  const s = syms[l.s];
  const hasLink = !!(f && (f.pv || f.cl));
  const rotDir = (f && f.rotDir) || 'auto';
  const rotTimes = (f && f.rotTimes) || 0;
  const inFVal = l.inF != null ? l.inF + 1 : 1;
  const outFVal = l.outF != null ? l.outF + 1 : frames;
  let symPickerHTML = '';
  if (s && s.fr && s.fr.length > 1 && !l.draw && !l.isNull) {
    const lm = l.lp || 'LP';
    const curSf = sk(l, t0());
    const lpOpts = [
      ['LP', 'Loop'],
      ['PO', 'Play once'],
      ['SF', 'Single frame'],
      ['LR', 'Loop reverse'],
      ['PP', 'Ping-pong'],
      ['PR', 'Play once reverse'],
    ];
    symPickerHTML = `<details class="tw-more" open><summary>${esc(tr('Frame picker'))} (${s.fr.length})</summary>` +
      `<label class="row"><span>${esc(tr('Looping'))}</span><select data-fplp="1">` +
      lpOpts.map(([v, lb]) => `<option value="${v}"${lm === v ? ' selected' : ''}>${esc(tr(lb))}</option>`).join('') +
      `</select></label>` +
      `<div class="fp-grid">` +
      s.fr.slice(0, 64).map((frC, idx) => {
        if (!frC._fpTh) { try { frC._fpTh = makeMiniSymThumb(frC); } catch (_) { frC._fpTh = s.th || ''; } }
        return `<button type="button" class="fp-cell${idx === curSf ? ' on' : ''}" data-fppick="${idx}" title="${idx + 1}"><img src="${frC._fpTh}" alt=""><span>${idx + 1}</span></button>`;
      }).join('') +
      `</div></details>`;
  }
  const rotTweenHTML = `<details class="tw-more"><summary>${esc(tr('Tween & range'))}</summary>` +
    `<label class="row"><span>${esc(tr('Rotation direction'))}</span><select data-fprot="1">` +
    `<option value="auto"${rotDir === 'auto' ? ' selected' : ''}>${esc(tr('Auto'))}</option>` +
    `<option value="cw"${rotDir === 'cw' ? ' selected' : ''}>${esc(tr('Clockwise'))}</option>` +
    `<option value="ccw"${rotDir === 'ccw' ? ' selected' : ''}>${esc(tr('Counter-clockwise'))}</option>` +
    `</select></label>` +
    `<label class="row"><span>${esc(tr('Extra spins'))}</span><input type="number" min="0" max="50" step="1" data-fprotn="1" value="${rotTimes}" style="width:72px"></label>` +
    `<label class="row"><span>${esc(tr('In / Out frame'))}</span><span class="fp-rng"><input type="number" min="1" max="${frames}" step="1" data-fpin="1" value="${inFVal}"><span>–</span><input type="number" min="1" max="${frames}" step="1" data-fpout="1" value="${outFVal}"></span></label>` +
    `</details>`;
  params.innerHTML = paramsKfBarHTML() +
    (l.textMeta ? `<div class="piv-acts" style="margin-bottom:8px"><button type="button" class="qchip on" data-edittxt="1">${esc(tr('Edit text'))}</button></div>` : '') +
    (l.pngCharId ? `<div class="piv-acts" style="margin-bottom:8px"><button type="button" class="qchip on" data-editpc="1">${esc(tr('Edit Character'))}</button></div>` : '') +
    (l.animBgId ? `<div class="piv-acts" style="margin-bottom:8px"><button type="button" class="qchip on" data-editab="1">${esc(tr('Edit Scene'))}</button></div>` : '') +
    rows.map(rowH).join('') +
    `<div class="sec-head"><h4>${esc(tr('Rotation pivot'))}</h4></div>` +
    pivRows.map(rowH).join('') +
    `<div class="piv-acts"><button type="button" class="qchip${pivotMode ? ' on' : ''}" data-piv="mode">${esc(tr('Move pivot'))}</button><button type="button" class="qchip" data-piv="ctr">${esc(tr('Center pivot'))}</button><button type="button" class="qchip" data-piv="all">${esc(tr('Apply to all'))}</button></div>` +
    symPickerHTML +
    rotTweenHTML +
    (layers.length > 1 || hasLink
      ? `<details class="tw-more"${hasLink ? ' open' : ''}><summary>${esc(tr('Parent & mask'))}</summary>${linkRows()}</details>`
      : '');
  sync();
}

const BLEND_LABELS = {
  'source-over': 'Normal',
  multiply: 'Multiply',
  screen: 'Screen',
  overlay: 'Overlay',
  darken: 'Darken',
  lighten: 'Lighten',
  lighter: 'Add',
  'color-dodge': 'Color Dodge',
  'color-burn': 'Color Burn',
  'hard-light': 'Hard Light',
  'soft-light': 'Soft Light',
  difference: 'Difference',
  exclusion: 'Exclusion',
  hue: 'Hue',
  saturation: 'Saturation',
  color: 'Color',
  luminosity: 'Luminosity',
};

let _fxStackLayerId = null;
function renderFxRows() {
  const fxrows = $('#fxrows');
  if (!fxrows) return;
  const l = layers[sel];
  const hasSel = !!l;
  if (!_fxRowsBuilt || _fxRowsHadSel !== hasSel) {
    _fxRowsBuilt = true;
    _fxRowsHadSel = hasSel;
    fxrows.innerHTML = hasSel
      ? `<div class="fxs-head"><button type="button" class="btn-primary sm fxs-addbtn" data-fxadd="1">${icHTML('plus')}<span>${esc(tr('Add effect'))}</span></button></div><div id="fx-stack"></div><div class="sec-head"><h4>${esc(tr('Color & glow'))}</h4></div>` + PFX.map(rowH).join('')
      : `<p class="empty-note">${esc(tr('Select a layer to adjust opacity, color, outline, or glow.'))}</p>`;
  }
  if (hasSel) {
    const stackEl = $('#fx-stack');
    if (stackEl && window.TFFX && typeof window.TFFX.renderStackHTML === 'function') {
      stackEl.innerHTML = window.TFFX.renderStackHTML(l);
      window.TFFX.bindStack(stackEl, l, () => { dirty++; scheduleSave(); draw(); if (window.TFKF?.sync) window.TFKF.sync(); });
      _fxStackLayerId = l.id;
    }
    sync();
  }
}

function layerRowHTML(l, i, inFolder, depth = 0) {
  const f = fp(l, cur);
  const v = l.vis && f.v !== 0;
  const dim = !v || isLayerFolderHidden(l);
  const opPct = Math.round(fxd(f, 'op'));
  const tags = [];
  if (l.ed) tags.push(tr('editing'));
  if (f.pv) {
    const par = layers.find(q => q.id === f.pv);
    if (par) tags.push('↳ ' + par.n);
  }
  const hasClip = !!(f.cl && layers.some(q => q.id === f.cl));
  if (hasClip) {
    const mk = layers.find(q => q.id === f.cl);
    if (mk) tags.push('◐ ' + mk.n);
  }
  if (l.vfx && l.vfx.some(x => x && x.en !== 0)) tags.push('FX ' + l.vfx.filter(x => x && x.en !== 0).length);
  const badges = [];
  if (l.isNull) badges.push(`<span class="lr-badge" title="${esc(tr('Null object'))}">∅</span>`);
  if (l.guide) badges.push(`<span class="lr-badge" title="${esc(tr('Guide layer'))}">G</span>`);
  if (l.outline) badges.push(`<span class="lr-badge" title="${esc(tr('Outline mode'))}">O</span>`);
  if (l.alphaLock) badges.push(`<span class="lr-badge alpha" title="${esc(tr('Alpha lock'))}">α</span>`);
  if (l.blend && l.blend !== 'source-over') badges.push(`<span class="lr-badge">${esc(tr(BLEND_LABELS[l.blend] || l.blend))}</span>`);
  if (l.draw) badges.push(`<span class="lr-badge">${esc(tr('Draw'))}</span>`);
  if (l.pngCharId) badges.push(`<span class="lr-badge" title="${esc(tr('PNG Characters'))}">PNG</span>`);
  if (l.animBgId) badges.push(`<span class="lr-badge" title="${esc(tr('Animated background'))}">BG</span>`);
  const th = syms[l.s] && !l.isNull ? syms[l.s].th : '';
  const dCls = depth >= 2 ? ` lf-d${Math.min(4, depth)}` : '';
  return `<div class="lr${i === sel && !selFolderId ? ' on' : ''}${dim ? ' is-hidden' : ''}${inFolder ? ' in-folder' + dCls : ''}${l.guide ? ' is-guide' : ''}" data-l="${i}">` +
    `<button type="button" class="lr-drag" data-drag="${i}" aria-label="${esc(tr('Reorder layer'))}" title="${esc(tr('Drag to reorder'))}">${icHTML('menu')}</button>` +
    `<div class="lr-thumb">${l.isNull ? `<span class="lr-null-ic">${icHTML('nullobj')}</span>` : (th ? `<img src="${th}" alt="">` : '')}${l.lk ? `<span class="lr-lock-dot" aria-label="${esc(tr('Locked'))}">${icHTML('lock')}</span>` : ''}</div>` +
    `<div class="lr-info"><span class="lr-name" title="${esc(l.n)}">${hasClip ? '<span class="lr-clip-mark" aria-hidden="true">↴</span>' : ''}${esc(l.n)}${badges.join('')}</span>${tags.length ? `<span class="lr-tags">${esc(tags.join(' · '))}</span>` : ''}</div>` +
    `<button type="button" class="lr-eye${v ? '' : ' off'}" data-eye="${i}" aria-label="${esc(tr('Show or hide'))}" title="${esc(tr('Tap to hide · hold for whole layer'))}">${icHTML(v ? 'eye' : 'eyeoff')}</button>` +
    `<button type="button" class="lr-op${v ? '' : ' off'}" data-op="${i}" aria-label="${esc(tr('Opacity'))}" title="${esc(tr('Drag to scrub opacity'))}">${opPct}%</button>` +
    `<button type="button" class="lr-more" data-det="${i}" aria-label="${esc(tr('Adjust & effects'))}" title="${esc(tr('Adjust & effects'))}">${icHTML('caretright')}</button>` +
    `</div>`;
}

function folderRowHTML(fld, count, depth = 0) {
  const hidden = fld.vis === 0 || getFolderAncestors(fld.id).some(a => a.vis === 0 || a.op === 0);
  const isSel = selFolderId === fld.id;
  const opPct = Math.round(fld.op == null ? 100 : fld.op);
  const sub = `${count} ${tr(count === 1 ? 'layer' : 'layers')} · ${hidden ? tr('Hidden') : opPct + '%'}` +
    (fld.blend && fld.blend !== 'source-over' ? ` · ${tr(BLEND_LABELS[fld.blend] || fld.blend)}` : '');
  const fBadges = (fld.group ? `<span class="lr-badge grp">${esc(tr('GROUP'))}</span>` : '') +
    (fld.lk ? `<span class="lr-badge">${icHTML('lock')}</span>` : '');
  const dCls = depth > 0 ? ` lf-d${Math.min(4, depth)}` : '';
  return `<div class="lf-row${dCls}${hidden ? ' is-hidden' : ''}${isSel ? ' on' : ''}${fld.group ? ' is-group' : ''}" data-lf="${esc(fld.id)}">` +
    `<button type="button" class="lf-drag" data-lfdrag="${esc(fld.id)}" aria-label="${esc(tr('Reorder folder'))}" title="${esc(tr('Drag to reorder'))}">${icHTML('menu')}</button>` +
    `<button type="button" class="lf-chev" data-lftog="${esc(fld.id)}" aria-label="${esc(tr('Expand or collapse'))}">${fld.folded ? '▸' : '▾'}</button>` +
    `<div class="lf-thumb" aria-hidden="true"><canvas class="lf-thc" width="38" height="38" data-lfth="${esc(fld.id)}"></canvas><span class="lf-thumb-ic">${icHTML(fld.group ? 'group' : 'folder')}</span></div>` +
    `<div class="lf-info"><span class="lf-name" title="${esc(fld.name)}">${esc(fld.name)}${fBadges}</span><span class="lf-sub">${esc(sub)}</span></div>` +
    `<div class="lf-acts">` +
      `<button type="button" class="ibtn sm" data-lfeye="${esc(fld.id)}" aria-label="${esc(tr('Show or hide'))}" title="${esc(tr('Show or hide'))}">${icHTML(hidden ? 'eyeoff' : 'eye')}</button>` +
      `<button type="button" class="ibtn sm" data-lfmenu="${esc(fld.id)}" aria-label="${esc(tr('More'))}" title="${esc(tr('More'))}">${icHTML('more')}</button>` +
    `</div>` +
  `</div>`;
}

function renderLayersList(force = false) {
  if (!force && (!inspOpen || inspTab !== 'lay')) {
    _layersDirty = true;
    return;
  }
  _layersDirty = false;
  const ll = $('#ll');
  if (!ll) return;
  if (selFolderId && !lfolders.some(f => f.id === selFolderId)) selFolderId = null;
  const isTr = !!(cfg.bgt || cfg.bgPat === 'transparent');
  const colLow = String(cfg.bgc || '#ffffff').toLowerCase();
  const bgRow = `<div class="lay-bg-row"><span>${esc(tr('Background'))}</span><div class="lay-bg-sws">` +
    `<button type="button" class="lay-bg-sw w${!isTr && cfg.bgPat === 'solid' && colLow === '#ffffff' ? ' on' : ''}" data-lbg="w" aria-label="${esc(tr('White'))}" title="${esc(tr('White'))}"></button>` +
    `<button type="button" class="lay-bg-sw dk${!isTr && (cfg.bgPat === 'dark' || (cfg.bgPat === 'solid' && (colLow === '#000000' || colLow === '#18181b'))) ? ' on' : ''}" data-lbg="dk" aria-label="${esc(tr('Black'))}" title="${esc(tr('Black'))}"></button>` +
    `<button type="button" class="lay-bg-sw lc${isTr ? ' on' : ''}" data-lbg="lc" aria-label="${esc(tr('Transparent'))}" title="${esc(tr('Transparent'))}"></button>` +
  `</div></div>`;

  const hasMask = !!(window.__TF_DRAW && window.__TF_DRAW.hasMask);
  const selRow = hasMask
    ? `<div class="lr-sel-row">` +
        `<span class="lr-sel-ic">${icHTML('lasso')}</span>` +
        `<span class="lr-sel-lbl">${esc(tr('Selection layer'))}</span>` +
        `<div class="lr-sel-acts">` +
          `<button type="button" class="qchip sm" data-selact="fill">${esc(tr('Fill'))}</button>` +
          `<button type="button" class="qchip sm" data-selact="inv">${esc(tr('Invert'))}</button>` +
          `<button type="button" class="qchip sm" data-selact="clear">${esc(tr('Clear'))}</button>` +
        `</div>` +
      `</div>`
    : '';

  if (!layers.length && !lfolders.length) {
    ll.innerHTML = selRow + `<p class="empty-note">${esc(tr('No layers yet.'))}<br>${esc(tr('Tap + above to draw, import a PNG, or add a folder.'))}</p>` + bgRow;
    return;
  }
  const out = [];
  if (selRow) out.push(selRow);
  const visitedFolders = new Set();
  const countDescendants = fid => {
    const ids = getFolderTreeIds(fid);
    return layers.filter(q => q && q.folderId && ids.has(q.folderId)).length;
  };
  const renderLevel = (parentId, depth) => {
    const items = getFolderChildren(parentId);
    for (const it of items) {
      if (it.kind === 'folder') {
        const fld = it.item;
        if (visitedFolders.has(fld.id)) continue;
        visitedFolders.add(fld.id);
        out.push(folderRowHTML(fld, countDescendants(fld.id), depth));
        if (!fld.folded) renderLevel(fld.id, depth + 1);
      } else {
        out.push(layerRowHTML(it.item, it.idx, depth > 0, depth));
      }
    }
  };
  renderLevel('', 0);
  out.push(bgRow);
  ll.innerHTML = out.join('');
}
window.renderLayersList = renderLayersList;

function syncLayerFoot() {
  const fld = selFolderId ? lfolders.find(f => f.id === selFolderId) || null : null;
  const l = fld ? null : layers[sel];
  const isDraw = !!(l && l.draw);
  const f = l ? fp(l, cur) : null;
  const setDis = (q, d) => { const el = $(q); if (el) el.disabled = !!d; };
  setDis('#la-clr', !isDraw || l.lk);
  setDis('#la-inv', !isDraw || l.lk);
  setDis('#la-adj', !((l && !l.ed) || fld));
  setDis('#la-fh', !((l && !l.ed) || fld));
  setDis('#la-fv', !((l && !l.ed) || fld));
  setDis('#la-fx', !l || l.ed);
  setDis('#la-more', !((l && !l.ed) || fld));
  setDis('#ladd-dup', !((l && !l.ed) || fld));
  setDis('#la-del', !((l && !l.ed) || fld));
  setDis('#la-mrg', !(fld ? layers.some(q => q.folderId === fld.id) : (sel > 0 && l && layers[sel - 1] && !l.ed && !layers[sel - 1].ed)));
  const clipB = $('#lf-clip');
  if (clipB) {
    clipB.disabled = !(l && sel > 0 && !l.ed && !l.isNull);
    clipB.classList.toggle('on', !!(f && f.cl && layers.some(q => q.id === f.cl)));
  }
  const alphaB = $('#lf-alpha');
  if (alphaB) {
    alphaB.disabled = !(l && !l.lk && !l.isNull);
    alphaB.classList.toggle('on', !!(l && l.alphaLock));
  }
  const blendS = $('#lay-blend');
  if (blendS) {
    blendS.disabled = !(l || fld);
    blendS.value = (fld ? fld.blend : (l && l.blend)) || 'source-over';
  }
  const opVal = fld ? Math.round(fld.op == null ? 100 : fld.op) : (l ? Math.round(fxd(f, 'op')) : 100);
  const opR = $('#lf-op');
  if (opR) {
    opR.disabled = !(l || fld);
    if (opR !== document.activeElement) opR.value = String(opVal);
  }
  setDis('#lf-op-m', !(l || fld));
  setDis('#lf-op-p', !(l || fld));
  const opV = $('#lf-op-v');
  if (opV) opV.textContent = opVal + '%';
}

let _miniThT = 0;
window.updateLayerMiniThumbs = (immediate = false) => {
  if (!inspOpen || inspTab !== 'lay') return;
  if (!immediate) {
    clearTimeout(_miniThT);
    _miniThT = setTimeout(() => { _miniThT = 0; window.updateLayerMiniThumbs(true); }, 120);
    return;
  }
  const pv = $('#lay-pv');
  if (pv && W && H) {
    const g = pv.getContext('2d');
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, pv.width, pv.height);
    if (!onion && !cfg.grid && !playing && cv && cv.width === W && cv.height === H) {
      g.drawImage(cv, 0, 0, pv.width, pv.height);
    } else {
      const prevBK = BK;
      BK = { m: new DOMMatrix().scale(pv.width / W, pv.height / H), w: pv.width, h: pv.height };
      try {
        render(g, t0(), cfg.bgt ? 0 : 2);
      } catch (_) {
      } finally {
        BK = prevBK;
      }
    }
  }
  $$('#ll .lr[data-l]').forEach(row => {
    const l = layers[+row.dataset.l];
    if (!l || l.isNull) return;
    const th = syms[l.s] ? syms[l.s].th : '';
    if (!th) return;
    const box = row.querySelector('.lr-thumb');
    if (!box) return;
    let img = box.querySelector('img');
    if (!img) {
      img = document.createElement('img');
      img.alt = '';
      box.prepend(img);
    }
    if (img.src !== th) img.src = th;
  });
  if (W && H) {
    const t = t0();
    $$('#ll canvas.lf-thc[data-lfth]').forEach(cv => {
      const fid = cv.dataset.lfth;
      const kids = layers.filter(q => q && isLayerInFolderTree(q, fid) && q.vis && !q.isNull && syms[q.s]);
      const g = cv.getContext('2d');
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, cv.width, cv.height);
      if (!kids.length) return;
      const sc = Math.min(cv.width / W, cv.height / H);
      const ox = (cv.width - W * sc) / 2, oy = (cv.height - H * sc) / 2;
      const prevBK = BK;
      BK = { m: new DOMMatrix().translate(ox, oy).scale(sc, sc), w: cv.width, h: cv.height };
      try {
        kids.forEach(k => paintLayerWithClipAndEcho(g, k, t, cv.width, cv.height, true));
      } catch (_) {
      } finally {
        BK = prevBK;
      }
    });
  }
};

function ui() {
  const canKeepAdj = inspTab === 'adj' && selFolderId && lfolders.some(f => f.id === selFolderId);
  if (!layers[sel] && inspTab !== 'lay' && !canKeepAdj) {
    inspTab = 'lay';
    const insp = $('#insp');
    if (insp) { insp.dataset.tab = 'lay'; insp.dataset.mode = 'list'; }
    $$('.ipane[data-ip]').forEach(p => p.classList.toggle('off', p.dataset.ip !== 'lay'));
  }
  $$('#tt button').forEach(b => b.classList.toggle('on', b.dataset.t === tool));
  const hint = $('#hint');
  if (hint) hint.hidden = true;

  if (inspOpen && inspTab === 'adj') renderParams();
  else if (inspOpen && inspTab === 'fx') renderFxRows();
  if (inspOpen && (inspTab === 'adj' || inspTab === 'fx')) sync();

  const lcEl = $('#lcount');
  if (lcEl) lcEl.textContent = String(layers.length);
  const lcB = $('#lcount-b');
  if (lcB) { lcB.textContent = String(layers.length); lcB.hidden = layers.length === 0; }

  renderLayersList();
  syncLayerFoot();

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
  const hasThumbs = typeof thumbs === 'function';
  if (hasThumbs) thumbs();
  draw(hasThumbs);
  if (inspOpen && inspTab === 'lay') window.updateLayerMiniThumbs();
  if (window.TFKF && typeof window.TFKF.sync === 'function') window.TFKF.sync();
  const lb = $('#aloop');
  if (lb) lb.classList.toggle('on', !!loopRange);
  const akfB = $('#akf');
  if (akfB) akfB.classList.toggle('is-key', cfg.animMethod === 'kf' && isCurrentKeyframe());
  if (typeof syncAnimMethodToggle === 'function') syncAnimMethodToggle();
  if (window.TFKF && typeof window.TFKF.syncChrome === 'function') window.TFKF.syncChrome();
  if (window.TFMotionPoints && typeof window.TFMotionPoints.renderWizard === 'function') window.TFMotionPoints.renderWizard();
  if (window.TFFloat && typeof window.TFFloat.syncQuickTransform === 'function') window.TFFloat.syncQuickTransform();
  if (window.CAM && typeof window.CAM.refreshStudio === 'function') window.CAM.refreshStudio();
}
const pick = i => {
  if (i !== sel) pivotMode = false;
  sel = i;
  if (i >= 0) selFolderId = null;
};

// History
const stSnap = () => ({
  L: JSON.stringify(layers),
  lf: JSON.stringify(lfolders),
  lr: loopRange ? { start: loopRange.start, end: loopRange.end } : null,
  cur, sel, frames,
  durs: [...durs],
  fk: [...fk],
  an: JSON.stringify(an),
  fr: E && edL() && syms[edL().s] ? [...syms[edL().s].fr] : 0,
});
const MAX_HIST = _IS_COARSE ? 22 : 40;
const MAX_PIX_UNDO = _IS_COARSE ? 10 : 18;
const MAX_PIX_BYTES = _IS_COARSE ? (48 * 1024 * 1024) : (128 * 1024 * 1024);
function isCanvasLive(c) {
  if (!c) return false;
  for (let i = 0; i < syms.length; i++) {
    const s = syms[i];
    if (s && Array.isArray(s.fr) && s.fr.includes(c)) return true;
  }
  return false;
}
function safeDisposeCanvas(c) {
  if (!c || typeof c.width !== 'number' || isCanvasLive(c)) return;
  try { c.width = 0; c.height = 0; } catch (_) {}
}
function trimPixStack(stack) {
  let pixCount = 0;
  let pixBytes = 0;
  for (let i = stack.length - 1; i >= 0; i--) {
    const it = stack[i];
    if (it && it.kind === 'pix' && it.c) {
      const b = (it.c.width || 0) * (it.c.height || 0) * 4;
      if (pixCount >= MAX_PIX_UNDO || (pixBytes + b > MAX_PIX_BYTES && pixCount > 0)) {
        safeDisposeCanvas(it.c);
        stack.splice(i, 1);
      } else {
        pixCount++;
        pixBytes += b;
      }
    }
  }
}
function clearUndoStack(stack) {
  while (stack.length) {
    const it = stack.pop();
    if (it && it.kind === 'pix' && it.c) safeDisposeCanvas(it.c);
  }
}
const snap = (b = 1) => {
  hist.push(stSnap());
  while (hist.length > MAX_HIST) {
    const old = hist.shift();
    if (old && old.kind === 'pix' && old.c) safeDisposeCanvas(old.c);
  }
  if (b) unNk();
  clearUndoStack(redo);
  dirty++;
  if ($('#un')) $('#un').disabled = !hist.length;
  if ($('#re')) $('#re').disabled = !redo.length;
  if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
  scheduleSave();
};
window.pushRasterUndo = (si, fiIdx, beforeCanvas) => {
  if (!beforeCanvas) return;
  hist.push({ kind: 'pix', si, fi: fiIdx, c: beforeCanvas });
  while (hist.length > MAX_HIST) {
    const old = hist.shift();
    if (old && old.kind === 'pix' && old.c) safeDisposeCanvas(old.c);
  }
  trimPixStack(hist);
  clearUndoStack(redo);
  if ($('#un')) $('#un').disabled = !hist.length;
  if ($('#re')) $('#re').disabled = !redo.length;
};
const loadSnap = o => {
  layers = JSON.parse(o.L);
  layers.forEach(l => { if (!l.id) l.id = nextLayerId++; });
  migL(layers);
  nextLayerId = Math.max(nextLayerId, 1, ...layers.map(l => l.id + 1));
  if (typeof o.lf === 'string') {
    try { lfolders = JSON.parse(o.lf) || []; } catch (_) {}
  }
  loopRange = o.lr ? { start: o.lr.start, end: o.lr.end } : null;
  if (selFolderId && !lfolders.some(f => f.id === selFolderId)) selFolderId = null;
  cur = Math.min(o.cur, o.frames - 1);
  sel = Math.min(o.sel, layers.length - 1);
  frames = o.frames;
  durs = o.durs;
  fk = o.fk;
  an = JSON.parse(o.an || '[]');
  pivotMode = false;
  if (E && o.fr && edL() && syms[edL().s]) {
    const es = syms[edL().s];
    es.fr = o.fr;
    if (o.fr[0] && o.fr[0].width && o.fr[0].height) { es.w = o.fr[0].width; es.h = o.fr[0].height; }
  }
  if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
  ui();
};
function stepHistory(fromStack, toStack) {
  while (fromStack.length) {
    const item = fromStack.pop();
    if (item && item.kind === 'pix') {
      const s = syms[item.si];
      if (!s || !s.fr || !s.fr[item.fi]) continue;
      const curC = s.fr[item.fi];
      s.fr[item.fi] = item.c;
      window.__TF_DIRTY_CANVAS(item.c);
      if (item.fi === 0) s.th = makeMiniSymThumb(item.c);
      toStack.push({ kind: 'pix', si: item.si, fi: item.fi, c: curC });
      dirty++;
      scheduleSave();
      if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
      draw();
      if (typeof window.updateLayerMiniThumbs === 'function') window.updateLayerMiniThumbs();
      if ($('#un')) $('#un').disabled = !hist.length;
      if ($('#re')) $('#re').disabled = !redo.length;
      return;
    }
    toStack.push(stSnap());
    loadSnap(item);
    return;
  }
  if ($('#un')) $('#un').disabled = !hist.length;
  if ($('#re')) $('#re').disabled = !redo.length;
}
$('#un').onclick = () => stepHistory(hist, redo);
$('#re').onclick = () => stepHistory(redo, hist);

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
  if (!l) {
    const fld = selFolderId ? lfolders.find(f => f.id === selFolderId) : null;
    if (!fld) return;
    fld.lk = fld.lk ? 0 : 1;
    dirty++; scheduleSave();
    ui();
    return;
  }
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
    if (!l) {
      const fld = selFolderId ? lfolders.find(f => f.id === selFolderId) : null;
      if (!fld) return;
      snap(0);
      fld.vis = fld.vis === 0 ? 1 : 0;
      ui();
      return;
    }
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
    if (DK.matches || (innerWidth > innerHeight && innerHeight <= 600) || !panel.classList.contains('open')) return;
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
window.__TF_IMPORT_PNG = (mode = 'sym', autoPlace = true) => {
  imode = mode === 'anim' ? 'anim' : 'sym';
  autoPlaceNext = !!autoPlace;
  $('#fi').click();
};
if ($('#ladd-imp')) $('#ladd-imp').onclick = e => {
  const pop = $('#addlaypop');
  if (pop && !pop.classList.contains('off')) { pop.classList.add('off'); return; }
  closePopovers();
  if (pop) {
    const symBtn = pop.querySelector('[data-al="sym"]');
    if (symBtn) symBtn.hidden = !syms.some(s => !s.isNull && (!s.draw || s._hasInk || (s.th && s.th.length > 22)));
    placePopover(pop, e.currentTarget, true);
  }
};
if ($('#addlaypop')) $('#addlaypop').onclick = e => {
  const b = e.target.closest('[data-al]');
  if (!b) return;
  const a = b.dataset.al;
  closePopovers();
  if (a === 'draw') {
    if (window.__TF_DRAW && typeof window.__TF_DRAW.createDrawLayer === 'function') {
      window.__TF_DRAW.createDrawLayer();
      if (!window.__TF_DRAW.active) setRailTool('brush');
    }
  } else if (a === 'fold') {
    createLayerFolder();
  } else if (a === 'group') {
    if (typeof createTransformGroup === 'function') createTransformGroup();
  } else if (a === 'null') {
    if (typeof createNullLayer === 'function') createNullLayer();
  } else if (a === 'shape') {
    if (window.TFKF && typeof window.TFKF.openAddSheet === 'function') window.TFKF.openAddSheet('shape');
  } else if (a === 'imp') {
    imode = 'sym'; autoPlaceNext = true; $('#fi').click();
  } else if (a === 'sym') {
    tab(true);
  } else if (a === 'pngchar') {
    window.TFPngChars?.addLayer?.();
  } else if (a === 'animbg') {
    window.TFAnimBg?.addLayer?.('gradient');
  }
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
  if (!cs || !cs.length) return null;
  const sameSize = cs.every(c => c.width === cs[0].width && c.height === cs[0].height);
  if (!sameSize) {
    // Center differing frame sizes onto max dimensions at true 1:1 scale before union trim
    const mw = Math.max(...cs.map(c => c.width || 1));
    const mh = Math.max(...cs.map(c => c.height || 1));
    const padded = cs.map(c => {
      const o = document.createElement('canvas');
      o.width = mw; o.height = mh;
      o.getContext('2d').drawImage(c, Math.round((mw - c.width) / 2), Math.round((mh - c.height) / 2));
      return o;
    });
    return trimSet(padded);
  }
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

const padCanvasCenter = (c, w, h) => {
  const o = document.createElement('canvas');
  o.width = w; o.height = h;
  o.getContext('2d').drawImage(c, Math.round((w - c.width) / 2), Math.round((h - c.height) / 2));
  return o;
};

function expandSymTo(t, nw, nh, edLayer) {
  const w = Math.max(t.w || 1, nw || 1);
  const h = Math.max(t.h || 1, nh || 1);
  if (w !== t.w || h !== t.h) {
    t.fr = t.fr.map(fc => padCanvasCenter(fc, w, h));
    t.w = w;
    t.h = h;
    if (E && edLayer) {
      const nq = Math.min(E.q, (W * 0.85) / Math.max(1, w), (H * 0.82) / Math.max(1, h));
      if (nq < E.q) {
        E.q = nq;
        edLayer.f.forEach(f => { f.sx = nq * 100; f.sy = nq * 100; });
      }
    }
  }
}

function addSymbolCanvas(name, c, addToStage = false, x = W / 2, y = H / 2) {
  const b = bbox(c);
  if (!b) return -1;
  const w = b[2] - b[0], h = b[3] - b[1];
  const o = document.createElement('canvas');
  o.width = w; o.height = h;
  o.getContext('2d').drawImage(c, b[0], b[1], w, h, 0, 0, w, h);
  syms.push({ name, w, h, fr: [o], th: makeMiniSymThumb(o), createdAt: Date.now() });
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
  NB = 1; snap(0); NB = 0;
  // Always keep true 1:1 original pixel size so every imported PNG preserves exact relative proportions
  const cx_ = px !== undefined ? px : W / 2;
  const cy_ = py !== undefined ? py : H / 2;
  const f = [];
  const fbf = typeof isFbfMode === 'function' ? isFbfMode() : (cfg.animMethod !== 'kf');
  for (let i = 0; i < frames; i++) {
    const visHere = fbf ? (i === cur ? 1 : 0) : (i >= cur ? 1 : 0);
    f.push({ ...D(), x: cx_, y: cy_, sx: 100, sy: 100, v: visHere, ...(!fbf && i > 0 && i !== cur ? { nk: true } : {}) });
  }
  const nl = { id: nextLayerId++, s: si, vis: 1, n: s.name, o: 0, lp: 'LP', f };
  layers.push(nl);
  pivotMode = false;
  selFolderId = null;
  sel = layers.length - 1;
  if (!s.draw) {
    if (window.__TF_DRAW && window.__TF_DRAW.active) window.__TF_DRAW.setTool(null);
    if (window.__SMM_SEL && window.__SMM_SEL.active) window.__SMM_SEL.set(0);
    if (window.CAM && window.CAM.on && window.__SMM_CAM) window.__SMM_CAM.set(0);
    tool = 'size';
    syncRail();
  }
  sg();
  ui();
}
window.placeSym = placeSym;

async function importImageFiles(fileList, autoPlace = false) {
  const fs = [...fileList].filter(f => /^image\//i.test(f.type) || /\.(png|webp|jpg|jpeg|gif)$/i.test(f.name))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  if (!fs.length) return;
  TFLoad.begin('import_img');
  try {
    const cs = [];
    for (const fl of fs) {
      try { cs.push([fl.name.replace(/\.[^.]+$/, '') || 'part', await loadC(fl)]); }
      catch (_) { toast('Could not open {name}', { name: fl.name }); }
    }
    const mk = (name, list) => {
      const r = trimSet(list);
      if (!r) { toast('{name} is empty', { name }); return -1; }
      syms.push({ name, w: r.w, h: r.h, fr: r.fr, th: makeMiniSymThumb(r.fr[0]), createdAt: Date.now() });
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
  } finally {
    TFLoad.end();
  }
}

$('#fi').onchange = async e => {
  const fs = [...e.target.files];
  e.target.value = '';
  const wantAuto = autoPlaceNext;
  autoPlaceNext = false;
  if (!fs.length) return;
  const shouldPlace = wantAuto && (imode === 'anim' || fs.length <= 6);
  const prevLen = layers.length;
  await importImageFiles(fs, shouldPlace);
  if (wantAuto && !shouldPlace && syms.length) {
    toast('Parts imported! Tap them in Parts to place on stage.');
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
    const brushFiles = fs.filter(f => /\.(toonpack|toonblush|tooneraser|toonbrush|forgegrad)$/i.test(f.name || ''));
    let files = fs;
    if (brushFiles.length && window.__TF_DRAW && typeof window.__TF_DRAW.importBrushFile === 'function') {
      for (const bf of brushFiles) await window.__TF_DRAW.importBrushFile(bf);
      files = fs.filter(f => !brushFiles.includes(f));
      if (!files.length) return;
    }
    if (files.length === 1 && /\.(forgue|forge|tooneditor|toonvisualizer)$/i.test(files[0].name)) {
      await openForgeFile(files[0]);
    } else if (files.some(f => /\.json$/i.test(f.name)) && files.some(f => /\.png$/i.test(f.name))) {
      pendFiles = files;
      $('#imp').classList.remove('off');
    } else {
      await importImageFiles(files, true);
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

// Symbol grid interactions, folder menu & drag-to-reorder
function openPartFoldPop(name, anchor) {
  const pop = $('#pfoldpop');
  if (!pop) return;
  closePopovers();
  activePfPop = name;
  const items = [
    ['pf-rn', 'Rename folder'],
    ['pf-addall', 'Add all to stage'],
    ['pf-selall', 'Select all'],
    ['sep'],
    ['pf-delkeep', 'Delete folder (keep parts)'],
    ['pf-delall', 'Delete folder & parts', true],
  ];
  pop.innerHTML = items.map(it =>
    it[0] === 'sep'
      ? '<div class="pop-sep"></div>'
      : `<button type="button" class="pmi${it[2] ? ' danger' : ''}" data-pfa="${it[0]}">${esc(tr(it[1]))}</button>`
  ).join('');
  placePopover(pop, anchor, false);
}
if ($('#pfoldpop')) $('#pfoldpop').onclick = async e => {
  const b = e.target.closest('[data-pfa]');
  if (!b || activePfPop == null) return;
  const act = b.dataset.pfa;
  const name = activePfPop;
  closePopovers();
  const idxs = syms.map((s, i) => [s, i]).filter(([s]) => !s.draw && (s.fold || '') === name).map(([, i]) => i);
  if (act === 'pf-rn') {
    openRn('custom', -1, nv => {
      const clean = nv.trim();
      if (!clean || clean === name || folders.includes(clean)) return;
      folders = folders.map(f => f === name ? clean : f);
      syms.forEach(s => { if (s.fold === name) s.fold = clean; });
      if (fclosed[name]) { fclosed[clean] = true; delete fclosed[name]; }
      if (symFolderFilter === name) symFolderFilter = clean;
      dirty++; scheduleSave(); sg();
    }, tr('Rename folder'), name);
  } else if (act === 'pf-addall') {
    if (!idxs.length) return;
    idxs.forEach(i => placeSym(i));
    toast(tr('Added {n} parts', { n: idxs.length }));
  } else if (act === 'pf-selall') {
    symBatchMode = true;
    idxs.forEach(i => symSelSet.add(i));
    fclosed[name] = false;
    sg();
  } else if (act === 'pf-delkeep') {
    syms.forEach(s => { if (s.fold === name) s.fold = ''; });
    folders = folders.filter(x => x !== name);
    delete fclosed[name];
    if (symFolderFilter === name) symFolderFilter = '__all__';
    dirty++; scheduleSave(); sg();
  } else if (act === 'pf-delall') {
    if (idxs.length && typeof window.confirmDialog === 'function') {
      const ok = await window.confirmDialog(tr('Delete folder'), tr('Delete folder and all {n} parts inside?', { n: idxs.length }), tr('Delete'));
      if (!ok) return;
    }
    const sorted = [...idxs].sort((a, b) => b - a);
    snap(0);
    for (const i of sorted) {
      if (E && edL() && edL().s === i) continue;
      syms.splice(i, 1);
      layers = layers.filter(l => l.s !== i);
      layers.forEach(l => { if (l.s > i) l.s--; });
    }
    folders = folders.filter(x => x !== name);
    delete fclosed[name];
    if (symFolderFilter === name) symFolderFilter = '__all__';
    sel = Math.min(sel, layers.length - 1);
    sg(); ui();
  }
};

$('#sg').onclick = e => {
  const t = e.target;
  const pfm = t.closest('[data-pfm]');
  if (pfm) {
    e.stopPropagation();
    openPartFoldPop(pfm.dataset.pfm, pfm);
    return;
  }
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

(() => {
  const sgEl = $('#sg');
  if (!sgEl) return;
  let dragSi = -1;
  const clr = () => sgEl.querySelectorAll('.pf-drop,.sc-drop').forEach(x => x.classList.remove('pf-drop', 'sc-drop'));
  sgEl.addEventListener('dragstart', e => {
    const card = e.target.closest('.sc[data-s]');
    if (!card) return;
    dragSi = +card.dataset.s;
    if (e.dataTransfer) { e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', String(dragSi)); } catch (_) {} }
  });
  sgEl.addEventListener('dragover', e => {
    if (dragSi < 0) return;
    e.preventDefault();
    clr();
    const pf = e.target.closest('.pf-row[data-pfold]');
    if (pf) { pf.classList.add('pf-drop'); return; }
    const sc = e.target.closest('.sc[data-s]');
    if (sc && +sc.dataset.s !== dragSi) sc.classList.add('sc-drop');
  });
  sgEl.addEventListener('dragleave', e => { if (e.target === sgEl) clr(); });
  sgEl.addEventListener('dragend', () => { dragSi = -1; clr(); });
  sgEl.addEventListener('drop', e => {
    if (dragSi < 0) return;
    e.preventDefault();
    clr();
    const from = dragSi;
    dragSi = -1;
    if (!syms[from]) return;
    const pf = e.target.closest('.pf-row[data-pfold]');
    if (pf) {
      syms[from].fold = pf.dataset.pfold;
      fclosed[pf.dataset.pfold] = false;
      dirty++; scheduleSave(); sg();
      return;
    }
    const sc = e.target.closest('.sc[data-s]');
    if (sc) {
      const to = +sc.dataset.s;
      if (to === from || !syms[to]) return;
      syms[from].fold = syms[to].fold || '';
      if ((cfg.symSort || 'manual') === 'manual') {
        const [moved] = syms.splice(from, 1);
        const ins = from < to ? to - 1 : to;
        syms.splice(ins, 0, moved);
        layers.forEach(l => {
          if (l.s === from) l.s = ins;
          else if (from < ins && l.s > from && l.s <= ins) l.s--;
          else if (ins < from && l.s >= ins && l.s < from) l.s++;
        });
      }
      dirty++; scheduleSave(); sg();
      return;
    }
    if (syms[from].fold) {
      syms[from].fold = '';
      dirty++; scheduleSave(); sg();
    }
  });
})();

function closePopovers() {
  $$('#dd, .pop').forEach(p => p.classList.add('off'));
  activeSpop = -1;
  activeFpop = -1;
  activeLpop = null;
  activePfPop = null;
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
    syms.push({ name: s.name + ' ' + tr('copy'), w: s.w, h: s.h, fold: s.fold || '', fr, th: makeMiniSymThumb(fr[0]), createdAt: Date.now() });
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
    s.fr = r.fr; s.w = r.w; s.h = r.h; s.th = makeMiniSymThumb(r.fr[0]);
    layers.forEach(l => { if (l.s === repIdx && r.fr.length > 1 && !l.lp) l.lp = 'LP'; });
    sg(); ui();
    toast('Part replaced');
  } catch (_) {
    toast('Could not open that file');
  }
};

// Stage pointer interactions (drag, transform handles, direct hit-select, pinch, pan, center snap)
const pc = e => {
  const m = getStageMap();
  return m.s2c(e.clientX - m.sl, e.clientY - m.st);
};

function zoomAt(clientX, clientY, newZ) {
  const nz = clampZ(newZ);
  const sr = getStageRect();
  const cx0 = sr.left + sr.width / 2, cy0 = sr.top + sr.height / 2;
  const mir = stage.classList.contains('mirror-view') ? -1 : 1;
  const ratio = nz / (Z.z || 1);
  const mx = mir * (clientX - cx0);
  Z.x = mx - (mx - Z.x) * ratio;
  Z.y = (clientY - cy0) - ((clientY - cy0) - Z.y) * ratio;
  Z.z = nz;
  applyZ();
  showHud(R(Z.z * 100) + '%', 900);
}

stage.onpointerdown = e => {
  if (playing) return;
  if (e.target !== stage && e.target !== cv && e.target !== $('#drov')) return;
  invalidateStageRect();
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
      multiTap = { max: 1, t: performance.now(), start: new Map([[e.pointerId, [e.clientX, e.clientY]]]), moved: false, swipeFired: false };
    } else if (multiTap) {
      multiTap.max = Math.max(multiTap.max, ptrs.size);
      multiTap.start.set(e.pointerId, [e.clientX, e.clientY]);
    }
  } else {
    multiTap = null;
  }

  if (ptrs.size === 2) {
    if (drag && drag.id === '__kf') window.TFKF?.onStageUp?.();
    const wasMoved = !!(drag && drag.moved);
    if (drag && drag.pickedNew && !drag.moved && drag.prevSel !== undefined) {
      pick(drag.prevSel);
      syncInspDet();
      status();
      if (inspOpen && inspTab === 'lay') renderLayersList(true);
      drawOverlay();
    }
    drag = null; pan = null; snapG = { x: null, y: null };
    if (wasMoved) { hideHud(200); draw(); }
    const [a, b] = [...ptrs.values()];
    pin = {
      d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1,
      z: Z.z,
      ang: Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI,
      r: Z.r || 0,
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
    if (drag && drag.id === '__kf') window.TFKF?.onStageUp?.();
    drag = null; pan = null; pin = null;
    return;
  }

  const dead = isTouch ? 4 : 2;

  // Middle mouse, Alt-drag, or Space+drag -> pan
  if (e.button === 1 || e.altKey || window.__TF_SPACE_PAN) {
    if (window.__TF_SPACE_PAN) window.__TF_SPACE_PAN_USED = true;
    pan = { x: e.clientX, y: e.clientY, zx: Z.x, zy: Z.y, moved: false, dead, pendingSel: -1, noDeselect: true };
    document.body.classList.add('gr');
    return;
  }

  // When a drawing tool is active (handles hidden), never grab invisible handles or shift PNG layers
  const drawOn = !!(window.__TF_DRAW && window.__TF_DRAW.active);
  if (drawOn) {
    pan = { x: e.clientX, y: e.clientY, zx: Z.x, zy: Z.y, moved: false, dead, pendingSel: -1, noDeselect: true };
    document.body.classList.add('gr');
    return;
  }

  const [x, y] = pc(e);
  const map = getStageMap();
  const sxPt = e.clientX - map.sl;
  const syPt = e.clientY - map.st;

  // Delegate to Keyframe Studio vector shape point editor when active
  if (window.TFKF && typeof window.TFKF.onStageDown === 'function' && window.TFKF.onStageDown(x, y)) {
    drag = { id: '__kf', moved: true };
    document.body.classList.add('gr');
    return;
  }

  // Delegate to Motion Points curve bend handle when tapped
  if (window.TFMotionPoints && typeof window.TFMotionPoints.onStageDown === 'function' && window.TFMotionPoints.onStageDown(x, y, sxPt, syPt, map, isTouch)) {
    drag = { id: '__mp', moved: true };
    document.body.classList.add('gr');
    return;
  }

  // Delegate to PNG Characters position picker when active
  if (window.TFPngChars && typeof window.TFPngChars.onStageDown === 'function' && window.TFPngChars.onStageDown(x, y)) {
    drag = { id: '__pc', moved: true };
    document.body.classList.add('gr');
    return;
  }

  // Priority 1: Transform ANY selected folder (move, rotate, scale ALL children together).
  // Dragging anywhere on canvas moves the entire folder so child images never separate or steal selection.
  if (selFolderId) {
    const fld = lfolders.find(q => q.id === selFolderId && !q.lk && q.vis !== 0);
    if (fld) {
      const fh = getFolderHandles(fld, t0(), map);
      if (fh) {
        const fp0 = folderHasXform(fld) ? folderPose(fld, t0()) : { x: fh.ctrW.x, y: fh.ctrW.y, ox: fh.ctrW.x, oy: fh.ctrW.y, r: 0, sx: 100, sy: 100, kx: 0, ky: 0, op: 100 };
        const pivW = folderHasXform(fld) ? new DOMPoint(fp0.x, fp0.y) : fh.ctrW;
        const hRad = isTouch ? 26 : 18;
        let hitMode = pivotMode ? 'piv' : null;
        if (!hitMode) {
          if (Math.hypot(fh.rotS[0] - sxPt, fh.rotS[1] - syPt) < hRad + 4) hitMode = 'rot';
          else {
            for (const ck of ['tl', 'tr', 'br', 'bl']) {
              if (Math.hypot(fh.handles[ck][0] - sxPt, fh.handles[ck][1] - syPt) < hRad) { hitMode = 'scale'; break; }
            }
          }
        }
        stopPlay();
        const isHandleMode = hitMode === 'rot' || hitMode === 'scale';
        drag = {
          id: '__grp',
          mode: hitMode || 'move',
          fid: fld.id,
          wx: x, wy: y,
          sx: e.clientX, sy: e.clientY,
          dead: isHandleMode ? 0.25 : dead, moved: false, isTouch,
          o: { ...fp0 },
          a0: Math.atan2(y - pivW.y, x - pivW.x),
          d0: Math.hypot(x - pivW.x, y - pivW.y) || 1,
          ctrW: fh.ctrW,
          pivW,
        };
        document.body.classList.add('gr');
        return;
      }
    }
    pan = { x: e.clientX, y: e.clientY, zx: Z.x, zy: Z.y, moved: false, dead, pendingSel: -1 };
    document.body.classList.add('gr');
    return;
  }

  // Priority 2: Move ONLY the currently selected layer when touching its bounding box (never auto-select other layers on canvas tap).
  const l0 = layers[sel];
  const l0Active = !!(l0 && !l0.lk && l0.vis && !isLayerFolderHidden(l0) && pose(l0).v !== 0);
  if (l0Active && !l0.isNull) {
    if (pivotMode) {
      stopPlay();
      const f = pose(l0);
      const [lx, ly] = lc(l0, x, y);
      drag = {
        id: 'piv',
        x: lx, y: ly,
        wx: x, wy: y,
        sx: e.clientX, sy: e.clientY,
        dead, moved: false, isTouch,
        o: { ...f },
      };
      document.body.classList.add('gr');
      return;
    }

    const { hitIds, swPx, shPx } = getLayerHandles(l0, map);
    const baseRad = isTouch
      ? Math.min(22, Math.max(15, (cfg.hs || 10) + 6))
      : Math.min(18, Math.max(11, (cfg.hs || 10) + 4));
    const minDim = Math.min(swPx, shPx);
    const boxRad = minDim < baseRad * 2.8 ? Math.max(9, minDim * 0.30) : baseRad;
    let bestId = null, bestScore = Infinity;
    for (const id of hitIds) {
      const p = hpos(l0, id);
      const [hx, hy] = map.c2s(p.x, p.y);
      const d = Math.hypot(hx - sxPt, hy - syPt);
      const rad = id === 'rot' ? baseRad + 4 : boxRad;
      if (d < rad) {
        const bonus = id === 'rot' ? 4 : 0;
        if (d - bonus < bestScore) { bestScore = d - bonus; bestId = id; }
      }
    }
    if (bestId) {
      stopPlay();
      const f = pose(l0);
      const [lx, ly] = lc(l0, x, y);
      const pivW = hpos(l0, 'piv');
      const [pivSx, pivSy] = map.c2s(pivW.x, pivW.y);
      const hp0 = hpos(l0, bestId);
      drag = {
        id: bestId,
        x: lx, y: ly,
        wx: x, wy: y,
        grabDx: bestId === 'rot' ? 0 : (lx - hp0.x),
        grabDy: bestId === 'rot' ? 0 : (ly - hp0.y),
        sx: e.clientX, sy: e.clientY,
        dead: 0.25, moved: false, isTouch,
        o: { ...f },
        a0: Math.atan2(ly - f.y, lx - f.x),
        wA0: Math.atan2(y - pivW.y, x - pivW.x),
        sA0: Math.atan2(syPt - pivSy, sxPt - pivSx),
        d0: Math.hypot(lx - f.x, ly - f.y) || 1,
      };
      document.body.classList.add('gr');
      return;
    }

    if (pointInLayerBox(l0, x, y, isTouch ? 18 : 10)) {
      stopPlay();
      const [lx, ly] = lc(l0, x, y);
      drag = {
        id: null,
        x: lx, y: ly,
        sx: e.clientX, sy: e.clientY,
        dead, moved: false, isTouch,
        pickedNew: false, prevSel: sel,
        o: { ...pose(l0) },
      };
      document.body.classList.add('gr');
      return;
    }
  }

  // Outside active selection (or nothing selected) -> drag pans viewport, clean tap deselects
  pan = { x: e.clientX, y: e.clientY, zx: Z.x, zy: Z.y, moved: false, dead, pendingSel: -1 };
  document.body.classList.add('gr');
};

stage.onpointermove = e => {
  if (!ptrs.has(e.pointerId)) return;
  ptrs.set(e.pointerId, [e.clientX, e.clientY]);

  if (multiTap && multiTap.start.has(e.pointerId)) {
    const st = multiTap.start.get(e.pointerId);
    if (Math.hypot(e.clientX - st[0], e.clientY - st[1]) > 22) multiTap.moved = true;
    // 3-finger swipe down opens quick actions popover
    if (cfg.gestures !== 0 && !multiTap.swipeFired && ptrs.size === 3 && performance.now() - multiTap.t < 480) {
      let sumDy = 0, sumDx = 0, cnt = 0;
      for (const [pid, curP] of ptrs.entries()) {
        const sp = multiTap.start.get(pid);
        if (sp) { sumDy += curP[1] - sp[1]; sumDx += Math.abs(curP[0] - sp[0]); cnt++; }
      }
      if (cnt === 3 && sumDy / 3 > 65 && sumDy > sumDx * 1.4) {
        multiTap.swipeFired = true;
        multiTap.moved = true;
        if (typeof navigator.vibrate === 'function') navigator.vibrate(8);
        if (typeof openGestPop === 'function') openGestPop();
        return;
      }
    }
  }

  if (pin && ptrs.size === 2) {
    const [a, b] = [...ptrs.values()];
    const nd = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
    const nmx = (a[0] + b[0]) / 2, nmy = (a[1] + b[1]) / 2;
    const nAng = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
    let dAng = nAng - pin.ang;
    while (dAng > 180) dAng -= 360;
    while (dAng < -180) dAng += 360;
    if (!pin.moved && Math.abs(nd - pin.d) < 6 && Math.hypot(nmx - pin.mx, nmy - pin.my) < 6 && (cfg.canvasRotate === 0 || Math.abs(dAng) < 3.5)) return;
    pin.moved = true;
    const sr = getStageRect();
    const cx0 = sr.left + sr.width / 2, cy0 = sr.top + sr.height / 2;
    const mir = stage.classList.contains('mirror-view') ? -1 : 1;
    const nz = clampZ(pin.z * nd / pin.d);
    const ratio = nz / (pin.z || 1);
    if (cfg.canvasRotate !== 0) {
      let nr = ((pin.r + mir * dAng + 180) % 360 + 360) % 360 - 180;
      for (const sa of [0, 90, -90, 180, -180]) {
        if (Math.abs(nr - sa) <= 4) { nr = sa === -180 ? 180 : sa; break; }
      }
      Z.r = Math.abs(nr) < 0.05 ? 0 : nr;
    }
    const dr = ((Z.r || 0) - (pin.r || 0)) * Math.PI / 180;
    const vx = mir * (pin.mx - cx0) - pin.x, vy = (pin.my - cy0) - pin.y;
    const rx = (vx * Math.cos(dr) - vy * Math.sin(dr)) * ratio;
    const ry = (vx * Math.sin(dr) + vy * Math.cos(dr)) * ratio;
    Z.z = nz;
    Z.x = mir * (nmx - cx0) - rx;
    Z.y = (nmy - cy0) - ry;
    applyZ();
    showHud(R(Z.z * 100) + '%' + (Math.abs(Z.r || 0) >= 0.5 ? ` · ${Math.round(Z.r)}°` : ''));
    return;
  }

  if (pan && ptrs.size === 1) {
    const dx = e.clientX - pan.x, dy = e.clientY - pan.y;
    if (!pan.moved && Math.hypot(dx, dy) < pan.dead) return;
    pan.moved = true;
    const mir = stage.classList.contains('mirror-view') ? -1 : 1;
    Z.x = pan.zx + mir * dx;
    Z.y = pan.zy + dy;
    applyZ();
    return;
  }

  if (drag && drag.id === '__kf' && ptrs.size === 1) {
    const [wx, wy] = pc(e);
    window.TFKF?.onStageMove?.(wx, wy);
    return;
  }
  if (drag && drag.id === '__mp' && ptrs.size === 1) {
    const [wx, wy] = pc(e);
    window.TFMotionPoints?.onStageMove?.(wx, wy);
    return;
  }
  if (drag && drag.id === '__pc' && ptrs.size === 1) {
    const [wx, wy] = pc(e);
    window.TFPngChars?.onStageMove?.(wx, wy);
    return;
  }

  if (drag && drag.id === '__grp' && ptrs.size === 1) {
    const fld = lfolders.find(q => q.id === drag.fid);
    if (!fld) return;
    const [rawWx, rawWy] = pc(e);
    if (!drag.moved) {
      if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < drag.dead) return;
      drag.moved = true;
      snap();
      ensureFolderFrames(fld);
      const fk0 = fld.f[cur];
      if (fk0) { delete fk0.nk; drag.o = { ...folderPose(fld, t0()) }; }
      if (drag.mode === 'move' || drag.mode === 'piv') {
        drag.wx = rawWx;
        drag.wy = rawWy;
      }
      syncSelBar();
    }
    const pmGrp = (slowMoveMode || (e.shiftKey && drag.mode !== 'rot')) ? 0.25 : 1;
    const wx = drag.wx + (rawWx - drag.wx) * pmGrp;
    const wy = drag.wy + (rawWy - drag.wy) * pmGrp;
    const fineHud = slowMoveMode || (Z.z || 1) >= 2;
    const fmtHud = v => fineHud ? (Math.round(v * 100) / 100).toFixed(2) : String(R(v));
    const allowSnap = cfg.snap && !slowMoveMode && (Z.z || 1) < 3.5;
    const pmTag = pmGrp < 1 ? '0.25× · ' : '';
    ensureFolderFrames(fld);
    const fk0 = fld.f[cur];
    if (fk0) {
      delete fk0.nk;
      if (drag.mode === 'piv') {
        const nx = drag.o.x + (wx - drag.wx);
        const ny = drag.o.y + (wy - drag.wy);
        setFolderPivot(fld, nx, ny);
        showHud(`${pmTag}${fld.name} ${tr('pivot')} x:${fmtHud(nx)} y:${fmtHud(ny)}`);
      } else if (drag.mode === 'rot') {
        const dg = Math.PI / 180;
        const piv = drag.pivW || drag.ctrW;
        const vx = rawWx - piv.x, vy = rawWy - piv.y;
        if (Math.hypot(vx, vy) > 2 * ks()) {
          const curA = Math.atan2(vy, vx);
          if (drag.lastA == null) {
            drag.lastA = drag.a0 != null ? drag.a0 : curA;
            drag.accR = drag.o.r || 0;
          }
          let da = curA - drag.lastA;
          while (da > Math.PI) da -= Math.PI * 2;
          while (da < -Math.PI) da += Math.PI * 2;
          drag.lastA = curA;
          drag.accR = Math.max(-3600, Math.min(3600, drag.accR + (da * (slowMoveMode ? 0.25 : 1)) / dg));
          let r = cfg.animMethod === 'kf'
            ? drag.accR
            : (((drag.accR + 180) % 360 + 360) % 360 - 180);
          if (e.shiftKey) r = Math.round(r / 15) * 15;
          else if (allowSnap) {
            const near = Math.round(r / 45) * 45;
            if (Math.abs(r - near) <= 2.5) r = near;
          }
          if (cfg.animMethod !== 'kf' && r === -180) r = 180;
          fk0.r = R2(r);
        }
        showHud(`${slowMoveMode ? '0.25× · ' : ''}${fld.name} ${getDispRot(fk0)}°`);
      } else if (drag.mode === 'scale') {
        const piv = drag.pivW || drag.ctrW;
        const ratio = Math.max(0.05, Math.min(10, (Math.hypot(wx - piv.x, wy - piv.y) || 1) / (drag.d0 || 1)));
        const sx0 = drag.o.sx == null ? 100 : drag.o.sx;
        const sy0 = drag.o.sy == null ? 100 : drag.o.sy;
        fk0.sx = R2(Math.sign(sx0 || 1) * Math.max(5, Math.min(500, Math.abs(sx0) * ratio)));
        fk0.sy = R2(Math.sign(sy0 || 1) * Math.max(5, Math.min(500, Math.abs(sy0) * ratio)));
        showHud(`${pmTag}${fld.name} ${fmtHud(Math.abs(fk0.sx))}% × ${fmtHud(Math.abs(fk0.sy))}%`);
      } else {
        fk0.x = R2(drag.o.x + (wx - drag.wx));
        fk0.y = R2(drag.o.y + (wy - drag.wy));
        showHud(`${pmTag}${fld.name} x:${fmtHud(fk0.x)} y:${fmtHud(fk0.y)}`);
      }
    }
    scheduleDragDraw(true);
    return;
  }

  if (!drag || !layers[sel] || ptrs.size !== 1) return;
  const l = layers[sel];
  const [wx, wy] = pc(e);
  const [rawX, rawY] = lc(l, wx, wy);
  if (!drag.moved) {
    if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < drag.dead) return;
    drag.moved = true;
    snap();
    drag.o = { ...fp(layers[sel], cur) };
    if (!drag.id || drag.id === 'piv') {
      drag.x = rawX;
      drag.y = rawY;
    }
    if (emfRange && !drag.id) {
      const s0 = Math.max(0, Math.min(frames - 1, emfRange.start));
      const s1 = Math.max(s0, Math.min(frames - 1, emfRange.end));
      drag.emf = [];
      for (let i = s0; i <= s1; i++) {
        if (i === cur) continue;
        const kf = l.f[i];
        if (kf && !kf.nk) drag.emf.push({ i, x: kf.x, y: kf.y });
      }
    }
    if (drag.id === 'rot') {
      drag.a0 = Math.atan2(drag.y - drag.o.y, drag.x - drag.o.x);
      drag.lastA = drag.a0;
      drag.accR = drag.o.r || 0;
    }
    syncSelBar();
    if (cfg.animMethod === 'kf') window.TFKF?.syncChrome?.();
  }

  const pmMul = (slowMoveMode || (e.shiftKey && drag.id !== 'rot')) ? 0.25 : 1;
  const gx = drag.grabDx || 0, gy = drag.grabDy || 0;
  const x = (drag.x + (rawX - drag.x) * pmMul) - gx;
  const y = (drag.y + (rawY - drag.y) * pmMul) - gy;
  const fineHud = slowMoveMode || (Z.z || 1) >= 2;
  const fmtHud = v => fineHud ? (Math.round(v * 100) / 100).toFixed(2) : String(R(v));
  const allowSnap = cfg.snap && !slowMoveMode && (Z.z || 1) < 3.5;
  const pmTag = pmMul < 1 ? '0.25× · ' : '';
  const f = fp(l, cur);
  const o = drag.o;
  const s = syms[l.s];
  const k = ks();
  snapG = { x: null, y: null };

  if (!drag.id) {
    let nx = o.x + x - drag.x;
    let ny = o.y + y - drag.y;
    if (allowSnap && !f.pv && s) {
      const thr = 6 * k;
      const off = mat({ ...o, x: 0, y: 0 }, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
      if (Math.abs(nx + off.x - W / 2) < thr) { nx = W / 2 - off.x; snapG.x = W / 2; }
      else if (Math.abs(nx - W / 2) < thr) { nx = W / 2; snapG.x = W / 2; }
      if (Math.abs(ny + off.y - H / 2) < thr) { ny = H / 2 - off.y; snapG.y = H / 2; }
      else if (Math.abs(ny - H / 2) < thr) { ny = H / 2; snapG.y = H / 2; }
    }
    f.x = nx; f.y = ny;
    if (drag.emf && drag.emf.length) {
      const ddx = nx - o.x, ddy = ny - o.y;
      drag.emf.forEach(it => { if (l.f[it.i]) { l.f[it.i].x = it.x + ddx; l.f[it.i].y = it.y + ddy; } });
    }
    showHud(`${pmTag}x:${fmtHud(f.x)} y:${fmtHud(f.y)}`);
  } else if (drag.id === 'piv') {
    try {
      const nx = o.x + (x - drag.x);
      const ny = o.y + (y - drag.y);
      const inv = mat(o, s).inverse();
      const q = inv.transformPoint(new DOMPoint(nx, ny));
      let nax = q.x / Math.max(1, s.w);
      let nay = q.y / Math.max(1, s.h);
      if (allowSnap) {
        const thr = (drag.isTouch ? 12 : 9) * k;
        const cp = mat(o, s).transformPoint(new DOMPoint(0.5 * s.w, 0.5 * s.h));
        if (Math.hypot(nx - cp.x, ny - cp.y) < thr * 1.2) {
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
      showHud(`${pmTag}${tr('pivot')} x:${fmtHud(f.x)} y:${fmtHud(f.y)}`);
    } catch (_) {}
  } else {
    const id = drag.id;
    const dg = Math.PI / 180;
    const cl = (v, a, b) => Math.min(b, Math.max(a, v));

    if (id === 'rot') {
      const vx = rawX - o.x, vy = rawY - o.y;
      if (Math.hypot(vx, vy) > 2 * k) {
        const curA = Math.atan2(vy, vx);
        if (drag.lastA == null) {
          drag.lastA = drag.a0 != null ? drag.a0 : curA;
          drag.accR = o.r || 0;
        }
        let da = curA - drag.lastA;
        while (da > Math.PI) da -= Math.PI * 2;
        while (da < -Math.PI) da += Math.PI * 2;
        drag.lastA = curA;
        drag.accR = cl(drag.accR + (da * (slowMoveMode ? 0.25 : 1)) / dg, -3600, 3600);
        let r = cfg.animMethod === 'kf'
          ? drag.accR
          : (((drag.accR + 180) % 360 + 360) % 360 - 180);
        if (e.shiftKey) {
          r = Math.round(r / 15) * 15;
        } else if (allowSnap) {
          const near = Math.round(r / 45) * 45;
          if (Math.abs(r - near) <= 2.5) r = near;
        }
        if (cfg.animMethod !== 'kf' && r === -180) r = 180;
        f.r = R2(r);
      }
      showHud(`${slowMoveMode ? '0.25× · ' : ''}${getDispRot(f)}°`);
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
        const hx = sgx * hw, hy = sgy * hh;
        if (id.length === 2) {
          const A = [id[1] === 'r' ? -hx : hx, id[0] === 'b' ? -hy : hy];
          const dxA = -2 * A[0], dyA = -2 * A[1];
          const len2 = dxA * dxA + dyA * dyA || 1;
          const proj = ((X - A[0]) * dxA + (Y - A[1]) * dyA) / len2;
          const sc = cl(proj, Math.max(5 / asx, 5 / asy), Math.min(500 / asx, 500 / asy));
          f.sx = sgx * asx * sc;
          f.sy = sgy * asy * sc;
          placeCenter(A[0] * (1 - sc), A[1] * (1 - sc));
        } else if (id === 'l' || id === 'r') {
          const dir = (id === 'r' ? 1 : -1) * sgx;
          const A = -dir * hw;
          const span = Math.max(0, (X - A) * dir);
          const z = cl(span / s.w * 100, 5, 500) / 100 * s.w;
          const P2 = A + dir * z;
          f.sx = sgx * z / s.w * 100;
          placeCenter((P2 + A) / 2, 0);
        } else {
          const dir = (id === 'b' ? 1 : -1) * sgy;
          const A = -dir * hh;
          const span = Math.max(0, (Y - A) * dir);
          const z = cl(span / s.h * 100, 5, 500) / 100 * s.h;
          const P2 = A + dir * z;
          f.sy = sgy * z / s.h * 100;
          placeCenter(0, (P2 + A) / 2);
        }
        showHud(`${pmTag}${fmtHud(Math.abs(f.sx))}% × ${fmtHud(Math.abs(f.sy))}%`);
      } else if (tool === 'skew') {
        const sgx = o.sx < 0 ? -1 : 1, sgy = o.sy < 0 ? -1 : 1;
        const asx = Math.max(5, Math.abs(o.sx)), asy = Math.max(5, Math.abs(o.sy));
        if (id === 't' || id === 'b') f.kx = cl(Math.atan(X / (sgy * asy / 100 * (id === 't' ? -1 : 1) * s.h / 2)) / dg, -60, 60);
        else f.ky = cl(Math.atan(Y / (sgx * asx / 100 * (id === 'r' ? 1 : -1) * s.w / 2)) / dg, -60, 60);
        showHud(`${pmTag}${tr('skew')} x:${fmtHud(f.kx)}° y:${fmtHud(f.ky)}°`);
      } else if (tool === 'persp') {
        const fw = Math.max(1, s.w * Math.abs(o.sx) / 100), hw = Math.abs(X);
        f.p = cl(id[0] === 't' ? 200 * (1 - 2 * hw / fw) : 200 * (2 * hw / fw - 1), -80, 80);
        showHud(`${pmTag}persp: ${fmtHud(f.p)}`);
      }
    }
  }
  scheduleDragDraw(true);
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

    if (isUp && cfg.gestures !== 0 && mt && !mt.moved && !mt.swipeFired && now - mt.t < 380 && mt.max >= 2) {
      if (typeof navigator.vibrate === 'function') navigator.vibrate(8);
      if (mt.max === 2) {
        if (hist.length) { $('#un').click(); toast('Undone'); }
      } else if (mt.max === 3) {
        if (redo.length) { $('#re').click(); toast('Redone'); }
      } else if (mt.max >= 4) {
        if (typeof toggleZenMode === 'function') toggleZenMode();
      }
      syncSelBar();
      return;
    }

    if (d) {
      if (d.id === '__kf') {
        window.TFKF?.onStageUp?.();
        syncSelBar();
        return;
      }
      if (d.id === '__mp') {
        window.TFMotionPoints?.onStageUp?.();
        syncSelBar();
        return;
      }
      if (d.id === '__pc') {
        window.TFPngChars?.onStageUp?.();
        syncSelBar();
        return;
      }
      if (d.id === '__grp') {
        if (d.moved) {
          if (d.mode === 'piv') {
            const fld = lfolders.find(q => q.id === d.fid);
            if (fld && fld.f && fld.f[cur]) commitRotRef(fld.f[cur]);
            pivotMode = false;
            window.TFKF?.exitPivotMode?.();
            showHud(tr('Pivot set — Move mode'), 900);
          } else {
            hideHud(550);
          }
          ui();
        } else if (isUp && d.mode === 'piv') {
          const fld = lfolders.find(q => q.id === d.fid);
          if (fld) {
            if (lastPivTap && lastPivTap.fid === d.fid && now - lastPivTap.t < 360) {
              lastPivTap = null;
              snap();
              centerFolderPivot(fld);
              if (fld.f && fld.f[cur]) commitRotRef(fld.f[cur]);
              showHud(tr('pivot centered'), 1100);
              draw();
              sync();
            } else {
              lastPivTap = { fid: d.fid, t: now };
            }
          }
        }
        syncSelBar();
        return;
      }
      if (d.moved) {
        if (d.id === 'piv') {
          if (layers[sel] && layers[sel].f && layers[sel].f[cur]) {
            commitRotRef(layers[sel].f[cur]);
          }
          pivotMode = false;
          window.TFKF?.exitPivotMode?.();
          showHud(tr('Pivot set — Move mode'), 900);
          sync();
        } else {
          hideHud(550);
        }
        draw();
        if ($('#un')) $('#un').disabled = !hist.length;
        if ($('#re')) $('#re').disabled = !redo.length;
        if (inspOpen && inspTab === 'lay' && typeof window.updateLayerMiniThumbs === 'function') window.updateLayerMiniThumbs();
        if (inspOpen && (inspTab === 'adj' || inspTab === 'fx')) sync();
      } else if (isUp && d.id === 'piv' && layers[sel] && syms[layers[sel].s]) {
        if (lastPivTap && lastPivTap.sel === sel && now - lastPivTap.t < 360) {
          lastPivTap = null;
          snap();
          const cf = fp(layers[sel], cur);
          setAnchor(cf, syms[layers[sel].s], 0.5, 0.5);
          commitRotRef(cf);
          showHud(tr('pivot centered'), 1100);
          draw();
          sync();
        } else {
          lastPivTap = { sel, t: now };
        }
      }
      if (d.pickedNew) {
        if ($('#bcopy')) $('#bcopy').disabled = !layers[sel];
        if ($('#bpaste')) $('#bpaste').disabled = !poseClip || !layers[sel];
        symStrip();
        sync();
      }
      if ((d.moved || d.pickedNew) && window.TFKF) {
        if (typeof window.TFKF.sync === 'function') window.TFKF.sync();
        if (cfg.animMethod === 'kf') {
          if (typeof window.TFKF.renderTimeline === 'function') window.TFKF.renderTimeline();
          if (typeof window.TFKF.syncChrome === 'function') window.TFKF.syncChrome();
        }
      }
      syncSelBar();
      return;
    }

    if (p && !p.moved && isUp && (!mt || mt.max === 1)) {
      if (p.pendingSel >= 0 && layers[p.pendingSel]) {
        lastEmptyTap = null;
        pick(p.pendingSel);
        ui();
      } else if (lastEmptyTap && now - lastEmptyTap.t < 320 && Math.hypot(e.clientX - lastEmptyTap.x, e.clientY - lastEmptyTap.y) < 28) {
        lastEmptyTap = null;
        const atFit = Math.abs((Z.z || 1) - 1) < 0.08 && Math.abs(Z.r || 0) < 1 && Math.hypot(Z.x || 0, Z.y || 0) < 12;
        if (atFit) {
          Z.r = 0;
          zoomAt(e.clientX, e.clientY, 2);
        } else {
          Z = { z: 1, x: 0, y: 0, r: 0 };
          applyZ();
          showHud('100%', 800);
        }
      } else {
        lastEmptyTap = { t: now, x: e.clientX, y: e.clientY };
        if (!p.noDeselect && (sel >= 0 || selFolderId || pivotMode)) {
          commitActiveRotRef();
          sel = -1; selFolderId = null; pivotMode = false;
          ui();
        }
      }
    }
    syncSelBar();
  }
};

stage.onwheel = e => {
  e.preventDefault();
  if (playing) return;
  invalidateStageRect();
  if (e.shiftKey && !e.ctrlKey && !e.metaKey) {
    const mir = stage.classList.contains('mirror-view') ? -1 : 1;
    Z.x -= mir * (e.deltaY || e.deltaX);
    applyZ();
    return;
  }
  const dy = e.deltaMode === 1 ? e.deltaY * 18 : e.deltaMode === 2 ? e.deltaY * 120 : e.deltaY;
  const speed = e.ctrlKey ? 0.0085 : 0.0019;
  const factor = Math.exp(-Math.max(-220, Math.min(220, dy)) * speed);
  zoomAt(e.clientX, e.clientY, Z.z * factor);
};
const resetZoom = () => { Z = { z: 1, x: 0, y: 0, r: 0 }; applyZ(); showHud('100%', 800); };
$('#zp').onclick = () => { Z.z = clampZ(Z.z * 1.25); applyZ(); showHud(R(Z.z * 100) + '%', 800); };
$('#zm').onclick = () => { Z.z = clampZ(Z.z / 1.25); applyZ(); showHud(R(Z.z * 100) + '%', 800); };
$('#zf').onclick = resetZoom;
$('#zpct').onclick = resetZoom;
if ($('#zrot')) $('#zrot').onclick = () => { Z.r = 0; applyZ(); showHud('0°', 700); };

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
  if (cfg.animMethod === 'kf') {
    window.TFKF?.renderTimeline?.();
    window.TFKF?.syncChrome?.();
  }
}
const flipH = () => {
  if (!layers[sel] && folderFlip('x')) return;
  withSel((f, l) => {
    const s = syms[l.s];
    if (!s) { f.sx = -(f.sx || 100); return; }
    const c0 = mat(f, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
    f.sx = -(f.sx || 100);
    const c1 = mat({ ...f, x: 0, y: 0 }, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
    f.x = c0.x - c1.x; f.y = c0.y - c1.y;
  });
};
const flipV = () => {
  if (!layers[sel] && folderFlip('y')) return;
  withSel((f, l) => {
    const s = syms[l.s];
    if (!s) { f.sy = -(f.sy || 100); return; }
    const c0 = mat(f, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
    f.sy = -(f.sy || 100);
    const c1 = mat({ ...f, x: 0, y: 0 }, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
    f.x = c0.x - c1.x; f.y = c0.y - c1.y;
  });
};
const centerSel = () => withSel((f, l) => {
  const s = syms[l.s];
  const curC = s ? mat({ ...f, x: 0, y: 0 }, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2)) : { x: 0, y: 0 };
  f.x = (f.pv ? 0 : W / 2) - curC.x;
  f.y = (f.pv ? 0 : H / 2) - curC.y;
});
const fitSel = () => withSel((f, l) => {
  const s = syms[l.s];
  if (!s || !s.w || !s.h) return;
  const k = Math.min((W * 0.9) / s.w, (H * 0.9) / s.h);
  const sc = Math.max(5, Math.min(500, Math.round(k * 1000) / 10));
  f.sx = (f.sx < 0 ? -1 : 1) * sc;
  f.sy = (f.sy < 0 ? -1 : 1) * sc;
  const curC = mat({ ...f, x: 0, y: 0 }, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
  f.x = (f.pv ? 0 : W / 2) - curC.x;
  f.y = (f.pv ? 0 : H / 2) - curC.y;
});
const resetSel = () => withSel(f => {
  const d = D();
  Object.assign(f, { x: f.pv ? 0 : d.x, y: f.pv ? 0 : d.y, r: 0, sx: 100, sy: 100, kx: 0, ky: 0, p: 0 });
  delete f.ax; delete f.ay; delete f.rRef;
});
const dupLayer = () => {
  const l = layers[sel];
  if (!l || l.ed) return;
  snap(0);
  const c = JSON.parse(JSON.stringify(l));
  c.id = nextLayerId++;
  c.n = l.n + ' ' + tr('copy');
  if (l.draw && syms[l.s]) {
    const src = syms[l.s];
    const fr = src.fr.map(fc => {
      const o = mkc(fc.width, fc.height);
      o.getContext('2d').drawImage(fc, 0, 0);
      o._dirty = 1;
      return o;
    });
    syms.push({ name: c.n, w: src.w, h: src.h, draw: 1, fr, th: makeMiniSymThumb(fr[0]), createdAt: Date.now() });
    c.s = syms.length - 1;
  }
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
if ($('#a-fit')) $('#a-fit').onclick = fitSel;
if ($('#a-rst')) $('#a-rst').onclick = resetSel;
if ($('#a-cpp')) $('#a-cpp').onclick = copyPose;
if ($('#a-psp')) $('#a-psp').onclick = pastePose;
if ($('#bcopy')) $('#bcopy').onclick = copyPose;
if ($('#bpaste')) $('#bpaste').onclick = pastePose;
if ($('#sb-edit-txt')) $('#sb-edit-txt').onclick = () => {
  if (layers[sel] && layers[sel].textMeta) window.__TF_DRAW?.editTextLayer?.(sel);
};
if ($('#sb-fliph')) $('#sb-fliph').onclick = flipH;
if ($('#sb-flipv')) $('#sb-flipv').onclick = flipV;
if ($('#sb-piv')) $('#sb-piv').onclick = () => {
  const fld = getActiveSelFolder();
  const l = layers[sel];
  if (fld) {
    if (fld.lk) return toast('This folder is locked');
  } else if (!l || l.lk || l.isNull) {
    return;
  }
  if (pivotMode) commitActiveRotRef();
  pivotMode = !pivotMode;
  syncSelBar();
  drawOverlay();
  if (inspOpen && inspTab === 'adj') renderParams();
  if (pivotMode) showHud(tr('Drag to move pivot · double-tap to center'), 1800);
};
if ($('#sb-slow')) $('#sb-slow').onclick = () => {
  slowMoveMode = !slowMoveMode;
  syncSelBar();
  showHud(slowMoveMode ? tr('Precision move on (0.25x)') : tr('Precision move off'), 1200);
};
if ($('#sb-mp')) $('#sb-mp').onclick = () => { window.TFMotionPoints?.openWizard?.(); };
if ($('#sb-warp')) $('#sb-warp').onclick = () => {
  window.__TF_DRAW?.openTransformStudio?.('persp');
};
if ($('#sb-adj')) $('#sb-adj').onclick = () => openInsp('adj');
if ($('#sb-del')) $('#sb-del').onclick = delAll;
if ($('#sb-unlock')) $('#sb-unlock').onclick = () => {
  const fld = getActiveSelFolder();
  if (fld) {
    fld.lk = 0;
    dirty++; scheduleSave();
    ui();
    return;
  }
  const l = layers[sel];
  if (!l) return;
  l.lk = 0;
  dirty++; scheduleSave();
  ui();
};

$$('#tt button').forEach(b => {
  b.onclick = () => {
    tool = b.dataset.t;
    if (window.__TF_DRAW && window.__TF_DRAW.active) window.__TF_DRAW.setTool(null);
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
  b.onclick = () => {
    inspTab = b.dataset.it;
    syncPanels();
    if (inspTab === 'adj') renderParams();
    else if (inspTab === 'fx') renderFxRows();
    else if (inspTab === 'lay' && typeof window.updateLayerMiniThumbs === 'function') window.updateLayerMiniThumbs();
  };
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
$('#params').onpointerdown = e => {
  if (e.target.dataset.k && layers[sel]) snap();
  else if (e.target.dataset.fg && selFolderId) snap();
};
$('#params').oninput = e => {
  if (e.target.dataset.fg && selFolderId) {
    const fld = lfolders.find(f => f.id === selFolderId);
    if (!fld || e.target.value === '') return;
    const val = parseNumDec(e.target.value);
    if (!isFinite(val)) return;
    const k = e.target.dataset.fg;
    if (k === 'ox' || k === 'oy') {
      ensureFolderFrames(fld);
      const fm = folderMat(fld, t0());
      const fp0 = folderPose(fld, t0());
      const wPt = fm.transformPoint(new DOMPoint(k === 'ox' ? val : fp0.ox, k === 'oy' ? val : fp0.oy));
      setFolderPivot(fld, wPt.x, wPt.y);
      showHud(`${fld.name} ${tr('pivot')} x:${R(wPt.x)} y:${R(wPt.y)}`, 900);
      draw();
      sync();
      return;
    }
    ensureFolderFrames(fld);
    const fk0 = fld.f[cur];
    if (fk0) {
      delete fk0.nk;
      if (k === 'r') {
        const baseR = isFbfRotRef() && isFinite(fk0.rRef) ? fk0.rRef : 0;
        fk0.r = R2(baseR + val);
        showHud(`${fld.name} ${getDispRot(fk0)}°`, 900);
      } else {
        fk0[k] = k === 'kx' || k === 'ky' ? Math.max(-60, Math.min(60, val)) : (k === 'op' ? Math.max(0, Math.min(100, val)) : val);
      }
    }
    draw();
    return;
  }
  const k = e.target.dataset.k;
  if (!k || e.target.value === '' || !layers[sel]) return;
  const l = layers[sel], f = fp(l, cur), s = syms[l.s];
  if ((k === 'pvx' || k === 'pvy') && s) {
    const val = (parseNumDec(e.target.value) || 0) / 100;
    setAnchor(f, s, k === 'pvx' ? val : axOf(f), k === 'pvy' ? val : ayOf(f));
    commitRotRef(f);
    showHud(`${tr('pivot')} x:${R(f.x)} y:${R(f.y)}`, 1100);
  } else {
    const nv = e.target.type === 'color' ? e.target.value : parseNumDec(e.target.value);
    if (e.target.type !== 'color' && !isFinite(nv)) return;
    if (k === 'r') {
      const baseR = isFbfRotRef() && isFinite(f.rRef) ? f.rRef : 0;
      f.r = R2(baseR + nv);
      showHud(`${getDispRot(f)}°`, 900);
    } else {
      f[k] = nv;
      if (k === 'op') syncLayerOpBadge(sel);
      else if (k === 'x' || k === 'y') showHud(`x:${R2(f.x)} y:${R2(f.y)}`, 900);
      else if (k === 'sx' || k === 'sy') showHud(`${R2(Math.abs(f.sx))}% × ${R2(Math.abs(f.sy))}%`, 900);
    }
  }
  draw();
  sync();
};
$('#params').onclick = e => {
  const kfBtn = e.target.closest('[data-kfbar]');
  if (kfBtn) {
    const a = kfBtn.dataset.kfbar;
    if (a === 'prev') go(-1);
    else if (a === 'next') go(1);
    else if (a === 'tog') toggleKeyframeNow();
    else if (a === 'curve') $('#acurve')?.click();
    else if (a === 'mp') window.TFMotionPoints?.openWizard?.();
    else if (a === 'float') window.TFFloat?.openQuickTransform?.();
    return;
  }
  const etBtn = e.target.closest('[data-edittxt]');
  if (etBtn && layers[sel] && layers[sel].textMeta) {
    window.__TF_DRAW?.editTextLayer?.(sel);
    return;
  }
  const epcBtn = e.target.closest('[data-editpc]');
  if (epcBtn && layers[sel] && layers[sel].pngCharId) {
    window.TFPngChars?.open?.(layers[sel].pngCharId);
    return;
  }
  const eabBtn = e.target.closest('[data-editab]');
  if (eabBtn && layers[sel] && layers[sel].animBgId) {
    window.TFAnimBg?.open?.(layers[sel].animBgId);
    return;
  }
  const fxAdd = e.target.closest('[data-fxadd]');
  if (fxAdd && layers[sel] && window.TFFX && typeof window.TFFX.openBrowser === 'function') {
    window.TFFX.openBrowser(id => {
      const l = layers[sel];
      if (!l) return;
      snap(0);
      window.TFFX.addEffectToLayer(l, id);
      renderFxRows();
      ui();
    });
    return;
  }
  const fgpiv = e.target.closest('[data-fgpiv]');
  if (fgpiv && selFolderId) {
    const fld = getActiveSelFolder();
    if (!fld) return;
    if (fld.lk) return toast('This folder is locked');
    if (fgpiv.dataset.fgpiv === 'mode') {
      if (pivotMode) commitActiveRotRef();
      pivotMode = !pivotMode;
      syncSelBar(); drawOverlay(); renderParams();
      if (pivotMode) showHud(tr('Drag to move pivot · double-tap to center'), 1800);
    } else if (fgpiv.dataset.fgpiv === 'ctr') {
      snap();
      centerFolderPivot(fld);
      if (fld.f && fld.f[cur]) commitRotRef(fld.f[cur]);
      showHud(tr('pivot centered'), 1100);
      draw(); sync();
    }
    return;
  }
  const fgflip = e.target.closest('[data-fgflip]');
  if (fgflip && selFolderId) {
    folderFlip(fgflip.dataset.fgflip);
    return;
  }
  const fgrst = e.target.closest('[data-fgrst]');
  if (fgrst && selFolderId) {
    const fld = lfolders.find(f => f.id === selFolderId);
    if (!fld) return;
    snap(0);
    ensureFolderFrames(fld);
    const fk0 = fld.f[cur];
    if (fk0) {
      delete fk0.nk;
      delete fk0.rRef;
      const b = getFolderLocalBounds(fld, t0());
      fk0.x = b ? (b.x0 + b.x1) / 2 : (isFinite(fld.ox) ? fld.ox : W / 2);
      fk0.y = b ? (b.y0 + b.y1) / 2 : (isFinite(fld.oy) ? fld.oy : H / 2);
      fk0.r = 0; fk0.sx = 100; fk0.sy = 100; fk0.kx = 0; fk0.ky = 0; fk0.op = 100;
      if (b) { fk0.ox = fk0.x; fk0.oy = fk0.y; fld.ox = fk0.x; fld.oy = fk0.y; }
    }
    ui();
    toast('Reset transform');
    return;
  }
  const l = layers[sel];
  if (!l) return;
  const fpp = e.target.closest('[data-fppick]');
  if (fpp) {
    NB = 1; snap(0); NB = 0;
    l.lp = 'SF';
    sfSet(l, +fpp.dataset.fppick);
    renderParams();
    ui();
    return;
  }
  const pvAct = e.target.closest('[data-piv]');
  if (pvAct && syms[l.s]) {
    const s = syms[l.s];
    if (pvAct.dataset.piv === 'mode') {
      if (l.lk) return toast('This layer is locked');
      if (pivotMode) commitActiveRotRef();
      pivotMode = !pivotMode;
      syncSelBar(); drawOverlay(); renderParams();
      if (pivotMode) showHud(tr('Drag to move pivot · double-tap to center'), 1800);
    } else if (pvAct.dataset.piv === 'ctr') {
      snap();
      const cf = fp(l, cur);
      setAnchor(cf, s, 0.5, 0.5);
      commitRotRef(cf);
      showHud(tr('pivot centered'), 1100);
      draw(); sync();
    } else if (pvAct.dataset.piv === 'all') {
      const cf = fp(l, cur), ax = axOf(cf), ay = ayOf(cf);
      snap(0);
      l.f.forEach(fk_ => { if (!fk_.nk) { setAnchor(fk_, s, ax, ay); commitRotRef(fk_); } });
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
  if (t.dataset.fg && selFolderId) {
    const fld = lfolders.find(f => f.id === selFolderId);
    if (!fld) return;
    const val = parseNumDec(t.value);
    if (!isFinite(val)) return;
    snap(0);
    ensureFolderFrames(fld);
    const fk0 = fld.f[cur];
    if (fk0) { delete fk0.nk; fk0[t.dataset.fg] = val; }
    ui();
    return;
  }
  const l = layers[sel];
  if (!l) return;
  if (t.dataset.fplp) {
    snap(0); l.lp = t.value; ui(); return;
  }
  if (t.dataset.fprot) {
    snap(0); fp(l, cur).rotDir = t.value; ui(); return;
  }
  if (t.dataset.fprotn) {
    snap(0); fp(l, cur).rotTimes = Math.max(0, Math.min(50, Math.round(+t.value || 0))); ui(); return;
  }
  if (t.dataset.fpin) {
    snap(0);
    const v = Math.max(0, Math.min(frames - 1, Math.round((+t.value || 1) - 1)));
    l.inF = v === 0 ? null : v;
    if (l.outF != null && l.inF != null && l.outF < l.inF) l.outF = l.inF;
    ui(); return;
  }
  if (t.dataset.fpout) {
    snap(0);
    const v = Math.max(0, Math.min(frames - 1, Math.round((+t.value || frames) - 1)));
    l.outF = v === frames - 1 ? null : v;
    if (l.inF != null && l.outF != null && l.inF > l.outF) l.inF = l.outF;
    ui(); return;
  }
  if (!t.dataset.lk) return;
  const v = t.value ? +t.value : null;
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
  fk[cur] = b.dataset.tw || (cfg.animMethod === 'kf' ? 'hold' : 0);
  if (fk[cur] && fk[cur] !== 'hold' && cur >= frames - 1) toast('Add another frame after this to see motion');
  ui();
};
$('#ez').onchange = e => {
  if (!layers.length) return;
  snap(0);
  fk[cur] = e.target.value || (cfg.animMethod === 'kf' ? 'hold' : 0);
  if (fk[cur] && fk[cur] !== 'hold' && cur >= frames - 1) toast('Tween needs a frame after this one');
  ui();
};
if ($('#open-bez')) $('#open-bez').onclick = () => {
  if (!window.TFBezier || typeof window.TFBezier.open !== 'function') return;
  if (!layers.length) return toast('Add a part first');
  window.TFBezier.open(ezk(fk[cur]), val => {
    snap(0);
    fk[cur] = val;
    if (fk[cur] && cur >= frames - 1) toast('Add another frame after this to see motion');
    ui();
  });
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
function cleanLayerRefs() {
  const ids = new Set(layers.map(l => l.id));
  layers.forEach(l => {
    if (!l || !l.f) return;
    l.f.forEach(kf => {
      if (kf && kf.cl && !ids.has(kf.cl)) kf.cl = null;
      if (kf && kf.pv && !ids.has(kf.pv)) kf.pv = null;
    });
  });
}
function duplicateFolder(fid) {
  const fld = getFolderById(fid);
  if (!fld) return;
  snap(0);
  const cloneRecursive = (srcFld, targetParentId) => {
    const newId = 'lf_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
    const copy = JSON.parse(JSON.stringify(srcFld));
    copy.id = newId;
    copy.parentId = targetParentId || '';
    if (srcFld.id === fid) copy.name = srcFld.name + ' ' + tr('copy');
    copy.order = nextSiblingOrder(copy.parentId);
    lfolders.push(copy);
    layers.filter(l => l.folderId === srcFld.id && !l.ed).forEach(k => {
      const kl = JSON.parse(JSON.stringify(k));
      kl.id = nextLayerId++;
      kl.folderId = newId;
      if (k.draw && syms[k.s]) {
        const src = syms[k.s];
        const newFr = src.fr.map(c => {
          const nc = document.createElement('canvas');
          nc.width = c.width; nc.height = c.height;
          nc.getContext('2d').drawImage(c, 0, 0);
          return nc;
        });
        syms.push({ name: src.name + ' ' + tr('copy'), w: src.w, h: src.h, fr: newFr, th: src.th, draw: 1, fold: '', createdAt: Date.now() });
        kl.s = syms.length - 1;
      }
      layers.push(kl);
    });
    lfolders.filter(cf => cf.id !== newId && cf.parentId === srcFld.id).forEach(cf => cloneRecursive(cf, newId));
    return newId;
  };
  const rootNewId = cloneRecursive(fld, fld.parentId || '');
  syncLayersZOrderFromTree();
  selFolderId = rootNewId;
  sel = -1;
  ui();
  toast('Folder duplicated');
}
async function toggleAlphaLockLayer(l) {
  if (!l || l.lk || l.isNull) return;
  if (!l.draw) {
    if (typeof window.confirmDialog === 'function') {
      const ok = await window.confirmDialog(
        tr('Rasterize for alpha lock?'),
        tr('Alpha lock requires a drawing layer. Convert this layer into a drawing layer now?'),
        tr('Rasterize')
      );
      if (!ok) return;
    }
    if (window.__TF_DRAW && typeof window.__TF_DRAW.rasterizeLayer === 'function') {
      window.__TF_DRAW.rasterizeLayer(layers.indexOf(l));
    } else return;
  }
  snap(0);
  l.alphaLock = l.alphaLock ? 0 : 1;
  ui();
  toast(l.alphaLock ? 'Alpha lock on' : 'Alpha lock off');
}
function delAll() {
  if (selFolderId && !layers[sel]) {
    const fld = getFolderById(selFolderId);
    if (!fld) { selFolderId = null; ui(); return; }
    snap(0);
    const treeIds = getFolderTreeIds(fld.id);
    layers = layers.filter(l => !l.folderId || !treeIds.has(l.folderId) || l.ed);
    lfolders = lfolders.filter(f => !treeIds.has(f.id));
    cleanLayerRefs();
    selFolderId = null;
    sel = Math.min(sel, layers.length - 1);
    ui();
    toast('Folder deleted');
    return;
  }
  if (sel < 0 || !layers[sel]) return;
  if (layers[sel].ed) return toast('This is the symbol layer currently being edited');
  snap(0);
  layers.splice(sel, 1);
  cleanLayerRefs();
  sel = Math.min(sel, layers.length - 1);
  if (sel < 0) cur = 0;
  ui();
  toast('Layer deleted');
}

function createLayerFolder(name, asGroup = false, parentId = '') {
  snap(0);
  const id = 'lf_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 5);
  const pid = parentId && getFolderById(parentId) ? parentId : '';
  const fld = {
    id,
    name: (name || (tr(asGroup ? 'Group' : 'Folder') + ' ' + (lfolders.length + 1))).trim(),
    parentId: pid,
    vis: 1,
    op: 100,
    blend: 'source-over',
    lk: 0,
    group: asGroup ? 1 : 0,
    folded: false,
    order: nextSiblingOrder(pid),
  };
  if (asGroup) ensureFolderFrames(fld);
  if (pid) { const p = getFolderById(pid); if (p) p.folded = false; }
  lfolders.push(fld);
  selFolderId = id;
  sel = -1;
  ui();
  toast(pid ? 'Subfolder created' : (asGroup ? 'Transform group created' : 'Folder created'));
  return id;
}

function openFolderPop(fid, anchor) {
  const fld = getFolderById(fid);
  if (!fld) return;
  const pop = $('#laypop');
  if (!pop) return;
  closePopovers();
  activeLpop = { kind: 'folder', id: fid };
  const items = [
    ['f-rn', 'Rename'],
    ['f-sub', 'New subfolder'],
    ...(cfg.drawMode !== 0 ? [['f-add', 'New drawing layer']] : []),
    ['f-vis', fld.vis === 0 ? 'Show' : 'Hide'],
    ['f-lk', fld.lk ? 'Unlock folder' : 'Lock folder'],
    ['f-grp', fld.group ? 'Convert to plain folder' : 'Enable Transform Group'],
    ['f-dup', 'Duplicate folder'],
  ];
  const targets = lfolders.filter(f => !isFolderDescendant(f.id, fld.id));
  if (targets.length || fld.parentId) {
    items.push(['sep']);
    targets.forEach(f => {
      if (fld.parentId !== f.id) items.push(['f-mv:' + f.id, tr('Move to folder') + ': ' + f.name, false, true]);
    });
    if (fld.parentId) items.push(['f-mv:', 'Remove from folder']);
  }
  items.push(
    ['sep'],
    ['f-mrg', 'Merge folder'],
    ['f-op:100', tr('Opacity') + ': 100%', false, true],
    ['f-op:75', tr('Opacity') + ': 75%', false, true],
    ['f-op:50', tr('Opacity') + ': 50%', false, true],
    ['sep'],
    ['f-ungroup', 'Ungroup folder'],
    ['f-del', 'Delete folder', true],
  );
  pop.innerHTML = items.map(it =>
    it[0] === 'sep'
      ? '<div class="pop-sep"></div>'
      : `<button type="button" class="pmi${it[2] ? ' danger' : ''}" data-la="${esc(it[0])}">${esc(it[3] ? it[1] : tr(it[1]))}</button>`
  ).join('');
  placePopover(pop, anchor, false);
}

function openLayMorePop(li, anchor) {
  const l = layers[li];
  if (!l || l.ed) return;
  const pop = $('#laypop');
  if (!pop) return;
  closePopovers();
  activeLpop = { kind: 'layer', idx: li };
  const items = [
    ['l-rn', 'Rename'],
    ...(!l.isNull ? [['l-alpha', l.alphaLock ? 'Disable alpha lock' : 'Enable alpha lock']] : []),
    ['l-lk', l.lk ? 'Unlock layer' : 'Lock layer'],
    ['l-guide', l.guide ? 'Disable guide layer' : 'Guide layer'],
    ['l-out', l.outline ? 'Disable outline mode' : 'Outline mode'],
    ['sep'],
    ...(!l.draw && !l.isNull ? [['l-rast', 'Rasterize layer']] : []),
    ...(l.draw && !l.lk ? [['l-fill', 'Fill layer']] : []),
    ...(!l.isNull ? [['l-selop', 'Select opacity'], ['l-topart', 'Convert layer to Part']] : []),
    ...(!l.isNull && !l.lk ? [['l-warp', 'Transform (Perspective / Mesh)']] : []),
    ['l-dup', 'Duplicate layer'],
    ['l-ctr', 'Center on canvas'],
    ['l-rst', 'Reset transform'],
  ];
  if (lfolders.length) {
    items.push(['sep']);
    lfolders.forEach(f => {
      if (l.folderId !== f.id) items.push(['l-mv:' + f.id, tr('Move to folder') + ': ' + f.name, false, true]);
    });
    if (l.folderId) items.push(['l-mv:', 'Remove from folder']);
  }
  items.push(['sep']);
  if (li > 0 && !layers[li - 1].ed) items.push(['l-mrg', 'Merge down']);
  if (layers.length > 1) items.push(['l-flat', 'Flatten all']);
  items.push(['l-del', 'Delete layer', true]);
  pop.innerHTML = items.map(it =>
    it[0] === 'sep'
      ? '<div class="pop-sep"></div>'
      : `<button type="button" class="pmi${it[2] ? ' danger' : ''}" data-la="${esc(it[0])}">${esc(it[3] ? it[1] : tr(it[1]))}</button>`
  ).join('');
  placePopover(pop, anchor, true);
}

if ($('#laypop')) $('#laypop').onclick = async e => {
  const b = e.target.closest('[data-la]');
  if (!b || !activeLpop) return;
  const act = b.dataset.la;
  const ctx = activeLpop;
  closePopovers();
  if (ctx.kind === 'folder') {
    const fld = lfolders.find(f => f.id === ctx.id);
    if (!fld) return;
    if (act === 'f-rn') {
      openRn('custom', -1, n => { snap(0); fld.name = n; ui(); }, tr('Rename folder'), fld.name);
    } else if (act === 'f-sub') {
      createLayerFolder('', false, fld.id);
    } else if (act === 'f-add') {
      if (window.__TF_DRAW && typeof window.__TF_DRAW.createDrawLayer === 'function') {
        const res = window.__TF_DRAW.createDrawLayer();
        if (res && res.l) { res.l.folderId = fld.id; res.l.order = nextSiblingOrder(fld.id); fld.folded = false; syncLayersZOrderFromTree(); ui(); }
      }
    } else if (act === 'f-vis') {
      snap(0); fld.vis = fld.vis === 0 ? 1 : 0; ui();
    } else if (act === 'f-lk') {
      snap(0); fld.lk = fld.lk ? 0 : 1; ui();
    } else if (act === 'f-grp') {
      snap(0);
      fld.group = fld.group ? 0 : 1;
      if (fld.group) ensureFolderFrames(fld);
      ui();
      toast(fld.group ? 'Transform group enabled' : 'Plain folder mode');
    } else if (act === 'f-dup') {
      duplicateFolder(fld.id);
    } else if (act.startsWith('f-mv:')) {
      const targetId = act.slice(5);
      if (targetId && isFolderDescendant(targetId, fld.id)) {
        toast('Cannot move folder inside itself');
      } else {
        snap(0);
        const oldParent = fld.parentId || '';
        const nextParent = targetId && getFolderById(targetId) ? targetId : '';
        fld.parentId = nextParent;
        fld.order = nextSiblingOrder(nextParent);
        if (nextParent) { const pf = getFolderById(nextParent); if (pf) pf.folded = false; }
        syncSiblingOrders(oldParent);
        syncLayersZOrderFromTree();
        ui();
        toast('Folder moved');
      }
    } else if (act === 'f-mrg') {
      if (window.__TF_DRAW && typeof window.__TF_DRAW.mergeFolder === 'function') {
        window.__TF_DRAW.mergeFolder(fld.id);
        selFolderId = null;
      }
    } else if (act.startsWith('f-op:')) {
      snap(0); fld.op = Math.max(0, Math.min(100, +act.slice(5) || 100)); ui();
    } else if (act === 'f-ungroup') {
      snap(0);
      const nextParent = fld.parentId || '';
      layers.forEach(l => { if (l.folderId === fld.id) l.folderId = nextParent; });
      lfolders.forEach(cf => { if (cf.parentId === fld.id) cf.parentId = nextParent; });
      lfolders = lfolders.filter(f => f.id !== fld.id);
      syncSiblingOrders(nextParent);
      syncLayersZOrderFromTree();
      if (selFolderId === fld.id) selFolderId = null;
      ui();
      toast('Folder removed');
    } else if (act === 'f-del') {
      snap(0);
      const treeIds = getFolderTreeIds(fld.id);
      layers = layers.filter(l => !l.folderId || !treeIds.has(l.folderId) || l.ed);
      lfolders = lfolders.filter(f => !treeIds.has(f.id));
      cleanLayerRefs();
      if (selFolderId && treeIds.has(selFolderId)) selFolderId = null;
      sel = Math.min(sel, layers.length - 1);
      ui();
      toast('Folder deleted');
    }
    return;
  }
  const li = ctx.idx;
  const l = layers[li];
  if (!l) return;
  sel = li;
  selFolderId = null;
  if (act === 'l-rn') openRn('lay', li);
  else if (act === 'l-alpha') await toggleAlphaLockLayer(l);
  else if (act === 'l-lk') { snap(0); l.lk = l.lk ? 0 : 1; ui(); }
  else if (act === 'l-guide') { snap(0); l.guide = l.guide ? 0 : 1; ui(); toast(l.guide ? 'Guide layer (hidden in export)' : 'Normal layer'); }
  else if (act === 'l-out') { snap(0); l.outline = l.outline ? 0 : 1; ui(); }
  else if (act === 'l-rast') { window.__TF_DRAW?.rasterizeLayer?.(li); }
  else if (act === 'l-fill') { window.__TF_DRAW?.fillActiveLayer?.(); }
  else if (act === 'l-selop') { window.__TF_DRAW?.selectLayerOpacity?.(li); renderLayersList(); }
  else if (act === 'l-topart') { window.__TF_DRAW?.convertLayerToPart?.(li); }
  else if (act === 'l-warp') { window.__TF_DRAW?.openTransformStudio?.('persp'); }
  else if (act === 'l-dup') dupLayer();
  else if (act === 'l-ctr') centerSel();
  else if (act === 'l-rst') resetSel();
  else if (act === 'l-mrg') { window.__TF_DRAW?.mergeLayerDown?.(); }
  else if (act === 'l-flat') {
    if (typeof window.confirmDialog === 'function') {
      const ok = await window.confirmDialog(tr('Flatten all layers?'), tr('Merge all visible layers into one drawing layer on this frame?'), tr('Flatten'));
      if (!ok) return;
    }
    window.__TF_DRAW?.flattenAll?.();
  } else if (act === 'l-del') {
    delAll();
  } else if (act.startsWith('l-mv:')) {
    const targetId = act.slice(5);
    snap(0);
    l.folderId = targetId && lfolders.some(f => f.id === targetId) ? targetId : '';
    if (l.folderId) {
      const fld = lfolders.find(f => f.id === l.folderId);
      if (fld) fld.folded = false;
    }
    ui();
  }
};

// Layers top strip, right action strip & pinned footer wiring
if ($('#ladd-draw')) $('#ladd-draw').onclick = () => {
  if (window.__TF_DRAW && typeof window.__TF_DRAW.createDrawLayer === 'function') {
    const res = window.__TF_DRAW.createDrawLayer();
    if (res && res.l && selFolderId && lfolders.some(f => f.id === selFolderId)) {
      res.l.folderId = selFolderId;
      res.l.order = nextSiblingOrder(selFolderId);
      const pf = getFolderById(selFolderId);
      if (pf) pf.folded = false;
      syncLayersZOrderFromTree();
      selFolderId = null;
      ui();
    }
    if (!window.__TF_DRAW.active) setRailTool('brush');
  }
};
if ($('#ladd-fold')) $('#ladd-fold').onclick = () => createLayerFolder();
if ($('#ladd-dup')) $('#ladd-dup').onclick = () => {
  if (selFolderId) duplicateFolder(selFolderId);
  else dupLayer();
};
if ($('#la-clr')) $('#la-clr').onclick = () => { if (window.__TF_DRAW?.clearActiveLayer) window.__TF_DRAW.clearActiveLayer(); };
if ($('#la-inv')) $('#la-inv').onclick = () => { if (window.__TF_DRAW?.invertActiveLayer) window.__TF_DRAW.invertActiveLayer(); };
if ($('#la-adj')) $('#la-adj').onclick = () => {
  if (layers[sel] || (selFolderId && lfolders.some(f => f.id === selFolderId))) openInsp('adj');
};
if ($('#la-fh')) $('#la-fh').onclick = () => {
  if (selFolderId) {
    const fld = lfolders.find(f => f.id === selFolderId);
    if (!fld) return;
    snap(0);
    ensureFolderFrames(fld);
    const k = fld.f[cur]; delete k.nk; k.sx = -(k.sx == null ? 100 : k.sx);
    ui();
    return;
  }
  flipH();
};
if ($('#la-fv')) $('#la-fv').onclick = () => {
  if (selFolderId) {
    const fld = lfolders.find(f => f.id === selFolderId);
    if (!fld) return;
    snap(0);
    ensureFolderFrames(fld);
    const k = fld.f[cur]; delete k.nk; k.sy = -(k.sy == null ? 100 : k.sy);
    ui();
    return;
  }
  flipV();
};
if ($('#la-mrg')) $('#la-mrg').onclick = () => {
  if (selFolderId && window.__TF_DRAW?.mergeFolder) { window.__TF_DRAW.mergeFolder(selFolderId); selFolderId = null; return; }
  if (window.__TF_DRAW?.mergeLayerDown) window.__TF_DRAW.mergeLayerDown();
};
if ($('#la-del')) $('#la-del').onclick = () => delAll();
if ($('#la-fx')) $('#la-fx').onclick = () => { if (layers[sel]) openInsp('fx'); };
if ($('#la-more')) $('#la-more').onclick = e => {
  e.stopPropagation();
  if (selFolderId) openFolderPop(selFolderId, e.currentTarget);
  else if (layers[sel]) openLayMorePop(sel, e.currentTarget);
};
if ($('#lf-clip')) $('#lf-clip').onclick = () => {
  const l = layers[sel];
  if (!l || sel <= 0 || l.ed || l.isNull) return;
  snap(0);
  const f = fp(l, cur);
  const below = layers[sel - 1];
  const nextCl = f.cl ? null : (below ? below.id : null);
  l.f.forEach(kf => { kf.cl = nextCl; });
  ui();
  toast(nextCl ? 'Clipping mask enabled' : 'Clipping mask disabled');
};
if ($('#lf-alpha')) $('#lf-alpha').onclick = () => {
  const l = layers[sel];
  if (l) toggleAlphaLockLayer(l);
};
if ($('#lay-blend')) $('#lay-blend').onchange = e => {
  const val = e.target.value;
  if (!BLEND_LABELS[val]) return;
  if (selFolderId) {
    const fld = lfolders.find(f => f.id === selFolderId);
    if (!fld) return;
    snap(0); fld.blend = val; ui(); return;
  }
  const l = layers[sel];
  if (!l) return;
  snap(0);
  l.blend = val;
  ui();
};
const setLayFootOp = (val, commit) => {
  const v = Math.max(0, Math.min(100, Math.round(val)));
  if (selFolderId) {
    const fld = lfolders.find(f => f.id === selFolderId);
    if (!fld) return;
    fld.op = v;
    if ($('#lf-op')) $('#lf-op').value = String(v);
    if ($('#lf-op-v')) $('#lf-op-v').textContent = v + '%';
    if (commit) ui();
    else draw();
    return;
  }
  const l = layers[sel];
  if (!l) return;
  fp(l, cur).op = v;
  if ($('#lf-op')) $('#lf-op').value = String(v);
  if ($('#lf-op-v')) $('#lf-op-v').textContent = v + '%';
  syncLayerOpBadge(sel);
  if (commit) ui();
  else draw();
};
if ($('#lf-op')) {
  $('#lf-op').onpointerdown = () => { if (layers[sel] || selFolderId) snap(); };
  $('#lf-op').oninput = e => setLayFootOp(+e.target.value, false);
  $('#lf-op').onchange = e => setLayFootOp(+e.target.value, true);
}
if ($('#lf-op-m')) $('#lf-op-m').onclick = () => {
  if (selFolderId) {
    const fld = lfolders.find(f => f.id === selFolderId);
    if (fld) { snap(); setLayFootOp((fld.op == null ? 100 : fld.op) - 5, true); }
    return;
  }
  const l = layers[sel];
  if (!l) return;
  snap();
  setLayFootOp(fxd(fp(l, cur), 'op') - 5, true);
};
if ($('#lf-op-p')) $('#lf-op-p').onclick = () => {
  if (selFolderId) {
    const fld = lfolders.find(f => f.id === selFolderId);
    if (fld) { snap(); setLayFootOp((fld.op == null ? 100 : fld.op) + 5, true); }
    return;
  }
  const l = layers[sel];
  if (!l) return;
  snap();
  setLayFootOp(fxd(fp(l, cur), 'op') + 5, true);
};

// Layers sheet interactions: drag-to-reorder (with folders), opacity scrub / vis tap, select, detail
(() => {
  const ll = $('#ll');
  if (!ll) return;
  let ldg = null;
  let opdg = null;

  const clearDrop = () => {
    ll.querySelectorAll('.lr-drop-above,.lr-drop-below').forEach(r => r.classList.remove('lr-drop-above', 'lr-drop-below'));
    ll.querySelectorAll('.lf-row.lf-drop,.lf-row.lf-drop-above,.lf-row.lf-drop-below').forEach(r => r.classList.remove('lf-drop', 'lf-drop-above', 'lf-drop-below'));
  };

  ll.addEventListener('pointerdown', e => {
    const lfDrag = e.target.closest('.lf-drag[data-lfdrag]');
    if (lfDrag) {
      e.preventDefault();
      e.stopPropagation();
      const fid = lfDrag.dataset.lfdrag;
      const row = lfDrag.closest('.lf-row');
      if (row) row.classList.add('dragging');
      ldg = { pid: e.pointerId, kind: 'folder', fid, target: null, row };
      try { lfDrag.setPointerCapture(e.pointerId); } catch (_) {}
      return;
    }
    const dragBtn = e.target.closest('.lr-drag[data-drag]');
    if (dragBtn) {
      e.preventDefault();
      e.stopPropagation();
      const li = +dragBtn.dataset.drag;
      const row = dragBtn.closest('.lr');
      if (!row) return;
      row.classList.add('dragging');
      ldg = { pid: e.pointerId, kind: 'layer', li, target: null, row };
      try { dragBtn.setPointerCapture(e.pointerId); } catch (_) {}
      return;
    }
    const eyeBtn = e.target.closest('.lr-eye[data-eye]');
    if (eyeBtn) {
      e.stopPropagation();
      const li = +eyeBtn.dataset.eye;
      const l = layers[li];
      if (!l) return;
      opdg = { pid: e.pointerId, li, el: eyeBtn, isEye: true, sx: e.clientX, sy: e.clientY, scrubbed: false, held: false, t: 0 };
      opdg.t = setTimeout(() => {
        if (!opdg) return;
        opdg = null;
        snap(0);
        l.vis = l.vis ? 0 : 1;
        ui();
        toast(l.vis ? 'Layer visible' : 'Layer hidden on all frames');
      }, 480);
      try { eyeBtn.setPointerCapture(e.pointerId); } catch (_) {}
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
      try { opBtn.setPointerCapture(e.pointerId); } catch (_) {}
    }
  });

  ll.addEventListener('pointermove', e => {
    if (ldg && e.pointerId === ldg.pid) {
      clearDrop();
      ldg.target = null;
      const treeRows = [...ll.querySelectorAll('.lf-row[data-lf], .lr[data-l]')];
      for (const trEl of treeRows) {
        const r = trEl.getBoundingClientRect();
        if (e.clientY < r.top || e.clientY > r.bottom) continue;
        const isFld = trEl.classList.contains('lf-row');
        const yFrac = (e.clientY - r.top) / Math.max(1, r.height);
        if (isFld) {
          const tfid = trEl.dataset.lf;
          if (ldg.kind === 'folder' && isFolderDescendant(tfid, ldg.fid)) return;
          if (yFrac < 0.28) {
            ldg.target = { kind: 'folder', id: tfid, mode: 'above' };
            trEl.classList.add('lf-drop-above');
          } else if (yFrac > 0.72) {
            ldg.target = { kind: 'folder', id: tfid, mode: 'below' };
            trEl.classList.add('lf-drop-below');
          } else {
            ldg.target = { kind: 'folder', id: tfid, mode: 'into' };
            trEl.classList.add('lf-drop');
          }
          return;
        } else {
          const tli = trEl.dataset.l;
          const mode = yFrac < 0.5 ? 'above' : 'below';
          ldg.target = { kind: 'layer', id: tli, mode };
          trEl.classList.add(mode === 'above' ? 'lr-drop-above' : 'lr-drop-below');
          return;
        }
      }
      if (treeRows.length) {
        const last = treeRows[treeRows.length - 1];
        const first = treeRows[0];
        if (e.clientY < first.getBoundingClientRect().top) {
          const isFld = first.classList.contains('lf-row');
          ldg.target = { kind: isFld ? 'folder' : 'layer', id: isFld ? first.dataset.lf : first.dataset.l, mode: 'above' };
          first.classList.add(isFld ? 'lf-drop-above' : 'lr-drop-above');
        } else {
          const isFld = last.classList.contains('lf-row');
          ldg.target = { kind: isFld ? 'folder' : 'layer', id: isFld ? last.dataset.lf : last.dataset.l, mode: 'below' };
          last.classList.add(isFld ? 'lf-drop-below' : 'lr-drop-below');
        }
      }
      return;
    }
    if (opdg && e.pointerId === opdg.pid && !opdg.held) {
      const dx = e.clientX - opdg.sx, dy = e.clientY - opdg.sy;
      if (opdg.isEye) {
        if (Math.hypot(dx, dy) > 10) { clearTimeout(opdg.t); opdg.held = true; }
        return;
      }
      if (!opdg.scrubbed && Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        clearTimeout(opdg.t);
        opdg.held = true;
        return;
      }
      if (!opdg.scrubbed && Math.abs(dx) >= 6) {
        clearTimeout(opdg.t);
        opdg.scrubbed = true;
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
        if (opdg.li === sel) {
          if ($('#lf-op')) $('#lf-op').value = String(val);
          if ($('#lf-op-v')) $('#lf-op-v').textContent = val + '%';
        }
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
      if (e.type === 'pointerup' && d.target) {
        const same = (d.kind === 'folder' && d.target.kind === 'folder' && d.target.id === d.fid) ||
                     (d.kind === 'layer' && d.target.kind === 'layer' && +d.target.id === d.li);
        if (!same) {
          snap(0);
          const ok = placeTreeItem(d.kind, d.kind === 'folder' ? d.fid : d.li, d.target.kind, d.target.id, d.target.mode);
          if (ok) ui();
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
      } else if (!d.held && e.type === 'pointerup' && d.isEye) {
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
    const selAct = e.target.closest('[data-selact]');
    if (selAct) {
      const a = selAct.dataset.selact;
      if (a === 'clear') window.__TF_DRAW?.clearMask?.();
      else if (a === 'inv') window.__TF_DRAW?.invertMask?.();
      else if (a === 'fill') window.__TF_DRAW?.fillMask?.();
      renderLayersList();
      draw();
      return;
    }
    const lbg = e.target.closest('[data-lbg]');
    if (lbg) {
      const m = lbg.dataset.lbg;
      if (m === 'w') { cfg.bgt = 0; cfg.bgPat = 'solid'; cfg.bgc = '#ffffff'; }
      else if (m === 'dk') { cfg.bgt = 0; cfg.bgPat = 'solid'; cfg.bgc = '#000000'; }
      else if (m === 'lc') { cfg.bgt = 1; cfg.bgPat = 'transparent'; }
      dirty++; scheduleSave();
      applyCfg();
      syncCfg();
      renderLayersList();
      if (typeof window.updateLayerMiniThumbs === 'function') window.updateLayerMiniThumbs();
      if (typeof window.invalidateThumbs === 'function') window.invalidateThumbs();
      if (typeof thumbs === 'function') thumbs();
      return;
    }
    const lfEye = e.target.closest('[data-lfeye]');
    if (lfEye) {
      e.stopPropagation();
      const fld = lfolders.find(f => f.id === lfEye.dataset.lfeye);
      if (fld) { snap(0); fld.vis = fld.vis === 0 ? 1 : 0; ui(); }
      return;
    }
    const lfMenu = e.target.closest('[data-lfmenu]');
    if (lfMenu) {
      e.stopPropagation();
      openFolderPop(lfMenu.dataset.lfmenu, lfMenu);
      return;
    }
    const lfTog = e.target.closest('[data-lftog]');
    if (lfTog) {
      e.stopPropagation();
      const fld = lfolders.find(f => f.id === lfTog.dataset.lftog);
      if (fld) { fld.folded = !fld.folded; renderLayersList(); window.updateLayerMiniThumbs(); }
      return;
    }
    const lfRow = e.target.closest('.lf-row[data-lf]');
    if (lfRow) {
      if (e.target.closest('.lf-drag')) return;
      const fld = lfolders.find(f => f.id === lfRow.dataset.lf);
      if (fld) {
        if (selFolderId !== fld.id) pivotMode = false;
        selFolderId = fld.id;
        sel = -1;
        ui();
      }
      return;
    }
    if (e.target.closest('.lr-drag, .lr-op, .lr-eye')) return;
    const det = e.target.closest('.lr-more[data-det]');
    if (det) {
      pick(+det.dataset.det);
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
    const lfRow = e.target.closest('.lf-row[data-lf]');
    if (lfRow && !e.target.closest('button')) {
      const fld = lfolders.find(f => f.id === lfRow.dataset.lf);
      if (fld) openRn('custom', -1, n => { snap(0); fld.name = n; ui(); }, 'Rename folder', fld.name);
      return;
    }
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
  const fbf = typeof isFbfMode === 'function' ? isFbfMode() : (cfg.animMethod !== 'kf');
  layers.forEach(l => {
    const base = fp(l, cur);
    const nf = { ...base, ...(kind === 2 ? { v: 0 } : {}) };
    delete nf.nk;
    if (l.draw && fbf && window.__TF_DRAW && typeof window.__TF_DRAW.duplicateDrawCel === 'function') {
      nf.sf = window.__TF_DRAW.duplicateDrawCel(l, cur, kind === 1 ? 1 : 0);
      nf.v = kind === 2 ? 0 : 1;
    }
    l.f.splice(cur + 1, 0, nf);
    if (l.len != null) l.len++;
  });
  lfolders.forEach(fld => {
    if (folderHasXform(fld)) {
      ensureFolderFrames(fld);
      const base = { ...folderPose(fld, t0()) };
      delete base.nk;
      fld.f.splice(cur + 1, 0, base);
    }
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
  dirty++; scheduleSave();
  if (playing) { stopPlay(); togglePlay(); }
};

// Inline fullscreen playback on stage (hides HUD, shows tap-to-stop text, restores starting frame on stop)
let _playStartFrame = 0;
let _playSavedZ = null;
let _playRefitRaf = 0;
function stopPlay() {
  if (!playing) return;
  playing = 0;
  if (_playRefitRaf) { cancelAnimationFrame(_playRefitRaf); _playRefitRaf = 0; }
  document.body.classList.remove('playing');
  const ov = $('#play-stop-ov');
  if (ov) ov.classList.add('off');
  cancelAnimationFrame(playT);
  playT = 0;
  if (window.__TF_AUDIO && typeof window.__TF_AUDIO.stop === 'function') window.__TF_AUDIO.stop();
  const b = $('#playline');
  if (b) { b.classList.remove('on', 'playing'); b.dataset.ic = 'play'; b.innerHTML = icHTML('play'); }
  cur = Math.max(0, Math.min(Math.max(0, frames - 1), _playStartFrame));
  const fcnt = $('#fcnt');
  if (fcnt) fcnt.textContent = `${cur + 1} / ${frames}`;
  const fpB = $('#fprev'), fnB = $('#fnext');
  if (fpB) fpB.disabled = cur <= 0;
  if (fnB) fnB.disabled = cur >= frames - 1;
  if (_playSavedZ) {
    Z.x = _playSavedZ.x;
    Z.y = _playSavedZ.y;
    Z.z = _playSavedZ.z;
    Z.r = _playSavedZ.r || 0;
    stage.classList.toggle('mirror-view', !!_playSavedZ.mir);
    _playSavedZ = null;
  }
  if (typeof window.invalidateStageRect === 'function') window.invalidateStageRect();
  fit();
  applyZ();
  _playRefitRaf = requestAnimationFrame(() => {
    _playRefitRaf = 0;
    if (playing || document.body.classList.contains('hub-open')) return;
    if (typeof window.invalidateStageRect === 'function') window.invalidateStageRect();
    fit();
    applyZ();
    draw(true);
  });
  if (window.TFKF && typeof window.TFKF.syncChrome === 'function') window.TFKF.syncChrome();
  if (typeof window.syncPlayhead === 'function') window.syncPlayhead();
  syncSelBar();
  draw();
}
function togglePlay() {
  const hasAud = !!(window.__TF_AUDIO && typeof window.__TF_AUDIO.hasClips === 'function' && window.__TF_AUDIO.hasClips());
  if (!layers.length && !hasAud) return toast('Import and add a part first');
  if (playing) { stopPlay(); return; }
  if (_playRefitRaf) { cancelAnimationFrame(_playRefitRaf); _playRefitRaf = 0; }
  _playStartFrame = cur;
  _playSavedZ = {
    x: Z.x,
    y: Z.y,
    z: Z.z,
    r: Z.r || 0,
    mir: stage.classList.contains('mirror-view'),
  };
  playing = 1;
  const T0 = Math.max(1, tot());
  const getLoopTicks = T => {
    if (!loopRange) return [0, T];
    const sf = Math.max(0, Math.min(frames - 1, loopRange.start));
    const ef = Math.max(sf, Math.min(frames - 1, loopRange.end));
    const a = ts(sf), b = Math.min(T, ts(ef) + (durs[ef] || 1));
    return b > a ? [a, b] : [0, T];
  };
  const [initA, initB] = getLoopTicks(T0);
  playTick = (t0() < initA || t0() >= initB) ? initA : t0();
  document.body.classList.add('playing');
  stage.classList.remove('mirror-view');
  const ov = $('#play-stop-ov');
  const ovTxt = $('#play-stop-txt');
  if (ovTxt) ovTxt.textContent = tr('Tap to stop animation');
  if (ov) ov.classList.remove('off');
  const b = $('#playline');
  if (b) { b.classList.add('on'); b.dataset.ic = 'pause'; b.innerHTML = icHTML('pause'); }
  Z.x = 0; Z.y = 0; Z.z = 1; Z.r = 0;
  if (typeof window.invalidateStageRect === 'function') window.invalidateStageRect();
  fit();
  applyZ();
  const rate = Math.max(1, fps || 12);
  let lastNow = performance.now();
  let acc = 0;
  _playRefitRaf = requestAnimationFrame(() => {
    _playRefitRaf = 0;
    if (!playing) return;
    if (typeof window.invalidateStageRect === 'function') window.invalidateStageRect();
    fit();
    applyZ();
    renderStageOnly();
  });
  if (window.__TF_AUDIO && typeof window.__TF_AUDIO.playFrom === 'function') {
    window.__TF_AUDIO.playFrom(playTick / rate);
  }
  renderStageOnly();
  drawOverlay();
  syncSelBar();
  const step = now => {
    if (!playing) return;
    const dt = Math.min(0.25, Math.max(0, (now - lastNow) / 1000));
    lastNow = now;
    acc += dt * (fps || 12);
    const adv = Math.floor(acc);
    if (adv >= 1) {
      acc -= adv;
      const T = Math.max(1, tot());
      const [la, lb] = getLoopTicks(T);
      const span = Math.max(1, lb - la);
      const prevTick = playTick;
      playTick = la + (((playTick - la) + adv) % span);
      if (playTick < prevTick && window.__TF_AUDIO && typeof window.__TF_AUDIO.playFrom === 'function') {
        window.__TF_AUDIO.playFrom(playTick / Math.max(1, fps || 12));
      }
      const nextCur = Math.max(0, Math.min(frames - 1, fi(playTick)));
      if (nextCur !== cur) {
        cur = nextCur;
      }
      renderStageOnly();
      if (typeof ovDraw === 'function' && cfg.inf) ovDraw();
    }
    playT = requestAnimationFrame(step);
  };
  playT = requestAnimationFrame(step);
}
$('#playline').onclick = togglePlay;
if ($('#play-stop-ov')) {
  $('#play-stop-ov').onclick = e => { e.preventDefault(); e.stopPropagation(); stopPlay(); };
}

// Modal preview (renders virtual camera!)
function pshow() {
  const pc = $('#pc');
  const isTr = !!(cfg.bgt || cfg.bgPat === 'transparent');
  pc.classList.toggle('trans', isTr);
  const g = pc.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, W, H);
  window.__TF_EXPORTING = true;
  try { render(g, pt, 1); } finally { window.__TF_EXPORTING = false; }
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
  if ($('#onout')) $('#onout').checked = !!cfg.onout;
  if ($('#onkf')) $('#onkf').checked = !!cfg.onkf;
  if ($('#oncolB')) $('#oncolB').value = cfg.oncolB || '#ef4444';
  if ($('#oncolA')) $('#oncolA').value = cfg.oncolA || '#22c55e';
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
$('#onp').oninput = e => { cfg.onp = Math.max(0, Math.min(10, +e.target.value || 0)); saveCfg(); draw(); };
$('#onf').oninput = e => { cfg.onf = Math.max(0, Math.min(10, +e.target.value || 0)); saveCfg(); draw(); };
$('#onop').oninput = e => { cfg.onop = Math.max(10, Math.min(80, +e.target.value || 40)); saveCfg(); draw(); };
if ($('#oncol')) $('#oncol').onchange = e => { cfg.oncol = e.target.checked ? 1 : 0; saveCfg(); draw(); };
if ($('#onout')) $('#onout').onchange = e => { cfg.onout = e.target.checked ? 1 : 0; saveCfg(); draw(); };
if ($('#onkf')) $('#onkf').onchange = e => { cfg.onkf = e.target.checked ? 1 : 0; saveCfg(); draw(); };
if ($('#oncolB')) $('#oncolB').oninput = e => { cfg.oncolB = e.target.value; saveCfg(); draw(); };
if ($('#oncolA')) $('#oncolA').oninput = e => { cfg.oncolA = e.target.value; saveCfg(); draw(); };

function openMorePop(anchor) {
  const pop = $('#morepop');
  if (!pop) return;
  if (!pop.classList.contains('off')) { pop.classList.add('off'); syncMoreBtn(); return; }
  closePopovers();
  const isSheet = cfg.tlMode === 'sheet';
  const items = [
    ['save', 'Save', false],
    ['backup', 'Save as (.forgue)...', false],
    ['open', 'Open project (.forgue)', false],
    ['exp', 'Export...', false],
    ['sep'],
    ['projcfg', 'Project settings', false],
    ['canvas', 'Canvas', false],
    ['imp', 'Import spritemap', false],
    ['sep'],
    ['onionc', 'Onion skin settings', false],
    ['grid', 'Guide grid', !!cfg.grid],
    ['snap', 'Guides & snapping', !!cfg.snap],
    ['bga', 'Striped background', cfg.bgAnim !== 0],
    ['sep'],
    ['grp', 'Animations (groups)', false],
    ...(cfg.animMethod === 'kf' ? [] : [['tlm', isSheet ? 'Frame card timeline' : 'Layer sheet timeline', false]]),
    ['loop', 'Loop playback range', !!loopRange],
    ['emf', 'Edit multiple frames', !!emfRange],
    ['bake2', 'Bake keyframes (2s)', false],
    ['bake1', 'Bake keyframes (1s)', false],
    ['revf', 'Reverse frames', false],
    ['dist', 'Distribute to layers', false],
    ['sep'],
    ['prev', 'Camera preview', false],
    ['camstudio', 'Camera Editor', !!(window.CAM && window.CAM.on)],
    ['mp', 'Motion Path', false],
    ['fxfloat', 'Floating transform', !!(window.TFFloat && window.TFFloat.get && window.TFFloat.get('xform') && window.TFFloat.get('xform').isOpen())],
    ['pngchar', 'PNG Characters', !!(window.TFPngChars && window.TFPngChars.isActive && window.TFPngChars.isActive())],
    ['animbg', 'Animated background', !!(window.TFAnimBg && window.TFAnimBg.isActive && window.TFAnimBg.isActive())],
    ['aud', 'Audio editor', !!(window.__TF_AUDIO && window.__TF_AUDIO.hasClips && window.__TF_AUDIO.hasClips())],
    ['mus', 'Music playlist', !!(window.__SMM_MUS_PLAYING && window.__SMM_MUS_PLAYING())],
    ['zen', 'Zen fullscreen', document.body.classList.contains('zen-mode')],
    ['view', 'View mode', false],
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
    else if (a === 'canvas') openCanvasMenu();
    else if (a === 'onionc') openOnionPop($('#bonion'));
    else if (a === 'grid') { cfg.grid = cfg.grid ? 0 : 1; applyCfg(); }
    else if (a === 'snap') { cfg.snap = cfg.snap ? 0 : 1; applyCfg(); }
    else if (a === 'bga') { cfg.bgAnim = cfg.bgAnim === 0 ? 1 : 0; applyCfg(); syncCfg(); }
    else if (a === 'grp') openGrp();
    else if (a === 'tlm') setTlMode(cfg.tlMode === 'sheet' ? 'cards' : 'sheet');
    else if (a === 'loop') { if (typeof toggleLoopRange === 'function') toggleLoopRange(); }
    else if (a === 'emf') { if (typeof toggleEmfRange === 'function') toggleEmfRange(); }
    else if (a === 'bake1') { if (typeof bakeKeyframes === 'function') bakeKeyframes(1); }
    else if (a === 'bake2') { if (typeof bakeKeyframes === 'function') bakeKeyframes(2); }
    else if (a === 'revf') { if (typeof reverseFrames === 'function') reverseFrames(); }
    else if (a === 'dist') { if (typeof distributeToLayers === 'function') distributeToLayers(); }
    else if (a === 'zen') { if (typeof toggleZenMode === 'function') toggleZenMode(); }
    else if (a === 'prev') { if ($('#pl')) $('#pl').click(); }
    else if (a === 'camstudio') { window.CAM?.openStudio?.(); }
    else if (a === 'mp') { window.TFMotionPoints?.openWizard?.(); }
    else if (a === 'fxfloat') { window.TFFloat?.openQuickTransform?.(); }
    else if (a === 'pngchar') { if (window.TFPngChars?.isActive?.()) window.TFPngChars.open(); else window.TFPngChars?.addLayer?.(); }
    else if (a === 'animbg') { if (window.TFAnimBg?.isActive?.()) window.TFAnimBg.open(); else window.TFAnimBg?.addLayer?.('gradient'); }
    else if (a === 'aud') { if (window.__TF_AUDIO && typeof window.__TF_AUDIO.open === 'function') window.__TF_AUDIO.open(); }
    else if (a === 'mus') { if (typeof window.openMusicModal === 'function') window.openMusicModal(); }
    else if (a === 'view') vmSet(1);
    else if (a === 'save') saveProj(false);
    else if (a === 'backup') saveProj(true);
    else if (a === 'open') $('#fpj').click();
    else if (a === 'imp') $('#fsm').click();
    else if (a === 'hub') {
      if (typeof window.openPj === 'function') await window.openPj();
      else if (typeof window.openHub === 'function') { stopPlay(); window.openHub(); }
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
// Canvas (Tela) 3x3 menu: size/anchor, crop, resize/DPI, color mode, rotate 90°, flip H/V
function _layerVisualCenter(f, s) {
  if (!s) return { x: f.x || 0, y: f.y || 0 };
  try { return mat(f, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2)); }
  catch (_) { return { x: f.x || 0, y: f.y || 0 }; }
}
function _setLayerVisualCenter(f, s, nx, ny) {
  if (!s) { f.x = nx; f.y = ny; return; }
  try {
    const c0 = mat({ ...f, x: 0, y: 0 }, s).transformPoint(new DOMPoint(s.w / 2, s.h / 2));
    f.x = nx - c0.x;
    f.y = ny - c0.y;
  } catch (_) {
    f.x = nx; f.y = ny;
  }
}
function _shiftCanvasGeo(dx, dy, newW, newH) {
  const nw = Math.max(16, Math.min(4096, Math.round(newW)));
  const nh = Math.max(16, Math.min(4096, Math.round(newH)));
  stopPlay();
  snap(0);
  const xformIds = new Set(lfolders.filter(folderHasXform).map(q => q.id));
  lfolders.forEach(fld => {
    if (!folderHasXform(fld)) return;
    fld.ox = (isFinite(fld.ox) ? fld.ox : W / 2) + dx;
    fld.oy = (isFinite(fld.oy) ? fld.oy : H / 2) + dy;
    (fld.f || []).forEach(f => {
      if (isFinite(f.x)) f.x += dx;
      if (isFinite(f.y)) f.y += dy;
    });
  });
  layers.forEach(l => {
    if (l.folderId && xformIds.has(l.folderId)) return;
    (l.f || []).forEach(f => {
      if (f.pv) return;
      if (isFinite(f.x)) f.x += dx;
      if (isFinite(f.y)) f.y += dy;
    });
  });
  setCanvas(nw, nh);
  dirty++; scheduleSave();
  if (typeof window.renderLayersList === 'function') window.renderLayersList();
  ui();
}
function _scaleCanvasGeo(newW, newH) {
  const nw = Math.max(16, Math.min(4096, Math.round(newW)));
  const nh = Math.max(16, Math.min(4096, Math.round(newH)));
  if (nw === W && nh === H) return;
  const kx = nw / Math.max(1, W), ky = nh / Math.max(1, H);
  stopPlay();
  snap(0);
  lfolders.forEach(fld => {
    if (!folderHasXform(fld)) return;
    fld.ox = (isFinite(fld.ox) ? fld.ox : W / 2) * kx;
    fld.oy = (isFinite(fld.oy) ? fld.oy : H / 2) * ky;
    (fld.f || []).forEach(f => {
      if (isFinite(f.x)) f.x *= kx;
      if (isFinite(f.y)) f.y *= ky;
    });
  });
  layers.forEach(l => {
    (l.f || []).forEach(f => {
      if (isFinite(f.x)) f.x *= kx;
      if (isFinite(f.y)) f.y *= ky;
      if (!f.pv) {
        f.sx = (isFinite(f.sx) ? f.sx : 100) * kx;
        f.sy = (isFinite(f.sy) ? f.sy : 100) * ky;
      }
    });
  });
  setCanvas(nw, nh);
  dirty++; scheduleSave();
  ui();
}
function _rotateCanvas90(dir) {
  stopPlay();
  snap(0);
  const cx = W / 2, cy = H / 2;
  const nw = H, nh = W;
  const ncx = nw / 2, ncy = nh / 2;
  const xformIds = new Set(lfolders.filter(folderHasXform).map(q => q.id));
  lfolders.forEach(fld => {
    if (!folderHasXform(fld)) return;
    const ox = isFinite(fld.ox) ? fld.ox : cx, oy = isFinite(fld.oy) ? fld.oy : cy;
    (fld.f || []).forEach(f => {
      const fx = isFinite(f.x) ? f.x : ox, fy = isFinite(f.y) ? f.y : oy;
      const dx = fx - cx, dy = fy - cy;
      f.x = dir > 0 ? (ncx - dy) : (ncx + dy);
      f.y = dir > 0 ? (ncy + dx) : (ncy - dx);
      f.r = Math.round(((f.r || 0) + (dir > 0 ? 90 : -90)) * 100) / 100;
    });
  });
  layers.forEach(l => {
    if (l.folderId && xformIds.has(l.folderId)) return;
    const s = syms[l.s];
    (l.f || []).forEach(f => {
      if (f.pv) return;
      const c0 = _layerVisualCenter(f, s);
      const dx = c0.x - cx, dy = c0.y - cy;
      const nx = dir > 0 ? (ncx - dy) : (ncx + dy);
      const ny = dir > 0 ? (ncy + dx) : (ncy - dx);
      f.r = Math.round(((f.r || 0) + (dir > 0 ? 90 : -90)) * 100) / 100;
      _setLayerVisualCenter(f, s, nx, ny);
    });
  });
  setCanvas(nw, nh);
  dirty++; scheduleSave();
  ui();
  toast(dir > 0 ? 'Rotate Right' : 'Rotate Left');
}
function _flipCanvas(axis) {
  stopPlay();
  snap(0);
  const cx = W / 2, cy = H / 2;
  const xformIds = new Set(lfolders.filter(folderHasXform).map(q => q.id));
  lfolders.forEach(fld => {
    if (!folderHasXform(fld)) return;
    const ox = isFinite(fld.ox) ? fld.ox : cx, oy = isFinite(fld.oy) ? fld.oy : cy;
    (fld.f || []).forEach(f => {
      const fx = isFinite(f.x) ? f.x : ox, fy = isFinite(f.y) ? f.y : oy;
      if (axis === 'h') {
        f.x = W - fx;
        f.sx = -(isFinite(f.sx) ? f.sx : 100);
      } else {
        f.y = H - fy;
        f.sy = -(isFinite(f.sy) ? f.sy : 100);
      }
      f.r = -(f.r || 0);
      f.kx = -(f.kx || 0);
      f.ky = -(f.ky || 0);
    });
  });
  layers.forEach(l => {
    if (l.folderId && xformIds.has(l.folderId)) return;
    const s = syms[l.s];
    (l.f || []).forEach(f => {
      if (f.pv) return;
      const c0 = _layerVisualCenter(f, s);
      const nx = axis === 'h' ? (W - c0.x) : c0.x;
      const ny = axis === 'v' ? (H - c0.y) : c0.y;
      if (axis === 'h') f.sx = -(isFinite(f.sx) ? f.sx : 100);
      else f.sy = -(isFinite(f.sy) ? f.sy : 100);
      f.r = -(f.r || 0);
      f.kx = -(f.kx || 0);
      f.ky = -(f.ky || 0);
      _setLayerVisualCenter(f, s, nx, ny);
    });
  });
  dirty++; scheduleSave();
  draw();
  ui();
  toast(axis === 'h' ? 'Flip Horizontal' : 'Flip Vertical');
}
function _cropCanvasToContent() {
  const tmp = document.createElement('canvas');
  tmp.width = W; tmp.height = H;
  const g = tmp.getContext('2d', { willReadFrequently: true });
  try { render(g, t0(), 0); } catch (_) { tmp.width = 0; tmp.height = 0; return; }
  const b = bboxT(tmp, 4);
  tmp.width = 0; tmp.height = 0;
  if (!b) return toast('Nothing visible to crop');
  const [x0, y0, x1, y1] = b;
  const nw = Math.max(16, x1 - x0), nh = Math.max(16, y1 - y0);
  if (x0 === 0 && y0 === 0 && nw === W && nh === H) return toast('Canvas cropped');
  _shiftCanvasGeo(-x0, -y0, nw, nh);
  toast('Canvas cropped');
}

function openCanvasMenu(view = 'grid') {
  const md = $('#canvasmd');
  if (!md) return;
  let anchorX = 1, anchorY = 1;
  const renderView = v => {
    const closeBtn = `<button type="button" class="ibtn sm" id="cv-x" aria-label="${esc(tr('Close'))}" data-ic="x"></button>`;
    const backBtn = `<button type="button" class="ibtn sm" id="cv-back" aria-label="${esc(tr('Back'))}" data-ic="back"></button>`;
    if (v === 'size') {
      const arrows = ['↖','↑','↗','←','•','→','↙','↓','↘'];
      md.innerHTML =
        `<div class="card card-canvas">` +
          `<div class="mhead">${backBtn}<h2>${esc(tr('Change Canvas Size'))}</h2>${closeBtn}</div>` +
          `<div class="cv-sub">` +
            `<div class="cv-wh">` +
              `<label>${esc(tr('Width (px)'))}<input type="number" id="cv-w" min="16" max="4096" value="${W}"></label>` +
              `<label>${esc(tr('Height (px)'))}<input type="number" id="cv-h" min="16" max="4096" value="${H}"></label>` +
            `</div>` +
            `<div style="text-align:center;font-size:11.5px;color:var(--mut);font-weight:600">${esc(tr('Anchor point'))}</div>` +
            `<div class="cv-anchor" id="cv-anc">${arrows.map((ar, i) => {
              const ax = i % 3, ay = Math.floor(i / 3);
              return `<button type="button" data-ax="${ax}" data-ay="${ay}" class="${ax === anchorX && ay === anchorY ? 'on' : ''}">${ar}</button>`;
            }).join('')}</div>` +
            `<div class="mfoot"><button type="button" class="btn-ghost" id="cv-cancel">${esc(tr('Cancel'))}</button><button type="button" class="btn-primary" id="cv-ok">${esc(tr('Apply'))}</button></div>` +
          `</div>` +
        `</div>`;
      md.querySelectorAll('#cv-anc button').forEach(b => {
        b.onclick = () => {
          anchorX = +b.dataset.ax; anchorY = +b.dataset.ay;
          md.querySelectorAll('#cv-anc button').forEach(x => x.classList.toggle('on', x === b));
        };
      });
      $('#cv-ok').onclick = () => {
        const nw = Math.max(16, Math.min(4096, Math.round(+$('#cv-w').value || W)));
        const nh = Math.max(16, Math.min(4096, Math.round(+$('#cv-h').value || H)));
        const dx = Math.round((nw - W) * (anchorX / 2));
        const dy = Math.round((nh - H) * (anchorY / 2));
        _shiftCanvasGeo(dx, dy, nw, nh);
        md.classList.add('off');
        toast('Canvas resized');
      };
    } else if (v === 'resize') {
      md.innerHTML =
        `<div class="card card-canvas">` +
          `<div class="mhead">${backBtn}<h2>${esc(tr('Resize'))} · DPI</h2>${closeBtn}</div>` +
          `<div class="cv-sub">` +
            `<div class="cv-wh">` +
              `<label>${esc(tr('Width (px)'))}<input type="number" id="cv-rw" min="16" max="4096" value="${W}"></label>` +
              `<label>${esc(tr('Height (px)'))}<input type="number" id="cv-rh" min="16" max="4096" value="${H}"></label>` +
            `</div>` +
            `<div class="cv-wh">` +
              `<label>DPI<input type="number" id="cv-dpi" min="72" max="1200" value="${cfg.canvasDpi || 300}"></label>` +
              `<label>${esc(tr('Lock ratio'))}<input type="checkbox" id="cv-lk" class="sw" checked style="margin-top:8px"></label>` +
            `</div>` +
            `<div class="mfoot"><button type="button" class="btn-ghost" id="cv-cancel">${esc(tr('Cancel'))}</button><button type="button" class="btn-primary" id="cv-rok">${esc(tr('Apply'))}</button></div>` +
          `</div>` +
        `</div>`;
      const ratio = W / Math.max(1, H);
      $('#cv-rw').oninput = () => { if ($('#cv-lk').checked) $('#cv-rh').value = Math.max(16, Math.round((+$('#cv-rw').value || W) / ratio)); };
      $('#cv-rh').oninput = () => { if ($('#cv-lk').checked) $('#cv-rw').value = Math.max(16, Math.round((+$('#cv-rh').value || H) * ratio)); };
      $('#cv-rok').onclick = () => {
        cfg.canvasDpi = Math.max(72, Math.min(1200, Math.round(+$('#cv-dpi').value || 300)));
        saveCfg();
        const nw = Math.max(16, Math.min(4096, Math.round(+$('#cv-rw').value || W)));
        const nh = Math.max(16, Math.min(4096, Math.round(+$('#cv-rh').value || H)));
        _scaleCanvasGeo(nw, nh);
        md.classList.add('off');
        toast('Canvas resized');
      };
    } else if (v === 'color') {
      const curM = cfg.colorMode || 'normal';
      md.innerHTML =
        `<div class="card card-canvas">` +
          `<div class="mhead">${backBtn}<h2>${esc(tr('Color Mode'))}</h2>${closeBtn}</div>` +
          `<div class="cv-cm-list" style="margin-top:10px">` +
            [['normal', 'Normal'], ['gray', 'Grayscale'], ['sepia', 'Sepia']].map(([k, lb]) =>
              `<button type="button" class="cv-cm-btn${curM === k ? ' on' : ''}" data-cm="${k}"><span>${esc(tr(lb))}</span><span>${curM === k ? '✓' : ''}</span></button>`
            ).join('') +
          `</div>` +
        `</div>`;
      md.querySelectorAll('[data-cm]').forEach(b => {
        b.onclick = () => { cfg.colorMode = b.dataset.cm; applyCfg(); renderView('color'); };
      });
    } else {
      const cmLabel = cfg.colorMode === 'gray' ? tr('Grayscale') : cfg.colorMode === 'sepia' ? tr('Sepia') : tr('Normal');
      md.innerHTML =
        `<div class="card card-canvas">` +
          `<div class="mhead"><h2>${esc(tr('Canvas'))}</h2>${closeBtn}</div>` +
          `<div class="cv-grid">` +
            `<button type="button" class="cv-tile" data-cva="size"><span data-ic="canvas"></span><span>${esc(tr('Change Canvas Size'))}</span></button>` +
            `<button type="button" class="cv-tile" data-cva="crop"><span data-ic="crop"></span><span>${esc(tr('Crop'))}</span></button>` +
            `<button type="button" class="cv-tile" data-cva="resize"><span data-ic="dpi"></span><span>${esc(tr('Resize'))}</span></button>` +
            `<button type="button" class="cv-tile${cfg.colorMode && cfg.colorMode !== 'normal' ? ' on' : ''}" data-cva="color"><span data-ic="rgb"></span><span>${esc(tr('Color Mode'))}</span><small style="opacity:.7">${esc(cmLabel)}</small></button>` +
            `<button type="button" class="cv-tile" data-cva="rotl"><span data-ic="rotl90"></span><span>${esc(tr('Rotate Left'))}</span></button>` +
            `<button type="button" class="cv-tile" data-cva="rotr"><span data-ic="rotr90"></span><span>${esc(tr('Rotate Right'))}</span></button>` +
            `<button type="button" class="cv-tile" data-cva="fliph"><span data-ic="fliph"></span><span>${esc(tr('Flip Horizontal'))}</span></button>` +
            `<button type="button" class="cv-tile" data-cva="flipv"><span data-ic="flipv"></span><span>${esc(tr('Flip Vertical'))}</span></button>` +
          `</div>` +
        `</div>`;
      md.querySelectorAll('[data-cva]').forEach(b => {
        b.onclick = () => {
          const a = b.dataset.cva;
          if (a === 'size') renderView('size');
          else if (a === 'crop') { md.classList.add('off'); _cropCanvasToContent(); }
          else if (a === 'resize') renderView('resize');
          else if (a === 'color') renderView('color');
          else if (a === 'rotl') { md.classList.add('off'); _rotateCanvas90(-1); }
          else if (a === 'rotr') { md.classList.add('off'); _rotateCanvas90(1); }
          else if (a === 'fliph') { md.classList.add('off'); _flipCanvas('h'); }
          else if (a === 'flipv') { md.classList.add('off'); _flipCanvas('v'); }
        };
      });
    }
    renderIcons(md);
    const xb = $('#cv-x'); if (xb) xb.onclick = () => md.classList.add('off');
    const bb = $('#cv-back'); if (bb) bb.onclick = () => renderView('grid');
    const cb = $('#cv-cancel'); if (cb) cb.onclick = () => renderView('grid');
  };
  md.onclick = e => { if (e.target === md) md.classList.add('off'); };
  renderView(view);
  md.classList.remove('off');
}
window.openCanvasMenu = openCanvasMenu;

if ($('#cinfo')) $('#cinfo').onclick = () => openCanvasMenu();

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
window.__TF_EXPORTING=true;
window.__TF_ATLAS_PACKING=true;
try{
const vis=layers.filter(l=>l.vis&&!l.guide&&!l.isNull&&!isLayerFolderHidden(l)),T=tot(),used=[...new Set(vis.map(l=>l.s))],seen=new Set(),nm={},AT=Object.assign(new Atl(eco,i=>String(i).padStart(4,'0')),{q:XQ.q}),r4=v=>Math.round(v*1e4)/1e4,M3=m=>[m.a,m.b,0,0,m.c,m.d,0,0,0,0,1,0,m.e,m.f,0,1].map(r4),ID=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],pc=new Map(),wp=new Map();
used.forEach(si=>{let n=syms[si].name;while(seen.has(n))n+='_';seen.add(n);nm[si]=n});
const piece=(si,k,p,op)=>{op=op==null?100:op;const key=si+'_'+k+'_'+(p||0)+'_'+op;if(!pc.has(key)){const s=syms[si],A=p?(XQ.ip==='nn'?1:Math.min(6,Math.max(XQ.aa,Math.ceil(XQ.q)))):1,c=mkc(s.w*A,s.h*A),g=c.getContext('2d');applySmooth(g);g.scale(A,A);g.globalAlpha=op/100;body(g,s,p||0,k);pc.set(key,AT.add(c,0,A))}return pc.get(key)};
const wrap=r=>{const w='~'+r.N+'_'+r.ox+'_'+r.oy;if(!wp.has(w))wp.set(w,{SN:w,TL:{L:[{LN:'Layer_1',FR:[{I:0,DU:1,E:[{ASI:{N:r.N,M3D:am(r,AT.q)}}]}]}]}});return w};
const clip=(l,t)=>{const mask=layers.find(q=>q.id===pose(l,t).cl),tmp=document.createElement('canvas'),mc=document.createElement('canvas');const rawA=XQ.ip==='nn'?Math.max(1,Math.ceil(XQ.q)):Math.max(XQ.aa,XQ.q),A=Math.max(1,Math.min(4,rawA,4096/Math.max(W,H,1))),bw=Math.max(1,Math.round(W*A)),bh=Math.max(1,Math.round(H*A)),oB=BK;BK={m:new DOMMatrix().scale(bw/W,bh/H),w:bw,h:bh,ip:XQ.ip};tmp.width=mc.width=bw;tmp.height=mc.height=bh;const tc=tmp.getContext('2d'),mctx=mc.getContext('2d');applySmooth(tc);applySmooth(mctx);try{paintLayer(tc,l,t);if(mask)paintLayer(mctx,mask,t)}finally{BK=oB}tc.globalCompositeOperation='destination-in';tc.setTransform(1,0,0,1,0,0);tc.drawImage(mc,0,0);tc.globalCompositeOperation='source-over';return AT.add(tmp,0,bw/W)};
const SDp=used.map(si=>({SN:nm[si],TL:{L:[{LN:'Layer_1',FR:syms[si].fr.map((_,k)=>{const r=piece(si,k,0);return{I:k,DU:1,E:r?[{ASI:{N:r.N,M3D:am(r,AT.q)}}]:[]}})}]}}));
const inst=(sn,m,ff,lp,C)=>({SI:{SN:sn,IN:'',ST:'G',FF:ff,LP:lp,TRP:{x:0,y:0},M3D:M3(m),...(C?{C}:{})}});
const el=(l,t)=>{const f=pose(l,t),k=sk(l,t),m=layerMat(l,t),nk=syms[l.s].fr.length;if(f.v===0||!isLayerInRange(l,t))return{E:[],key:'h'};
if(f.cl){const r=clip(l,t);if(!r)return{E:[],key:'h'};const q=am(r,AT.q).map(r4);return{E:[{ASI:{N:r.N,M3D:q}}],key:JSON.stringify([r.N,q])}}
const OB=XQ.ob&&fxd(f,'op')<100&&!fxd(f,'lum')&&!fxd(f,'tint');if(needBake(f)||OB){let r,m2=m;if(fxBake(f)){const e=fxGet(syms[l.s],k,OB?f:{...f,op:100});r=AT.add(e.c);m2=m.translate(-e.pad,-e.pad)}else r=piece(l.s,k,f.p,OB?fxd(f,'op'):100);if(!r)return{E:[],key:'h'};
 const C=colorFx(OB?{...f,op:100}:f,true),w=wrap(r);return{E:[inst(w,m2,0,'LP',C)],key:JSON.stringify([w,M3(m2),C])}}
const C=colorFx(f);return{E:[inst(nm[l.s],m,nk>1?k:0,l.lp||'LP',C)],key:JSON.stringify([nm[l.s],M3(m),l.lp=='SF'?k:0,C])}};
const L=[...vis].reverse().map(l=>{const FR=[];for(let t=0;t<T;t++){const{E,key}=el(l,t),z=FR[FR.length-1];if(z&&z.key==key)z.DU++;else FR.push({I:t,DU:1,E,key})}return{LN:l.n,FR:FR.map(({key,...r})=>r)}});
const R=AT.finish(eco?1:2),S={ATLAS:{SPRITES:R.sprites},meta:{app:'Toon Forge',version:'2.5',image:'spritemap1.png',format:'RGBA8888',size:{w:R.w,h:R.h},resolution:'1'}},root=nmz()+' ALL ANIMS';
const A={AN:{N:nmz(),STI:{SI:{SN:root,IN:'',ST:'G',FF:0,LP:'PO',TRP:{x:0,y:0},M3D:ID}},SN:root,TL:{L:[...(an.length?[{LN:'Labels',FR:an.map(a=>({N:a.n,I:ts(a.s),DU:ts(a.e+1)-ts(a.s),E:[]}))}]:[]),...L]}},SD:{S:[...SDp,...wp.values()]},MD:{FRT:fps,W,H}};
return{at:R.at,S,A,T,info:R.info}}finally{window.__TF_ATLAS_PACKING=false;window.__TF_EXPORTING=false}}

async function sheet(eco){const key='s_'+(eco?'e':'n')+'_'+XQ.q+'_'+XQ.ip+'_'+XQ.aa;if(ex[key])return ex[key];window.__TF_ATLAS_PACKING=true;try{const T=tot(),{ow,oh}=exportDims(false),er=makeExportRenderer(ow,oh);let B=null;
for(let t=0;t<T;t++){er.drawFrame(t,0);const b=bbox(er.out);if(b)B=B?[Math.min(B[0],b[0]),Math.min(B[1],b[1]),Math.max(B[2],b[2]),Math.max(B[3],b[3])]:b;if(t%4===3)await new Promise(r=>setTimeout(r,0))}
B=B||[0,0,ow,oh];const fw=Math.max(1,B[2]-B[0]),fh=Math.max(1,B[3]-B[1]),AT=new Atl(eco,i=>String(i)),cf=mkc(fw,fh),x=cf.getContext('2d'),per=[];
for(let t=0;t<T;t++){er.drawFrame(t,0);x.clearRect(0,0,fw,fh);x.drawImage(er.out,B[0],B[1],fw,fh,0,0,fw,fh);const r=AT.add(cf,true);per.push(r?{i:r.i,ox:r.ox,oy:r.oy}:{i:AT.empty(),ox:0,oy:0});if(t%4===3)await new Promise(r=>setTimeout(r,0))}
const R=AT.finish(eco?1:2),fr=per.map(q=>{const it=AT.items[q.i];return{x:it.x,y:it.y,w:it.c.width,h:it.c.height,fx:-q.ox,fy:-q.oy,fw,fh}}),n=nmz(),
json={meta:{app:'Toon Forge',image:n+'_sheet.png',size:{w:R.w,h:R.h},frame:{w:fw,h:fh},fps,frames:T},frames:fr,animations:Object.fromEntries(an.map(q=>[q.n,{from:ts(q.s),to:ts(q.e+1)-1,fps:q.fps}]))};
return ex[key]={png:await new Promise(r=>R.at.toBlob(r)),json,canvas:R.at,frames:fr,w:fw,h:fh,info:`${T} ${tr('frames')}, ${fw}×${fh} px, ${AT.items.length} ${tr('unique')}, atlas ${R.w}×${R.h}`}}finally{window.__TF_ATLAS_PACKING=false}}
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
async function makeGif(){
  window.__TF_EXPORTING = true;
  try {
    const T = tot(), { ow, oh } = exportDims(false), er = makeExportRenderer(ow, oh, 4);
    const isTr = !!($('#gt') && $('#gt').checked);
    const useDith = $('#gdith') ? !!$('#gdith').checked : cfg.gdith !== 0;
    let B = (!isTr && !cfg.eco) ? [0, 0, ow, oh] : null;
    if (!B) {
      for (let t = 0; t < T; t++) {
        er.drawFrame(t, 0);
        const b = bbox(er.out);
        if (b) B = B ? [Math.min(B[0], b[0]), Math.min(B[1], b[1]), Math.max(B[2], b[2]), Math.max(B[3], b[3])] : b;
        if (t % 3 === 2) await new Promise(r => setTimeout(r, 0));
      }
      B = B || [0, 0, ow, oh];
    }
    const w = Math.max(1, B[2] - B[0]), h = Math.max(1, B[3] - B[1]);
    const c = mkc(w, h), x = c.getContext('2d', { willReadFrequently: true }), hist = new Map();
    const getD = t => {
      er.drawFrame(t, isTr ? 0 : 2);
      x.clearRect(0, 0, w, h);
      x.drawImage(er.out, B[0], B[1], w, h, 0, 0, w, h);
      return x.getImageData(0, 0, w, h).data;
    };
    const stride = (w * h > 360000) ? 8 : 4;
    for (let t = 0; t < T; t++) {
      const d = getD(t);
      for (let i = 0; i < d.length; i += stride) {
        if (isTr && d[i + 3] < 128) continue;
        const k = (d[i] >> 2) << 12 | (d[i + 1] >> 2) << 6 | (d[i + 2] >> 2);
        let e = hist.get(k);
        if (!e) { e = { c: 0, r: 0, g: 0, b: 0 }; hist.set(k, e); }
        e.c++; e.r += d[i]; e.g += d[i + 1]; e.b += d[i + 2];
      }
      await new Promise(r => setTimeout(r, 0));
    }
    const pal = hist.size ? medianCut(hist, 255) : [[255, 255, 255]];
    const lut = new Int16Array(262144).fill(-1);
    const near = (r, g2, b) => {
      let bi = 0, bd = 1e12;
      for (let i = 0; i < pal.length; i++) {
        const p = pal[i], dr = r - p[0], dg = g2 - p[1], db = b - p[2];
        const dd = dr * dr * 2 + dg * dg * 4 + db * db * 3;
        if (dd < bd) { bd = dd; bi = i; }
      }
      return bi;
    };
    const cl255 = v => (v < 0 ? 0 : v > 255 ? 255 : v);
    const errBuf = useDith ? new Float32Array(w * h * 3) : null;
    const fr = [], dls = [];
    const rate = Math.max(1, fps || 12);
    let accCs = 0;
    for (let t = 0; t < T; t++) {
      const d = getD(t), px = new Uint8Array(w * h);
      if (useDith) {
        for (let j = 0, i = 0, o = 0; j < w * h; j++, i += 4, o += 3) {
          errBuf[o] = d[i]; errBuf[o + 1] = d[i + 1]; errBuf[o + 2] = d[i + 2];
        }
        const pushErr = (nx, ny, erR, erG, erB, wt) => {
          if (nx < 0 || nx >= w || ny >= h) return;
          const nj = ny * w + nx;
          if (isTr && d[nj * 4 + 3] < 128) return;
          const no = nj * 3;
          errBuf[no] += erR * wt; errBuf[no + 1] += erG * wt; errBuf[no + 2] += erB * wt;
        };
        for (let py = 0; py < h; py++) {
          for (let px0 = 0; px0 < w; px0++) {
            const j = py * w + px0;
            if (isTr && d[j * 4 + 3] < 128) { px[j] = 255; continue; }
            const o = j * 3;
            const cr = cl255(errBuf[o]), cg = cl255(errBuf[o + 1]), cb = cl255(errBuf[o + 2]);
            const k = (cr >> 2) << 12 | (cg >> 2) << 6 | (cb >> 2);
            let v = lut[k];
            if (v < 0) { v = near(cr, cg, cb); lut[k] = v; }
            px[j] = v;
            const p = pal[v];
            const erR = cr - p[0], erG = cg - p[1], erB = cb - p[2];
            pushErr(px0 + 1, py, erR, erG, erB, 7 / 16);
            pushErr(px0 - 1, py + 1, erR, erG, erB, 3 / 16);
            pushErr(px0, py + 1, erR, erG, erB, 5 / 16);
            pushErr(px0 + 1, py + 1, erR, erG, erB, 1 / 16);
          }
        }
      } else {
        for (let i = 0, j = 0; i < d.length; i += 4, j++) {
          if (isTr && d[i + 3] < 128) { px[j] = 255; continue; }
          const k = (d[i] >> 2) << 12 | (d[i + 1] >> 2) << 6 | (d[i + 2] >> 2);
          let v = lut[k];
          if (v < 0) {
            const e = hist.get(k);
            v = e ? near(e.r / e.c, e.g / e.c, e.b / e.c) : near(d[i], d[i + 1], d[i + 2]);
            lut[k] = v;
          }
          px[j] = v;
        }
      }
      const ideal = ((t + 1) * 100) / rate;
      const d1 = Math.max(2, Math.round(ideal - accCs));
      accCs += d1;
      const pv = fr[fr.length - 1];
      if (pv && pv.every((v, i) => v === px[i])) dls[dls.length - 1] += d1;
      else { fr.push(px); dls.push(d1); }
      await new Promise(r => setTimeout(r, 0));
    }
    return { blob: new Blob([gif(fr, w, h, dls, isTr, pal)], { type: 'image/gif' }), w, h };
  } finally {
    window.__TF_EXPORTING = false;
  }
}

const png = c => new Promise((ok, no) => c.toBlob(b => (b ? ok(b) : no(new Error(tr('Failed to generate PNG')))), 'image/png'));
function syncExportOpts(save = false) {
  if ($('#xq')) XQ.q = Math.max(0.25, Math.min(4, +$('#xq').value || 1));
  if ($('#xi')) XQ.ip = $('#xi').value || 'high';
  if ($('#xa')) XQ.aa = Math.max(1, Math.min(6, +$('#xa').value || 1));
  if ($('#xo')) XQ.ob = +$('#xo').value ? 1 : 0;
  if (save) {
    cfg.xq = XQ.q; cfg.xi = XQ.ip; cfg.xa = XQ.aa; cfg.xo = XQ.ob;
    if ($('#gdith')) cfg.gdith = $('#gdith').checked ? 1 : 0;
    if ($('#xqual')) cfg.xqual = $('#xqual').value || 'high';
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
['#xq', '#xi', '#xa', '#xo', '#gdith', '#xqual'].forEach(sel_ => {
  const el_ = $(sel_);
  if (el_) el_.onchange = () => syncExportOpts(true);
});

async function saveExport(filename, data, kind = 'movie', opts = { prompt: true }) {
  if (data == null) throw new Error(tr('Generated file is empty.'));
  if (window.TFStorage && typeof window.TFStorage.saveFile === 'function') {
    const res = await window.TFStorage.saveFile(filename, data, kind, opts);
    if (res && res.blob) {
      res.blob._tfSavedTo = res.savedTo;
      res.blob._tfPath = res.path || '';
      return res.blob;
    }
    throw new Error(tr('Generated file is empty.'));
  }
  let blob;
  if (data instanceof Blob) blob = data;
  else if (typeof data === 'string') {
    const lowFn = String(filename || '').toLowerCase();
    const mime = /\.(forgue|forge|toonpack|toonblush|tooneraser|toonbrush|forgegrad|tooneditor|toonvisualizer)$/.test(lowFn)
      ? 'application/octet-stream'
      : lowFn.endsWith('.json')
        ? 'application/json;charset=utf-8'
        : 'text/plain;charset=utf-8';
    blob = new Blob([data], { type: mime });
  }
  else blob = new Blob([data], { type: filename.endsWith('.png') ? 'image/png' : filename.endsWith('.gif') ? 'image/gif' : filename.endsWith('.zip') ? 'application/zip' : filename.endsWith('.mp4') ? 'video/mp4' : 'application/octet-stream' });
  if (!blob.size) throw new Error(tr('Generated file is empty.'));
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  blob._tfSavedTo = 'download';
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
    window.__TF_EXPORTING = true;
    try { render(tg, exPrevTick % T, isTr ? 0 : 2); } finally { window.__TF_EXPORTING = false; }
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
  if ($('#gdith')) $('#gdith').checked = cfg.gdith !== 0;
  if ($('#xqual')) $('#xqual').value = String(cfg.xqual || 'high');
  if ($('#gt')) $('#gt').checked = !!(cfg.bgt || cfg.bgPat === 'transparent');
  $('#rep').textContent = '';
  $('#msg').textContent = '';
  syncExportOpts(false);
  $('#sheet').classList.remove('off');
  startExPrev();
}
window.openExport = openExport;
if ($('#ex')) $('#ex').onclick = openExport;

async function makeVideo(wantFmt = 'mp4', onProgress = null) {
  if (typeof MediaRecorder === 'undefined' || !HTMLCanvasElement.prototype.captureStream) {
    throw new Error(tr('This browser does not support video recording'));
  }
  window.__TF_EXPORTING = true;
  let { ow, oh } = exportDims(true);
  // Keep video encoder dimensions within safe hardware/software H.264/VP9 limits
  const maxEncSide = 3840;
  if (Math.max(ow, oh) > maxEncSide) {
    const s = maxEncSide / Math.max(ow, oh);
    ow = Math.max(2, Math.round((ow * s) / 2) * 2);
    oh = Math.max(2, Math.round((oh * s) / 2) * 2);
  }
  const er = makeExportRenderer(ow, oh, 4);
  const canSup = m => {
    try { return typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported(m); }
    catch (_) { return false; }
  };
  const tier = ($('#xqual') ? $('#xqual').value : cfg.xqual) || 'high';
  const tierMul = { std: 0.45, high: 0.85, ultra: 1.45, max: 2.2 }[tier] || 0.85;
  const srcFps = Math.max(1, fps || 12);
  const rate = Math.max(12, Math.min(60, srcFps));
  const T = tot();
  const durSec = Math.max(0.6, T / srcFps);

  const attemptRecord = async (er, w, h, mime, ext) => {
    const bps = Math.round(Math.min(25_000_000, Math.max(1_500_000, w * h * rate * tierMul)));
    const stream = er.out.captureStream(rate);
    const vTrack = stream.getVideoTracks()[0];
    let cleanupAudio = null;
    try {
      if (window.__TF_AUDIO && typeof window.__TF_AUDIO.attachToStream === 'function') {
        try { cleanupAudio = await window.__TF_AUDIO.attachToStream(stream, 0, durSec); } catch (_) { cleanupAudio = null; }
      }
      const hasAudio = stream.getAudioTracks().length > 0;
      const pickMime = mime && (!mime.includes('mp4a') && !mime.includes('opus') || hasAudio) ? mime : '';
      let rec;
      const recOpts = pickMime
        ? { mimeType: pickMime, videoBitsPerSecond: bps, ...(hasAudio ? { audioBitsPerSecond: 192000 } : {}) }
        : { videoBitsPerSecond: bps };
      try { rec = new MediaRecorder(stream, recOpts); }
      catch (_) {
        try { rec = pickMime ? new MediaRecorder(stream, { mimeType: pickMime, videoBitsPerSecond: bps }) : new MediaRecorder(stream, { videoBitsPerSecond: bps }); }
        catch (_2) { rec = new MediaRecorder(stream); }
      }
      const chunks = [];
      let recErr = null;
      rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onerror = e => { recErr = (e && e.error) || new Error('MediaRecorder error'); };
      const outType = ext === 'mp4' ? 'video/mp4' : 'video/webm';
      const done = new Promise(ok => {
        rec.onstop = () => ok(new Blob(chunks, { type: rec.mimeType || outType }));
      });
      const frameMs = 1000 / srcFps;
      er.drawFrame(0, 2);
      if (vTrack && typeof vTrack.requestFrame === 'function') vTrack.requestFrame();
      const startTs = performance.now();
      try { rec.start(250); } catch (_) { rec.start(); }
      for (let t = 0; t < T; t++) {
        if (recErr) break;
        if (t > 0) {
          er.drawFrame(t, 2);
          if (vTrack && typeof vTrack.requestFrame === 'function') vTrack.requestFrame();
        }
        if (typeof onProgress === 'function') onProgress(Math.round(((t + 1) / Math.max(1, T)) * 100));
        const wait = Math.max(0, (startTs + (t + 1) * frameMs) - performance.now());
        if (wait > 0) await new Promise(r => setTimeout(r, wait));
        else if (t % 2 === 1) await new Promise(r => setTimeout(r, 0));
      }
      // Guarantee enough elapsed time so MediaRecorder emits at least one complete keyframe
      const minRecMs = 650;
      const elapsed = performance.now() - startTs;
      if (elapsed < minRecMs) {
        if (vTrack && typeof vTrack.requestFrame === 'function') vTrack.requestFrame();
        await new Promise(r => setTimeout(r, minRecMs - elapsed));
      }
      try { if (rec.state === 'recording' && typeof rec.requestData === 'function') rec.requestData(); } catch (_) {}
      await new Promise(r => setTimeout(r, 100));
      if (rec.state !== 'inactive') {
        try { rec.stop(); } catch (_) {}
      }
      return await Promise.race([
        done,
        new Promise(r => setTimeout(() => r(new Blob(chunks, { type: rec.mimeType || outType })), 4000)),
      ]);
    } finally {
      if (typeof cleanupAudio === 'function') { try { cleanupAudio(); } catch (_) {} }
      stream.getTracks().forEach(trk => { try { trk.stop(); } catch (_) {} });
    }
  };

  try {
    const mp4VideoOnly = [
      'video/mp4;codecs=avc1.42E01E',
      'video/mp4;codecs=avc1',
      'video/mp4',
    ].filter(canSup);
    const mp4AudioVideo = [
      'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
      'video/mp4;codecs=avc1.4D4028,mp4a.40.2',
      'video/mp4;codecs=avc1,mp4a.40.2',
      ...mp4VideoOnly,
    ].filter(canSup);
    const webmVideoOnly = [
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
    ].filter(canSup);
    const webmAudioVideo = [
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      ...webmVideoOnly,
    ].filter(canSup);
    const hasProjAudio = !!(window.__TF_AUDIO && typeof window.__TF_AUDIO.hasClips === 'function' && window.__TF_AUDIO.hasClips());
    const candidates = wantFmt === 'mp4'
      ? [
          ...(hasProjAudio ? mp4AudioVideo : mp4VideoOnly).map(m => ({ m, ext: 'mp4', fb: false })),
          ...(hasProjAudio ? webmAudioVideo : webmVideoOnly).map(m => ({ m, ext: 'webm', fb: true })),
          { m: '', ext: 'webm', fb: true },
        ]
      : [
          ...(hasProjAudio ? webmAudioVideo : webmVideoOnly).map(m => ({ m, ext: 'webm', fb: false })),
          { m: '', ext: 'webm', fb: false },
        ];

    // Resolution ladder: try requested size first, then safely step down to 1920 / 1280 if encoder emits 0 bytes
    const scaleCap = maxSide => {
      let tw = ow, th = oh;
      if (Math.max(tw, th) > maxSide) {
        const s = maxSide / Math.max(tw, th);
        tw = Math.max(2, Math.round((tw * s) / 2) * 2);
        th = Math.max(2, Math.round((th * s) / 2) * 2);
      }
      return { tw, th };
    };
    const dimSteps = [scaleCap(3840), scaleCap(1920), scaleCap(1280)].filter((d, i, arr) =>
      arr.findIndex(x => x.tw === d.tw && x.th === d.th) === i
    );

    for (const dim of dimSteps) {
      const stepEr = (dim.tw === ow && dim.th === oh) ? er : makeExportRenderer(dim.tw, dim.th, 2);
      const seen = new Set();
      for (const c of candidates) {
        const key = `${c.ext}:${c.m}`;
        if (seen.has(key)) continue;
        seen.add(key);
        try {
          const blob = await attemptRecord(stepEr, dim.tw, dim.th, c.m, c.ext);
          if (blob && blob.size > 0) {
            return { blob, w: dim.tw, h: dim.th, ext: c.ext, fallback: c.fb };
          }
        } catch (_) {}
      }
    }
    throw new Error(tr('Generated file is empty.'));
  } finally {
    window.__TF_EXPORTING = false;
  }
}

async function makePngSeq() {
  const T = tot();
  const { ow, oh } = exportDims(false);
  const er = makeExportRenderer(ow, oh);
  const isTr = $('#pst') ? !!$('#pst').checked : true;
  const files = [];
  for (let t = 0; t < T; t++) {
    er.drawFrame(t, isTr ? 0 : 2);
    const blob = await png(er.out);
    files.push({ name: `frame_${String(t + 1).padStart(4, '0')}.png`, data: new Uint8Array(await blob.arrayBuffer()) });
    if (t % 4 === 3) await new Promise(r => setTimeout(r, 0));
  }
  return { blob: zipStore(files), w: ow, h: oh, isTr };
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
  window.__TF_EXPORTING = true;
  TFLoad.begin((k === 'mp4' || k === 'webm') ? 'export_video' : 'export_frames');
  let exportOk = false;
  let unsubPhrase = null;
  let lastPct = null;
  const paintMsg = () => {
    const ph = TFLoad.currentPhrase();
    $('#msg').textContent = lastPct !== null ? `${ph} (${lastPct}%)` : ph;
  };
  $$('#sheet [data-s]').forEach(b => { b.disabled = true; });
  try {
    if (k === 'mp4' || k === 'webm' || k === 'gf' || k === 'pngseq' || k === 'sheetzip' || k === 'atlaszip') {
      unsubPhrase = TFLoad.onPhrase(() => paintMsg());
    } else {
      $('#msg').textContent = tr('Generating file...');
    }
    $('#rep').textContent = '';
    await new Promise(r => setTimeout(r, 30));
    XQ.q = Math.max(0.25, Math.min(4, +$('#xq').value || 1));
    XQ.ip = $('#xi').value || 'high';
    XQ.aa = Math.max(1, Math.min(6, +$('#xa').value || 1));
    XQ.ob = +$('#xo').value ? 1 : 0;
    cfg.xq = XQ.q; cfg.xi = XQ.ip; cfg.xa = XQ.aa; cfg.xo = XQ.ob;
    if ($('#gdith')) cfg.gdith = $('#gdith').checked ? 1 : 0;
    if ($('#xqual')) cfg.xqual = $('#xqual').value || 'high';
    saveCfg();
    const eco = $('#eco').checked;
    const tag = (eco ? 'e' : 'n') + '_' + XQ.q + '_' + XQ.ip + '_' + XQ.aa + '_' + XQ.ob;
    const n = nmz();
    const J = o => JSON.stringify(o);
    const gen = () => ex['g' + tag] || (ex['g' + tag] = build(eco));
    let fn, d, info = '', outW = W, outH = H, actualExt = '', fellBack = false;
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
    } else if (k === 'mp4') {
      lastPct = 0; paintMsg();
      const res = await makeVideo('mp4', pct => { lastPct = pct; paintMsg(); });
      actualExt = res.ext;
      fellBack = !!res.fallback;
      fn = n + '.' + res.ext;
      d = res.blob; outW = res.w; outH = res.h;
      info = `${res.w}×${res.h} px, ${tot()} ${tr('frames')}`;
    } else if (k === 'webm') {
      lastPct = 0; paintMsg();
      const res = await makeVideo('webm', pct => { lastPct = pct; paintMsg(); });
      actualExt = res.ext;
      fn = n + '.' + res.ext;
      d = res.blob; outW = res.w; outH = res.h;
      info = `${res.w}×${res.h} px, ${tot()} ${tr('frames')}`;
    } else if (k === 'pngseq') {
      fn = n + '_frames.zip';
      const res = await makePngSeq();
      d = res.blob; outW = res.w; outH = res.h;
      info = `${res.w}×${res.h} px, ${tot()} ${tr(res.isTr ? 'transparent PNGs' : 'PNG frames')}`;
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
    if (unsubPhrase) { unsubPhrase(); unsubPhrase = null; }
    const blob = await saveExport(fn, d, 'movie', { prompt: true });
    const fmtMap = { gf: 'GIF', mp4: actualExt === 'mp4' ? 'MP4' : 'WEBM', webm: 'WEBM', framepng: 'PNG', atlaszip: 'ZIP', sheetzip: 'SHEET', pngseq: 'ZIP' };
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
    const kb = Math.max(1, Math.round(sz / 1024));
    let doneMsg;
    if (blob && (blob._tfSavedTo === 'documents' || blob._tfSavedTo === 'external' || blob._tfSavedTo === 'folder' || blob._tfSavedTo === 'data') && blob._tfPath) {
      doneMsg = tr('Saved to {path} ({kb} KB)', { path: blob._tfPath, kb });
    } else if (blob && blob._tfSavedTo === 'share') {
      doneMsg = tr('Opened save/share menu ({kb} KB)', { kb });
    } else {
      doneMsg = tr('Download started: {fn} ({kb} KB)', { fn, kb });
    }
    if (fellBack) doneMsg += ' — ' + tr('MP4 is not supported on this device; saved as WebM.');
    $('#msg').textContent = doneMsg;
    exportOk = true;
  } catch (err) {
    console.error(err);
    $('#msg').textContent = tr('Export failed: {msg}', { msg: err.message || err.code || tr('error') });
  } finally {
    if (unsubPhrase) { unsubPhrase(); unsubPhrase = null; }
    TFLoad.end({ silent: !exportOk });
    window.__TF_EXPORTING = false;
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
    m.o.fr = fr; m.o.w = w; m.o.h = h; m.o.th = makeMiniSymThumb(fr[0]);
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
    const L0 = edL(), c = await loadC(f), t = syms[L0.s];
    const r = trimSet([c]);
    const imgC = r ? r.fr[0] : c;
    snap(0);
    expandSymTo(t, imgC.width, imgC.height, L0);
    t.fr[cur] = padCanvasCenter(imgC, t.w, t.h);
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
  expandSymTo(t, src.w, src.h, L0);
  const add = src.fr.map(c => padCanvasCenter(c, t.w, t.h));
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
    `<select id="lpm">` +
      `<option value="LP">${esc(tr('Loop'))}</option>` +
      `<option value="PO">${esc(tr('Play once'))}</option>` +
      `<option value="SF">${esc(tr('Single frame'))}</option>` +
      `<option value="LR">${esc(tr('Loop reverse'))}</option>` +
      `<option value="PP">${esc(tr('Ping-pong'))}</option>` +
      `<option value="PR">${esc(tr('Play once reverse'))}</option>` +
    `</select>` +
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

// Animation clip groups (collapsible, color-tagged, duplicate & loop-on-stage)
const anFolded = {};
function gl() {
  const box = $('#gl');
  if (!box) return;
  if (!an.length) {
    box.innerHTML = `<p class="empty-note">${esc(tr('No animations created yet.'))}</p>`;
    return;
  }
  const hasGroups = an.some(a => a.group && a.group.trim());
  const row = (a, i) => {
    const col = /^#[0-9a-f]{3,8}$/i.test(a.color || '') ? a.color : '';
    const dot = col ? `<i class="ar-dot" style="background:${col}"></i>` : '';
    return `<div class="ar"><span data-g="${i}">${dot}<b>${esc(a.n)}</b><small>${a.s + 1}–${a.e + 1} · ${a.fps} fps</small></span>` +
      `<button type="button" class="btn-ghost sm" data-lp="${i}" aria-label="${esc(tr('Loop on stage'))}" title="${esc(tr('Loop on stage'))}">↻</button>` +
      `<button type="button" class="btn-ghost sm" data-dup="${i}" aria-label="${esc(tr('Duplicate'))}" title="${esc(tr('Duplicate'))}">⧉</button>` +
      `<button type="button" class="btn-soft sm" data-p="${i}" aria-label="${esc(tr('Play'))}">▶</button>` +
      `<button type="button" class="btn-ghost sm" data-x="${i}" aria-label="${esc(tr('Delete'))}">×</button></div>`;
  };
  if (!hasGroups) {
    box.innerHTML = an.map(row).join('');
    return;
  }
  const buckets = new Map();
  an.forEach((a, i) => {
    const g = (a.group || '').trim();
    if (!buckets.has(g)) buckets.set(g, []);
    buckets.get(g).push([a, i]);
  });
  const out = [];
  for (const [g, items] of buckets.entries()) {
    const key = g || '__ungrouped__';
    const closed = !!anFolded[key];
    out.push(`<button type="button" class="ar-gh" data-agh="${esc(key)}"><span>${closed ? '▸' : '▾'} ${esc(g || tr('Ungrouped'))}</span><small>${items.length}</small></button>`);
    if (!closed) items.forEach(([a, i]) => out.push(row(a, i)));
  }
  box.innerHTML = out.join('');
}
function openGrp(i = -1) {
  gi = i;
  const a = an[i];
  $('#gn').value = a ? a.n : 'Anim ' + (an.length + 1);
  $('#ga').value = a ? a.s + 1 : cur + 1;
  $('#gb').value = a ? a.e + 1 : frames;
  $('#gf').value = String(a ? a.fps : fps);
  if ($('#gg')) $('#gg').value = a ? (a.group || '') : '';
  if ($('#gc')) $('#gc').value = a && /^#[0-9a-f]{6}$/i.test(a.color || '') ? a.color : '#f43f5e';
  $('#gs').textContent = tr(a ? 'Update animation' : 'Create animation');
  gl();
  $('#grp').classList.remove('off');
}
$('#gs').onclick = () => {
  const a = Math.max(1, Math.min(frames, +$('#ga').value || 1)) - 1;
  const b = Math.max(a, Math.min(frames, +$('#gb').value || 1) - 1);
  const o = {
    n: $('#gn').value.trim() || 'Anim',
    s: a,
    e: b,
    fps: +$('#gf').value || fps,
    group: $('#gg') ? $('#gg').value.trim() : '',
    color: $('#gc') ? $('#gc').value : '',
  };
  snap(0);
  if (gi >= 0 && an[gi]) an[gi] = o; else an.push(o);
  gi = -1;
  $('#gs').textContent = tr('Create animation');
  gl(); ui();
  toast('Animation saved');
};
$('#gl').onclick = e => {
  const agh = e.target.closest('[data-agh]');
  if (agh) { anFolded[agh.dataset.agh] = !anFolded[agh.dataset.agh]; gl(); return; }
  const t = e.target.closest('[data-g],[data-p],[data-x],[data-dup],[data-lp]');
  if (!t) return;
  const d = t.dataset;
  if (d.g != null) { openGrp(+d.g); }
  else if (d.dup != null) {
    const src = an[+d.dup];
    if (!src) return;
    snap(0);
    an.splice(+d.dup + 1, 0, { ...src, n: src.n + ' ' + tr('copy') });
    gl(); ui();
    toast('Clip duplicated');
  } else if (d.lp != null) {
    const a = an[+d.lp];
    if (!a) return;
    loopRange = { start: Math.max(0, Math.min(frames - 1, a.s)), end: Math.max(0, Math.min(frames - 1, a.e)) };
    cur = loopRange.start;
    $('#grp').classList.add('off');
    ui();
    if (!playing) togglePlay();
    toast('Loop range set');
  } else if (d.p != null) {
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
  oc.width = 1; oc.height = 1;
  ocCache.width = 1; ocCache.height = 1;
  _bgCacheKey = '';
  if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
  $('#pc').width = w; $('#pc').height = h;
  P.move = [['x', 'X', -2 * W, 3 * W], ['y', 'Y', -2 * H, 3 * H]];
  Z = { z: 1, x: 0, y: 0, r: 0 };
  if (window.__TF_DRAW && typeof window.__TF_DRAW.syncDrov === 'function') window.__TF_DRAW.syncDrov();
  fit();
  applyZ();
}
const openIdb = () => {
  if (_idbP) return _idbP;
  _idbP = new Promise((ok, no) => {
    try {
      const r = indexedDB.open('animador', 1);
      r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains('p')) r.result.createObjectStore('p'); };
      r.onsuccess = () => {
        const db = r.result;
        db.onclose = () => { _idbP = null; };
        db.onversionchange = () => { try { db.close(); } catch (_) {} _idbP = null; };
        ok(db);
      };
      r.onerror = () => { _idbP = null; no(r.error); };
    } catch (e) { _idbP = null; no(e); }
  });
  return _idbP;
};
const idb = async (m, k, v) => {
  const db = await openIdb();
  return new Promise((ok, no) => {
    try {
      const q = db.transaction('p', m === 'get' ? 'readonly' : 'readwrite').objectStore('p');
      const x = m === 'get' ? q.get(k) : q.put(v, k);
      x.onsuccess = () => ok(x.result);
      x.onerror = () => no(x.error);
    } catch (e) { no(e); }
  });
};

const cachedDataUrl = c => {
  if (!c) return '';
  if (c.width > 0 && c.height > 0) {
    if (!c._dirty && c._dataUrl && c._dataUrl.length > 22) return c._dataUrl;
    try {
      const u = c.toDataURL('image/png');
      if (u && u.length > 22 && u.startsWith('data:image/')) {
        c._dirty = 0;
        c._dataUrl = u;
        c._lastGoodDataUrl = u;
        return u;
      }
    } catch (err) {
      console.error('cachedDataUrl failed:', err);
    }
  }
  return c._lastGoodDataUrl || (c._dataUrl && c._dataUrl.length > 22 ? c._dataUrl : '');
};
const projData = () => ({
  format: 'toon-forge',
  v: 4, pid: currentProjId || '', W, H, fps, frames, durs, fk, an, cur, sel, nid: nextLayerId, layers,
  lfolders,
  loopRange: loopRange ? { start: loopRange.start, end: loopRange.end } : null,
  pn: cfg.pn, t: Date.now(), folders,
  animMethod: cfg.animMethod === 'kf' ? 'kf' : 'fbf',
  bgc: cfg.bgc || '#ffffff',
  bgt: cfg.bgt ? 1 : 0,
  bgPat: cfg.bgPat || 'solid',
  bgImg: cfg.bgImg || '',
  cam: window.CAM ? (typeof window.CAM.getData === 'function' ? window.CAM.getData() : (window.CAM.kf ? JSON.parse(JSON.stringify(window.CAM.kf)) : {})) : {},
  bgAnim: window.TFAnimBg && typeof window.TFAnimBg.getData === 'function' ? window.TFAnimBg.getData() : undefined,
  pngChars: window.TFPngChars && typeof window.TFPngChars.getData === 'function' ? window.TFPngChars.getData() : undefined,
  ...(window.__TF_AUDIO && typeof window.__TF_AUDIO.getProjectMeta === 'function' ? window.__TF_AUDIO.getProjectMeta() : {}),
  syms: syms.map(s => ({ name: s.name, w: s.w, h: s.h, fold: s.fold || '', ...(s.draw ? { draw: 1 } : {}), ...(s.isNull ? { isNull: 1 } : {}), fr: s.fr.map(cachedDataUrl).filter(u => u && u.length > 22) })),
});
async function loadProj(rawObj, pid, onStep) {
  stopPlay();
  const report = typeof onStep === 'function' ? onStep : () => {};
  report(0.24, 'Decoding project...', 'project.json');
  if (rawObj && typeof rawObj === 'object' && (rawObj.animMethod === 'vis' || (rawObj.visState && Array.isArray(rawObj.visState.layers)) || (rawObj.format === 'tooneditor' && Array.isArray(rawObj.layers)))) {
    if (window.TFVisualizer && typeof window.TFVisualizer.importForgeVisProject === 'function') {
      report(0.75, 'Preparing canvas...', 'visualizer.js');
      await window.TFVisualizer.importForgeVisProject(rawObj, pid);
      return;
    }
  }
  const o = (window.TFStorage && typeof window.TFStorage.validateForgeProject === 'function')
    ? window.TFStorage.validateForgeProject(rawObj)
    : rawObj;
  const L = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
  const rawSyms = Array.isArray(o.syms) ? o.syms : [];
  const ss = [];
  for (let si = 0; si < rawSyms.length; si++) {
    const s = rawSyms[si];
    const pName = (s && s.name ? String(s.name).slice(0, 26) : `part_${si + 1}`) + '.png';
    report(0.26 + 0.46 * (si / Math.max(1, rawSyms.length)), 'Loading parts...', pName);
    const fr = [];
    for (const u of (s.fr || [])) {
      if (window.TFStorage && !window.TFStorage.isSafeImageDataUrl(u)) continue;
      try {
        const i = await L(u);
        if (!i.naturalWidth || !i.naturalHeight) continue;
        const c = mkc(i.naturalWidth, i.naturalHeight);
        c.getContext('2d').drawImage(i, 0, 0);
        c._dataUrl = u;
        c._lastGoodDataUrl = u;
        c._dirty = 0;
        fr.push(c);
      } catch (err) {
        console.warn('Skipped broken frame image on load:', err);
      }
    }
    if (fr.length) {
      ss.push({ name: s.name, w: s.w || fr[0].width, h: s.h || fr[0].height, fold: s.fold || '', ...(s.draw ? { draw: 1, _hasInk: true } : {}), ...(s.isNull ? { isNull: 1 } : {}), fr, th: s.isNull ? '' : makeMiniSymThumb(fr[0]) });
    }
  }
  report(0.76, 'Building layers & timeline...', 'layers.json');
  releaseOldSyms(syms);
  currentProjId = pid || o.pid || ('p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6));
  setCanvas(o.W || 1280, o.H || 720);
  syms = ss; folders = o.folders || [];
  lfolders = Array.isArray(o.lfolders) ? JSON.parse(JSON.stringify(o.lfolders)) : [];
  layers = o.layers || [];
  migL(layers);
  if (o.animMethod === 'kf' || o.animMethod === 'fbf') {
    cfg.animMethod = o.animMethod;
    if (o.animMethod === 'kf') {
      tool = 'size';
      pivotMode = false;
      if (window.__TF_DRAW && window.__TF_DRAW.active) window.__TF_DRAW.setTool(null);
      if (!DK.matches) { symOpen = false; inspOpen = false; syncPanels(); }
    } else {
      window.TFKF?.close?.();
      window.TFKF?.closeAddSheet?.();
      document.body.classList.remove('kf-drawing', 'kf-dock-open');
    }
    if (typeof window.setTlMode === 'function') window.setTlMode(o.animMethod === 'kf' ? 'sheet' : 'cards');
  }
  if (typeof isFbfMode === 'function' && isFbfMode() && typeof ensureFrameIndependentAll === 'function') {
    ensureFrameIndependentAll();
  }
  frames = Math.max(1, o.frames || 1);
  durs = Array.isArray(o.durs) && o.durs.length === frames ? o.durs : Array(frames).fill(1);
  fk = Array.isArray(o.fk) && o.fk.length === frames ? o.fk : Array(frames).fill(0);
  an = o.an || [];
  loopRange = o.loopRange && typeof o.loopRange === 'object' ? { start: Math.max(0, Math.min(frames - 1, +o.loopRange.start || 0)), end: Math.max(0, Math.min(frames - 1, +o.loopRange.end || 0)) } : null;
  selFolderId = null;
  emfRange = null;
  Z.r = 0;
  fps = Math.max(1, Math.min(60, +o.fps || 12));
  cur = Math.max(0, Math.min(o.cur || 0, frames - 1));
  sel = Math.min(o.sel ?? -1, layers.length - 1);
  nextLayerId = o.nid || Math.max(1, ...layers.map(l => (l.id || 0) + 1));
  cfg.pn = o.pn || cfg.pn || 'Animation';
  cfg.bgc = o.bgc || '#ffffff';
  cfg.bgt = o.bgt ? 1 : 0;
  cfg.bgPat = o.bgPat || 'solid';
  await setBgImg(o.bgImg || '');
  report(0.88, 'Loading keyframes & camera...', 'camera.kf · audio');
  if (window.CAM) {
    if (typeof window.CAM.loadData === 'function') window.CAM.loadData(o.cam);
    else window.CAM.kf = o.cam && typeof o.cam === 'object' ? JSON.parse(JSON.stringify(o.cam)) : {};
  }
  if (window.TFAnimBg && typeof window.TFAnimBg.loadData === 'function') window.TFAnimBg.loadData(o.bgAnim || null);
  if (window.TFPngChars && typeof window.TFPngChars.loadData === 'function') window.TFPngChars.loadData(o.pngChars || []);
  if (window.__TF_DRAW && typeof window.__TF_DRAW.clearMask === 'function') window.__TF_DRAW.clearMask(false);
  if (window.__TF_AUDIO && typeof window.__TF_AUDIO.loadProjectData === 'function') {
    await window.__TF_AUDIO.loadProjectData(o);
  }
  report(0.96, 'Preparing canvas...', (cfg.pn || 'project') + '.forgue');
  hist = []; redo = []; E = null; dirty = 0;
  document.body.classList.remove('ed');
  if (typeof window.invalidateOnion === 'function') window.invalidateOnion();
  if (typeof window.invalidateThumbs === 'function') window.invalidateThumbs();
  try { tickify(); } catch (_) {}
  if (window.TFKF && typeof window.TFKF.rebuildAllShapes === 'function') window.TFKF.rebuildAllShapes();
  applyCfg();
  syncCfg();
  if (!layers.length) {
    ensureFbfStarterLayer(true, true);
    dirty = 0;
  } else {
    ensureDefaultBrush();
  }
  sg(); ui();
  if (typeof thumbs === 'function') thumbs();
}
const saveProj = async (exportFile = false) => {
  if (E) return toast('Finish editing the part before saving');
  if (!currentProjId) currentProjId = 'p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
  TFLoad.begin('save');
  let saveOk = false;
  try {
    if (exportFile) {
      const pd = projData();
      if (window.__TF_AUDIO && typeof window.__TF_AUDIO.exportProjectAssets === 'function') {
        pd.audioAssets = await window.__TF_AUDIO.exportProjectAssets();
      }
      const b = await saveExport(nmz() + '.forgue', JSON.stringify(pd), 'project', { prompt: true });
      if (typeof window.pjPut === 'function') await window.pjPut(true);
      if (b && (b._tfSavedTo === 'documents' || b._tfSavedTo === 'external' || b._tfSavedTo === 'folder' || b._tfSavedTo === 'data') && b._tfPath) {
        toast('Saved to {path}', { path: b._tfPath });
      } else if (b && b._tfSavedTo === 'share') {
        toast('Opened save/share menu');
      } else {
        toast('Project exported (.forgue)');
      }
    } else if (typeof window.pjPut === 'function') {
      await window.pjPut(false);
    } else {
      await idb('put', 'auto', projData());
      dirty = 0;
      toast('Project saved');
    }
    saveOk = true;
  } catch (e) {
    toast('Save failed: {msg}', { msg: e.message || tr('error') });
  } finally {
    TFLoad.end({ silent: !saveOk });
  }
};
window.saveProj = saveProj;
async function openForgeFile(f) {
  const maxBytes = window.TFStorage ? window.TFStorage.MAX_FORGE_BYTES : 50 * 1024 * 1024;
  if (f.size > maxBytes) { toast('Project file is too large'); return; }
  const door = await TFDoor.close('Reading file...', f.name || 'project.forgue');
  let openOk = false;
  try {
    door.progress(0.16, 'Reading file...', f.name || 'project.forgue');
    const txt = await f.text();
    const parsed = (window.TFStorage && typeof window.TFStorage.safeParseForge === 'function')
      ? window.TFStorage.safeParseForge(txt)
      : JSON.parse(txt);
    await loadProj(parsed, undefined, door.progress);
    if (typeof window.closeHub === 'function') window.closeHub(true);
    await TFDoor.waitEditorReady();
    if (typeof window.pjPut === 'function') await window.pjPut(true);
    openOk = true;
    await door.open({ label: 'Ready', file: f.name || (cfg.pn + '.forgue') });
    toast('Project opened');
  } catch (_) {
    await door.open({ immediate: true });
    toast('Invalid project file');
  }
}
$('#fpj').onchange = async e => {
  const f = e.target.files[0]; e.target.value = '';
  if (f) await openForgeFile(f);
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
function releaseOldSyms(list) {
  if (!Array.isArray(list)) return;
  for (const s of list) {
    if (!s) continue;
    if (Array.isArray(s.fr)) {
      for (const c of s.fr) {
        if (c && typeof c.width === 'number') {
          try { fxMap.delete(c); c._dataUrl = ''; c.width = 0; c.height = 0; } catch (_) {}
        }
      }
    }
    s.th = '';
  }
  _bgCacheKey = '';
  if (_fldTmp) { try { _fldTmp.width = 1; _fldTmp.height = 1; } catch (_) {} }
  if (_outTmp) { try { _outTmp.width = 1; _outTmp.height = 1; } catch (_) {} }
  clearUndoStack(hist);
  clearUndoStack(redo);
}
function setProj(w,h,f,ss,ls,nf,du,an2){releaseOldSyms(syms);currentProjId='p_'+Date.now()+'_'+Math.random().toString(36).slice(2,6);lfolders=[];selFolderId=null;loopRange=null;emfRange=null;if(window.__TF_AUDIO&&typeof window.__TF_AUDIO.reset==='function')window.__TF_AUDIO.reset();if(window.TFAnimBg&&typeof window.TFAnimBg.reset==='function')window.TFAnimBg.reset();if(window.TFPngChars&&typeof window.TFPngChars.reset==='function')window.TFPngChars.reset();if(window.__TF_DRAW&&typeof window.__TF_DRAW.clearMask==='function')window.__TF_DRAW.clearMask(false);setCanvas(w,h);syms=ss;layers=ls;frames=nf;durs=du;fk=Array(nf).fill(0);an=an2||[];fps=Math.max(1,Math.min(60,+f||12));cur=0;sel=ls.length?ls.length-1:-1;if(window.CAM){if(typeof window.CAM.loadData==='function')window.CAM.loadData(null);else window.CAM.kf={};}E=null;dirty=1;document.body.classList.remove('ed');if(typeof isFbfMode==='function'&&isFbfMode()&&typeof ensureFrameIndependentAll==='function')ensureFrameIndependentAll();if(typeof window.invalidateOnion==='function')window.invalidateOnion();if(typeof window.invalidateThumbs==='function')window.invalidateThumbs();if(window.TFKF&&typeof window.TFKF.rebuildAllShapes==='function')window.TFKF.rebuildAllShapes();sg();ui()}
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

// Autosave to project library (and legacy restore cleanup)
let _saveT = 0;
let _saveIdle = 0;
function cancelIdleSave() {
  if (!_saveIdle) return;
  if (typeof cancelIdleCallback === 'function') cancelIdleCallback(_saveIdle);
  else clearTimeout(_saveIdle);
  _saveIdle = 0;
}
function scheduleSave() {
  clearTimeout(_saveT);
  cancelIdleSave();
  _saveT = setTimeout(() => { _saveT = 0; flushAutoSave(false); }, _IS_COARSE ? 10000 : 6000);
}
window.scheduleSave = scheduleSave;
function runAutoSave(force) {
  if (!dirty || E || document.body.classList.contains('hub-open')) return;
  if (!force && (playing || document.body.classList.contains('drawing') || document.body.classList.contains('gr'))) return;
  if (!(layers.length || syms.length || currentProjId)) return;
  if (typeof window.pjPut === 'function') window.pjPut(true);
  else {
    const w = dirty;
    idb('put', 'auto', projData()).then(() => { if (dirty === w) dirty = 0; }).catch(() => {});
  }
}
function flushAutoSave(force = false) {
  if (!dirty || E || document.body.classList.contains('hub-open')) return;
  if (force) {
    clearTimeout(_saveT); _saveT = 0;
    cancelIdleSave();
    runAutoSave(true);
    return;
  }
  if (playing || document.body.classList.contains('drawing') || document.body.classList.contains('gr')) return;
  if (_saveIdle) return;
  const go = () => { _saveIdle = 0; runAutoSave(false); };
  if (typeof requestIdleCallback === 'function') _saveIdle = requestIdleCallback(go, { timeout: 1500 });
  else _saveIdle = setTimeout(go, 200);
}
setInterval(() => flushAutoSave(false), 30000);
addEventListener('pagehide', () => flushAutoSave(true));
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    flushAutoSave(true);
  } else if (document.visibilityState === 'visible' && !document.body.classList.contains('hub-open')) {
    requestAnimationFrame(() => {
      invalidateStageRect();
      applyZ();
      draw(true);
    });
  }
});
addEventListener('orientationchange', () => {
  setTimeout(() => {
    if (!document.body.classList.contains('hub-open')) {
      invalidateStageRect();
      fit();
      applyZ();
      draw(true);
    }
  }, 180);
}, { passive: true });
if ($('#rsn')) $('#rsn').onclick = () => {
  $('#rs').classList.add('off');
  idb('put', 'auto', null).catch(() => {});
};

// Theme & system appearance

const getSysDark = () => !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
const sysDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
window.getResolvedTheme = () => {
  const m = cfg.m || 'gray';
  if (m === 'light') return 'light';
  if (m === 'gray') return 'gray';
  if (m === 'black' || m === 'dark') return 'black';
  if (m === 'custom') {
    const ref = cfg.panel || cfg.base || '#141414';
    return hexLum(ref) > 0.42 ? 'light' : 'black';
  }
  if (m === 'auto') return getSysDark() ? 'black' : 'light';
  return 'gray';
};
function applyBaseSurface(theme) {
  const st = document.documentElement.style;
  const keys = ['--bg', '--p1', '--p2', '--p3', '--ln', '--ln2', '--ovb', '--ink', '--mut'];
  keys.forEach(k => st.removeProperty(k));
  if (cfg.m !== 'custom') return;
  const B = cfg.base || '';
  const P = cfg.panel || '';
  if (B) {
    st.setProperty('--bg', B);
  }
  if (P) {
    const refLight = hexLum(P) > 0.42;
    const ink = refLight ? '#141416' : '#f4f4f6';
    const mut = refLight ? '#525460' : '#a0a1aa';
    const mixTarget = refLight ? '#000000' : '#ffffff';
    st.setProperty('--p1', P);
    st.setProperty('--p2', `color-mix(in srgb, ${P} 91%, ${mixTarget})`);
    st.setProperty('--p3', `color-mix(in srgb, ${P} 83%, ${mixTarget})`);
    st.setProperty('--ln', `color-mix(in srgb, ${P} 84%, ${mixTarget})`);
    st.setProperty('--ln2', `color-mix(in srgb, ${P} 72%, ${mixTarget})`);
    st.setProperty('--ovb', `color-mix(in srgb, ${P} 96%, transparent)`);
    st.setProperty('--ink', ink);
    st.setProperty('--mut', mut);
  }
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
  const c1Txt = theme === 'light' && c1Light
    ? `color-mix(in srgb, ${c1} 58%, #141416)`
    : (theme !== 'light' && hexLum(c1) < 0.1 ? `color-mix(in srgb, ${c1} 50%, #ffffff)` : c1);
  r.style.setProperty('--c1-txt', c1Txt);
  r.classList.toggle('c1-dark-ink', c1Light);
  r.classList.toggle('acc-dark-ink', c4Light);
}

function hslToHex(h, s, l) {
  const sn = s / 100, ln = l / 100;
  const a = sn * Math.min(ln, 1 - ln);
  const f = n => {
    const k = (n + h / 30) % 12;
    const col = ln - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * col).toString(16).padStart(2, '0');
  };
  return '#' + f(0) + f(8) + f(4);
}
let _rbHue = 346, _rbRaf = 0, _rbLastT = 0, _rbEmitT = 0;
function applyRainbowStep(hue) {
  const r = document.documentElement;
  const isLight = r.dataset.theme === 'light';
  const warmDip = Math.max(0, Math.cos(((hue - 85) * Math.PI) / 180));
  const baseL = (isLight ? 45 : 51) - warmDip * (isLight ? 7 : 6);
  const c1 = hslToHex(hue, 78, baseL);
  const c2 = hslToHex(hue, 82, Math.min(72, baseL + 12));
  const c4 = hslToHex(hue, 76, Math.max(32, baseL - 7));
  const cTxt = hslToHex(hue, 84, isLight ? Math.max(30, baseL - 6) : Math.min(76, baseL + 17));
  r.style.setProperty('--c1', c1);
  r.style.setProperty('--c2', c2);
  r.style.setProperty('--c4', c4);
  r.style.setProperty('--c1-txt', cTxt);
}
function stopRainbowTimer() {
  if (_rbRaf) { cancelAnimationFrame(_rbRaf); _rbRaf = 0; }
  _rbLastT = 0;
  _rbEmitT = 0;
}
function _rbTick(now) {
  _rbRaf = 0;
  if (!cfg.rainbowAcc || cfg.perfMode || document.visibilityState !== 'visible') { stopRainbowTimer(); return; }
  const dt = _rbLastT ? Math.min(0.1, (now - _rbLastT) / 1000) : 0.033;
  _rbLastT = now;
  const drawing = document.body && document.body.classList.contains('drawing');
  if (!drawing) {
    _rbHue = (_rbHue + 54 * dt) % 360; // smooth full spectrum cycle (~6.7s)
    if (! _rbEmitT || now - _rbEmitT >= 32) { // ~30 fps cap to keep DOM/style work light
      _rbEmitT = now;
      applyRainbowStep(_rbHue);
    }
  }
  _rbRaf = requestAnimationFrame(_rbTick);
}
function syncRainbowTimer() {
  const reduceMotion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!cfg.rainbowAcc) { stopRainbowTimer(); return; }
  const r = document.documentElement;
  r.style.setProperty('--on-c1', '#ffffff');
  r.style.setProperty('--on-acc', '#ffffff');
  applyRainbowStep(_rbHue);
  if (cfg.perfMode || reduceMotion || document.visibilityState !== 'visible') {
    stopRainbowTimer();
    return;
  }
  if (!_rbRaf) {
    _rbLastT = 0;
    _rbEmitT = 0;
    _rbRaf = requestAnimationFrame(_rbTick);
  }
}

const ACCENT_NAMES = {
  '#e5486d': 'Rose', '#dc2646': 'Crimson', '#ea713b': 'Apricot',
  '#e29a21': 'Amber', '#65a34e': 'Sage', '#1fa878': 'Emerald',
  '#199fa8': 'Teal', '#2b82e8': 'Azure', '#5c66e6': 'Indigo',
  '#8b5cf6': 'Iris', '#c64ba8': 'Plum',
};
function syncSetLabels() {
  const m = cfg.m || 'gray';
  const mLbl = m === 'auto'
    ? tr(getSysDark() ? 'Auto (Dark)' : 'Auto (Light)')
    : tr(m === 'light' ? 'White' : m === 'gray' ? 'Gray' : m === 'custom' ? 'Custom' : 'Black');
  const cHex = String(cfg.c1 || PAL.c1).toLowerCase();
  const cLbl = cfg.rainbowAcc ? tr('Colorful') : (ACCENT_NAMES[cHex] ? tr(ACCENT_NAMES[cHex]) : cHex.toUpperCase());
  if ($('#set-app-sub')) $('#set-app-sub').textContent = `${mLbl} · ${cLbl}`;
  if ($('#set-acc-dot')) {
    const dot = $('#set-acc-dot');
    dot.style.display = '';
    dot.classList.toggle('is-rainbow', !!cfg.rainbowAcc);
    dot.style.background = cfg.rainbowAcc ? '' : (cfg.c1 || PAL.c1);
  }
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
  if ($('#set-dir-sub') && window.TFStorage && typeof window.TFStorage.getFolderLabel === 'function') {
    window.TFStorage.getFolderLabel().then(lbl => {
      const el = $('#set-dir-sub');
      if (el && lbl) el.textContent = lbl;
    }).catch(() => {});
  }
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
  if (mt) mt.setAttribute('content', (cfg.m === 'custom' && (cfg.panel || cfg.base)) || (theme === 'light' ? '#ffffff' : (theme === 'black' ? '#000000' : '#23252a')));
  r.classList.remove('custom-cursors');
  r.classList.toggle('no-bg-anim', cfg.bgAnim === 0 || !!cfg.perfMode);
  r.classList.toggle('rainbow-acc', !!cfg.rainbowAcc);
  r.classList.toggle('bg-is-dark', cfg.m === 'custom' ? hexLum(cfg.base || (theme === 'light' ? '#f2f3f6' : '#141414')) <= 0.42 : theme !== 'light');
  r.classList.toggle('no-draw-mode', cfg.drawMode === 0);
  r.classList.toggle('perf-mode', !!cfg.perfMode);
  r.classList.toggle('anim-kf', cfg.animMethod === 'kf');
  if (cfg.rainbowAcc) {
    r.classList.remove('c1-dark-ink', 'acc-dark-ink');
    syncRainbowTimer();
  } else {
    stopRainbowTimer();
    r.style.setProperty('--c1', cfg.c1 || PAL.c1);
    r.style.setProperty('--c2', cfg.c2 || PAL.c2);
    r.style.setProperty('--c4', cfg.c4 || cfg.c1 || PAL.c4);
    applyAccentContrast(theme);
  }
  r.style.setProperty('--c3', cfg.c3 || PAL.c3);
  if (cfg.symW) r.style.setProperty('--sym-w', Math.max(200, Math.min(460, +cfg.symW)) + 'px');
  else r.style.removeProperty('--sym-w');
  if (cfg.inspW) r.style.setProperty('--insp-w', Math.max(200, Math.min(460, +cfg.inspW)) + 'px');
  else r.style.removeProperty('--insp-w');
  document.body.style.fontSize = (cfg.fs || 14) + 'px';
  applyBaseSurface(theme);
  if ($('#mb')) $('#mb').classList.toggle('show', !!cfg.mb);
  if ($('#sb')) $('#sb').classList.toggle('show', !!cfg.sbar);
  cv.classList.toggle('trans', !!(cfg.bgt || cfg.bgPat === 'transparent'));
  cv.classList.toggle('cm-gray', cfg.colorMode === 'gray');
  cv.classList.toggle('cm-sepia', cfg.colorMode === 'sepia');
  if ($('#bonion')) $('#bonion').classList.toggle('on', !!onion);
  if (window.__TF_DRAW && typeof window.__TF_DRAW.syncUI === 'function') window.__TF_DRAW.syncUI();
  syncSetLabels();
  if (typeof window.__SMM_SYNC_HUB_THEME === 'function') window.__SMM_SYNC_HUB_THEME();
  saveCfg();
  fit();
  draw();
}

function syncCfg() {
  $$('#set [data-k]').forEach(i => { if (cfg[i.dataset.k] !== undefined) i.value = cfg[i.dataset.k]; });
  if ($('#abga')) $('#abga').checked = cfg.bgAnim !== 0;
  if ($('#adraw')) $('#adraw').checked = cfg.drawMode !== 0;
  if ($('#aperf')) $('#aperf').checked = !!cfg.perfMode;
  if ($('#agest')) $('#agest').checked = cfg.gestures !== 0;
  if ($('#arot')) $('#arot').checked = cfg.canvasRotate !== 0;
  if ($('#astylus')) $('#astylus').checked = !!cfg.stylusOnly;
  if ($('#agp')) $('#agp').checked = cfg.gamepad !== 0;
  $$('[data-am]').forEach(b => b.classList.toggle('on', b.dataset.am === (cfg.animMethod === 'kf' ? 'kf' : 'fbf')));
  if ($('#asm')) $('#asm').checked = !!cfg.simple;
  if ($('#atlo')) $('#atlo').checked = !!cfg.tlo;
  if ($('#asb')) $('#asb').checked = !!cfg.sbar;
  if ($('#inf')) $('#inf').checked = !!cfg.inf;
  if ($('#fad-row')) $('#fad-row').hidden = !cfg.inf;
  if ($('#fad')) $('#fad').checked = cfg.fad !== 0;
  if ($('#agsz')) $('#agsz').value = cfg.gsz || 48;
  if ($('#asfx')) $('#asfx').checked = !!cfg.sfx;
  if ($('#avol')) $('#avol').value = Math.round((cfg.vol ?? 0.3) * 100);
  if ($('#set-lang')) $('#set-lang').value = cfg.lang || 'en';
  $$('[data-lg]').forEach(b => b.classList.toggle('on', b.dataset.lg === cfg.lang));
  syncSetLabels();
}

const onSysTheme = () => { if (cfg.m === 'auto') applyCfg(); };
if (sysDark) {
  if (typeof sysDark.addEventListener === 'function') sysDark.addEventListener('change', onSysTheme);
  else if (typeof sysDark.addListener === 'function') sysDark.addListener(onSysTheme);
}
const recheckAutoTheme = () => {
  if (cfg.m === 'auto' && document.documentElement.dataset.theme !== (getSysDark() ? 'black' : 'light')) applyCfg();
};
window.recheckAutoTheme = recheckAutoTheme;
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') recheckAutoTheme();
  syncRainbowTimer();
});
addEventListener('focus', recheckAutoTheme);
document.addEventListener('fullscreenchange', syncSetLabels);
if ($('#st')) $('#st').onclick = () => {
  syncCfg();
  if (typeof window.__SMM_MUS_SYNC_SET === 'function') window.__SMM_MUS_SYNC_SET();
  $('#set').classList.remove('off');
};
if ($('#sx')) $('#sx').onclick = () => $('#set').classList.add('off');
if ($('#set-open-kbd')) $('#set-open-kbd').onclick = () => $('#kbdmd').classList.remove('off');
if ($('#kbdx')) $('#kbdx').onclick = () => $('#kbdmd').classList.add('off');
if ($('#set-open-app')) $('#set-open-app').onclick = () => { if (typeof window.openAppView === 'function') window.openAppView(); };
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
if ($('#adraw')) $('#adraw').onchange = e => {
  cfg.drawMode = e.target.checked ? 1 : 0;
  if (cfg.drawMode === 0 && window.__TF_DRAW && window.__TF_DRAW.active) setRailTool('move');
  applyCfg();
  syncCfg();
};
if ($('#aperf')) $('#aperf').onchange = e => { cfg.perfMode = e.target.checked ? 1 : 0; applyCfg(); syncCfg(); };
if ($('#agest')) $('#agest').onchange = e => { cfg.gestures = e.target.checked ? 1 : 0; saveCfg(); };
if ($('#arot')) $('#arot').onchange = e => { cfg.canvasRotate = e.target.checked ? 1 : 0; if (!cfg.canvasRotate && Z.r) { Z.r = 0; applyZ(); } saveCfg(); };
if ($('#astylus')) $('#astylus').onchange = e => { cfg.stylusOnly = e.target.checked ? 1 : 0; saveCfg(); };
if ($('#agp')) $('#agp').onchange = e => {
  cfg.gamepad = e.target.checked ? 1 : 0;
  saveCfg();
  if (window.__SMM_GP_MOD && typeof window.__SMM_GP_MOD.sync === 'function') window.__SMM_GP_MOD.sync();
};
window.__SMM_GP = {
  isBlocked: () => document.body.classList.contains('hub-open') || !!document.querySelector('.md:not(.off), .fscreen:not(.off), .bsheet-bg:not(.off), .drawer-bg:not(.off)'),
  pan: (dx, dy) => { Z.x += dx; Z.y += dy; applyZ(); },
  zoom: f => { Z.z = clampZ(Z.z * f); applyZ(); },
  rotate: deg => { if (cfg.canvasRotate === 0) return; Z.r = ((Z.r || 0) + deg + 540) % 360 - 180; applyZ(); },
  resetRot: () => { Z.r = 0; applyZ(); },
  fit: () => { if ($('#zf')) $('#zf').click(); else { fit(); draw(); } },
  zen: () => toggleZenMode(),
  undo: () => { if ($('#un')) $('#un').click(); },
  redo: () => { if ($('#re')) $('#re').click(); },
  playPause: () => togglePlay(),
  prevFrame: () => { stopPlay(); go(-1); },
  nextFrame: () => { stopPlay(); go(1); },
  prevLayer: () => { if (sel > 0) { pick(sel - 1); ui(); } },
  nextLayer: () => { if (sel < layers.length - 1) { pick(sel + 1); ui(); } },
  swapBrush: () => { if (cfg.drawMode !== 0 && window.__TF_DRAW) setRailTool(window.__TF_DRAW.tool === 'eraser' ? 'brush' : 'eraser'); },
  blankFrame: () => addFL(2),
  toggleOnion: () => { if ($('#bonion')) $('#bonion').click(); },
  toggleParts: () => tab(!symOpen),
  openLayers: () => openInsp('lay'),
  toggleSettings: () => { if ($('#set')) { if ($('#set').classList.contains('off')) $('#st')?.click(); else $('#sx')?.click(); } },
  stepBrush: dir => { if (window.__TF_DRAW && typeof window.__TF_DRAW.stepSize === 'function') window.__TF_DRAW.stepSize(dir); },
  closeTop: () => {
    if (document.body.classList.contains('zen-mode')) { toggleZenMode(false); return; }
    if ($('#fx-browser') && !$('#fx-browser').classList.contains('off')) { window.TFFX?.closeBrowser?.(); return; }
    if ($('#kf-addsheet') && !$('#kf-addsheet').classList.contains('off')) { $('#kf-addsheet').classList.add('off'); return; }
    if (typeof window.closeTopOverlay === 'function' && window.closeTopOverlay()) return;
    const mds = [...document.querySelectorAll('.md:not(.off)')];
    const topMd = mds[mds.length - 1];
    if (topMd) {
      if (topMd.id === 'sheet' && exporting) return;
      topMd.classList.add('off');
      if (topMd.id === 'prev') { clearInterval(ptm); ptm = 0; }
      if (topMd.id === 'sheet') stopExPrev();
      if (topMd.id === 'rn') rnCustomCb = null;
      return;
    }
    const fsc = document.querySelector('.fscreen:not(.off), .bsheet-bg:not(.off), .drawer-bg:not(.off)');
    if (fsc) { const x = fsc.querySelector('.xbtn, .ibtn[aria-label="Close"], #sx, #avx'); if (x) x.click(); else fsc.classList.add('off'); return; }
    if (window.__SMM_SEL && window.__SMM_SEL.active) { window.__SMM_SEL.set(0); return; }
    closePopovers();
  },
};
function syncAnimMethodToggle() {
  const isKf = cfg.animMethod === 'kf';
  const btn = $('#am-toggle');
  if (btn) {
    btn.classList.toggle('on', isKf);
    btn.setAttribute('aria-pressed', isKf ? 'true' : 'false');
  }
  const lbl = $('#am-toggle-lbl');
  if (lbl) lbl.textContent = tr(isKf ? 'Keyframe' : 'Frame');
  const setHint = $('#set-am-hint');
  if (setHint) {
    setHint.textContent = tr(isKf
      ? 'Best for rigging characters with parts, smooth tweens, and faster animation.'
      : 'Best for hand-drawn animation, expressive motion, and frame-by-frame effects.');
  }
}
function ensureDefaultBrush() {
  if (cfg.drawMode === 0) return;
  const drawApi = window.__TF_DRAW;
  if (!drawApi || typeof setRailTool !== 'function') return;
  if (drawApi.tool !== 'brush') setRailTool('brush');
  else if (typeof syncRail === 'function') syncRail();
}
function ensureFbfStarterLayer(selectBrush = true, keepCleanHist = false) {
  if (layers.length) return;
  const drawApi = window.__TF_DRAW;
  if (!drawApi || typeof drawApi.createDrawLayer !== 'function') return;
  const prevLen = hist.length;
  drawApi.createDrawLayer();
  if (keepCleanHist && hist.length > prevLen) { hist = []; redo = []; }
  if (selectBrush) ensureDefaultBrush();
}
window.ensureFbfStarterLayer = ensureFbfStarterLayer;
function setAnimMethod(mode, silent = false) {
  const m = mode === 'kf' ? 'kf' : 'fbf';
  cfg.animMethod = m;
  if (m !== 'kf') {
    if (window.TFKF && typeof window.TFKF.close === 'function') window.TFKF.close();
    if (window.TFKF && typeof window.TFKF.closeAddSheet === 'function') window.TFKF.closeAddSheet();
    document.body.classList.remove('kf-drawing', 'kf-dock-open');
    if (typeof ensureFrameIndependentAll === 'function') ensureFrameIndependentAll();
  } else {
    if (!DK.matches) { symOpen = false; inspOpen = false; syncPanels(); }
    // Give Keyframe timelines a comfortable 3-second default span if coming from a tiny frame count
    const targetF = Math.min(120, Math.max(36, Math.round((fps || 12) * 3)));
    if (!silent && frames < 12) {
      while (frames < targetF) {
        frames++;
        durs.push(1);
        fk.push(0);
        layers.forEach(ly => {
          if (!ly || !Array.isArray(ly.f)) return;
          const last = ly.f[ly.f.length - 1] || D();
          ly.f.push({ ...last, nk: true });
        });
        lfolders.forEach(fl => {
          if (!fl || !Array.isArray(fl.f) || !fl.f.length) return;
          fl.f.push({ ...fl.f[fl.f.length - 1], nk: true });
        });
      }
      if (typeof window.invalidateThumbs === 'function') window.invalidateThumbs();
    }
  }
  if (typeof window.setTlMode === 'function') window.setTlMode(m === 'kf' ? 'sheet' : 'cards');
  applyCfg();
  syncCfg();
  syncAnimMethodToggle();
  if (!silent) {
    if (!layers.length) ensureFbfStarterLayer(true, false);
    else ensureDefaultBrush();
  }
  ui();
  setTimeout(() => { fit(); applyZ(); draw(true); }, 30);
}
$$('[data-am]').forEach(b => {
  b.onclick = () => setAnimMethod(b.dataset.am === 'kf' ? 'kf' : 'fbf');
});
if ($('#set-pick-dir')) $('#set-pick-dir').onclick = async () => {
  if (!window.TFStorage || typeof window.TFStorage.pickFolder !== 'function') return;
  const res = await window.TFStorage.pickFolder();
  syncSetLabels();
  if (res && res.ok) {
    if (res.openedSettings) {
      toast('Enable file access for Toon Forge to write directly to Documents/Toon Forge');
    } else {
      toast(res.native ? 'Saved directly to Documents/Toon Forge' : 'Save folder updated: {name}', { name: res.name || '' });
    }
  } else if (res && res.reason === 'unsupported') {
    toast('Folder picker unavailable here — exports use your browser downloads');
  }
};
if ($('#asb')) $('#asb').onchange = e => { cfg.sbar = e.target.checked ? 1 : 0; applyCfg(); };
if ($('#agsz')) $('#agsz').onchange = e => { cfg.gsz = Math.max(8, Math.min(512, +e.target.value || 48)); applyCfg(); };
if ($('#sr')) $('#sr').onclick = () => {
  const keep = {
    pn: cfg.pn, lang: cfg.lang, bgc: cfg.bgc, bgt: cfg.bgt, bgPat: cfg.bgPat, bgImg: cfg.bgImg,
    hubProjDetails: cfg.hubProjDetails, hubMovieDetails: cfg.hubMovieDetails,
    hubProjSort: cfg.hubProjSort, hubProjDir: cfg.hubProjDir,
    hubMovieSort: cfg.hubMovieSort, hubMovieDir: cfg.hubMovieDir,
  };
  cfg = { ...DEF, ...keep };
  onion = 1;
  if ($('#bonion')) $('#bonion').classList.toggle('on', !!onion);
  applyCfg(); syncCfg(); ui();
  toast('Default settings restored');
};

// Audio (lazy WebAudio for click SFX; music playlist managed in timeline.js)
const b64 = x => Uint8Array.from(atob(x), c => c.charCodeAt(0)).buffer;
window.b64 = b64;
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
    ['Open project (.forgue)', '', () => $('#fpj').click()],
    ['Back to projects', '', () => $('#mbtn').click()],
    ['sep'],
    ['Save', 'Ctrl+S', () => saveProj(false)],
    ['Save as (.forgue)...', 'Ctrl+Shift+S', () => saveProj(true)],
    ['sep'],
    ['Import PNGs', 'Ctrl+O', () => { imode = 'sym'; $('#fi').click(); }],
    ['Import animated sequence', '', () => { imode = 'anim'; $('#fi').click(); }],
    ['Import spritemap', '', () => $('#fsm').click()],
    ['sep'],
    ['Project settings', '', () => openNp('resize')],
    ['Canvas', '', openCanvasMenu],
    ['Export...', 'Ctrl+E', openExport],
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
    ['Switch timeline view', '', () => { if (cfg.animMethod !== 'kf') setTlMode(cfg.tlMode === 'sheet' ? 'cards' : 'sheet'); }],
    ['Zen fullscreen', '', () => toggleZenMode(), () => document.body.classList.contains('zen-mode')],
    ['View mode', '', () => vmSet(1)],
    ['Parts', 'Tab', () => tab(!symOpen), () => symOpen],
  ],
  Animation: [
    ['Play / pause', 'Space', togglePlay],
    ['Loop playback range', '', () => toggleLoopRange(), () => !!loopRange],
    ['Edit multiple frames', '', () => toggleEmfRange(), () => !!emfRange],
    ['Camera preview', '', () => $('#pl').click()],
    ['Camera Editor', 'C', () => window.CAM?.openStudio?.()],
    ['Motion Path', '', () => window.TFMotionPoints?.openWizard?.()],
    ['Floating transform', '', () => window.TFFloat?.openQuickTransform?.()],
    ['sep'],
    ['PNG Characters', '', () => window.TFPngChars?.isActive?.() ? window.TFPngChars.open() : window.TFPngChars?.addLayer?.()],
    ['Animated background', '', () => window.TFAnimBg?.isActive?.() ? window.TFAnimBg.open() : window.TFAnimBg?.addLayer?.('gradient')],
    ['sep'],
    ['New frame', 'N', () => addFL(0)],
    ['Empty frame', 'E', () => addFL(2)],
    ['Bake keyframes (2s)', '', () => bakeKeyframes(2)],
    ['Bake keyframes (1s)', '', () => bakeKeyframes(1)],
    ['Reverse frames', '', reverseFrames],
    ['Distribute to layers', '', distributeToLayers],
    ['Animations (groups)', 'G', () => openGrp()],
    ['Audio editor', 'A', () => { if (window.__TF_AUDIO && typeof window.__TF_AUDIO.open === 'function') window.__TF_AUDIO.open(); }],
    ['Music playlist', 'M', () => { if (typeof window.openMusicModal === 'function') window.openMusicModal(); }],
  ],
  Help: [
    ['Keyboard shortcuts', 'F1', () => $('#kbdmd').classList.remove('off')],
    ['Settings', '', () => { syncCfg(); $('#set').classList.remove('off'); }],
  ],
};
const PROJ_MENU = [
  ['Back to projects', '', () => { if (typeof window.openPj === 'function') window.openPj(); else if (typeof window.openHub === 'function') window.openHub(); }],
  ['New project', '', () => openNp('new')],
  ['Open project (.forgue)', '', () => $('#fpj').click()],
  ['sep'],
  ['Save', 'Ctrl+S', () => saveProj(false)],
  ['Save as (.forgue)...', 'Ctrl+Shift+S', () => saveProj(true)],
  ['Export...', 'Ctrl+E', openExport],
  ['sep'],
  ['Project settings', '', () => openNp('resize')],
  ['Canvas', '', openCanvasMenu],
  ['Import spritemap', '', () => $('#fsm').click()],
  ['sep'],
  ['Motion Path', '', () => window.TFMotionPoints?.openWizard?.()],
  ['Camera Editor', '', () => window.CAM?.openStudio?.()],
  ['PNG Characters', '', () => window.TFPngChars?.isActive?.() ? window.TFPngChars.open() : window.TFPngChars?.addLayer?.()],
  ['Animated background', '', () => window.TFAnimBg?.isActive?.() ? window.TFAnimBg.open() : window.TFAnimBg?.addLayer?.('gradient')],
  ['sep'],
  ['Onion skin settings', '', () => openOnionPop($('#bonion'))],
  ['Guide grid', '#', () => { cfg.grid = cfg.grid ? 0 : 1; applyCfg(); }, () => !!cfg.grid],
  ['Guides & snapping', '', () => { cfg.snap = cfg.snap ? 0 : 1; applyCfg(); }, () => !!cfg.snap],
  ['Striped background', '', () => { cfg.bgAnim = cfg.bgAnim === 0 ? 1 : 0; applyCfg(); }, () => cfg.bgAnim !== 0],
  ['Audio editor', 'A', () => { if (window.__TF_AUDIO && typeof window.__TF_AUDIO.open === 'function') window.__TF_AUDIO.open(); }],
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
  if (typeof window.openPj === 'function') {
    await window.openPj();
  } else if (typeof window.openHub === 'function') {
    stopPlay();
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
  if (!e.target.closest('#mb, #mbtn, #bmore, #dd, .pop, #pfoldpop, #gestpop, #ladd-imp, #hcpop')) closePopovers();
  const lbl = e.target.closest('label');
  const inColorLbl = !!(lbl && lbl.querySelector('input[type="color"]'));
  if (typeof window.closeAccPop === 'function' && !inColorLbl && !e.target.closest('#accpop, [data-avc="custom"], input[type="color"]')) window.closeAccPop();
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
    if (document.body.classList.contains('zen-mode')) { toggleZenMode(false); return; }
    if ($('#fx-browser') && !$('#fx-browser').classList.contains('off')) { window.TFFX?.closeBrowser?.(); return; }
    if ($('#kf-addsheet') && !$('#kf-addsheet').classList.contains('off')) { $('#kf-addsheet').classList.add('off'); return; }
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
    else if (!md && !playing) {
      if (!window.__TF_SPACE_PAN) {
        window.__TF_SPACE_PAN = true;
        window.__TF_SPACE_PAN_USED = false;
        document.body.classList.add('space-pan');
      }
    } else if (!md && playing) {
      togglePlay();
    }
    return;
  }
  if (md) return;

  if (c) {
    if (kl === 'z') { e.preventDefault(); $(e.shiftKey ? '#re' : '#un').click(); }
    else if (kl === 'y') { e.preventDefault(); $('#re').click(); }
    else if (kl === 's') { e.preventDefault(); saveProj(!!e.shiftKey); }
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
  else if (kl === 'b') { if (cfg.drawMode !== 0 && window.__TF_DRAW) setRailTool('brush'); else setRailTool('sel', { toggle: true }); }
  else if (kl === 'x') { if (cfg.drawMode !== 0 && window.__TF_DRAW) setRailTool(window.__TF_DRAW.tool === 'eraser' ? 'brush' : 'eraser'); }
  else if (kl === 'i') { if (cfg.drawMode !== 0 && window.__TF_DRAW) setRailTool('dropper'); }
  else if (kl === 'a') { if (window.__TF_AUDIO && typeof window.__TF_AUDIO.open === 'function') window.__TF_AUDIO.open(); }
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
  else if (k === '[' || k === ']') {
    const drawBrush = !e.shiftKey && window.__TF_DRAW && window.__TF_DRAW.active && (window.__TF_DRAW.tool === 'brush' || window.__TF_DRAW.tool === 'eraser') && typeof window.__TF_DRAW.stepSize === 'function';
    if (drawBrush) { e.preventDefault(); window.__TF_DRAW.stepSize(k === ']' ? 1 : -1); }
    else k === ']' ? addTick() : subTick();
  }
  else if (k === ',' ) { e.preventDefault(); stopPlay(); go(-1); }
  else if (k === '.') { e.preventDefault(); stopPlay(); go(1); }
  else if (k === 'Enter') { e.preventDefault(); togglePlay(); }
  else if (k === '/') { e.preventDefault(); if (layers[sel]) toggleAlphaLockLayer(layers[sel]); }
  else if (k === 'F5') { e.preventDefault(); e.shiftKey ? subTick() : addTick(); }
  else if (k === 'F6') {
    e.preventDefault();
    const l = layers[sel];
    if (l) {
      if (e.shiftKey) {
        if (cur === 0) { toast('Keep the first keyframe'); return; }
        if (l.f && l.f[cur] && !l.f[cur].nk) { snap(0); l.f[cur].nk = 1; ui(); }
      } else {
        const beforePose = { ...pose(l, t0()) };
        snap(0);
        if (!Array.isArray(l.f)) l.f = [];
        if (l.f.length <= cur) {
          const seed = l.f.length ? l.f[l.f.length - 1] : D();
          while (l.f.length <= cur) l.f.push(l.f.length === 0 ? { ...seed } : { ...seed, nk: true });
        }
        delete beforePose.nk;
        delete beforePose.tw;
        delete beforePose.rotDir;
        delete beforePose.rotTimes;
        l.f[cur] = beforePose;
        ui();
      }
    } else if (!e.shiftKey) {
      addFL(0);
    }
  }
  else if (k === 'F7') { e.preventDefault(); addFL(2); }
  else if (k === 'F1') { e.preventDefault(); $('#kbdmd').classList.remove('off'); }
});

function clearSpacePan(playOnTap) {
  if (!window.__TF_SPACE_PAN) return;
  const used = !!window.__TF_SPACE_PAN_USED;
  window.__TF_SPACE_PAN = false;
  window.__TF_SPACE_PAN_USED = false;
  document.body.classList.remove('space-pan');
  if (playOnTap && !used) {
    const pv = !$('#prev').classList.contains('off');
    const md = document.querySelector('.md:not(.off)');
    if (!pv && !md) togglePlay();
  }
}
window.addEventListener('keyup', e => { if (e.key === ' ') clearSpacePan(true); });
window.addEventListener('blur', () => clearSpacePan(false));

// Timeline Tools, Animation Groups & Mobile Gesture helpers
function createNullLayer(name) {
  snap(0);
  const c = mkc(1, 1);
  const cnt = layers.filter(l => l && l.isNull).length + 1;
  const nm = (name || (tr('Null') + ' ' + cnt)).trim();
  syms.push({ name: nm, w: 1, h: 1, fold: '', isNull: 1, fr: [c], th: '' });
  const si = syms.length - 1;
  const fArr = Array.from({ length: frames }, (_, i) => {
    const p = { ...D(), x: W / 2, y: H / 2, ax: 0.5, ay: 0.5 };
    if (i > 0) p.nk = 1;
    return p;
  });
  const l = { id: nextLayerId++, n: nm, s: si, vis: 1, lk: 0, lp: 'SF', o: 0, isNull: 1, blend: 'source-over', folderId: selFolderId || '', f: fArr };
  layers.push(l);
  sel = layers.length - 1;
  selFolderId = null;
  ui();
  toast('Null object created');
  return l;
}
function createTransformGroup(name) {
  return createLayerFolder(name, true);
}
function bakeKeyframes(step = 2) {
  const s = Math.max(1, Math.min(6, Math.round(+step || 2)));
  const T = tot();
  if (T < 2) return toast('Add more frames first');
  snap(0);
  const ticks = [];
  for (let t = 0; t < T; t += s) ticks.push(t);
  const newDurs = ticks.map((t, idx) => (idx < ticks.length - 1 ? ticks[idx + 1] - t : Math.max(1, T - t)));
  const newFk = ticks.map(() => 0);
  layers.forEach(l => {
    l.f = ticks.map(t => {
      const p = { ...pose(l, t), tw: '' };
      delete p.nk;
      return p;
    });
  });
  lfolders.forEach(fld => {
    if (!folderHasXform(fld)) return;
    fld.f = ticks.map(t => {
      const p = { ...folderPose(fld, t) };
      delete p.nk;
      return p;
    });
  });
  frames = ticks.length;
  durs = newDurs;
  fk = newFk;
  cur = Math.min(cur, frames - 1);
  if (loopRange) loopRange = { start: Math.min(loopRange.start, frames - 1), end: Math.min(loopRange.end, frames - 1) };
  ui();
  toast(tr('Baked {n} keyframes', { n: frames }));
}
function reverseFrames() {
  if (frames < 2) return toast('Add more frames first');
  snap(0);
  durs.reverse();
  fk.reverse();
  layers.forEach(l => {
    if (Array.isArray(l.f)) l.f.reverse();
    if (l.inF != null || l.outF != null) {
      const a = l.inF != null ? l.inF : 0;
      const b = l.outF != null ? l.outF : frames - 1;
      l.inF = frames - 1 - b;
      l.outF = frames - 1 - a;
    }
  });
  lfolders.forEach(fld => { if (Array.isArray(fld.f)) fld.f.reverse(); });
  an.forEach(a => {
    const ns = frames - 1 - a.e, ne = frames - 1 - a.s;
    a.s = Math.max(0, ns); a.e = Math.min(frames - 1, ne);
  });
  if (loopRange) loopRange = { start: frames - 1 - loopRange.end, end: frames - 1 - loopRange.start };
  cur = frames - 1 - cur;
  ui();
  toast('Frames reversed');
}
function distributeToLayers() {
  const l = layers[sel];
  if (l && !l.draw && !l.isNull && syms[l.s] && syms[l.s].fr.length > 1) {
    const s = syms[l.s];
    const basePose = pose(l, t0());
    snap(0);
    s.fr.forEach((_, idx) => {
      const fArr = Array.from({ length: frames }, (__, fi0) => {
        const p = { ...basePose, sf: idx };
        if (fi0 > 0) p.nk = 1;
        return p;
      });
      layers.push({ id: nextLayerId++, n: `${s.name}_${idx + 1}`, s: l.s, vis: 1, lk: 0, lp: 'SF', o: idx, blend: l.blend || 'source-over', folderId: l.folderId || '', f: fArr });
    });
    ui();
    toast(tr('Distributed to {n} layers', { n: s.fr.length }));
    return;
  }
  if (symSelSet.size > 0) {
    const list = [...symSelSet];
    list.forEach(i => placeSym(i));
    symSelSet.clear(); symBatchMode = false;
    sg(); ui();
    toast(tr('Distributed to {n} layers', { n: list.length }));
    return;
  }
  toast('Select a multi-frame part or batch-select parts first');
}
function toggleLoopRange(start, end) {
  if (start != null && end != null) {
    const a = Math.max(0, Math.min(frames - 1, start));
    const b = Math.max(a, Math.min(frames - 1, end));
    loopRange = { start: a, end: b };
    toast('Loop range set');
  } else if (loopRange) {
    loopRange = null;
    toast('Loop range cleared');
  } else {
    const a = Math.max(0, cur - 2);
    const b = Math.min(frames - 1, Math.max(a, cur + 2));
    loopRange = { start: a, end: b };
    toast('Loop range set');
  }
  ui();
}
function setLoopFromCur(which) {
  const curA = loopRange ? loopRange.start : 0;
  const curB = loopRange ? loopRange.end : frames - 1;
  if (which === 'start') loopRange = { start: cur, end: Math.max(cur, curB) };
  else if (which === 'end') loopRange = { start: Math.min(curA, cur), end: cur };
  else loopRange = null;
  ui();
  toast(loopRange ? 'Loop range set' : 'Loop range cleared');
}
function toggleEmfRange(start, end) {
  if (start != null && end != null) {
    emfRange = { start: Math.max(0, Math.min(frames - 1, start)), end: Math.max(0, Math.min(frames - 1, end)) };
    toast('Edit multiple frames on');
  } else if (emfRange) {
    emfRange = null;
    toast('Edit multiple frames off');
  } else {
    emfRange = { start: Math.max(0, cur - 2), end: Math.min(frames - 1, cur + 2) };
    toast('Edit multiple frames on');
  }
  ui();
}
function toggleZenMode(force) {
  const on = force == null ? !document.body.classList.contains('zen-mode') : !!force;
  document.body.classList.toggle('zen-mode', on);
  const exBtn = $('#zen-exit');
  if (exBtn) exBtn.classList.toggle('off', !on);
  setTimeout(() => { fit(); draw(); }, 40);
}
function openGestPop() {
  const pop = $('#gestpop');
  if (!pop) return;
  closePopovers();
  const items = [
    ['undo', 'Undo'],
    ['redo', 'Redo'],
    ['copy', 'Copy'],
    ['paste', 'Paste'],
    ['alpha', 'Toggle alpha lock'],
    ['mirror', 'Mirror view'],
    ['fit', 'Reset zoom'],
    ['zen', 'Zen fullscreen'],
  ];
  pop.innerHTML = `<div class="gpop-title">${esc(tr('Quick actions'))}</div><div class="gpop-grid">` +
    items.map(([id, lb]) => `<button type="button" class="btn-soft sm" data-ga2="${id}">${esc(tr(lb))}</button>`).join('') +
    `</div>`;
  pop.classList.remove('off');
  const pr = pop.getBoundingClientRect();
  pop.style.left = Math.max(10, Math.round((innerWidth - pr.width) / 2)) + 'px';
  pop.style.top = Math.max(16, Math.round((innerHeight - pr.height) / 3)) + 'px';
}
if ($('#gestpop')) $('#gestpop').onclick = e => {
  const b = e.target.closest('[data-ga2]');
  if (!b) return;
  const a = b.dataset.ga2;
  closePopovers();
  if (a === 'undo') $('#un')?.click();
  else if (a === 'redo') $('#re')?.click();
  else if (a === 'copy') $('#bcopy')?.click();
  else if (a === 'paste') $('#bpaste')?.click();
  else if (a === 'alpha') { if (layers[sel]) toggleAlphaLockLayer(layers[sel]); }
  else if (a === 'mirror') { stage.classList.toggle('mirror-view'); drawOverlay(); }
  else if (a === 'fit') resetZoom();
  else if (a === 'zen') toggleZenMode();
};
if ($('#zen-exit')) $('#zen-exit').onclick = () => toggleZenMode(false);
function toggleKeyframeNow() {
  const fld = getActiveSelFolder();
  if (fld) {
    if (fld.lk) return toast('This folder is locked');
    const wasKey = !!(fld.f && fld.f[cur] && !fld.f[cur].nk);
    if (wasKey && cur === 0) return toast('Keep the first keyframe');
    const beforePose = { ...folderPose(fld, t0()) };
    snap(0);
    ensureFolderFrames(fld);
    if (wasKey) {
      fld.f[cur].nk = 1;
      toast('Keyframe removed');
    } else {
      delete beforePose.nk;
      delete beforePose.tw;
      delete beforePose.rotDir;
      delete beforePose.rotTimes;
      fld.f[cur] = beforePose;
      toast('Keyframe created');
    }
    ui();
    return;
  }
  const l = layers[sel];
  if (!l) return toast(layers.length ? 'Select a layer first' : 'Add a part first');
  if (l.lk) return toast('This layer is locked');
  const wasKey = !!(l.f && l.f[cur] && !l.f[cur].nk);
  if (wasKey && cur === 0) return toast('Keep the first keyframe');
  const beforePose = { ...pose(l, t0()) };
  snap(0);
  if (!Array.isArray(l.f)) l.f = [];
  if (l.f.length <= cur) {
    const seed = l.f.length ? l.f[l.f.length - 1] : D();
    while (l.f.length <= cur) l.f.push(l.f.length === 0 ? { ...seed } : { ...seed, nk: true });
  }
  if (wasKey) {
    l.f[cur].nk = 1;
    toast('Keyframe removed');
  } else {
    delete beforePose.nk;
    delete beforePose.tw;
    delete beforePose.rotDir;
    delete beforePose.rotTimes;
    l.f[cur] = beforePose;
    toast('Keyframe created');
  }
  ui();
}
if ($('#akfadd')) $('#akfadd').onclick = toggleKeyframeNow;
if ($('#akfnew')) $('#akfnew').onclick = () => {
  if (window.TFKF && typeof window.TFKF.openAddSheet === 'function') window.TFKF.openAddSheet('shape');
};
if ($('#aloop')) $('#aloop').onclick = () => toggleLoopRange();

window.__TF_SET_SEL_FOLDER = id => { selFolderId = id || null; if (id) sel = -1; pivotMode = false; };
window.__TF_GET_SEL_FOLDER = () => (selFolderId ? lfolders.find(f => f.id === selFolderId) || null : null);
window.__TF_FOLDER_POSE = (fld, t) => folderPose(fld, t);
window.__TF_ADD_NULL = () => createNullLayer();
window.__TF_ADD_GROUP = () => createTransformGroup();
window.bakeKeyframes = bakeKeyframes;
window.sg = sg;
window.toggleKeyframeNow = toggleKeyframeNow;
window.setAnimMethod = setAnimMethod;
window.isCurrentKeyframe = isCurrentKeyframe;
window.reverseFrames = reverseFrames;
window.distributeToLayers = distributeToLayers;
window.toggleLoopRange = toggleLoopRange;
window.dupLayer = dupLayer;
window.delAll = delAll;
window.openRn = openRn;
window.ensureFolderFrames = ensureFolderFrames;
window.setFolderPivot = setFolderPivot;
window.centerFolderPivot = centerFolderPivot;
window.folderFlip = folderFlip;
window.setAnchor = setAnchor;
window.moveLayerPivotDelta = moveLayerPivotDelta;
window.axOf = axOf;
window.ayOf = ayOf;
window.openInsp = openInsp;
window.applyZ = applyZ;
window.resetZoom = resetZoom;
window.flipH = flipH;
window.flipV = flipV;
window.centerSel = centerSel;
window.setLoopFromCur = setLoopFromCur;
window.toggleEmfRange = toggleEmfRange;
window.toggleZenMode = toggleZenMode;
window.openGestPop = openGestPop;
window.getLoopRange = () => loopRange;
window.getEmfRange = () => emfRange;
window.__TF_SET_PIVOT_MODE = v => { pivotMode = !!v; syncSelBar(); drawOverlay(); };
window.__TF_SET_TOOL = t => { if (typeof HL !== 'undefined' && HL[t]) { tool = t; syncRail(); drawOverlay(); } };
window.__TF_SNAPSHOT_CANVAS = () => {
  try {
    if (!layers.length) return null;
    const sw = BK ? BK.w : W, sh = BK ? BK.h : H;
    if (!sw || !sh) return null;
    const tc = document.createElement('canvas');
    tc.width = sw; tc.height = sh;
    const g = tc.getContext('2d', { willReadFrequently: true });
    const prevEx = window.__TF_EXPORTING;
    window.__TF_EXPORTING = true;
    try { render(g, t0(), 0); } finally { window.__TF_EXPORTING = prevEx; }
    const data = g.getImageData(0, 0, sw, sh).data;
    let x0 = sw, y0 = sh, x1 = -1, y1 = -1;
    for (let y = 0; y < sh; y += 2) {
      const row = y * sw * 4;
      for (let x = 0; x < sw; x += 2) {
        if (data[row + x * 4 + 3] > 10) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
      }
    }
    if (x1 < x0 || y1 < y0) return null;
    const pad = 12;
    x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad);
    x1 = Math.min(sw - 1, x1 + pad); y1 = Math.min(sh - 1, y1 + pad);
    const cw = Math.max(8, x1 - x0 + 1), ch = Math.max(8, y1 - y0 + 1);
    const out = document.createElement('canvas');
    const maxDim = 960;
    const sc = Math.min(1, maxDim / Math.max(cw, ch));
    out.width = Math.max(1, Math.round(cw * sc));
    out.height = Math.max(1, Math.round(ch * sc));
    out.getContext('2d').drawImage(tc, x0, y0, cw, ch, 0, 0, out.width, out.height);
    return out.toDataURL('image/png');
  } catch (_) { return null; }
};

if (typeof window.TFBindHold === 'function') {
  const sgRoot = $('#sg');
  if (sgRoot) {
    window.TFBindHold(sgRoot, '.sc[data-s]', (el, anchor) => {
      openSymPop(+el.dataset.s, anchor);
    }, { filter: () => !symBatchMode, ignore: 'button, input', anchorAtPointer: true, id: 'sym' });
    window.TFBindHold(sgRoot, '.pf-row[data-pfold]', (el, anchor) => {
      openPartFoldPop(el.dataset.pfold, anchor);
    }, { ignore: 'button, input', anchorAtPointer: true, id: 'pfold' });
  }
  const llRoot = $('#ll');
  if (llRoot) {
    window.TFBindHold(llRoot, '.lr[data-l]', (el, anchor) => {
      const li = +el.dataset.l;
      if (layers[li]) openLayMorePop(li, anchor);
    }, { ignore: '.lr-drag, .lr-eye, .lr-op, button, input', anchorAtPointer: true, id: 'lay' });
    window.TFBindHold(llRoot, '.lf-row[data-lf]', (el, anchor) => {
      openFolderPop(el.dataset.lf, anchor);
    }, { ignore: '.lf-drag, [data-lfeye], [data-lftog], button, input', anchorAtPointer: true, id: 'lfold' });
  }
  const tbRoot = $('#topbar');
  if (tbRoot) {
    window.TFBindHold(tbRoot, '#pname', (el, anchor) => {
      try { el.blur(); } catch (_) {}
      openMorePop(anchor);
    }, { ignore: '', delay: 480, anchorAtPointer: true, id: 'pname' });
  }
}

// Translation (English default, Portuguese, Spanish)
var TR = {
  'File': ['Arquivo', 'Archivo'], 'Edit': ['Editar', 'Editar'], 'View': ['Ver', 'Ver'],
  'Animation': ['Animação', 'Animación'], 'Help': ['Ajuda', 'Ayuda'],
  'Projects': ['Projetos', 'Proyectos'], 'Video': ['Vídeo', 'Video'], 'Videos': ['Vídeos', 'Videos'],
  'Movies': ['Filmes', 'Películas'], 'Movie': ['Filme', 'Película'],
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
  'Back to projects': ['Voltar aos projetos', 'Volver a proyectos'], 'Back to layers': ['Voltar às camadas', 'Volver a capas'], 'Settings': ['Configurações', 'Ajustes'],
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
  'Rose': ['Rosa', 'Rosa'], 'Crimson': ['Carmesim', 'Carmesí'], 'Apricot': ['Damasco', 'Albaricoque'],
  'Amber': ['Âmbar', 'Ámbar'], 'Sage': ['Sálvia', 'Salvia'], 'Emerald': ['Esmeralda', 'Esmeralda'],
  'Teal': ['Turquesa', 'Turquesa'], 'Azure': ['Azul', 'Azul'], 'Indigo': ['Índigo', 'Índigo'],
  'Iris': ['Íris', 'Iris'], 'Plum': ['Ameixa', 'Ciruela'],
  'Surfaces': ['Superfícies', 'Superficies'], 'Panels': ['Painéis', 'Paneles'], 'Folders': ['Pastas', 'Carpetas'],
  'Folder color': ['Cor da pasta', 'Color de carpeta'], 'Panels color': ['Cor dos painéis', 'Color de paneles'],
  'Surfaces reset': ['Superfícies restauradas', 'Superficies restablecidas'],
  'Black': ['Preto', 'Negro'], 'Gray': ['Cinza', 'Gris'], 'White': ['Branco', 'Blanco'],
  'Colorful accent': ['Cor de destaque colorida', 'Color de acento colorido'],
  'Cycles the accent color smoothly across the spectrum without changing the background. Pauses automatically in Performance mode.': ['Alterna a cor de destaque suavemente sem mudar o fundo. Pausa automaticamente no modo Desempenho.', 'Cambia el color de acento suavemente sin alterar el fondo. Se pausa en modo Rendimiento.'],
  'Colorful': ['Colorido', 'Colorido'],
  'Base look for menus and workspace: pitch-black AMOLED, neutral gray, bright white, or custom colors.': ['Visual base dos menus e área de trabalho: preto puro AMOLED, cinza neutro, branco ou cores personalizadas.', 'Aspecto base de menús y área de trabajo: negro AMOLED, gris neutro, blanco o colores personalizados.'],
  'Applied to active tools, primary buttons, switches, selections, and the timeline playhead.': ['Aplicada nas ferramentas ativas, botões principais, chaves, seleções e agulha da timeline.', 'Aplicado a herramientas activas, botones principales, interruptores, selecciones y cabezal.'],
  'Customize Background (behind canvas & home), Panels (bars & menus), and Folders (layer folders & camera) separately.': ['Personalize Fundo (atrás do canvas e tela inicial), Painéis (barras e menus) e Pastas separadamente.', 'Personaliza Fondo (detrás del lienzo e inicio), Paneles (barras y menús) y Carpetas por separado.'],
  'Area behind the canvas and home screen': ['Área atrás do canvas e da tela inicial', 'Área detrás del lienzo y pantalla inicial'],
  'Toolbars, drawers, cards, and dialogs': ['Barras, menus, cartões e janelas do app', 'Barras, menús, tarjetas y ventanas'],
  'Layer folders, camera, and secondary badges': ['Pastas de camadas, câmera e marcadores secundários', 'Carpetas de capas, cámara y marcadores secundarios'],
  'Interface language for menus, tools, and dialogs': ['Idioma dos menus, ferramentas e janelas do app', 'Idioma de menús, herramientas y ventanas'],
  'Moving diagonal stripes around the canvas (pauses during playback and drawing)': ['Linhas diagonais em movimento ao redor do canvas (pausa ao reproduzir e desenhar)', 'Líneas diagonales en movimiento alrededor del lienzo (pausa al reproducir y dibujar)'],
  'Saves CPU and battery by pausing background animations, color cycling, and heavy blur': ['Economiza CPU e bateria pausando animações de fundo, troca de cor e desfoques pesados', 'Ahorra CPU y batería pausando animaciones de fondo, cambio de color y desenfoques'],
  'Show brush, eraser, fill, shapes, and text tools (disable for cutout-only animation)': ['Mostra pincel, borracha, balde, formas e texto (desative se animar apenas recortes)', 'Muestra pincel, borrador, relleno, formas y texto (desactiva para animación cutout)'],
  'Size of transform corners, rotation ring, and pivot handles': ['Tamanho dos cantos de transformação, anel de giro e alças de pivô', 'Tamaño de esquinas de transformación, aro de giro y pivote'],
  '2-finger tap to undo, 3 to redo, 4 for Zen mode, or 3-finger swipe down for quick actions': ['Toque com 2 dedos para desfazer, 3 para refazer, 4 para modo Zen ou deslize 3 dedos para baixo', 'Toca con 2 dedos para deshacer, 3 para rehacer, 4 para modo Zen o desliza 3 abajo'],
  'Twist with two fingers on the stage to rotate your view (snaps gently near 90° angles)': ['Gire com dois dedos na tela para rotacionar a visão (encaixe suave perto de 90°)', 'Gira con dos dedos en el escenario para rotar la vista (ajuste suave cada 90°)'],
  'Draw only with a stylus or pen; finger touches pan and zoom instead': ['Desenha apenas com caneta/stylus; toques com dedo apenas movem e dão zoom', 'Dibuja solo con lápiz/stylus; los dedos solo mueven y hacen zoom'],
  'Show artwork beyond the frame border instead of clipping at the edges': ['Mostra o desenho além da borda do quadro em vez de cortar nos limites', 'Muestra el arte fuera del borde en lugar de recortarlo'],
  'Dim parts extending past the frame edge to make framing easier': ['Escurece suavemente o que passa da borda para facilitar o enquadramento', 'Atenúa lo que sale del borde para facilitar el encuadre'],
  'Cell spacing in pixels when the guide grid and snapping are enabled': ['Espaçamento em pixels entre as linhas quando a grade guia e o encaixe estiverem ativos', 'Espaciado en píxeles cuando la cuadrícula guía y el ajuste están activos'],
  'Show only the active layer row in layer timeline mode to save screen space': ['Na timeline por camadas, mostra só a camada selecionada para economizar espaço', 'En la línea de capas muestra solo la capa activa para ahorrar espacio'],
  'Restore default widths and heights for Parts, Inspector, and Timeline': ['Restaura a largura e altura padrão dos painéis de Peças, Inspetor e Timeline', 'Restaura tamaños predeterminados de Piezas, Inspector y Línea de tiempo'],
  'Play a soft tap sound when pressing buttons, frames, or layers': ['Toca um som leve ao pressionar botões, quadros ou camadas', 'Reproduce un sonido suave al pulsar botones, cuadros o capas'],
  'Complete list of keyboard shortcuts and multi-touch gestures': ['Lista completa de atalhos de teclado e gestos multitoque', 'Lista completa de atajos de teclado y gestos táctiles'],
  'Restore default preferences and theme colors without deleting your projects': ['Restaura preferências e cores padrão do app sem apagar seus projetos', 'Restaura preferencias y colores predeterminados sin borrar tus proyectos'],
  'Playlist': ['Playlist', 'Lista'],
  'No track loaded': ['Nenhuma música carregada', 'Sin pista cargada'],
  'Tap Playlist to add audio': ['Toque em Playlist para adicionar áudio', 'Toca Lista para añadir audio'],
  'Play a subtle tap sound on buttons': ['Som sutil ao tocar nos botões', 'Sonido sutil al tocar botones'],
  'Mute': ['Silenciar', 'Silenciar'], 'Unmute': ['Ativar som', 'Activar sonido'],
  'No videos found': ['Nenhum vídeo encontrado', 'No se encontraron videos'],
  'No exported videos yet': ['Nenhum vídeo exportado ainda', 'Aún no hay videos exportados'],
  'Exported videos and animations will appear here ready to preview or share.': ['Vídeos e animações exportados aparecerão aqui prontos para ver ou compartilhar.', 'Los videos y animaciones exportados aparecerán aquí listos para ver o compartir.'],
  'Search projects or videos...': ['Buscar projetos ou vídeos...', 'Buscar proyectos o videos...'],
  'Search projects or movies...': ['Buscar projetos ou filmes...', 'Buscar proyectos o películas...'],
  'Loading': ['Carregando', 'Cargando'],
  // open (10)
  "Hold on, I'm grabbing your project!": ['Espera aí, tô pegando o seu projeto!', '¡Espera, ya traigo tu proyecto!'],
  "Welcome back! I saved the best spot for you!": ['Voltou! Guardei o melhor lugar pra você!', '¡Volviste! ¡Te guardé el mejor lugar!'],
  "I kept your layers safe while you were gone.": ['Guardei suas camadas direitinho enquanto você saiu.', 'Guardé tus capas bien cuidadas mientras no estabas.'],
  "Wait, don't peek while I tidy your canvas!": ['Ei, não espia enquanto eu arrumo a sua tela!', '¡Oye, no mires mientras ordeno tu lienzo!'],
  "Dusting off your sketches... okay, I'm ready!": ['Tirando a poeira dos seus rascunhos... calma!', 'Sacudiendo el polvo de tus bocetos... ¡un segundo!'],
  "Ooh, you're opening this one? I love it!": ['Oba, vai abrir esse? Eu adoro ele!', '¿Vas a abrir este? ¡Me encanta!'],
  "I put all your frames in a neat stack for you.": ['Empilhei todos os seus quadros bem certinhos pra você.', 'Apilé todos tus cuadros en orden para ti.'],
  "I tidied everything up—look how shiny it is!": ['Arrumei tudo aqui—olha como tá brilhando!', '¡Ordené todo—mira qué limpio quedó!'],
  "Oops, I dropped your sketchbook! Picking it up!": ['Ops, derrubei seu caderno! Já tô pegando!', '¡Ups, tiré tu cuaderno! ¡Ya lo levanto!'],
  "Don't rush me, I'm lining up your doodles!": ['Não me apressa, tô alinhando seus rabiscos!', '¡No me apures, estoy alineando tus garabatos!'],
  // file (10)
  "Ooh, a mystery file! Let me peek inside!": ['Oba, um arquivo misterioso! Deixa eu espiar!', '¡Oh, un archivo misterioso! ¡Déjame ver!'],
  "Careful, I'm unwrapping your project gently.": ['Calma aí, tô desembrulhando seu projeto com cuidado.', 'Calma, estoy desenvolviendo tu proyecto con cuidado.'],
  "I hope you didn't tangle the layers in here...": ['Espero que você não tenha embolado as camadas aqui...', 'Espero que no hayas enredado las capas aquí...'],
  "Reading your file... my glasses slipped again!": ['Lendo seu arquivo... meu óculos escorregou de novo!', 'Leyendo tu archivo... ¡se me cayó la lupa!'],
  "Unpacking your art... whoa, this looks awesome!": ['Desempacotando sua arte... uau, tá incrível!', 'Desempacando tu arte... ¡guau, se ve genial!'],
  "I'm checking every corner so nothing gets lost.": ['Tô checando cada cantinho pra nada se perder.', 'Estoy revisando cada rincón para que nada se pierda.'],
  "Tadaa—wait, it's still opening, don't clap yet!": ['Tcharam—espera, ainda tá abrindo, não bate palma ainda!', '¡Tarán—espera, sigue abriendo, aún no aplaudas!'],
  "Ooh, fancy file! I'll open it super fast!": ['Uau, arquivo chique! Vou abrir bem rapidinho!', '¡Qué archivo elegante! ¡Lo abro rapidísimo!'],
  "Whoa, heavy file! Glad I stretched my arms!": ['Uau, arquivo pesado! Ainda bem que alonguei o braço!', '¡Uf, qué archivo pesado! ¡Qué bueno que estiré!'],
  "Let me unfold your project without crumpling it.": ['Deixa eu desdobrar seu projeto sem amassar ele.', 'Déjame desdoblar tu proyecto sin arrugarlo.'],
  // export_video (10)
  "Stand back, I'm filming your masterpiece!": ['Se afasta, tô filmando sua obra-prima!', '¡Atrás, estoy grabando tu obra maestra!'],
  "I'm gluing every frame together just for you!": ['Tô colando cada quadro junto só pra você!', '¡Estoy pegando cada cuadro solo para ti!'],
  "Don't blink! I'm polishing the final video.": ['Não pisca! Tô dando um brilho no vídeo final.', '¡No parpadees! Estoy puliendo el video final.'],
  "I'm putting extra love into your video today!": ['Tô colocando um carinho extra no seu vídeo hoje!', '¡Le estoy poniendo cariño extra a tu video!'],
  "Oops, I sneezed on a frame—wiping it clean!": ['Ops, espirrei num quadro—já tô limpando!', '¡Ups, estornudé en un cuadro—ya lo limpio!'],
  "I'm making your animation move silky smooth!": ['Tô deixando sua animação lisinha pra você!', '¡Estoy dejando tu animación súper fluida!'],
  "Hey, stop pacing! I'm rendering as fast as I can!": ['Ei, para de andar de um lado pro outro! Tô indo rápido!', '¡Oye, deja de caminar! ¡Voy lo más rápido que puedo!'],
  "I sneaked a tiny sparkle into your video... shh!": ['Escondi um brilhinho no seu vídeo... shh!', 'Metí un brillito en tu video... ¡shh!'],
  "Wait until you see this! I'm SO hyped!": ['Espera só pra ver isso! Tô muito animada!', '¡Espera a ver esto! ¡Qué emoción!'],
  "Packing your video! Okay, you can brag a little!": ['Empacotando seu vídeo! Tá, pode se exibir um pouquinho!', '¡Empacando tu video! ¡Bueno, presume un poquito!'],
  // export_frames (10)
  "I'm cutting out every single frame for you!": ['Tô recortando quadro por quadro pra você!', '¡Estoy recortando cuadro por cuadro para ti!'],
  "Stacking your pictures neat and tidy... almost!": ['Empilhando suas imagens certinhas... quase lá!', 'Apilando tus imágenes en orden... ¡casi!'],
  "Hold still, I'm snapping photos of your art!": ['Fica quieto, tô tirando foto da sua arte!', '¡Quieto, le estoy tomando fotos a tu arte!'],
  "I kept every single edge super crisp for you!": ['Deixei cada bordinha super nítida pra você!', '¡Dejé cada borde súper nítido para ti!'],
  "Whoa, I almost spilled the frames on the floor!": ['Eita, quase derrubei os quadros no chão!', '¡Uf, casi tiro los cuadros al suelo!'],
  "I'm packing these sprites like a pro artist.": ['Tô arrumando esses quadros feito artista profissa.', 'Estoy empacando estos cuadros como artista pro.'],
  "Making your GIF loop nice... don't look yet!": ['Deixando seu GIF certinho... não olha ainda!', 'Ajustando tu GIF para que quede genial... ¡no mires aún!'],
  "Numbering every picture so you won't lose any.": ['Numerando cada imagem pra você não perder nenhuma.', 'Numerando cada imagen para que no pierdas ninguna.'],
  "Lining these up is weirdly satisfying—watch me!": ['Alinhar tudo isso é satisfatório demais—olha só!', '¡Alinear todo esto es súper satisfactorio—mira!'],
  "Just a sec, I'm zipping up your shiny frames!": ['Só um segundo, tô fechando o pacotinho das suas imagens!', '¡Un segundo, estoy cerrando tus cuadros brillantes!'],
  // import_img (10)
  "Ooh, new drawings! Let me trim the edges!": ['Oba, desenhos novos! Deixa eu aparar as bordas!', '¡Oh, dibujos nuevos! ¡Déjame recortar los bordes!'],
  "I'm welcoming your pictures into the studio!": ['Tô recebendo suas imagens aqui no estúdio!', '¡Estoy recibiendo tus imágenes en el estudio!'],
  "Hey, nice art! Mind if I take notes?": ['Ei, que arte legal! Posso anotar umas dicas?', '¡Oye, qué buen arte! ¿Me dejas tomar notas?'],
  "Let me place your parts somewhere safe.": ['Deixa eu guardar suas peças num lugar seguro.', 'Déjame poner tus piezas en un lugar seguro.'],
  "Careful, wet ink! Don't touch your images yet.": ['Cuidado, tinta fresca! Não encosta nas imagens ainda.', '¡Cuidado, tinta fresca! No toques tus imágenes aún.'],
  "I'm sizing your drawings so they fit right in.": ['Tô ajustando o tamanho pra tudo caber certinho.', 'Estoy ajustando el tamaño para que encajen perfecto.'],
  "Don't drop that! Got it—I caught your picture!": ['Não deixa cair! Peguei—segurei a sua imagem!', '¡Que no se caiga! ¡La atrapé—salvé tu imagen!'],
  "Adding your art to the shelf... one sec!": ['Colocando sua arte na prateleira... um segundo!', 'Poniendo tu arte en el estante... ¡un segundo!'],
  "I sharpened my scissors just for your imports!": ['Afiei minha tesoura só pra recortar suas imagens!', '¡Afilé mis tijeras solo para tus imágenes!'],
  "Wait, which way is up on this picture? Found it!": ['Espera, qual é o lado certo dessa imagem? Achei!', 'Espera, ¿cuál es el lado de arriba? ¡Lo encontré!'],
  // import_media (10)
  "Whoa, a video! I'm rolling out the film reel!": ['Eita, um vídeo! Tô desenrolando o rolo de filme!', '¡Un video! ¡Estoy desenrollando el rollo!'],
  "Hold on, I'm syncing your clip to the stage!": ['Espera aí, tô encaixando seu clipe no palco!', '¡Espera, estoy ajustando tu clip al escenario!'],
  "Don't let the tape tangle! I've got it!": ['Não deixa a fita embolar! Já segurei!', '¡Que no se enrede la cinta! ¡La tengo!'],
  "I'm loading your clip... grab some popcorn!": ['Tô carregando seu clipe... pega uma pipoca!', 'Estoy cargando tu clip... ¡trae palomitas!'],
  "Scooting my pencils over to fit your clip!": ['Empurrando meus lápis pro seu clipe caber!', '¡Corriendo mis lápices para que quepa tu clip!'],
  "Checking every frame of your clip for you!": ['Conferindo cada quadro do seu clipe pra você!', '¡Revisando cada cuadro de tu clip por ti!'],
  "Oops, I rewound it too far! Going back!": ['Ops, rebobinei demais! Voltando agora!', '¡Ups, rebobiné demasiado! ¡Volviendo!'],
  "I cleaned the projector lens so you see it sharp!": ['Limpei a lente do projetor pra você ver bem nítido!', '¡Limpié el lente para que lo veas bien nítido!'],
  "Almost ready—I'm pinning your media in place!": ['Quase pronto—tô prendendo sua mídia no lugar!', 'Casi listo—¡estoy fijando tu clip en su lugar!'],
  "Good pick! Let me plug this clip in for you.": ['Boa escolha! Deixa eu encaixar esse clipe pra você.', '¡Buena elección! Déjame conectar este clip.'],
  // import_audio (10)
  "Ooh, music! Let me put on my headphones!": ['Oba, música! Deixa eu colocar o fone!', '¡Oh, música! ¡Déjame ponerme los audífonos!'],
  "I'm catching every beat for your project!": ['Tô pegando cada batida pro seu projeto!', '¡Estoy atrapando cada ritmo para tu proyecto!'],
  "Whoa, catchy! Wait—I'm totally dancing!": ['Eita, que ritmo! Pera—tô dançando aqui!', '¡Qué pegadiza! ¡Espera—estoy bailando!'],
  "Careful, I'm wiring your audio in neatly.": ['Calma, tô ligando seu áudio direitinho aqui.', 'Calma, estoy conectando tu audio con cuidado.'],
  "I'm measuring the sound waves just for you!": ['Tô medindo as ondas do som só pra você!', '¡Estoy midiendo las ondas de sonido para ti!'],
  "Don't turn it up yet—still testing the sound!": ['Não aumenta o volume ainda—tô testando o som!', '¡No le subas aún—todavía estoy probando el audio!'],
  "I dropped a musical note... okay, got it back!": ['Derrubei uma nota musical... pronto, peguei!', 'Se me cayó una nota musical... ¡ya la atrapé!'],
  "Ooh, your soundtrack is gonna sound awesome!": ['Nossa, sua trilha vai ficar incrível!', '¡Tu banda sonora va a sonar increíble!'],
  "Let me sync this track so your timing hits!": ['Deixa eu acertar essa faixa pro seu tempo bater!', 'Déjame sincronizar esta pista para que encaje!'],
  "Taping your song onto the timeline... hold tight!": ['Colando sua música na linha do tempo... segura aí!', 'Pegando tu canción en la línea de tiempo... ¡aguanta!'],
  // import_brush (10)
  "Ooh, new brushes! Let me test the bristles!": ['Oba, pincéis novos! Deixa eu testar as cerdas!', '¡Pinceles nuevos! ¡Déjame probar las cerdas!'],
  "I'm organizing your shiny new art tools!": ['Tô organizando suas ferramentas novas e brilhantes!', '¡Estoy organizando tus herramientas nuevas!'],
  "Hands off! I'm putting your brushes in the jar.": ['Tira a mão! Tô arrumando seus pincéis no potinho.', '¡Quieto! Estoy poniendo tus pinceles en el bote.'],
  "Wait—can I borrow this brush after you?": ['Espera—posso pegar esse pincel emprestado depois?', 'Oye—¿me prestas este pincel cuando termines?'],
  "I'm unpacking your pack without making a mess!": ['Tô abrindo seu pacote sem fazer bagunça!', '¡Estoy abriendo tu paquete sin hacer desorden!'],
  "Ooh, soft tip! You're gonna love sketching with it.": ['Nossa, ponta macia! Você vai amar desenhar com ele.', '¡Qué punta suave! Te va a encantar dibujar con él.'],
  "I washed your brush cup just for this moment.": ['Lavei seu potinho de pincéis só pra esse momento.', 'Lavé tu vasito de pinceles solo para este momento.'],
  "Nice pick! You've got awesome brush taste!": ['Boa escolha! Você tem um gosto ótimo pra pincel!', '¡Buena elección! ¡Tienes un gusto genial para pinceles!'],
  "Oops, got paint on my nose! Almost done!": ['Ops, sujei meu nariz de tinta! Quase pronto!', '¡Ups, me manché la nariz de pintura! ¡Casi listo!'],
  "Sorting your brushes and erasers neatly for you.": ['Separando seus pincéis e borrachas bem certinhos.', 'Ordenando tus pinceles y borradores para ti.'],
  // save (10)
  "Hold on, I'm tucking your project in safely!": ['Espera aí, tô guardando seu projeto com segurança!', '¡Espera, estoy guardando tu proyecto a salvo!'],
  "Don't worry, I won't lose a single line you drew.": ['Relaxa, não vou perder nem um tracinho seu.', 'No te preocupes, no perderé ni un trazo tuyo.'],
  "I'm stamping your sketchbook so it stays safe!": ['Tô carimbando seu caderno pra ficar bem protegido!', '¡Estoy sellando tu cuaderno para protegerlo!'],
  "Saved every pixel! I'm basically a superhero!": ['Salvei cada pixel! Basicamente uma super-heroína!', '¡Guardé cada píxel! ¡Casi una superheroína!'],
  "Wrapping your art up tight—good job today!": ['Embrulhando sua arte direitinho—mandou bem hoje!', 'Envolviendo tu arte bien firme—¡bien hecho hoy!'],
  "Wait, let me double-check every single layer!": ['Espera, deixa eu conferir todas as camadas de novo!', '¡Espera, déjame revisar todas las capas otra vez!'],
  "I'm locking your doodles in the safe right now.": ['Tô trancando seus rabiscos no cofre agora mesmo.', 'Estoy guardando tus garabatos bajo llave ahora mismo.'],
  "Hey, be super proud of what you made—I am!": ['Ei, tenha muito orgulho do que você fez—eu tenho!', '¡Siéntete súper orgulloso de lo que hiciste—yo sí!'],
  "Putting your pencils away... wait, almost done!": ['Guardando seus lápis... espera, quase terminei!', 'Guardando tus lápices... ¡espera, ya casi!'],
  "All tucked away! Saved extra safe... just for you.": ['Tudo guardadinho! Salvei com cuidado extra... só pra você.', '¡Todo guardado! Lo cuidé muchísimo... solo por ti.'],
  // general (10)
  "Wait for me! I'm working on it right now!": ['Me espera! Tô cuidando disso agora mesmo!', '¡Espérame! ¡Ya estoy trabajando en eso!'],
  "Don't stare, I draw faster when you don't look!": ['Não fica olhando, eu desenho mais rápido sem plateia!', '¡No me mires, dibujo más rápido sin público!'],
  "I'm stretching my fingers... okay, let's go!": ['Alongando meus dedinhos... pronto, bora lá!', 'Estirando los dedos... ¡listo, vamos!'],
  "I'm always cheering for your art over here!": ['Tô sempre torcendo pela sua arte daqui!', '¡Siempre estoy apoyando tu arte desde aquí!'],
  "Oops, I tripped over a pencil—I'm fine!": ['Ops, tropecei num lápis—tô bem, tô bem!', '¡Ups, tropecé con un lápiz—estoy bien!'],
  "Give me a sec, I'm fixing things behind the scenes!": ['Me dá um segundo, tô ajeitando tudo aqui atrás!', '¡Dame un segundo, estoy arreglando todo atrás!'],
  "I promise I'm not doodling on the side... mostly!": ['Prometo que não tô rabiscando do lado... quase!', 'Prometo que no estoy garabateando aparte... ¡casi!'],
  "Stay right there, I'm almost done for you!": ['Fica aí, já tô quase acabando pra você!', '¡Quédate ahí, ya casi termino para ti!'],
  "I sharpened my pencil twice just to be ready!": ['Apontei meu lápis duas vezes só pra ficar pronta!', '¡Afilé mi lápiz dos veces para estar lista!'],
  "Hey, you're gonna love this! I can feel it!": ['Ei, você vai amar isso! Eu sinto!', '¡Oye, esto te va a encantar! ¡Lo siento!'],
  // done phrases (10 x 3 = 30)
  "Done! All set for you!": ['Prontinho! Tudo arrumado pra você!', '¡Listo! ¡Todo preparado para ti!'],
  "Ta-da! Your project is ready!": ['Tcharam! Seu projeto tá pronto!', '¡Tarán! ¡Tu proyecto está listo!'],
  "Finished! Have fun drawing!": ['Terminei! Bom desenho!', '¡Terminé! ¡Diviértete dibujando!'],
  "Done! Unpacked without a scratch!": ['Pronto! Abri sem nenhum arranhão!', '¡Listo! ¡Lo abrí sin un rasguño!'],
  "All open! That was fun!": ['Tudo aberto! Foi divertido!', '¡Todo abierto! ¡Fue divertido!'],
  "Ta-da! Your file is ready to go!": ['Tcharam! Seu arquivo tá prontinho!', '¡Tarán! ¡Tu archivo ya está listo!'],
  "Done! Your video looks awesome!": ['Pronto! Seu vídeo ficou incrível!', '¡Listo! ¡Tu video quedó increíble!'],
  "Finished! Go show it off!": ['Terminei! Vai lá mostrar pra todo mundo!', '¡Terminé! ¡Ve a presumirlo!'],
  "All done! Popcorn time!": ['Tudo pronto! Hora da pipoca!', '¡Todo listo! ¡Hora de las palomitas!'],
  "Done! Every frame is packed!": ['Pronto! Cada quadro tá empacotado!', '¡Listo! ¡Todos los cuadros empacados!'],
  "Finished! Crisp and shiny!": ['Terminei! Bem nítido e brilhando!', '¡Terminé! ¡Nítido y brillante!'],
  "All done! Not a single frame spilled!": ['Prontinho! Não derrubei nenhum quadro!', '¡Listo! ¡No tiré ni un cuadro!'],
  "Done! Your art moved right in!": ['Pronto! Sua arte já tá instalada!', '¡Listo! ¡Tu arte ya está en casa!'],
  "All set! Love the new drawings!": ['Prontinho! Amei os desenhos novos!', '¡Listo! ¡Me encantan los dibujos nuevos!'],
  "Finished! Right side up too!": ['Terminei! E do lado certinho ainda!', '¡Terminé! ¡Y al derecho!'],
  "Done! Your clip is on stage!": ['Pronto! Seu clipe já tá no palco!', '¡Listo! ¡Tu clip ya está en escena!'],
  "All set! Action!": ['Prontinho! Ação!', '¡Listo! ¡Acción!'],
  "Finished! No tangled tape!": ['Terminei! Sem fita embolada!', '¡Terminé! ¡Sin cinta enredada!'],
  "Done! Ready to jam!": ['Pronto! Bora soltar o som!', '¡Listo! ¡A disfrutar la música!'],
  "All synced! That beat slaps!": ['Sincronizado! Que batida boa!', '¡Sincronizado! ¡Qué buen ritmo!'],
  "Finished! Headphones off... mostly!": ['Terminei! Tirei o fone... quase!', '¡Terminé! ¡Me quité los audífonos... casi!'],
  "Done! Try out your new brushes!": ['Pronto! Testa seus pincéis novos!', '¡Listo! ¡Prueba tus pinceles nuevos!'],
  "All sorted! Happy sketching!": ['Tudo organizado! Bom rascunho!', '¡Todo ordenado! ¡Buen dibujo!'],
  "Finished! Only a little paint on me!": ['Terminei! Só me sujei um pouquinho!', '¡Terminé! ¡Solo me manché un poquito!'],
  "Saved! Nice and safe!": ['Salvo! Bem guardadinho!', '¡Guardado! ¡Bien a salvo!'],
  "Done! Every line is tucked away!": ['Pronto! Cada traço tá seguro!', '¡Listo! ¡Cada trazo a salvo!'],
  "All saved! Great job today!": ['Tudo salvo! Mandou bem hoje!', '¡Todo guardado! ¡Gran trabajo hoy!'],
  "Done!": ['Prontinho!', '¡Listo!'],
  "All finished for you!": ['Tudo feito pra você!', '¡Todo hecho para ti!'],
  "Ta-da! All done!": ['Tcharam! Terminei!', '¡Tarán! ¡Terminé!'],
  'Downloaded': ['Baixado', 'Descargado'],
  'Saved to': ['Salvo em', 'Guardado en'],
  'Saved to folder': ['Salvo na pasta', 'Guardado en carpeta'],
  'Shared / saved': ['Compartilhado / salvo', 'Compartido / guardado'],
  'Fast': ['Rápido', 'Rápido'],
  'Save / Share again': ['Salvar / Compartilhar novamente', 'Guardar / Compartir de nuevo'],
  'All brushes': ['Todos pincéis', 'Todos pinceles'], 'Smoothing': ['Estabilizador', 'Estabilizador'],
  'Secondary color': ['Cor secundária', 'Color secundario'], 'Swap color': ['Trocar cor', 'Cambiar color'],
  'Reset rotation': ['Zerar rotação', 'Restablecer rotación'], 'Reset canvas rotation': ['Zerar rotação da tela', 'Restablecer rotación del lienzo'],
  'Colors swapped': ['Cores trocadas', 'Colores intercambiados'],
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
  'Timeline Scenes': ['Cenas da Timeline', 'Escenas de la línea de tiempo'],
  'Switch templates, styles or moods automatically along the song.': ['Alterne modelos, estilos ou climas automaticamente ao longo da música.', 'Alterna plantillas, estilos o estados de ánimo automáticamente a lo largo de la canción.'],
  'Add Scene at Playhead': ['Adicionar cena na posição atual', 'Añadir escena en la posición actual'],
  'Scene Speed / Playback': ['Velocidade da cena / Reprodução', 'Velocidad de escena / Reproducción'],
  'Scene Speed': ['Velocidade da cena', 'Velocidad de escena'],
  'New Scene Settings': ['Configurações da nova cena', 'Ajustes de nueva escena'],
  'Current look': ['Visual atual', 'Aspecto actual'],
  'Keep character & text when switching template': ['Manter personagem e texto ao trocar modelo', 'Mantener personaje y texto al cambiar plantilla'],
  'Active Scenes': ['Cenas ativas', 'Escenas activas'],
  'Start (0:00)': ['Início (0:00)', 'Inicio (0:00)'],
  'Color Palette': ['Paleta de cores', 'Paleta de colores'],
  'Save .toonvisualizer': ['Salvar .toonvisualizer', 'Guardar .toonvisualizer'],
  'Open .toonvisualizer': ['Abrir .toonvisualizer', 'Abrir .toonvisualizer'],
  '.toonvisualizer saved!': ['.toonvisualizer salvo!', '¡.toonvisualizer guardado!'],
  '.toonvisualizer loaded!': ['.toonvisualizer carregado!', '¡.toonvisualizer cargado!'],
  'Invalid .toonvisualizer file': ['Arquivo .toonvisualizer inválido', 'Archivo .toonvisualizer inválido'],
  'Save .toonvisualizer Project File': ['Salvar arquivo de projeto .toonvisualizer', 'Guardar archivo de proyecto .toonvisualizer'],
  'Export GIF (10s)': ['Exportar GIF (10s)', 'Exportar GIF (10s)'],
  'Export MP3 Audio': ['Exportar áudio MP3', 'Exportar audio MP3'],
  'GIF 10s saved!': ['GIF de 10s salvo!', '¡GIF de 10s guardado!'],
  'MP3 saved!': ['MP3 salvo!', '¡MP3 guardado!'],
  'Load a song first to export MP3': ['Carregue uma música primeiro para exportar MP3', 'Carga una canción primero para exportar MP3'],
  'Background Blur': ['Desfoque do fundo', 'Desenfoque de fondo'],
  'Frame Mask': ['Máscara de quadro', 'Máscara de cuadro'],
  'Circle': ['Círculo', 'Círculo'],
  'Square': ['Quadrado', 'Cuadrado'],
  'Card': ['Cartão', 'Tarjeta'],
  'Background Box': ['Caixa de fundo', 'Caja de fondo'],
  'Box Color': ['Cor da caixa', 'Color de caja'],
  'Box Opacity': ['Opacidade da caixa', 'Opacidad de caja'],
  'Import Font (.ttf/.woff)': ['Importar fonte (.ttf/.woff)', 'Importar fuente (.ttf/.woff)'],
  'Font imported!': ['Fonte importada!', '¡Fuente importada!'],
  'Could not load font file': ['Não foi possível carregar o arquivo de fonte', 'No se pudo cargar el archivo de fuente'],
  'Bloom Glow': ['Brilho Bloom', 'Resplandor Bloom'],
  'White Flash': ['Flash branco', 'Destello blanco'],
  'Vig Pulse': ['Pulso de vinheta', 'Pulso de viñeta'],
  'Color Grade': ['Filtro de cor', 'Calibración de color'],
  'Safe Area Guides': ['Guias de área segura', 'Guías de área segura'],
  'Zoom out': ['Afastar', 'Alejar'],
  'Reset zoom': ['Redefinir zoom', 'Restablecer zoom'],
  'Zoom in': ['Aproximar', 'Acercar'],
  'Fit stage': ['Ajustar palco', 'Ajustar escenario'],
  'Pan mode': ['Modo panorâmico', 'Modo panorámico'],
  'Scenes': ['Cenas', 'Escenas'],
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
  'Opened save/share menu': ['Menu salvar/compartilhar aberto', 'Menú guardar/compartir abierto'],
  'Opened save/share menu ({kb} KB)': ['Menu salvar/compartilhar aberto ({kb} KB)', 'Menú guardar/compartir abierto ({kb} KB)'],
  'Save or share file': ['Salvar ou compartilhar arquivo', 'Guardar o compartir archivo'],
  'Storage permission denied': ['Permissão de armazenamento negada', 'Permiso de almacenamiento denegado'],
  'Precision move (0.25x)': ['Mover devagar (0,25×)', 'Mover despacio (0,25×)'],
  'Precision move on (0.25x)': ['Modo devagar ativado (0,25×)', 'Modo preciso activado (0,25×)'],
  'Precision move off': ['Modo devagar desativado', 'Modo preciso desactivado'],
  'This layer is locked': ['Esta camada está bloqueada', 'Esta capa está bloqueada'],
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
  'Embed': ['Player', 'Incrustado'],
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
  'Move pivot': ['Mover pivô', 'Mover pivote'],
  'Drag to move pivot · double-tap to center': ['Arraste para mover o pivô · toque 2× para centralizar', 'Arrastra para mover el pivote · toca 2× para centrar'],
  'Fit': ['Ajustar', 'Ajustar'],
  'Fit to canvas': ['Ajustar à tela', 'Ajustar al lienzo'],
  'Select a part first': ['Selecione uma peça primeiro', 'Selecciona una pieza primero'],
  'This layer is locked': ['Esta camada está travada', 'Esta capa está bloqueada'],
  'Layer duplicated': ['Camada duplicada', 'Capa duplicada'],
  'Pose copied': ['Pose copiada', 'Pose copiada'],
  'No pose copied': ['Nenhuma pose copiada', 'Ninguna pose copiada'],
  'Pose pasted': ['Pose colada', 'Pose pegada'],
  'Pivot applied to all frames': ['Pivô aplicado a todos os quadros', 'Pivote aplicado a todos los cuadros'],
  'Pivot X': ['Pivô X', 'Pivote X'],
  'Pivot Y': ['Pivô Y', 'Pivote Y'],
  'Skew X': ['Inclinação X', 'Inclinación X'],
  'Skew Y': ['Inclinação Y', 'Inclinación Y'],
  'This folder is locked': ['Esta pasta está travada', 'Esta carpeta está bloqueada'],
  'Edit text': ['Editar texto', 'Editar texto'],
  'Text added': ['Texto adicionado', 'Texto añadido'],
  'Text updated': ['Texto atualizado', 'Texto actualizado'],
  'Outline': ['Contorno', 'Contorno'],
  'Cutout saved as new symbol': ['Recorte salvo como novo símbolo', 'Recorte guardado como nuevo símbolo'],
  'Nothing selected on this layer': ['Nada desenhado dentro da seleção nesta camada', 'Nada dibujado dentro de la selección en esta capa'],
  'Select a layer inside the folder to cut': ['Selecione uma camada dentro da pasta para recortar', 'Selecciona una capa dentro de la carpeta para recortar'],
  'cut': ['recorte', 'recorte'],
  'Frame': ['Quadro', 'Cuadro'],
  'Keyframe': ['Keyframe', 'Keyframe'],
  'Add keyframe': ['Adicionar keyframe', 'Añadir keyframe'],
  'Remove keyframe': ['Remover keyframe', 'Quitar keyframe'],
  'Keyframe active': ['Keyframe ativo', 'Keyframe activo'],
  'Keyframe removed': ['Keyframe removido', 'Keyframe quitado'],
  'Curve': ['Curva', 'Curva'],
  'Keyframe mode: tap ◆ to mark a pose, go to another frame, and move it!': ['Modo Keyframe: toque em ◆ para marcar a pose, avance para outro quadro e mova a peça!', 'Modo Keyframe: ¡toca ◆ para marcar la pose, ve a otro cuadro y mueve la pieza!'],
  'Save paused to protect your project': ['Salvamento pausado para proteger seu projeto', 'Guardado pausado para proteger tu proyecto'],
  'Project restored from backup': ['Projeto restaurado do backup automático', 'Proyecto restaurado desde la copia de seguridad'],
  'Collapse timeline': ['Recolher linha do tempo', 'Contraer línea de tiempo'],
  'Expand timeline': ['Expandir linha do tempo', 'Expandir línea de tiempo'],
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
  'Storage full — could not keep a copy in Movies': ['Armazenamento cheio — não foi possível salvar cópia em Films', 'Almacenamiento lleno — no se pudo guardar copia en Films'],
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
  'Modern texture atlas with one symbol per animation.': ['Atlas moderno com um símbolo por animação.', 'Atlas moderno con un símbolo por animación.'],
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
  'Projects save automatically to local storage in your browser or installed app. Use Export project (.forgue) anytime to keep a copy outside the device.': ['Os projetos são salvos automaticamente no armazenamento local do navegador ou app instalado. Use Exportar projeto (.forgue) para guardar uma cópia fora do dispositivo.', 'Los proyectos se guardan automáticamente en el almacenamiento local del navegador o app instalada. Usa Exportar proyecto (.forgue) para guardar una copia externa.'],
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
  'Split ranges like Idle, Walk, or Jump to organize exported clips.': ['Divida intervalos como Idle, Walk ou Jump para organizar clipes exportados.', 'Divide rangos como Idle, Walk o Jump para organizar los clips exportados.'],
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
  'Themes': ['Temas', 'Temas'],
  'Appearance & Language': ['Aparência e Idioma', 'Apariencia e Idioma'],
  'Stage & Tools': ['Palco e Ferramentas', 'Escenario y Herramientas'],
  'Canvas & Timeline': ['Tela e Linha do Tempo', 'Lienzo y Línea de Tiempo'],
  'App & Storage': ['App e Armazenamento', 'App y Almacenamiento'],
  'Canvas background': ['Fundo da tela', 'Fondo del lienzo'],
  'Pick canvas background': ['Escolher fundo da tela', 'Elegir fondo del lienzo'],
  'Export project (.forgue)': ['Exportar projeto (.forgue)', 'Exportar proyecto (.forgue)'],
  'Open file (.forgue)': ['Abrir arquivo (.forgue)', 'Abrir archivo (.forgue)'],
  'Project exported (.forgue)': ['Projeto exportado (.forgue)', 'Proyecto exportado (.forgue)'],
  'Export Pack (.toonpack)': ['Exportar Pacote (.toonpack)', 'Exportar Paquete (.toonpack)'],
  'Export .toonpack': ['Exportar .toonpack', 'Exportar .toonpack'],
  'Import .toonpack': ['Importar .toonpack', 'Importar .toonpack'],
  'Invalid pack file': ['Arquivo .toonpack inválido', 'Archivo .toonpack inválido'],
  'Pack file is too large (max 8 MB)': ['Arquivo .toonpack muito grande (máx. 8 MB)', 'Archivo .toonpack demasiado grande (máx. 8 MB)'],
  'Pack exported (.toonpack)': ['Pacote exportado (.toonpack)', 'Paquete exportado (.toonpack)'],
  'Editor Mode': ['Vídeo', 'Video'],
  'Project file is too large': ['Arquivo de projeto muito grande', 'El archivo del proyecto es demasiado grande'],
  'Saved to {path}': ['Salvo em {path}', 'Guardado en {path}'],
  'Saved to {path} ({kb} KB)': ['Salvo em {path} ({kb} KB)', 'Guardado en {path} ({kb} KB)'],
  'Save folder': ['Pasta de salvamento', 'Carpeta de guardado'],
  'Saved directly to Documents/Toon Forge': ['Salvo direto em Documentos/Toon Forge', 'Guardado directo en Documentos/Toon Forge'],
  'Enable file access for Toon Forge to write directly to Documents/Toon Forge': ['Ative o acesso a arquivos para salvar direto em Documentos/Toon Forge', 'Activa el acceso a archivos para guardar directo en Documentos/Toon Forge'],
  'Pivot set — Move mode': ['Pivô definido — modo Mover', 'Pivote fijado — modo Mover'],
  'Save folder updated: {name}': ['Pasta atualizada: {name}', 'Carpeta actualizada: {name}'],
  'Folder picker unavailable here — exports use your browser downloads': ['Seletor de pasta indisponível aqui — exportações usam os downloads do navegador', 'Selector no disponible aquí — las exportaciones usan tus descargas'],
  'Drawing mode': ['Modo de desenho', 'Modo de dibujo'],
  'Show brush, eraser, fill, and drawing tools': ['Mostrar pincel, borracha, balde e ferramentas de desenho', 'Mostrar pincel, borrador, relleno y herramientas de dibujo'],
  'Animation mode': ['Modo de animação', 'Modo de animación'],
  'Animation method': ['Modo de animação', 'Modo de animación'],
  'Best for hand-drawn animation, expressive motion, and frame-by-frame effects.': ['Ideal para desenho à mão, movimentos expressivos e efeitos quadro a quadro.', 'Ideal para dibujo a mano, movimientos expresivos y efectos cuadro a cuadro.'],
  'Best for rigging characters with parts, smooth tweens, and faster animation.': ['Ideal para animar personagens articulados com peças, transições suaves e rapidez.', 'Ideal para animar personajes articulados con piezas, interpolaciones suaves y rapidez.'],
  'Best for video editing, music visualizers, audio waves, and beat-synced cuts.': ['Ideal para edição de vídeo, músicas, ondas de áudio e cortes sincronizados na batida.', 'Ideal para edición de video, música, ondas de audio y cortes al ritmo.'],
  'Frame-by-frame or keyframes': ['Quadro a quadro ou quadros-chave', 'Cuadro a cuadro o fotogramas clave'],
  'Keyframe': ['Quadro-chave', 'Fotograma clave'],
  'Keyframe method enabled': ['Modo por quadro-chave ativado', 'Modo por fotograma clave activado'],
  'Frame-by-frame method enabled': ['Modo quadro a quadro ativado', 'Modo cuadro a cuadro activado'],
  'Performance mode': ['Modo desempenho', 'Modo rendimiento'],
  'Pause background animation and blur effects': ['Pausar animação de fundo e efeitos de desfoque', 'Pausar animación de fondo y desenfoques'],
  'Start drawing': ['Começar a desenhar', 'Empezar a dibujar'],
  'Drawing': ['Desenho', 'Dibujo'],
  'Draw': ['Desenho', 'Dibujo'],
  'Brush': ['Pincel', 'Pincel'],
  'Eraser': ['Borracha', 'Borrador'],
  'Pixel lasso': ['Laço de pixels', 'Lazo de píxeles'],
  'Fill bucket': ['Balde de tinta', 'Bote de pintura'],
  'Gradient': ['Gradiente', 'Degradado'],
  'Shapes': ['Formas', 'Formas'],
  'Text': ['Texto', 'Texto'],
  'Eyedropper': ['Conta-gotas', 'Cuentagotas'],
  'Symmetry': ['Simetria', 'Simetría'],
  'Mirror view': ['Espelhar visão', 'Reflejar vista'],
  'Thickness': ['Espessura', 'Grosor'],
  'Fade': ['Desvanecer', 'Desvanecer'],
  'Shape': ['Forma', 'Forma'],
  'Jitter': ['Distorção', 'Dispersión'],
  'Type': ['Tipo', 'Tipo'],
  'Dynamics': ['Dinâmica', 'Dinámica'],
  'History': ['Histórico', 'Historial'],
  'New custom brush': ['Novo pincel personalizado', 'Nuevo pincel personalizado'],
  'New drawing layer': ['Nova camada de desenho', 'Nueva capa de dibujo'],
  'New folder': ['Nova pasta', 'Nueva carpeta'],
  'Clear layer': ['Limpar camada', 'Limpiar capa'],
  'Invert colors': ['Inverter cores', 'Invertir colores'],
  'Merge down': ['Mesclar para baixo', 'Combinar hacia abajo'],
  'Clipping mask': ['Máscara de recorte', 'Máscara de recorte'],
  'Alpha lock': ['Bloquear alfa', 'Bloquear alfa'],
  'Blend mode': ['Modo de mesclagem', 'Modo de fusión'],
  'Normal': ['Normal', 'Normal'],
  'Multiply': ['Multiplicar', 'Multiplicar'],
  'Screen': ['Tela', 'Trama'],
  'Overlay': ['Sobrepor', 'Superponer'],
  'Darken': ['Escurecer', 'Oscurecer'],
  'Lighten': ['Clarear', 'Aclarar'],
  'Background': ['Fundo', 'Fondo'],
  'layer': ['camada', 'capa'],
  'layers': ['camadas', 'capas'],
  'Folder created': ['Pasta criada', 'Carpeta creada'],
  'Rename folder': ['Renomear pasta', 'Renombrar carpeta'],
  'Folder opacity': ['Opacidade da pasta', 'Opacidad de la carpeta'],
  'Delete folder (keep layers)': ['Apagar pasta (manter camadas)', 'Borrar carpeta (conservar capas)'],
  'Delete folder & layers': ['Apagar pasta e camadas', 'Borrar carpeta y capas'],
  'Remove from folder': ['Tirar da pasta', 'Quitar de la carpeta'],
  'Show or hide folder': ['Mostrar ou ocultar pasta', 'Mostrar u ocultar carpeta'],
  'Folder options': ['Opções da pasta', 'Opciones de carpeta'],
  'More layer options': ['Mais opções da camada', 'Más opciones de capa'],
  'Custom curve': ['Curva personalizada', 'Curva personalizada'],
  'Motion curve': ['Curva de movimento', 'Curva de movimiento'],
  '+ Key': ['+ Chave', '+ Clave'],
  'Add keyframe': ['Adicionar quadro-chave', 'Añadir fotograma clave'],
  'Audio editor': ['Editor de áudio', 'Editor de audio'],
  'MP4 video': ['Vídeo MP4', 'Video MP4'],
  'Download MP4': ['Baixar MP4', 'Descargar MP4'],
  'Recording MP4 video...': ['Gravando vídeo MP4...', 'Grabando video MP4...'],
  'This browser does not support video recording': ['Este navegador não suporta gravação de vídeo', 'Este navegador no admite grabación de video'],
  'MP4 is not supported on this device; saved as WebM.': ['MP4 não é suportado neste aparelho; salvo em WebM.', 'MP4 no es compatible en este dispositivo; guardado como WebM.'],
  'PNG sequence': ['Sequência PNG', 'Secuencia PNG'],
  'PNG frames': ['quadros PNG', 'cuadros PNG'],
  'ZIP archive with each frame saved as a PNG.': ['Arquivo ZIP com cada quadro salvo em PNG.', 'Archivo ZIP con cada cuadro guardado en PNG.'],
  'Includes audio tracks. Uses native codec or falls back to WebM if unavailable.': ['Inclui faixas de áudio. Usa codec nativo ou salva em WebM se indisponível.', 'Incluye pistas de audio. Usa códec nativo o guarda en WebM si no está disponible.'],
  'Includes audio tracks. Ready for YouTube, Discord, or video editors.': ['Inclui faixas de áudio. Pronto para YouTube, Discord ou editores de vídeo.', 'Incluye pistas de audio. Listo para YouTube, Discord o editores de video.'],
  'External platforms may show ads during playback.': ['Plataformas externas podem exibir anúncios durante a reprodução.', 'Las plataformas externas pueden mostrar anuncios durante la reproducción.'],
  'Track added — external platforms may show ads': ['Faixa adicionada — plataformas externas podem exibir anúncios', 'Pista añadida — las plataformas externas pueden mostrar anuncios'],
  'Track': ['Faixa', 'Pista'],
  'Track {n}': ['Faixa {n}', 'Pista {n}'],
  'Split': ['Dividir', 'Dividir'],
  'Record': ['Gravar', 'Grabar'],
  'Stop': ['Parar', 'Detener'],
  'Mute': ['Mudo', 'Silenciar'],
  'Fade in': ['Entrada suave', 'Entrada suave'],
  'Fade out': ['Saída suave', 'Salida suave'],
  'Import audio': ['Importar áudio', 'Importar audio'],
  'No layer below to merge': ['Não há camada abaixo para mesclar', 'No hay capa debajo para combinar'],
  'Layer cleared': ['Camada limpa', 'Capa limpiada'],
  'Colors inverted': ['Cores invertidas', 'Colores invertidos'],
  'Layers merged': ['Camadas mescladas', 'Capas combinadas'],
  'Looping': ['Repetição', 'Repetición'], 'Loop reverse': ['Loop reverso', 'Bucle inverso'],
  'Ping-pong': ['Vai e volta', 'Ping-pong'], 'Play once reverse': ['Tocar uma vez reverso', 'Reproducir una vez inverso'],
  'Frame picker': ['Seletor de quadros', 'Selector de fotogramas'], 'Tween & range': ['Interpolação e intervalo', 'Interpolación y rango'],
  'Rotation direction': ['Direção de rotação', 'Dirección de rotación'], 'Clockwise': ['Horário', 'Horario'],
  'Counter-clockwise': ['Anti-horário', 'Antihorario'], 'Extra spins': ['Giros extras', 'Giros extra'],
  'In / Out frame': ['Quadro inicial / final', 'Fotograma inicio / fin'],
  'Color Dodge': ['Subexposição de cor', 'Sobreexponer color'], 'Color Burn': ['Superexposição de cor', 'Subexponer color'],
  'Hard Light': ['Luz direta', 'Luz fuerte'], 'Soft Light': ['Luz indireta', 'Luz suave'],
  'Difference': ['Diferença', 'Diferencia'], 'Exclusion': ['Exclusão', 'Exclusión'],
  'Color': ['Cor', 'Color'], 'Luminosity': ['Luminosidade', 'Luminosidad'],
  'Add effect': ['Adicionar efeito', 'Añadir efecto'], 'Color & glow': ['Cor e brilho', 'Color y brillo'],
  'Null object': ['Objeto nulo', 'Objeto nulo'], 'Guide layer': ['Camada guia', 'Capa guía'],
  'Outline mode': ['Modo contorno', 'Modo contorno'], 'Transform group': ['Grupo de transformação', 'Grupo de transformación'],
  'Transform folder': ['Transformar pasta', 'Transformar carpeta'],
  'Drag directly on the canvas to animate this group together.': ['Arraste na tela para animar este grupo junto.', 'Arrastra en el lienzo para animar este grupo junto.'],
  'Drag directly on the canvas to move, scale, or rotate everything inside this folder together.': ['Arraste direto na tela para mover, escalar ou rotacionar tudo dentro desta pasta junto.', 'Arrastra en el lienzo para mover, escalar o rotar todo dentro de esta carpeta junto.'],
  'Cut': ['Recortar', 'Cortar'], 'Flip H': ['Espelhar H', 'Voltear H'], 'Flip V': ['Espelhar V', 'Voltear V'],
  'Selection cut': ['Seleção recortada', 'Selección cortada'], 'Selection copied': ['Seleção copiada', 'Selección copiada'],
  'Selection pasted': ['Seleção colada', 'Selección pegada'], 'Nothing copied yet': ['Nada copiado ainda', 'Nada copiado aún'],
  'Tap to stop animation': ['Aperte para parar a animação', 'Toca para detener la animación'],
  'Lasso': ['Laço', 'Lazo'], 'Rect': ['Retâng.', 'Rect.'], 'Ellipse': ['Elipse', 'Elipse'], 'Wand': ['Varinha', 'Varita'],
  'Expand': ['Expandir', 'Expandir'], 'Contract': ['Contrair', 'Contraer'],
  'Selection expanded': ['Seleção expandida', 'Selección expandida'], 'Selection contracted': ['Seleção contraída', 'Selección contraída'],
  'Selection layer': ['Camada de seleção', 'Capa de selección'], 'Fill': ['Preencher', 'Rellenar'],
  'GROUP': ['GRUPO', 'GRUPO'], 'Expand or collapse': ['Expandir ou recolher', 'Expandir o contraer'],
  'Reorder folder': ['Reordenar pasta', 'Reordenar carpeta'], 'Add all to stage': ['Adicionar tudo à tela', 'Añadir todo al lienzo'],
  'Delete folder (keep parts)': ['Apagar pasta (manter peças)', 'Borrar carpeta (mantener piezas)'],
  'Delete folder & parts': ['Apagar pasta e peças', 'Borrar carpeta y piezas'],
  'Added {n} parts': ['{n} peças adicionadas', '{n} piezas añadidas'],
  'Delete folder and all {n} parts inside?': ['Apagar pasta e todas as {n} peças dentro?', '¿Borrar carpeta y las {n} piezas dentro?'],
  'Rasterize for alpha lock?': ['Rasterizar para trancar alfa?', '¿Rasterizar para bloquear alfa?'],
  'Alpha lock requires a drawing layer. Convert this layer into a drawing layer now?': ['Trancar alfa exige uma camada de desenho. Converter esta camada agora?', 'Bloquear alfa requiere una capa de dibujo. ¿Convertir esta capa ahora?'],
  'Rasterize': ['Rasterizar', 'Rasterizar'], 'Folder duplicated': ['Pasta duplicada', 'Carpeta duplicada'],
  'Transform group created': ['Grupo de transformação criado', 'Grupo de transformación creado'],
  'Transform group enabled': ['Grupo de transformação ativado', 'Grupo de transformación activado'],
  'Plain folder mode': ['Modo pasta simples', 'Modo carpeta simple'],
  'Convert to plain folder': ['Converter em pasta simples', 'Convertir en carpeta simple'],
  'Enable Transform Group': ['Ativar grupo de transformação', 'Activar grupo de transformación'],
  'Duplicate folder': ['Duplicar pasta', 'Duplicar carpeta'], 'Lock folder': ['Trancar pasta', 'Bloquear carpeta'],
  'New subfolder': ['Nova subpasta', 'Nueva subcarpeta'], 'Subfolder created': ['Subpasta criada', 'Subcarpeta creada'],
  'Remove from folder': ['Remover da pasta', 'Quitar de la carpeta'], 'Folder moved': ['Pasta movida', 'Carpeta movida'],
  'Cannot move folder inside itself': ['Não é possível mover a pasta para dentro dela mesma', 'No se puede mover una carpeta dentro de sí misma'],
  'Unlock folder': ['Destrancar pasta', 'Desbloquear carpeta'], 'Merge folder': ['Mesclar pasta', 'Combinar carpeta'],
  'Disable alpha lock': ['Desativar trancar alfa', 'Desactivar bloqueo alfa'],
  'Enable alpha lock': ['Ativar trancar alfa', 'Activar bloqueo alfa'],
  'Disable guide layer': ['Desativar camada guia', 'Desactivar capa guía'],
  'Disable outline mode': ['Desativar modo contorno', 'Desactivar modo contorno'],
  'Rasterize layer': ['Rasterizar camada', 'Rasterizar capa'], 'Fill layer': ['Preencher camada', 'Rellenar capa'],
  'Select opacity': ['Selecionar opacidade', 'Seleccionar opacidad'],
  'Convert layer to Part': ['Converter camada em peça', 'Convertir capa en pieza'],
  'Flatten all': ['Achatar tudo', 'Acoplar todo'], 'Flatten all layers?': ['Achatar todas as camadas?', '¿Acoplar todas las capas?'],
  'Merge all visible layers into one drawing layer on this frame?': ['Mesclar todas as camadas visíveis em uma camada neste quadro?', '¿Combinar todas las capas visibles en una capa en este fotograma?'],
  'Auto-cut': ['Auto-corte', 'Auto-corte'], 'Commit': ['Aplicar', 'Aplicar'],
  'Special Pen': ['Caneta Especial', 'Pluma Especial'],
  'Liquify Pen': ['Caneta de Dissolver', 'Pluma de Licuar'],
  'Lasso Fill': ['Preenchimento Laço', 'Relleno Lazo'],
  'Lasso Eraser': ['Borracha Laço', 'Borrador Lazo'],
  'Clone Stamp (Relative)': ['Caneta de Cópia (Relativo)', 'Tampón de Clonar (Relativo)'],
  'Clone Stamp (Fixed)': ['Caneta de Cópia (Fixo)', 'Tampón de Clonar (Fijo)'],
  'Clone Stamp (Move)': ['Caneta de Cópia (Mover)', 'Tampón de Clonar (Mover)'],
  'Parallel Gradation Pen': ['Caneta de Gradação Paralela', 'Pluma de Gradación Paralela'],
  'Concentric Gradation Pen': ['Caneta de Gradação Concêntrica', 'Pluma de Gradación Concéntrica'],
  'Gradation': ['Gradação', 'Gradación'], 'Extend method': ['Método de Extensão', 'Método de Extensión'],
  'Clamp': ['Fixar', 'Fijar'], 'Repeat': ['Repetir', 'Repetir'], 'Reflect': ['Refletir', 'Reflejar'],
  'Draw mode': ['Modo de Desenho', 'Modo de Dibujo'], 'Add': ['Adicionar', 'Añadir'], 'Overwrite': ['Sobrescrever', 'Sobrescribir'],
  'Midpoint': ['Meio', 'Medio'], 'Contrast': ['Contraste', 'Contraste'], 'Strength': ['Força', 'Fuerza'],
  'Softness': ['Suavidade', 'Suavidad'], 'Set source': ['Definir origem', 'Fijar origen'],
  'Pick clone source': ['Escolher origem da cópia', 'Elegir origen de clonación'],
  'Clone source set': ['Origem da cópia definida', 'Origen de clonación fijado'],
  'Tap canvas to set clone source': ['Toque na tela para definir a origem', 'Toca el lienzo para fijar el origen'],
  'Tap the button below and tap on the canvas to pick the clone source point.': ['Toque no botão abaixo e toque na tela para escolher a origem da cópia.', 'Toca el botón abajo y luego el lienzo para elegir el origen.'],
  'Drag directly over drawings or PNG parts to push and warp pixels smoothly.': ['Arraste direto sobre desenhos ou peças PNG para empurrar e deformar os pixels.', 'Arrastra sobre dibujos o piezas PNG para empujar y deformar los píxeles.'],
  'Draw a closed loop to immediately fill the inside with the current color.': ['Desenhe um contorno fechado para preencher imediatamente com a cor atual.', 'Dibuja un contorno cerrado para rellenar al instante con el color actual.'],
  'Draw a closed loop to immediately erase everything inside.': ['Desenhe um contorno fechado para apagar imediatamente tudo dentro.', 'Dibuja un contorno cerrado para borrar al instante todo dentro.'],
  'Stop color': ['Cor do ponto', 'Color del punto'], 'Delete stop': ['Remover ponto', 'Eliminar punto'],
  'Reverse': ['Inverter', 'Invertir'], 'At least 2 color stops required': ['É preciso ter ao menos 2 cores', 'Se requieren al menos 2 colores'],
  'Canvas': ['Tela', 'Lienzo'], 'Change Canvas Size': ['Alterar Tamanho da Tela', 'Cambiar Tamaño del Lienzo'],
  'Crop': ['Aparar', 'Recortar'], 'Resize': ['Redimensionar', 'Redimensionar'],
  'Color Mode': ['Modo de Cor', 'Modo de Color'], 'Grayscale': ['Escala de cinza', 'Escala de grises'],
  'Sepia': ['Sépia', 'Sepia'], 'Normal': ['Normal', 'Normal'],
  'Rotate Left': ['Rodar para a Esquerda', 'Rotar a la Izquierda'],
  'Rotate Right': ['Rodar para a Direita', 'Rotar a la Derecha'],
  'Flip Horizontal': ['Inverter Horizontal', 'Voltear Horizontal'],
  'Flip Vertical': ['Inverter Vertical', 'Voltear Vertical'],
  'Reset default settings': ['Restaurar configurações padrão', 'Restaurar ajustes predeterminados'],
  'Default settings restored': ['Configurações padrão restauradas', 'Ajustes predeterminados restaurados'],
  'Canvas resized': ['Tela redimensionada', 'Lienzo redimensionado'],
  'Canvas cropped': ['Tela aparada', 'Lienzo recortado'],
  'Nothing visible to crop': ['Nada visível para aparar', 'Nada visible para recortar'],
  'Anchor point': ['Ponto de ancoragem', 'Punto de anclaje'],
  'Width (px)': ['Largura (px)', 'Ancho (px)'], 'Height (px)': ['Altura (px)', 'Alto (px)'],
  'Apply': ['Aplicar', 'Aplicar'],
  'Resize, crop, DPI, color mode, rotate & flip': ['Redimensionar, aparar, DPI, cor, girar e espelhar', 'Redimensionar, recortar, DPI, color, girar y voltear'],
  'Guide layer (hidden in export)': ['Camada guia (oculta ao exportar)', 'Capa guía (oculta al exportar)'],
  'Normal layer': ['Camada normal', 'Capa normal'], 'part': ['peça', 'pieza'], 'parts': ['peças', 'piezas'],
  'Loop playback range': ['Repetir trecho', 'Repetir rango'], 'Edit multiple frames': ['Editar vários quadros', 'Editar varios fotogramas'],
  'Bake keyframes (1s)': ['Converter em keyframes (1s)', 'Convertir a keyframes (1s)'],
  'Bake keyframes (2s)': ['Converter em keyframes (2s)', 'Convertir a keyframes (2s)'],
  'Bake keyframes (3s)': ['Converter em keyframes (3s)', 'Convertir a keyframes (3s)'],
  'Reverse frames': ['Inverter quadros', 'Invertir fotogramas'],
  'Distribute to layers': ['Distribuir em camadas', 'Distribuir en capas'],
  'Zen fullscreen': ['Tela cheia limpa', 'Pantalla completa limpia'], 'Exit fullscreen': ['Sair da tela cheia', 'Salir de pantalla completa'],
  'Quick actions': ['Ações rápidas', 'Acciones rápidas'], 'Loop range set': ['Trecho de loop definido', 'Rango de bucle definido'],
  'Loop range cleared': ['Trecho de loop removido', 'Rango de bucle quitado'],
  'Edit multiple frames on': ['Editar vários quadros ativado', 'Editar varios fotogramas activado'],
  'Edit multiple frames off': ['Editar vários quadros desativado', 'Editar varios fotogramas desactivado'],
  'Baked {n} keyframes': ['{n} keyframes gerados', '{n} keyframes generados'],
  'Frames reversed': ['Quadros invertidos', 'Fotogramas invertidos'],
  'Distributed to {n} layers': ['Distribuído em {n} camadas', 'Distribuido en {n} capas'],
  'Null object created': ['Objeto nulo criado', 'Objeto nulo creado'],
  'Group name': ['Nome do grupo', 'Nombre del grupo'], 'Color tag': ['Cor da etiqueta', 'Color de etiqueta'],
  'Loop on stage': ['Repetir na tela', 'Repetir en lienzo'], 'Ungrouped': ['Sem grupo', 'Sin grupo'],
  'Clip duplicated': ['Clipe duplicado', 'Clip duplicado'],
  'Dithering (Floyd-Steinberg)': ['Pontilhado (Floyd-Steinberg)', 'Tramado (Floyd-Steinberg)'],
  'Video quality': ['Qualidade de vídeo', 'Calidad de video'], 'Standard': ['Padrão', 'Estándar'],
  'High': ['Alta', 'Alta'], 'Ultra': ['Ultra', 'Ultra'], 'Maximum': ['Máxima', 'Máxima'],
  'Outline ghosts': ['Fantasmas em contorno', 'Fantasmas en contorno'],
  'Keyframes only': ['Apenas keyframes', 'Solo keyframes'],
  'Before color': ['Cor anterior', 'Color anterior'], 'After color': ['Cor posterior', 'Color posterior'],
  'Multi-touch gestures': ['Gestos multitoque', 'Gestos multitáctiles'],
  'Canvas rotation': ['Rotação da tela', 'Rotación del lienzo'],
  'Stylus-only drawing': ['Desenhar apenas com caneta', 'Dibujar solo con lápiz'],
  'Stylus only': ['Apenas caneta', 'Solo lápiz'], 'Scale X': ['Escala X', 'Escala X'], 'Scale Y': ['Escala Y', 'Escala Y'],
  'Previous keyframe': ['Keyframe anterior', 'Keyframe anterior'], 'Next keyframe': ['Próximo keyframe', 'Siguiente keyframe'],
  'Toggle keyframe': ['Alternar keyframe', 'Alternar keyframe'], 'Keyframe panel': ['Painel de keyframes', 'Panel de keyframes'],
  'Add element': ['Adicionar elemento', 'Añadir elemento'], 'Copy': ['Copiar', 'Copiar'], 'Paste': ['Colar', 'Pegar'],
  'Toggle alpha lock': ['Alternar trancar alfa', 'Alternar bloqueo alfa'], 'Reset zoom': ['Redefinir zoom', 'Restablecer zoom'],
  'New group': ['Novo grupo', 'Nuevo grupo'], 'Null': ['Nulo', 'Nulo'],
  'Insert frame (F5)': ['Inserir quadro (F5)', 'Insertar fotograma (F5)'],
  'Remove frame (Shift+F5)': ['Remover quadro (Shift+F5)', 'Quitar fotograma (Shift+F5)'],
  'Insert keyframe (F6)': ['Inserir keyframe (F6)', 'Insertar keyframe (F6)'],
  'Clear keyframe (Shift+F6)': ['Limpar keyframe (Shift+F6)', 'Limpiar keyframe (Shift+F6)'],
  'Blank keyframe (F7)': ['Keyframe em branco (F7)', 'Keyframe vacío (F7)'],
  'Set loop start': ['Marcar início do loop', 'Marcar inicio del bucle'],
  'Set loop end': ['Marcar fim do loop', 'Marcar fin del bucle'],
  'Clear loop range': ['Limpar trecho de loop', 'Limpiar rango de bucle'],
  'Set edit range': ['Definir trecho de edição', 'Definir rango de edición'],
  'Search effects...': ['Buscar efeitos...', 'Buscar efectos...'], 'Favorites': ['Favoritos', 'Favoritos'],
  'No effects yet': ['Nenhum efeito ainda', 'Sin efectos aún'],
  'Tap + Add effect to enhance this layer.': ['Toque em + Adicionar efeito para estilizar esta camada.', 'Toca + Añadir efecto para mejorar esta capa.'],
  'Presets': ['Predefinições', 'Preajustes'], 'Motion': ['Movimento', 'Movimiento'],
  'Blur': ['Desfoque', 'Desenfoque'], 'Distortion': ['Distorção', 'Distorsión'],
  'Edge & Glow': ['Borda e Brilho', 'Borde y Brillo'], 'Stylize': ['Estilizar', 'Estilizar'],
  'Procedural': ['Procedural', 'Procedural'], 'Time': ['Tempo', 'Tiempo'],
  'Spring': ['Mola', 'Resorte'], 'Step': ['Degrau', 'Escalón'], 'Bezier': ['Bézier', 'Bézier'],
  'Flip': ['Inverter', 'Voltear'], 'Paste curve': ['Colar curva', 'Pegar curva'], 'Copy curve': ['Copiar curva', 'Copiar curva'],
  'Damping': ['Amortecimento', 'Amortiguación'], 'Stiffness': ['Rigidez', 'Rigidez'],
  'Steps': ['Passos', 'Pasos'], 'Jump': ['Salto', 'Salto'],
  'Media': ['Mídia', 'Multimedia'], 'Object': ['Objeto', 'Objeto'],
  'Border & Shadow': ['Borda e sombra', 'Borde y sombra'], 'Edit Points': ['Editar pontos', 'Editar puntos'],
  'Move & Transform': ['Mover e transformar', 'Mover y transformar'], 'Blending & Opacity': ['Mesclagem e opacidade', 'Mezcla y opacidad'],
  'Keyframes': ['Keyframes', 'Keyframes'], 'Export brush': ['Exportar pincel', 'Exportar pincel'],
  'Import brush': ['Importar pincel', 'Importar pincel'], 'Texture': ['Textura', 'Textura'],
  'Dual brush': ['Pincel duplo', 'Pincel doble'], 'Wet mix': ['Mistura úmida', 'Mezcla húmeda'],
  'Bristle': ['Cerdas', 'Cerdas'], 'Neon glow': ['Brilho neon', 'Brillo neón'],
  'Stabilizer mode': ['Modo do estabilizador', 'Modo de estabilizador'],
  'Real-time': ['Tempo real', 'Tiempo real'], 'Lazy rope': ['Corda suave', 'Cuerda suave'],
  'After-stroke': ['Pós-traço', 'Post-trazo'], 'Invert tip': ['Inverter ponta', 'Invertir punta'],
  'Flip X': ['Inverter X', 'Voltear X'], 'Flip Y': ['Inverter Y', 'Voltear Y'],
  'Scatter along stroke': ['Dispersar no traço', 'Dispersar en el trazo'],
  'Spacing jitter': ['Variação de espaçamento', 'Variación de espaciado'],
  'Brush exported': ['Pincel exportado', 'Pincel exportado'], 'Eraser exported': ['Borracha exportada', 'Borrador exportado'],
  'Brush imported': ['Pincel importado', 'Pincel importado'], 'Eraser imported': ['Borracha importada', 'Borrador importado'],
  'Invalid brush file': ['Arquivo de pincel inválido', 'Archivo de pincel inválido'],
  'Rename brush': ['Renomear pincel', 'Renombrar pincel'],
  'Drag to scrub opacity': ['Arraste para ajustar opacidade', 'Arrastra para ajustar opacidad'],
  'Group': ['Grupo', 'Grupo'], 'Ratio': ['Proporção', 'Proporción'],
  'New shape / element': ['Nova forma / elemento', 'Nueva forma / elemento'],
  'Stop editing multiple frames': ['Parar edição de vários quadros', 'Dejar de editar varios fotogramas'],
  'Blank keyframe created': ['Quadro-chave vazio criado', 'Fotograma clave vacío creado'],
  'Keyframe studio': ['Estúdio de keyframes', 'Estudio de keyframes'],
  'Loop range': ['Intervalo de loop', 'Rango de bucle'],
  'GIF dithering': ['Suavização de cores (GIF)', 'Tramado de color (GIF)'],
  'Outline only': ['Apenas contorno', 'Solo contorno'],
  'Previous / next color': ['Cor anterior / seguinte', 'Color anterior / siguiente'],
  'Touch gestures': ['Gestos de toque', 'Gestos táctiles'],
  'Rotate canvas': ['Girar tela', 'Rotar lienzo'],
  'Max': ['Máxima', 'Máxima'],
  'Max (4x)': ['Máxima (4x)', 'Máxima (4x)'],
  'Key': ['Chave', 'Clave'],
  'Optional': ['Opcional', 'Opcional'],
  'Ignore finger strokes when using a pen': ['Ignorar toques dos dedos ao usar caneta', 'Ignorar toques de dedos al usar lápiz'],
  '2/3/4-finger tap for undo, redo, and fullscreen': ['Toque de 2/3/4 dedos para desfazer, refazer e tela cheia', 'Toque de 2/3/4 dedos para deshacer, rehacer y pantalla completa'],
  'Twist with two fingers (snaps to 90°)': ['Gire com dois dedos (encaixa em 90°)', 'Gira con dos dedos (ajusta a 90°)'],
  'Create a drawing layer first (+ in Layers)': ['Crie uma camada de desenho primeiro (+ em Camadas)', 'Crea una capa de dibujo primero (+ en Capas)'],
  'Select or create a drawing layer first': ['Selecione ou crie uma camada de desenho primeiro', 'Selecciona o crea una capa de dibujo primero'],
  'This layer is hidden': ['Esta camada está oculta', 'Esta capa está oculta'],
  'Blue, Red': ['Azul, Vermelho', 'Azul, Rojo'], 'Blue, Violet': ['Azul, Violeta', 'Azul, Violeta'],
  'Blue, Green': ['Azul, Verde', 'Azul, Verde'], 'Green, Yellow': ['Verde, Amarelo', 'Verde, Amarillo'],
  'Red, Green': ['Vermelho, Verde', 'Rojo, Verde'], 'Yellow, Violet': ['Amarelo, Violeta', 'Amarillo, Violeta'],
  'Yellow, Red': ['Amarelo, Vermelho', 'Amarillo, Rojo'], 'Orange, Violet': ['Laranja, Violeta', 'Naranja, Violeta'],
  'Sunset': ['Pôr do Sol', 'Atardecer'], 'Black, White': ['Preto, Branco', 'Negro, Blanco'],
  'Basic': ['Básico', 'Básico'], 'Save to favorites': ['Salvar nos favoritos', 'Guardar en favoritos'],
  'Saved to favorites': ['Salvo nos favoritos', 'Guardado en favoritos'],
  'No favorite gradients yet': ['Nenhuma gradação favorita ainda', 'Sin gradaciones favoritas aún'],
  'Interpolation': ['Interpolação', 'Interpolación'], 'Import / Export gradient': ['Importar / Exportar gradação', 'Importar / Exportar gradación'],
  'Gradient exported': ['Gradação exportada', 'Gradación exportada'], 'Gradient imported': ['Gradação importada', 'Gradación importada'],
  'Invalid gradient file': ['Arquivo de gradação inválido', 'Archivo de gradación inválido'],
  'Liquify type': ['Tipo de Dissolução', 'Tipo de Licuar'],
  'Push': ['Empurrar', 'Empujar'], 'Pinch': ['Contrair', 'Pellizcar'],
  'Swirl': ['Torcer', 'Remolino'], 'Restore': ['Restaurar', 'Restaurar'],
  'Push drags pixels, Pinch shrinks, Expand bloats, Swirl twists, and Restore blends back to the original stroke start.': ['Empurrar arrasta pixels, Contrair aperta, Expandir infla, Torcer gira e Restaurar volta ao desenho original.', 'Empujar arrastra píxeles, Pellizcar encoge, Expandir infla, Remolino gira y Restaurar vuelve al original.'],
  'Fill mode': ['Forma de Preenchimento', 'Modo de Relleno'],
  'Overlap': ['Sobreposição', 'Superposición'], 'Saturate': ['Saturação', 'Saturación'], 'Exclude': ['Exclusão', 'Exclusión'],
  'Anti-aliasing': ['Suavização (Anti-aliasing)', 'Suavizado (Anti-aliasing)'],
  'Tip pattern': ['Padrão da Ponta', 'Patrón de Punta'], 'Soft': ['Suave', 'Suave'], 'Hard': ['Dura', 'Dura'], 'Square': ['Quadrada', 'Cuadrada'],
  'Copy scale': ['Ampliação da Cópia', 'Escala de Copia'], 'Copy angle': ['Ângulo da Cópia', 'Ángulo de Copia'],
  'Pattern angle': ['Ângulo do Padrão', 'Ángulo del Patrón'], 'Reference layer': ['Layer de Referência', 'Capa de Referencia'],
  'Current Layer': ['Layer Atual', 'Capa Actual'], 'Paint Bucket': ['Lata de Tinta', 'Bote de Pintura'],
  'Boundary': ['Limite', 'Límite'], 'Unpainted recognition': ['Reconhecimento de Falta de Pintura', 'Reconocimiento sin Pintar'],
  'Expansion': ['Expansão', 'Expansión'], 'Gap recognition': ['Reconhecimento de Espaços', 'Reconocimiento de Huecos'],
  'Continuous fill': ['Preenchimento Contínuo', 'Relleno Continuo'], 'Continuous': ['Contínuo', 'Continuo'],
  'Under line': ['Sob a Linha', 'Bajo la Línea'],
  'Font Type': ['Tipos de Letra', 'Tipos de Letra'], 'No favorite fonts yet': ['Nenhuma fonte favorita ainda', 'Sin fuentes favoritas aún'],
  'Font imported': ['Fonte importada', 'Fuente importada'], 'Invalid font file': ['Arquivo de fonte inválido', 'Archivo de fuente inválido'],
  'Font file too large (max 16 MB)': ['Arquivo de fonte muito grande (máx 16 MB)', 'Fuente demasiado grande (máx 16 MB)'],
  'Import font (.ttf, .otf, .woff, .woff2)': ['Importar fonte (.ttf, .otf, .woff, .woff2)', 'Importar fuente (.ttf, .otf, .woff, .woff2)'],
  'Text': ['Texto', 'Texto'], 'Style': ['Estilo', 'Estilo'], 'Background': ['Fundo', 'Fondo'],
  'Spacing': ['Espaçamento', 'Espaciado'], 'Order': ['Ordem', 'Orden'],
  'Horizontal': ['Horizontal', 'Horizontal'], 'Vertical': ['Vertical', 'Vertical'],
  'Left': ['Esquerda', 'Izquierda'], 'Center': ['Centro', 'Centro'], 'Right': ['Direita', 'Derecha'],
  'Text color': ['Cor do texto', 'Color de texto'], 'Stroke width': ['Largura do traço', 'Grosor del trazo'],
  'Border': ['Borda', 'Borde'], 'Border width': ['Largura da borda', 'Grosor del borde'],
  'Transparent': ['Transparente', 'Transparente'],
  'Horizontal padding': ['Margem horizontal', 'Relleno horizontal'], 'Vertical padding': ['Margem vertical', 'Relleno vertical'],
  'Letter spacing': ['Espaçamento das letras', 'Espaciado entre letras'], 'Line height': ['Altura da linha', 'Altura de línea'],
  'Bring Forward': ['Trazer para frente', 'Traer al frente'], 'Send Backward': ['Enviar para trás', 'Enviar atrás'],
  'Translate Scale': ['Transladar Escala', 'Trasladar Escala'],
  'Perspective Form': ['Forma de Perspectiva', 'Forma de Perspectiva'],
  'Mesh Form': ['Forma de Rede', 'Forma de Malla'],
  'Perspective': ['Perspectiva', 'Perspectiva'],
  'Perspective & mesh': ['Perspectiva e rede', 'Perspectiva y malla'],
  'Transform (Perspective / Mesh)': ['Transformar (Perspectiva / Rede)', 'Transformar (Perspectiva / Malla)'],
  'Repeat': ['Repetir', 'Repetir'],
  'Off': ['Desativado', 'Desactivado'], 'Inner': ['Interior', 'Interior'],
  'Horizon': ['Horizonte', 'Horizonte'], 'Full': ['Completo', 'Completo'],
  'Repeat X': ['Repetir X', 'Repetir X'], 'Repeat Y': ['Repetir Y', 'Repetir Y'],
  'Phase X': ['Fase X', 'Fase X'], 'Phase Y': ['Fase Y', 'Fase Y'],
  'Draw Order': ['Ordem de Desenho', 'Orden de Dibujo'],
  'X Divisions': ['Divisão X', 'División X'], 'Y Divisions': ['Divisão Y', 'División Y'],
  'Smoothness': ['Suavidade', 'Suavidad'],
  'Interpolation': ['Interpolação', 'Interpolación'],
  'Target': ['Alvo', 'Objetivo'],
  'Transform applied': ['Transformação aplicada', 'Transformación aplicada'],
  'Target is empty': ['O alvo está vazio', 'El objetivo está vacío'],
  'Flip H': ['Inverter H', 'Voltear H'], 'Flip V': ['Inverter V', 'Voltear V'],
  'Keyframe mode enabled': ['Modo Keyframe ativado', 'Modo Keyframe activado'],
  'Color & Fill': ['Cor e preenchimento', 'Color y relleno'],
  'Blend & Opacity': ['Mesclagem e opacidade', 'Mezcla y opacidad'],
  'Animate': ['Animar', 'Animar'],
  'Clip': ['Clipe', 'Clip'],
  'Points': ['Pontos', 'Puntos'],
  'Ready': ['Prontos', 'Listos'],
  'Create': ['Criar', 'Crear'],
  'Shapes': ['Formas', 'Formas'],
  'Objects': ['Objetos', 'Objetos'],
  'Templates': ['Modelos', 'Plantillas'],
  'Add to scene': ['Adicionar à cena', 'Añadir a la escena'],
  'Add first element': ['Adicionar elemento', 'Añadir elemento'],
  'Position': ['Posição', 'Posición'],
  'Rotate': ['Girar', 'Girar'],
  'Size': ['Tamanho', 'Tamaño'],
  'Skew': ['Inclinar', 'Inclinar'],
  'Curve': ['Curva', 'Curva'],
  'Remove key': ['Remover key', 'Quitar key'],
  'Add key': ['+ Keyframe', '+ Keyframe'],
  'Lock ratio': ['Travar', 'Bloquear'],
  'Start here': ['Começar aqui', 'Empezar aquí'],
  'Split here': ['Dividir aqui', 'Dividir aquí'],
  'End here': ['Terminar aqui', 'Terminar aquí'],
  'Clip border': ['Cortar borda', 'Recortar borde'],
  'Current time and frame': ['Tempo e quadro atual', 'Tiempo y fotograma actual'],
  'Timeline and layer actions': ['Opções da linha do tempo', 'Opciones de línea de tiempo'],
  'Drag handle to trim or extend': ['Arraste a ponta para esticar ou encurtar', 'Arrastra el borde para alargar o acortar'],
  'Drag here or directly on canvas': ['Arraste aqui ou direto na tela', 'Arrastra aquí o en el lienzo'],
  'Tip: tap another spot on the ruler and move the layer to animate.': ['Dica: toque em outro ponto da régua e mova a camada para animar.', 'Consejo: toca otro punto de la regla y mueve la capa para animar.'],
  'You can also drag the edges of any bar on the timeline.': ['Você também pode arrastar as pontas de qualquer barra na linha do tempo.', 'También puedes arrastrar los extremos de cualquier barra.'],
  'Animate zoom and framing': ['Anima zoom e enquadramento', 'Anima zoom y encuadre'],
  'Move linked layers together': ['Move camadas ligadas juntas', 'Mueve capas vinculadas juntas'],
  'Organize and animate a folder': ['Organiza e anima em pasta', 'Organiza y anima en carpeta'],
  'Open library': ['Abrir biblioteca', 'Abrir biblioteca'],
  'No parts in project yet': ['Nenhuma parte salva no projeto ainda', 'Sin partes guardadas aún'],
  'Freehand Drawing': ['Desenho livre', 'Dibujo libre'],
  'Vector Drawing': ['Desenho vetorial', 'Dibujo vectorial'],
  'Swipe here to move': ['Deslize aqui para mover', 'Desliza aquí para mover'],
  'Swipe here to move pivot': ['Arraste para mover o pivô', 'Arrastra para mover el pivote'],
  'Pivot': ['Pivô', 'Pivote'],
  'Parent layer': ['Camada pai', 'Capa padre'],
  'None (unlink)': ['Nenhuma (desvincular)', 'Ninguna (desvincular)'],
  'Linked to {name}': ['Vinculada a {name}', 'Vinculada a {name}'],
  'Parent unlinked': ['Vínculo removido', 'Vínculo eliminado'],
  'Duplicate layer': ['Duplicar camada', 'Duplicar capa'],
  'Copy layer': ['Copiar camada', 'Copiar capa'],
  'Paste layer': ['Colar camada', 'Pegar capa'],
  'Add +1s': ['+1s', '+1s'],
  'Add +2s': ['+2s', '+2s'],
  'Timeline extended': ['Linha do tempo estendida', 'Línea de tiempo extendida'],
  'Clip extended': ['Clipe estendido', 'Clip extendido'],
  'Tap canvas to add points': ['Toque na tela para adicionar pontos', 'Toca el lienzo para añadir puntos'],
  'Finish': ['Concluir', 'Finalizar'],
  'Add at least 3 points': ['Adicione pelo menos 3 pontos', 'Añade al menos 3 puntos'],
  'Vector shape created': ['Forma vetorial criada', 'Forma vectorial creada'],
  'Change preview': ['Trocar imagem', 'Cambiar imagen'],
  'Reset preview': ['Restaurar imagem', 'Restaurar imagen'],
  'Preview image updated': ['Imagem de prévia atualizada', 'Imagen de vista previa actualizada'],
  'Preview reset': ['Prévia restaurada', 'Vista previa restaurada'],
  'Project parts': ['Partes do projeto', 'Partes del proyecto'],
  'No layers yet': ['Nenhuma camada ainda', 'Sin capas aún'],
  'Title Pop': ['Título Pop', 'Título Pop'],
  'Lower Third': ['Terço Inferior', 'Tercio Inferior'],
  'Bounce Badge': ['Selo Quicando', 'Insignia Rebotando'],
  'Orbit Ring': ['Anel Giratório', 'Anillo Giratorio'],
  'Pulse Burst': ['Estrela Pulsante', 'Estrella Pulsante'],
  'Slide Card': ['Cartão Deslizante', 'Tarjeta Deslizante'],
  'Template added': ['Modelo adicionado', 'Plantilla añadida'],
  'Exit to Frame mode': ['Voltar ao modo Quadro', 'Volver al modo Cuadro'],
  'Center on canvas': ['Centralizar na tela', 'Centrar en el lienzo'],
  'Switch to Frame mode': ['Trocar para modo Quadro', 'Cambiar a modo Cuadro'],
  'Frame': ['Quadro', 'Cuadro'],
  'New': ['Novo', 'Nuevo'],
  'Start trimmed': ['Início ajustado', 'Inicio ajustado'],
  'End trimmed': ['Fim ajustado', 'Fin ajustado'],
  'Move playhead inside clip to split': ['Mova a agulha para dentro do clipe para dividir', 'Mueve el cabezal dentro del clip para dividir'],
  'Layer split': ['Camada dividida', 'Capa dividida'],
  'Keyframe added': ['Keyframe adicionado', 'Keyframe añadido'],
  'Keyframe removed': ['Keyframe removido', 'Keyframe eliminado'],
  'Keep the first keyframe': ['O primeiro keyframe não pode ser removido', 'El primer keyframe no se puede quitar'],
  'Hold to slide clip': ['Segure para mover o clipe', 'Mantén para mover el clip'],
  'Drag horizontally to rotate': ['Arraste para os lados para girar', 'Arrastra a los lados para girar'],
  'Frame by frame': ['Quadro a quadro', 'Cuadro a cuadro'],
  'Hold': ['Manter', 'Mantener'],
  'Hold an item for options': ['Segure um item para mais opções', 'Mantén pulsado para ver opciones'],
  'Turns': ['Voltas', 'Vueltas'],
  'Add to your scene': ['Adicionar à cena', 'Añadir a la escena'],
  'Add element': ['Adicionar elemento', 'Añadir elemento'],
  'Image': ['Imagem', 'Imagen'],
  'Vector': ['Vetor', 'Vector'],
  'Image sequence': ['Sequência de imagens', 'Secuencia de imágenes'],
  'Collapse': ['Recolher', 'Contraer'],
  'Floating transform': ['Janela flutuante', 'Ventana flotante'],
  'Floating window': ['Janela flutuante', 'Ventana flotante'],
  'Full panel': ['Painel completo', 'Panel completo'],
  'Select a layer or folder to transform.': ['Selecione uma camada ou pasta para transformar.', 'Selecciona una capa o carpeta para transformar.'],
  'Motion Points': ['Pontos de Movimento', 'Puntos de Movimiento'],
  'Motion': ['Movimento', 'Movimiento'],
  'Select a layer or folder': ['Selecione uma camada ou pasta', 'Selecciona una capa o carpeta'],
  'Select a layer or folder first to use Motion Points.': ['Selecione uma camada ou pasta primeiro para usar Pontos de Movimento.', 'Selecciona una capa o carpeta para usar Puntos de Movimiento.'],
  'Sketch motion path on canvas': ['Desenhar trajeto na tela', 'Dibujar ruta en el lienzo'],
  'Draw Path': ['Desenhar Rumo', 'Dibujar Ruta'],
  'Drawing path...': ['Desenhando rumo...', 'Dibujando ruta...'],
  'Add keyframe ahead': ['Adicionar ponto à frente', 'Añadir punto adelante'],
  'Point': ['Ponto', 'Punto'],
  'Symmetric': ['Simétrico', 'Simétrico'],
  'Smooth': ['Suave', 'Suave'],
  'Corner': ['Canto', 'Esquina'],
  'Auto-rotate along path': ['Girar seguindo a direção do trajeto', 'Rotar siguiendo la ruta'],
  'Orient': ['Orientar', 'Orientar'],
  'Ease': ['Curva', 'Curva'],
  'Remove point': ['Remover ponto', 'Eliminar punto'],
  'Draw the path directly on canvas!': ['Desenhe o trajeto direto na tela!', '¡Dibuja la ruta directamente en el lienzo!'],
  'Drag the node or handles on canvas to shape the path': ['Arraste os pontos ou alças na tela para moldar a curva', 'Arrastra los puntos o asas en el lienzo'],
  'Motion path created ({n} points)': ['Trajeto criado ({n} pontos)', 'Ruta creada ({n} puntos)'],
  'Duration (frames)': ['Duração (frames)', 'Duración (frames)'],
  'Preview': ['Prévia', 'Vista previa'],
  'Apply': ['Aplicar', 'Aplicar'],
  'Camera Studio': ['Estúdio de Câmera', 'Estudio de Cámara'],
  'Framing': ['Enquadramento', 'Encuadre'],
  'Events': ['Eventos', 'Eventos'],
  'Focus on': ['Focar em', 'Enfocar en'],
  'Stage center': ['Centro da tela', 'Centro del lienzo'],
  'Dim outside camera': ['Escurecer fora da câmera', 'Oscurecer fuera de cámara'],
  'Preview camera on canvas': ['Ver câmera na tela', 'Ver cámara en lienzo'],
  'Drag inside the box to pan, or drag a corner to zoom.': ['Arraste dentro do quadro para mover, ou nos cantos para dar zoom.', 'Arrastra dentro del cuadro para mover, o las esquinas para zoom.'],
  'Drag inside camera frame to move, or corners to zoom': ['Arraste dentro da câmera para mover, ou os cantos para zoom', 'Arrastra dentro de la cámara para mover o las esquinas para zoom'],
  'Add at Frame': ['Adicionar no Frame', 'Añadir en Frame'],
  'Move Camera': ['Mover Câmera', 'Mover Cámara'],
  'Zoom Camera': ['Zoom da Câmera', 'Zoom de Cámara'],
  'Focus target': ['Alvo do foco', 'Objetivo de enfoque'],
  'Custom X / Y': ['Posição X / Y livre', 'Posición X / Y libre'],
  'Target Zoom': ['Zoom desejado', 'Zoom objetivo'],
  'Timeline events': ['Eventos na timeline', 'Eventos en línea de tiempo'],
  'Add smooth camera pans or zoom transitions over any duration.': ['Crie movimentos e zooms suaves de câmera com a duração que quiser.', 'Crea paneos o zooms suaves con la duración que desees.'],
  'Framing & Events': ['Enquadramento e Eventos', 'Encuadre y Eventos'],
  'Camera event added on frame {n}': ['Evento de câmera adicionado no frame {n}', 'Evento de cámara añadido en frame {n}'],
  'Ease Curve': ['Curva de Suavização', 'Curva de Suavizado'],
  'Ease out': ['Desacelerar', 'Desacelerar'],
  'Ease in': ['Acelerar', 'Acelerar'],
  'Fast out': ['Saída rápida', 'Salida rápida'],
  'Back ease': ['Elástico (Back)', 'Rebote (Back)'],
  'Snap / Cut': ['Corte seco', 'Corte seco'],
  'Update keyframe': ['Atualizar keyframe', 'Actualizar keyframe'],
  'Set keyframe': ['Marcar keyframe', 'Fijar keyframe'],
  'Zoom': ['Zoom', 'Zoom'],
  'Tilt': ['Inclinação', 'Inclinación'],
  'PNG Characters': ['Personagens PNG', 'Personajes PNG'],
  '+ New PNG Character': ['+ Novo Personagem PNG', '+ Nuevo Personaje PNG'],
  'Character': ['Personagem', 'Personaje'],
  'Character name': ['Nome do personagem', 'Nombre del personaje'],
  'Active': ['Ativo', 'Activo'],
  'Audio Reactivity': ['Reação ao Áudio', 'Reacción al Audio'],
  'Stop Mic': ['Parar Microfone', 'Detener Micrófono'],
  'Test Live Mic': ['Testar Microfone', 'Probar Micrófono'],
  'Audio + Mic': ['Áudio + Microfone', 'Audio + Micrófono'],
  'Audio Editor': ['Editor de Áudio', 'Editor de Audio'],
  'Live Mic only': ['Só Microfone', 'Solo Micrófono'],
  'Threshold': ['Sensibilidade', 'Sensibilidad'],
  'Talk Hop': ['Pulo ao Falar', 'Salto al Hablar'],
  'Squash': ['Esmagamento (Squash)', 'Estiramiento'],
  'Sprites & Sequences': ['Sprites e Sequências', 'Sprites y Secuencias'],
  '1 PNG or multi-frame': ['1 PNG ou sequência', '1 PNG o secuencia'],
  'Idle': ['Parado (Idle)', 'Reposo (Idle)'],
  'Talking': ['Falando', 'Hablando'],
  'Blinking': ['Piscando', 'Parpadeando'],
  'Talk + Blink': ['Falando + Piscando', 'Hablando + Parpadeando'],
  'No image yet': ['Sem imagem ainda', 'Sin imagen aún'],
  'Upload': ['Enviar', 'Subir'],
  'Custom Expressions': ['Expressões Customizadas', 'Expresiones Personalizadas'],
  'Stage Position & Order': ['Posição e Ordem no Palco', 'Posición y Orden'],
  'In front of layers': ['Na frente das camadas', 'Delante de las capas'],
  'Behind layers': ['Atrás das camadas', 'Detrás de las capas'],
  'Music Visualizer': ['Vídeo', 'Video'],
  'Load Audio': ['Carregar Áudio', 'Cargar Audio'],
  'Export Video': ['Exportar Vídeo', 'Exportar Video'],
  'Load an audio track (or preview BPM beats)': ['Carregue uma música (ou teste as batidas pelo BPM)', 'Carga un audio (o prueba los pulsos BPM)'],
  'Visualizer Layers': ['Camadas do Editor', 'Capas del Editor'],
  'Spectrum': ['Espectro', 'Espectro'],
  'Background': ['Fundo', 'Fondo'],
  'Cover PNG': ['Capa / Imagem PNG', 'Portada PNG'],
  'BPM Beat Zoom': ['Zoom na Batida (BPM)', 'Zoom al Ritmo (BPM)'],
  'Style': ['Estilo', 'Estilo'],
  'Colors': ['Cores', 'Colores'],
  'Sensitivity': ['Sensibilidade', 'Sensibilidad'],
  'Size': ['Tamanho', 'Tamaño'],
  'Gradient': ['Degradê', 'Degradado'],
  'Choose Background Image': ['Escolher Imagem de Fundo', 'Elegir Imagen de Fondo'],
  'Beat Pulse': ['Pulso na Batida', 'Pulso al Ritmo'],
  'Upload Cover PNG': ['Enviar Capa PNG', 'Subir Portada PNG'],
  'Spin': ['Girar', 'Girar'],
  'Song Title': ['Nome da Música', 'Título de la Canción'],
  'Subtitle / Artist': ['Subtítulo / Artista', 'Subtítulo / Artista'],
  'Strength': ['Força', 'Fuerza'],
  'Pulses the visualizer camera smoothly on each BPM beat.': ['Faz a câmera do visualizer pulsar suavemente no ritmo do BPM.', 'Hace vibrar la cámara suavemente con el BPM.'],
  'Tap BPM': ['Marcar BPM', 'Marcar BPM'],
  'Bars': ['Barras', 'Barras'],
  'Position Y': ['Posição Y', 'Posición Y'],
  'Spectrum Bars': ['Barras de Espectro', 'Barras de Espectro'],
  'Mirror Wave': ['Onda Espelhada', 'Onda Espejo'],
  'Circular Beat Ring': ['Anel Circular', 'Anillo Circular'],
  'Battle Dual Bars': ['Barras Duplas', 'Barras Duales'],
  'Starburst': ['Explosão Radial', 'Estallido Radial'],
  'Animated background': ['Fundo Animado', 'Fondo Animado'],
  'Animated GIF Background': ['Fundo com GIF Animado', 'Fondo con GIF Animado'],
  'Import animated GIF': ['Importar GIF animado', 'Importar GIF animado'],
  'Moving Image Background': ['Fundo com Imagem em Movimento', 'Imagen en Movimiento'],
  'Import background image': ['Importar imagem de fundo', 'Importar imagen de fondo'],
  'Motion type': ['Tipo de movimento', 'Tipo de movimiento'],
  'Extra motion': ['Movimento extra', 'Movimiento extra'],
  'Procedural Animated Scene': ['Cena Animada Procedural', 'Escena Animada Procedural'],
  'Scene': ['Cena', 'Escena'],
  'Scenes': ['Cenas', 'Escenas'],
  'Speed': ['Velocidade', 'Velocidad'],
  'Dim / Darken': ['Escurecer fundo', 'Oscurecer fondo'],
  'Key ON': ['Key ATIVO', 'Key ACTIVO'],
  'Add Key': ['Criar Key', 'Crear Key'],
  'Ghost preview': ['Prévia fantasma', 'Vista fantasma'],
  'Move or rotate now': ['Mova ou gire agora', 'Mueve o rota ahora'],
  'Point removed': ['Ponto removido', 'Punto quitado'],
  'Point': ['Ponto', 'Punto'],
  'Easing': ['Suavização', 'Suavizado'],
  'In-Out': ['Suave', 'Suave'],
  'Whole Folder': ['Pasta toda', 'Toda la carpeta'],
  'Apply curve to whole folder': ['Aplicar curva na pasta inteira', 'Aplicar curva a toda la carpeta'],
  'Pose copied': ['Pose copiada', 'Pose copiada'],
  'Pose pasted': ['Pose colada', 'Pose pegada'],
  'Waveform': ['Onda Sonora', 'Onda de Audio'],
  'Spectrum Bars': ['Barras de Espectro', 'Barras de Espectro'],
  'Radial Ring': ['Anel Radial', 'Anillo Radial'],
  'Character PNG': ['Personagem PNG', 'Personaje PNG'],
  'Particles': ['Partículas', 'Partículas'],
  'Title / Logo': ['Título / Logo', 'Título / Logo'],
  'Frame & Timer': ['Borda e Timer', 'Borde y Timer'],
  'Top renders in front': ['O topo fica na frente', 'Arriba se ve delante'],
  'Add Layer': ['Adicionar Camada', 'Añadir Capa'],
  'Move in front': ['Trazer para frente', 'Traer adelante'],
  'Move behind': ['Enviar para trás', 'Enviar atrás'],
  'Master Beat Zoom': ['Zoom na Batida', 'Zoom al Ritmo'],
  'Checkers': ['Xadrez', 'Tablero'],
  'Tile Size': ['Tamanho do Quadro', 'Tamaño Cuadro'],
  'Tilt': ['Inclinação', 'Inclinación'],
  'Darken': ['Escurecer', 'Oscurecer'],
  'Beat Zoom': ['Zoom na Batida', 'Zoom al Ritmo'],
  'Bass Shake': ['Tremor Grave', 'Sacudida Grave'],
  'Wave Color': ['Cor da Onda', 'Color Onda'],
  'Wave 2 Color': ['Cor da Onda 2', 'Color Onda 2'],
  'Thickness': ['Espessura', 'Grosor'],
  'Amplitude': ['Amplitude', 'Amplitud'],
  'Sharpness': ['Picos', 'Picos'],
  'Spread': ['Separação', 'Separación'],
  'Crisp Outline': ['Contorno Nítido', 'Contorno Nítido'],
  'Outline Color': ['Cor do Contorno', 'Color Contorno'],
  'Outline Width': ['Largura do Contorno', 'Grosor Contorno'],
  'Rounded Bars': ['Barras Arredondadas', 'Barras Redondas'],
  'Height / Length': ['Altura / Tamanho', 'Altura / Largo'],
  'Gap': ['Espaçamento', 'Separación'],
  'Blocks': ['Blocos', 'Bloques'],
  'Solid Bars': ['Barras Sólidas', 'Barras Sólidas'],
  'Shift color on beat': ['Trocar cor na batida', 'Cambiar color al ritmo'],
  'Inner Radius': ['Raio Interno', 'Radio Interno'],
  'Bar Length': ['Comprimento', 'Largo'],
  'Spin Speed': ['Velocidade de Giro', 'Velocidad Giro'],
  'Sticker Outline': ['Contorno Sticker', 'Contorno Pegatina'],
  'Beat Bounce': ['Pulo na Batida', 'Rebote al Ritmo'],
  'Idle Sway': ['Balanço Suave', 'Balanceo Suave'],
  'Upload PNG': ['Enviar PNG', 'Subir PNG'],
  'Replace PNG': ['Trocar PNG', 'Cambiar PNG'],
  'Upload Background': ['Enviar Fundo', 'Subir Fondo'],
  'Upload Logo PNG': ['Enviar Logo PNG', 'Subir Logo PNG'],
  'Drag this character directly on the canvas to position it!': ['Arraste este personagem direto na tela para posicionar!', '¡Arrastra este personaje directo en el lienzo!'],
  'Drag on the preview canvas to reposition.': ['Arraste na prévia para reposicionar.', 'Arrastra en la vista previa para mover.'],
  'Rings': ['Anéis', 'Anillos'],
  'Embers': ['Brasas', 'Brasas'],
  'Stars': ['Estrelas', 'Estrellas'],
  'Beat React': ['Reagir à Batida', 'Reacción al Ritmo'],
  'Zigzag': ['Zigue-zague', 'Zigzag'],
  'Cinema': ['Cinema', 'Cine'],
  'Border Color': ['Cor da Borda', 'Color Borde'],
  'Border Size': ['Tamanho da Borda', 'Tamaño Borde'],
  'Vignette': ['Vinheta', 'Viñeta'],
  'Scanlines': ['Linhas CRT', 'Líneas CRT'],
  'Beat Flash': ['Flash na Batida', 'Flash al Ritmo'],
  'Digital Timer (00:00)': ['Timer Digital (00:00)', 'Timer Digital (00:00)'],
  'Progress Bar': ['Barra de Progresso', 'Barra de Progreso'],
  'Bar Color': ['Cor da Barra', 'Color Barra'],
  'Templates': ['Modelos', 'Plantillas'],
  'Dual Wave': ['Onda Dupla', 'Onda Doble'],
  'Top/bottom waves & rings': ['Ondas no topo/base e anéis', 'Ondas arriba/abajo y anillos'],
  'Battle Checkers': ['Xadrez Batalha', 'Tablero Duelo'],
  '2 outlined PNGs & wave': ['2 PNGs com contorno e onda', '2 PNGs con contorno y onda'],
  'Radial Pulse': ['Pulso Radial', 'Pulso Radial'],
  'Color-shift ring & ripples': ['Anel que muda cor e ondas', 'Anillo cambiante y ondas'],
  'Arcade Stage': ['Palco Arcade', 'Escenario Arcade'],
  'Zigzag border & timer': ['Borda zigue-zague e timer', 'Borde zigzag y timer'],
  'Snow Story': ['História na Neve', 'Historia en Nieve'],
  'Snow, title & 2 characters': ['Neve, título e 2 personagens', 'Nieve, título y 2 personajes'],
  'Clean Bass': ['Grave Limpo', 'Bajo Limpio'],
  'Minimal ring & bars': ['Anel e barras minimalistas', 'Anillo y barras minimalistas'],
  'Audio loaded into Visualizer!': ['Áudio carregado no Vídeo!', '¡Audio cargado en Video!'],
  'Could not decode audio file': ['Não foi possível abrir o arquivo de áudio', 'No se pudo abrir el archivo de audio'],
  'Video export unavailable in this browser': ['Exportação de vídeo indisponível neste navegador', 'Exportación de video no disponible'],
  'Rendering visualizer video...': ['Renderizando vídeo...', 'Renderizando video...'],
  'Visualizer video saved!': ['Vídeo salvo!', '¡Video guardado!'],
  'Visualizers': ['Vídeos', 'Videos'],
  'New Visualizer': ['Novo Vídeo', 'Nuevo Video'],
  'Visualizer saved!': ['Projeto de vídeo salvo!', '¡Proyecto de video guardado!'],
  'Delete visualizer?': ['Excluir projeto?', '¿Eliminar proyecto?'],
  'Remove this saved visualizer?': ['Remover este projeto salvo?', '¿Quitar este proyecto guardado?'],
  'Standalone audio spectrum, cover art & BPM video studio — separate from your animations.': ['Estúdio independente de ondas, espectro musical, personagens PNG e vídeo — separado das suas animações.', 'Estudio independiente de ondas, espectro musical, personajes PNG y video.'],
  'Search projects, movies, or visualizers...': ['Buscar projetos, filmes ou visualizers...', 'Buscar proyectos, películas o visualizadores...'],
  'Backdrop': ['Fundo base', 'Fondo base'],
  'Overlay FX': ['Efeitos extras', 'Efectos extra'],
  'Solid': ['Cor sólida', 'Color sólido'],
  'Scroll Angle': ['Rolar na direção', 'Desplazar en ángulo'],
  'Color Pulse': ['Pulso de cor', 'Pulso de color'],
  'Color Tint': ['Filtro de cor', 'Tinte de color'],
  'Repeat Tile': ['Repetir textura', 'Repetir textura'],
  'Effect': ['Efeito', 'Efecto'],
  'Quantity': ['Quantidade', 'Cantidad'],
  'Rain': ['Chuva', 'Lluvia'],
  'Snow': ['Neve', 'Nieve'],
  'Drifting Clouds': ['Nuvens passando', 'Nubes flotantes'],
  'Floating Embers': ['Brasas flutuando', 'Brasas flotantes'],
  'Add Animated Background Layer': ['+ Criar Fundo Animado (Camada)', '+ Crear Fondo Animado (Capa)'],
  'Animated background layer added!': ['Camada de Fundo Animado adicionada!', '¡Capa de Fondo Animado añadida!'],
  'Add PNG Character Layer': ['+ Criar Personagem PNG (Camada)', '+ Crear Personaje PNG (Capa)'],
  'PNG Character layer added! Drag/resize on stage or upload sprites.': ['Personagem PNG criado como camada! Mova/redimensione na tela ou envie os PNGs.', '¡Personaje PNG creado como capa! Muévelo en el lienzo o sube tus PNGs.'],
  'Tap any card to upload': ['Toque em um cartão para enviar', 'Toca una tarjeta para subir'],
  'Tap to choose PNG(s)': ['Toque para escolher PNG(s)', 'Toca para elegir PNG(s)'],
  'Tip: Drag, resize, rotate & keyframe this character directly on canvas like any normal layer!': ['Dica: arraste, gire, aumente e anime este personagem direto na tela como uma camada normal!', 'Consejo: ¡arrastra, escala, rota y anima este personaje directo en el lienzo!'],
  'Edit Scene': ['Editar Cenário', 'Editar Escenario'],
  'Edit Character': ['Editar Personagem', 'Editar Personaje'],
  'Add PNG sprites': ['Enviar sprites PNG', 'Subir sprites PNG'],
  'Draw a shape first': ['Desenhe uma forma primeiro', 'Dibuja una forma primero'],
  'Camera Editor': ['Editor de Câmera', 'Editor de Cámara'],
  'Camera Events': ['Eventos de Câmera', 'Eventos de Cámara'],
  'Move': ['Mover', 'Mover'],
  'Motion Path': ['Trajeto de Movimento', 'Ruta de Movimiento'],
  'Tween': ['Tween', 'Tween'],
  'Playhead': ['Agulha', 'Cabezal'],
  'Motion Shape': ['Forma Animada', 'Forma Animada'],
  'FX Overlay': ['Filtro / Efeito', 'Filtro / Efecto'],
  'Ember Clash': ['Fogo e Brasas', 'Fuego y Brasas'],
  'Horizon Grid': ['Grade Horizonte', 'Grilla Horizonte'],
  'Drift Bass': ['Grave Intenso', 'Bajo Intenso'],
  'Story Lyrics': ['Letra em História', 'Letra en Historia'],
  'Pulse Tunnel': ['Túnel Pulsante', 'Túnel Pulsante'],
  'Showcase Duo': ['Dupla em Palco', 'Dúo en Escenario'],
  'Master Camera': ['Câmera Principal', 'Cámara Principal'],
  'Camera Zoom': ['Zoom da Câmera', 'Zoom Cámara'],
  'Pan X': ['Mover X', 'Paneo X'],
  'Pan Y': ['Mover Y', 'Paneo Y'],
  'Shake': ['Tremor', 'Sacudida'],
  'Quick Animation': ['Animação Rápida', 'Animación Rápida'],
  'Beat Punch': ['Soco na Batida', 'Golpe al Ritmo'],
  'Pan Loop': ['Movimento Suave', 'Paneo Suave'],
  'Slow Zoom': ['Zoom Lento', 'Zoom Lento'],
  'Clear Keys': ['Limpar Chaves', 'Limpiar Claves'],
  'Export Options': ['Opções de Exportação', 'Opciones de Exportación'],
  'Animate Layer': ['Animar Camada', 'Animar Capa'],
  'Pop In': ['Surgir', 'Aparecer'],
  'Slide L': ['Deslizar Esq.', 'Deslizar Izq.'],
  'Slide R': ['Deslizar Dir.', 'Deslizar Der.'],
  'Hop': ['Pulinho', 'Saltito'],
  'Fade': ['Esmaecer', 'Desvanecer'],
  'Spin': ['Girar', 'Girar'],
  'Layer Options': ['Opções da Camada', 'Opciones de Capa'],
  'Blend Mode': ['Mesclagem', 'Fusión'],
  'Lock Layer': ['Travar Camada', 'Bloquear Capa'],
  'Start (s)': ['Início (s)', 'Inicio (s)'],
  'End (s)': ['Fim (s)', 'Fin (s)'],
  'Keyframe added': ['Keyframe adicionado', 'Keyframe añadido'],
  'Keyframes cleared': ['Keyframes limpos', 'Keyframes borrados'],
  'Animation applied': ['Animação aplicada', 'Animación aplicada'],
  'Peak Caps': ['Topos Flutuantes', 'Picos Flotantes'],
  'Cap Color': ['Cor do Topo', 'Color del Pico'],
  'Mirror Halves': ['Espelhar Metades', 'Espejar Mitades'],
  'Squash & Stretch': ['Achatar e Esticar', 'Aplastar y Estirar'],
  'Silhouette Cutout': ['Silhueta', 'Silueta'],
  'Silhouette Color': ['Cor da Silhueta', 'Color Silueta'],
  'Drop Shadow': ['Sombra', 'Sombra'],
  'Swap frame on beat': ['Trocar quadro na batida', 'Cambiar cuadro al ritmo'],
  'Wind Drift': ['Vento', 'Viento'],
  'Float Motion': ['Flutuar', 'Flotar'],
  'Entrance': ['Entrada', 'Entrada'],
  'Countdown': ['Contagem regressiva', 'Cuenta regresiva'],
  'Auto Color Drift': ['Cor animada', 'Color animado'],
  'Motion Pan': ['Movimento suave', 'Paneo suave'],
  'Load Audio to see waveform': ['Carregue um áudio para ver a onda', 'Carga audio para ver la onda'],
  'Safe guides': ['Guias seguras', 'Guías seguras'],
  'Center layer': ['Centralizar camada', 'Centrar capa'],
  'Camera track': ['Trilha de câmera', 'Pista de cámara'],
  'Delete selected keyframe': ['Excluir keyframe', 'Eliminar keyframe'],
  'Track': ['Trilha', 'Pista'],
  'keys': ['pontos', 'puntos'],
  'ON': ['Ligado', 'Activado'],
  'OFF': ['Desligado', 'Desactivado'],
  'Storage nearly full — try smaller images': ['Armazenamento quase cheio — use imagens menores', 'Almacenamiento casi lleno — usa imágenes más pequeñas'],
  'Select a layer to inspect.': ['Escolha uma camada para editar.', 'Elige una capa para editar.'],
  '+ Frames': ['+ Quadros', '+ Fotogramas'],
  'Tap any style to apply instantly — your music stays loaded.': ['Toque em um estilo para aplicar na hora — sua música continua aqui.', 'Toca un estilo para aplicarlo al instante — tu música sigue cargada.'],
  'No song selected': ['Nenhuma música escolhida', 'Ninguna canción elegida'],
  'Works with MP3, WAV, or OGG': ['Funciona com MP3, WAV ou OGG', 'Funciona con MP3, WAV u OGG'],
  'Choose song': ['Escolher música', 'Elegir canción'],
  'Change song': ['Trocar música', 'Cambiar canción'],
  '+ Song': ['+ Música', '+ Canción'],
  'Tempo (BPM)': ['Ritmo (BPM)', 'Ritmo (BPM)'],
  'Tap the button on the beat to sync zooms and flashes.': ['Bata no botão no ritmo da música para acertar o zoom e os flashes.', 'Toca el botón al ritmo para sincronizar zooms y destellos.'],
  'Tap tempo': ['Marcar batida', 'Marcar ritmo'],
  'Playback': ['Reprodução', 'Reproducción'],
  'Restart': ['Voltar ao início', 'Reiniciar'],
  'Add layer': ['Adicionar camada', 'Añadir capa'],
  'All layers': ['Todas as camadas', 'Todas las capas'],
  'Tap a layer to edit its style, colors, and image.': ['Toque numa camada para mudar estilo, cores ou imagem.', 'Toca una capa para cambiar estilo, colores o imagen.'],
  'Show or hide': ['Mostrar ou esconder', 'Mostrar u ocultar'],
  'Tap a card to toggle an effect, then adjust its strength below.': ['Toque para ligar ou desligar um efeito e ajuste a força abaixo.', 'Toca para activar o desactivar un efecto y ajusta la fuerza abajo.'],
  'Mirror 2×': ['Espelho 2×', 'Espejo 2×'],
  'Kaleido 4×': ['Caleidoscópio 4×', 'Caleidoscopio 4×'],
  'Color Cycle': ['Trocar cores', 'Ciclo de color'],
  'Black Flash': ['Piscada preta', 'Destello negro'],
  'RGB Split': ['Efeito RGB', 'Efecto RGB'],
  'Lasers': ['Lasers', 'Láseres'],
  'Beat & Color FX': ['Efeitos na batida', 'Efectos al ritmo'],
  'Beat Shake': ['Tremor na batida', 'Temblor al ritmo'],
  'Frame & Overlay': ['Moldura e tela', 'Marco y pantalla'],
  'Timer': ['Relógio', 'Temporizador'],
  'Audio & Tempo': ['Áudio e Ritmo', 'Audio y Ritmo'],
  'Edit Layer': ['Editar Camada', 'Editar Capa'],
  'Effects & Frame': ['Efeitos e Moldura', 'Efectos y Marco'],
  'Title & Logo': ['Título e Logo', 'Título y Logo'],
  'Use Logo PNG': ['Usar logo PNG', 'Usar logo PNG'],
  'Replace Logo PNG': ['Trocar logo PNG', 'Cambiar logo PNG'],
  'Switch to Text': ['Voltar para texto', 'Volver a texto'],
  'Use a quick camera move or save points along the song.': ['Use um movimento pronto de câmera ou salve pontos pela música.', 'Usa un movimiento rápido de cámara o guarda puntos en la canción.'],
  'Drag "{name}" on the preview, pick a motion, or save points in time.': ['Arraste "{name}" na prévia, escolha um movimento ou salve pontos no tempo.', 'Arrastra "{name}" en la vista previa, elige un movimiento o guarda puntos.'],
  'Camera Punch': ['Movimento de câmera', 'Movimiento de cámara'],
  'Save point here': ['Salvar ponto aqui', 'Guardar punto aquí'],
  'No points saved yet. Move the bar above and tap "Save point here".': ['Nenhum ponto salvo ainda. Mova a barra acima e toque em "Salvar ponto aqui".', 'Aún no hay puntos guardados. Mueve la barra arriba y toca "Guardar punto aquí".'],
  'Quality': ['Qualidade', 'Calidad'],
  'Frame Rate': ['Quadros por seg.', 'Fotogramas por seg.'],
  'Videos save directly to your Films folder (or browser downloads).': ['O vídeo é salvo direto na pasta Filmes (ou nos downloads do navegador).', 'El video se guarda directo en tu carpeta Películas (o descargas).'],
  'Play / Pause': ['Tocar / Pausar', 'Reproducir / Pausar'],
  'Visualizer tools': ['Ferramentas de Vídeo', 'Herramientas de Video'],
  'FX': ['Efeitos', 'Efectos'],
  'Ease In': ['Acelera no início', 'Acelera al inicio'],
  'Ease Out': ['Freia no final', 'Frena al final'],
  'Vinyl Spin': ['Disco de Vinil', 'Disco de Vinilo'],
  'Equalizer Arc': ['Arco Equalizador', 'Arco Ecualizador'],
  'Laser Club': ['Palco de Lasers', 'Escenario de Láseres'],
  'Gradient': ['Degradê', 'Degradado'],
  'Radial': ['Circular', 'Circular'],
  'Checkers': ['Xadrez', 'Tablero'],
  'Image': ['Imagem', 'Imagen'],
  'Dual': ['Dupla', 'Doble'],
  'Mirror': ['Espelhada', 'Espejo'],
  'Stack': ['Empilhada', 'Apilada'],
  'Filled': ['Preenchido', 'Relleno'],
  'Bottom': ['Embaixo', 'Abajo'],
  'Top': ['Em cima', 'Arriba'],
  'Sides': ['Lados', 'Lados'],
  'Vinyl': ['Vinil', 'Vinilo'],
  'Arc': ['Arco', 'Arco'],
  'Wave': ['Onda', 'Onda'],
  'Spikes': ['Espinhos', 'Púas'],
  'Rings': ['Anéis', 'Anillos'],
  'Snow': ['Neve', 'Nieve'],
  'Rain': ['Chuva', 'Lluvia'],
  'Embers': ['Brasas', 'Brasas'],
  'Stars': ['Estrelas', 'Estrellas'],
  'Bubbles': ['Bolhas', 'Burbujas'],
  'Confetti': ['Confete', 'Confeti'],
  'Speed Lines': ['Linhas de ação', 'Líneas de acción'],
  'Circle': ['Círculo', 'Círculo'],
  'Square': ['Quadrado', 'Cuadrado'],
  'Diamond': ['Losango', 'Rombo'],
  'Triangle': ['Triângulo', 'Triángulo'],
  'Star': ['Estrela', 'Estrella'],
  'Cross': ['Cruz', 'Cruz'],
  'Title': ['Título', 'Título'],
  'Logo PNG': ['Logo PNG', 'Logo PNG'],
  'Bold': ['Impacto', 'Impacto'],
  'Modern': ['Moderna', 'Moderna'],
  'Tech': ['Digital', 'Digital'],
  'Pop': ['Salto', 'Salto'],
  'Slide Up': ['Subir', 'Subir'],
  'Typewriter': ['Digitando', 'Máquina'],
  'Spotlight': ['Holofote', 'Foco'],
  'Film Grain': ['Granulado', 'Grano'],
  'Pulse Border': ['Borda pulsante', 'Borde pulsante'],
  'Banner': ['Faixa', 'Cinta'],
  'Music': ['Música', 'Música'],
  'Stage': ['Palco', 'Escenario'],
  'Retro': ['Retrô', 'Retro'],
  'Story': ['História', 'Historia'],
  'Color 1': ['Cor 1', 'Color 1'],
  'Color 2': ['Cor 2', 'Color 2'],
  'Angle': ['Ângulo', 'Ángulo'],
  'Seq FPS': ['Veloc. quadros', 'Veloc. fotogramas'],
  'Count': ['Quantidade', 'Cantidad'],
  'Stroke': ['Contorno', 'Contorno'],
  'Font': ['Fonte', 'Fuente'],
  'Text Color': ['Cor do texto', 'Color del texto'],
  'Intensity': ['Força', 'Intensidad'],
  'Timer Color': ['Cor do relógio', 'Color del reloj'],
  'Waves & rings': ['Ondas e anéis', 'Ondas y anillos'],
  'Spinning disc': ['Disco girando', 'Disco girando'],
  'Curved rainbow EQ': ['Arco colorido', 'Arco colorido'],
  'Color-shift ring': ['Anel que muda cor', 'Anillo de color'],
  'Minimal mirror': ['Espelho simples', 'Espejo simple'],
  '2 PNGs & wall': ['2 PNGs e fundo', '2 PNGs y fondo'],
  'Concert beams': ['Feixes de show', 'Haces de show'],
  'Zigzag & timer': ['Zigue-zague e relógio', 'Zigzag y reloj'],
  'Split-tone stage': ['Palco dividido', 'Escenario dividido'],
  'Moving grid & sun': ['Grade e sol', 'Cuadrícula y sol'],
  'RGB & action': ['RGB e impacto', 'RGB e impacto'],
  'Embers & glitch': ['Brasas e falha', 'Brasas y fallo'],
  'Concentric rings': ['Anéis pulsando', 'Anillos pulsando'],
  'Snow & 2 PNGs': ['Neve e 2 PNGs', 'Nieve y 2 PNGs'],
  'Spotlight & text': ['Holofote e letra', 'Foco y texto'],
  'Scene switch added': ['Troca de cena adicionada!', '¡Cambio de escena añadido!'],
  'Template': ['Modelo', 'Plantilla'],
  'Transition': ['Transição', 'Transición'],
  'Crossfade': ['Dissolver (Fade)', 'Fundido suave'],
  'Flash': ['Flash rápido', 'Destello'],
  'Video (WebM)': ['Vídeo (WebM)', 'Video (WebM)'],
  'Full song': ['Música toda', 'Canción completa'],
  'GIF (10s)': ['GIF (10s)', 'GIF (10s)'],
  'Start 0:00': ['Do início (0:00)', 'Desde 0:00'],
  'Current pos': ['Da posição atual', 'Posición actual'],
  'Audio (MP3)': ['Áudio (MP3)', 'Audio (MP3)'],
  'Export GIF 10s': ['Exportar GIF 10s', 'Exportar GIF 10s'],
  'Export MP3': ['Exportar MP3', 'Exportar MP3'],
  'Uppercase': ['Tudo em maiúsculas', 'Mayúsculas'],
  'Editorial': ['Editorial (Serifa)', 'Editorial (Serifa)'],
  'Condensada': ['Condensada', 'Condensada'],
  'Studio Pulse': ['Estúdio Pulse', 'Estudio Pulse'],
  'Clean slate & waves': ['Fundo limpo e ondas', 'Fondo limpio y ondas'],
  'Editorial Paper': ['Papel Editorial', 'Papel Editorial'],
  'Clean light aesthetic': ['Visual claro elegante', 'Estética clara limpia'],
  'Podcast Card': ['Cartão Podcast', 'Tarjeta Podcast'],
  'Cover art & voice EQ': ['Capa e equalizador', 'Portada y ecualizador'],
  'Midnight Minimal': ['Noite Minimal', 'Noche Minimal'],
  'Charcoal minimal EQ': ['Grafite minimalista', 'Grafito minimalista'],
  'Sky Equalizer': ['Arco no Céu', 'Arco en el Cielo'],
  'Aurora Drift': ['Aurora Suave', 'Aurora Suave'],
  'Gradient drift & halo': ['Brilho suave e halo', 'Brillo suave y halo'],
  'Rainy Window': ['Chuva na Janela', 'Lluvia en la Ventana'],
  'Lo-fi rain & lamp': ['Chuva lo-fi e luz', 'Lluvia lo-fi y luz'],
  'Concert Stage': ['Palco de Show', 'Escenario de Show'],
  'Beams & stage EQ': ['Feixes e barras', 'Haces y barras'],
  'Pop Checkers': ['Xadrez Pop', 'Ajedrez Pop'],
  '2 PNGs & checkers': ['2 PNGs e xadrez', '2 PNGs y ajedrez'],
  'Horizon Sunset': ['Pôr do Sol Retrô', 'Atardecer Retro'],
  'Kinetic Stamp': ['Tipografia Forte', 'Tipografía Fuerte'],
  'Bold motion stamp': ['Texto e ritmo forte', 'Texto y ritmo fuerte'],
  'Ember Impact': ['Impacto em Brasas', 'Impacto en Brasas'],
  'Warm Sunset': ['Quente (Pôr do sol)', 'Cálido (Atardecer)'],
  'Cool Breeze': ['Frio (Azulado)', 'Frío (Azulado)'],
  'Cinema Contrast': ['Cinema (Alto contraste)', 'Cine (Alto contraste)'],
  'Vivid Pop': ['Vívido (Saturado)', 'Vívido (Saturado)'],
  'Classic B&W': ['Preto e Branco', 'Blanco y Negro'],
  'Midnight Rose': ['Meia-noite Rosa', 'Medianoche Rosa'],
  'Cobalt Stage': ['Azul Cobalto', 'Azul Cobalto'],
  'Vinyl Amber': ['Âmbar Vinil', 'Ámbar Vinilo'],
  'Aurora Mint': ['Menta Aurora', 'Menta Aurora'],
  'Velvet Synth': ['Roxo Veludo', 'Violeta Terciopelo'],
  'Mono Ink': ['Preto & Branco', 'Blanco y Negro'],
  'Ember Red': ['Brasa Vermelha', 'Brasa Roja'],
  'Auto BPM': ['Auto BPM', 'Auto BPM'],
  'Detecting...': ['Analisando...', 'Analizando...'],
  'Detected {bpm} BPM!': ['BPM detectado: {bpm}!', '¡BPM detectado: {bpm}!'],
  'Load a song first to auto-detect BPM': ['Escolha uma música primeiro para detectar o BPM', 'Elige una canción primero para detectar el BPM'],
  'Beat Mode': ['Modo da Batida', 'Modo del Ritmo'],
  'Smart Sync': ['Híbrido (BPM + Áudio)', 'Híbrido (BPM + Audio)'],
  'Steady BPM': ['BPM Fixo', 'BPM Fijo'],
  'Pure Audio': ['Só Áudio', 'Solo Audio'],
  'Sync Offset': ['Ajuste de Tempo', 'Ajuste de Tiempo'],
  'Quick BPM': ['BPM Rápido', 'BPM Rápido'],
  'Tap, type, slide, or auto-detect BPM to match the bounce.': ['Bata no ritmo, digite, deslize ou detecte o BPM automático.', 'Marca el ritmo, escribe, desliza o detecta el BPM automático.'],
  'Aurora': ['Aurora', 'Aurora'],
  'Dot Matrix': ['Matriz de Pontos', 'Matriz de Puntos'],
  'Dots': ['Pontos', 'Puntos'],
  'Sticks': ['Palitos', 'Palitos'],
  'Center Out': ['Centro para Fora', 'Centro Afuera'],
  'Orbit': ['Órbita', 'Órbita'],
  'Center Cover PNG': ['Capa no Centro (PNG)', 'Portada al Centro (PNG)'],
  'Remove Cover': ['Remover Capa', 'Quitar Portada'],
  'Beat Tilt': ['Inclinação na Batida', 'Inclinación al Ritmo'],
  'React To': ['Reagir ao', 'Reaccionar a'],
  'Bass / Beat': ['Grave / Batida', 'Grave / Ritmo'],
  'Mid / Vocals': ['Médio / Voz', 'Medio / Voz'],
  'High / Hats': ['Agudo / Pratos', 'Agudo / Platillos'],
  'Letter Spacing': ['Espaçamento Letras', 'Espacio de Letras'],
  'Glitch': ['Glitch', 'Glitch'],
  'VHS Tape': ['Fita VHS', 'Cinta VHS'],
  'Strobe Halo': ['Strobe Halo', 'Strobe Halo'],
  'Bloom': ['Brilho Bloom', 'Brillo Bloom'],
  'Retro Pixel': ['Pixel Retrô', 'Pixel Retro'],
  'Vintage Sepia': ['Sépia Retrô', 'Sepia Retro'],
  'Cyber Neon': ['Cyber Neon', 'Cyber Neon'],
  'Vector Shape': ['Forma Vetorial', 'Forma Vectorial'],
  'From Canvas': ['Da Tela', 'Del Lienzo'],
  'No drawing found on canvas': ['Nenhum desenho encontrado na tela', 'No se encontró dibujo en el lienzo'],
  'Canvas imported!': ['Desenho importado!', '¡Lienzo importado!'],
  'Audio loaded · {bpm} BPM': ['Áudio carregado · {bpm} BPM', 'Audio cargado · {bpm} BPM'],
  'Time (s)': ['Tempo (s)', 'Tiempo (s)'],
  'Warm Paper': ['Papel Quente', 'Papel Cálido'],
  'Accent Circle': ['Círculo de Destaque', 'Círculo de Acento'],
  'Ink Equalizer': ['Equalizador de Tinta', 'Ecualizador de Tinta'],
  'Subject Card': ['Cartão do Tema', 'Tarjeta del Sujeto'],
  'Editorial Title': ['Título Editorial', 'Título Editorial'],
  'Studio Charcoal': ['Carvão Estúdio', 'Carbón Estudio'],
  'Card Frame': ['Moldura de Cartão', 'Marco de Tarjeta'],
  'Cover Avatar': ['Avatar da Capa', 'Avatar de Portada'],
  'Voice Spectrum': ['Espectro de Voz', 'Espectro de Voz'],
  'Episode Title': ['Título do Episódio', 'Título del Episodio'],
  'Timer & Bar': ['Timer e Barra', 'Temporizador y Barra'],
  'Deep Charcoal': ['Carvão Profundo', 'Carbón Profundo'],
  'Minimal Ring': ['Anel Minimalista', 'Anillo Minimalista'],
  'Bottom Mirror': ['Espelho Inferior', 'Espejo Inferior'],
  'Track Title': ['Título da Faixa', 'Título de la Pista'],
  'Subtle Vignette': ['Vinheta Sutil', 'Viñeta Sutil'],
  'Aurora Sky': ['Céu Aurora', 'Cielo Aurora'],
  'Soft Bubbles': ['Bolhas Suaves', 'Burbujas Suaves'],
  'Silky Wave': ['Onda de Seda', 'Onda de Seda'],
  'Soft Halo': ['Halo Suave', 'Halo Suave'],
  'Aurora Title': ['Título Aurora', 'Título Aurora'],
  'Slate Rain': ['Chuva Ardósia', 'Lluvia Pizarra'],
  'Warm Lamp': ['Luminária Quente', 'Lámpara Cálida'],
  'Raindrops': ['Gotas de Chuva', 'Gotas de Lluvia'],
  'Quiet Wave': ['Onda Calma', 'Onda Tranquila'],
  'Lo-Fi Lyric': ['Letra Lo-Fi', 'Letra Lo-Fi'],
  'Cinema Vignette': ['Vinheta de Cinema', 'Viñeta de Cine'],
  'Checkers BG': ['Fundo Xadrez', 'Fondo Ajedrez'],
  'Rear Wave': ['Onda Traseira', 'Onda Trasera'],
  'Right Wall': ['Parede Direita', 'Pared Derecha'],
  'Character Left': ['Personagem à Esquerda', 'Personaje a la Izquierda'],
  'Character Right': ['Personagem à Direita', 'Personaje a la Derecha'],
  'Frame & Bar': ['Moldura e Barra', 'Marco y Barra'],
  'Sky Backdrop': ['Fundo de Céu', 'Fondo de Cielo'],
  'Outlined Bars': ['Barras com Contorno', 'Barras con Contorno'],
  'Right Character': ['Personagem Direito', 'Personaje Derecho'],
  'Song Logo': ['Logo da Música', 'Logo de la Canción'],
  'Zigzag Border': ['Borda Zigue-Zague', 'Borde Zigzag'],
  'Winter Sky': ['Céu de Inverno', 'Cielo de Invierno'],
  'Falling Snow': ['Neve Caindo', 'Nieve Cayendo'],
  'Left Character': ['Personagem Esquerdo', 'Personaje Izquierdo'],
  'Title Card': ['Cartão de Título', 'Tarjeta de Título'],
  'Molten Sky': ['Céu em Brasa', 'Cielo Fundido'],
  'Rising Embers': ['Brasas Subindo', 'Brasas Subiendo'],
  'Glitch Wave': ['Onda Glitch', 'Onda Glitch'],
  'Dual Side': ['Lado Duplo', 'Doble Lado'],
  'Boss Silhouette': ['Silhueta do Chefe', 'Silueta del Jefe'],
  'RGB Pulse': ['Pulso RGB', 'Pulso RGB'],
  'Cinema Frame': ['Quadro de Cinema', 'Marco de Cine'],
  'Floor Grid': ['Grade no Chão', 'Rejilla del Suelo'],
  'Horizon Sun': ['Sol no Horizonte', 'Sol en el Horizonte'],
  'Sky Stars': ['Estrelas no Céu', 'Estrellas en el Cielo'],
  'Horizon Wave': ['Onda do Horizonte', 'Onda del Horizonte'],
  'Sunset Title': ['Título Pôr do Sol', 'Título Atardecer'],
  'Dark Concrete': ['Concreto Escuro', 'Concreto Oscuro'],
  'Action Lines': ['Linhas de Ação', 'Líneas de Acción'],
  'Center Diamond': ['Losango Central', 'Rombo Central'],
  'Wave Ring': ['Anel de Onda', 'Anillo de Onda'],
  'Track Stamp': ['Carimbo da Faixa', 'Sello de la Pista'],
  'Letterbox': ['Barras de Cinema', 'Barras de Cine'],
  'Warm Backdrop': ['Fundo Quente', 'Fondo Cálido'],
  'Spotlight Beam': ['Feixe de Holofote', 'Haz de Foco'],
  'Gentle Wave': ['Onda Suave', 'Onda Suave'],
  'Main Lyric': ['Letra Principal', 'Letra Principal'],
  'Clean Bar': ['Barra Limpa', 'Barra Limpia'],
  'Split Tone': ['Tom Dividido', 'Tono Dividido'],
  'Left Circle': ['Círculo Esquerdo', 'Círculo Izquierdo'],
  'Right Circle': ['Círculo Direito', 'Círculo Derecho'],
  'Floor EQ': ['EQ de Chão', 'EQ de Suelo'],
  'Player 1': ['Jogador 1', 'Jugador 1'],
  'Player 2': ['Jogador 2', 'Jugador 2'],
  'VS Header': ['Título VS', 'Encabezado VS'],
  'Rounded Bar': ['Barra Arredondada', 'Barra Redondeada'],
  'Warm Studio': ['Estúdio Quente', 'Estudio Cálido'],
  'Warm Dust': ['Poeira Dourada', 'Polvo Cálido'],
  'Vinyl Disc': ['Disco de Vinil', 'Disco de Vinilo'],
  'Bottom EQ': ['EQ Inferior', 'EQ Inferior'],
  'Arena Dark': ['Arena Escura', 'Arena Oscura'],
  'Stage Beams': ['Feixes de Palco', 'Haces de Escenario'],
  'Club EQ': ['EQ de Pista', 'EQ de Club'],
  'Center Art': ['Arte Central', 'Arte Central'],
  'Deep Slate': ['Ardósia Profunda', 'Pizarra Profunda'],
  'EQ Arc': ['Arco EQ', 'Arco EQ'],
  'Bar': ['Barra', 'Barra'],
  'Studio Slate': ['Ardósia Estúdio', 'Pizarra Estudio'],
  'Pulse Rings': ['Anéis de Pulso', 'Anillos de Pulso'],
  'Dual Waves': ['Ondas Duplas', 'Ondas Dobles'],
  'Center Character': ['Personagem Central', 'Personaje Central'],
  'Vignette & Bar': ['Vinheta e Barra', 'Viñeta y Barra'],
  'Laser Beams': ['Feixes de Laser', 'Haces Láser'],
  'Mode': ['Modo', 'Modo'],
  'Switch timeline view': ['Alternar timeline', 'Cambiar línea de tiempo'],
  'Open project (.forgue)': ['Abrir projeto (.forgue)', 'Abrir proyecto (.forgue)'],
  'Save as (.forgue)...': ['Salvar como (.forgue)...', 'Guardar como (.forgue)...'],
  'Export...': ['Exportar...', 'Exportar...'],
  'Save / save as / export': ['Salvar / salvar como / exportar', 'Guardar / guardar como / exportar'],
  'Start creating': ['Comece a criar', 'Empieza a crear'],
  'Draw frame by frame or import transparent PNG pieces.': ['Desenhe quadro a quadro ou importe peças PNG transparentes.', 'Dibuja cuadro a cuadro o importa piezas PNG transparentes.'],
  'Loading theme...': ['Carregando tema...', 'Cargando tema...'],
  'Preparing brushes...': ['Preparando pincéis...', 'Preparando pinceles...'],
  'Building timeline...': ['Montando linha do tempo...', 'Preparando línea de tiempo...'],
  'Loading keyframes & camera...': ['Carregando keyframes e câmera...', 'Cargando keyframes y cámara...'],
  'Reading file...': ['Lendo arquivo...', 'Leyendo archivo...'],
  'Opening project...': ['Abrindo projeto...', 'Abriendo proyecto...'],
  'Decoding project...': ['Decodificando projeto...', 'Decodificando proyecto...'],
  'Loading parts...': ['Carregando peças...', 'Cargando piezas...'],
  'Building layers & timeline...': ['Montando camadas e timeline...', 'Preparando capas y timeline...'],
  'Preparing canvas...': ['Preparando tela...', 'Preparando lienzo...'],
  'Saving project...': ['Salvando projeto...', 'Guardando proyecto...'],
  'Loading projects...': ['Carregando projetos...', 'Cargando proyectos...'],
  'Ready': ['Pronto', 'Listo'],
  'Animated first': ['Animados primeiro', 'Animados primero'],
  'Custom curve graph': ['Gráfico de curva personalizada', 'Gráfico de curva personalizada'],
  'Animated GIF': ['GIF animado', 'GIF animado'],
  'WebM video': ['Vídeo WebM', 'Video WebM'],
  'Texture Atlas': ['Atlas de textura', 'Atlas de textura'],
  'Sprite Sheet (PNG + XML)': ['Sprite Sheet (PNG + XML)', 'Hoja de sprites (PNG + XML)'],
  'Single PNG with XML frame map. Repeated frames are reused.': ['PNG único com mapa XML de quadros. Quadros repetidos são reutilizados.', 'PNG único con mapa XML de cuadros. Los cuadros repetidos se reutilizan.'],
  'Shift all (X, Y)': ['Deslocar tudo (X, Y)', 'Desplazar todo (X, Y)'],
  'Split ranges like Idle, Walk, or Jump to organize and export animation clips.': ['Divida intervalos como Idle, Walk ou Jump para organizar e exportar clipes.', 'Divide rangos como Idle, Walk o Jump para organizar y exportar clips.'],
  'Controller support': ['Suporte a controle (Gamepad)', 'Soporte para mando (Gamepad)'],
  'Expand the app across the whole screen (great on TVs and desktop monitors)': ['Expande o app pela tela inteira (ótimo para TVs e monitores)', 'Expande la app a pantalla completa (ideal para TV y monitores)'],
  'Use a gamepad to move cursor, draw with R2 pressure, pan/zoom, and step frames (': ['Use um controle para mover o cursor, desenhar com pressão no R2, mover/zoom e avançar quadros (', 'Usa un mando para mover el cursor, dibujar con presión en R2, mover/zoom y avanzar cuadros ('],
  'None detected': ['Nenhum detectado', 'Ninguno detectado'],
  'Connected': ['Conectado', 'Conectado'],
  'Controller connected': ['Controle conectado', 'Mando conectado'],
  'Controller (Gamepad)': ['Controle (Gamepad)', 'Mando (Gamepad)'],
  'Move cursor / draw': ['Mover cursor / desenhar', 'Mover cursor / dibujar'],
  'Pan / scroll panels': ['Mover palco / rolar painéis', 'Mover lienzo / desplazar paneles'],
  'Zoom / rotate canvas': ['Zoom / girar tela', 'Zoom / girar lienzo'],
  'Layer up / down': ['Camada acima / abaixo', 'Capa arriba / abajo'],
  'Brush size − / +': ['Tamanho do pincel − / +', 'Tamaño del pincel − / +'],
  'New empty frame': ['Novo quadro vazio', 'Nuevo cuadro vacío'],
  'Close / onion skin': ['Fechar / papel vegetal', 'Cerrar / papel cebolla'],
  'Fit / Zen fullscreen': ['Ajustar / tela cheia Zen', 'Ajustar / pantalla completa Zen'],
  'Parts / Layers / Settings': ['Peças / Camadas / Configurações', 'Piezas / Capas / Ajustes'],
  'L-Stick / R2 (A)': ['Analógico Esq. / R2 (A)', 'Joystick Izq. / R2 (A)'],
  'R-Stick': ['Analógico Dir.', 'Joystick Der.'],
  'L2 + R-Stick': ['L2 + Analógico Dir.', 'L2 + Joystick Der.'],
  'D-Pad ← / →': ['Direcional ← / →', 'Cruceta ← / →'],
  'D-Pad ↑ / ↓': ['Direcional ↑ / ↓', 'Cruceta ↑ / ↓'],
  'L2 + D-Pad ↓ / ↑': ['L2 + Direcional ↓ / ↑', 'L2 + Cruceta ↓ / ↑'],
  'Select / L2+Select / Start': ['Select / L2+Select / Start', 'Select / L2+Select / Start'],
  'Uploaded files play offline with no ads. External platform links may show ads.': ['Arquivos enviados tocam offline sem anúncios. Links externos podem exibir anúncios.', 'Los archivos subidos se reproducen sin conexión ni anuncios. Los enlaces externos pueden mostrar anuncios.'],
  'Classic menu': ['Menu clássico', 'Menú clásico'],
  'Project settings (size and FPS)': ['Configurações do projeto (tamanho e FPS)', 'Ajustes del proyecto (tamaño y FPS)'],
  'Onion skin (O) · hold or right-click to adjust': ['Papel vegetal (O) · segure ou clique direito para ajustar', 'Papel cebolla (O) · mantén o clic derecho para ajustar'],
  'Copy layer pose': ['Copiar pose da camada', 'Copiar pose de capa'],
  'Paste layer pose': ['Colar pose da camada', 'Pegar pose de capa'],
  'Undo (Ctrl+Z · 2-finger tap)': ['Desfazer (Ctrl+Z · toque 2 dedos)', 'Deshacer (Ctrl+Z · toque 2 dedos)'],
  'Redo (Ctrl+Y · 3-finger tap)': ['Refazer (Ctrl+Y · toque 3 dedos)', 'Rehacer (Ctrl+Y · toque 3 dedos)'],
  'Settings & themes': ['Configurações e temas', 'Ajustes y temas'],
  'Export animation (Ctrl+E)': ['Exportar animação (Ctrl+E)', 'Exportar animación (Ctrl+E)'],
  'Selected layer bar': ['Barra da camada selecionada', 'Barra de capa seleccionada'],
  'Back to timeline': ['Voltar à timeline', 'Volver a la línea de tiempo'],
  'Link parent layer': ['Vincular camada pai', 'Vincular capa padre'],
  'Close parts': ['Fechar peças', 'Cerrar piezas'],
  'Search parts': ['Buscar peças', 'Buscar piezas'],
  'Switch grid or list view': ['Alternar grade ou lista', 'Cambiar vista de cuadrícula o lista'],
  'Switch view': ['Alternar visualização', 'Cambiar vista'],
  'Select multiple parts': ['Selecionar várias peças', 'Seleccionar varias piezas'],
  'Sort parts': ['Ordenar peças', 'Ordenar piezas'],
  'Import multiple PNGs as an animated symbol': ['Importar vários PNGs como símbolo animado', 'Importar varios PNG como símbolo animado'],
  'Create a folder to organize parts': ['Criar uma pasta para organizar peças', 'Crear una carpeta para organizar piezas'],
  'Animation tools': ['Ferramentas de animação', 'Herramientas de animación'],
  'Move, rotate, and resize (V)': ['Mover, girar e redimensionar (V)', 'Mover, rotar y escalar (V)'],
  'Skew (K)': ['Inclinar (K)', 'Sesgar (K)'],
  'Perspective (P)': ['Perspectiva (P)', 'Perspectiva (P)'],
  'Lasso or box select': ['Seleção em laço ou caixa', 'Selección por lazo o caja'],
  'Brush (B · tap again for presets)': ['Pincel (B · toque de novo para predefinições)', 'Pincel (B · toca de nuevo para ajustes)'],
  'Eraser (tap again for presets)': ['Borracha (toque de novo para predefinições)', 'Borrador (toca de nuevo para ajustes)'],
  'Special pen': ['Caneta especial', 'Lápiz especial'],
  'Special pen (Liquify, Lasso fill/erase, Clone, Gradient)': ['Caneta especial (Liquefazer, Laço preencher/apagar, Clonar, Degradê)', 'Lápiz especial (Licuar, Lazo rellenar/borrar, Clonar, Degradado)'],
  'Shapes (line, rect, ellipse)': ['Formas (linha, retângulo, elipse)', 'Formas (línea, rectángulo, elipse)'],
  'Eyedropper (I)': ['Conta-gotas (I)', 'Cuentagotas (I)'],
  'Quick drawing controls': ['Controles rápidos de desenho', 'Controles rápidos de dibujo'],
  'Brush color': ['Cor do pincel', 'Color del pincel'],
  'Brush presets and size': ['Predefinições e tamanho do pincel', 'Preajustes y tamaño del pincel'],
  'Swap brush and eraser': ['Alternar pincel e borracha', 'Alternar pincel y borrador'],
  'Swap brush and eraser (X)': ['Alternar pincel e borracha (X)', 'Alternar pincel y borrador (X)'],
  'Symmetry guide': ['Guia de simetria', 'Guía de simetría'],
  'Mirror canvas view': ['Espelhar visualização da tela', 'Reflejar vista del lienzo'],
  'Brush quick settings': ['Configurações rápidas do pincel', 'Ajustes rápidos del pincel'],
  'Tool options': ['Opções da ferramenta', 'Opciones de herramienta'],
  'Pixel selection': ['Seleção de pixels', 'Selección de píxeles'],
  'Symbol editor': ['Editor de símbolo', 'Editor de símbolo'],
  'Move frame backward': ['Mover quadro para trás', 'Mover cuadro atrás'],
  'Move frame forward': ['Mover quadro para frente', 'Mover cuadro adelante'],
  'Insert another part here': ['Inserir outra peça aqui', 'Insertar otra pieza aquí'],
  'Camera controls': ['Controles da câmera', 'Controles de cámara'],
  'Selected part actions': ['Ações da peça selecionada', 'Acciones de la pieza seleccionada'],
  'Flip horizontal': ['Espelhar horizontal', 'Voltear horizontal'],
  'Flip vertical': ['Espelhar vertical', 'Voltear vertical'],
  'Layer adjustments': ['Ajustes da camada', 'Ajustes de capa'],
  'Adjust & effects (T)': ['Ajustes e efeitos (T)', 'Ajustes y efectos (T)'],
  'Unlock layer': ['Desbloquear camada', 'Desbloquear capa'],
  'Zoom out (−)': ['Diminuir zoom (−)', 'Alejar zoom (−)'],
  'Reset to 100%': ['Redefinir para 100%', 'Restablecer al 100%'],
  'Zoom in (+)': ['Aumentar zoom (+)', 'Acercar zoom (+)'],
  'Fit to screen (0)': ['Ajustar à tela (0)', 'Ajustar a pantalla (0)'],
  'Vector shape controls': ['Controles de forma vetorial', 'Controles de forma vectorial'],
  'Undo point': ['Desfazer ponto', 'Deshacer punto'],
  'Layers and adjustments': ['Camadas e ajustes', 'Capas y ajustes'],
  'Close layers': ['Fechar camadas', 'Cerrar capas'],
  'Tap to rename': ['Toque para renomear', 'Toca para renombrar'],
  'Hide/show (hold for whole layer)': ['Ocultar/mostrar (segure para camada inteira)', 'Ocultar/mostrar (mantén para toda la capa)'],
  'Lock or unlock': ['Bloquear ou desbloquear', 'Bloquear o desbloquear'],
  'Lock layer': ['Bloquear camada', 'Bloquear capa'],
  'Close panel': ['Fechar painel', 'Cerrar panel'],
  'Import PNG or pick from Parts': ['Importar PNG ou escolher de Peças', 'Importar PNG o elegir de Piezas'],
  'Layer actions': ['Ações da camada', 'Acciones de capa'],
  'Adjust & transform': ['Ajustar e transformar', 'Ajustar y transformar'],
  'Clip to layer below': ['Recortar na camada abaixo', 'Recortar a la capa inferior'],
  'Alpha lock (/)': ['Bloqueio alfa (/)', 'Bloqueo alfa (/)'],
  'Decrease opacity': ['Diminuir opacidade', 'Reducir opacidad'],
  'Layer opacity': ['Opacidade da camada', 'Opacidad de capa'],
  'Increase opacity': ['Aumentar opacidade', 'Aumentar opacidad'],
  'Reset position, rotation, and pivot': ['Redefinir posição, rotação e pivô', 'Restablecer posición, rotación y pivote'],
  'Tween to next frame': ['Interpolar até o próximo quadro', 'Interpolar al siguiente cuadro'],
  'Resize timeline height': ['Redimensionar altura da timeline', 'Cambiar altura de línea de tiempo'],
  'Drag to resize': ['Arraste para redimensionar', 'Arrastra para redimensionar'],
  'Parts / Symbols (Tab)': ['Peças / Símbolos (Tab)', 'Piezas / Símbolos (Tab)'],
  'Audio editor (A)': ['Editor de áudio (A)', 'Editor de audio (A)'],
  'Speed (FPS)': ['Velocidade (FPS)', 'Velocidad (FPS)'],
  'Previous frame': ['Quadro anterior', 'Cuadro anterior'],
  'Previous frame (←)': ['Quadro anterior (←)', 'Cuadro anterior (←)'],
  'Play or pause': ['Reproduzir ou pausar', 'Reproducir o pausar'],
  'Play on stage (Space)': ['Reproduzir no palco (Espaço)', 'Reproducir en escenario (Espacio)'],
  'Next frame': ['Próximo quadro', 'Siguiente cuadro'],
  'Next frame (→)': ['Próximo quadro (→)', 'Siguiente cuadro (→)'],
  'New empty frame (E)': ['Novo quadro vazio (E)', 'Nuevo cuadro vacío (E)'],
  'Toggle keyframe (F6)': ['Alternar quadro-chave (F6)', 'Alternar fotograma clave (F6)'],
  'Add shape or element': ['Adicionar forma ou elemento', 'Añadir forma o elemento'],
  'Toggle loop range': ['Alternar intervalo de loop', 'Alternar rango de bucle'],
  'Move key backward': ['Mover chave para trás', 'Mover clave atrás'],
  'Move key forward': ['Mover chave para frente', 'Mover clave adelante'],
  'Adjust frame duration': ['Ajustar duração do quadro', 'Ajustar duración del cuadro'],
  'Shorter hold': ['Duração menor', 'Menor duración'],
  'Longer hold': ['Duração maior', 'Mayor duración'],
  'Window preview': ['Prévia em janela', 'Vista previa en ventana'],
  'Window preview with camera': ['Prévia em janela com câmera', 'Vista previa con cámara'],
  'Group frames into animations (G)': ['Agrupar quadros em animações (G)', 'Agrupar cuadros en animaciones (G)'],
  'Switch between frames and layers': ['Alternar entre quadros e camadas', 'Cambiar entre cuadros y capas'],
  'Collapse or expand timeline': ['Recolher ou expandir timeline', 'Contraer o expandir línea de tiempo'],
  'Layers (L)': ['Camadas (L)', 'Capas (L)'],
  'Keyframe timeline': ['Timeline de quadros-chave', 'Línea de fotogramas clave'],
  'Previous tint': ['Tom anterior', 'Tinte anterior'],
  'Next tint': ['Próximo tom', 'Siguiente tinte'],
  'Name your animation': ['Dê um nome à sua animação', 'Nombra tu animación'],
  'Background options': ['Opções de fundo', 'Opciones de fondo'],
  'Preset backgrounds': ['Fundos predefinidos', 'Fondos predefinidos'],
  'Pick color': ['Escolher cor', 'Elegir color'],
  'Image from device': ['Imagem do dispositivo', 'Imagen del dispositivo'],
  'Toggle transparent background': ['Alternar fundo transparente', 'Alternar fondo transparente'],
  'Aspect ratio presets': ['Proporções predefinidas', 'Proporciones predefinidas'],
  'Swap width and height': ['Trocar largura e altura', 'Intercambiar ancho y alto'],
  'Swap orientation': ['Inverter orientação', 'Cambiar orientación'],
  'Lock aspect ratio': ['Travar proporção', 'Bloquear proporción'],
  'Frame rate timing preview': ['Prévia de ritmo de quadros', 'Vista previa de velocidad'],
  'Select FPS': ['Selecionar FPS', 'Seleccionar FPS'],
  'Confirm color': ['Confirmar cor', 'Confirmar color'],
  'Selected color': ['Cor selecionada', 'Color seleccionado'],
  'Hex code': ['Código Hex', 'Código Hex'],
  'Color wheel': ['Roda de cores', 'Rueda de color'],
  'Background color': ['Cor de fundo', 'Color de fondo'],
  'Hex color': ['Cor Hex', 'Color Hex'],
  'Folder name': ['Nome da pasta', 'Nombre de carpeta'],
  'Home — Projects and Movies': ['Início — Projetos e Filmes', 'Inicio — Proyectos y Películas'],
  'Search': ['Buscar', 'Buscar'],
  'Clear search': ['Limpar busca', 'Borrar búsqueda'],
  'View and sort options': ['Opções de visualização e ordenação', 'Opciones de vista y orden'],
  'Sort and view': ['Ordenar e visualizar', 'Ordenar y ver'],
  'Main navigation': ['Navegação principal', 'Navegación principal'],
  'Create new project': ['Criar novo projeto', 'Crear nuevo proyecto'],
  'Preview export': ['Prévia da exportação', 'Vista previa de exportación'],
  'Seek': ['Avançar/voltar', 'Desplazar'],
  'Paste YouTube, Spotify, SoundCloud, Vimeo, or audio link': ['Cole link do YouTube, Spotify, SoundCloud, Vimeo ou áudio', 'Pega enlace de YouTube, Spotify, SoundCloud, Vimeo o audio'],
  'Brush studio': ['Estúdio de pincéis', 'Estudio de pinceles'],
  'Paint bucket': ['Balde de tinta', 'Bote de pintura'],
  'Add text': ['Adicionar texto', 'Añadir texto'],
  'Font type': ['Tipo de fonte', 'Tipo de fuente'],
  'Add to stage': ['Adicionar ao palco', 'Añadir al escenario'],
  'Add an Animated Background as a real layer — combine GIFs, moving images or gradients with rain, snow, stars & lighting, and move/scale it anywhere.': ['Adicione um Fundo Animado como camada real — combine GIFs, imagens ou degradês com chuva, neve, estrelas e luz, e mova/redimensione onde quiser.', 'Añade un Fondo Animado como capa real — combina GIFs, imágenes o degradados con lluvia, nieve, estrellas y luz, y muévelo o escálalo libremente.'],
  'Floating drift': ['Deriva flutuante', 'Deriva flotante'],
  'Zoom pulse': ['Pulso de zoom', 'Pulso de zoom'],
  'Gentle sway': ['Balanço suave', 'Balanceo suave'],
  'Slow spin': ['Giro lento', 'Giro lento'],
  'Static / GIF': ['Estático / GIF', 'Estático / GIF'],
  'Starfield Warp': ['Campo estelar Warp', 'Campo estelar Warp'],
  'Floating Bokeh': ['Bokeh flutuante', 'Bokeh flotante'],
  'Synthwave Grid': ['Grade Synthwave', 'Cuadrícula Synthwave'],
  'Change animated GIF': ['Trocar GIF animado', 'Cambiar GIF animado'],
  'Scale': ['Escala', 'Escala'],
  'Change image': ['Trocar imagem', 'Cambiar imagen'],
  'Direction': ['Direção', 'Dirección'],
  'Choose an overlay effect to combine rain, snow, stars, clouds, bokeh, or grid on top of your backdrop.': ['Escolha um efeito para combinar chuva, neve, estrelas, nuvens, bokeh ou grade sobre o fundo.', 'Elige un efecto para combinar lluvia, nieve, estrellas, nubes, bokeh o cuadrícula sobre el fondo.'],
  'Animated GIF background loaded': ['Fundo GIF animado carregado', 'Fondo GIF animado cargado'],
  'Background image updated': ['Imagem de fundo atualizada', 'Imagen de fondo actualizada'],
  'Reset transform': ['Redefinir transformação', 'Restablecer transformación'],
  'Tap to hide · hold for whole layer': ['Toque para ocultar · segure para toda a camada', 'Toca para ocultar · mantén para toda la capa'],
  'Tap + above to draw, import a PNG, or add a folder.': ['Toque em + acima para desenhar, importar PNG ou criar uma pasta.', 'Toca + arriba para dibujar, importar PNG o añadir una carpeta.'],
  'Delete folder': ['Excluir pasta', 'Eliminar carpeta'],
  'Recording': ['Gravando', 'Grabando'],
  'Close audio editor': ['Fechar editor de áudio', 'Cerrar editor de audio'],
  'Mute all': ['Silenciar tudo', 'Silenciar todo'],
  'Record audio': ['Gravar áudio', 'Grabar audio'],
  'Record microphone': ['Gravar microfone', 'Grabar micrófono'],
  'Add audio': ['Adicionar áudio', 'Añadir audio'],
  'Mute track': ['Silenciar faixa', 'Silenciar pista'],
  'Lock track': ['Travar faixa', 'Bloquear pista'],
  'Add track': ['Adicionar faixa', 'Añadir pista'],
  'Animation end': ['Fim da animação', 'Fin de animación'],
  'Vol': ['Vol', 'Vol'],
  'steps': ['passos', 'pasos'],
  'Flip curve': ['Inverter curva', 'Invertir curva'],
  'Apply curve': ['Aplicar curva', 'Aplicar curva'],
  'Curve copied': ['Curva copiada', 'Curva copiada'],
  'Tension': ['Tensão', 'Tensión'],
  'End (hold)': ['Fim (pausa)', 'Fin (espera)'],
  'Start': ['Início', 'Inicio'],
  'Both': ['Ambos', 'Ambos'],
  'Part': ['Peça', 'Pieza'],
  'Exported': ['Exportado', 'Exportado'],
  'Imported': ['Importado', 'Importado'],
  'Favorite': ['Favorito', 'Favorito'],
  'Type text...': ['Digite o texto...', 'Escribe el texto...'],
  '− Sub': ['− Sub', '− Sub'],
  'Tolerance': ['Tolerância', 'Tolerancia'],
  'Start color': ['Cor inicial', 'Color inicial'],
  'Swap': ['Trocar', 'Intercambiar'],
  'End color': ['Cor final', 'Color final'],
  'Line': ['Linha', 'Línea'],
  'Decrease': ['Diminuir', 'Reducir'],
  'Increase': ['Aumentar', 'Aumentar'],
  'Fade shape': ['Suavizar forma', 'Desvanecer forma'],
  'Brush pattern': ['Padrão do pincel', 'Patrón del pincel'],
  'Custom PNG': ['PNG personalizado', 'PNG personalizado'],
  'Brush type': ['Tipo de pincel', 'Tipo de pincel'],
  'Stroke blend': ['Mesclagem do traço', 'Mezcla del trazo'],
  'Stabilizer method': ['Método de estabilização', 'Método estabilizador'],
  'Real time': ['Tempo real', 'Tiempo real'],
  'Rope': ['Corda', 'Cuerda'],
  'Save as custom': ['Salvar como personalizado', 'Guardar personalizado'],
  'Reset brush': ['Redefinir pincel', 'Restablecer pincel'],
  'Customize': ['Personalizar', 'Personalizar'],
  'No brushes yet. Customize any brush and tap Save as custom.': ['Nenhum pincel salvo. Personalize um pincel e toque em Salvar personalizado.', 'Aún no hay pinceles. Personaliza uno y toca Guardar personalizado.'],
  'Search brushes...': ['Buscar pincéis...', 'Buscar pinceles...'],
  'Flattened': ['Achatado', 'Acoplado'],
  'Create or import a layer first': ['Crie ou importe uma camada primeiro', 'Crea o importa una capa primero'],
  'Layer is empty': ['A camada está vazia', 'La capa está vacía'],
  'No matching effects': ['Nenhum efeito correspondente', 'Sin efectos coincidentes'],
  'No effects added yet': ['Nenhum efeito adicionado', 'Sin efectos añadidos'],
  'Toggle effect': ['Alternar efeito', 'Alternar efecto'],
  'Max 12 effects per layer': ['Máximo de 12 efeitos por camada', 'Máximo 12 efectos por capa'],
  'Resize timeline': ['Redimensionar timeline', 'Redimensionar línea de tiempo'],
  'Select a layer or animation group first': ['Selecione uma camada ou grupo primeiro', 'Selecciona una capa o grupo primero'],
  'Copied': ['Copiado', 'Copiado'],
  'Empty Group': ['Grupo vazio', 'Grupo vacío'],
  'Drag points on canvas or here': ['Arraste os pontos na tela ou aqui', 'Arrastra los puntos en el lienzo o aquí'],
  'Microphone not available in this browser': ['Microfone indisponível neste navegador', 'Micrófono no disponible en este navegador'],
  'Could not access microphone': ['Não foi possível acessar o microfone', 'No se pudo acceder al micrófono'],
  'Add a PNG Character as a real layer on your stage — upload Idle / Talking / Blinking PNGs and move or resize it right on canvas.': ['Adicione um Personagem PNG como camada real — envie PNGs de Parado / Falando / Piscando e posicione direto na tela.', 'Añade un Personaje PNG como capa real — sube PNGs en Reposo / Hablando / Parpadeando y muévelo en el lienzo.'],
  'Auto (Idle / Talk / Blink)': ['Automático (Parado / Fala / Pisca)', 'Automático (Reposo / Habla / Parpadeo)'],
  'Add unlimited angry, happy, shocked, or singing poses and switch them on any frame.': ['Adicione poses ilimitadas (bravo, feliz, surpreso, cantando) e troque em qualquer quadro.', 'Añade poses ilimitadas (enfadado, feliz, sorprendido, cantando) y cámbialas en cualquier cuadro.'],
  '+ Cue F{f}': ['+ Troca Q{f}', '+ Cambio F{f}'],
  'Pose': ['Pose', 'Pose'],
  'Project file is too large (max 80 MB)': ['Arquivo do projeto muito grande (máx. 80 MB)', 'Archivo demasiado grande (máx. 80 MB)'],
  'Brush file is too large (max 8 MB)': ['Arquivo do pincel muito grande (máx. 8 MB)', 'Archivo de pincel demasiado grande (máx. 8 MB)'],
  'Browser downloads (tap to pick folder)': ['Downloads do navegador (toque para escolher pasta)', 'Descargas del navegador (toca para elegir carpeta)'],
  'Saved!': ['Salvo!', '¡Guardado!'],
  'Audio added': ['Áudio adicionado', 'Audio añadido'],
  'Replaced keeping settings': ['Substituído mantendo ajustes', 'Reemplazado conservando ajustes'],
  'Perf Mode': ['Modo Desempenho', 'Modo Rendimiento'],
  'Distribute': ['Distribuir', 'Distribuir'],
  'Add Group': ['Novo grupo', 'Añadir grupo'],
  'Add Marker': ['Novo marcador', 'Añadir marcador'],
  'Snap': ['Imã', 'Ajuste'],
  'Timeline zoom': ['Zoom da timeline', 'Zoom de línea de tiempo'],
  'Scenery': ['Cenário', 'Escenario'],
  'Color 3': ['Cor 3', 'Color 3'],
  'Upload BG': ['Enviar fundo', 'Subir fondo'],
  'Atmosphere FX': ['Efeitos de clima', 'Efectos de atmósfera'],
  'FX Color': ['Cor do efeito', 'Color de efecto'],
  'No drawing on canvas': ['Sem desenho na tela', 'Sin dibujo en el lienzo'],
  'Add Text': ['Adicionar texto', 'Añadir texto'],
  'Add Shape': ['Adicionar forma', 'Añadir forma'],
  'Select a layer to edit': ['Selecione uma camada para editar', 'Selecciona una capa para editar'],
  'New Composition': ['Nova composição', 'Nueva composición'],
  'Master Mix': ['Mixagem principal', 'Mezcla principal'],
  'Audio Source': ['Fonte de áudio', 'Fuente de audio'],
  'Mask Layer': ['Camada máscara', 'Capa máscara'],
  'Layer Color': ['Cor da camada', 'Color de capa'],
  'Parent Group': ['Grupo pai', 'Grupo padre'],
  'Layer Stack': ['Pilha de camadas', 'Pila de capas'],
  'Global FX': ['Efeitos globais', 'Efectos globales'],
  'Add Effect': ['Adicionar efeito', 'Añadir efecto'],
  'Replace Mode': ['Modo substituir', 'Modo reemplazar'],
  'Exit Replace': ['Sair da substituição', 'Salir de reemplazo'],
  'Add Image / PNG': ['Adicionar Imagem / PNG', 'Añadir Imagen / PNG'],
  'Add Particles': ['Adicionar partículas', 'Añadir partículas'],
  'Add Background': ['Adicionar fundo', 'Añadir fondo'],
  'Search fonts...': ['Buscar fontes...', 'Buscar fuentes...'],
  'Import Font': ['Importar fonte', 'Importar fuente'],
  'No global effects': ['Sem efeitos globais', 'Sin efectos globales'],
  'Master FX': ['Efeitos globais', 'Efectos globales'],
  'Add Mapping': ['Adicionar mapeamento', 'Añadir mapeo'],
  'Audio Mapping': ['Mapeamento de áudio', 'Mapeo de audio'],
  'Markers': ['Marcadores', 'Marcadores'],
  'Tempo': ['Ritmo (BPM)', 'Tempo'],
  'Offset': ['Deslocamento', 'Desfase'],
  'No audio tracks': ['Sem faixas de áudio', 'Sin pistas de audio'],
  'Export Studio': ['Estúdio de exportação', 'Estudio de exportación'],
  'Frame (PNG)': ['Quadro (PNG)', 'Cuadro (PNG)'],
  'Range': ['Intervalo', 'Rango'],
  'Audio Bitrate': ['Taxa de áudio', 'Bitrate de audio'],
  'Start Export': ['Iniciar exportação', 'Iniciar exportación'],
  'Rendering': ['Renderizando', 'Renderizando'],
  'Mixing Audio': ['Mixando áudio', 'Mezclando audio'],
  'Elapsed': ['Decorrido', 'Transcurrido'],
  'Remaining': ['Restante', 'Restante'],
  'Recovered unsaved session': ['Sessão não salva recuperada', 'Sesión sin guardar recuperada'],
  'Play / pause': ['Reproduzir / pausar', 'Reproducir / pausar'],
  'Undo / redo': ['Desfazer / refazer', 'Deshacer / rehacer'],
  'Undo / redo / zen': ['Desfazer / refazer / zen', 'Deshacer / rehacer / zen'],
  'Quick actions (touch)': ['Ações rápidas (toque)', 'Acciones rápidas (toque)'],
  'Rotate canvas (touch)': ['Girar tela (toque)', 'Girar lienzo (toque)'],
  'Fit / 200% zoom': ['Ajustar / zoom 200%', 'Ajustar / zoom 200%'],
  'Move / transform': ['Mover / transformar', 'Mover / transformar'],
  'Rotate / skew / persp.': ['Girar / inclinar / persp.', 'Rotar / sesgar / persp.'],
  'Move pivot / center': ['Mover pivô / centro', 'Mover pivote / centro'],
  'Brush / swap eraser': ['Pincel / alternar borracha', 'Pincel / alternar borrador'],
  'Toggle alpha lock': ['Alternar bloqueio alfa', 'Alternar bloqueo alfa'],
  'Eyedropper': ['Conta-gotas', 'Cuentagotas'],
  'Audio editor': ['Editor de áudio', 'Editor de audio'],
  'Previous / next frame': ['Quadro anterior / próximo', 'Cuadro anterior / siguiente'],
  'Add / remove hold': ['Adicionar / remover espera', 'Añadir / quitar espera'],
  'Insert / clear keyframe': ['Inserir / limpar quadro-chave', 'Insertar / borrar clave'],
  'Blank keyframe': ['Quadro-chave vazio', 'Fotograma clave vacío'],
  'New / empty frame': ['Novo / quadro vazio', 'Nuevo / cuadro vacío'],
  'Duplicate layer': ['Duplicar camada', 'Duplicar capa'],
  'Delete frame': ['Excluir quadro', 'Eliminar cuadro'],
  'Grid': ['Grade', 'Cuadrícula'],
  'Music playlist': ['Lista de músicas', 'Lista de música'],
  'Zoom + / − / fit': ['Zoom + / − / ajustar', 'Zoom + / − / ajustar'],
  'Open / close parts': ['Abrir / fechar peças', 'Abrir / cerrar piezas'],
  'Open layers / adjust': ['Abrir camadas / ajustes', 'Abrir capas / ajustes'],
  'Save / export': ['Salvar / exportar', 'Guardar / exportar'],
  'Paste image': ['Colar imagem', 'Pegar imagen'],
  'Space / Enter': ['Espaço / Enter', 'Espacio / Enter'],
  '2 / 3 / 4 fingers': ['2 / 3 / 4 dedos', '2 / 3 / 4 dedos'],
  '3-finger swipe ↓': ['Deslizar 3 dedos ↓', 'Deslizar 3 dedos ↓'],
  '2-finger twist': ['Girar com 2 dedos', 'Girar con 2 dedos'],
  '2× tap empty': ['Toque duplo no vazio', 'Doble toque vacío'],
  'Drag ○ / 2× ○': ['Arrastar ○ / 2× ○', 'Arrastrar ○ / 2× ○'],
  '← → or , .': ['← → ou , .', '← → o , .'],
  'Brush (B · tap again for presets)': ['Pincel (B · toque de novo para predefinições)', 'Pincel (B · toca de nuevo para ajustes)'],
  'Create': ['Criar', 'Crear'],
  'Import': ['Importar', 'Importar'],
  'Restore': ['Restaurar', 'Restaurar'],
  'Discard': ['Descartar', 'Descartar'],
  'Original position': ['Posição original', 'Posición original'],
  'Custom': ['Personalizado', 'Personalizado'],
};
var SUP_LANGS = new Set(['en', 'pt', 'es', 'fr', 'de', 'it', 'ja', 'zh']);
function normLang(l) {
  return (l === 'en' || l === 'pt' || l === 'es' || l === 'fr' || l === 'de' || l === 'it' || l === 'ja' || l === 'zh') ? l : 'en';
}
var LANG = normLang(cfg.lang);
window.LANG = LANG;
function tr(key, vars) {
  const s = String(key == null ? '' : key);
  let out = s;
  const curLang = normLang(typeof LANG !== 'undefined' && LANG ? LANG : (typeof cfg !== 'undefined' && cfg ? cfg.lang : 'en'));
  if (curLang !== 'en') {
    const trimmed = s.trim();
    const norm = trimmed.includes('\n') || trimmed.includes('  ') ? trimmed.replace(/\s+/g, ' ') : trimmed;
    const trMap = typeof TR !== 'undefined' ? TR : null;
    if ((curLang === 'pt' || curLang === 'es') && trMap) {
      const row = trMap[s] || trMap[trimmed] || trMap[norm];
      if (row) {
        const rep = curLang === 'pt' ? row[0] : row[1];
        if (rep) out = trMap[s] ? rep : s.replace(trimmed, rep);
      }
    } else if (window.__SMM_TR_EXTRA && window.__SMM_TR_EXTRA[curLang]) {
      const map = window.__SMM_TR_EXTRA[curLang];
      const rep = map[s] || map[trimmed] || map[norm];
      if (rep) out = map[s] ? rep : s.replace(trimmed, rep);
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
const TR_SKIP_RE = /^[\d\s.%×÷+\-:/°()·#,]+$/;
function trNode(n) {
  if (!n) return;
  if (n.nodeType === 3) {
    const raw = origText.has(n) ? origText.get(n) : n.nodeValue;
    if (!raw || raw.length > 600 || TR_SKIP_RE.test(raw)) return;
    if (!origText.has(n)) origText.set(n, raw);
    const v = LANG === 'en' ? raw : tr(raw);
    if (n.nodeValue !== v) n.nodeValue = v;
  } else if (n.nodeType === 1) {
    const tag = n.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'SVG' || tag === 'IFRAME' || tag === 'CANVAS' || n.namespaceURI === 'http://www.w3.org/2000/svg' || (n.hasAttribute && n.hasAttribute('data-notr'))) return;
    let map = origAttr.get(n);
    for (let i = 0; i < TR_ATTRS.length; i++) {
      const a = TR_ATTRS[i];
      if (!n.hasAttribute(a)) continue;
      if (!map) { map = {}; origAttr.set(n, map); }
      if (!(a in map)) map[a] = n.getAttribute(a) || '';
      const o = map[a];
      const v = LANG === 'en' ? o : tr(o);
      if (n.getAttribute(a) !== v) n.setAttribute(a, v);
    }
    if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
      for (let c = n.firstChild; c; c = c.nextSibling) trNode(c);
    }
  }
}
function setLang(l) {
  if (l) cfg.lang = normLang(l);
  LANG = normLang(cfg.lang);
  window.LANG = LANG;
  document.documentElement.lang = LANG === 'pt' ? 'pt-BR' : (LANG === 'zh' ? 'zh-CN' : LANG);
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
if ($('#set-lang')) $('#set-lang').onchange = e => setLang(e.target.value);
$$('[data-lg]').forEach(b => { b.onclick = () => setLang(b.dataset.lg); });
new MutationObserver(ms => {
  if (LANG === 'en') return;
  for (let i = 0; i < ms.length; i++) {
    const t = ms[i].target;
    if (t && t.nodeType === 1) {
      if (t.namespaceURI === 'http://www.w3.org/2000/svg') continue;
      if (t.closest && t.closest('[data-notr]')) continue;
    }
    const added = ms[i].addedNodes;
    for (let j = 0; j < added.length; j++) trNode(added[j]);
  }
}).observe(document.body, { childList: true, subtree: true });

// Initial panel state & boot (keep canvas wide open on smaller screens)
symOpen = innerWidth >= 1280;
inspOpen = false;
renderIcons();
applyCfg();
if (cfg.lang && cfg.lang !== 'en') {
  LANG = normLang(cfg.lang);
  window.LANG = LANG;
  document.documentElement.lang = LANG === 'pt' ? 'pt-BR' : (LANG === 'zh' ? 'zh-CN' : LANG);
  renderMenuBar();
  renderFxPresets();
  renderTweenPresets();
  trNode(document.body);
  syncCfg();
}
syncPanels();
fit();
sg();
ui();

// Boot intro splash (#tf-intro) — waits until scripts, fonts, hub DB & images are truly ready
(() => {
  const intro = document.getElementById('tf-intro');
  if (!intro) return;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    intro.remove();
    return;
  }

  let done = false;
  const dismissIntro = () => {
    if (done) return;
    done = true;
    document.removeEventListener('keydown', onKey, true);
    TFDoor.setProgress(intro, 1, 'Ready', 'app.js');
    intro.classList.add('is-exit');
    TFDoor.playSfx('open', !!cfg.perfMode);
    const finish = () => { if (intro.parentNode) intro.remove(); };
    const doorEl = intro.querySelector('.tfi-door');
    if (doorEl) {
      doorEl.addEventListener('animationend', e => {
        if (e.target === doorEl && e.animationName === 'tfiDoorBoingUp') finish();
      });
    }
    setTimeout(finish, cfg.perfMode ? 260 : 510);
  };
  const onKey = (e) => {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') dismissIntro();
  };
  intro.addEventListener('pointerdown', dismissIntro, { passive: true });
  intro.addEventListener('click', dismissIntro, { passive: true });
  document.addEventListener('keydown', onKey, true);

  (async () => {
    let p = 0.14;
    const bump = (val, lbl, file) => {
      if (done) return;
      if (val > p) p = val;
      TFDoor.setProgress(intro, p, lbl, file);
    };
    bump(0.18, 'Loading theme...', 'base.css');

    // Run load, fonts & DB read concurrently instead of sequentially
    const pLoad = TFDoor.waitLoad(2500).then(() => bump(0.42, 'Preparing brushes...', 'fonts · icons'));
    const pFonts = TFDoor.waitFonts(800).then(() => bump(0.62, 'Loading projects...', 'hub.db'));
    const pBoot = (async () => {
      if (!window.__TF_BOOT_READY && document.readyState !== 'complete') await pLoad;
      if (window.__TF_BOOT_READY) {
        await Promise.race([Promise.resolve(window.__TF_BOOT_READY).catch(() => {}), new Promise(r => setTimeout(r, 4000))]);
      } else if (document.body.classList.contains('hub-open') && typeof window.renderHub === 'function') {
        await Promise.race([Promise.resolve(window.renderHub()).catch(() => {}), new Promise(r => setTimeout(r, 3000))]);
      }
      bump(0.84, 'Preparing canvas...', 'timeline.js');
    })();

    await Promise.all([pLoad, pFonts, pBoot]);
    if (done) return;

    if (document.body.classList.contains('hub-open')) {
      await TFDoor.waitHubReady();
    } else {
      await TFDoor.waitEditorReady();
    }
    if (done) return;

    TFDoor.setProgress(intro, 1, 'Ready', 'app.js');
    dismissIntro();
  })();
})();
