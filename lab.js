// ═════════════════════════ 심장과 혈액 순환 실험실 ═════════════════════════
const INFO = {
  muscle: "<b>심장 근육</b> — 스스로 규칙적으로 수축하는 근육(심근). 좌심실 벽이 가장 두껍다. 온몸으로 혈액을 내보내야 하기 때문이다.",
  ra: "<b>우심방</b> — 온몸을 돌고 온 혈액(정맥혈)이 대정맥을 통해 들어오는 방.",
  rv: "<b>우심실</b> — 혈액을 폐동맥으로 내보내 폐로 보낸다(폐순환의 시작). 벽이 좌심실보다 얇다.",
  la: "<b>좌심방</b> — 폐에서 산소를 받은 혈액(동맥혈)이 폐정맥을 통해 들어오는 방.",
  lv: "<b>좌심실</b> — 혈액을 대동맥으로 세게 내보내 온몸으로 보낸다(온몸 순환의 시작). 벽이 가장 두껍다.",
  sept: "<b>심실 중격</b> — 좌우 심실을 나누는 벽. 동맥혈과 정맥혈이 섞이지 않게 한다.",
  svc: "<b>상대정맥</b> — 머리와 팔에서 돌아온 혈액을 우심방으로 보낸다.",
  ivc: "<b>하대정맥</b> — 몸통과 다리에서 돌아온 혈액을 우심방으로 보낸다.",
  pa: "<b>폐동맥</b> — 우심실의 혈액을 폐로 보낸다. 동맥이지만 산소가 적은 <b>정맥혈</b>이 흐른다.",
  pv: "<b>폐정맥</b> — 폐에서 산소를 받은 혈액을 좌심방으로 보낸다. 정맥이지만 산소가 많은 <b>동맥혈</b>이 흐른다.",
  ao: "<b>대동맥</b> — 좌심실의 혈액을 온몸으로 보내는 가장 굵은 동맥. 벽이 두껍고 탄력이 있다.",
  tri: "<b>삼첨판</b> — 우심방과 우심실 사이의 판막. 심실이 수축할 때 닫혀 혈액이 심방으로 거꾸로 흐르지 않게 한다.",
  mit: "<b>이첨판(승모판)</b> — 좌심방과 좌심실 사이의 판막. 심실이 수축할 때 닫힌다.",
  pul: "<b>폐동맥판</b> — 우심실과 폐동맥 사이의 반달 모양 판막. 심실이 이완할 때 닫혀 혈액이 심실로 되돌아오지 않게 한다.",
  aov: "<b>대동맥판</b> — 좌심실과 대동맥 사이의 반달 모양 판막. 심실이 이완할 때 닫힌다.",
  chord: "<b>힘줄끈과 유두근</b> — 방실판을 심실 벽에 잡아매어, 심실이 수축할 때 판막이 심방 쪽으로 뒤집히지 않게 한다.",
  blood: "<b>혈액</b> — 파란색은 산소가 적은 혈액(정맥혈), 빨간색은 산소가 많은 혈액(동맥혈)이다.",
  sa: "<b>동방 결절</b> — 우심방 벽의 특수한 심근 세포 집단. 스스로 주기적으로 흥분을 만들어 심장 박동의 박자를 정한다(<b>박동원</b>). 자율 신경이 박동 속도를 조절한다.",
  avn: "<b>방실 결절</b> — 동방 결절의 흥분을 받아 잠시 늦춘 뒤 심실로 전달한다. 그동안 심방이 먼저 수축해 심실을 채운다.",
  his: "<b>히스 다발과 푸르키네 섬유</b> — 방실 결절의 흥분을 심실 중격을 따라 심실 전체로 빠르게 퍼뜨린다. 그래서 심실이 심첨(아래)부터 위로 짜내듯 수축한다.",
  cor: "<b>관상 동맥</b> — 대동맥에서 갈라져 심장 근육 자체에 산소와 영양소를 공급한다. 막히면 심근 경색이 생긴다.",
};
const BLUE = "#4a6fe0", RED = "#e8414f", BLOODB = "#5b7cff", BLOODR = "#ff3b4a";
const v3 = (x, y, z = 0) => new V(x, y, z);
function merge(parts) { return B.Mesh.MergeMeshes(parts, true, true, undefined, false, true); }
function kf(keys, t) { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [ta, a] = keys[i - 1], [tb, b] = keys[i]; return V.Lerp(a, b, smooth(ta, tb, t)); } return keys[keys.length - 1][1]; }
const CLIP = new B.Plane(0, 0, -1, 0);   // z<0(앞쪽)을 잘라낸다
function clipBack(m) { m.onBeforeRenderObservable.add(() => (scene.clipPlane = CLIP)); m.onAfterRenderObservable.add(() => (scene.clipPlane = null)); }
function catmull(P, n) { const out = [], m = P.length; for (let i = 0; i < m; i++) { const p0 = P[(i - 1 + m) % m], p1 = P[i], p2 = P[(i + 1) % m], p3 = P[(i + 2) % m]; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3))); } } return out; }
function polyLen(P) { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + V.Distance(P[i - 1], P[i])); return L; }
function alongPoly(P, L, s) { s = clamp(s, 0, L[L.length - 1]); let i = 1; while (i < L.length - 1 && L[i] < s) i++; const u = (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return { p: V.Lerp(P[i - 1], P[i], u), i, u }; }

// ═════════════════════════ 심장 모형(①·② 공용) ═════════════════════════
const HO = [[-3.4, 3.0], [-4.0, 1.4], [-3.8, -0.4], [-3.1, -2.2], [-1.6, -3.9], [0.5, -5.0], [2.4, -5.75], [3.7, -4.8], [4.45, -2.8], [4.6, -0.6], [4.2, 1.4], [3.6, 2.9], [2.0, 3.6], [0.1, 3.45], [-1.8, 3.6]];
const HOUT = catmull(HO, 12), HC0 = [0.3, -0.9];
// 단면의 빈 곳(방): ["e", cx, cy, rx, ry, rot, 정보] 타원, ["c", ax, ay, bx, by, 너비, 정보] 통로
const HOLES = [
  ["e", -2.35, 1.35, 1.15, 1.2, 0, "ra"], ["e", -1.55, -1.95, 1.25, 1.65, -0.35, "rv"], ["e", -0.55, -3.0, 0.9, 0.7, -0.6, "rv"], ["c", -2.25, 0.4, -1.9, -0.6, 1.25, "rv"], ["c", -0.75, -1.0, -0.95, 2.9, 0.85, "rv"],
  ["e", 2.45, 2.05, 1.15, 0.85, 0, "la"], ["e", 1.85, -2.15, 1.15, 2.3, -0.38, "lv"], ["c", 2.3, 1.3, 2.15, 0.3, 1.2, "lv"], ["c", 1.0, -0.9, 0.55, 2.9, 0.8, "lv"]];
const SX0 = -4.9, SX1 = 5.1, SY0 = -6.1, SY1 = 4.0;
function sectionPlane() {
  const W = 1024, H = Math.round((W * (SY1 - SY0)) / (SX1 - SX0)), S = W / (SX1 - SX0);
  const dt = new B.DynamicTexture("sec", { width: W, height: H }, scene, true), g = dt.getContext();
  const X = (x) => ((x - SX0) / (SX1 - SX0)) * W, Y = (y) => ((SY1 - y) / (SY1 - SY0)) * H;
  g.clearRect(0, 0, W, H);
  const out = () => { g.beginPath(); HOUT.forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)))); g.closePath(); };
  const grd = g.createRadialGradient(X(0.5), Y(-1), 40, X(0.5), Y(-1), 560); grd.addColorStop(0, "#d65a64"); grd.addColorStop(1, "#a3313d");
  out(); g.fillStyle = grd; g.fill();
  g.save(); out(); g.clip(); g.strokeStyle = "rgba(255,210,210,.09)"; g.lineWidth = 3;   // 근육 결
  for (let k = 0; k < 70; k++) { const r = 60 + k * 9; g.beginPath(); g.ellipse(X(1.6), Y(-2.3), r * 0.55, r, -0.38, 0, 2 * Math.PI); g.stroke(); }
  g.restore();
  out(); g.strokeStyle = "#f6a0a0"; g.lineWidth = 7; g.stroke();
  const shape = (p, grow) => { if (p[0] === "e") { g.beginPath(); g.ellipse(X(p[1]), Y(p[2]), (p[3] + grow) * S, (p[4] + grow) * S, -p[5], 0, 2 * Math.PI); g.fill(); } else { g.lineCap = "round"; g.lineWidth = (p[5] + 2 * grow) * S; g.beginPath(); g.moveTo(X(p[1]), Y(p[2])); g.lineTo(X(p[3]), Y(p[4])); g.stroke(); } };
  g.fillStyle = g.strokeStyle = "#f2c0c4"; for (const p of HOLES) shape(p, 0.08);
  g.globalCompositeOperation = "destination-out"; g.fillStyle = g.strokeStyle = "#000"; for (const p of HOLES) shape(p, 0);
  g.globalCompositeOperation = "source-over"; dt.hasAlpha = true; dt.update();
  const m = new B.StandardMaterial("secM", scene); m.diffuseTexture = dt; m.useAlphaFromDiffuseTexture = true; m.transparencyMode = B.Material.MATERIAL_ALPHATEST; m.alphaCutOff = 0.5;
  m.emissiveColor = new C3(0.42, 0.42, 0.42); m.specularColor = new C3(0.08, 0.08, 0.08); m.backFaceCulling = false;
  const pl = B.MeshBuilder.CreatePlane("sec", { width: SX1 - SX0, height: SY1 - SY0 }, scene); pl.position.set((SX0 + SX1) / 2, (SY0 + SY1) / 2, -0.005); pl.material = m; pl.isPickable = false;
  return pl;
}
function domeRibbon(sign, D, mat) {
  const C = new V(HC0[0], HC0[1], 0), paths = [];
  for (let k = 0; k <= 14; k++) { const th = (k / 14) * (Math.PI / 2), c = Math.cos(th), s = Math.sin(th); paths.push(HOUT.map(([x, y]) => new V(C.x + (x - C.x) * c, C.y + (y - C.y) * c, sign * D * Math.pow(s, 0.8)))); }
  const r = B.MeshBuilder.CreateRibbon("dome", { pathArray: paths, closePath: true, sideOrientation: B.Mesh.DOUBLESIDE }, scene); r.material = mat; return r;
}
function domeZ(x, y, D) {   // 앞쪽 돔 위의 z
  const C = [HC0[0], HC0[1]], ang = Math.atan2(y - C[1], x - C[0]); let best = 0, bd = 9;
  HOUT.forEach(([ox, oy], i) => { let d = Math.abs(Math.atan2(oy - C[1], ox - C[0]) - ang); if (d > Math.PI) d = 2 * Math.PI - d; if (d < bd) { bd = d; best = i; } });
  const [ox, oy] = HOUT[best], ratio = Math.hypot(x - C[0], y - C[1]) / Math.hypot(ox - C[0], oy - C[1]);
  return -D * Math.pow(Math.sin(Math.acos(clamp(ratio, 0, 1))), 0.8);
}
const VES = {
  svc: [[[-2.6, 6.8, 0.9], [-2.6, 4.2, 0.85], [-2.55, 2.4, 0.7]], 0.55, BLUE, "svc"],
  ivc: [[[-2.4, -6.8, 1.3], [-2.4, -4.2, 1.2], [-2.4, -1.2, 1.0]], 0.6, BLUE, "ivc"],
  pt: [[[-0.95, 2.6, 0.3], [-0.85, 3.9, -0.3], [0.0, 4.7, -0.6], [1.0, 4.9, -0.3]], 0.5, BLUE, "pa"],
  lpa: [[[1.0, 4.9, -0.3], [2.6, 4.6, 0.4], [4.4, 4.4, 1.0], [6.2, 4.4, 1.4]], 0.36, BLUE, "pa"],
  rpa: [[[0.3, 4.9, -0.2], [-0.4, 5.0, 1.6], [-2.6, 4.8, 2.0], [-6.2, 4.6, 2.0]], 0.36, BLUE, "pa"],
  ao: [[[0.55, 2.6, 0.3], [0.45, 4.4, 0.5], [0.7, 5.8, 1.0], [2.0, 6.6, 1.4], [3.5, 6.2, 1.8], [4.1, 4.8, 2.3], [4.0, 2.0, 2.8], [3.8, -2.0, 3.0], [3.6, -6.8, 3.0]], 0.55, RED, "ao"],
  b1: [[[1.0, 6.2, 1.1], [0.9, 7.8, 1.1]], 0.2, RED, "ao"], b2: [[[1.9, 6.6, 1.4], [1.9, 8.1, 1.4]], 0.2, RED, "ao"], b3: [[[2.8, 6.5, 1.6], [3.0, 8.0, 1.6]], 0.2, RED, "ao"],
  pv1: [[[6.2, 2.8, 1.4], [4.4, 2.5, 1.0], [3.3, 2.2, 0.7]], 0.3, RED, "pv"], pv2: [[[6.2, 1.6, 1.4], [4.4, 1.8, 1.0], [3.3, 1.9, 0.7]], 0.3, RED, "pv"],
  pv3: [[[-6.2, 2.9, 2.4], [-3.8, 2.7, 2.5], [-1.0, 2.5, 2.4], [1.6, 2.2, 1.2]], 0.3, RED, "pv"], pv4: [[[-6.2, 1.8, 2.4], [-3.8, 1.9, 2.5], [-1.0, 2.1, 2.4], [1.6, 2.0, 1.2]], 0.3, RED, "pv"]};
