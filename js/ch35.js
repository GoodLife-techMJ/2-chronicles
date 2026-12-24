// 歷代志下第三十五章：沒有守過這樣的逾越節；耶利米的哀歌
import { Actor, P2, bg, fade, fire, later, people, play, setMood, tally, tweenEnv } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { callOut, cast, heaven, holding, sparkle } from './actors.js';
import { pastureLand } from './land.js';
import { openGround } from './kingdom.js';
import { harpNotes } from './elah.js';
import { oliveMount } from './citadel.js';
import { templeCourt } from './temple.js';
import { singers } from './choir.js';
import { army, quake, smokeColumn, troopSize } from './battle.js';

async function makeReady() {
  templeCourt(SKY.dawn, { stage: 4, centre: P2() ? 6.6 : 5.4, pillars: true, mood: 'hold' }); const king = cast('約西亞', 10.6, { z: -1 }), levites = people((P2() ? [['levite', 13, -1.2, 'linen'], ['priest', 14.4, -0.9, 'linen']] : [['levite', 13, -1.2, 'linen'], ['priest', 14.4, -0.9, 'linen'], ['leviteb', 15.8, -1.2, 'linen'], ['priestb', 17.2, -0.9, 'linen']])); levites.forEach(person => person.face('side', true)); await arrive(10.4, '清早，走到殿的院子');
  await tell(1, 3, { '向耶和華守逾越節': () => { king.named(2.4); play('horn'); }, '將聖約櫃安放在': () => { glimpse('covenantark', 10.4, pictureHeight() + 0.2, { size: 2.1, seconds: 5 }); play('harp'); }, '不必再用肩扛抬': 'light' });
  await tell(4, 6, { '自己預備': 'scribble', '站在聖所': () => levites.forEach(person => person.face('down')), '潔淨自己': () => { levites.forEach(person => sparkle(person, '#ffffff', 14, 1.5)); play('splash'); } }, { endHold: 0.5 }); await close(0.9);
  const field = await changeScene(() => { pastureLand({ ...SKY.morning, place: 'judea' }, { sheep: P2() ? 6 : 10, centre: 10.4, mood: 'land' }); return people((P2() ? [['officer', 8, -0.8, 'plum'], ['father', 13.6, -0.9, 'ochre']] : [['officer', 7.4, -0.8, 'plum'], ['father', 13.6, -0.9, 'ochre'], ['levite', 15, -1.1, 'linen'], ['judge', 6, -1.1, 'teal']])); }, { dark: 0.1 }); void field; standBy(10.4);
  await tell(7, 9, { '三萬隻': () => { bg(tally('羊羔', 0, 30000, '隻', 1.4)); play('chime'); }, '也樂意將犧牲': 'harp', '二千六百隻': () => bg(tally('羊羔', 0, 2600, '隻', 1.1)), '五千隻': () => bg(tally('羊羔', 0, 5000, '隻', 1.1)) }, { endHold: 2.4 }); await close();
}

