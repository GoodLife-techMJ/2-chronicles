// 歷代志下第十七章：約沙法差人帶著律法書走遍各城
import { Actor, P2, R, bg, later, people, petals, play, setMood, tally } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, setOut, tell, walkAndListen } from './narrate.js';
import { callOut, cast, heaven, holding } from './actors.js';
import { dot, lights } from './handy.js';
import { openGround } from './kingdom.js';
import { davidsGate } from './citadel.js';
import { roll } from './names.js';

async function hisHeartWasLifted() {
  openGround({ ...SKY.dawn, place: 'salem' }, { mood: 'rest', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 5 }); const king = cast('約沙法', 11, { z: -1.1, face: 'down' }), folk = people((P2() ? [['father', 3, -0.9, 'moss'], ['mother', 1.6, -1.2, 'rose']] : [['father', 3, -0.9, 'moss'], ['mother', 1.6, -1.2, 'rose'], ['elder', 0.2, -0.9, 'wool'], ['youth', -1.2, -1.2, 'sky']]), { sp: 1.8 }); folk.forEach((person, index) => holding(person, ['sheaf', 'grapes', 'pouch', 'waterjug'][index], { dx: 0.36, dy: 0.5, scale: 0.4 })); await arrive(10.4, '走到約沙法的城');
  await tell(1, 4, { '奮勇自強': () => { king.named(2.6); play('horn'); }, '與約沙法同在': () => { const light = heaven(11, { rest: 0.4 }); light.pulse(2.6); play('light'); }, '只尋求他父親的': () => { king.face('pray'); play('heart'); } });
  await tell(5, 6, { '給他進貢': () => { folk.forEach((person, index) => bg(walkTo(person, 9.6 - index * 1.2, person.p.z))); play('step'); }, '他高興遵行': () => { king.face('up'); petals(11, 40); play('harp'); }, '一切邱壇和木偶': 'crack' }, { endHold: 2.4 }); await close();
}

async function theBookGoesOut() {
  // 帶著律法書，一座城一座城走過去；念到的地方，燈就亮起來
  openGround({ ...SKY.gold, place: 'judea' }, { mood: 'land', width: 190, path: 0.9, grass: 600, trees: [[-9, -5.8, 'olive'], [19, -5.8, 'olive'], [47, -5.6, 'oak'], [74, -5.8, 'olive']] }); [[6, 1], [10.4, 2], [14.4, 3], [34, 4], [38.4, 5], [42, 6], [61, 7], [65.4, 8], [69, 1]].forEach(([x, kind], index) => new Actor('house:' + kind, x, -4.2 - index % 2 * 0.7, { scale: 0.86 })); const lamps = lights(60), party = people((P2() ? [['officer', 2, -1, 'armour'], ['levite', 0.8, -1.3, 'linen'], ['priest', -0.4, -0.9, 'linen']] : [['officer', 2, -1, 'armour'], ['judge', 0.8, -1.4, 'plum'], ['levite', -0.4, -1, 'linen'], ['leviteb', -1.6, -1.4, 'linen'], ['priest', -2.8, -1, 'linen']]), { sp: 3.4 }); holding(party[1], 'bookroll', { dx: 0.3, dy: 0.7, scale: 0.5 }); const listeners = [[12.6, 'father', 'moss'], [13.8, 'mother', 'rose'], [14.8, 'boy', 'sky'], [40.4, 'elder', 'wool'], [41.6, 'woman', 'teal'], [42.8, 'youth', 'clay'], [67.4, 'reaper', 'ochre'], [68.6, 'girl', 'sun'], [69.8, 'widow', 'plum']].map(([x, kind, garb]) => people([[kind, x, -1.2, garb, kind === 'boy' || kind === 'girl' ? 0.76 : 1]])[0]); listeners.forEach(person => person.face('side', true)); const names = ['便亥伊勒', '俄巴底', '撒迦利雅', '拿坦業', '米該亞', '示瑪雅', '尼探雅', '西巴第雅', '亞撒黑', '示米拉末', '約拿單', '亞多尼雅', '多比雅', '駝巴多尼雅', '以利沙瑪', '約蘭'];
  const come = (x, from) => () => { party.forEach((person, index) => bg(walkTo(person, x - index * 1.15, person.p.z))); play('step'); later(3, () => { listeners.slice(from, from + 3).forEach(person => person.face('up')); for (let i = 0; i < 12; i++) dot(lamps, x + 1 + R() * 5, 1.5 + R() * 1.2, -3.4, { colour: '#ffcf80', size: 0.26, delay: R() * 1.6 }); play('chime'); }); }, call = roll(7, 8, (name, index) => { callOut(party[index % party.length], name, 1.5); play('pop'); }, names); await setOut(-3.6);
  await walkAndListen([
    [7.6, '跟著他們走到第一座城', 7, 7, { ...Object.fromEntries(Object.entries(call)), '就差遣臣子': come(11, 0) }],
    [35.4, '再走到下一座城', 8, 8, { ...call, '同著他們有利未人': come(38.8, 3) }],
    [62.6, '再往前走', 9, 11, { '帶著耶和華的律法書': come(66, 6), '走遍猶大各城': 'harp', '不敢與約沙法爭戰': 'horn', '公綿羊七千七百隻': () => { bg(tally('公綿羊', 0, 7700, '隻', 1.4)); play('chime'); } }],
  ]); await close();
}

async function waitingOnTheKing() {
  davidsGate({ ...SKY.noon }, { centre: P2() ? 16 : 19 }); setMood('hold'); const king = cast('約沙法', 13.6, { z: -1.2, flip: true }), captains = [['押拿', 'officer', 'armour', 300000], ['約哈難', 'benaiah', 'iron', 280000], ['亞瑪斯雅', 'soldier', 'moss', 200000], ['以利雅大', 'gadite', 'clay', 200000], ['約薩拔', 'officer', 'ash', 180000]].map(([name, kind, garb, count], index) => ({ name, count, person: people([[kind, (P2() ? 6.6 : 4.4) + index * (P2() ? 1.2 : 1.6), -1.1 - index % 2 * 0.4, garb]])[0] })), store = (P2() ? [] : [2, 21.6]).map(x => new Actor('keep', x, -5, { scale: 0.5 })); void store; await arrive(10.4, '走到伺候王的勇士面前'); const show = index => () => { const { name, count, person } = captains[index]; callOut(person, name, 2.4); person.face('down'); bg(tally('勇士', 0, count, '人', 1.2)); play(index % 2 ? 'horn' : 'drum'); };
  await tell(12, 13, { '日漸強大': () => { king.named(2.4); play('chime'); }, '積貨城': 'thud' }); await tell(14, 19, { '千夫長押拿': show(0), '千夫長約哈難': show(1), '亞瑪斯雅': show(2), '以利雅大': show(3), '約薩拔': show(4), '這都是伺候王的': () => { captains.forEach(({ person }) => person.face('side')); play('harp'); } }, { endHold: 2.8 }); await close(1.6);
}

export const SCENES = [hisHeartWasLifted, theBookGoesOut, waitingOnTheKing];
