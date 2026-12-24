// 歷代志下第二十七章：約坦在上帝面前行正道
import { Actor, P2, bg, dustUp, glint, later, people, play, tally, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { templeCourt } from './temple.js';

async function theUpperGate() {
  const court = templeCourt(SKY.morning, { stage: 4, centre: P2() ? 6.4 : 4.6, pillars: true, mood: 'rest' }); void court; const gate = new Actor('templegate', 13.6, -3.4, { scale: 0.6, birth: 0.001 }), king = cast('約坦', 10.2, { z: -1 }), men = people([['mason', 12, -1.6, 'clay'], ['cutter', 15.8, -1.4, 'moss']]); men.forEach(person => person.face('smith')); await arrive(10.4, '走到殿的院子');
  await tell(1, 2, { '作王十六年': () => { king.named(2.4); play('horn'); }, '看為正的事': () => { const light = heaven(10.2, { rest: 0.4 }); light.pulse(2.2); play('harp'); }, '百姓還行邪僻': 'low' });
  await tell(3, 4, { '建立耶和華殿的上門': () => { bg(gate.birth(2.4)); play('thud'); dustUp(13.6, 3, 24); later(2.6, () => { gate.setArt('templegate:open'); play('creak'); play('light'); glint(13.6, 2.6, -3, '#ffe8b0', 30); }); }, '建造城邑': 'dig', '在樹林中': 'harp' }, { endHold: 2.8 }); await close();
}

async function uprightWays() {
  openGround({ ...SKY.gold, place: 'ephraimhills' }, { mood: 'land', width: 140, path: 1, trees: [[-7, -5.6, 'oak'], [2, -5.8, 'oak'], [27, -5.8, 'oak']] }); new Actor('keep', P2() ? 15 : 17, -4.8, { scale: 0.56 }); const king = cast('約坦', 9, { z: -1, speed: 1 }), bearers = people((P2() ? [['stranger', 20, -0.9, 'plum'], ['servant', 21.4, -1.2, 'ash']] : [['stranger', 20, -0.9, 'plum'], ['servant', 21.4, -1.2, 'ash'], ['stranger', 22.8, -0.9, 'teal']]), { sp: 2 }); bearers.forEach((person, index) => holding(person, ['silver', 'sack', 'sack'][index], { dx: 0.3, dy: 0.7, scale: 0.4 })); await arrive(9.8, '走到樹林裡的路上');
  await tell(5, 6, { '勝了他們': 'horn', '銀一百他連得': () => { bearers.forEach((person, index) => bg(walkTo(person, 11.4 + index * 1.4, person.p.z, true))); bg(tally('小麥', 0, 10000, '歌珥', 1.4)); play('step'); }, '面前行正道': () => { king.named(2.4); king.face('side'); bg(walkTo(king, 10.4, -1)); const light = heaven(10.4, { rest: 0.5 }); light.pulse(2.8); play('light'); play('harp'); }, '日漸強盛': 'chime' });
  await tell(7, 9, { '都寫在以色列': 'scribble', '作王十六年': () => bg(tally('作王', 0, 16, '年', 1.2)), '與他列祖同睡': () => { bg(tweenEnv({ ...SKY.dusk }, 3)); king.face('bow'); play('flute'); } }, { endHold: 2.8 }); await close(1.6);
}

export const SCENES = [theUpperGate, uprightWays];
