// 歷代志下第十五章：尋求他，就必尋見
import { Actor, P2, bg, dustUp, fire, later, people, play, tally, tween, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { cast, heaven, holding } from './actors.js';
import { cheer, crowdOf, openGround } from './kingdom.js';
import { riverside } from './citadel.js';
import { templeCourt } from './temple.js';
import { army, smokeColumn, troopSize } from './battle.js';

async function azariahSpeaks() {
  openGround({ ...SKY.morning, place: 'judea' }, { mood: 'hold', width: 140, path: 0.8, trees: [[-7, -5.6, 'oak'], [27, -5.8, 'oak']], town: 22 }); const king = cast('亞撒', 9, { z: -1, garb: 'armour' }), men = army('israel', troopSize(3, 5), P2() ? 5.6 : 3.4, { spacing: 1.1, z: -1.5 }), prophet = cast('先知', 18, { z: -0.9, speed: 1.8, flip: true, label: '亞撒利雅' }), light = heaven(12.2, { rest: 0.25 }); void men; await arrive(10.4, '走到亞撒回家的路上'); bg(walkTo(prophet, 12.2, -0.9, true));
  await tell(1, 4, { '感動俄德的兒子': () => { prophet.named(2.6); light.pulse(2.4); play('light'); }, '必與你們同在': () => { king.named(2.4); play('harp'); }, '就必尋見': 'chime', '也沒有律法': 'low', '他就被他們尋見': () => { light.pulse(2.6); play('heart'); } });
  await tell(5, 7, { '都遭大亂': () => { play('wind'); bg(tweenEnv({ ...SKY.storm }, 2)); }, '這城攻擊那城': 'drum', '現在你們要剛強': () => { bg(tweenEnv({ ...SKY.gold }, 3)); king.face('up'); play('horn'); }, '必得賞賜': () => { light.pulse(2.8); play('harp'); } }, { endHold: 2.4 }); await close();
}

async function heTookCourage() {
  templeCourt(SKY.dawn, { stage: 4, centre: P2() ? 6.6 : 5, pillars: true, mood: 'hold' }); const altar = new Actor('bronzealtar', 12.6, -2.4, { scale: 0.62, birth: 0.001 }), flame = fire(12.6, -2.3, 1.8, 0.9, 0), king = cast('亞撒', 10.4, { z: -1 }), masons = people([['mason', 14.8, -1.4, 'clay'], ['cutter', P2() ? 15.8 : 16.4, -1, 'moss']]), guests = people((P2() ? [['stranger', 28, -0.8, 'ochre'], ['mother', 29.4, -1, 'rose']] : [['stranger', 28, -0.8, 'ochre'], ['mother', 29.4, -1, 'rose'], ['father', 30.8, -0.8, 'moss'], ['youth', 32.2, -1, 'sky']]), { sp: 2 }); await arrive(10.4, '走到殿的廊子前');
  await tell(8, 9, { '壯起膽來': () => { king.named(2.4); play('horn'); }, '可憎之物': () => { glimpse('carvedimage', 10.4, pictureHeight(), { size: 1.4, seconds: 3 }); play('crack'); }, '重新修築耶和華的壇': () => { masons.forEach(person => person.face('smith')); bg(altar.birth(2.4)); play('thud'); dustUp(12.6, 2, 20); }, '有許多以色列人歸降': () => { guests.forEach((person, index) => bg(walkTo(person, (P2() ? 8.6 : 8.8) - index * 1.2, person.p.z, true).then(() => person.face('side')))); play('step'); } });
  await tell(10, 11, { '聚集在耶路撒冷': 'horn', '牛七百隻': () => { bg(tally('牛', 0, 700, '隻', 1.2)); bg(tween(1.4, t => { flame.k = t; })); play('fire'); smokeColumn(12.6, -2.6, { y: 2.8, strength: 0.9, colour: '#d8d0c8' }); }, '羊七千隻': () => bg(tally('羊', 0, 7000, '隻', 1.2)) }, { endHold: 2.2 }); await close();
}

async function withAllTheirHeart() {
  openGround({ ...SKY.gold, place: 'salem' }, { mood: 'light', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 4 }); const king = cast('亞撒', 11, { z: -1.6, face: 'down' }), folk = crowdOf(P2() ? 5 : 10, P2() ? 5.6 : 2, { spacing: P2() ? 1.8 : 1.7, z: -0.8, spread: 0.8 }), horns = people([['priest', 9.4, -1.8, 'linen'], ['priestb', 12.6, -1.8, 'linen']]), light = heaven(10.4, { rest: 0.4, width: 0.9 }); horns.forEach(person => { person.face('down'); holding(person, 'silvertrumpet', { dx: 0.62, dy: 0.86, scale: 0.4 }); }); folk.forEach(person => person.face('up')); await arrive(10.4, '走進起誓的人中間');
  await tell(12, 13, { '他們就立約': () => { king.named(2.4); play('chime'); }, '盡心盡性地尋求': () => { folk.forEach(person => person.face('pray')); play('heart'); }, '必被治死': 'low' });
  await tell(14, 15, { '大聲歡呼': () => { cheer(folk, 10.4, { flowers: 70 }); play('horn'); later(0.7, () => play('horn')); }, '向耶和華起誓': 'drum', '盡意尋求耶和華': () => { folk.forEach(person => person.face('pray')); play('breath'); }, '就被他們尋見': () => { light.pulse(3.4); play('light'); play('harp'); folk.forEach(person => person.face('up')); }, '四境平安': 'chime' }, { endHold: 3.2 }); await close();
}

async function kidronBrook() {
  riverside({ ...SKY.dusk }, { mood: 'hold', wide: 5, near: 2.4, place: 'judea', reeds: 4 }); const idol = new Actor('asherah', 12.4, -1.2, { scale: 0.7 }), king = cast('亞撒', 9.4, { z: -0.9 }), men = people([['cutter', 14, -1, 'moss'], ['soldier', 15.2, -1.2, 'iron']]); await arrive(10.4, '走到汲淪溪邊', { pitch: 16, up: [4.2, 3.4], lane: 1.3 });
  await tell(16, 17, { '貶了他祖母': () => { king.named(2.4); play('low'); }, '砍下她的偶像': () => { men[0].face('smith'); play('crack'); bg(tween(1, t => { idol.mesh.rotation.z = 1.4 * t; idol.p.y = 0.75 - 0.3 * t; })); }, '燒在汲淪溪邊': () => { fire(11.8, -1.1, 0.9, 1.2, 1); smokeColumn(11.8, -1.3, { y: 2, strength: 1 }); play('fire'); }, '一生誠實': () => { king.face('up'); const light = heaven(9.4, { rest: 0.4 }); light.pulse(2.4); play('harp'); } });
  await tell(18, 19, { '都奉到　神的殿裡': () => { const row = pictureRow(['goldvessel', 'silverbowl', 'ingots'], 10.4, pictureHeight() + 0.2, { size: 1.5 }); row.show(); later(4, () => row.hide()); play('chime'); }, '都沒有爭戰的事': () => { bg(tally('亞撒', 15, 35, '年', 1.6)); play('harp'); } }, { endHold: 2.8 }); await close(1.6);
}

export const SCENES = [azariahSpeaks, heTookCourage, withAllTheirHeart, kidronBrook];
