// 開場畫面：殿裡的幔子。藍色、紫色、朱紅色線和細麻織成，書名一針一針繡在上面；點一下，繡線變成金的，幔子往兩邊拉開，裡面是雲充滿了殿的光；章節清單出現時，書名移到旁邊
import { T, rig, camera, view, tween, tweenEnv, wait, bg, onUpdate, lerp, flash, abortAll, NOISE } from './engine.js';
import { stage, shared, GLYPH } from './world.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R, P } from './stagecraft.js';
import { play, setMood } from './audio.js';
import { BOOK } from './book.js';
import { Actor, glow, later } from './kit.js';
import { cast } from './actors.js';
import { gloryCloud, goldenHall } from './temple.js';
import { hangVeil } from './veil.js';

const TITLE = BOOK.name, { uTime } = shared, MIDDLE = 9; // 畫面的中間
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: MIDDLE, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); } // 開場沒有字幕，不必替字幕留位置
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ── 書名的格子：每一格知道自己上下左右有沒有鄰居 ──
function cells({ gap = 1.7, rows = [TITLE] } = {}) {
  const W = 11, H = 11, out = [], lines = rows.map(row => [...row].map(char => GLYPH[char]));
  lines.forEach((glyphs, line) => glyphs.forEach((glyph, index) => { const ox = (index - (glyphs.length - 1) / 2) * (W + gap), oy = ((lines.length - 1) / 2 - line) * (H + gap), has = (i, j) => glyph[j]?.[i] === '#';
    glyph.forEach((row, j) => [...row].forEach((char, i) => { if (char === '#') out.push({ i, j, x: ox + i - (W - 1) / 2, y: oy + (H - 1) / 2 - j, l: has(i - 1, j), r: has(i + 1, j), u: has(i, j - 1), d: has(i, j + 1) }); })); }));
  const span = (size, count) => size * count + gap * (count - 1); out.w = span(W, Math.max(...lines.map(line => line.length))); out.h = span(H, lines.length); return out;
}
// ═════════ 書名是繡上去的：一格一針，交叉的十字繡 ═════════
const VERTEX = `attribute vec2 corner;attribute vec2 seat;attribute vec2 trait;varying vec2 vCorner,vTrait;void main(){vCorner=corner;vTrait=trait;gl_Position=projectionMatrix*modelViewMatrix*vec4(seat+corner*.56,0.,1.);}`;
const FRAGMENT = `varying vec2 vCorner,vTrait;uniform float uTime,sewn,lit;
  void main(){vec2 p=(floor((vCorner*.5+.5)*13.)+.5)/13.*2.-1.;float a=abs(p.x-p.y),b=abs(p.x+p.y),first=smoothstep(0.,.5,(sewn*1.04-vTrait.x)*60.),second=smoothstep(.5,1.,(sewn*1.04-vTrait.x)*60.);
    float up=step(a,.72)*step(p.x*.5+.5,first*1.2),down=step(b,.72)*step(p.x*.5+.5,second*1.2);float on=max(up,down);if(on<.5||max(abs(p.x),abs(p.y))>.98)discard;
    float twist=.5+.5*sin((down>.5?(p.x-p.y):(p.x+p.y))*15.);float edge=down>.5?smoothstep(.74,.2,b):smoothstep(.74,.2,a)*(1.-.35*down);float k=clamp((lit*1.2-vTrait.x)*6.,0.,1.),wave=.5+.5*sin(uTime*1.6+vTrait.x*22.);
    vec3 linen=mix(vec3(.34,.33,.40),vec3(.86,.84,.80),edge*.75+twist*.25),gold=mix(vec3(.52,.24,.03),vec3(1.,.72,.24),edge*.6+twist*.3+wave*.14)*1.15;vec3 c=mix(linen,gold,k)+vec3(1.,.9,.6)*k*(1.-k)*2.2;gl_FragColor=vec4(c,1.);}`;
