// 歷代志下第十四章：亞撒仰賴耶和華
import { Actor, Beast, P2, R, bg, dustUp, later, people, petals, play, setMood, tally, tween, tweenEnv } from './kit.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { dot, lights } from './handy.js';
import { openGround } from './kingdom.js';
import { advance, army, quake, retreat, troopSize } from './battle.js';

async function tenQuietYears() {
  openGround({ ...SKY.dawn, place: 'judea' }, { mood: 'rest', width: 130, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']] }); const king = cast('亞撒', 10.4, { z: -1 }), idol = new Actor('asherah', 14.4, -2, { scale: 0.7 }), men = people([['cutter', 12.8, -1.2, 'moss'], ['mason', 7.8, -1.4, 'clay']]), walls = (P2() ? [6.4, 13.4] : [2.4, 8, 15.4, 20.6]).map((x, index) => new Actor(index % 2 ? 'gatetower' : 'keep', x, -4.8, { scale: 0.6, birth: 0.001 })); await arrive(9.8, '走到亞撒的田野');
  await tell(1, 5, { '國中太平十年': () => { king.named(2.4); bg(tally('太平', 0, 10, '年', 1.6)); play('harp'); petals(10.4, 30); }, '砍下木偶': () => { men[0].face('smith'); play('crack'); bg(tween(1, t => { idol.mesh.rotation.z = -1.5 * t; idol.p.y = 0.75 - t * 0.3; }).then(() => { play('thud'); dustUp(15, 2, 20); later(0.8, () => { idol.mesh.visible = false; }); })); }, '尋求耶和華': () => { king.face('pray'); const light = heaven(10.4, { rest: 0.4 }); light.pulse(2.2); play('light'); } });
  await tell(6, 8, { '建造了幾座堅固城': () => { walls.forEach((wall, index) => later(index * 0.5, () => { bg(wall.birth(1.4)); play('thud'); dustUp(wall.p.x, 2, 16); })); men.forEach(person => person.face('smith')); }, '四圍築牆，蓋樓': 'dig', '他就賜我們四境平安': 'harp', '大能的勇士': () => { bg(tally('猶大和便雅憫', 0, 580000, '人', 1.6)); play('drum'); } }, { endHold: 2.4 }); await close();
}

async function weRelyOnYou() {
  openGround({ ...SKY.dust, place: 'shephelah' }, { mood: 'war', width: 170, hill: 1.8, trees: [] }); const king = cast('亞撒', 9.2, { z: -0.9, garb: 'armour' }), men = army('israel', troopSize(2, 4), P2() ? 6.6 : 4.2, { spacing: 1.2, z: -1.4 }), host = army('philistine', troopSize(6, 14), P2() ? 11.6 : 13, { spacing: P2() ? 0.76 : 0.92, z: -1.8, rows: 3, faceLeft: true, garb: 'plum' }), spears = lights(80); for (let i = 0; i < 60; i++) dot(spears, 13 + R() * 16, 1.8 + R() * 1.6, -9 - R() * 4, { colour: '#c8a878', size: 0.1, delay: R() }); await arrive(10.4, '走到洗法谷');
  await tell(9, 10, { '率領軍兵一百萬': () => { bg(tally('古實的軍兵', 0, 1000000, '人', 2)); play('rumble'); quake(0.18, 2); }, '彼此擺陣': 'drum' });
  await tell(11, 11, { '亞撒呼求': () => { king.named(2.4); king.face('pray'); setMood('silent'); play('breath'); }, '能幫助軟弱的': () => { const light = heaven(9.2, { rest: 0.6, width: 0.8 }); light.pulse(3); play('light'); setMood('hold'); }, '我們仰賴你': () => { men.forEach(person => person.face('pray')); play('heart'); }, '不要容人勝過你': 'horn' }, { endHold: 1 });
  await tell(12, 15, { '古實人就逃跑了': () => { retreat(host, 34); advance(men, 6, { speed: 3 }); play('horn'); quake(0.2, 2); king.face('up'); }, '直到基拉耳': 'step', '都甚恐懼': 'low', '許多的羊和駱駝': () => { bg(tweenEnv({ ...SKY.gold }, 3)); setMood('light'); [['sheep', 30], ['camel', 33], ['sheepb', 35.4], ['camel', 38]].forEach(([kind, x], index) => { const beast = new Beast(kind, x, -0.6 - index % 2 * 0.5, { flip: true, sp: 2.6 }); bg(beast.go(11 + index * 2)); }); play('harp'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [tenQuietYears, weRelyOnYou];
