// 歷代志下第三十三章：瑪拿西在急難的時候自卑
import { Actor, P2, bg, fade, fire, fly, later, people, play, setMood, tally, tweenEnv } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { cedarHall, davidsGate } from './citadel.js';
import { templeCourt } from './temple.js';
import { babylon } from './prophets.js';
import { smokeColumn } from './battle.js';
import { stoneHall } from './palace.js';

async function fiftyFiveYears() {
  templeCourt({ ...SKY.night, hemiI: 0.72, stars: 1 }, { stage: 4, centre: 14.6, pillars: true, mood: 'grief' }); const king = cast('瑪拿西', 10, { z: -1 }), altars = (P2() ? [7.4] : [4, 7]).map((x, index) => new Actor(index ? 'asherah' : 'baalaltar', x, -2, { scale: 0.7, birth: 0.001 })), idol = new Actor('carvedimage', 12, -2, { scale: 0.74, birth: 0.001 }); await arrive(10.4, '夜裡走到殿的院子');
  await tell(1, 5, { '作王五十五年': () => { king.named(2.4); bg(tally('作王', 0, 55, '年', 1.6)); }, '重新建築他父希西家': () => { altars.forEach((altar, index) => later(index * 0.6, () => { bg(altar.birth(1.2)); play('thud'); })); }, '我的名必永遠': 'breath', '為天上的萬象築壇': () => { play('star'); play('low'); } });
  await tell(6, 10, { '兒女經火': () => { bg(fade(0.86, 1.4).then(() => fade(0, 2.6))); play('low'); setMood('silent'); }, '立雕刻的偶像': () => { setMood('grief'); bg(idol.birth(1.4)); play('thud'); }, '必立我的名': 'flute', '耶和華警戒瑪拿西': () => { const light = heaven(10, { rest: 0.2 }); light.pulse(2); play('light'); }, '卻是不聽': () => { king.face('side', true); play('low'); } }, { endHold: 2.6 }); await close();
}

async function inDistress() {
  babylon({ ...SKY.dust }, { centre: 15, mood: 'grief' }); const king = cast('瑪拿西', 3, { z: -0.9, garb: 'sack', speed: 0.9 }), guards = people([['assyrian', 4.8, -1.2, 'iron'], ['assyrianb', 1.6, -1.1, 'iron']], { sp: 0.9 }), chain = holding(king, 'bronzechain', { dx: 0.2, dy: 0.3, scale: 0.4 }); void chain; king.face('glum'); await arrive(10.4, '走到巴比倫的城門外'); [king, ...guards].forEach(person => bg(walkTo(person, person.p.x + 6, person.p.z)));
  await tell(11, 11, { '用鐃鉤鉤住': () => { king.named(2.4); play('clang'); }, '帶到巴比倫去': 'step' }, { endHold: 0.5 }); await close(0.9);
  const cell = await changeScene(() => { stoneHall({ hemiI: 0.3, keyI: 0.26 }, { x1: 28, pillars: [], lamp: 30, mood: 'still', warmth: 0 }); const king = cast('瑪拿西', 10.8, { z: -1.2, garb: 'sack', face: 'glum' }); new Actor('stubble', 12, -1, { scale: 0.7 }); return { king, light: heaven(10.8, { rest: 0.06, width: 0.6 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(12, 13, { '在急難的時候': () => { cell.king.named(2.4); play('low'); }, '極其自卑': () => { cell.king.face('bow'); weep(cell.king, 6); play('heart'); }, '祈禱耶和華': () => { cell.king.face('pray'); cell.light.pulse(1.8); play('breath'); }, '垂聽他的禱告': () => { cell.light.pulse(3.2); play('light'); bg(tweenEnv({ hemiI: 0.7, keyI: 0.7 }, 3)); setMood('rest'); play('harp'); }, '歸回耶路撒冷': 'step', '惟獨耶和華是　神': () => { cell.king.face('up'); play('chime'); cell.light.pulse(2.6); } }, { endHold: 3.2 }); await close();
}

async function thrownOutside() {
  davidsGate({ ...SKY.dawn }, { centre: P2() ? 15 : 17 }); setMood('hold'); const king = cast('瑪拿西', 10.6, { z: -1 }), idols = (P2() ? [8.6, 12.4] : [6.6, 8.4, 12.4]).map((x, index) => new Actor(['carvedimage', 'asherah', 'baalaltar'][index], x, -1.4, { scale: 0.62 })), men = people([['mason', 7.4, -1, 'clay'], ['soldier', 13.8, -1, 'iron']]); await arrive(10.4, '走到修好的城牆前');
  await tell(14, 15, { '這牆築得甚高': () => { king.named(2.4); men[0].face('smith'); play('dig'); }, '拋在城外': () => { idols.forEach((idol, index) => later(index * 0.5, () => { play('wind'); bg(fly(idol, () => [-10 - index * 2, 1, -1], 1.6, 4).then(() => { idol.remove(); play('crash'); })); })); } });
  await tell(16, 20, { '重修耶和華的祭壇': () => { const altar = new Actor('altar:1', 12.6, -1.8, { scale: 0.86, birth: 0.001, edge: '#ffe2a0' }); bg(altar.birth(1.4)); play('thud'); later(1.8, () => { fire(12.6, -1.7, 2.2, 0.9, 1); smokeColumn(12.6, -1.9, { y: 3, strength: 0.7, colour: '#d8d0c8' }); play('fire'); king.face('pray'); play('harp'); }); }, '和禱告他　神的話': 'breath', '怎樣應允他': () => { const light = heaven(10.6, { rest: 0.4 }); light.pulse(2.6); play('light'); }, '葬在自己的宮院裡': () => { king.face('bow'); play('flute'); } }, { endHold: 2.6 }); await close();
}

async function amon() {
  cedarHall({ dim: true, mood: 'grief' }); const king = cast('亞們', 12.4, { z: -2.1, face: 'sit' }), men = people([['officer', 8.6, -1.2, 'ash'], ['servant', 7.2, -1, 'dim']]), boy = cast('小約西亞', 15, { z: -1.2, scale: 0.7, flip: true }); boy.a.mesh.visible = false; void men; await arrive(10.4, '走進亞們的宮');
  await tell(21, 23, { '作王二年': () => { king.named(2.4); bg(tally('作王', 0, 2, '年', 0.8)); }, '所雕刻的偶像': 'low', '像他父瑪拿西自卑': 'breath' });
  await tell(24, 25, { '在宮裡殺了他': () => { bg(fade(1, 1.2).then(() => { king.a.mesh.visible = false; men.forEach(person => { person.a.mesh.visible = false; }); boy.a.mesh.visible = true; return fade(0, 2.2); })); play('low'); }, '立他兒子約西亞': () => { boy.named(2.8); play('chime'); const light = heaven(15, { rest: 0.3 }); light.pulse(2); bg(tweenEnv({ hemiI: 0.8, keyI: 0.8 }, 3)); setMood('rest'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [fiftyFiveYears, inDistress, thrownOutside, amon];
