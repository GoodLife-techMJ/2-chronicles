// 歷代志下第九章：示巴女王和四方來的人
import { Actor, Beast, P2, bg, glint, later, people, play, setMood, tally, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { cast, heaven, holding, sparkle } from './actors.js';
import { openGround } from './kingdom.js';
import { forestHouse } from './temple.js';
import { tossTo } from './choir.js';

async function theQueenOfSheba() {
  forestHouse({ centre: 10.4 }); const throne = new Actor('ivorythrone', 13.2, -2.6, { scale: 0.5 }), king = cast('所羅門', 13.2, { z: -1.2, face: 'down' }), queen = cast('示巴女王', 9.4, { z: -0.9 }), maids = people([['cushite', 7.6, -1.2, 'sun'], ['maid', 6.4, -0.9, 'rose']]); void throne; maids.forEach((person, index) => holding(person, ['spicejars', 'gemchest'][index], { dx: 0.34, dy: 0.6, scale: 0.34 })); await arrive(10.4, '走進示巴女王來見所羅門的地方');
  await tell(1, 2, { '示巴女王聽見': () => { queen.named(2.6); play('flute'); }, '駱駝馱著香料': () => glimpse('beast:camel', 10.4, pictureHeight() + 0.6, { size: 2, seconds: 4 }), '難解的話試問': () => { play('breath'); for (let i = 0; i < 5; i++) later(i * 0.3, () => glint(queen.p.x + 0.6, 2.2 + i * 0.2, -0.8, '#b8d8ff', 6)); }, '都答上了': () => { king.named(2.2); for (let i = 0; i < 6; i++) later(i * 0.24, () => { glint(king.p.x - 0.6, 2.2 + i * 0.2, -1, '#ffe8b0', 8); play('pop'); }); } });
  await tell(3, 6, { '席上的珍饈美味': () => { const row = pictureRow(['grapes', 'bread', 'goldvessel'], 10.4, pictureHeight() + 0.4, { size: 1.4 }); row.show(); later(4, () => row.hide()); play('chime'); }, '詫異得神不守舍': () => { queen.face('up'); play('breath'); }, '實在是真的': 'chime', '還不到一半': () => { queen.face('side'); play('light'); } });
  await tell(7, 8, { '是有福的': 'harp', '應當稱頌的': () => { queen.face('pray'); const light = heaven(11.4, { rest: 0.4 }); light.pulse(2.4); play('light'); }, '秉公行義': () => { king.face('bow'); play('horn'); } }, { endHold: 2.4 }); await close();
}

async function giftsBothWays() {
  openGround({ ...SKY.gold, place: 'salem' }, { mood: 'rest', width: 140, path: 0.9, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 5 }); const king = cast('所羅門', 12.8, { z: -1, flip: true }), queen = cast('示巴女王', 9, { z: -0.9, speed: 1.4 }), camels = (P2() ? [5.4] : [5.4, 2.4]).map((x, index) => new Beast('camel', x, -1.8 - index * 0.4, { flip: true, sp: 1.4 })); await arrive(10.4, '走到送禮的地方');
  await tell(9, 11, { '一百二十他連得金子': () => { queen.named(2.4); bg(tally('金子', 0, 120, '他連得', 1.4)); ['ingots', 'gemchest', 'spicejars'].forEach((gift, index) => later(index * 0.5, () => { bg(tossTo(gift, [queen.p.x + 0.4, 1.4], [11.4 + index * 0.2, 0.9, -0.5], { high: 1.6, scale: 0.5 })); play('pop'); })); }, '檀香木': 'thud', '做琴瑟': () => { glimpse('lyre', 10.4, pictureHeight(), { size: 1.8, seconds: 4 }); play('harp'); } });
  await tell(12, 12, { '還她禮物': () => { king.named(2.4); ['goldvessel', 'garment:2', 'silverbowl'].forEach((gift, index) => later(index * 0.5, () => { bg(tossTo(gift, [king.p.x - 0.4, 1.4], [queen.p.x + 0.4, 1.2, -0.7], { high: 1.8, scale: 0.46 })); play('chime'); })); }, '轉回本國去了': () => { bg(walkTo(queen, -12, -0.9, true)); camels.forEach(camel => bg(camel.go(camel.p.x - 20))); play('step'); play('flute'); } }, { endHold: 3 }); await close();
}

async function theIvoryThrone() {
  // 六層臺階，十二個獅子
  forestHouse({ centre: 13 }); const seat = new Actor('ivorythrone', 10.4, -2.8, { scale: P2() ? 0.72 : 0.94, birth: 0.001 }), king = cast('所羅門', P2() ? 7.2 : 6, { z: -1 }), shields = (P2() ? [5.6, 15.2] : [2.4, 4, 17, 18.6]).map(x => new Actor('goldshield', x, -2, { scale: 0.7, birth: 0.001 })); await arrive(10.4, '走進黎巴嫩林宮');
  await tell(13, 16, { '六百六十六他連得': () => { king.named(2.4); bg(tally('一年', 0, 666, '他連得', 1.6)); play('clang'); }, '金子打成擋牌': () => { shields.forEach((shield, index) => later(index * 0.3, () => { bg(shield.birth(0.7)); glint(shield.p.x, 1.8, -1.8, '#ffe890', 16); play('clang'); })); }, '盾牌三百面': () => bg(tally('盾牌', 0, 300, '面', 1.2)) });
  await tell(17, 19, { '用象牙製造': () => { bg(seat.birth(2)); play('light'); }, '六層臺階': () => { bg(tally('臺階', 0, 6, '層', 1.2)); play('step'); }, '十二個獅子站立': () => { bg(tally('獅子', 0, 12, '個', 1.4)); play('roar'); }, '沒有這樣做的': 'harp' });
  await tell(20, 21, { '飲器都是金的': 'clang', '三年一次裝載': () => { const row = pictureRow(['ape', 'peacock', 'tusks'], 10.4, pictureHeight() + 0.8, { size: P2() ? 1.2 : 1.5 }); row.show(); later(6, () => row.hide()); play('splash'); play('chime'); } }, { endHold: 2.8 }); await close();
}

async function allTheKings() {
  openGround({ ...SKY.harvest, place: 'salem' }, { mood: 'city', width: 140, path: 0.9, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 3 }); const king = cast('所羅門', 12.6, { z: -1.2, flip: true }), guests = people((P2() ? [['stranger', 3, -0.9, 'plum'], ['cushite', 1.6, -1.3, 'sun'], ['officer', 0.2, -0.9, 'teal']] : [['stranger', 3, -0.9, 'plum'], ['cushite', 1.6, -1.3, 'sun'], ['officer', 0.2, -0.9, 'teal'], ['stranger', -1.2, -1.3, 'crimson'], ['elder', -2.6, -0.9, 'ochre']]), { sp: 1.7 }); guests.forEach((person, index) => holding(person, ['goldvessel', 'silverbowl', 'garment:2', 'spear', 'spicejars'][index], { dx: 0.36, dy: 0.5, scale: 0.44 })); await arrive(10.4, '走到四方來的人中間'); guests.forEach((person, index) => bg(walkTo(person, 10.6 - index * 1.4, person.p.z)));
  await tell(22, 26, { '勝過天下的列王': () => { king.named(2.4); play('horn'); }, '智慧的話': () => { sparkle(king, '#ffe8b0', 30, 1.6); play('chime'); guests.forEach(person => person.face('side')); }, '各帶貢物': 'step', '四千棚': () => bg(tally('馬', 0, 4000, '棚', 1.2)), '從大河到非利士地': 'horn' });
  await tell(27, 31, { '銀子多如石頭': 'clang', '默示書上嗎': 'scribble', '共四十年': () => { bg(tally('作王', 0, 40, '年', 1.6)); play('chime'); bg(tweenEnv({ ...SKY.dusk }, 5)); }, '與他列祖同睡': () => { king.face('bow'); setMood('grief'); play('flute'); }, '羅波安接續他': 'low' }, { endHold: 2.8 }); await close(1.6);
}

export const SCENES = [theQueenOfSheba, giftsBothWays, theIvoryThrone, allTheKings];
