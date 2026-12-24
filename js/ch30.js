// 歷代志下第三十章：驛卒走遍各地，請大家回來守節
import { Actor, Beast, P, P2, R, bg, glow, later, people, play, setMood, tally, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, setOut, tell, walkAndListen } from './narrate.js';
import { callOut, cast, heaven, holding, sparkle } from './actors.js';
import { cheer, crowdOf, openGround } from './kingdom.js';
import { templeCourt } from './temple.js';
import { singers } from './choir.js';

async function theRunners() {
  // 一個驛卒帶著信，從耶路撒冷往北跑
  openGround({ ...SKY.dawn, place: 'judea' }, { mood: 'hold', width: 190, path: 1, grass: 600, trees: [[-9, -5.8, 'olive'], [24, -5.8, 'oak'], [52, -5.6, 'oak'], [76, -5.8, 'olive']], town: 4 }); const king = cast('希西家', 7.4, { z: -1.2, face: 'down' }), runner = people([['messenger', 9.4, -0.8, 'sky']], { sp: 5 })[0], letter = holding(runner, 'openletter', { dx: 0.34, dy: 0.8, scale: 0.24 }); void letter; [[32, 4], [36, 6], [61, 2], [65, 7]].forEach(([x, kind]) => new Actor('house:' + kind, x, -4.4, { scale: 0.86 })); const mockers = people([['youth', 33.4, -1.2, 'plum'], ['stranger', 34.8, -1, 'clay']]), humble = people([['elder', 62.4, -1.1, 'wool'], ['mother', 63.8, -1.2, 'rose'], ['father', 65, -1, 'moss']], { sp: 2 }); mockers.forEach(person => person.face('side', true)); await setOut(-3.6);
  await walkAndListen([
    [5, '走到寫信的希西家身邊', 1, 5, { '又寫信給': () => { king.named(2.4); play('scribble'); }, '在二月內守逾越節': 'chime', '從別是巴直到但': () => { play('horn'); later(1.6, () => { bg(walkTo(runner, 30.4, -0.8)); play('step'); }); } }],
    [28, '跟著驛卒跑到北邊的城', 6, 10, { '你們當轉向耶和華': () => { callOut(runner, '驛卒', 2.4); play('harp'); }, '硬著頸項': 'low', '有恩典、施憐憫': () => { const light = heaven(31, { rest: 0.4 }); light.pulse(2.6); play('light'); }, '戲笑他們': () => { mockers.forEach(person => person.face('up')); play('drum'); later(2, () => { bg(walkTo(runner, 60.6, -0.8)); play('step'); }); } }],
    [58.4, '再往前跑到下一座城', 11, 12, { '也有人自卑': () => { humble.forEach(person => person.face('bow')); play('heart'); later(1.4, () => { humble.forEach(person => bg(walkTo(person, person.p.x - 30, person.p.z, true))); play('step'); }); }, '一心遵行': 'harp' }],
  ]); await close();
}

async function hePrayedForThem() {
  templeCourt(SKY.dusk, { stage: 4, centre: P2() ? 6.6 : 5, pillars: true, mood: 'still' }); const king = cast('希西家', 10.4, { z: -1.1, face: 'down' }), guests = people((P2() ? [['elder', 12.4, -0.9, 'wool'], ['mother', 13.6, -1.1, 'rose'], ['father', 14.8, -0.8, 'moss']] : [['elder', 12.6, -0.9, 'wool'], ['mother', 13.9, -1.1, 'rose'], ['father', 15.2, -0.8, 'moss'], ['boy', 16.3, -1.1, 'clay', 0.74], ['widow', 17.5, -0.8, 'plum']])), lambs = [new Beast('sheep', 8.2, -0.7, { s: 0.7 }), new Beast('sheep', 7, -1.1, { s: 0.7, flip: true })], light = heaven(13.4, { rest: 0.2, width: 1 }); void lambs; guests.forEach(person => person.face('glum')); await arrive(10.4, '走到從北邊來的人旁邊');
  await tell(13, 17, { '成為大會': 'horn', '拋在汲淪溪中': 'splash', '宰了逾越節的羊羔': 'low', '覺得慚愧': 'heart', '尚未自潔': () => { guests.forEach(person => person.face('bow')); play('breath'); } });
  await tell(18, 20, { '他們卻也吃逾越節的羊羔': () => { play('low'); }, '希西家為他們禱告': () => { king.named(2.6); king.face('pray'); play('harp'); }, '也饒恕他': () => { light.pulse(2.6); play('light'); }, '垂聽希西家的禱告': () => { light.pulse(3.2); guests.forEach(person => { person.face('up'); sparkle(person, '#ffe2a0', 14, 1.4); }); play('light'); play('harp'); setMood('light'); bg(tweenEnv({ ...SKY.gold }, 4)); } }, { endHold: 3 }); await close();
}

async function sevenMoreDays() {
  openGround({ ...SKY.night, place: 'salem', stars: 0.8 }, { mood: 'light', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 5 }); [[4.6, -2.6], [16.8, -2.6]].forEach(([x, z]) => { new Actor('lampstool', x, z, { scale: 0.8 }); glow(x, 2.8, -1, () => 1, { c: '#ffbe70', dist: 13, k: 16 }); }); const king = cast('希西家', 10.4, { z: -1.6, face: 'down' }), folk = crowdOf(P2() ? 5 : 9, P2() ? 5.8 : 2.4, { spacing: P2() ? 1.9 : 1.9, z: -2.4, spread: 0.6 }), choir = singers(P2() ? 13.4 : 15.8, { count: P2() ? 2 : 4, z: -0.9 }), priests = people([['priest', 8.8, -1.2, 'linen']]); await arrive(10.4, '走進過節的人中間');
  await tell(21, 23, { '大大喜樂': () => { king.named(2.4); cheer(folk, 10.4, { flowers: 50 }); choir.sing(1); play('horn'); }, '慰勞一切': 'heart', '再守節七日': () => { bg(tally('守節', 7, 14, '日', 1.6)); choir.crash(); play('harp'); } });
  await tell(24, 27, { '羊七千隻': 'chime', '盡都喜樂': () => { cheer(folk, 10.4, { flowers: 60 }); play('horn'); }, '沒有這樣的喜樂': () => { choir.sing(1); play('harp'); }, '為民祝福': () => { priests[0].face('up'); folk.forEach(person => person.face('bow')); play('breath'); }, '達到天上的聖所': () => { const light = heaven(10.4, { rest: 0.6, width: 1 }); light.pulse(3.2); play('light'); play('star'); for (let i = 0; i < 40; i++) later(i * 0.05, () => P().emit({ x: 10.4 + (R() - 0.5) * 8, y: 2, z: -1.6, vx: 0, vy: 2.4 + R(), life: 3.4, size: 0.09, color: '#ffe8b0', bright: 1.8, sw: 0.6 })); } }, { endHold: 3.6 }); await close(1.6);
}

export const SCENES = [theRunners, hePrayedForThem, sevenMoreDays];
