// 歷代志下第八章：建造城邑，殿的事務照著班次，船到俄斐
import { Actor, P2, bg, dustUp, glint, later, people, petals, play, tally, tween, tweenEnv } from './kit.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { cast, heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { harbour, templeCourt } from './temple.js';
import { singers } from './choir.js';

async function cities() {
  openGround({ ...SKY.noon, place: 'negev' }, { mood: 'city', width: 150, path: 0.7, trees: [[-7, -5.6, 'palm'], [27, -5.8, 'palm']] }); const towers = (P2() ? [7, 13.6] : [3, 9, 15, 21]).map((x, index) => new Actor(index % 2 ? 'gatetower' : 'keep', x, -4.6, { scale: 0.6, birth: 0.001 })), king = cast('所羅門', 10, { z: -1 }), men = people([['mason', 8, -1.4, 'clay'], ['officer', 12.4, -1.2, 'armour']]); men[0].face('smith'); await arrive(10.4, '走到曠野邊上正在蓋的城');
  await tell(1, 6, { '二十年才完畢了': () => { king.named(2.4); bg(tally('建造', 0, 20, '年', 1.6)); play('chime'); }, '建造曠野裡的達莫': () => { towers.forEach((tower, index) => later(index * 0.7, () => { bg(tower.birth(1.4)); play('thud'); dustUp(tower.p.x, 2, 16); })); }, '都有牆，有門，有閂': 'clang', '屯車輛馬兵的城': 'rumble' });
  await tell(7, 11, { '作服苦的奴僕': 'low', '乃是作他的戰士': 'drum', '二百五十督工的': () => bg(tally('督工的', 0, 250, '人', 1)), '將法老的女兒': () => { const bride = cast('法老的女兒', 13.8, { z: -0.8, flip: true }); bride.appear?.(0.8); bride.named(2.6); play('flute'); }, '所到之處都為聖地': () => { glimpse('covenantark', 10.4, pictureHeight(), { size: 2, seconds: 4.6 }); play('chime'); } }, { endHold: 2.4 }); await close();
}

async function everyDuty() {
  templeCourt(SKY.dawn, { stage: 4, centre: P2() ? 6.6 : 5, pillars: true, mood: 'rest', altar: P2() ? 8.4 : 9 }); const king = cast('所羅門', P2() ? 10 : 11, { z: -1, face: 'pray' }), choir = singers(P2() ? 13.4 : 16, { count: P2() ? 3 : 5, z: -1.4 }), keeper = cast('守門的', P2() ? 11.4 : 12.6, { z: -1.6, face: 'down' }); await arrive(10.4, '走到殿前的壇旁邊');
  await tell(12, 13, { '獻燔祭': () => { king.named(2.4); play('fire'); }, '安息日、月朔': 'horn', '除酵節、七七節、住棚節': () => { const row = pictureRow(['bread', 'sheaf', 'booth'], 10.4, pictureHeight() + 0.4, { size: 1.5 }); row.show(); later(5, () => row.hide()); play('chime'); } });
  await tell(14, 16, { '派定祭司的班次': 'chime', '讚美耶和華': () => { choir.sing(1); play('harp'); }, '看守各門': () => { keeper.named(2.2); }, '工料俱備': () => { const light = heaven(P2() ? 6.6 : 5, { rest: 0.4, z: -4.4, width: 0.9 }); light.pulse(2.8); play('light'); bg(tweenEnv({ ...SKY.gold }, 3)); }, '全然完畢': () => { petals(10.4, 50); play('harp'); } }, { endHold: 2.8 }); await close();
}

async function toOphir() {
  const port = harbour({ ...SKY.dawn, place: 'redsea' }, { ship: 13.4, mood: 'sea', place: 'redsea' }), king = cast('所羅門', 9.6, { z: -0.7 }), sailors = people([['sailor', 11.4, -0.8, 'teal'], ['sailor', 12.6, -0.5, 'moss']], { sp: 2 }); await arrive(10.4, '走到以旬‧迦別的海邊', { pitch: 13, up: [4, 3.2], lane: 1.3 });
  await tell(17, 18, { '以旬‧迦別': () => { king.named(2.4); play('splash'); }, '熟悉泛海的僕人': 'step', '到了俄斐': () => { const { vessel } = port, from = vessel.p.x; sailors.forEach(person => { person.face('up'); }); bg(tween(4, t => { vessel.p.x = from + 22 * t * t; }, t => t).then(() => { vessel.flip = true; vessel.mesh.scale.x *= -1; return tween(4, t => { vessel.p.x = from + 22 * (1 - t) ** 2; }, t => t); })); play('wind'); }, '四百五十他連得': () => { bg(tally('金子', 0, 450, '他連得', 1.8)); play('clang'); later(1.6, () => { [[10.6, -0.4], [11.8, -0.2]].forEach(([x, z]) => { const gold = new Actor('ingots', x, z, { scale: 0.7, birth: 0.001, edge: '#ffe2a0' }); bg(gold.birth(0.8)); glint(x, 1.2, z, '#ffe08a', 16); }); play('chime'); }); } }, { endHold: 3.4 }); await close(1.6);
}

export const SCENES = [cities, everyDuty, toOphir];