// 혈액이 지나는 길: [x, y, z, 퍼짐]
const RC = [[-2.3, 1.1, 0.55, 0.8], [-2.07, -0.1, 0.5, 0.45], [-1.8, -1.0, 0.55, 0.85], [-1.6, -2.1, 0.6, 0.9], [-0.8, -2.9, 0.6, 0.6], [-0.55, -1.8, 0.55, 0.45], [-0.8, 0.2, 0.5, 0.3], [-0.9, 1.6, 0.45, 0.3], [-0.92, 2.4, 0.4, 0.25], [-0.95, 3.0, 0.3, 0.25], [-0.85, 3.9, -0.3, 0.25], [0.0, 4.7, -0.6, 0.25]];
const LC = [[2.45, 1.95, 0.6, 0.7], [2.22, 0.8, 0.5, 0.45], [2.1, 0.0, 0.55, 0.7], [2.0, -1.6, 0.6, 0.85], [2.4, -3.6, 0.6, 0.6], [1.6, -2.9, 0.6, 0.6], [1.05, -1.0, 0.5, 0.4], [0.75, 1.4, 0.45, 0.28], [0.61, 2.4, 0.4, 0.25], [0.55, 2.9, 0.3, 0.25], [0.45, 4.4, 0.5, 0.3], [0.7, 5.8, 1.0, 0.3], [2.0, 6.6, 1.4, 0.3], [3.5, 6.2, 1.8, 0.3], [4.1, 4.8, 2.3, 0.3], [4.0, 2.0, 2.8, 0.3], [3.8, -2.0, 3.0, 0.3], [3.6, -6.8, 3.0, 0.25]];
const ROUTES = [
  { side: "R", w: [[-2.6, 6.8, 0.9, 0.3], [-2.6, 4.2, 0.85, 0.3], [-2.55, 2.4, 0.7, 0.6], ...RC, [1.0, 4.9, -0.3, 0.2], [2.6, 4.6, 0.4, 0.15], [4.4, 4.4, 1.0, 0.15], [6.2, 4.4, 1.4, 0.12]], a: 3 },
  { side: "R", w: [[-2.4, -6.8, 1.3, 0.3], [-2.4, -3.2, 1.2, 0.3], [-2.4, -0.8, 0.9, 0.5], [-2.4, 0.4, 0.6, 0.7], ...RC, [0.3, 4.9, -0.2, 0.2], [-0.4, 5.0, 1.6, 0.15], [-2.6, 4.8, 2.0, 0.15], [-6.2, 4.6, 2.0, 0.12]], a: 4 },
  { side: "L", w: [[6.2, 2.8, 1.4, 0.2], [4.4, 2.5, 1.0, 0.2], [3.3, 2.2, 0.7, 0.4], ...LC], a: 3 },
  { side: "L", w: [[6.2, 1.6, 1.4, 0.2], [4.4, 1.8, 1.0, 0.2], [3.3, 1.9, 0.7, 0.4], ...LC], a: 3 },
  { side: "L", w: [[-6.2, 2.9, 2.4, 0.2], [-3.8, 2.7, 2.5, 0.2], [-1.0, 2.5, 2.4, 0.2], [1.6, 2.2, 1.2, 0.4], ...LC], a: 4 }];
ROUTES.forEach((r) => { r.P = r.w.map((q) => new V(q[0], q[1], q[2])); r.L = polyLen(r.P); r.sAV = r.L[r.a + 1]; r.sSL = r.L[r.a + 8]; r.len = r.L[r.L.length - 1]; });
// 심장 주기(실제 시간 τ, 0~0.8 s)
const kAV = (u) => clamp(1 - smooth(0.18, 0.205, u) + smooth(0.565, 0.6, u));
const kSL = (u) => smooth(0.245, 0.27, u) * (1 - smooth(0.485, 0.505, u));
const kick = (u) => bump(u, 0.11, 0.035);
const vsys = (u) => smooth(0.2, 0.3, u) * (1 - smooth(0.46, 0.58, u));
class Blood {
  constructor(n, speed) {
    this.speed = speed; this.p = [];
    for (let i = 0; i < n; i++) { const r = ROUTES[i % ROUTES.length]; this.p.push({ r, s0: rr(0, r.len), o1: rr(-1, 1), o2: rr(-1, 1), q: rnd() }); }
    this.D = new Dyn(sphereM(8), n, "#ffffff", INFO.blood); this.p.forEach((o, i) => this.D.setCol(i, rgbOf(o.r.side === "R" ? BLOODB : BLOODR))); this.D.flush(true);
    this.reset();
  }
  reset() { this.T = 0; this.p.forEach((o) => (o.s = o.s0)); }
  step(h, u) {
    const av = kAV(u) > 0.5, sl = kSL(u) > 0.5, k = this.speed;
    for (const o of this.p) {
      const r = o.r; let ns;
      if (o.s < r.sAV) { ns = o.s + (0.8 + (av ? 2.0 : 0) + kick(u) * 2.5) * h * k; if (!av) ns = Math.min(ns, Math.max(o.s, r.sAV - 0.05 - o.q * 1.2)); }
      else if (o.s < r.sSL) { ns = o.s + (sl ? 1.5 : 0.35) * h * k; if (!sl) ns = Math.min(ns, Math.max(o.s, r.sSL - 0.05 - o.q * 2.6)); }
      else ns = o.s + (sl ? 3.2 : 1.0) * h * k;
      if (ns >= r.len) ns -= r.len;
      o.s = ns;
    }
  }
  sim(t, tauOf) { if (t < this.T - 1e-6 || t - this.T > 1.0) this.reset(); while (this.T < t - 1e-6) { const h = Math.min(0.04, t - this.T); this.step(h, tauOf(this.T + h / 2)); this.T += h; } }
  draw(sc) {
    this.p.forEach((o, i) => {
      const r = o.r, { p, i: j, u } = alongPoly(r.P, r.L, o.s), w = lerp(r.w[j - 1][3], r.w[j][3], u), d = r.P[j].subtract(r.P[j - 1]);
      const n = new V(-d.y, d.x, 0).normalize();
      this.D.set(i, p.add(n.scale(o.o1 * w)).add(v3(0, 0, o.o2 * w * 0.4)).multiply(sc), null, 0.26);
    });
    this.D.flush();
  }
}
function valveSet(c, d, hw, kind, z = 0.35) {   // 판막 두 장: c 고리 가운데, d 흐름 방향, hw 고리 반지름
  d = d.normalize(); const n = v3(-d.y, d.x), out = [];
  for (const s of [1, -1]) {
    const h = c.add(n.scale(s * hw)), node = new B.TransformNode("vh", scene); node.position = v3(h.x, h.y, z);
    const lf = B.MeshBuilder.CreateBox("lf", { width: 0.09, height: hw * 1.04, depth: 0.75 }, scene); lf.parent = node; lf.position.y = (hw * 1.04) / 2; lf.material = own("lf" + kind + s, "#f6e7d4", 0.35); lf.metadata = { info: INFO[kind] };
    const cl = n.scale(-s).add(d.scale(kind === "tri" || kind === "mit" ? -0.15 : -0.4)), op = d.add(n.scale(s * 0.12));
    out.push({ node, h, aC: Math.atan2(cl.y, cl.x), aO: Math.atan2(op.y, op.x), len: hw * 1.04, lf });
  }
  return out;
}
function setValve(vs, k) { for (const v of vs) { let a0 = v.aC, a1 = v.aO; while (a1 - a0 > Math.PI) a1 -= 2 * Math.PI; while (a0 - a1 > Math.PI) a1 += 2 * Math.PI; const a = lerp(a0, a1, k); v.node.rotation.z = a - Math.PI / 2; v.tip = v.h.add(v3(Math.cos(a), Math.sin(a)).scale(v.len)); } }
const COND = {
  bach: [[-2.85, 2.55], [-1.2, 3.05], [0.9, 3.15], [2.4, 3.05], [3.4, 2.6]], inter: [[-2.85, 2.55], [-2.0, 1.95], [-1.3, 1.1], [-0.5, 0.45]],
  his: [[-0.5, 0.45], [-0.05, -0.4], [0.1, -1.2]], lbb: [[0.1, -1.2], [0.6, -2.4], [1.2, -4.0], [2.4, -5.05]], rbb: [[0.1, -1.2], [-0.15, -2.4], [-0.7, -3.9], [-1.0, -4.1]],
  pkL: [[2.4, -5.05], [3.6, -4.3], [4.1, -2.6], [4.15, -0.6]], pkR: [[-1.0, -4.1], [-2.4, -3.2], [-3.2, -1.8]]};
