// 歷代志下第三十六章：七十年滿了，可以上去
import { Actor, P2, R, bg, fly, glint, later, people, petals, play, setMood, tally, tweenEnv } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, holding, sparkle } from './actors.js';
import { openGround } from './kingdom.js';
import { cedarHall } from './citadel.js';
import { babylon, ruinedCourt } from './prophets.js';
import { quake } from './battle.js';

async function fourKings() {
  // 同一個寶座，四個王一個一個坐上去，一個一個離開，殿裡越來越暗
  cedarHall({ mood: 'hold' }); const at = [12.4, -2.1], names = [['猶大王約哈斯', '約哈斯'], ['約雅敬', '約雅敬'], ['約雅斤', '約雅斤'], ['西底家', '西底家']], kings = names.map(([who, label]) => cast(who, at[0], { z: at[1], face: 'sit', label })), envoy = people([['babylonian', 5.6, -1, 'azure']])[0], vessels = (P2() ? ['goldvessel', 'gemchest'] : ['goldvessel', 'basin', 'gemchest']).map((name, index) => new Actor(name, 14.8 + index * 1.1, -1.4, { scale: 0.6 })); kings.slice(1).forEach(king => { king.a.mesh.visible = false; }); envoy.a.mesh.visible = false; let now = 0; const next = (index, dim) => { if (index <= now) return; const old = kings[now]; now = index; old.face('glum'); play('clang'); bg(walkTo(old, -12, -1, true)); bg(tweenEnv({ hemiI: dim, keyI: dim }, 3)); later(2, () => { kings[index].a.mesh.visible = true; kings[index].named(2.4); play('low'); }); }; await arrive(10.4, '走進耶路撒冷的王宮');
  await tell(1, 4, { '約哈斯在耶路撒冷': () => { kings[0].named(2.4); play('horn'); }, '作王三個月。': () => { bg(tally('作王', 0, 3, '個月', 1.1)); }, '改名叫約雅敬': () => next(1, 0.7) });
  await tell(5, 8, { '作王十一年，行': () => { bg(tally('作王', 0, 11, '年', 1.2)); play('low'); }, '用銅鍊鎖著他': 'clang', '器皿帶到巴比倫': () => { envoy.a.mesh.visible = true; vessels.forEach((vessel, index) => later(index * 0.4, () => { play('chime'); bg(fly(vessel, () => [-12, 1.6, -1], 2.4, 1.4).then(() => vessel.remove())); })); }, '他兒子約雅斤': () => next(2, 0.52) });
  await tell(9, 14, { '三個月零十天': () => { bg(tally('作王', 0, 100, '天', 1.2)); }, '立約雅斤的叔叔': () => next(3, 0.4), '仍不在耶利米面前自卑': () => { play('breath'); }, '強項硬心': 'low', '污穢耶和華': () => { bg(tweenEnv({ hemiI: 0.26, keyI: 0.24 }, 3)); play('low'); setMood('grief'); } }, { endHold: 2.6 }); await close();
}

async function risingEarlyAndSending() {
  // 一個使者，又一個使者：天每次亮起，都有人來說話
  openGround({ ...SKY.dawn, place: 'salem' }, { mood: 'still', width: 130, path: 0.8, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 3 }); const mockers = people((P2() ? [['officer', 14, -1, 'plum'], ['judge', 15.2, -1.3, 'ochre']] : [['officer', 14, -1, 'plum'], ['judge', 15.4, -1.3, 'ochre'], ['youth', 16.8, -1, 'crimson'], ['chief', 18.2, -1.3, 'clay']])), envoys = [['elder', 'wool'], ['nathan', 'sky'], ['jeremiah', 'sack']].map(([kind, garb], index) => people([[kind, -4 - index * 3, -0.8 - index * 0.25, garb]], { sp: 2.6 })[0]); mockers.forEach(person => person.face('side', true)); await arrive(10.4, '清早，走到城裡的街上');
  await tell(15, 16, { '因為愛惜自己的民': () => { const light = heaven(9, { rest: 0.5, width: 1 }); light.pulse(3); play('light'); play('harp'); }, '從早起來差遣使者': () => { envoys.forEach((envoy, index) => later(index * 1.6, () => { bg(walkTo(envoy, 11.6 - index * 1.8, envoy.p.z)); glint(envoy.p.x, 2.4, -0.6, '#ffe8b0', 12); play('step'); })); }, '嘻笑': () => { mockers.forEach(person => person.face('side', false)); play('drum'); }, '無法可救': () => { setMood('silent'); play('low'); } }, { endHold: 0.8 }); await close(0.9);
  // 殺戮不畫，只有燒過以後的院子
  const ruin = await changeScene(() => { ruinedCourt({ ...SKY.ember }, { centre: 11 }); setMood('grief'); return cast('耶利米', 9.6, { z: -0.9, face: 'glum' }); }, { dark: 0.05 }); standBy(10.4);
  await tell(17, 19, { '迦勒底人的王來攻擊': () => { play('low'); quake(0.12, 1.6); }, '都帶到巴比倫去了': 'clang', '焚燒　神的殿': () => { play('fire'); bg(tweenEnv({ ...SKY.ash }, 6)); weep(ruin, 10); }, '毀壞了城裡寶貴': () => { ruin.face('bow'); play('flute'); } }, { endHold: 3 }); await close();
}

