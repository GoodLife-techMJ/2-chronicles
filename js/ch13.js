// 歷代志下第十三章：亞比雅站在洗瑪臉山上說話
import { Actor, P2, bg, later, onUpdate, people, play, setMood, tally, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { cast, heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { army, quake, retreat, troopSize } from './battle.js';

async function hearMe() {
  openGround({ ...SKY.noon, place: 'ephraimhills' }, { mood: 'war', width: 140, hill: 2, trees: [[-9, -5.8, 'oak'], [29, -5.8, 'oak']] }); const crag = new Actor('crag', 9.4, -2.6, { scale: 0.8 }), king = cast('亞比雅', 9.4, { z: -2.5 }), mine = army('israel', troopSize(3, 5), P2() ? 5.4 : 2.4, { spacing: 1.1, z: -1.2 }), theirs = army('israel', troopSize(3, 7), P2() ? 13.4 : 14.4, { spacing: 1.1, z: -1.4, rows: 2, faceLeft: true, garb: 'clay' }), rival = cast('耶羅波安王', P2() ? 13 : 13.4, { z: -0.8, flip: true }); void crag; king.p.y += 2.1; const top = king.p.y; onUpdate(() => { king.p.y = top; }); await arrive(10.4, '走到兩軍中間的山下');
  await tell(1, 3, { '亞比雅登基': 'horn', '四十萬擺陣': () => { bg(tally('猶大', 0, 400000, '人', 1.4)); play('drum'); }, '八十萬': () => { bg(tally('以色列', 0, 800000, '人', 1.4)); play('rumble'); quake(0.1, 1); } });
  await tell(4, 7, { '站在以法蓮山地': () => { king.named(2.6); play('horn'); }, '曾立鹽約': () => { const light = heaven(9.4, { rest: 0.4, z: -4 }); light.pulse(2.6); play('light'); }, '起來背叛他的主人': () => { rival.named(2.4); play('low'); }, '那時羅波安還幼弱': 'breath' });
  await tell(8, 12, { '金牛犢': () => { glimpse('goldcalf', 10.4 + (P2() ? 0 : 3), pictureHeight() + 1, { size: 1.6, seconds: 4 }); play('low'); }, '耶和華是我們的　神': () => { play('harp'); const light = heaven(9.4, { rest: 0.4, z: -4 }); light.pulse(2.8); }, '每日早晚向': () => { const row = pictureRow(['goldaltar', 'goldtable', 'lampstand'], 10.4, pictureHeight() + 1, { size: 1.4 }); row.show(); later(6, () => row.hide()); play('chime'); }, '率領我們的是': () => { mine.forEach(person => person.face('up')); play('horn'); }, '不要與耶和華': 'breath' }, { endHold: 2.4 }); void theirs; await close();
}

async function frontAndRear() {
  openGround({ ...SKY.dust, place: 'ephraimhills' }, { mood: 'war', width: 150, hill: 2, trees: [[-14, -5.8, 'oak'], [32, -5.8, 'oak']] }); const men = army('israel', troopSize(3, 6), P2() ? 9 : 7.6, { spacing: 1.1, z: -1.4 }), front = army('israel', troopSize(2, 5), P2() ? 14.4 : 17, { spacing: 1.1, z: -1.4, faceLeft: true, garb: 'clay' }), rear = army('israel', troopSize(2, 5), P2() ? 3.4 : -1.6, { spacing: 1.1, z: -1.4, garb: 'clay' }), king = cast('亞比雅', 10.6, { z: -0.7, garb: 'armour' }), priests = people([['priest', 8.8, -0.6, 'linen'], ['priestb', 12.2, -0.6, 'linen']]); priests.forEach(person => holding(person, 'silvertrumpet', { dx: 0.62, dy: 0.86, scale: 0.4 })); await arrive(10.4, '走到猶大人中間');
  await tell(13, 15, { '設伏兵': () => { play('low'); rear.forEach(person => bg(walkTo(person, person.p.x + 1.4, person.p.z))); }, '前後都有敵兵': () => { men.forEach((person, index) => person.face('side', index % 2 === 0)); play('drum'); quake(0.12, 1.2); }, '就呼求耶和華': () => { king.named(2.2); king.face('pray'); const light = heaven(10.6, { rest: 0.5 }); light.pulse(2.8); play('light'); }, '祭司也吹號': () => { play('horn'); later(0.7, () => play('horn')); }, '猶大人吶喊；': () => { quake(0.2, 1.4); play('rumble'); } });
  await tell(16, 18, { '在猶大人面前逃跑': () => { retreat(front, 26); retreat(rear, -26); play('horn'); }, '仆倒死亡的精兵': () => { bg(tweenEnv({ ...SKY.dusk }, 3)); setMood('grief'); men.forEach(person => person.face('glum')); play('low'); }, '因倚靠耶和華': () => { men.forEach(person => person.face('pray')); play('harp'); } });
  await tell(19, 22, { '攻取了他的幾座城': 'step', '不能再強盛': 'low', '漸漸強盛': () => { king.face('down'); play('chime'); }, '寫在先知易多的傳上': 'scribble' }, { endHold: 2.6 }); await close(1.6);
}

export const SCENES = [hearMe, frontAndRear];