const CONDT = { bach: [0, 0.05], inter: [0, 0.05], his: [0.15, 0.17], lbb: [0.17, 0.2], rbb: [0.17, 0.2], pkL: [0.2, 0.235], pkR: [0.2, 0.235] };
function buildHeart(H, opt = {}) {
  seed = 7; H.root = new B.TransformNode("heart", scene);
  const add = (m) => { m.parent = H.root; return m; };
  add(sectionPlane());
  const back = add(domeRibbon(1, 3.4, M("#b8404c", { e: 0.25 }))); back.metadata = { info: INFO.muscle };
  H.front = add(domeRibbon(-1, 2.6, own("front", "#c84a56", 0.22))); H.front.material.backFaceCulling = true; H.front.metadata = { info: INFO.muscle };
  // 관상 동맥(겉면)
  const corP = (pts, dx = 0, dy = 0) => catmull(pts, 8).slice(0, (pts.length - 1) * 8 + 1).map(([x, y]) => v3(x + dx, y + dy, domeZ(x + dx, y + dy, 2.6) - 0.07));
  H.cor = [[[0.15, 3.0], [0.4, 0.6], [1.05, -2.4], [1.9, -4.9]], [[-1.2, 2.7], [-2.9, 0.6], [-3.1, -1.5], [-2.2, -3.0]], [[0.9, 3.0], [2.9, 1.6], [4.0, 0.0]]].map((P) => tube(corP(P), () => 0.09, M(RED, { e: 0.45 }), INFO.cor, 8));
  H.cor.push(tube(corP([[0.15, 3.0], [0.4, 0.6], [1.05, -2.4], [1.9, -4.9]], 0.3, 0), () => 0.07, M(BLUE, { e: 0.45 }), INFO.cor, 8));
  H.cor.forEach(add);
  // 안쪽 벽(방의 속)
  for (const p of HOLES) {
    let m; const dep = p[0] === "e" ? Math.min(p[3], p[4]) * 1.1 + 0.3 : 0.9;
    if (p[0] === "e") { m = B.MeshBuilder.CreateSphere("cav", { diameter: 2, segments: 24 }, scene); m.scaling = new V(p[3] * 1.04, p[4] * 1.04, dep); m.rotation.z = p[5]; m.position = v3(p[1], p[2]); }
    else { const a = v3(p[1], p[2]), b = v3(p[3], p[4]), dd = b.subtract(a); m = B.MeshBuilder.CreateCapsule("cav", { radius: p[5] / 2 * 1.04, height: dd.length() + p[5], tessellation: 20 }, scene); m.position = V.Center(a, b); m.rotationQuaternion = upTo(dd, new B.Quaternion()); m.scaling.z = dep / (p[5] / 2); }
    m.material = M(p[6][0] === "r" ? "#7a2432" : "#8a2430", { e: 0.3 }); m.material.backFaceCulling = false; m.metadata = { info: INFO[p[6]] }; clipBack(m); add(m);
  }
  // 혈관
  for (const [P, r, hex, inf] of Object.values(VES)) add(tube(P.map((q) => new V(...q)), () => r, M(hex, { a: 0.55, e: 0.35 }), INFO[inf], 16));
  // 판막
  H.tri = valveSet(v3(-2.07, -0.1), v3(0.35, -1), 0.62, "tri"); H.mit = valveSet(v3(2.22, 0.8), v3(-0.15, -1), 0.6, "mit");
  H.pul = valveSet(v3(-0.92, 2.4), v3(-0.05, 1), 0.42, "pul"); H.aov = valveSet(v3(0.61, 2.4), v3(-0.12, 1), 0.4, "aov");
  [...H.tri, ...H.mit, ...H.pul, ...H.aov].forEach((v) => (v.node.parent = H.root));
  // 유두근 + 힘줄끈
  H.pap = [v3(-1.25, -2.55, 0.55), v3(-2.3, -1.85, 0.55), v3(1.55, -2.7, 0.55), v3(2.65, -2.2, 0.55)];
  H.pap.forEach((p, i) => { const m = lumpy(0.55, 3 + i, 0.12); m.scaling = new V(1, 1.5, 1); m.position = p; m.material = M("#b8404c", { e: 0.3 }); m.metadata = { info: INFO.chord }; add(m); });
  H.ch = new Dyn(cylM(5), 8, "#f4e3d0", INFO.chord);
  // 자극 전도계
  H.cond = {}; for (const [k, P] of Object.entries(COND)) { const pts = P.map(([x, y]) => v3(x, y, -0.07)); const m = add(tube(pts, () => 0.07, own("cd" + k, "#ffcf4a", 0.25), INFO[k === "bach" || k === "inter" ? "sa" : "his"], 8)); H.cond[k] = { m, pts, L: polyLen(pts) }; }
  H.sa = add(lumpy(0.42, 2, 0.1)); H.sa.position = v3(-2.85, 2.55, -0.1); H.sa.material = own("sa", "#ffcf4a", 0.4); H.sa.metadata = { info: INFO.sa };
  H.avn = add(lumpy(0.36, 3, 0.1)); H.avn.position = v3(-0.5, 0.45, -0.1); H.avn.material = own("avn", "#ffcf4a", 0.4); H.avn.metadata = { info: INFO.avn };
  H.imp = new Dyn(sphereM(10), 7, "#fff6c0", null, own("imp", "#fff6c0", 1)); glowMesh(H.imp.m); glowMesh(H.sa); glowMesh(H.avn);
  H.condOn = !!opt.cond; Object.values(H.cond).forEach((c) => c.m.setEnabled(H.condOn)); H.sa.setEnabled(H.condOn); H.avn.setEnabled(H.condOn);
  H.blood = new Blood(opt.n ?? 170, opt.speed ?? 1);
}
function updHeart(H, t, u) {
  const v = vsys(u), a = kick(u) * 0.6, sc = new V(1 - 0.035 * v - 0.012 * a, 1 - 0.055 * v - 0.015 * a, 1 - 0.035 * v);
  H.root.scaling.copyFrom(sc);
  setValve(H.tri, kAV(u)); setValve(H.mit, kAV(u)); setValve(H.pul, kSL(u)); setValve(H.aov, kSL(u));
  const tips = [...H.tri, ...H.mit].map((q) => q.tip);
  [0, 1, 2, 3].forEach((k) => { const pap = H.pap[k < 2 ? k : k], tip = tips[k]; for (let j = 0; j < 2; j++) { const tp = v3(tip.x, tip.y, 0.35 + (j ? 0.25 : -0.25)), d = pap.subtract(tp); H.ch.set(k * 2 + j, V.Center(tp, pap).multiply(sc), d, 0.035, d.length(), 0.035); } });
  H.ch.flush();
  H.blood.draw(sc);
  if (H.condOn) {
    let i = 0;
    for (const [k, c] of Object.entries(H.cond)) { const [a0, a1] = CONDT[k], f = smooth(a0, a1, u); const on = u >= a0 && u <= a1 + 0.03; flash(c.m.material, on ? 0.9 : 0, "#fff3b0"); if (u >= a0 && u <= a1) H.imp.set(i, alongPoly(c.pts, c.L, f * c.L[c.L.length - 1]).p.multiply(sc), null, 0.34); else H.imp.hide(i); i++; }
    H.imp.flush();
    flash(H.sa.material, 1.2 * bump(u, 0.01, 0.025), "#ffffff"); flash(H.avn.material, 0.9 * (smooth(0.04, 0.06, u) * (1 - smooth(0.14, 0.16, u))), "#ffffff");
  }
}
function heartTags(win0 = 0) {
  for (const [n, p] of [["우심방", v3(-2.35, 1.35, -0.3)], ["우심실", v3(-1.6, -2.1, -0.3)], ["좌심방", v3(2.45, 2.1, -0.3)], ["좌심실", v3(1.95, -2.4, -0.3)]]) tag(n, win(win0, 99, () => p), "big");
  tag("상대정맥", v3(-2.6, 6.2, 0.9), ""); tag("하대정맥", v3(-2.4, -6.3, 1.3), ""); tag("폐동맥", v3(-1.4, 4.6, -0.4), ""); tag("대동맥", v3(2.1, 7.1, 1.4), "");
  tag("폐정맥", v3(5.6, 2.2, 1.4), ""); tag("폐정맥", v3(-5.6, 2.4, 2.4), ""); tag("→ 폐", v3(6.6, 4.4, 1.4), "dim"); tag("폐 ←", v3(-6.6, 4.6, 2.0), "dim"); tag("→ 온몸", v3(3.6, -7.2, 3.0), "dim");
}

// ═════════════════════════ ① 심장의 구조와 혈액의 흐름 ═════════════════════════
const N1 = {};
const T1C = 4.0, tau1 = (t) => ((t % T1C) / T1C) * 0.8;   // 한 박동을 4초로(5배 느리게)
const ST1 = [
  { n: "심장의 겉모습", t0: 0, t1: 4.5, d: "심장은 주먹만 한 크기의 근육 주머니이다. 겉면의 <b>관상 동맥</b>이 심장 근육 자체에 산소와 영양소를 공급한다. 위쪽에 큰 혈관들이 연결되어 있다." },
  { n: "심장의 단면: 2심방 2심실", t0: 4.5, t1: 9, d: "앞쪽을 잘라 보면 <b>심방 2개</b>(위)와 <b>심실 2개</b>(아래)가 있다. 그림의 왼쪽이 몸의 오른쪽이다. 오른쪽 심장(파란 혈액)과 왼쪽 심장(빨간 혈액)은 벽으로 나뉘어 섞이지 않는다." },
  { n: "대정맥 → 우심방 → 우심실", t0: 9, t1: 14, d: "온몸을 돌고 온 <b>정맥혈</b>이 상대정맥·하대정맥을 통해 <b>우심방</b>으로 들어온다. 삼첨판을 지나 <b>우심실</b>로 내려간다." },
  { n: "우심실 → 폐동맥 → 폐", t0: 14, t1: 18.5, d: "우심실이 수축하면 혈액이 폐동맥판을 지나 <b>폐동맥</b>으로 나가 폐로 간다(<b>폐순환</b>의 시작). 폐동맥에는 정맥혈이 흐른다." },
  { n: "폐정맥 → 좌심방 → 좌심실", t0: 18.5, t1: 23.5, d: "폐에서 산소를 받은 <b>동맥혈</b>이 <b>폐정맥</b>을 통해 <b>좌심방</b>으로 들어오고, 이첨판을 지나 <b>좌심실</b>로 내려간다." },
  { n: "좌심실 → 대동맥 → 온몸", t0: 23.5, t1: 28.5, d: "<b>좌심실</b>이 세게 수축하면 혈액이 대동맥판을 지나 <b>대동맥</b>으로 나가 온몸으로 간다(<b>온몸 순환</b>의 시작). 그래서 좌심실의 벽이 가장 두껍다." },
  { n: "판막: 한 방향으로만", t0: 28.5, t1: 33, d: "<b>판막</b>은 혈액이 거꾸로 흐르지 않게 한다. 심실이 수축할 때 방실판(삼첨판·이첨판)이 닫히고, 심실이 이완할 때 반월판(폐동맥판·대동맥판)이 닫힌다." }];
const CAM1 = [[v3(0.4, 0.4, 0), 22, -Math.PI / 2 - 0.45, 1.3], [v3(0.3, -0.4, 0), 19.5, -Math.PI / 2, 1.48], [v3(-1.8, 0.2, 0), 14, -Math.PI / 2 + 0.12, 1.48], [v3(-0.4, 3.0, 0), 14.5, -Math.PI / 2 - 0.1, 1.4],
  [v3(2.0, 0.6, 0), 14, -Math.PI / 2 - 0.12, 1.48], [v3(1.6, 1.0, 0), 19, -Math.PI / 2 - 0.3, 1.36], [v3(0.1, 1.0, 0), 11.5, -Math.PI / 2, 1.52]];
