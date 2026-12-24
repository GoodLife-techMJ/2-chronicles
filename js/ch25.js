// 歷代志下第二十五章：耶和華能把更多的賜給你
import { Actor, Beast, P2, bg, dustUp, glint, later, people, play, setMood, tally, tween, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { cedarPorch, davidsGate } from './citadel.js';
import { lebanon } from './temple.js';
import { army, quake, smokeColumn, troopSize } from './battle.js';

async function muchMoreThanThis() {
  openGround({ ...SKY.noon, place: 'judea' }, { mood: 'hold', width: 140, path: 0.8, trees: [[-7, -5.6, 'oak'], [27, -5.8, 'oak']], town: 22 }); const king = cast('亞瑪謝', 9.6, { z: -1, garb: 'armour' }), hired = army('israel', troopSize(3, 6), P2() ? 12.6 : 13, { spacing: 1.1, z: -1.5, garb: 'clay', faceLeft: true }), mine = army('israel', troopSize(2, 4), P2() ? 6.6 : 4, { spacing: 1.1, z: -1.5 }), prophet = cast('神人', 1, { z: -0.7, speed: 2.2 }), silver = new Actor('silver', 11.4, -0.6, { scale: 0.7 }); await arrive(10.4, '走到亞瑪謝的軍隊裡');
  await tell(1, 4, { '心不專誠': () => { king.named(2.4); play('low'); }, '不可因子殺父': () => { glimpse('scroll:open', 10.4, pictureHeight(), { size: 1.6, seconds: 4.4 }); play('chime'); } });
  await tell(5, 8, { '精兵共有三十萬': () => { bg(tally('猶大', 0, 300000, '人', 1.4)); play('drum'); }, '招募了十萬': () => { bg(tally('招募', 0, 100000, '人', 1.2)); glint(11.4, 1.2, -0.4, '#e8f0ff', 18); play('clang'); }, '有一個神人來見': () => { prophet.named(2.6); bg(walkTo(prophet, 8.2, -0.7)); play('step'); }, '能助人得勝': 'horn' });
  await tell(9, 10, { '那一百他連得銀子怎麼樣': () => { king.face('glum'); play('breath'); }, '能把更多的賜給你': () => { const light = heaven(9.4, { rest: 0.5 }); light.pulse(3); play('light'); play('harp'); king.face('up'); }, '叫他們回家去': () => { hired.forEach((person, index) => bg(walkTo(person, 34 + index, person.p.z))); play('step'); }, '惱怒猶大人': 'drum' }, { endHold: 2.6 }); void mine; void silver; await close();
}

async function whyDidYouSeekThem() {
  openGround({ ...SKY.dust, place: 'seir' }, { mood: 'war', width: 130, trees: [] }); const king = cast('亞瑪謝', 9.6, { z: -0.9, garb: 'armour' }), men = army('israel', troopSize(3, 6), P2() ? 5.4 : 2.6, { spacing: 1.1, z: -1.5 }); await arrive(10.4, '走到鹽谷');
  // 鹽谷和山崖上的事不畫：只有風和塵土
  await tell(11, 13, { '壯起膽來': () => { king.named(2.2); play('horn'); }, '扔下去': () => { bg(tweenEnv({ ...SKY.ash }, 2)); men.forEach(person => person.face('glum')); setMood('silent'); play('wind'); }, '攻打猶大各城': () => { setMood('grief'); play('low'); } }, { endHold: 0.6 }); await close(0.9);
  const shrine = await changeScene(() => { cedarPorch(SKY.dusk, { mood: 'hold', throne: null }); const gods = (P2() ? [12.6, 14.4] : [12.8, 14.8, 16.8]).map((x, index) => new Actor(['carvedimage', 'bedidol', 'carvedimage'][index], x, -2, { scale: 0.74 })); return { gods, king: cast('亞瑪謝', 11, { z: -1.2, face: 'side' }), prophet: cast('先知', 1, { z: -0.8, speed: 2 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(14, 16, { '立為自己的神': () => { shrine.king.face('bow'); smokeColumn(12.8, -1.8, { y: 2, strength: 0.4, colour: '#c8b8a8' }); play('low'); }, '差一個先知去見他': () => { bg(walkTo(shrine.prophet, 8.8, -0.8)); shrine.prophet.named(2.4); play('step'); }, '不能救它的民': 'breath', '你為何尋求它呢': () => { play('heart'); shrine.king.face('side', true); }, '你住口吧': () => { play('thunder'); shrine.king.named(2); }, '先知就止住了': 'flute' }, { endHold: 2.4 }); await close();
}

async function thistleAndCedar() {
  // 黎巴嫩的蒺藜和香柏樹
  lebanon({ ...SKY.gold }, { mood: 'hold' }); const thistle = new Actor('thistle', 8.6, -1.2, { scale: 0.9, birth: 0.001 }), tree = new Actor('veg:cedar:1', 13.6, -2.4, { scale: 1.1, birth: 0.001 }), lion = new Beast('lion', 26, -1, { flip: true, sp: 3.4 }); await arrive(10.4, '走進黎巴嫩的山林');
  await tell(17, 18, { '相見於戰場': 'horn', '黎巴嫩的蒺藜': () => { bg(thistle.birth(1)); play('pop'); }, '去見黎巴嫩的香柏樹': () => { bg(tree.birth(1.6)); play('harp'); }, '有一個野獸經過': () => { bg(lion.go(-14)); play('roar'); }, '把蒺藜踐踏了': () => { later(0.8, () => { bg(tween(0.4, t => { thistle.mesh.scale.y = 1 - 0.86 * t; })); play('crack'); dustUp(8.6, 1.4, 14); }); } });
  await tell(19, 20, { '心高氣傲': 'low', '為何要惹禍': 'breath', '卻不肯聽從': 'low' }, { endHold: 0.6 }); await close(0.9);
  const wall = await changeScene(() => { davidsGate({ ...SKY.storm }, { centre: 17 }); setMood('grief'); const king = cast('亞瑪謝', 10.6, { z: -1, face: 'glum' }), guards = people([['soldier', 9.2, -1.2, 'clay'], ['soldier', 12, -1.2, 'clay']]); return { king, guards }; }, { dark: 0.1 }); standBy(10.4);
  await tell(21, 24, { '相見於戰場': 'drum', '各自逃回家裡': 'step', '拆毀耶路撒冷的城牆': () => { play('crash'); quake(0.3, 2); [5.4, 7, 14].forEach((x, index) => later(index * 0.3, () => { const heap = new Actor('rubble:' + (1 + index % 2), x, -2.6, { scale: 0.7, birth: 0.001 }); bg(heap.birth(0.6)); dustUp(x, 4, 30); })); wall.king.named(2.2); }, '共四百肘': () => bg(tally('拆毀', 0, 400, '肘', 1.2)), '帶人去為質': 'low' });
  await tell(25, 28, { '又活了十五年': () => bg(tally('又活了', 0, 15, '年', 1.2)), '逃到拉吉': () => { bg(walkTo(wall.king, -12, -1, true)); wall.guards.forEach(person => { person.face('side', true); }); play('step'); }, '列祖的墳地裡': 'flute' }, { endHold: 2.6 }); await close(1.6);
}

export const SCENES = [muchMoreThanThis, whyDidYouSeekThem, thistleAndCedar];
