// 歷代志下第三章：在摩利亞山上建造耶和華的殿
import { Actor, P2, bg, dustUp, glint, glow, later, people, play, tally, tween } from './kit.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { callOut, cast, heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { CHERUB, goldenHall, templeCourt } from './temple.js';
import { pattern } from './choir.js';
import { hangVeil } from './veil.js';
import { quake } from './battle.js';

async function mountMoriah() {
  // 同一座山：從前阿珥楠打麥子的禾場，亞伯拉罕也來過這裡
  openGround({ ...SKY.dawn, place: 'moriah' }, { mood: 'still', hill: 1.4, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: null }); new Actor('threshingfloor', 13.6, -2.2, { scale: 1, shadow: false, y: 0.62 }); const altar = new Actor('altar:1', 13.6, -2.6, { scale: 0.8 }), king = cast('所羅門', 10.4, { z: -1 }), builders = people([['mason', 7.8, -1.4, 'clay'], ['cutter', 6.4, -1, 'moss']]), plan = pattern(P2() ? 10.8 : 13, { base: P2() ? 4 : 2.6, scale: P2() ? 0.7 : 0.8 }); void altar; await arrive(9.6, '走上摩利亞山');
  await tell(1, 2, { '向他父大衛顯現的': () => { king.named(2.4); const light = heaven(13.6, { rest: 0.5 }); light.pulse(2.6); play('light'); }, '阿珥楠的禾場上': () => { glint(13.6, 1.2, -1.8, '#f8dc90', 30); play('chime'); }, '開工建造': () => { bg(plan.draw(0.4, 5)); play('dig'); builders.forEach(person => person.face('smith')); }, '二月初二日': () => { bg(plan.draw(1, 4)); play('harp'); } }, { endHold: 3 }); await close();
}

async function overlaidWithGold() {
  goldenHall({ furnished: false, centre: 10.4, lamps: P2() ? [7.4, 13.4] : [4.4, 16.4] }); const panels = []; for (let i = 0; i < 5; i++) for (let level = 0; level < 3; level++) panels.push(new Actor('carvedcedar', 10.4 - 24 + i * 11.94, -5.1 - level * 0.02, { y: 0.7 + level * 9.3, sink: 0, shadow: false })); const men = people([['huram', 7.2, -1.6, 'ochre'], ['cutter', 13.8, -1.6, 'moss']]), king = cast('所羅門', 10.6, { z: -0.9, face: 'up' }); men.forEach(person => person.face('up')); await arrive(10.4, '走進還在蓋的殿');
  await tell(3, 5, { '長六十肘': () => { bg(tally('長', 0, 60, '肘', 1.2)); play('chime'); }, '寬二十肘': () => bg(tally('寬', 0, 20, '肘', 0.8)), '裡面貼上精金': 'clang', '又貼了精金': () => { bg(tween(5, t => { panels.forEach((panel, index) => { panel.u.uBirth.value = Math.max(0.001, 1 - Math.min(1, t * 1.6 - (index % 5) * 0.12)); }); }, t => t)); play('light'); king.named(2.2); }, '雕刻棕樹和鍊子': 'dig' });
  await tell(6, 9, { '用寶石裝飾': () => { ['#ff7080', '#70b0ff', '#80f0a0', '#ffe070', '#d090ff'].forEach((colour, index) => later(index * 0.3, () => { glint(10.4 + (index - 2) * (P2() ? 1.6 : 2.8), 3.4 + index % 2 * 1.4, -4.6, colour, 18); play('pop'); })); }, '巴瓦音的金子': 'harp', '六百他連得': () => { bg(tally('金子', 0, 600, '他連得', 1.4)); play('clang'); }, '金釘重五十舍客勒': () => { glimpse('nails', 10.4, pictureHeight(), { size: 1.4, seconds: 3.4 }); play('dig'); }, '樓房都貼上金子': 'chime' }, { endHold: 2.4 }); await close();
}

async function wingsAndVeil() {
  // 兩個基路伯的翅膀從這邊的牆接到那邊的牆；幔子一段一段放下來
  goldenHall({ inner: true, centre: 10.4 }); const veil = hangVeil(10.4, { z: -2.4, high: 14, hem: 12.6 }); bg(veil.open(1, 0.01)); veil.mesh.visible = false; const weavers = people((P2() ? [['woman', 7.6, -1, 'teal'], ['mother', 13.2, -1, 'rose']] : [['woman', 5, -1, 'teal'], ['mother', 6.4, -1.2, 'rose'], ['widow', 15.2, -1, 'plum']])), king = cast('所羅門', 10.4, { z: -0.9, face: 'up' }); weavers.forEach(person => person.face('sit')); glow(10.4, 3.4, -1.4, () => 1, { c: '#ffe0a0', dist: 14, k: 13 }); await arrive(10.4, '走進至聖所');
  await tell(10, 13, { '兩個基路伯，用金子包裹': () => { glint(10.4 - CHERUB.reach(), 3.6, -4, '#fff0b0', 34); later(0.6, () => glint(10.4 + CHERUB.reach(), 3.6, -4, '#fff0b0', 34)); play('light'); }, '共長二十肘': () => { bg(tally('翅膀共長', 0, 20, '肘', 1.4)); play('chime'); }, '與那基路伯翅膀相接': () => { glint(10.4, 4.4, -4, '#ffffff', 30); play('chime'); }, '面向外殿而立': 'harp' });
  await tell(14, 14, { '藍色、紫色、朱紅色線': () => { king.named(2.2); veil.mesh.visible = true; bg(veil.open(0, 5)); weavers.forEach(person => person.face('up')); play('harp'); }, '繡出基路伯來': () => { bg(veil.shine(0.4, 2)); play('light'); } }, { endHold: 4 }); await close();
}

async function jachinAndBoaz() {
  const court = templeCourt(SKY.morning, { stage: 4, centre: 10.4, pillars: true, mood: 'city' }); court.columns.forEach(column => { column.u.uBirth.value = 0.001; }); const smith = cast('戶蘭', P2() ? 7 : 5.6, { z: -1.4, face: 'up' }), king = cast('所羅門', P2() ? 13.8 : 15.4, { z: -1.2, face: 'up' }); await arrive(10.4, '走到殿的廊子前面'); const stand = column => { play('rumble'); quake(0.1, 0.8); bg(tween(1.6, t => { column.u.uBirth.value = Math.max(0.001, t); }).then(() => { play('thud'); dustUp(column.p.x, 2, 24); })); };
  await tell(15, 17, { '造了兩根柱子': () => { smith.named(2.4); play('clang'); }, '高三十五肘': () => bg(tally('高', 0, 35, '肘', 1.4)), '一百石榴': () => { bg(tally('石榴', 0, 100, '個', 1.4)); play('chime'); }, '一根在右邊': () => stand(court.columns[1]), '一根在左邊': () => stand(court.columns[0]), '叫雅斤': () => { callOut(court.columns[1], '雅斤', 4, 9.4); play('harp'); king.named(2); }, '叫波阿斯': () => { callOut(court.columns[0], '波阿斯', 4, 9.4); play('harp'); } }, { endHold: 3.4 }); await close(1.6);
}

export const SCENES = [mountMoriah, overlaidWithGold, wingsAndVeil, jachinAndBoaz];