function buildStruct() {
  buildHeart(N1, { n: 180, speed: 3 });
  heartTags(4.5);
  tag("관상 동맥", win(0, 4.5, () => v3(-0.4, 1.0, -2.9)), "hot");
  tag("심실 중격", win(23.5, 28.5, () => v3(0.15, -2.4, -0.3)), "hot"); tag("좌심실 벽 (가장 두꺼움)", win(23.5, 28.5, () => v3(3.9, -3.4, -0.3)), "hot"); tag("우심실 벽", win(23.5, 28.5, () => v3(-3.3, -2.8, -0.3)), "");
  for (const [n, p, a, b] of [["삼첨판", v3(-3.0, -0.4, -0.3), 9, 14], ["이첨판(승모판)", v3(3.3, 0.6, -0.3), 18.5, 23.5], ["폐동맥판", v3(-2.0, 2.5, -0.3), 14, 18.5], ["대동맥판", v3(1.6, 2.7, -0.3), 23.5, 28.5]]) { tag(n, win(a, b, () => p), "hot"); tag(n, win(28.5, 99, () => p), "hot"); }
}
function updStruct(t) {
  N1.blood.sim(t, tau1); updHeart(N1, t, tau1(t));
  const fa = 1 - smooth(4.5, 6.2, t); N1.front.material.alpha = fa; N1.front.setEnabled(fa > 0.01); N1.cor.forEach((m) => m.setEnabled(fa > 0.3));
}

// ═════════════════════════ ② 심장 주기 ═════════════════════════
const N2 = {};
const SLOW = 15, tau2 = (t) => (t / SLOW) % 0.8;   // 실제 0.8초(1분에 75회)를 15배 느리게
const ST2 = [
  { n: "심방 수축", t0: 0, t1: 2.7, d: "<b>동방 결절</b>이 흥분하고 흥분이 심방에 퍼진다(<b>P파</b>). 심방이 수축해 혈액을 심실로 밀어 넣는다. 흥분은 <b>방실 결절</b>에서 잠시 늦춰진다." },
  { n: "등용적 수축", t0: 2.7, t1: 3.75, d: "흥분이 히스 다발·푸르키네 섬유를 따라 심실로 퍼지고(<b>QRS파</b>) 심실이 수축한다. 심실 압력이 심방보다 높아져 <b>방실판이 닫힌다(제1 심음 '쿵')</b>. 반월판도 닫혀 있어 부피는 그대로, 압력만 급히 오른다." },
  { n: "심실 박출", t0: 3.75, t1: 7.5, d: "심실 압력이 동맥보다 높아지면 <b>반월판이 열려</b> 혈액이 대동맥과 폐동맥으로 나간다. 심실 부피가 줄어든다. 끝 무렵 심실이 재분극한다(<b>T파</b>)." },
  { n: "등용적 이완", t0: 7.5, t1: 8.55, d: "심실이 이완해 압력이 동맥보다 낮아지면 <b>반월판이 닫힌다(제2 심음 '탁')</b>. 방실판도 닫혀 있어 압력만 급히 내려간다." },
  { n: "심실 충만", t0: 8.55, t1: 12, d: "심실 압력이 심방보다 낮아지면 <b>방실판이 열려</b> 심방의 혈액이 심실로 흘러 들어간다. 그다음 동방 결절이 다시 흥분해 다음 박동이 시작된다." }];
function vLV(u) { if (u < 0.05) return 109 + (3 * u) / 0.05; if (u < 0.16) return 112 + 18 * smooth(0.05, 0.16, u); if (u < 0.25) return 130; if (u < 0.5) { const w = (u - 0.25) / 0.25; return 130 - 70 * (1 - (1 - w) ** 2); } if (u < 0.57) return 60; return 60 + 50 * (1 - Math.exp(-(u - 0.57) / 0.06)); }
function pLV(u) { if (u < 0.05) return 5; if (u < 0.16) return 5 + 3 * Math.sin((Math.PI * (u - 0.05)) / 0.11); if (u < 0.2) return 5 + smooth(0.16, 0.2, u); if (u < 0.25) return 6 + 74 * smooth(0.2, 0.25, u); if (u < 0.5) { const w = (u - 0.25) / 0.25; return 80 + 42 * Math.sin(Math.PI * 0.8 * Math.pow(w, 0.6)); } if (u < 0.57) return 104.7 - 101.7 * smooth(0.5, 0.57, u); return 3 + (2 * (u - 0.57)) / 0.23; }
function pAo(u) { const dia = (x) => 99 - 19 * Math.pow(clamp((x - 0.51) / 0.54), 0.85); if (u < 0.25) return dia(u + 0.8); if (u < 0.5) return pLV(u) - 1.5 * Math.sin((Math.PI * (u - 0.25)) / 0.25); if (u < 0.505) return lerp(104.7, 96, (u - 0.5) / 0.005); if (u < 0.51) return lerp(96, 99, (u - 0.505) / 0.005); return dia(u); }
function pLA(u) { return 5 + 4 * bump(u, 0.1, 0.03) + 2 * bump(u, 0.215, 0.012) + 7 * smooth(0.27, 0.55, u) * (1 - smooth(0.57, 0.66, u)); }
function ecg(u) { return 0.15 * bump(u, 0.06, 0.025) - 0.12 * bump(u, 0.175, 0.006) + bump(u, 0.19, 0.008) - 0.28 * bump(u, 0.205, 0.007) + 0.3 * bump(u, 0.42, 0.04); }
function graphCycle(t) {
  const cv = $("graph"); if (!cv) return; const g = cv.getContext("2d"), W = cv.width; g.clearRect(0, 0, W, cv.height);
  const u = tau2(t), L = 64, R = W - 14, X = (x) => L + ((R - L) * x) / 0.8;
  const bands = [[0, 0.18], [0.18, 0.25], [0.25, 0.5], [0.5, 0.57], [0.57, 0.8]], i = stageIdx(t);
  bands.forEach(([a, b], k) => { g.fillStyle = k === i ? "rgba(127,231,255,.12)" : k % 2 ? "rgba(255,255,255,.03)" : "rgba(0,0,0,0)"; g.fillRect(X(a), 10, X(b) - X(a), 545); });
  const A = axes(g, W, 600, L, R, 14, 230, 0, 0.8, 0, 130, [], [[0, "0"], [40, "40"], [80, "80"], [120, "120"]], "", null);
  curve(g, pAo, 0, 0.8, A.X, A.Y, "#ff9a5a", 3.5, 400); curve(g, pLV, 0, 0.8, A.X, A.Y, "#7fe7ff", 3.5, 400); curve(g, pLA, 0, 0.8, A.X, A.Y, "#ffd24a", 3, 400);
  g.font = "17px 'Noto Sans KR'"; g.fillStyle = "#ff9a5a"; g.fillText("대동맥", 74, 30); g.fillStyle = "#7fe7ff"; g.fillText("좌심실", 140, 30); g.fillStyle = "#ffd24a"; g.fillText("좌심방", 206, 30); g.fillStyle = "#7c8ea4"; g.fillText("압력 (mmHg)", R - 100, 30);
  const Bv = axes(g, W, 600, L, R, 268, 390, 0, 0.8, 40, 140, [], [[60, "60"], [130, "130"]], "", null);
  curve(g, vLV, 0, 0.8, Bv.X, Bv.Y, "#66e09a", 3.5, 300); g.fillStyle = "#66e09a"; g.fillText("좌심실 부피 (mL)", 74, 284);
  const Ce = axes(g, W, 600, L, R, 425, 535, 0, 0.8, -0.4, 1.1, [[0, "0"], [0.2, "0.2"], [0.4, "0.4"], [0.6, "0.6"], [0.8, "0.8 s"]], [], "", null);
  curve(g, ecg, 0, 0.8, Ce.X, Ce.Y, "#f2f4f8", 3, 600); g.fillStyle = "#c9d6e6"; g.fillText("심전도", 74, 440);
  g.fillStyle = "#c9d6e6"; g.font = "15px 'Noto Sans KR'"; g.fillText("P", X(0.05), Ce.Y(0.3)); g.fillText("QRS", X(0.175), Ce.Y(1.06)); g.fillText("T", X(0.415), Ce.Y(0.45));
  for (const [x, s] of [[0.2, "제1 심음"], [0.5, "제2 심음"]]) { g.strokeStyle = "rgba(255,255,255,.35)"; g.setLineDash([5, 6]); g.beginPath(); g.moveTo(X(x), 14); g.lineTo(X(x), 535); g.stroke(); g.setLineDash([]); g.fillStyle = "#ffffff"; g.fillText(s, X(x) + 4, 255); }
  g.strokeStyle = "rgba(255,255,255,.9)"; g.lineWidth = 2; g.beginPath(); g.moveTo(X(u), 10); g.lineTo(X(u), 540); g.stroke();
}
function buildCycle() {
  buildHeart(N2, { n: 180, speed: 1, cond: true }); N2.front.setEnabled(false); N2.cor.forEach((m) => m.setEnabled(false));
  heartTags(0);
  tag("동방 결절", v3(-3.3, 3.2, -0.3), "na"); tag("방실 결절", v3(-0.2, 1.0, -0.3), "na"); tag("히스 다발", win(2.2, 3.4, () => v3(0.7, -0.9, -0.3)), "na"); tag("푸르키네 섬유", win(2.7, 3.9, () => v3(4.6, -2.2, -0.3)), "na");
  tag("쿵! 제1 심음 · 방실판 닫힘", win(2.85, 4.4, () => v3(0.3, -0.2, -0.6)), "hot"); tag("탁! 제2 심음 · 반월판 닫힘", win(7.4, 8.9, () => v3(-0.2, 3.5, -0.8)), "hot");
}
function updCycle(t) { N2.blood.sim(t, tau2); updHeart(N2, t, tau2(t)); }

