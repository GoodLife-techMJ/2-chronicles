// 歷代志下第十二章：金盾牌換成了銅盾牌
import { Actor, Beast, P2, bg, cart, dustUp, fly, later, people, play, setMood, tally, tween, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { cedarPorch, davidsGate } from './citadel.js';
import { quake } from './battle.js';

async function shishak() {
  openGround({ ...SKY.dust, place: 'negev' }, { mood: 'war', width: 150, trees: [] }); const wagons = (P2() ? [16, 20] : [14, 18.4, 22.8, 27.2]).map((x, index) => ({ cart: new Actor('chariot', x, -1.6 - index % 2 * 1.1, { scale: 0.78, flip: true }), horse: new Beast('horse', x - 2.5, -1.5 - index % 2 * 1.1, { flip: true, sp: 1.2 }) })), chief = cast('法老', 13.4, { z: -0.8, flip: true, label: '示撒' }), scouts = people([['soldier', 5.4, -1, 'iron'], ['soldier', 4.2, -1.3, 'moss']]); await arrive(8.4, '走到曠野邊上，看見塵土');
  await tell(1, 4, { '離棄耶和華的律法': () => { play('low'); }, '示撒上來': () => { chief.named(2.6); play('horn'); }, '一千二百輛': () => { bg(tally('戰車', 0, 1200, '輛', 1.6)); wagons.forEach(({ cart, horse }) => { const from = cart.p.x; bg(horse.go(from - 2.5 - 5)); bg(tween(4.2, t => { cart.p.x = from - 5 * t; }, t => t)); dustUp(from, 4, 20); }); play('rumble'); quake(0.16, 2.4); }, '馬兵六萬': () => bg(tally('馬兵', 0, 60000, '名', 1.4)), '攻取了猶大的堅固城': () => { scouts.forEach(person => bg(walkTo(person, -12, person.p.z, true))); play('drum'); } }, { endHold: 2.2 }); await close();
}

async function theyHumbled() {
  cedarPorch(SKY.storm, { mood: 'grief', throne: 13 }); const king = cast('羅波安', 13, { z: -1.4, face: 'glum' }), chiefs = people((P2() ? [['officer', 14.6, -1.8, 'armour'], ['judge', 11.4, -1.9, 'plum']] : [['officer', 14.8, -1.8, 'armour'], ['judge', 16, -1.4, 'plum'], ['elder', 11.4, -1.9, 'wool'], ['soldier', 17.2, -1.8, 'iron']])), prophet = cast('示瑪雅', 8.8, { z: -0.9 }); chiefs.forEach(person => person.face('glum')); await arrive(10.4, '走進聚集在耶路撒冷的首領中間');
  await tell(5, 6, { '先知示瑪雅': () => { prophet.named(2.4); play('chime'); }, '你們離棄了我': 'low', '都自卑說': () => { [king, ...chiefs].forEach(person => person.face('bow')); play('breath'); }, '耶和華是公義的': () => { play('heart'); const light = heaven(12.6, { rest: 0.4, width: 0.8 }); light.pulse(2.4); } });
  await tell(7, 8, { '見他們自卑': () => { play('light'); bg(tweenEnv({ ...SKY.gold }, 4)); setMood('rest'); }, '必不滅絕他們': 'harp', '有何分別': 'breath' }, { endHold: 2.4 }); await close();
}

async function bronzeForGold() {
  // 牆上的金盾牌一面一面被拿走，掛上銅的
  davidsGate({ ...SKY.dusk }, { centre: P2() ? 16 : 19 }); setMood('grief'); const spots = P2() ? [6.6, 8.2, 9.8, 11.4] : [2.6, 4.4, 6.2, 8, 9.8, 11.6], shields = spots.map(x => new Actor('goldshield', x, -3.4, { y: 2.1, scale: 0.62, sink: 0, shadow: false })), rail = [spots[0] - 0.9, spots.at(-1) + 0.9].map(x => new Actor('cedarpost', x, -3.6, { scale: 0.34 })), king = cast('羅波安', P2() ? 13.2 : 14, { z: -1, flip: true, face: 'glum' }), guards = people([['soldier', 8.6, -1.2, 'iron'], ['soldier', 10.4, -1, 'iron']]); void rail; await arrive(10.4, '走到掛盾牌的牆前面');
  await tell(9, 11, { '奪了耶和華殿': () => { shields.forEach((shield, index) => later(index * 0.28, () => { play('clang'); bg(fly(shield, () => [30, 4, -2], 1.6, 2).then(() => shield.remove())); })); }, '製造銅盾牌': () => { king.named(2.4); spots.forEach((x, index) => later(1 + index * 0.24, () => { const plate = new Actor('bronzeshield', x, -3.4, { y: 2.1, scale: 0.62, sink: 0, shadow: false, birth: 0.001 }); bg(plate.birth(0.6)); play('thud'); })); }, '護衛兵就拿這盾牌': () => { guards.forEach(person => holding(person, 'bronzeshield', { dx: 0.3, dy: 0.2, scale: 0.42 })); play('step'); }, '放在護衛房': 'low' });
  await tell(12, 16, { '王自卑的時候': () => { king.face('bow'); play('breath'); bg(tweenEnv({ ...SKY.dawn }, 4)); }, '有善益的事': 'harp', '作王十七年': () => bg(tally('作王', 0, 17, '年', 1.2)), '不立定心意尋求': () => { king.face('glum'); play('low'); bg(tweenEnv({ ...SKY.dusk }, 4)); }, '時常爭戰': 'drum', '與他列祖同睡': 'flute' }, { endHold: 2.8 }); await close(1.6);
}

export const SCENES = [shishak, theyHumbled, bronzeForGold];
