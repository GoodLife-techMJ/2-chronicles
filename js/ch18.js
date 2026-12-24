// 歷代志下第十八章：四百個先知說吉話，米該雅說上帝說的話
import { Actor, Beast, P2, bg, glint, later, people, play, setMood, tally, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { pictureHeight, pictureRow } from './visions.js';
import { cast, heaven, holding } from './actors.js';
import { cityGate, standAt } from './town.js';
import { openGround } from './kingdom.js';
import { shoot } from './elah.js';
import { advance, army, quake, troopSize } from './battle.js';

async function fourHundred() {
  cityGate({ ...SKY.noon, place: 'highland' }, { centre: 17, elders: 0, extras: false }); setMood('hold'); const north = cast('亞哈', 11.8, { z: -1.4, face: 'sit' }), south = cast('約沙法', 13.4, { z: -1.4, face: 'sit' }), prophets = people((P2() ? [6.2, 7.3, 8.4] : [1.6, 2.8, 4, 5.2, 6.4, 7.6, 8.8]).map((x, index) => [['prophetb', 'elder', 'prophetc'][index % 3], x, -1 - index % 3 * 0.45, ['wool', 'ochre', 'clay', 'moss', 'plum', 'ash', 'sun'][index]])), horned = cast('西底家', 10, { z: -0.7 }); new Actor('elderbench', 12.6, -1.8, { scale: 0.9 }); await arrive(10.4, '走到撒馬利亞城門前的空場');
  await tell(1, 4, { '與亞哈結親': 'low', '去攻取基列的拉末': () => { north.named(2.4); play('drum'); }, '你我不分彼此': () => { south.named(2.4); play('breath'); }, '先求問耶和華': 'chime' });
  await tell(5, 7, { '招聚先知四百人': () => { bg(tally('先知', 0, 400, '人', 1.4)); play('step'); }, '可以上去': () => { prophets.forEach(person => person.face('up')); play('horn'); }, '不是還有耶和華的先知': 'breath', '只是我恨他': () => { north.face('glum'); play('low'); } });
  await tell(8, 11, { '各穿朝服坐在位上': 'chime', '造了兩個鐵角': () => { horned.named(2.4); holding(horned, 'ironhorns', { dx: 0, dy: 1.7, scale: 0.5 }); play('clang'); }, '也都這樣預言說': 'low', '必然得勝': () => { prophets.forEach(person => person.face('up')); play('horn'); } }, { endHold: 1.8 }); await close();
}

async function micaiah() {
  cityGate({ ...SKY.dusk, place: 'highland' }, { centre: 17, elders: 0, extras: false }); setMood('hold'); const north = cast('亞哈', 12, { z: -1.4, face: 'sit' }), south = cast('約沙法', 13.6, { z: -1.4, face: 'sit' }), prophet = cast('米該雅', 1, { z: -0.9, speed: 1.6 }), guide = people([['messenger', 2.2, -1.2, 'clay']], { sp: 1.6 })[0], light = heaven(9.6, { rest: 0.2 }); new Actor('elderbench', 12.8, -1.8, { scale: 0.9 }); await arrive(10.4, '走到米該雅身邊'); bg(walkTo(prophet, 9.4, -0.9)); bg(walkTo(guide, 7.8, -1.3));
  await tell(12, 14, { '也說吉言': 'breath', '我就說甚麼': () => { prophet.named(2.8); light.pulse(2.6); play('light'); }, '必然得勝': () => { north.named(2); play('low'); } });
  await tell(15, 17, { '向我說實話': 'drum', '如同沒有牧人的羊群': () => { const row = pictureRow(['beast:sheep', 'beast:sheepb', 'beast:sheep'], 10.4, pictureHeight() + 0.6, { size: 1.6 }); row.show(); later(5.4, () => row.hide()); play('flute'); }, '單說凶言嗎': () => { north.face('glum'); play('low'); } });
  await tell(18, 22, { '坐在寶座上': () => { bg(tweenEnv({ ...SKY.night, stars: 1 }, 3)); light.pulse(3); play('star'); setMood('still'); }, '誰去引誘': 'breath', '謊言的靈': 'wind', '命定降禍與你': () => { play('low'); south.face('glum'); } });
  await tell(23, 27, { '打米該雅的臉': () => { play('crack'); quake(0.12, 0.6); prophet.face('glum'); }, '進嚴密的屋子': 'low', '下在監裡': () => { play('clang'); bg(walkTo(guide, 8.4, -0.9)); }, '眾民哪，你們都要聽': () => { prophet.face('up'); light.pulse(2.4); play('horn'); later(1.6, () => { [prophet, guide].forEach(person => bg(walkTo(person, -12, person.p.z, true))); play('step'); }); } }, { endHold: 2.8 }); await close();
}

async function inDisguise() {
  openGround({ ...SKY.dust, place: 'gilead' }, { mood: 'war', width: 150, trees: [] }); const wagon = new Actor('chariot', 9.8, -1.2, { scale: 0.86 }), horse = new Beast('horse', 12.8, -1.1, { sp: 1 }), king = cast('亞哈', 9.8, { z: -1.25, garb: 'ash' }), friend = cast('約沙法', 6.8, { z: -0.9 }), foes = army('philistine', troopSize(3, 7), 16, { spacing: 1.1, z: -1.5, rows: 2, faceLeft: true, garb: 'plum' }); standAt(king, 1.55); await arrive(8.6, '走到基列的拉末');
  await tell(28, 30, { '改裝上陣': () => { king.named(2.4); play('breath'); }, '仍穿王服': () => friend.named(2.4), '只要與以色列王爭戰': () => { play('drum'); advance(foes, -2, { speed: 1 }); } });
  await tell(31, 32, { '轉過去與他爭戰': () => { play('rumble'); quake(0.14, 1.2); }, '約沙法一呼喊': () => { friend.face('pray'); const light = heaven(6.8, { rest: 0.5 }); light.pulse(3); play('light'); }, '不追他了': () => { foes.forEach(person => person.face('side')); play('chime'); } });
  await tell(33, 34, { '有一人隨便開弓': () => { play('wind'); shoot(17, 2, 10.4, -1, { seconds: 1.1, high: 3, flip: true }); }, '恰巧射入': () => { play('thud'); glint(9.8, 2.2, -1, '#ffffff', 14); king.face('glum'); }, '直到晚上': () => { bg(tweenEnv({ ...SKY.ember }, 5)); play('low'); }, '王就死了': () => { king.face('bow'); setMood('grief'); bg(tweenEnv({ ...SKY.night }, 3)); play('flute'); } }, { endHold: 3 }); void wagon; void horse; await close(1.6);
}

export const SCENES = [fourHundred, micaiah, inDisguise];
