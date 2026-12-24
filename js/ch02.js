// 歷代志下第二章：向泰爾王希蘭要香柏木和巧匠
import { Actor, G, P2, R, bg, dustUp, glint, later, onUpdate, people, play, tally, tween } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { cast, heaven, holding, sparkle } from './actors.js';
import { openGround } from './kingdom.js';
import { cedarPorch } from './citadel.js';
import { harbour } from './temple.js';

async function toHiram() {
  cedarPorch(SKY.morning, { mood: 'rest', throne: 12.6 }); const king = cast('所羅門', 12.6, { z: -1.3, face: 'sit' }), scribe = cast('書記', 10, { z: -1, face: 'sit' }), envoy = people([['messenger', 7.6, -0.9, 'clay']])[0]; new Actor('scroll:open', 10.8, -0.5, { scale: 0.44 }); await arrive(10.4, '走進所羅門的宮');
  await tell(1, 2, { '建造殿宇': () => { king.named(2.4); play('chime'); }, '七萬扛抬的': () => { bg(tally('扛抬的', 0, 70000, '人', 1.2)); play('step'); }, '八萬在山上': () => { bg(tally('鑿石頭的', 0, 80000, '人', 1.2)); play('dig'); } });
  await tell(3, 6, { '運香柏木與我父': 'breath', '焚燒美香': () => { glimpse('goldaltar', 10.4, pictureHeight(), { size: 1.7, seconds: 4 }); play('scribble'); }, '這是以色列人永遠的定例': 'chime', '我們的　神至大': () => { king.face('up'); const light = heaven(12.6, { rest: 0.4 }); light.pulse(2.6); play('light'); }, '天和天上的天': 'star', '我是誰': () => { king.face('bow'); play('heart'); } });
  await tell(7, 10, { '差一個巧匠來': 'scribble', '紫色、朱紅色、藍色線': () => { ['#7040a0', '#c83040', '#3060c0'].forEach((colour, index) => later(index * 0.4, () => { glint(10.4 + (index - 1) * 1.4, pictureHeight() - 1, -2, colour, 24); play('pop'); })); }, '從黎巴嫩運些': () => glimpse('logs', 10.4, pictureHeight(), { size: 1.8, seconds: 4 }), '高大出奇': 'harp', '小麥二萬歌珥': () => { bg(tally('小麥', 0, 20000, '歌珥', 1.2)); envoy.face('bow'); later(1.4, () => { bg(walkTo(envoy, -10, -0.9, true)); play('step'); }); } }, { endHold: 2.4 }); await close();
}

async function huramAbi() {
  harbour({ ...SKY.gold }, { ship: null, mood: 'sea' }); const king = cast('希蘭', 11.8, { z: -0.7, flip: true }), envoy = people([['messenger', 9.8, -0.6, 'clay']])[0], smith = cast('戶蘭', 13.6, { z: -0.9 }), rafts = [0, 1, 2].map(index => new Actor('timberraft', 26 + index * 9, -5.2 - index * 1.2, { scale: 0.9 - index * 0.08, sink: 0, y: 0 })); onUpdate(() => rafts.forEach((raft, index) => { raft.p.y = Math.sin(G.time * 1.2 + index) * 0.06; })); await arrive(10.4, '走到泰爾的海邊', { pitch: 13, up: [4, 3.2], lane: 1.3 });
  await tell(11, 12, { '寫信回答': () => { king.named(2.4); play('scribble'); }, '愛他的子民': 'heart', '創造天地的': () => { king.face('up'); play('light'); const light = heaven(11.8, { rest: 0.4 }); light.pulse(2.2); } });
  await tell(13, 16, { '精巧有聰明的人': () => { smith.named(2.8); play('chime'); sparkle(smith, '#ffd080', 24, 1.6); }, '善用金、銀、銅': () => { const row = pictureRow(['ingots', 'bronzeurn', 'marble'], 10.4, pictureHeight() + 0.4, { size: 1.4 }); row.show(); later(4.6, () => row.hide()); play('clang'); }, '精於雕刻': 'dig', '紮成筏子': () => { rafts.forEach(raft => { const from = raft.p.x; bg(tween(12, t => { raft.p.x = from - 34 * t; }, t => t)); }); play('splash'); play('wind'); }, '運到耶路撒冷': 'harp' }, { endHold: 3 }); await close();
}

async function theCount() {
  openGround({ ...SKY.scorch, place: 'judea' }, { mood: 'hold', width: 130, hill: 1.4, trees: [[27, -5.8, 'olive']] }); [2, 7, 12.6, 18].forEach((x, index) => new Actor('hallstone', x, -3 - index % 2 * 0.6, { scale: 0.62 + index % 2 * 0.1 })); const cutters = people((P2() ? [['mason', 7.6, -1.9, 'clay'], ['cutter', 13.4, -2, 'moss']] : [['mason', 3.4, -1.9, 'clay'], ['cutter', 8.4, -2, 'moss'], ['mason', 13.8, -1.9, 'ash'], ['cutter', 18.8, -2, 'ochre']])); cutters.forEach(person => person.face('dig')); const bearers = people((P2() ? [-1, -2.6] : [0, -1.6, -3.2]).map((x, index) => [['father', 'servant', 'youth'][index], x, -0.7, ['clay', 'ash', 'moss'][index]]), { sp: 1 }); bearers.forEach(person => holding(person, 'hallstone', { dx: 0, dy: 1.6, scale: 0.22 })); let next = 0; onUpdate(dt => { next -= dt; if (next < 0) { next = 0.7 + R(); const one = cutters[Math.floor(R() * cutters.length)]; dustUp(one.p.x + 0.6, 0.6, 5); play('dig'); } }); await arrive(10.4, '走到山上鑿石頭的地方'); bearers.forEach(person => bg(walkTo(person, person.p.x + 15, person.p.z)));
  await tell(17, 18, { '所有寄居的外邦人': 'breath', '十五萬三千六百名': () => { bg(tally('共有', 0, 153600, '名', 2)); play('drum'); }, '七萬人扛抬': 'step', '三千六百人督理': 'chime' }, { endHold: 2.6 }); await close(1.6);
}

export const SCENES = [toHiram, huramAbi, theCount];
