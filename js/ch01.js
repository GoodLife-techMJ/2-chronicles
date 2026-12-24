// 歷代志下第一章：所羅門在基遍求智慧
import { Actor, Beast, P2, R, bg, cart, fire, glint, later, people, play, setMood, tally, tween } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, sparkle } from './actors.js';
import { dot, lights } from './handy.js';
import { openGround } from './kingdom.js';
import { davidsGate } from './citadel.js';
import { smokeColumn } from './battle.js';

async function atGibeon() {
  openGround({ ...SKY.gold, place: 'bethel' }, { mood: 'hold', hill: 1.8, width: 130, path: 0.7, trees: [[-7, -5.6, 'oak'], [27, -5.8, 'oak']] }); new Actor('tabernacle', P2() ? 14.4 : 16, -5, { scale: P2() ? 0.76 : 1.05 }); new Actor('bronzealtar', 12.6, -2.2, { scale: 0.6 }); const flame = fire(12.6, -2.1, 1.7, 0.9, 0), king = cast('所羅門', 5.4, { z: -1, speed: 1.6 }), train = people((P2() ? [3.8, 2.4] : [3.8, 2.4, 1, -0.4]).map((x, index) => [['officer', 'judge', 'soldier', 'elder'][index], x, -1.1 - index % 2 * 0.4, ['armour', 'plum', 'iron', 'wool'][index]]), { sp: 1.6 }); await arrive(10.4, '跟著所羅門走上基遍'); [king, ...train].forEach((person, index) => bg(walkTo(person, 10.4 - index * 1.35, person.p.z)));
  await tell(1, 3, { '國位堅固': () => { king.named(2.4); play('horn'); }, '所羅門吩咐以色列眾人': 'drum', '會幕': () => { play('chime'); const light = heaven(15, { rest: 0.3, z: -6 }); light.pulse(1.9); } });
  await tell(4, 6, { '神的約櫃': () => glimpse('covenantark', 10.4, pictureHeight() + 0.2, { size: 2, seconds: 5 }), '比撒列所造的銅壇': () => { glint(12.6, 2, -2, '#ffd890', 24); play('clang'); }, '獻一千犧牲': () => { bg(tween(1.4, t => { flame.k = t; })); smokeColumn(12.6, -2.4, { y: 2.6, strength: 1, colour: '#d8d0c8' }); play('fire'); king.face('pray'); } }, { endHold: 2.2 }); await close();
}

async function askWhatYouWill() {
  openGround({ ...SKY.deepnight, place: 'bethel', stars: 1 }, { mood: 'still', hill: 1.8, trees: [[-7, -5.6, 'oak'], [27, -5.8, 'oak']] }); new Actor('tent:3', 14.6, -3.2, { scale: 0.9 }); fire(13, -0.8, 0.8, 0.34, 0.8); const king = cast('所羅門', 10.8, { z: -1, face: 'sit' }), light = heaven(10.8, { rest: 0.24, width: 0.7 }), grains = lights(260); await arrive(9.4, '走到夜裡的帳棚旁邊');
  await tell(7, 9, { '向所羅門顯現': () => { king.named(2.4); king.face('up'); light.pulse(3); play('light'); }, '你可以求': 'chime', '接續他作王': 'harp', '如同地上塵沙那樣多': () => { play('star'); for (let i = 0; i < 230; i++) dot(grains, 10.4 + (R() - 0.5) * (P2() ? 10 : 22), 0.86 + R() * 0.5, -4 + R() * 3.4, { colour: ['#f0d8a0', '#ffe8c0', '#c8b080'][i % 3], size: 0.07 + R() * 0.05, delay: R() * 2.4 }); } });
  await tell(10, 12, { '賜我智慧聰明': () => { king.face('pray'); play('heart'); light.pulse(2); }, '並不求資財': 'breath', '只求智慧聰明': 'chime', '必賜你智慧聰明': () => { light.pulse(3.2); play('light'); play('harp'); sparkle(king, '#ffe8b0', 40, 1.6); }, '以後也必沒有': 'star' }, { endHold: 2.8 }); await close();
}

async function likeStones() {
  davidsGate({ ...SKY.noon }, { centre: 19 }); setMood('city'); const king = cast('所羅門', 14.6, { z: -1.2, flip: true }); const wagons = [22, 27.6].map((x, index) => ({ cart: new Actor('chariot', x, -0.6 - index * 0.3, { scale: 0.7, flip: true }), horse: new Beast('horse', x - 2.4, -0.5 - index * 0.3, { flip: true, sp: 2.6 }) })), piles = [[6.6, 'ingots', 0.8], [8.2, 'silver', 0.8], [9.8, 'ingots', 0.7], [4.4, 'silver', 0.8]].map(([x, name, scale]) => new Actor(name, x, -0.7, { scale, birth: 0.001, edge: '#ffe2a0' })); await arrive(10.4, '走到耶路撒冷的城門口');
  await tell(13, 15, { '治理以色列人': () => { king.named(2.4); play('horn'); }, '戰車一千四百輛': () => { bg(tally('戰車', 0, 1400, '輛', 1.6)); wagons.forEach(({ cart, horse }, index) => { const from = cart.p.x, to = 12.4 + index * 4.6; bg(horse.go(to - 2.4)); bg(tween((from - to) / 2.6, t => { cart.p.x = from + (to - from) * t; }, t => t)); }); play('rumble'); }, '金銀多如石頭': () => { piles.forEach((pile, index) => later(index * 0.3, () => { bg(pile.birth(0.6)); play('clang'); glint(pile.p.x, 1.4, -0.5, '#ffe08a', 12); })); }, '高原的桑樹': () => glimpse('logs', 10.4, pictureHeight(), { size: 1.6, seconds: 3.6 }) });
  await tell(16, 17, { '從埃及帶來的': 'step', '六百舍客勒': () => { bg(tally('一輛車', 0, 600, '舍客勒', 1)); play('clang'); }, '一百五十舍客勒': () => { bg(tally('一匹馬', 0, 150, '舍客勒', 1)); play('clang'); } }, { endHold: 2.4 }); await close(1.6);
}

export const SCENES = [atGibeon, askWhatYouWill, likeStones];