// ═════════════════════════ ③ 폐순환과 온몸 순환 ═════════════════════════
const N3 = {};
INFO.lung = "<b>폐</b> — 폐포를 둘러싼 모세 혈관에서 혈액이 O₂를 받고 CO₂를 내보낸다. 그래서 정맥혈이 동맥혈로 바뀐다.";
INFO.head = "<b>머리·팔</b> — 온몸의 조직처럼, 모세 혈관에서 O₂와 영양소를 주고 CO₂와 노폐물을 받는다.";
INFO.liver = "<b>간</b> — 간동맥(산소)과 <b>간문맥</b>(소장에서 흡수한 영양소)을 모두 받는다. 영양소를 저장하거나 바꾸고 해로운 물질을 해독한다.";
INFO.gut = "<b>소장</b> — 소화된 영양소를 흡수한다. 수용성 영양소는 모세 혈관으로 들어가 <b>간문맥</b>을 거쳐 간으로 간다.";
INFO.kid = "<b>콩팥</b> — 혈액 속 요소 같은 노폐물과 남는 물을 걸러 오줌을 만든다. 콩팥을 지난 혈액은 노폐물이 적다.";
INFO.leg = "<b>다리·하반신</b> — 아래쪽 조직의 모세 혈관에서 물질 교환이 일어나고, 혈액은 하대정맥으로 모인다.";
INFO.cap = "<b>모세 혈관</b> — 한 층의 세포로 된 가장 가는 혈관. 여기에서만 혈액과 조직 사이의 물질 교환이 일어난다.";
INFO.portal = "<b>간문맥</b> — 소장(소화관)의 모세 혈관을 지난 혈액이 간으로 가는 혈관. 흡수한 영양소가 간을 먼저 거친다.";
const ST3 = [
  { n: "두 개의 순환", t0: 0, t1: 5, d: "혈액은 심장에서 나가 몸을 돌고 다시 심장으로 돌아온다. 폐를 도는 <b>폐순환</b>과 온몸을 도는 <b>온몸 순환</b>이 심장에서 이어진다. 빨간색은 동맥혈, 파란색은 정맥혈이다." },
  { n: "폐순환", t0: 5, t1: 11, d: "<b>우심실 → 폐동맥 → 폐의 모세 혈관 → 폐정맥 → 좌심방</b>. 폐에서 CO₂를 내보내고 O₂를 받아 <b>정맥혈이 동맥혈</b>이 된다." },
  { n: "온몸 순환", t0: 11, t1: 18, d: "<b>좌심실 → 대동맥 → 온몸의 모세 혈관 → 대정맥 → 우심방</b>. 조직에 O₂와 영양소를 주고 CO₂와 노폐물을 받아 <b>동맥혈이 정맥혈</b>이 된다." },
  { n: "소장 → 간문맥 → 간", t0: 18, t1: 23, d: "소장의 모세 혈관에서 흡수한 영양소는 <b>간문맥</b>을 따라 <b>간</b>을 먼저 거친 뒤 간정맥 → 하대정맥으로 간다." },
  { n: "콩팥", t0: 23, t1: 27, d: "<b>콩팥</b>에서 혈액 속 노폐물(요소 등)과 남는 물이 걸러져 오줌이 된다. 콩팥정맥의 혈액은 노폐물이 가장 적다." },
  { n: "동맥혈과 정맥혈", t0: 27, t1: 31, d: "혈관 이름과 혈액의 종류는 다를 수 있다. <b>폐동맥</b>에는 정맥혈, <b>폐정맥</b>에는 동맥혈이 흐른다. 동맥·정맥은 심장에서 나가느냐, 들어오느냐로 나눈다." }];
const P3 = (a) => a.map(([x, y, z = 0, o]) => ({ p: new V(x, y, z), o }));
const PUL = [   // 0: 왼쪽 폐(몸의 오른쪽), 1: 오른쪽 폐
  P3([[-1.0, -0.8, 0, 0], [-0.6, 1.6, 0, 0], [-0.4, 3.6, 0, 0], [-3.0, 4.6, 0, 0], [-4.6, 5.0, 0.3, 0], [-6.0, 6.0, 0.5, 0.3], [-5.0, 6.8, 0, 0.7], [-6.4, 4.6, -0.4, 1], [-3.2, 3.2, -0.6, 1], [0.3, 2.0, -1.2, 1], [1.25, 1.1, 0, 1], [1.05, -0.9, 0, 1]]),
  P3([[-1.0, -0.8, 0, 0], [-0.6, 1.6, 0, 0], [-0.4, 3.6, 0, 0], [3.0, 4.6, 0, 0], [4.6, 5.0, 0.3, 0], [6.0, 6.0, 0.5, 0.3], [5.0, 6.8, 0, 0.7], [6.4, 4.6, -0.4, 1], [3.0, 2.8, -0.4, 1], [1.4, 1.2, 0, 1], [1.05, -0.9, 0, 1]])];
const AO = [[1.05, -0.9, 0, 1], [0.6, 2.2, -0.6, 1], [1.0, 3.4, -0.6, 1]];
const SYS = [
  P3([...AO, [0.8, 8.6, -0.3, 1], [1.6, 10.2, 0, 1], [0.2, 11.4, 0.3, 0.5], [-1.2, 10.4, 0, 0], [-1.2, 8.6, -0.3, 0], [-1.6, 3.0, 0, 0], [-1.25, 0.9, 0, 0]]),
  P3([...AO, [2.0, 3.6, -0.4, 1], [2.8, 2.6, 0, 1], [2.8, -3.0, 0, 1], [-2.8, -3.6, -0.5, 1], [-4.2, -4.2, -0.3, 1], [-5.8, -4.6, 0, 0.6], [-4.6, -5.2, 0.3, 0.3], [-6.2, -4.0, 0, 0], [-3.4, -3.2, 0, 0], [-1.8, -2.6, 0, 0], [-1.25, 0.9, 0, 0]]),
  P3([...AO, [2.0, 3.6, -0.4, 1], [2.8, 2.6, 0, 1], [2.8, -5.2, 0, 1], [0.6, -6.6, -0.4, 1], [-0.2, -8.0, -0.6, 1], [-1.0, -9.5, -0.4, 0.6], [-2.6, -8.9, 0, 0.2], [-2.2, -7.2, 0.3, 0], [-3.4, -6.6, 0.2, 0], [-4.6, -5.0, 0, 0], [-5.6, -4.4, 0, 0], [-3.4, -3.2, 0, 0], [-1.8, -2.6, 0, 0], [-1.25, 0.9, 0, 0]]),
  P3([...AO, [2.0, 3.6, -0.4, 1], [2.8, 2.6, 0, 1], [2.8, -4.2, 0, 1], [4.4, -5.0, 0, 1], [5.2, -4.6, 0, 1], [5.8, -5.4, 0.3, 0.5], [5.0, -6.0, 0, 0], [4.4, -5.6, 0.4, 0], [1.0, -5.8, 0.8, 0], [-1.8, -5.8, 0.4, 0], [-1.8, -2.6, 0, 0], [-1.25, 0.9, 0, 0]]),
  P3([...AO, [2.0, 3.6, -0.4, 1], [2.8, 2.6, 0, 1], [2.6, -9.6, 0, 1], [2.4, -11.6, 0, 1], [0.8, -12.4, 0.3, 0.5], [-0.8, -11.6, 0, 0.1], [-1.4, -10.6, 0, 0], [-1.8, -9.6, 0, 0], [-1.8, -2.6, 0, 0], [-1.25, 0.9, 0, 0]])];
// 혈관(관): [점들, 반지름, 무리, 동맥(1)/정맥(0), 정보]
const VES3 = [
  [[[-1.0, -0.6], [-0.6, 1.6], [-0.4, 3.6]], 0.38, "pul", 0, "pa"], [[[-0.4, 3.6], [-3.0, 4.6], [-4.6, 5.0, 0.3]], 0.3, "pul", 0, "pa"], [[[-0.4, 3.6], [3.0, 4.6], [4.6, 5.0, 0.3]], 0.3, "pul", 0, "pa"],
  [[[-6.4, 4.6, -0.4], [-3.2, 3.2, -0.6], [0.3, 2.0, -1.2], [1.25, 1.2]], 0.28, "pul", 1, "pv"], [[[6.4, 4.6, -0.4], [3.0, 2.8, -0.4], [1.4, 1.2]], 0.28, "pul", 1, "pv"],
  [[[1.05, -0.6], [0.6, 2.2, -0.6], [1.0, 3.4, -0.6], [2.0, 3.6, -0.4], [2.8, 2.6], [2.8, -2], [2.8, -5.2], [2.6, -9.6], [2.4, -11.0]], 0.42, "sys", 1, "ao"],
  [[[1.0, 3.4, -0.6], [0.8, 8.6, -0.3], [1.6, 10.2]], 0.22, "sys", 1, "ao"], [[[-1.2, 10.4], [-1.2, 8.6, -0.3], [-1.6, 3.0], [-1.3, 1.6]], 0.34, "sys", 0, "svc"],
  [[[2.8, -3.0], [-2.8, -3.6, -0.5], [-4.2, -4.2, -0.3]], 0.18, "sys", 1, "ao"], [[[-6.2, -4.0], [-3.4, -3.2], [-1.8, -2.6]], 0.24, "sys", 0, "ivc"],
  [[[-1.8, -10.2], [-1.8, -2.6], [-1.3, 0.2]], 0.4, "sys", 0, "ivc"], [[[2.8, -5.2], [0.6, -6.6, -0.4], [-0.2, -8.0, -0.6]], 0.2, "sys", 1, "ao"],
  [[[-2.2, -7.2, 0.3], [-3.4, -6.6, 0.2], [-4.6, -5.0]], 0.28, "portal", 0, "portal"], [[[2.8, -4.2], [4.4, -5.0]], 0.2, "kid", 1, "ao"], [[[4.4, -5.6, 0.4], [1.0, -5.8, 0.8], [-1.8, -5.8, 0.4]], 0.22, "kid", 0, "ivc"],
  [[[-1.4, -10.6], [-1.8, -9.6]], 0.3, "sys", 0, "ivc"]];