function stitches(rows) { // trait = 第幾針、自己的亂數；照寫字的順序一個字一個字繡
  const grid = cells({ gap: 1.6, rows }), corner = [], seat = [], trait = [], index = []; grid.forEach((cell, order) => { const first = corner.length / 2; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { corner.push(x, y); seat.push(cell.x, cell.y); trait.push(order / grid.length, cell.i); } index.push(first, first + 1, first + 2, first, first + 2, first + 3); });
  const geometry = new T.BufferGeometry(); geometry.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(corner.length / 2 * 3), 3)); geometry.setAttribute('corner', new T.Float32BufferAttribute(corner, 2)); geometry.setAttribute('seat', new T.Float32BufferAttribute(seat, 2)); geometry.setAttribute('trait', new T.Float32BufferAttribute(trait, 2)); geometry.setIndex(index); return { geometry, grid, w: grid.w + 1, h: grid.h + 1 };
}
export function openingScene() {
  start(); const tall = view.portrait, lift = tall ? (view.h < 680 ? 0.08 : 0) : view.h < 480 ? 0.13 : 0; // 螢幕矮的手機，畫面往上移，經文才不會蓋到人
  const sewing = stitches(tall ? ['歷代', '志下'] : [TITLE]); goldenHall({ inner: true, ark: true, centre: MIDDLE, light: 0.9, mood: 'still' }); const cloud = gloryCloud(MIDDLE, { width: tall ? 9 : 18, high: 6 }), king = cast('所羅門', MIDDLE + (tall ? 0.3 : 0.5), { z: -0.7, face: 'up', scale: 1.2 }), warm = { k: 0.35 }; glow(MIDDLE, 3.4, 1.6, () => warm.k, { c: '#ffc878', dist: 22, k: 24 });
  spawn(MIDDLE - (tall ? 1.5 : 2), 0.7, { bounds: [0, 18, -3, 4] }); face('up'); input.lock = true; cam({ half: tall ? 5.2 : 9.6, dist: 10, pitch: 8, up: tall ? 4.8 : 3, ly: -lift });
  // 書名：擺在幔子的上半，大小跟著畫面算；扁的畫面照高度縮小
  const depth = -1.5, y0 = tall ? 7.4 : 5.4, uniforms = { uTime, sewn: { value: 0 }, lit: { value: 0 } }, title = new T.Mesh(sewing.geometry, new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, depthTest: false, vertexShader: VERTEX, fragmentShader: FRAGMENT }));
  title.position.set(MIDDLE, y0, depth); title.renderOrder = 6; title.frustumCulled = false; stage.add(title);
  const top = parseFloat(getComputedStyle($('cover')).paddingTop) || 20, want = tall ? Math.min(view.w * 0.8, view.h * 0.3 * sewing.w / sewing.h) : Math.min(view.w * 0.6, view.h * 0.27 * sewing.w / sewing.h), tallness = sewing.h * want / sewing.w, goalY = top + tallness / 2 + (tall ? 12 : 8) + lift * view.h, scale = want / (spot(y0, depth).u * sewing.w); title.scale.setScalar(scale);
  for (let i = 0; i < 30; i++) { const now = spot(title.position.y, depth); title.position.y += (now.py - goalY) / now.u; }
  const veil = hangVeil(MIDDLE, { z: -1.7, width: tall ? 8 : 17, high: tall ? 21 : 15, hem: title.position.y - 0.72 - sewing.h * scale / 2 - 0.45, valance: true }); // 書名繡在幔子上面那一段素色的邊上，那一段不拉開
  // 針尖的一點亮光，跟著繡到的地方走
  onUpdate(dt => { const k = uniforms.sewn.value; if (k > 0.01 && k < 0.99 && R() < dt * 40) { const cell = sewing.grid[Math.min(sewing.grid.length - 1, Math.floor(k * 1.04 * sewing.grid.length))]; P().emit({ x: MIDDLE + cell.x * scale, y: title.position.y + cell.y * scale, z: depth + 0.05, vx: (R() - 0.5) * 0.5, vy: (R() - 0.3) * 0.6, life: 0.7, size: 0.06, color: '#fff4d0', bright: 1.8 }); } if (R() < dt * (1 + uniforms.lit.value * 12)) P().emit({ x: MIDDLE + (R() - 0.5) * 16, y: 1 + R() * 5, z: -1 + R() * 2, vx: 0.1, vy: 0.5, life: 3, size: 0.05, color: '#ffd880', bright: 1.3, sw: 0.6 }); });
  dawn(1.6); let quick = false; bg((async () => { await wait(0.5); play('harp'); await tween(3.4, t => { if (!quick) uniforms.sewn.value = t; }, t => t); })());
  let risen = false;
  const reveal = () => { if (risen) return; risen = true; king.face('pray'); play('horn'); later(0.8, () => play('harp')); later(1.8, () => play('chime')); bg(tweenEnv({ bloom: 0.5, vig: 0.4 }, 3)); bg(veil.shine(0.5, 1.6)); bg(tween(3, t => { warm.k = 0.35 + t * 0.45; })); bg(tween(2.6, t => { uniforms.lit.value = t; }, t => t)); later(0.9, () => { bg(veil.open(1, 3.6)); cloud.to(0.6, 3); play('light'); }); };
  return { reveal, enter: () => {
    if (uniforms.sewn.value < 1) { quick = true; const from = uniforms.sewn.value; bg(tween(0.7, t => { uniforms.sewn.value = from + (1 - from) * t; })); }
    reveal(); const from = title.position.y, to = from + lift * view.h / spot(from, depth).u; if (lift) bg(tween(1.8, t => { title.position.y = lerp(from, to, t); })); // 書名升回原來的高度
    return dock({ y: to, z: depth, w: sewing.w * scale, h: sewing.h * scale * (tall ? 1.2 : 2) }, 1.8);
  } };
}
