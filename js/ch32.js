// 歷代志下第三十二章：與我們同在的，比與他們同在的更大
import { Actor, P, P2, R, bg, glint, later, onUpdate, people, play, presence, setMood, splash, tween, tweenEnv } from './kit.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { callOut, cast, heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { insideTheCave } from './wild.js';
import { davidsGate, riverside } from './citadel.js';
import { goldenHall } from './temple.js';
import { army, quake, troopSize } from './battle.js';

async function stopTheSprings() {
  riverside({ ...SKY.noon }, { mood: 'hold', wide: 5, near: 2.6, place: 'judea', reeds: 5 }); const king = cast('希西家', 8.8, { z: -0.9 }), men = people((P2() ? [['mason', 11.4, -1.2, 'clay'], ['father', 13, -1, 'moss']] : [['mason', 11.4, -1.2, 'clay'], ['father', 13, -1, 'moss'], ['youth', 14.6, -1.2, 'sky'], ['soldier', 16.2, -1, 'iron']])); men.forEach(person => person.face('dig')); await arrive(10.4, '走到城外的泉源旁邊', { pitch: 16, up: [4.2, 3.4], lane: 1.3 });
  await tell(1, 4, { '西拿基立來': () => { play('drum'); }, '塞住城外的泉源': () => { king.named(2.4); [11, 12.6, 14.2].forEach((x, index) => later(index * 0.5, () => { const rock = new Actor('hallstone', x, -3, { scale: 0.5, birth: 0.001 }); bg(rock.birth(0.6)); play('thud'); splash(x, -3, 16, 1.6); })); }, '為何讓他得著許多水': 'breath' }, { endHold: 0.5 }); await close(0.9);
  const wall = await changeScene(() => { davidsGate({ ...SKY.dusk }, { centre: P2() ? 15.4 : 17 }); setMood('hold'); const king = cast('希西家', 11.6, { z: -1.2, face: 'down' }), folk = people((P2() ? [['father', 8.6, -0.8, 'moss'], ['mother', 9.8, -0.6, 'rose']] : [['father', 6.4, -0.8, 'moss'], ['mother', 7.6, -0.6, 'rose'], ['youth', 8.8, -0.9, 'sky'], ['elder', 10, -0.6, 'wool'], ['soldier', 13.4, -0.8, 'iron'], ['widow', 14.8, -0.6, 'ash']])); folk.forEach(person => person.face('glum')); return { king, folk, light: heaven(11, { rest: 0.3, width: 0.9 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(5, 6, { '修築所有拆毀': 'dig', '許多軍器、盾牌': 'clang', '用話勉勵': () => { wall.king.named(2.2); play('chime'); } });
  await tell(7, 8, { '剛強壯膽': () => { wall.folk.forEach(person => person.face('side', person.p.x > 11.6)); play('horn'); }, '與他們同在的更大': () => { wall.light.pulse(3.2); play('light'); }, '與我們同在的是': () => { wall.light.pulse(3); play('harp'); wall.folk.forEach(person => person.face('up')); }, '安然無懼了': () => { setMood('rest'); play('heart'); } }, { endHold: 2.8 }); await close();
}

async function wordsUnderTheWall() {
  openGround({ ...SKY.dust, place: 'salem' }, { mood: 'war', width: 150, trees: [] }); for (let i = 0; i < (P2() ? 2 : 3); i++) new Actor('courtwall', -2 + i * 11.94, -4.4, { y: 0.72, sink: 0, shadow: false, scale: 0.9 }); const listeners = (P2() ? [6.6, 8.2] : [2.6, 4.6, 6.6, 8.6]).map((x, index) => new Actor('human:' + ['soldier', 'elder', 'youth', 'father'][index] + ':down:' + ['iron', 'wool', 'sky', 'moss'][index], x, -4, { y: 3.4, scale: 0.7, sink: 0, shadow: false })), envoy = cast('拉伯沙基', 11.4, { z: -0.9, flip: true, label: '亞述王的臣僕' }), host = army('assyria', troopSize(4, 8), P2() ? 13.4 : 13.6, { spacing: 1.05, z: -1.6, rows: 2, faceLeft: true }); void host; await arrive(10.4, '走到耶路撒冷的城牆下');
  await tell(9, 12, { '差遣臣僕到': () => { envoy.named(2.8); play('drum'); }, '你們倚靠甚麼': () => { play('low'); quake(0.08, 1); }, '受飢渴而死嗎': 'wind', '在一個壇前敬拜': 'breath' });
  await tell(13, 15, { '脫離我手呢': 'low', '誰能救自己的民': 'drum', '不要叫希西家這樣欺哄': () => { play('rumble'); quake(0.12, 1.2); }, '更不能救你們': 'low' });
  await tell(16, 19, { '也寫信毀謗': () => { glimpse('openletter', 10.4, pictureHeight() + 0.8, { size: 1.6, seconds: 4 }); play('scribble'); }, '用猶大言語': () => { listeners.forEach((person, index) => later(index * 0.2, () => glint(person.p.x, 5, -3.8, '#ffe0b0', 6))); play('drum'); }, '人手所造的神一樣': 'low' }, { endHold: 2.4 }); await close();
}

async function theyCriedToHeaven() {
  goldenHall({ centre: 10.4, light: 0.6, mood: 'still' }); const king = cast('希西家', 9.4, { z: -1, garb: 'sack', face: 'pray' }), prophet = cast('以賽亞', 11.4, { z: -1, face: 'pray' }), light = heaven(10.4, { rest: 0.3, width: 0.8 }); await arrive(9.6, '走進殿裡，走到他們身邊');
  await tell(20, 20, { '希西家王和亞摩斯': () => { king.named(2.4); later(1.6, () => prophet.named(2.4)); play('chime'); }, '向天呼求': () => { light.pulse(3.2); play('light'); play('harp'); } }, { endHold: 1 }); await close(0.9);
  // 亞述營的事不畫：天亮了，帳棚空空的，很安靜
  const camp = await changeScene(() => { openGround({ ...SKY.night, place: 'judea' }, { mood: 'still', width: 130, trees: [] }); (P2() ? [6.4, 10.4, 14.4] : [1, 5, 9, 13, 17, 21]).forEach((x, index) => new Actor('tent:' + (1 + index % 3), x, -3 - index % 2 * 1.2, { scale: 0.76 })); }, { dark: 0.1 }); void camp; standBy(10.4);
  await tell(21, 23, { '差遣一個使者': () => { setMood('silent'); const beam = presence(10.4, -6, 1.2, 14); bg(beam.to(2, 1.6).then(() => beam.to(0, 2))); play('breath'); }, '滿面含羞': () => { bg(tweenEnv({ ...SKY.dawn }, 4)); play('wind'); setMood('rest'); }, '救希西家': 'harp', '有許多人到耶路撒冷': () => { play('step'); play('chime'); }, '看為尊大': () => { play('horn'); bg(tweenEnv({ ...SKY.gold }, 3)); } }, { endHold: 2.8 }); await close();
}

async function waterDownToTheWest() {
  insideTheCave({ mouth: 20, warm: 12.4, mood: 'hold' }); const men = people([['mason', 9.4, -1.4, 'clay'], ['mason', 13.4, -1.4, 'moss']]), stream = Array.from({ length: 7 }, () => 0); void stream; men[0].face('dig'); men[1].face('dig'); men[1].face('smith'); let next = 0, flowing = { k: 0 }; onUpdate(dt => { next -= dt; if (next < 0) { next = 1 + R() * 0.6; const one = men[Math.floor(R() * 2)]; glint(one.p.x + 0.5, 1.6, -1.2, '#ffe0a0', 6); if (flowing.k < 0.5) play('dig'); } if (R() < dt * 60 * flowing.k) P().emit({ x: 5 + R() * 13, y: 0.86, z: -0.3 + R() * 0.7, vx: -2.6, vy: 0.1 + R() * 0.3, life: 1.2, size: 0.09, color: R() < 0.4 ? '#ffffff' : '#7cc8f0', bright: 1.2 }); }); await arrive(10.4, '走進挖在山裡的水道');
  await tell(24, 26, { '病得要死': () => { glimpse('sundial', 10.4, pictureHeight(), { size: 1.4, seconds: 4.4 }); play('low'); }, '賜他一個兆頭': 'light', '心裡驕傲，所以': 'low', '就一同自卑': () => { play('heart'); const light = heaven(11.4, { rest: 0.3 }); light.pulse(1.8); } });
  await tell(27, 30, { '收藏金銀': 'clang', '各類牲畜': 'step', '引水直下': () => { bg(tween(1.6, t => { flowing.k = t; })); play('bigsplash'); men.forEach(person => person.face('up')); for (let i = 0; i < 10; i++) later(i * 0.12, () => splash(17 - i * 1.2, -0.2, 14, 1.2)); play('harp'); }, '盡都亨通': 'chime' }, { endHold: 0.5 }); await close(0.9);
  const last = await changeScene(() => { openGround({ ...SKY.dusk, place: 'salem' }, { mood: 'grief', hill: 1.8, trees: [[-7, -5.6, 'cypress'], [27, -5.8, 'cypress']], town: 6 }); return { envoys: people([['babylonian', 9.4, -1, 'purple'], ['babylonian', 10.8, -1.3, 'sun']]), king: cast('希西家', 13, { z: -1, flip: true }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(31, 33, { '巴比倫王差遣使者': () => { callOut(last.envoys[0], '巴比倫的使者', 2.6); play('breath'); }, '要試驗他': () => { last.king.named(2.2); play('heart'); }, '默示書上': 'scribble', '都尊敬他': () => { last.envoys.forEach(person => person.face('bow')); last.king.face('bow'); bg(tweenEnv({ ...SKY.night, stars: 0.8 }, 4)); play('flute'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [stopTheSprings, wordsUnderTheWall, theyCriedToHeaven, waterDownToTheWest];
