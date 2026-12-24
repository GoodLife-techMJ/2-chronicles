// 歷代志下第五章：約櫃進到殿裡，雲充滿了殿
import { Actor, P, P2, R, bg, glint, glow, later, onUpdate, people, petals, play, setMood, tally, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, setOut, tell, walkAndListen } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, holding } from './actors.js';
import { arkBearers } from './shiloh.js';
import { openGround } from './kingdom.js';
import { gloryCloud, goldenHall, templeCourt } from './temple.js';
import { musicians, singers } from './choir.js';

async function bringUpTheArk() {
  openGround({ ...SKY.morning, place: 'salem' }, { mood: 'hold', width: 170, path: 0.8, trees: [[-7, -5.6, 'olive'], [18, -5.8, 'olive'], [40, -5.6, 'olive']], town: 4 }); new Actor('tent:1', 9.4, -4.2, { scale: 1.5 }); const ark = arkBearers(7.4, -1.2, { speed: 1.4 }), king = cast('所羅門', 12.8, { z: -0.9, speed: 1.4 }), elders = people((P2() ? [['judge', 5.4, -1.3, 'wool'], ['elder', 4.2, -0.9, 'ochre']] : [['judge', 4.4, -1.3, 'wool'], ['elder', 3.2, -0.9, 'ochre'], ['officer', 2, -1.4, 'armour'], ['levite', 0.8, -1, 'linen']]), { sp: 1.4 }), band = musicians(P2() ? 2 : 5, P2() ? 15 : 15.4, { speed: 1.4 }); await setOut(-4.6);
  const onward = distance => { bg(ark.go(ark.x ?? 7.4 + distance)); bg(walkTo(king, king.p.x + distance, -0.9)); [...elders, ...band].forEach(person => bg(walkTo(person, person.p.x + distance, person.p.z))); play('step'); };
  await walkAndListen([[4.4, '走到大衛城，看長老們聚集', 1, 3, { '放在　神殿的府庫裡': 'clang', '長老、各支派的首領': 'horn', '從大衛城': () => { king.named(2.4); play('chime'); }, '七月節前': 'drum' }], [18.4, '跟著約櫃走上去', 4, 6, { '利未人便抬起約櫃': () => { bg(ark.go(26)); bg(walkTo(king, 31.4, -0.9)); [...elders, ...band].forEach(person => bg(walkTo(person, person.p.x + 18.6, person.p.z))); play('horn'); play('step'); }, '一切聖器具': 'chime', '多得不可勝數': () => { petals(22, 50); play('harp'); } }]]); void onward; await close();
}

async function underTheWings() {
  goldenHall({ inner: true, ark: true, centre: 10.4 }); const priests = people([['priest', 9, -1.5, 'linen'], ['priestb', 11.8, -1.5, 'linen']], { sp: 1.6 }); priests.forEach(person => person.face('bow')); glow(10.4, 3, -1.4, () => 1, { c: '#ffe0a0', dist: 13, k: 14 }); await arrive(10.4, '走進內殿');
  await tell(7, 10, { '放在兩個基路伯的翅膀底下': () => { glint(10.4, 4, -3, '#fff0c0', 50); play('light'); play('harp'); }, '遮掩約櫃': 'chime', '槓頭在內殿前可以看見': () => { glint(9, 1.6, -2.4, '#ffe2a0', 16); glint(11.8, 1.6, -2.4, '#ffe2a0', 16); play('chime'); }, '兩塊石版': () => { glimpse('tablets', 10.4, pictureHeight() + 0.2, { size: 2, seconds: 5 }); play('star'); }, '並無別物': () => { priests.forEach(person => bg(walkTo(person, person.p.x < 10 ? 5.4 : 15.4, -1.2))); play('breath'); } }, { endHold: 2.4 }); await close();
}

async function asOneVoice() {
  // 一百二十個祭司吹號，歌唱的站在壇的東邊：聲音合成一個，雲就充滿了殿
  const court = templeCourt(SKY.gold, { stage: 4, centre: 10.4, pillars: true, mood: 'still' }), choir = singers(P2() ? 13.2 : 15.4, { count: P2() ? 3 : 6, z: -1.4, spacing: P2() ? 1.3 : 1.35 }), horns = people((P2() ? [6.8, 7.9, 9] : [2, 3.3, 4.6, 5.9, 7.2, 8.5]).map((x, index) => [index % 2 ? 'priest' : 'priestb', x, -1.3 - index % 2 * 0.5, 'linen'])), cloud = gloryCloud(10.4, { width: P2() ? 8 : 14, high: 8 }); horns.forEach(person => { person.face('side'); person.horn = holding(person, 'silvertrumpet', { dx: 0.62, dy: 0.86, scale: 0.4 }); }); const spill = { k: 0 }; onUpdate(dt => { if (R() < dt * 60 * spill.k) P().emit({ x: 10.4 + (R() - 0.5) * 3, y: 1 + R() * 4, z: -4.2, vx: (R() - 0.5) * 2.4, vy: 0.2 + R() * 0.5, life: 3.4, size: 0.16 + R() * 0.14, color: R() < 0.5 ? '#fff4d8' : '#ffe2a0', bright: 0.9, solid: 0.3, sw: 0.6 }); }); await arrive(10.4, '走到殿前的院子');
  await tell(11, 12, { '不分班供職': 'breath', '亞薩、希幔、耶杜頓': () => { choir.sing(0.4); play('chime'); }, '一百二十個祭司': () => { bg(tally('吹號的祭司', 0, 120, '個', 1.6)); play('horn'); later(0.8, () => play('horn')); } });
  await tell(13, 14, { '聲合為一': () => { choir.sing(1, 1); choir.crash(); play('horn'); play('harp'); }, '他的慈愛永遠長存': () => { petals(10.4, 60); play('harp'); play('horn'); }, '殿有雲充滿': () => { spill.k = 1; cloud.to(0.8, 3); later(6, () => cloud.to(0.4, 4)); play('light'); play('wind'); bg(tweenEnv({ ...SKY.glory, bloom: 0.36, expo: 0.92 }, 4)); const light = heaven(10.4, { rest: 0.4, width: 1.4, z: -4.4 }); light.pulse(3); }, '不能站立供職': () => { [...horns, ...choir.group].forEach(person => person.face('bow')); setMood('light'); }, '榮光充滿了': () => { play('light'); play('harp'); } }, { endHold: 5 }); void court; await close(1.8);
}

export const SCENES = [bringUpTheArk, underTheWings, asOneVoice];
