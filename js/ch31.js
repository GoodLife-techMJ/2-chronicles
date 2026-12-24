// 歷代志下第三十一章：供物積成堆壘
import { Actor, P2, S, bg, dustUp, enter, fly, later, look, people, petals, play, tally, title, tween, until } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, cast, heaven, holding } from './actors.js';
import { reachEach } from './deeds.js';
import { openGround } from './kingdom.js';
import { templeCourt } from './temple.js';
import { nameWall, roll } from './names.js';
import { titheHeap } from './veil.js';
import { quake } from './battle.js';
import { stoneHall } from './palace.js';

async function everyoneHome() {
  openGround({ ...SKY.morning, place: 'highland' }, { mood: 'hold', width: 140, path: 0.8, trees: [[-7, -5.6, 'oak'], [27, -5.8, 'oak']], town: 22 }); const pillar = new Actor('baalaltar', 12.6, -2, { scale: 0.7 }), pole = new Actor('asherah', 15, -2.2, { scale: 0.7 }), men = people((P2() ? [['cutter', 11, -1.1, 'moss'], ['mason', 13.8, -0.9, 'clay']] : [['cutter', 11, -1.1, 'moss'], ['mason', 13.8, -0.9, 'clay'], ['father', 16.6, -1.2, 'ochre'], ['youth', 9.4, -1.3, 'sky']])); await arrive(10.4, '走到山岡上');
  await tell(1, 1, { '打碎柱像': () => { men.forEach(person => person.face('smith')); play('crash'); quake(0.16, 1); dustUp(12.6, 3, 30); pillar.setArt('rubble:1'); }, '砍斷木偶': () => { play('crack'); bg(tween(0.9, t => { pole.mesh.rotation.z = 1.5 * t; pole.p.y = 0.75 - 0.3 * t; })); }, '各歸各地': () => { men.forEach((person, index) => bg(walkTo(person, index % 2 ? 34 : -14, person.p.z, index % 2 === 0))); play('step'); play('harp'); } }, { endHold: 0.5 }); await close(0.9);
  const court = await changeScene(() => { templeCourt(SKY.dawn, { stage: 4, centre: 14, pillars: true, mood: 'rest' }); return { king: cast('希西家', 9.6, { z: -1 }), men: people((P2() ? [['priest', 11.4, -1.3, 'linen'], ['levite', 12.6, -1, 'linen']] : [['priest', 11.2, -1.3, 'linen'], ['levite', 12.6, -1, 'linen'], ['priestb', 16.4, -1.3, 'linen'], ['leviteb', 17.8, -1, 'linen']])) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(2, 4, { '各按各職': () => { court.king.named(2.4); court.men.forEach(person => person.face('down')); play('chime'); }, '早晚的燔祭': 'fire', '專心遵守': () => { const light = heaven(9.6, { rest: 0.4 }); light.pulse(2.4); play('harp'); } }, { endHold: 2.4 }); await close();
}

async function heaps() {
  // 自己也搬一捆，堆壘一次比一次高
  openGround({ ...SKY.harvest, place: 'salem' }, { mood: 'land', width: 150, path: 0.8, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: P2() ? 5 : 2 }); const hx = P2() ? 12.4 : 13, piles = P2() ? [titheHeap(hx, { z: -2.2, scale: 0.9 })] : [titheHeap(hx, { z: -2.2, scale: 1 }), titheHeap(18.4, { z: -2.6, scale: 0.9 })], folk = people((P2() ? [['father', 22, -0.8, 'moss'], ['mother', 23.4, -1, 'rose']] : [['father', 24, -0.8, 'moss'], ['mother', 25.4, -1, 'rose'], ['reaper', 26.8, -0.8, 'ochre']]), { sp: 2 }); folk.forEach(person => holding(person, 'sheaf', { dx: 0.1, dy: 1.3, scale: 0.4 })); let told = false, carried = 0; enter(-1.6, 1.9, -5.6, 24, 3.7, 1.4); await title(S.part); piles.forEach(pile => pile.grow());
  const loads = [['sheaf', 3.4, 0.3], ['grapes', 5.2, -0.2], ['oilcruse', 7, 0.4], ['honeycomb', 8.8, -0.1]].map(([name, x, z]) => new Actor(name, x, z, { scale: 0.62, edge: '#ffe2a0' }));
  bg(tell(5, 7, { '初熟的五穀': () => { folk.forEach((person, index) => bg(walkTo(person, hx + 1.6 + index * 1.3, person.p.z, true))); play('step'); play('harp'); }, '十分之一送來': 'chime', '積成堆壘': () => { piles.forEach((pile, index) => later(index * 0.5, () => pile.grow())); }, '到七月才完': () => { bg(tally('從三月到', 3, 7, '月', 1.6)); } }, { endHold: 1 }).then(() => { told = true; }));
  await reachEach(loads, '搬去放在堆壘上', load => { play('pop'); bg(fly(load, () => [hx, 1.8, -2], 0.9, 2.2).then(() => { load.remove(); if (carried % 2) piles[0].grow(); play('thud'); carried += 1; })); }, 1.35); await until(() => told && carried >= 4); look(10.4, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] }); const king = cast('希西家', P2() ? 9 : 9.6, { z: -0.9 }), priest = cast('祭司', P2() ? 10.6 : 11, { z: -1, label: '亞撒利雅', flip: true });
  await tell(8, 10, { '看見堆壘': () => { king.named(2.4); king.face('up'); play('chime'); }, '查問這堆壘': 'breath', '不但吃飽': () => { priest.named(2.4); play('harp'); }, '賜福給他的民': () => { const light = heaven(hx, { rest: 0.5 }); light.pulse(3); play('light'); petals(11, 40); } }, { endHold: 2.8 }); await close();
}

async function storerooms() {
  stoneHall({ hemiI: 0.7, keyI: 0.66 }, { x1: 28, pillars: [P2() ? 4 : 2, P2() ? 17 : 19.4], lamp: 12, mood: 'rest' }); (P2() ? [8.2, 13.2] : [5.4, 10.4, 15.4]).forEach(x => new Actor('storeshelf', x, -3.2, { scale: 0.66 })); const keeper = cast('利未人', P2() ? 8 : 8.4, { z: -1, label: '歌楠雅' }), helper = people([['leviteb', P2() ? 12.4 : 13.4, -1.2, 'linen']])[0], kids = people((P2() ? [['boy', 14, -0.8, 'sky', 0.7]] : [['boy', 15.6, -0.8, 'sky', 0.7], ['mother', 16.8, -1.1, 'rose']])), names = ['耶歇', '亞撒細雅', '拿哈', '亞撒黑', '耶利末', '約撒拔', '以列', '伊斯瑪基雅', '瑪哈', '比拿雅', '可利', '伊甸', '岷雅岷', '耶書亞', '示瑪雅', '亞瑪利雅', '示迦尼雅'], wall = nameWall(10.4, names, { tone: 'wood', top: P2() ? 8.8 : 6.5, bottom: P2() ? 6 : 5 }); [[9.8, 'sack'], [11, 'sack']].forEach(([x, name]) => new Actor(name, x, -0.7, { scale: 0.6 })); holding(keeper, 'keyring', { dx: 0.42, dy: 0.2, scale: 0.42 }); await arrive(10.4, '走進新的倉房'); const cues = roll(13, 15, (name, index) => wall.light(index), names);
  await tell(11, 15, { '預備倉房': 'thud', '利未人歌楠雅': () => { keeper.named(2.4); play('clang'); }, '他兄弟示每': () => callOut(helper, '示每', 2.2), ...cues, '都按著班次分給他們': 'harp' }); wall.clear();
  await tell(16, 19, { '三歲以外的男丁': () => { kids.forEach(person => person.face('up')); play('flute'); }, '自潔成聖': 'chime', '分給亞倫子孫': 'harp' }, { endHold: 0.4 });
  await tell(20, 21, { '為善為正為忠': () => { const light = heaven(10.4, { rest: 0.4 }); light.pulse(2.6); play('light'); }, '都是盡心去行': 'heart', '無不亨通': () => { petals(10.4, 30); play('harp'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [everyoneHome, heaps, storerooms];