async function eachInHisPlace() {
  templeCourt({ ...SKY.dusk, stars: 0.4 }, { stage: 4, centre: P2() ? 6 : 4.6, pillars: true, mood: 'hold' }); const choir = singers(P2() ? 13 : 15.4, { count: P2() ? 3 : 6, z: -2 }), cooks = people((P2() ? [['levite', 9.2, -0.7, 'linen']] : [['levite', 7.4, -0.8, 'linen'], ['leviteb', 9.6, -0.6, 'linen']])), kettle = new Actor('pot', 8.4, -0.5, { scale: 0.8 }), guard = cast('利未人', P2() ? 14.8 : 19, { z: -0.9, label: '守門的', flip: true }); void kettle; fire(8.4, -0.4, 0.3, 0.7, 1); smokeColumn(8.4, -0.6, { y: 1.6, strength: 0.4, colour: '#e0d8d0' }); cooks.forEach(person => person.face('down')); await arrive(10.4, '傍晚，走到忙碌的院子');
  await tell(10, 14, { '齊備了。祭司': 'chime', '按著宗族的班次': 'step', '用鍋，用釜，用罐': () => { play('splash'); play('fire'); }, '速速地送給眾民': () => { bg(walkTo(cooks[0], 11.6, -0.7).then(() => walkTo(cooks[0], 8.6, -0.7, true))); play('step'); }, '直到晚上': () => { bg(tweenEnv({ ...SKY.night, stars: 0.9 }, 5)); } });
  await tell(15, 17, { '歌唱的亞薩之子孫': () => { choir.sing(1); play('harp'); setMood('light'); }, '守門的看守各門': () => { guard.named(2.6); play('chime'); }, '守除酵節七日': () => { bg(tally('除酵節', 1, 7, '日', 1.6)); } });
  await tell(18, 19, { '沒有守過這樣的逾越節': () => { choir.sing(1); choir.crash(); const light = heaven(11, { rest: 0.4, width: 0.9 }); light.pulse(3); play('light'); play('horn'); }, '所守的逾越節': 'harp' }, { endHold: 3 }); await close();
}

async function theValleyOfMegiddo() {
  openGround({ ...SKY.dust, place: 'jezreel' }, { mood: 'war', width: 150, trees: [] }); const egypt = army('egypt', troopSize(4, 8), P2() ? 14 : 15, { spacing: 1, faceLeft: true }), king = cast('約西亞', 8.4, { z: -0.9, garb: 'armour' }), envoy = people([['messenger', 13, -0.8, 'linen']], { sp: 2.2 })[0]; void egypt; envoy.face('side', true); await arrive(10.4, '走到兩軍中間的平原');
  await tell(20, 22, { '埃及王尼哥上來': () => { play('horn'); quake(0.14, 1.4); }, '差遣使者來見': () => { bg(walkTo(envoy, 10.8, -0.8, true)); callOut(envoy, '尼哥的使者', 2.4); play('step'); }, '我與你何干': 'breath', '不肯轉去離開他': () => { king.named(2.4); play('low'); }, '改裝要與他打仗': () => { king.wear('ash'); play('clang'); } });
  await tell(23, 24, { '弓箭手射中': () => { bg(fade(0.92, 0.9)); play('wind'); later(0.5, () => { setMood('silent'); play('low'); }); }, '你拉我出陣': 'breath', '他就死了': () => { setMood('grief'); play('flute'); } }, { endHold: 1.8 }); await close(0.6);
}

async function jeremiahsLament() {
  oliveMount({ ...SKY.dusk }, { mood: 'grief', town: 2 }); const prophet = cast('耶利米', 11, { z: -1, face: 'sit' }), singersList = people((P2() ? [['harpist', 8.6, -1.2, 'ash'], ['widow', 13.4, -1, 'sack']] : [['harpist', 8.4, -1.2, 'ash'], ['widow', 13.4, -1, 'sack'], ['singer', 14.8, -1.3, 'ash'], ['singer', 7, -0.9, 'sack']])); holding(singersList[0], 'lyre', { dx: 0.34, dy: 0.5, scale: 0.4 }); singersList.forEach(person => person.face('glum')); await arrive(10.4, '走到城外的橄欖山上');
  await tell(25, 27, { '為約西亞作哀歌': () => { prophet.named(2.8); harpNotes(singersList[0]); play('flute'); weep(prophet, 6); }, '也唱哀歌': () => { play('harp'); weep(singersList[1], 6); }, '載在哀歌書上': () => { glimpse('scroll:open', 10.4, pictureHeight(), { size: 1.7, seconds: 5 }); play('scribble'); }, '所記而行的善事': 'chime', '自始至終所行的': () => { bg(tweenEnv({ ...SKY.night, stars: 0.9 }, 4)); play('star'); } }, { endHold: 3.6 }); await close(1.6);
}

export const SCENES = [makeReady, eachInHisPlace, theValleyOfMegiddo, jeremiahsLament];
