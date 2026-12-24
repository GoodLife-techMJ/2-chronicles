// 歷代志下第四章：銅壇、銅海、十個盆、十個金燈臺
import { Actor, P2, R, bg, fire, glint, glow, later, onUpdate, people, petals, play, splash, tally, tweenEnv } from './kit.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { pictureHeight, pictureRow } from './visions.js';
import { cast, heaven } from './actors.js';
import { foundry, goldenHall, templeCourt } from './temple.js';
import { quake, smokeColumn } from './battle.js';

async function theSea() {
  templeCourt(SKY.gold, { stage: 4, centre: P2() ? 6 : 4, pillars: true, mood: 'hold', altar: P2() ? 7.4 : 5.4, fireOn: false }); const sea = new Actor('bronzesea', 12.4, -2.2, { scale: 0.7, birth: 0.001 }), basins = (P2() ? [16] : [16.4, 18.2, 20]).map(x => new Actor('laverstand', x, -2.2, { scale: 0.7, birth: 0.001 })), smith = cast('戶蘭', 9.6, { z: -1 }), men = people([['mason', 8.2, -0.8, 'ash']]); men[0].face('side'); await arrive(10.4, '走到殿的院子');
  await tell(1, 3, { '造一座銅壇': () => { smith.named(2.6); glint(P2() ? 7.4 : 5.4, 2.4, -2, '#ffd890', 26); play('clang'); }, '鑄一個銅海': () => { bg(sea.birth(2)); play('rumble'); quake(0.1, 1); }, '圍三十肘': () => bg(tally('圍', 0, 30, '肘', 1.4)), '野瓜': 'chime' });
  await tell(4, 6, { '十二隻銅牛馱海': () => { bg(tally('銅牛', 0, 12, '隻', 1.6)); play('horn'); }, '又如百合花': () => { petals(12.4, 24); play('harp'); }, '三千罷特': () => { play('bigsplash'); for (let i = 0; i < 8; i++) later(i * 0.16, () => splash(11.4 + i * 0.3, -1.8, 12, 3.2)); }, '製造十個盆': () => { basins.forEach((basin, index) => later(index * 0.4, () => { bg(basin.birth(0.8)); play('clang'); })); }, '為祭司沐浴的': 'splash' }, { endHold: 2.6 }); await close();
}

async function tenLampstands() {
  // 五個在右邊，五個在左邊，一個一個點亮
  goldenHall({ centre: 10.4, light: 0.5, lamps: [], furnished: false, mood: 'still' }); const spots = Array.from({ length: 10 }, (_, index) => { const side = index % 2 ? 1 : -1, step = Math.floor(index / 2); return P2() ? [10.4 + side * (1.5 + step * 0.76), -4.1 + step * 0.62] : [10.4 + side * (2.2 + step * 1.5), -3.8 + step * 0.4]; }), lamps = spots.map(([x, z]) => new Actor('lampstand', x, z, { scale: P2() ? 0.44 : 0.58 })), priest = cast('祭司', 10.4, { z: -1.8, face: 'up' }); void lamps; await arrive(10.4, '走進聖所');
  const kindle = index => { const [x, z] = spots[index], unit = P2() ? 0.44 : 0.58; [-0.46, 0, 0.46].forEach(dx => fire(x + dx * unit / 0.7, z + 0.1, 0.75 + 2 * unit / 0.7, 0.2, 1)); glow(x, 2.6, z + 1, () => 0.6, { c: '#ffce80', dist: 9, k: 7, seed: index }); play(index % 2 ? 'chime' : 'fire'); };
  await tell(7, 8, { '造十個金燈臺': () => { spots.forEach((_, index) => later(0.4 + index * 0.42, () => kindle(index))); bg(tweenEnv({ hemiI: 0.9, keyI: 1 }, 5)); }, '五個在左邊': 'harp', '造十張桌子': () => { const row = pictureRow(['goldtable', 'goldtable'], 10.4, pictureHeight() + 0.6, { size: 1.5 }); row.show(); later(4.4, () => row.hide()); play('chime'); }, '一百個金碗': () => { bg(tally('金碗', 0, 100, '個', 1.4)); play('clang'); } }, { endHold: 1 });
  await tell(9, 10, { '祭司院和大院': () => { priest.face('down'); play('horn'); }, '就是南邊': 'splash' }, { endHold: 2.8 }); await close();
}

async function burnishedBronze() {
  const [left, right] = foundry(SKY.ember, { centre: 10.4 }); void left; void right; const smith = cast('戶蘭', 9.4, { z: -1.1, face: 'smith' }), mould = new Actor('claymould', 11.4, -1.1, { scale: 0.9 }); void mould; const hammer = { t: 0 }; onUpdate(dt => { hammer.t += dt; if (hammer.t > 1.4) { hammer.t = 0; play('clang'); glint(9.9, 1.8, -0.9, '#ffc060', 8); } }); await arrive(10.4, '走到約旦平原的銅爐旁邊'); const show = names => { const row = pictureRow(names, 10.4, pictureHeight() + 0.5, { size: P2() ? 1.1 : 1.5 }); row.show(); later(4.2, () => row.hide()); play('clang'); };
  await tell(11, 15, { '盆、鏟、碗': () => { smith.named(2.4); show(['bronzebasin', 'spade', 'silverbowl']); }, '兩根柱子': () => show(['bronzepillar', 'bronzepillar']), '四百石榴': () => { bg(tally('石榴', 0, 400, '個', 1.6)); play('chime'); }, '海下的十二隻牛': () => show(['bronzesea']) });
  await tell(16, 18, { '肉鍤子': 'clang', '光亮的銅': () => { for (let i = 0; i < 6; i++) later(i * 0.2, () => glint(11.4 + (R() - 0.5) * 2, 1 + R(), -0.8, '#ffe0a0', 12)); play('light'); }, '藉膠泥鑄成的': () => { play('crackle'); quake(0.08, 1); }, '無法可查': 'harp' }, { endHold: 2.6 }); await close();
}

async function pureGold() {
  goldenHall({ centre: 10.4, mood: 'light' }); const king = cast('所羅門', P2() ? 9 : 8, { z: -1.2, face: 'up' }), door = 10.4; await arrive(10.4, '走進聖所，看金子做的器皿');
  await tell(19, 22, { '造　神殿裡的金壇': () => { king.named(2.4); glint(10.4, 1.8, -3, '#ffe890', 30); smokeColumn(10.4, -3.2, { y: 2.6, strength: 0.3, colour: '#f0e8d8' }); play('chime'); }, '陳設餅的桌子': () => { glint(10.4 + (P2() ? 1.9 : 2.2), 1.6, -2.7, '#ffe890', 24); play('chime'); }, '精金的燈臺': () => { play('fire'); play('light'); }, '花和燈盞': 'harp', '調羹、火鼎': 'clang', '殿的門扇': () => { glint(door, 4, -4.6, '#fff0b0', 60); play('light'); const light = heaven(10.4, { rest: 0.4 }); light.pulse(2.4); } }, { endHold: 3.2 }); await close(1.6);
}

export const SCENES = [theSea, tenLampstands, burnishedBronze, pureGold];
