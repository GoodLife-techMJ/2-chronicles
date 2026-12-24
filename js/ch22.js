// 歷代志下第二十二章：一個嬰孩藏在殿裡六年
import { Actor, Beast, bg, fade, glow, people, play, setMood, tally, tween, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { home, standAt } from './town.js';
import { openGround } from './kingdom.js';
import { goldenHall, ivoryHouse } from './temple.js';
import { quake } from './battle.js';

async function badCounsel() {
  ivoryHouse({ throne: 12.8, mood: 'hold', dim: true }); const king = cast('猶大王亞哈謝', 12.8, { z: -1.8, face: 'sit' }), mother = cast('亞他利雅', 14.6, { z: -1.4, flip: true }), men = people([['stranger', 9.4, -1.1, 'plum'], ['officer', 8, -1.4, 'ash']]); await arrive(10.4, '走進亞哈謝的宮');
  await tell(1, 4, { '接續他作王': () => { king.named(2.4); play('horn'); }, '名叫亞他利雅': () => { mother.named(2.4); play('low'); }, '他母親給他主謀': () => { play('breath'); bg(tweenEnv({ hemiI: 0.44, keyI: 0.4 }, 2)); }, '以致敗壞': 'low' }, { endHold: 0.6 }); void men; await close(0.9);
  const road = await changeScene(() => { openGround({ ...SKY.ember, place: 'jezreel' }, { mood: 'war', width: 150, path: 0.8, trees: [[-9, -5.8, 'oak'], [30, -5.8, 'oak']], town: 16 }); const wagon = new Actor('chariot', 7, -1.6, { scale: 0.8 }), horse = new Beast('horse', 9.8, -1.5, { sp: 1.6 }), king = cast('猶大王亞哈謝', 7, { z: -1.65 }), hunter = cast('耶戶', 20, { z: -1, flip: true }); standAt(king, 1.5); return { wagon, horse, king, hunter }; }, { dark: 0.1 }); standBy(10.4);
  await tell(5, 9, { '往基列的拉末去': 'rumble', '下到耶斯列看望他': () => { bg(road.horse.go(13)); const from = road.wagon.p.x; bg(tween(2.2, t => { road.wagon.p.x = from + 3.4 * t; road.king.p.x = road.wagon.p.x; }, t => t)); play('step'); }, '亞哈謝去見約蘭就被害了': () => { play('drum'); bg(tweenEnv({ ...SKY.dusk }, 2)); }, '就同約蘭出去攻擊': () => { road.hunter.named(2.4); }, '遇見猶大的眾首領': () => { bg(fade(0.8, 1.6)); play('low'); }, '將他葬埋': 'flute', '盡心尋求耶和華之': 'harp' }, { endHold: 2.2 }); await close();
}

async function theBedchamber() {
  // 外面黑，屋裡一盞小燈；嬰孩睡著
  home({}, { centre: 10.8, family: false, table: false, lamps: [], door: 19 }); bg(tweenEnv({ hemiI: 0.3, keyI: 0.26 }, 0.1)); setMood('hold'); const princess = cast('約示巴', 1, { z: -0.9, speed: 2 }), nurse = cast('乳母', -0.4, { z: -1.2, speed: 2 }), babe = holding(princess, 'basketwide', { dx: 0.34, dy: 0.6, scale: 0.42 }), light = heaven(12, { rest: 0.1 }), flame = { k: 0.5 }; void babe; new Actor('bed', 13.4, -1.9, { scale: 0.8 }); new Actor('oillamp:lit', 11.4, -1.6, { scale: 0.6 }); glow(11.4, 2.6, 0, () => flame.k, { c: '#ffcf80', dist: 9, k: 9 }); await arrive(9.8, '輕輕走進臥房');
  await tell(10, 11, { '剿滅猶大王室': () => { play('low'); quake(0.1, 1); }, '約示巴將': () => { princess.named(2.6); bg(walkTo(princess, 12.2, -1)); bg(walkTo(nurse, 14.2, -1.1, true)); play('step'); setMood('still'); }, '都藏在臥房裡': () => { [princess, nurse].forEach(person => person.face('sit')); bg(tween(2, t => { flame.k = 0.5 + t * 0.6; })); light.pulse(1.6); play('flute'); }, '免得被殺': 'breath' }, { endHold: 1 }); await close(0.9);
  const hidden = await changeScene(() => { goldenHall({ centre: 10.4, light: 0.5, mood: 'still', furnished: true }); return { nurse: cast('乳母', 12.4, { z: -1.1, flip: true }), child: cast('小約阿施', 11, { z: -1, scale: 0.5 }), priest: cast('耶何耶大', 8.6, { z: -1.2 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(12, 12, { '藏在　神殿裡六年': () => { hidden.child.named(2.6); bg(tally('藏在殿裡', 0, 6, '年', 2.4)); bg(tween(4, t => { hidden.child.a.mesh.scale.setScalar(0.5 + 0.2 * t); })); play('harp'); const light2 = heaven(11, { rest: 0.3 }); light2.pulse(2); }, '篡了國位': 'low' }, { endHold: 3.4 }); await close(1.6);
}

export const SCENES = [badCounsel, theBedchamber];