async function theLandRested() {
  // 沒有人的山坡，草一年一年長回來
  const ground = openGround({ ...SKY.ash, place: 'judea' }, { mood: 'still', width: 140, path: 0.4, grass: 300, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']] }); void ground; new Actor('brokenpillar', 8, -2.8, { scale: 0.7 }); new Actor('rubble:1', 14.4, -2.6, { scale: 0.8 }); const sprouts = Array.from({ length: P2() ? 12 : 26 }, (_, index) => new Actor(['poppy', 'lily', 'veg:red:1', 'tree:olive:1', 'veg:thistle:1'][index % 5], 10.4 + (R() - 0.5) * (P2() ? 9 : 20), -0.6 - R() * 3.4, { scale: 0.5 + R() * 0.4, birth: 0.001 })); await arrive(10.4, '走進安靜的猶大山地');
  await tell(20, 21, { '擄到巴比倫去': 'flute', '直到波斯國興起來': 'wind', '地享受安息': () => { play('breath'); play('harp'); setMood('rest'); }, '直滿了七十年': () => { bg(tally('安息', 0, 70, '年', 5)); sprouts.forEach((sprout, index) => later(index * (P2() ? 0.36 : 0.18), () => { bg(sprout.birth(1.2)); if (index % 4 === 0) play('pop'); })); bg(tweenEnv({ ...SKY.dawn }, 6)); later(4, () => petals(10.4, 40)); } }, { endHold: 4.4 }); await close();
}

async function letHimGoUp() {
  babylon({ ...SKY.morning }, { centre: 14.4, mood: 'hold' }); const king = cast('古列', 12, { z: -1, flip: true }), guards = people([['soldier', 13.8, -1.4, 'coloured'], ['soldier', 15.2, -1.2, 'coloured']]), folk = people((P2() ? [['elder', 8, -1.2, 'wool'], ['mother', 6.8, -0.9, 'rose']] : [['elder', 8, -1.2, 'wool'], ['mother', 6.8, -0.9, 'rose'], ['father', 5.4, -1.3, 'moss'], ['boy', 4.4, -0.9, 'sky', 0.72]])); void guards; await arrive(10.4, '走到巴比倫的城門前');
  await tell(22, 22, { '波斯王古列元年': () => { king.named(2.8); play('horn'); }, '激動波斯王古列的心': () => { const light = heaven(12, { rest: 0.4 }); light.pulse(3.2); play('light'); play('heart'); }, '下詔通告全國': () => { glimpse('openletter', 10.4, pictureHeight() + 0.6, { size: 1.7, seconds: 4 }); folk.forEach(person => person.face('up')); play('horn'); } }, { endHold: 0.8 }); await close(0.9);
  // 往耶路撒冷的路：大家往晨光裡走
  const road = await changeScene(() => { openGround({ ...SKY.dawn, place: 'judea' }, { mood: 'light', width: 170, path: 1, hill: 1.8, flowers: 0.5, trees: [[-9, -5.8, 'olive'], [2, -5.6, 'olive'], [22, -5.8, 'olive'], [40, -5.6, 'olive']] }); const folk = people((P2() ? [['elder', 9.6, -0.8, 'wool'], ['mother', 8.2, -1.1, 'rose'], ['boy', 7.2, -0.7, 'sky', 0.72], ['father', 5.8, -1.1, 'moss']] : [['elder', 11, -0.8, 'wool'], ['mother', 9.6, -1.1, 'rose'], ['boy', 8.6, -0.7, 'sky', 0.72], ['father', 7.2, -1.1, 'moss'], ['priest', 5.6, -0.8, 'linen'], ['singer', 4.2, -1.1, 'sun'], ['girl', 3.2, -0.7, 'plum', 0.7], ['youth', 1.8, -1, 'ochre']]), { sp: 0.9 }), sun = heaven(P2() ? 13.6 : 17, { rest: 0.7, width: 1.6, z: -8 }); holding(folk[0], 'goldvessel', { dx: 0.32, dy: 0.6, scale: 0.4 }); return { folk, sun }; }, { dark: 0.1 }); standBy(10.4); road.folk.forEach(person => bg(walkTo(person, person.p.x + 12, person.p.z)));
  await tell(23, 23, { '天上的　神': () => { road.sun.pulse(3); play('light'); }, '為他建造殿宇': 'harp', '可以上去': () => { road.sun.pulse(4); play('horn'); play('harp'); petals(11, 80); bg(tweenEnv({ ...SKY.gold }, 5)); }, '與他同在': () => { road.folk.forEach((person, index) => later(index * 0.2, () => sparkle(person, '#ffe8b0', 14, 1.6))); play('chime'); play('light'); } }, { endHold: 5 }); await close(2.4);
}

export const SCENES = [fourKings, risingEarlyAndSending, theLandRested, letHimGoUp];