function buildCirc() {
  seed = 13; const P = N3;
  const organ = (pos, sc, hex, a, sv, info, name, lab) => { const m = lumpy(1, sv, 0.12); m.scaling = sc; m.position = pos; m.material = memOwn("og" + name, hex, hex, a); m.metadata = { info }; tag(name, lab || pos.add(v3(0, sc.y / 2 + 0.5, 0)), "big"); return m; };
  P.lungs = [organ(v3(-5.4, 5.6, 0.4), new V(3.2, 3.8, 2.6), "#f4a8b8", 0.32, 3, INFO.lung, "폐", v3(-5.4, 8.0, 0)), organ(v3(5.4, 5.6, 0.4), new V(3.2, 3.8, 2.6), "#f4a8b8", 0.32, 4, INFO.lung, "폐", v3(5.4, 8.0, 0))];
  organ(v3(0.2, 10.8, 0.4), new V(4.0, 2.4, 2.4), "#ffd8b0", 0.18, 5, INFO.head, "머리·팔", v3(0.2, 12.4, 0));
  organ(v3(-5.0, -4.6, 0.3), new V(3.6, 2.0, 2.2), "#b8604a", 0.4, 6, INFO.liver, "간", v3(-5.0, -3.0, 0));
  organ(v3(5.1, -5.3, 0.3), new V(1.6, 2.2, 1.4), "#c0604a", 0.45, 7, INFO.kid, "콩팥", v3(6.4, -4.0, 0));
  organ(v3(0.6, -11.8, 0.4), new V(4.4, 1.8, 2.2), "#ffd8b0", 0.18, 8, INFO.leg, "다리·하반신", v3(0.6, -13.2, 0));
  const gut = B.MeshBuilder.CreateTorusKnot("gut", { radius: 1.1, tube: 0.32, radialSegments: 96, tubularSegments: 16, p: 3, q: 4 }, scene); gut.position = v3(-1.4, -8.4, 0.8); gut.material = memOwn("gut", "#f0b080", "#ffcf9a", 0.45); gut.metadata = { info: INFO.gut }; tag("소장", v3(-3.4, -9.6, 0), "big");
  // 심장(그림처럼 단순하게)
  const ch = (pos, sc, hex, info, name) => { const m = lumpy(1, pos.x * 3 + 2, 0.08); m.scaling = sc; m.position = pos; m.material = memOwn("ch" + name, hex, hex, 0.5); m.metadata = { info }; tag(name, pos.add(v3(pos.x < 0 ? -1.6 : 1.6, 0, 0)), ""); return m; };
  ch(v3(-1.25, 0.95), new V(1.9, 1.6, 1.6), "#6a7ad8", INFO.ra, "우심방"); ch(v3(-1.0, -1.1), new V(1.9, 2.2, 1.7), "#5a6ac8", INFO.rv, "우심실");
  ch(v3(1.25, 0.95), new V(1.9, 1.6, 1.6), "#e05a66", INFO.la, "좌심방"); ch(v3(1.05, -1.15), new V(2.0, 2.4, 1.8), "#d04a56", INFO.lv, "좌심실");
  // 혈관
  P.mats = { pul: [], sys: [], portal: [], kid: [] };
  VES3.forEach(([pts, r, grp, art, inf], i) => { const m = own("v3" + i, art ? RED : BLUE, 0.25); m.alpha = 0.6; P.mats[grp].push(m); tube(pts.map(([x, y, z = 0]) => new V(x, y, z)), () => r, m, INFO[inf], 12); });
  // 모세 혈관 그물(보라)
  const capM = own("cap3", "#b05aa0", 0.35); P.capM = capM;
  [PUL[0].slice(4, 8), PUL[1].slice(4, 8), SYS[0].slice(4, 8), SYS[1].slice(8, 12), SYS[2].slice(9, 13), SYS[3].slice(9, 13), SYS[4].slice(9, 13)].forEach((seg) => tube(seg.map((q) => q.p), () => 0.1, capM, INFO.cap, 6));
  // 혈액 알갱이
  P.routes = []; for (let k = 0; k < 10; k++) { const pts = [...PUL[k % 2], ...SYS[k % 5].slice(1), PUL[0][0]]; const PP = pts.map((q) => q.p), L = polyLen(PP); P.routes.push({ pts, PP, L, len: L[L.length - 1] }); }
  P.n = 240; P.pp = []; for (let i = 0; i < P.n; i++) P.pp.push({ r: P.routes[i % 10], s0: rr(0, 1), o: new V(rr(-0.14, 0.14), rr(-0.14, 0.14), rr(-0.14, 0.14)) });
  P.D = new Dyn(sphereM(8), P.n, "#ffffff", INFO.blood);
  tag("폐동맥 (정맥혈)", win(27, 99, () => v3(-2.2, 4.8, 0)), "hot"); tag("폐정맥 (동맥혈)", win(27, 99, () => v3(4.0, 3.2, 0)), "hot");
  tag("대동맥", win(0, 27, () => v3(3.9, -2.4, 0)), ""); tag("대정맥", win(0, 27, () => v3(-2.9, -4.2, 0)), ""); tag("간문맥", win(18, 23, () => v3(-3.0, -6.0, 0)), "hot");
  tag("폐순환", win(5, 11, () => v3(0, 6.6, 0)), "hot"); tag("온몸 순환", win(11, 18, () => v3(4.2, -1.8, 0)), "hot");
}
const cBlue = rgbOf(BLOODB), cRed = rgbOf(BLOODR);
function updCirc(t) {
  const P = N3, sp = 3.0;
  P.pp.forEach((o, i) => {
    const r = o.r, s = (o.s0 * r.len + t * sp) % r.len, { p, i: j, u } = alongPoly(r.PP, r.L, s), ox = lerp(r.pts[j - 1].o, r.pts[j].o, u);
    P.D.set(i, p.add(o.o), null, 0.3); P.D.setCol(i, cBlue.map((c, k) => lerp(c, cRed[k], ox)));
  });
  P.D.flush(true);
  const i = stageIdx(t), hi = i === 1 ? ["pul"] : i === 2 ? ["sys", "portal", "kid"] : i === 3 ? ["portal"] : i === 4 ? ["kid"] : null;
  for (const [g, ms] of Object.entries(P.mats)) for (const m of ms) { const on = !hi || hi.includes(g); m.alpha = on ? 0.7 : 0.18; flash(m, on && hi ? 0.3 + 0.2 * Math.sin(t * 4) : 0); }
  P.lungs.forEach((m) => flash(m.material, i === 1 ? 0.3 : 0, "#ffffff"));
}

// ═════════════════════════ ④ 혈관과 모세 혈관 ═════════════════════════
const N4 = {};
INFO.art = "<b>동맥</b> — 심장에서 나가는 혈액이 흐르는 혈관. 높은 혈압을 견디도록 벽이 두껍고 <b>탄력 섬유와 민무늬근</b>이 많다. 맥박이 느껴진다.";
INFO.vein = "<b>정맥</b> — 심장으로 돌아오는 혈액이 흐르는 혈관. 혈압이 낮아 벽이 얇고 안지름이 크며, 거꾸로 흐르지 않게 하는 <b>판막</b>이 있다.";
INFO.endo = "<b>내피</b> — 혈관 안쪽을 덮는 한 층의 납작한 세포. 모세 혈관은 이 한 층만으로 되어 있다.";
INFO.smooth = "<b>민무늬근·탄력 섬유층</b> — 동맥에서 특히 두껍다. 심실이 혈액을 내보낼 때 늘어났다가 되돌아오며 혈액을 계속 밀어 준다.";
INFO.adv = "<b>결합 조직층(바깥막)</b> — 혈관을 둘러싸 형태를 유지하고 주변 조직에 고정한다.";
INFO.vvalve = "<b>정맥의 판막</b> — 혈액이 심장 쪽으로만 흐르게 한다. 거꾸로 흐르려 하면 닫힌다.";
INFO.skm = "<b>골격근</b> — 다리 근육이 수축하면 정맥을 눌러 혈액을 심장 쪽으로 밀어 올린다(근육 펌프). 판막 덕분에 아래로 되돌아가지 않는다.";
INFO.tcell = "<b>조직 세포</b> — 모세 혈관에서 O₂와 영양소를 받고, CO₂와 노폐물을 내보낸다.";
INFO.rbc = "<b>적혈구</b> — 헤모글로빈이 O₂와 결합해 운반한다. 모세 혈관에서는 한 줄로 지나갈 만큼 혈관이 가늘다.";
INFO.o2 = "<b>O₂·영양소</b> — 농도가 높은 혈액에서 낮은 조직 세포로 확산한다.";
INFO.co2 = "<b>CO₂·노폐물</b> — 농도가 높은 조직 세포에서 낮은 혈액으로 확산한다.";
const ST4 = [
  { n: "세 가지 혈관", t0: 0, t1: 4, d: "혈관은 <b>동맥 → 모세 혈관 → 정맥</b> 순서로 이어진다. 앞쪽을 잘라 벽의 두께와 안지름을 비교한다." },
  { n: "동맥: 두껍고 탄력 있는 벽", t0: 4, t1: 9.5, d: "<b>동맥</b>은 심실이 내보낸 혈액의 높은 압력을 받는다. 벽이 두껍고 <b>탄력</b>이 있어 박동마다 늘어났다가 되돌아온다(맥박). 혈액이 빠르게 흐른다." },
  { n: "정맥: 판막과 근육 펌프", t0: 9.5, t1: 16, d: "<b>정맥</b>은 혈압이 낮아 벽이 얇다. 주변 <b>골격근</b>이 수축해 정맥을 누르면 혈액이 위로 밀려 올라가고, <b>판막</b>이 닫혀 거꾸로 흐르지 못한다." },
  { n: "모세 혈관: 물질 교환", t0: 16, t1: 23, d: "<b>모세 혈관</b>은 벽이 한 층의 세포로 되어 있고 혈액이 가장 느리게 흐른다. 혈액의 <b>O₂·영양소</b>는 조직 세포로, 조직 세포의 <b>CO₂·노폐물</b>은 혈액으로 확산한다." },
  { n: "혈압·단면적·속도", t0: 23, t1: 27, d: "혈압은 동맥에서 가장 높고 점점 낮아진다. 모세 혈관은 <b>총단면적</b>이 가장 커서 혈류 <b>속도가 가장 느리다</b>. 그래서 물질 교환이 충분히 일어난다." }];
