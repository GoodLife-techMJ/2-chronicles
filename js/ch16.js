// 歷代志下第十六章：耶和華的眼目遍察全地
import { Actor, P, P2, R, bg, dustUp, fire, later, people, play, presence, setMood, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, cast, heaven, holding } from './actors.js';
import { mapOfCanaan } from './landmap.js';
import { openGround } from './kingdom.js';
import { cedarHall } from './citadel.js';
import { quake, smokeColumn } from './battle.js';
import { stoneHall } from './palace.js';

async function ramah() {
  openGround({ ...SKY.noon, place: 'bethel' }, { mood: 'war', width: 140, path: 0.8, trees: [[-7, -5.6, 'oak'], [27, -5.8, 'oak']] }); const fort = new Actor('gatetower', 13.4, -4.2, { scale: 0.7 }), stones = [[10.4, -1.4], [15.6, -1.2], [17, -1.6]].map(([x, z]) => new Actor('hallstone', x, z, { scale: 0.5 })), builder = cast('巴沙', 12, { z: -1.2, flip: true }), masons = people([['mason', 14.4, -1.6, 'clay'], ['cutter', 9, -1.8, 'moss']]); masons.forEach(person => person.face('smith')); await arrive(10.4, '走到拉瑪正在蓋的城');
  await tell(1, 1, { '修築拉瑪': () => { builder.named(2.4); play('dig'); dustUp(13.4, 3, 16); }, '不許人從': () => { play('thud'); quake(0.1, 0.8); } }, { endHold: 0.5 }); await close(0.9);
  const court = await changeScene(() => { cedarHall({ mood: 'hold' }); const king = cast('亞撒', 12.4, { z: -1.8, face: 'down' }), men = people([['messenger', 9.6, -0.9, 'clay'], ['servant', 8.4, -1.2, 'ash']], { sp: 1.8 }), silver = [[10.6, 'silver'], [11.4, 'ingots']].map(([x, name]) => new Actor(name, x, -0.6, { scale: 0.6 })); return { king, men, silver }; }, { dark: 0.1 }); standBy(10.4);
  await tell(2, 3, { '拿出金銀來': () => { court.king.named(2.4); play('clang'); }, '使他離開我': () => { court.silver.forEach(item => { item.mesh.visible = false; }); court.men.forEach(person => { holding(person, 'pouch', { dx: 0.3, dy: 0.6, scale: 0.5 }); bg(walkTo(person, -12, person.p.z, true)); }); play('step'); } }, { endHold: 0.5 }); await close(0.9);
  const map = await changeScene(() => mapOfCanaan([[35.6, 32.8]], { names: { 大馬士革: [36.3, 33.5], 但: [35.65, 33.25], 拉瑪: [35.2, 31.95] }, reach: P2() ? 11 : 18, sky: { ...SKY.dust }, mood: 'war', lift: 0.6 }), { dark: 0.1 });
  await tell(4, 6, { '派軍長去攻擊': () => { map.shine([[36.3, 33.5], [35.9, 33.4], [35.65, 33.25], [35.6, 32.9]], '#c8a0ff'); play('drum'); }, '聽見就停工': 'low', '用以修築迦巴': () => { map.shine([[35.2, 31.95], [35.27, 31.86]], '#ffd070'); play('dig'); } }, { endHold: 2 }); void fort; void stones; await close();
}

