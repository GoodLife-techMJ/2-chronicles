// 歷代志下第十章：羅波安在示劍，不肯使百姓的軛輕鬆些
import { Actor, Beast, P2, bg, people, play, setMood, tween, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { callOut, cast, heaven, holding } from './actors.js';
import { standAt } from './town.js';
import { crowdOf, openGround } from './kingdom.js';
import { quake } from './battle.js';
import { stoneHall } from './palace.js';

async function lightenTheYoke() {
  openGround({ ...SKY.mist, place: 'shechem' }, { mood: 'hold', width: 130, trees: [[-7, -5.6, 'oak'], [27, -5.8, 'oak']], town: 4 }); const king = cast('羅波安', 13, { z: -1.2, flip: true }), speaker = cast('耶羅波安', 9.6, { z: -0.9 }), folk = people((P2() ? [['father', 8.2, -1.3, 'clay'], ['elder', 7, -1, 'ash']] : [['father', 8.2, -1.3, 'clay'], ['elder', 7, -1, 'ash'], ['reaper', 5.8, -1.4, 'moss'], ['widow', 4.6, -1, 'dim'], ['youth', 3.4, -1.3, 'ochre']])), yokes = folk.map(person => holding(person, 'yoke', { dx: 0, dy: 1.25, scale: 0.34 })); void yokes; folk.forEach(person => person.face('glum')); await arrive(10.4, '走到示劍的百姓中間');
  await tell(1, 3, { '要立他作王': () => { king.named(2.4); play('horn'); }, '逃往埃及': 'low', '就和以色列眾人來見': () => { speaker.named(2.4); play('step'); } });
  await tell(4, 5, { '負重軛做苦工': () => { play('creak'); folk.forEach(person => person.face('bow')); }, '輕鬆些': () => { folk.forEach(person => person.face('side')); play('breath'); const light = heaven(8, { rest: 0.2 }); light.pulse(1.8); }, '第三日再來': () => { king.face('side'); play('low'); }, '民就去了': () => { [speaker, ...folk].forEach((person, index) => bg(walkTo(person, -12 - index, person.p.z, true))); play('step'); } }, { endHold: 2.2 }); await close();
}

async function twoCounsels() {
  // 左邊是老年人，右邊是少年人，羅波安站在中間
  stoneHall({ hemiI: 0.7, keyI: 0.66 }, { x1: 28, pillars: [P2() ? 4.4 : 2.4, P2() ? 16.6 : 18.8], lamp: 12, mood: 'hold' }); const king = cast('羅波安', 10.4, { z: -1.2, face: 'down' }), old = people((P2() ? [['judge', 8, -1.3, 'wool'], ['elder', 6.8, -1, 'ash']] : [['judge', 7.8, -1.3, 'wool'], ['elder', 6.4, -1, 'ash'], ['scribe', 5, -1.4, 'sky']])), young = people((P2() ? [['youth', 12.8, -1.3, 'crimson'], ['prince', 14, -1, 'teal']] : [['youth', 13, -1.3, 'crimson'], ['prince', 14.4, -1, 'teal'], ['princeb', 15.8, -1.4, 'plum']])), lamp = { left: heaven(6.8, { rest: 0.1 }), right: null }; young.forEach(person => person.face('side', true)); await arrive(8.8, '走進羅波安商議的地方');
  await tell(6, 7, { '侍立在他面前的老年人': () => { king.named(2.2); king.face('side', true); callOut(old[0], '老年人', 2.4); }, '恩待這民': () => { lamp.left.pulse(2.4); play('light'); }, '用好話回覆': () => { glimpse('heart', 7.6, pictureHeight() - 0.4, { size: 1.3, seconds: 4 }); play('harp'); } });
  await tell(8, 11, { '卻不用老年人': () => { king.face('side'); old.forEach(person => person.face('glum')); play('low'); }, '一同長大': () => { callOut(young[0], '少年人', 2.4); play('drum'); }, '比我父親的腰還粗': 'thud', '負更重的軛': () => { glimpse('ironyoke', 12.8, pictureHeight() - 0.4, { size: 1.5, seconds: 4 }); play('clang'); quake(0.1, 0.8); }, '蠍子鞭責打': 'crack' }, { endHold: 2 }); await close();
}

async function toYourHomes() {
  openGround({ ...SKY.storm, place: 'shechem' }, { mood: 'hold', width: 150, trees: [[-7, -5.6, 'oak'], [27, -5.8, 'oak']], town: 4 }); const king = cast('羅波安', 13.2, { z: -1.2, flip: true, speed: 4 }), speaker = cast('耶羅波安', 9.6, { z: -0.9 }), folk = crowdOf(P2() ? 4 : 8, P2() ? 5 : 1.2, { spacing: 1.05, z: -1.5, speed: 2.4 }), wagon = new Actor('chariot', 18, -1.6, { scale: 0.8 }), horse = new Beast('horse', 20.6, -1.5, { sp: 5 }); await arrive(10.4, '第三日，回到示劍的城門口');
  await tell(12, 15, { '他們果然來了': () => { speaker.named(2.2); play('step'); }, '嚴厲的話': () => { king.named(2.2); play('thunder'); folk.forEach(person => person.face('glum')); }, '蠍子鞭責打你們': 'crack', '不肯依從百姓': 'low', '要應驗耶和華': 'chime' });
  await tell(16, 16, { '有甚麼分兒呢': () => { folk.forEach(person => person.face('side')); play('drum'); }, '各回各家去吧': () => { [speaker, ...folk].forEach((person, index) => bg(walkTo(person, index % 2 ? -14 : 34, person.p.z, index % 2 === 1))); play('rumble'); play('step'); } }, { endHold: 0.6 });
  await tell(17, 19, { '仍作他們的王': 'low', '急忙上車': () => { bg(walkTo(king, 18, -1.7).then(() => { standAt(king, 1.5); bg(horse.go(42)); const from = wagon.p.x; bg(tween(4, t => { wagon.p.x = from + 22 * t; king.p.x = wagon.p.x; }, t => t)); play('rumble'); })); }, '背叛大衛家': () => { play('crack'); bg(tweenEnv({ ...SKY.dusk }, 4)); setMood('grief'); } }, { endHold: 2.8 }); await close(1.6);
}

export const SCENES = [lightenTheYoke, twoCounsels, toYourHomes];