const CAM4 = [[v3(1, 0, 0), 34, -Math.PI / 2 - 0.35, 1.32], [v3(-10, 0, 0), 19, -Math.PI / 2 - 0.15, 1.38], [v3(-0.5, 0, 0), 19, -Math.PI / 2 - 0.12, 1.4], [v3(10.5, 0, 0), 13.5, -Math.PI / 2 - 0.2, 1.2], [v3(1, 0, 0), 34, -Math.PI / 2 - 0.35, 1.32]];
function shell(r0, r1, h, hex, info, par, a = 1) {   // 카메라 쪽 1/4을 잘라 낸 관 벽
  const g0 = -Math.PI / 2 - 0.2 + Math.PI / 4, n = 72, rings = [], at = (r, y, f) => v3(r * Math.cos(f), y, r * Math.sin(f));
  for (let k = 0; k <= n; k++) { const f = g0 + (1.5 * Math.PI * k) / n; rings.push([at(r0, -h / 2, f), at(r1, -h / 2, f), at(r1, h / 2, f), at(r0, h / 2, f), at(r0, -h / 2, f)]); }
  const m = B.MeshBuilder.CreateRibbon("sh", { pathArray: rings, sideOrientation: B.Mesh.DOUBLESIDE }, scene);
  const caps = [g0, g0 + 1.5 * Math.PI].map((f) => B.MeshBuilder.CreateRibbon("shc", { pathArray: [[at(r0, -h / 2, f), at(r1, -h / 2, f)], [at(r0, h / 2, f), at(r1, h / 2, f)]], sideOrientation: B.Mesh.DOUBLESIDE }, scene));
  const mm = merge([m, ...caps]); mm.material = own("sh" + hex + r0, hex, 0.18); mm.material.alpha = a; mm.parent = par; mm.metadata = { info }; return mm;
}
const PULSE = 1.6, pulse = (t) => bump((t % PULSE) / PULSE, 0.12, 0.08);
const SQ = 3.0, squeeze = (t) => { const f = (t % SQ) / SQ; return smooth(0.05, 0.3, f) * (1 - smooth(0.5, 0.75, f)); };
const ARTC = v3(-10, 0, 0), VEINC = v3(-0.5, 0, 0), H4 = 10;
function vesselGraph(t, i) {
  const cv = $("graph"); if (!cv) return; const g = cv.getContext("2d"), W = cv.width; g.clearRect(0, 0, W, cv.height);
  const L = 64, R = W - 14, X = (x) => L + ((R - L) * x) / 6, names = ["대동맥", "동맥", "세동맥", "모세 혈관", "세정맥", "정맥", "대정맥"];
  const reg = i === 1 ? [0, 1.6] : i === 2 ? [4.4, 6] : i === 3 ? [2.6, 3.4] : null;
  if (reg) { g.fillStyle = "rgba(127,231,255,.13)"; g.fillRect(X(reg[0]), 10, X(reg[1]) - X(reg[0]), 500); }
  const pm = mono([[0, 98], [1, 92], [2, 55], [3, 25], [4, 14], [5, 8], [6, 3]]), pmax = mono([[0, 120], [1, 116], [2, 64], [3, 27]]), pmin = mono([[0, 80], [1, 76], [2, 47], [3, 23]]);
  const ar = mono([[0, 0.03], [1, 0.09], [2, 0.4], [3, 1], [4, 0.72], [5, 0.17], [6, 0.08]]), ve = mono([[0, 1], [1, 0.72], [2, 0.22], [3, 0.03], [4, 0.1], [5, 0.33], [6, 0.48]]);
  const A = axes(g, W, 520, L, R, 16, 170, 0, 6, 0, 125, [], [[0, "0"], [40, "40"], [80, "80"], [120, "120"]], "", null);
  g.fillStyle = "rgba(255,120,120,.25)"; g.beginPath(); for (let k = 0; k <= 60; k++) { const x = (3 * k) / 60; k ? g.lineTo(A.X(x), A.Y(pmax(x))) : g.moveTo(A.X(x), A.Y(pmax(x))); } for (let k = 60; k >= 0; k--) { const x = (3 * k) / 60; g.lineTo(A.X(x), A.Y(pmin(x))); } g.fill();
  curve(g, pm, 0, 6, A.X, A.Y, "#ff7a7a", 3.5, 300);
  const Bv = axes(g, W, 520, L, R, 196, 330, 0, 6, 0, 1.05, [], [], "", null); curve(g, ar, 0, 6, Bv.X, Bv.Y, "#66e09a", 3.5, 300);
  const Cv = axes(g, W, 520, L, R, 356, 490, 0, 6, 0, 1.05, [], [], "", null); curve(g, ve, 0, 6, Cv.X, Cv.Y, "#7fe7ff", 3.5, 300);
  g.font = "17px 'Noto Sans KR'"; g.fillStyle = "#ff7a7a"; g.fillText("혈압 (mmHg) — 띠는 최고·최저 혈압", 74, 34); g.fillStyle = "#66e09a"; g.fillText("총단면적", 74, 214); g.fillStyle = "#7fe7ff"; g.fillText("혈류 속도", 74, 374);
  g.font = "14px 'Noto Sans KR'"; g.fillStyle = "#c9d6e6"; g.textAlign = "center"; names.forEach((n, k) => g.fillText(n, X(k), 512)); g.textAlign = "left";
}
function buildVessel() {
  seed = 21; const P = N4;
  // 동맥
  P.art = new B.TransformNode("art", scene); P.art.position = ARTC;
  shell(0.9, 1.0, H4, "#e09aa4", INFO.endo, P.art); shell(1.0, 1.55, H4, "#d0505a", INFO.smooth, P.art); shell(1.55, 1.72, H4, "#e8c890", INFO.adv, P.art);
  // 정맥
  P.vein = new B.TransformNode("vein", scene); P.vein.position = VEINC;
  shell(1.5, 1.57, H4, "#a8a0d8", INFO.endo, P.vein); shell(1.57, 1.72, H4, "#6a6ad8", INFO.smooth, P.vein); shell(1.72, 1.82, H4, "#d8c8a0", INFO.adv, P.vein);
  P.valves = [];
  const vfM = own("vf", "#ffcf6a", 0.4); vfM.backFaceCulling = false;
  for (const y of [-2.6, 2.4]) { const pair = []; for (const s of [-1, 1]) { const piv = new B.TransformNode("vp", scene); piv.parent = P.vein; piv.position = v3(1.5 * s, y, 0);
      const A = [], Bp = []; for (let k = 0; k <= 32; k++) { const ph = -Math.PI / 2 + (Math.PI * k) / 32; A.push(v3(-s * 1.48 * (1 - Math.cos(ph)), 0, 1.48 * Math.sin(ph))); Bp.push(v3(-s * 1.48, 0, 1.48 * Math.sin(ph))); }
      const f = B.MeshBuilder.CreateRibbon("vf", { pathArray: [A, Bp], sideOrientation: B.Mesh.DOUBLESIDE }, scene); f.parent = piv; f.material = vfM; f.metadata = { info: INFO.vvalve }; pair.push({ piv, s }); }
    P.valves.push(pair); }
  P.musc = [-1, 1].map((s) => { const m = lumpy(1, 2 + s, 0.1); m.scaling = new V(1.5, 5.2, 2.2); m.position = VEINC.add(v3(2.9 * s, -0.2, 0.4)); m.material = memOwn("skm" + s, "#c8505a", "#ff9090", 0.55); m.metadata = { info: INFO.skm }; return m; });
  // 모세 혈관망
  const C0 = 6.2, C1 = 14.8; P.cap = [];
  tube([v3(C0 - 1.4, 0, 0), v3(C0, 0, 0)], () => 0.55, own("arl", RED, 0.25), INFO.art, 16); tube([v3(C1, 0, 0), v3(C1 + 1.4, 0, 0)], () => 0.6, own("vnl", BLUE, 0.25), INFO.vein, 16);
  const capM = own("capw", "#e6a0b0", 0.25); capM.alpha = 0.38; capM.backFaceCulling = false;
  for (const yo of [-1.6, 0, 1.6]) { const pts = []; for (let k = 0; k <= 30; k++) { const u = k / 30, x = lerp(C0, C1, u); pts.push(v3(x, yo * Math.sin(Math.PI * u) + 0.25 * Math.sin(u * 9 + yo), 0.4 * Math.sin(u * 7 + yo))); }
    const m = tube(pts, () => 0.36, capM, INFO.cap, 18); const L = polyLen(pts); P.cap.push({ pts, L, len: L[L.length - 1] }); }
  P.cells = []; const cellM = memOwn("tcell", "#f0b878", "#ffd8a0", 0.5);
  for (const [x, y] of [[8, 2.9], [10.5, 3.2], [13, 2.9], [8, -2.9], [10.5, -3.2], [13, -2.9], [9.2, 0.85], [11.8, -0.85]]) { const m = lumpy(1, x + y, 0.14); m.scaling = new V(1.5, 1.05, 1.2); m.position = v3(x, y, 0.2); m.material = cellM; m.metadata = { info: INFO.tcell }; P.cells.push(m.position); }
  // 혈구와 물질
  P.nA = 70; P.nV = 70; P.nC = 36; P.rb = new Dyn(sphereM(10), P.nA + P.nV + P.nC, BLOODR, INFO.rbc); P.rbd = [];
  for (let i = 0; i < P.nA + P.nV + P.nC; i++) P.rbd.push({ s0: rr(0, 1), r: Math.sqrt(rnd()) * 0.75, a: rr(0, 6.283), d: randDir() });
  P.nX = 48; P.ex = new Dyn(sphereM(6), P.nX, "#ffffff", INFO.o2); P.exd = [];
  for (let k = 0; k < P.nX; k++) { const out = k % 2 === 0, c = P.cap[k % 3], u = rr(0.15, 0.85); P.exd.push({ out, kind: (k >> 1) % 2, cap: alongPoly(c.pts, c.L, u * c.len).p, cell: P.cells[k % 8].add(new V(rr(-0.4, 0.4), rr(-0.3, 0.3), rr(-0.3, 0.3))), ph: rr(0, 1), u }); }
  tag("동맥", v3(-10, 6.2, 0), "big"); tag("정맥", v3(-0.5, 6.2, 0), "big"); tag("모세 혈관", v3(10.5, 5.0, 0), "big");
  tag("↑ 심장에서", win(0, 9.5, () => v3(-10, -5.9, 0)), "dim"); tag("↑ 심장으로", win(0, 16, () => v3(-0.5, -5.9, 0)), "dim"); tag("세동맥 →", win(0, 99, () => v3(5.0, -1.1, 0)), "dim"); tag("→ 세정맥", win(0, 99, () => v3(16.0, -1.1, 0)), "dim");
  tag("내피", win(4, 9.5, () => v3(-10.9, -3.2, -0.6)), ""); tag("민무늬근·탄력 섬유", win(4, 9.5, () => v3(-11.8, -1.6, -0.9)), "hot"); tag("결합 조직", win(4, 9.5, () => v3(-12.4, 0.2, -0.9)), "");
  tag("판막", win(9.5, 16, () => VEINC.add(v3(0, 3.1, -1.8))), "hot"); tag("판막", win(9.5, 16, () => VEINC.add(v3(0, -1.9, -1.8))), "hot"); tag("골격근", win(9.5, 16, () => VEINC.add(v3(-3.0, 3.4, -1))), "na");
  tag("근육 수축 → 정맥을 누름", win(9.5, 16, () => (squeeze(TL.t) > 0.4 ? VEINC.add(v3(3.2, 4.4, -1)) : null)), "hot");
  tag("O₂·영양소 →", win(16, 23, () => v3(10.4, 1.9, -1.2)), "hot"); tag("← CO₂·노폐물", win(16, 23, () => v3(10.4, -2.0, -1.2)), "na"); tag("조직 세포", win(16, 23, () => v3(13, 4.3, 0)), ""); tag("적혈구 한 줄", win(16, 23, () => v3(7.4, 0.9, -0.8)), "");
}
const cA = rgbOf(BLOODR), cV = rgbOf(BLOODB), cO2 = rgbOf("#ff7a7a"), cNu = rgbOf("#ffd24a"), cCO = rgbOf("#b8c4d4"), cWa = rgbOf("#c58cff");
function updVessel(t) {
  const P = N4, pu = pulse(t), sq = squeeze(t), i = stageIdx(t);
  P.art.scaling.set(1 + 0.09 * pu, 1, 1 + 0.09 * pu); P.vein.scaling.set(1 - 0.22 * sq, 1, 1);
  P.musc.forEach((m, k) => { m.scaling.x = 1.5 * (1 + 0.35 * sq); m.position.x = VEINC.x + (k ? 1 : -1) * (2.9 - 0.35 * sq); flash(m.material, i === 2 ? 0.5 * sq : 0, "#ffb0b0"); });
  // 정맥 판막: 위쪽 판막은 수축할 때 열리고, 아래쪽 판막은 수축할 때 닫힌다
  const f = (t % SQ) / SQ, back = smooth(0.5, 0.62, f) * (1 - smooth(0.85, 1, f));
  P.valves.forEach((pair, k) => { const open = k === 1 ? sq : clamp(1 - sq - back * 0); pair.forEach(({ piv, s }) => { piv.rotation.z = -s * lerp(0.35, 1.38, open); piv.scaling.z = lerp(1, 0.45, open); }); });
  // 동맥 혈액: 박동마다 빠르게
  const sA = t * 2.4 + 3.2 * Math.floor(t / PULSE) + 3.2 * smooth(0.05, 0.35, (t % PULSE) / PULSE);
  const sV = t * 0.25 + 2.6 * Math.floor(t / SQ) + 2.6 * smooth(0.05, 0.4, (t % SQ) / SQ);
  let n = 0;
  for (; n < P.nA; n++) { const o = P.rbd[n], y = ((o.s0 * H4 + sA) % (H4 - 0.6)) - H4 / 2 + 0.3, r = o.r * 0.85 * (1 + 0.09 * pu);
    P.rb.set(n, ARTC.add(v3(r * Math.cos(o.a), y, r * Math.sin(o.a))), o.d, 0.42, 0.15, 0.42); P.rb.setCol(n, cA); }
  for (let k = 0; k < P.nV; k++, n++) { const o = P.rbd[n], y = ((o.s0 * H4 + sV) % (H4 - 0.6)) - H4 / 2 + 0.3, r = o.r * 1.4;
    P.rb.set(n, VEINC.add(v3(r * Math.cos(o.a) * (1 - 0.22 * sq), y, r * Math.sin(o.a))), o.d, 0.42, 0.15, 0.42); P.rb.setCol(n, cV); }
  for (let k = 0; k < P.nC; k++, n++) { const o = P.rbd[n], c = P.cap[k % 3], s = (o.s0 * c.len + t * 0.55) % c.len, { p, i: j } = alongPoly(c.pts, c.L, s), u = s / c.len, d = c.pts[j].subtract(c.pts[j - 1]);
    P.rb.set(n, p, d, 0.5, 0.17, 0.5); P.rb.setCol(n, cA.map((x, q) => lerp(x, cV[q], smooth(0.15, 0.85, u)))); }
  P.rb.flush(true);
  P.exd.forEach((o, k) => { const ph = (t * 0.35 + o.ph) % 1, a = o.out ? o.cap : o.cell, b = o.out ? o.cell : o.cap, p = V.Lerp(a, b, smooth(0.1, 0.9, ph));
    const vis = t >= 16 && t < 23 ? Math.sin(Math.PI * ph) : 0; P.ex.set(k, p, null, 0.2 * vis);
    P.ex.setCol(k, o.out ? (o.kind ? cNu : cO2) : o.kind ? cWa : cCO); });
  P.ex.flush(true);
}

