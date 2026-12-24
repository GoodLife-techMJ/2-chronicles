// 歷代志下第二十三章：第七年，領王子出來
import { Actor, P2, bg, dustUp, fly, glint, later, people, petals, play, setMood, tally, tween } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { cedarHall } from './citadel.js';
import { templeCourt } from './temple.js';
import { singers } from './choir.js';
import { quake, torchFor } from './battle.js';

async function theCovenant() {
  templeCourt({ ...SKY.night, hemiI: 0.9 }, { stage: 4, centre: P2() ? 14 : 15, pillars: true, mood: 'hold' }); const priest = cast('耶何耶大', 10.4, { z: -1, face: 'down' }), captains = people((P2() ? [['officer', 8.4, -1.2, 'armour'], ['benaiah', 12.2, -1.2, 'iron'], ['soldier', 13.4, -0.9, 'moss']] : [['officer', 7, -1.2, 'armour'], ['benaiah', 8.4, -1.5, 'iron'], ['soldier', 12.4, -1.5, 'moss'], ['officer', 13.8, -1.2, 'clay'], ['gadite', 15.2, -1.5, 'ash']])); captains.forEach((person, index) => { person.face('side', person.p.x > 10.4); torchFor(person, { dx: index % 2 ? 0.5 : -0.5 }); }); await arrive(10.4, '夜裡走到殿的院子');
  await tell(1, 3, { '奮勇自強': () => { priest.named(2.6); play('chime'); }, '走遍猶大': 'step', '王的兒子必當作王': () => { captains.forEach(person => person.face('bow')); const light = heaven(10.4, { rest: 0.4 }); light.pulse(2.4); play('light'); } });
  await tell(4, 7, { '三分之一要把守': () => { bg(tally('三分之', 0, 1, '', 0.6)); play('drum'); }, '三分之一要在王宮': 'drum', '因為他們聖潔': 'harp', '四圍護衛王': () => { captains.forEach(person => person.face('side', person.p.x < 10.4)); play('clang'); } }, { endHold: 2.4 }); await close();
}

async function longLiveTheKing() {
  templeCourt(SKY.morning, { stage: 4, centre: 11, pillars: true, mood: 'hold' }); const guards = people((P2() ? [6.8, 8, 14, 15.2] : [2.6, 4.2, 5.8, 7.4, 14.6, 16.2, 17.8, 19.4]).map((x, index) => [['soldier', 'levite'][index % 2], x, -1.2 - index % 2 * 0.4, ['iron', 'linen'][index % 2]])), priest = cast('耶何耶大', 9.8, { z: -1.6, face: 'down' }), boy = cast('小約阿施', 11, { z: -3.6, scale: 0.7, speed: 1.2 }), crown = new Actor('goldcrown', 10, -1.3, { y: 1.8, scale: 0.4, sink: 0, shadow: false }); boy.a.mesh.visible = false; guards.forEach((person, index) => { person.face('down'); holding(person, index % 2 ? 'bigshield' : 'spear', { dx: 0.4, dy: 0.12, scale: index % 2 ? 0.5 : 0.8 }); }); await arrive(10.4, '走到站在殿前的人中間');
  await tell(8, 10, { '所藏大衛王的槍': () => { guards.forEach(person => glint(person.p.x + 0.3, 2, person.p.z + 0.2, '#ffe890', 10)); play('clang'); }, '四圍': 'drum' });
  await tell(11, 11, { '領王子出來': () => { boy.a.mesh.visible = true; bg(walkTo(boy, 11, -1.2)); play('step'); play('flute'); later(1.8, () => boy.face('down')); }, '給他戴上冠冕': () => { bg(fly(crown, () => [11, 1.7, -1.1], 1.2, 1).then(() => { play('chime'); glint(11, 1.8, -1, '#ffe890', 30); })); boy.named(2.8); }, '願王萬歲': () => { cheer(guards, 11, { flowers: 80 }); play('horn'); later(0.6, () => play('horn')); const light = heaven(11, { rest: 0.5 }); light.pulse(3); play('harp'); setMood('light'); } });
  const queen = cast('亞他利雅', 1, { z: -0.7, speed: 2.4 });
  await tell(12, 15, { '亞他利雅聽見': () => { queen.named(2.4); bg(walkTo(queen, 7.6, -0.7)); play('step'); }, '反了': () => { queen.face('side'); play('thunder'); setMood('hold'); }, '趕到班外': () => { play('drum'); bg(walkTo(queen, -14, -0.7, true)); }, '走到王宮的馬門': () => { play('low'); } }, { endHold: 2 }); await close();
}

async function theCityWasQuiet() {
  openGround({ ...SKY.noon, place: 'salem' }, { mood: 'hold', width: 130, path: 0.9, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 5 }); const idol = new Actor('baal', 14.4, -2, { scale: 0.8 }), folk = people((P2() ? [['father', 11.4, -1.2, 'moss'], ['cutter', 12.6, -0.9, 'clay']] : [['father', 11, -1.2, 'moss'], ['cutter', 12.4, -0.9, 'clay'], ['youth', 16.4, -1, 'sky']])), priest = cast('耶何耶大', 8.6, { z: -1 }); await arrive(10.4, '走到巴力廟前面');
  await tell(16, 17, { '都要作耶和華的民': () => { priest.named(2.4); play('chime'); }, '拆毀了廟': () => { folk.forEach(person => person.face('smith')); play('crash'); quake(0.2, 1.4); bg(tween(1, t => { idol.mesh.rotation.z = 1.5 * t; idol.p.y = 0.75 - 0.3 * t; })); dustUp(14.4, 4, 40); } }, { endHold: 0.6 }); await close(0.9);
  const hall = await changeScene(() => { cedarHall({ mood: 'light' }); const boy = cast('小約阿施', 12.4, { z: -2.1, face: 'sit', scale: 0.7 }), priest = cast('耶何耶大', 10.6, { z: -1.4, face: 'down' }), choir = singers(P2() ? 7.6 : 5.6, { count: P2() ? 3 : 5, z: -1.1 }), folk = people((P2() ? [['officer', 14.4, -1.2, 'armour']] : [['officer', 14.6, -1.2, 'armour'], ['elder', 16, -1, 'wool'], ['mother', 17.4, -1.2, 'rose']])); folk.forEach(person => person.face('side', true)); return { boy, priest, choir, folk }; }, { dark: 0.1 }); standBy(10.4);
  await tell(18, 21, { '歡樂歌唱': () => { hall.choir.sing(1); play('harp'); }, '把守耶和華殿的各門': 'clang', '立王坐在國位上': () => { hall.boy.named(2.6); play('horn'); hall.folk.forEach(person => person.face('bow')); }, '國民都歡樂': () => { petals(11, 60); hall.choir.crash(); }, '合城都安靜': () => { hall.choir.sing(0.2, 1.5); setMood('rest'); play('breath'); } }, { endHold: 3.4 }); await close(1.6);
}

export const SCENES = [theCovenant, longLiveTheKing, theCityWasQuiet];