async function theEyesOfTheLord() {
  // 天上的光慢慢從這一邊照到那一邊：遍察全地
  openGround({ ...SKY.dusk, place: 'highland' }, { mood: 'hold', width: 150, trees: [[-7, -5.6, 'veg:cedar:2'], [27, -5.8, 'veg:cedar:2']], town: 14 }); const king = cast('亞撒', 11.6, { z: -1, flip: true }), seer = cast('先知', 9, { z: -0.9, label: '哈拿尼' }), guard = people([['soldier', 13.4, -1.3, 'iron'], ['soldier', 14.6, -1, 'iron']], { sp: 2 }); await arrive(10.4, '走到先見哈拿尼身邊');
  await tell(7, 8, { '先見哈拿尼': () => { seer.named(2.6); play('chime'); }, '沒有仰賴耶和華': 'low', '不是甚大嗎': 'drum', '只因你仰賴': 'harp' });
  await tell(9, 9, { '遍察全地': () => { play('light'); for (let i = 0; i < 9; i++) later(i * 0.5, () => { const beam = presence(10.4 + (i - 4) * (P2() ? 1.2 : 2.8), -5, 0.5, 8); bg(beam.to(1.2, 0.6).then(() => beam.to(0, 1.4))); }); }, '心存誠實的人': () => { play('heart'); const light = heaven(9, { rest: 0.4 }); light.pulse(2.6); }, '行得愚昧': 'low', '必有爭戰的事': 'drum' });
  await tell(10, 10, { '惱恨先見': () => { king.named(2.2); play('thunder'); }, '囚在監裡': () => { guard.forEach((person, index) => bg(walkTo(person, 9.8 - index * 1.6, person.p.z, true))); later(1.6, () => { [seer, ...guard].forEach(person => bg(walkTo(person, -12, person.p.z, true))); play('clang'); }); bg(tweenEnv({ ...SKY.night }, 4)); setMood('grief'); } }, { endHold: 2.8 }); await close();
}

async function spices() {
  stoneHall({ hemiI: 0.5, keyI: 0.46 }, { x1: 28, pillars: [P2() ? 4.4 : 2.4, P2() ? 16.6 : 18.8], lamp: 13, mood: 'grief' }); new Actor('bed', 12, -1.8, { scale: 0.9 }); const king = cast('亞撒', 11.6, { z: -1.5, face: 'sit' }), healers = people([['stranger', 9.4, -1, 'teal'], ['elder', 14.4, -1.1, 'wool']]); healers[1].face('side', true); await arrive(10.4, '走進亞撒的屋子');
  await tell(11, 12, { '諸王記上': 'scribble', '腳上有病': () => { king.named(2.2); king.face('glum'); play('low'); }, '只求醫生': () => { callOut(healers[0], '醫生', 2.4); play('breath'); } }, { endHold: 0.6 }); await close(0.9);
  const tomb = await changeScene(() => { openGround({ ...SKY.dusk, place: 'salem' }, { mood: 'grief', trees: [[-7, -5.6, 'cypress'], [27, -5.8, 'cypress']], town: 20 }); new Actor('cave', 13, -3.2, { scale: 0.9 }); const jars = (P2() ? [7.6, 8.8, 10] : [5.4, 6.8, 8.2, 9.6]).map((x, index) => new Actor(index % 2 ? 'jarrow' : 'spicejars', x, -1 - index % 2 * 0.3, { scale: 0.62 })); return { jars, mourners: people([['elder', 15, -1, 'sack'], ['priest', 11, -1.2, 'linen']]) }; }, { dark: 0.1 }); standBy(10.4); tomb.mourners.forEach(person => person.face('bow'));
  await tell(13, 14, { '與他列祖同睡': 'flute', '馨香的香料': () => { tomb.jars.forEach((jar, index) => later(index * 0.3, () => { for (let i = 0; i < 14; i++) P().emit({ x: jar.p.x + (R() - 0.5) * 0.6, y: 1.6, z: jar.p.z, vx: 0.2, vy: 0.5 + R() * 0.4, life: 3, size: 0.09, color: '#f0d8b8', bright: 0.9, sw: 1.2 }); })); play('harp'); }, '燒了許多的物件': () => { fire(11.6, -0.8, 0.9, 0.9, 1); smokeColumn(11.6, -1, { y: 2, strength: 0.7, colour: '#c8b8a8' }); play('fire'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [ramah, theEyesOfTheLord, spices];