// ═════════════════════════ 탭 ═════════════════════════
const lg = (a) => `<div class="legend">${a.map(([c, n]) => `<span><i style="background:${c}"></i>${n}</span>`).join("")}</div>`;
function hlRows(id, i, map) { const el = $(id); if (!el) return; el.querySelectorAll("tr[data-s]").forEach((r) => { const m = map(+r.dataset.s); r.classList.toggle("hl", m === i || (m instanceof Array && m.includes(i))); }); }
const CAM3 = [[v3(0, 0, 0), 49, -Math.PI / 2 - 0.2, 1.45], [v3(0, 3.6, 0), 27, -Math.PI / 2 - 0.12, 1.45], [v3(0, 0, 0), 49, -Math.PI / 2 - 0.2, 1.45], [v3(-2.4, -6.4, 0), 21, -Math.PI / 2 - 0.15, 1.4], [v3(2.4, -5.0, 0), 20, -Math.PI / 2 - 0.15, 1.4], [v3(0, 2.4, 0), 29, -Math.PI / 2, 1.45]];
const TABS = {
  struct: { name: "① 심장의 구조", unit: "s", build: buildStruct, update: updStruct, dur: 33, stages: ST1, noGlow: true, cam: CAM1[0], onStage: (i) => camTo(...CAM1[i]),
    ui: (t, i) => hlRows("ftab", i, (s) => s),
    panel: () => `<section class="card"><h2>심장의 구조와 혈액의 흐름</h2>
      <p>심장은 <b>2심방 2심실</b>로 된 근육 펌프이다. 앞쪽을 잘라 안을 보이게 했다. 그림의 <b>왼쪽이 몸의 오른쪽</b>이다(마주 보는 사람의 심장).</p>${lg([[BLOODB, "정맥혈 (O₂ 적음)"], [BLOODR, "동맥혈 (O₂ 많음)"]])}</section>
      ${stagesCard()}
      <section class="card"><h3>혈액이 지나는 길</h3><table class="cmp pt" id="ftab"><tr><th>들어오는 곳</th><th>방</th><th>판막</th><th>나가는 곳</th></tr>
        <tr data-s="2"><td>상·하대정맥</td><td>우심방 → 우심실</td><td>삼첨판</td><td></td></tr>
        <tr data-s="3"><td></td><td>우심실</td><td>폐동맥판</td><td>폐동맥 → 폐</td></tr>
        <tr data-s="4"><td>폐정맥</td><td>좌심방 → 좌심실</td><td>이첨판</td><td></td></tr>
        <tr data-s="5"><td></td><td>좌심실</td><td>대동맥판</td><td>대동맥 → 온몸</td></tr></table>
        <ul><li>심방은 혈액을 <b>받는</b> 방, 심실은 혈액을 <b>내보내는</b> 방이다. 그래서 심실 벽이 더 두껍다.</li>
        <li>좌심실은 온몸으로 보내야 해서 벽이 가장 두껍다. 우심실은 가까운 폐로 보낸다.</li>
        <li>오른쪽 심장에는 정맥혈, 왼쪽 심장에는 동맥혈이 흐르고 <b>중격</b>이 둘을 나눈다.</li></ul></section>
      ${selCard}` },
  cycle: { name: "② 심장 주기", unit: "s", build: buildCycle, update: updCycle, dur: 12, stages: ST2, cam: [v3(0.3, 0.2, 0), 21, -Math.PI / 2 - 0.2, 1.45], graph: (t) => graphCycle(t),
    meter: (t) => { const u = tau2(t); return ["좌심실", `${Math.round(pLV(u))} mmHg · ${Math.round(vLV(u))} mL`]; },
    ui: (t, i) => hlRows("vtab", i, (s) => s),
    panel: () => `<section class="card"><h2>심장 주기 — 한 번의 박동</h2>
      <p>한 번의 박동(약 0.8초, 1분에 75회)을 <b>15배 느리게</b> 보여 준다. 판막은 양쪽의 <b>압력 차</b>로만 열리고 닫힌다. 노란 빛은 흥분(전기 신호)이 퍼지는 길이다.</p>${lg([[BLOODB, "정맥혈"], [BLOODR, "동맥혈"], ["#ffd24a", "흥분 전도"]])}</section>
      <section class="card"><h3>압력·부피·심전도</h3><canvas id="graph" class="gr" width="760" height="600"></canvas><p style="font-size:12.5px">왼쪽 심장의 값이다. 세로 흰 선이 지금 시각이다. 판막이 닫힐 때 심음이 난다.</p></section>
      ${stagesCard()}
      <section class="card"><h3>단계마다 판막</h3><table class="cmp pt" id="vtab"><tr><th>단계</th><th>방실판</th><th>반월판</th><th>심실 부피</th></tr>
        <tr data-s="0"><td>심방 수축</td><td>열림</td><td>닫힘</td><td>조금 늘어남</td></tr>
        <tr data-s="1"><td>등용적 수축</td><td><b>닫힘</b></td><td>닫힘</td><td>그대로</td></tr>
        <tr data-s="2"><td>심실 박출</td><td>닫힘</td><td><b>열림</b></td><td>줄어듦</td></tr>
        <tr data-s="3"><td>등용적 이완</td><td>닫힘</td><td><b>닫힘</b></td><td>그대로</td></tr>
        <tr data-s="4"><td>심실 충만</td><td><b>열림</b></td><td>닫힘</td><td>늘어남</td></tr></table></section>
      <section class="card"><h3>흥분 전도와 심전도</h3><ul><li><b>동방 결절 → 심방 → 방실 결절 → 히스 다발 → 푸르키네 섬유 → 심실</b> 순서로 흥분이 퍼진다.</li>
        <li>심장은 신경이 끊어져도 스스로 뛴다(<b>자동성</b>). 자율 신경은 박동 속도만 조절한다(교감 신경 ↑, 부교감 신경 ↓).</li>
        <li>심전도의 <b>P파</b>는 심방의 흥분, <b>QRS파</b>는 심실의 흥분, <b>T파</b>는 심실의 회복(재분극)이다.</li>
        <li>1회 박출량 = 확장기 말 부피 − 수축기 말 부피 ≈ 130 − 60 = <b>70 mL</b>.</li></ul></section>
      ${selCard}` },
  circ: { name: "③ 폐순환과 온몸 순환", unit: "s", build: buildCirc, update: updCirc, dur: 31, stages: ST3, noGlow: true, cam: CAM3[0], onStage: (i) => camTo(...CAM3[i]),
    ui: (t, i) => hlRows("ctab", i, (s) => s),
    panel: () => `<section class="card"><h2>폐순환과 온몸 순환</h2>
      <p>심장을 가운데에 두고 혈액이 도는 두 길을 그렸다. 알갱이 하나가 혈액 한 덩이이다. 폐를 지나면 빨갛게, 조직을 지나면 파랗게 바뀐다.</p>${lg([[BLOODB, "정맥혈"], [BLOODR, "동맥혈"], ["#b05aa0", "모세 혈관"]])}</section>
      ${stagesCard()}
      <section class="card"><h3>두 순환 비교</h3><table class="cmp pt" id="ctab"><tr><th></th><th>폐순환</th><th>온몸 순환</th></tr>
        <tr data-s="1"><td>경로</td><td>우심실 → 폐동맥 → 폐 → 폐정맥 → 좌심방</td><td></td></tr>
        <tr data-s="2"><td>경로</td><td></td><td>좌심실 → 대동맥 → 온몸 → 대정맥 → 우심방</td></tr>
        <tr><td>모세 혈관에서</td><td>CO₂ 내보냄, O₂ 받음</td><td>O₂·영양소 줌, CO₂·노폐물 받음</td></tr>
        <tr data-s="5"><td>혈액 변화</td><td>정맥혈 → 동맥혈</td><td>동맥혈 → 정맥혈</td></tr></table>
        <ul><li><b>폐동맥</b>에는 정맥혈, <b>폐정맥</b>에는 동맥혈이 흐른다.</li>
        <li>소장에서 흡수한 영양소는 <b>간문맥</b>을 거쳐 간으로 먼저 간다.</li>
        <li>콩팥정맥의 혈액은 요소 같은 노폐물이 가장 적다. 간정맥의 혈액은 식사 뒤 포도당이 많아지기 전에 간에서 조절된다.</li></ul></section>
      ${selCard}` },
  vessel: { name: "④ 혈관과 물질 교환", unit: "s", build: buildVessel, update: updVessel, dur: 27, stages: ST4, noGlow: true, cam: CAM4[0], onStage: (i) => camTo(...CAM4[i]), graph: (t, i) => vesselGraph(t, i),
    ui: (t, i) => hlRows("btab", i, (s) => s),
    panel: () => `<section class="card"><h2>혈관과 모세 혈관의 물질 교환</h2>
      <p>세 혈관의 앞쪽을 잘라 벽을 비교한다. 혈관 벽은 안쪽부터 <b>내피 → 민무늬근·탄력 섬유 → 결합 조직</b>이다.</p>${lg([[BLOODR, "동맥혈"], [BLOODB, "정맥혈"], ["#ff7a7a", "O₂"], ["#ffd24a", "영양소"], ["#b8c4d4", "CO₂"], ["#c58cff", "노폐물"]])}</section>
      ${stagesCard()}
      <section class="card"><h3>세 혈관 비교</h3><table class="cmp pt" id="btab"><tr><th></th><th>동맥</th><th>모세 혈관</th><th>정맥</th></tr>
        <tr data-s="1"><td>벽</td><td>두껍고 탄력 큼</td><td>한 층의 세포</td><td>얇음</td></tr>
        <tr data-s="2"><td>판막</td><td>없음</td><td>없음</td><td>있음</td></tr>
        <tr><td>혈압</td><td>가장 높음</td><td>중간</td><td>가장 낮음</td></tr>
        <tr data-s="3"><td>혈류 속도</td><td>빠름</td><td>가장 느림</td><td>중간</td></tr>
        <tr data-s="4"><td>총단면적</td><td>작음</td><td>가장 큼</td><td>중간</td></tr></table></section>
      <section class="card"><h3>혈관을 따라 변하는 값</h3><canvas id="graph" class="gr" width="760" height="520"></canvas><p style="font-size:12.5px">혈압은 실제 값(mmHg), 총단면적과 속도는 크기만 비교한 그림이다. 속도는 총단면적이 클수록 느리다.</p></section>
      ${selCard}` },
};
