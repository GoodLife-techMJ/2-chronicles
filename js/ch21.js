// 歷代志下第二十一章：約蘭離棄耶和華，燈光卻沒有滅
import { Actor, P, P2, R, bg, fade, glint, glow, onUpdate, people, play, setMood, tween, tweenEnv } from './kit.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { cedarHall, cedarPorch, davidsGate } from './citadel.js';
import { army, quake, smokeColumn, troopSize } from './battle.js';

async function aLampForDavid() {
  cedarHall({ dim: true, mood: 'grief' }); const king = cast('猶大王約蘭', 12.4, { z: -2.1, face: 'sit' }), seats = (P2() ? [6.6, 7.8, 9] : [3.6, 4.9, 6.2, 7.5, 8.8, 10.1]).map((x, index) => people([[['prince', 'princeb', 'youth'][index % 3], x, -1.2 - index % 2 * 0.4, ['teal', 'moss', 'sky', 'clay', 'plum', 'ochre'][index]]])[0]), lamp = new Actor('oillamp:lit', P2() ? 14.6 : 15.6, -1.4, { scale: 0.8 }), flame = { k: 1 }; void lamp; seats.forEach(person => person.face('down')); glow(P2() ? 14.6 : 15.6, 2.8, 0, () => flame.k, { c: '#ffcf80', dist: 12, k: 11 }); await arrive(10.4, '走進猶大王的宮');
  await tell(1, 3, { '亞撒利雅、耶歇': 'chime', '許多金銀、財寶': 'clang', '因為他是長子': () => { king.named(2.4); play('horn'); } });
  // 只看見座位空了，燈還亮著
  await tell(4, 7, { '用刀殺了他的眾兄弟': () => { bg(fade(1, 1.2).then(() => { seats.forEach(person => { person.a.mesh.visible = false; }); return fade(0, 2.2); })); play('low'); setMood('silent'); }, '作王八年': () => setMood('grief'), '看為惡的事': 'low', '不肯滅大衛的家': () => { bg(tween(2, t => { flame.k = 1 + t * 1.6; })); play('light'); play('harp'); }, '永遠賜燈光': () => { const light = heaven(P2() ? 14.6 : 15.6, { rest: 0.5 }); light.pulse(2.8); play('star'); glint(P2() ? 14.6 : 15.6, 1.8, -1.2, '#ffe8a0', 40); } }, { endHold: 3 }); await close();
}

async function aLetterFromElijah() {
  openGround({ ...SKY.storm, place: 'seir' }, { mood: 'war', width: 130, trees: [] }); const wagon = new Actor('chariot', 8, -1.6, { scale: 0.8 }), king = cast('猶大王約蘭', 10.4, { z: -1, garb: 'armour' }), foes = army('philistine', troopSize(3, 5), P2() ? 13.4 : 15, { spacing: 1.1, z: -1.4, faceLeft: true, garb: 'clay' }); void wagon; await arrive(10.4, '夜裡走到以東的山下');
  await tell(8, 11, { '以東人背叛猶大': () => { play('drum'); foes.forEach(person => person.face('side')); }, '夜間起來': () => { king.named(2.2); bg(tweenEnv({ ...SKY.night }, 1.6)); play('rumble'); }, '立拿人也背叛了': 'crack', '建築邱壇': 'low' }, { endHold: 0.6 }); await close(0.9);
  const hall = await changeScene(() => { cedarPorch(SKY.dusk, { mood: 'hold', throne: 13 }); const king = cast('猶大王約蘭', 13, { z: -1.4, face: 'sit' }), envoy = people([['prophetb', 9.4, -0.9, 'camelhair']])[0], letter = new Actor('openletter', 11.4, -0.6, { scale: 0.5, birth: 0.001 }); return { king, envoy, letter }; }, { dark: 0.1 }); standBy(10.4);
  await tell(12, 15, { '先知以利亞達信': () => { bg(hall.letter.birth(1)); play('scribble'); glimpse('human:elijah:down', 10.4, pictureHeight(), { size: 1.7, seconds: 4 }); }, '不行你父約沙法': 'breath', '比你好的諸兄弟': () => { hall.king.face('glum'); play('heart'); }, '降大災與': () => { play('thunder'); bg(tweenEnv({ ...SKY.storm }, 2)); }, '日加沉重': 'low' }, { endHold: 2.4 }); await close();
}

async function noOneMissedHim() {
  davidsGate({ ...SKY.dust }, { centre: 16 }); setMood('grief'); const smoke = smokeColumn(16, -5, { y: 3, strength: 0 }); await arrive(10.4, '走到耶路撒冷的城外');
  await tell(16, 17, { '非利士人和靠近古實': 'drum', '擄掠了王宮': () => { play('rumble'); quake(0.16, 1.6); bg(tween(1.6, t => { smoke.k = t * 1.2; })); }, '沒有留下一個兒子': () => { const child = cast('王子', 12, { z: -0.9, scale: 0.76, label: '約哈斯' }); child.appear?.(0.8); child.face('glum'); child.named(2.6); play('flute'); } }, { endHold: 0.6 }); await close(0.9);
  // 沒有人為他燒香料，也沒有人送他：只有一條空的路
  await changeScene(() => { openGround({ ...SKY.dusk, place: 'salem' }, { mood: 'grief', width: 130, path: 1, trees: [[-7, -5.6, 'cypress'], [27, -5.8, 'cypress']], town: 6 }); new Actor('cave', 15, -3.2, { scale: 0.74 }); onUpdate(dt => { if (R() < dt * 3) P().emit({ x: 2 + R() * 16, y: 0.9, z: -1 + R(), vx: 1.2, vy: 0.1, life: 3, size: 0.08, color: '#b89878', bright: 0.7, sw: 0.6 }); }); }, { dark: 0.1 }); standBy(10.4);
  await tell(18, 20, { '不能醫治的病': 'low', '沒有為他燒': 'wind', '去世無人思慕': () => { play('breath'); setMood('silent'); }, '不在列王的墳墓裡': () => { play('flute'); setMood('grief'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [aLampForDavid, aLetterFromElijah, noOneMissedHim];
