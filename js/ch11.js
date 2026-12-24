// 歷代志下第十一章：不可與弟兄爭戰；立定心意的人來到猶大
import { Actor, Beast, P2, S, bg, later, people, play, setMood, tally, title, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { callOut, cast, heaven, holding, sparkle } from './actors.js';
import { mapOfCanaan } from './landmap.js';
import { openGround } from './kingdom.js';
import { cedarHall } from './citadel.js';
import { army, troopSize } from './battle.js';

async function goHome() {
  openGround({ ...SKY.mist, place: 'judea' }, { mood: 'war', width: 130, trees: [[-7, -5.6, 'oak'], [27, -5.8, 'oak']] }); const king = cast('羅波安', 9.6, { z: -0.9, garb: 'armour' }), men = army('israel', troopSize(3, 6), P2() ? 5 : 2, { spacing: 1.1, z: -1.5 }), prophet = cast('示瑪雅', 17, { z: -0.9, speed: 1.6, flip: true }); await arrive(10.4, '走到羅波安的軍隊裡');
  await tell(1, 2, { '共十八萬人': () => { king.named(2.4); bg(tally('戰士', 0, 180000, '人', 1.6)); play('drum'); }, '臨到神人示瑪雅': () => { prophet.named(2.6); bg(walkTo(prophet, 12.4, -0.9, true)); play('step'); const light = heaven(12.4, { rest: 0.3 }); light.pulse(2.2); } });
  await tell(3, 4, { '不可上去與你們的弟兄爭戰': () => { play('light'); men.forEach(person => person.face('down')); }, '各歸各家去吧': 'harp', '聽從耶和華的話歸回': () => { men.forEach((person, index) => { person.weapon?.drop(); later(0.3 + index * 0.1, () => bg(walkTo(person, -14 - index, person.p.z, true))); }); king.face('bow'); setMood('rest'); bg(tweenEnv({ ...SKY.dawn }, 4)); play('step'); } }, { endHold: 2.6 }); await close();
}

async function strongCities() {
  const cities = { 伯利恆: [35.2, 31.7], 提哥亞: [35.21, 31.55], '伯‧夙': [35.09, 31.59], 亞杜蘭: [34.98, 31.66], 迦特: [34.85, 31.7], 瑪利沙: [34.9, 31.58], 拉吉: [34.85, 31.45], 亞西加: [34.93, 31.82], 瑣拉: [34.98, 31.92], 亞雅崙: [35.02, 32.02], 希伯崙: [35.1, 31.32] }; const map = await changeScene(() => mapOfCanaan([[35.02, 31.66]], { names: { 耶路撒冷: [35.26, 31.8], 希伯崙: [35.12, 31.28], 拉吉: [34.72, 31.42], 伯利恆: [35.28, 31.62] }, reach: P2() ? 6.4 : 10, sky: { ...SKY.morning }, mood: 'city', lift: 0.7 }), { dark: 0.1 }); await title(S.part); const light = names => { map.shine(names.map(name => cities[name]), '#ffd070'); play('thud'); };
  await tell(5, 10, { '修築城邑': 'dig', '修築伯利恆': () => light(['伯利恆', '提哥亞']), '伯‧夙、': () => light(['伯‧夙', '亞杜蘭']), '迦特、': () => light(['迦特', '瑪利沙']), '拉吉、': () => light(['拉吉', '亞西加']), '瑣拉、': () => light(['瑣拉', '亞雅崙', '希伯崙']), '的堅固城': 'horn' }, { endHold: 0.6 }); await close(0.9);
  const store = await changeScene(() => { openGround({ ...SKY.noon, place: 'shephelah' }, { mood: 'city', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']] }); (P2() ? [13.4] : [4, 16]).forEach(x => new Actor('gatetower', x, -4.4, { scale: 0.66 })); const men = people([['officer', 8.4, -1.2, 'armour'], ['soldier', 12.6, -1.3, 'iron']]); men.forEach(person => person.face('down')); return men; }, { dark: 0.1 }); standBy(10.4); void store;
  await tell(11, 12, { '糧食、油、酒': () => { [['sack', 9.6], ['oilcruse', 10.6], ['waterjars', 11.6]].forEach(([name, x], index) => later(index * 0.4, () => { const item = new Actor(name, x, -0.7, { scale: 0.6, birth: 0.001 }); bg(item.birth(0.6)); play('thud'); })); }, '盾牌和槍': () => { [['bigshield', 7.2], ['bigshield', 13.8]].forEach(([name, x]) => { const item = new Actor(name, x, -0.7, { scale: 0.56, birth: 0.001 }); bg(item.birth(0.6)); }); play('clang'); }, '都歸了他': 'chime' }, { endHold: 2.2 }); await close();
}

async function whoSetTheirHearts() {
  openGround({ ...SKY.gold, place: 'salem' }, { mood: 'rest', width: 150, path: 0.9, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 14 }); const pilgrims = people((P2() ? [['levite', 1, -1, 'linen'], ['mother', -0.4, -1.3, 'rose'], ['boy', -1.4, -0.9, 'sky', 0.74], ['father', -2.6, -1.2, 'moss']] : [['levite', 2, -1, 'linen'], ['leviteb', 0.8, -1.4, 'linen'], ['mother', -0.6, -1, 'rose'], ['boy', -1.6, -1.3, 'sky', 0.74], ['father', -2.8, -1, 'moss'], ['elder', -4.2, -1.4, 'wool'], ['widow', -5.6, -1, 'plum']]), { sp: 1.5 }), donkey = new Beast('donkey', -7.4, -1.7, { sp: 1.5 }), light = heaven(12, { rest: 0.3, z: -5 }); pilgrims.slice(0, 2).forEach(person => holding(person, 'pouch', { dx: -0.3, dy: 0.7, scale: 0.4 })); await arrive(10.4, '走到往耶路撒冷的路上'); pilgrims.forEach((person, index) => bg(walkTo(person, 13 - index * 1.35, person.p.z))); bg(donkey.go(3.4));
  await tell(13, 15, { '都從四方來': 'step', '撇下他們的郊野': () => { callOut(pilgrims[0], '利未人', 2.4); play('breath'); }, '自己所鑄造的牛犢': () => { glimpse('goldcalf', 10.4, pictureHeight(), { size: 1.6, seconds: 3.6 }); play('low'); } });
  await tell(16, 17, { '立定心意尋求': () => { light.pulse(3); play('light'); pilgrims.forEach(person => person.face('up')); play('harp'); }, '強盛三年': () => { bg(tally('強盛', 0, 3, '年', 1.2)); play('chime'); } }, { endHold: 2.8 }); await close();
}

async function hisSons() {
  cedarHall({ mood: 'city' }); const king = cast('羅波安', 12.4, { z: -2.1, face: 'sit' }), heir = cast('亞比雅', 10.6, { z: -1.4, face: 'down' }), sons = people((P2() ? [6.4, 7.5, 8.6] : [3.4, 4.6, 5.8, 7, 8.2, 14.8, 16, 17.2]).map((x, index) => [['prince', 'youth', 'son', 'princeb', 'boy', 'prince', 'youth', 'son'][index], x, -1.1 - index % 2 * 0.4, ['teal', 'clay', 'moss', 'sky', 'sun', 'plum', 'ochre', 'ash'][index], index === 4 ? 0.8 : 1])); sons.forEach(person => person.face('down')); await arrive(10.4, '走進羅波安的宮');
  await tell(18, 21, { '瑪哈拉為妻': 'flute', '示瑪利雅': 'chime', '生二十八個兒子': () => { bg(tally('兒子', 0, 28, '個', 1.2)); play('chime'); }, '六十個女兒': () => bg(tally('女兒', 0, 60, '個', 1.2)) });
  await tell(22, 23, { '作太子': () => { heir.named(2.6); king.named(2.2); sparkle(heir, '#ffe2a0', 24, 1.5); play('horn'); }, '分散在猶大': () => { sons.forEach((person, index) => later(index * 0.16, () => bg(walkTo(person, person.p.x > 10 ? 30 : -10, person.p.z, person.p.x < 10)))); play('step'); } }, { endHold: 2.6 }); await close(1.6);
}

export const SCENES = [goHome, strongCities, whoSetTheirHearts, hisSons];
