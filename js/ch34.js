// 歷代志下第三十四章：約西亞還年幼就尋求上帝；殿裡得了律法書
import { Actor, P2, R, S, bg, dustUp, enter, fly, glint, later, look, onUpdate, people, play, setMood, tally, title, tweenEnv, until } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { callOut, cast, heaven, holding } from './actors.js';
import { village } from './town.js';
import { reachEach } from './deeds.js';
import { crowdOf, openGround } from './kingdom.js';
import { harpNotes } from './elah.js';
import { cedarHall, palaceRoof } from './citadel.js';
import { goldenHall, templeCourt } from './temple.js';
import { quake } from './battle.js';

async function stillYoung() {
  palaceRoof({ ...SKY.night, stars: 1 }, { mood: 'still', lamps: 2, moon: P2() ? [13.4, 9.6] : [17, 8.8] }); const boy = cast('小約西亞', 11, { z: -1, face: 'up', scale: 0.78 }), light = heaven(11, { rest: 0.36 }); await arrive(10.4, '夜裡走上王宮的平頂');
  await tell(1, 3, { '年八歲': () => { boy.named(2.6); bg(tally('年', 0, 8, '歲', 1.2)); play('harp'); }, '不偏左右': () => { light.pulse(2); play('light'); }, '尚且年幼': () => { boy.face('pray'); play('star'); light.pulse(3); for (let i = 0; i < 18; i++) later(i * 0.1, () => glint(11 + (R() - 0.5) * (P2() ? 7 : 14), 5 + R() * 5, -8, '#ffffff', 4)); }, '除掉邱壇': 'horn' }, { endHold: 0.6 }); await close(0.9);
  // 年輕的王親自走遍各城，把偶像打碎成灰
  const hills = await changeScene(() => { openGround({ ...SKY.dust, place: 'ephraimhills' }, { mood: 'hold', width: 150, path: 0.8, trees: [[-7, -5.6, 'oak'], [27, -5.8, 'oak']] }); const idols = (P2() ? [8.4, 13.6] : [6, 8.4, 13.6, 16.4]).map((x, index) => new Actor(['carvedimage', 'asherah', 'baalaltar', 'bedidol'][index], x, -2, { scale: 0.7 })); return { idols, king: cast('約西亞', 11, { z: -1 }), men: people([['mason', 7, -1, 'clay'], ['cutter', 15, -1, 'moss']]) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(4, 7, { '拆毀巴力的壇': () => { hills.king.named(2.4); hills.men.forEach(person => person.face('smith')); play('crash'); quake(0.18, 1); }, '打碎成灰': () => { hills.idols.forEach((idol, index) => later(index * 0.45, () => { play('crack'); dustUp(idol.p.x, 3, 34); idol.setArt('rubble:' + (1 + index % 2)); })); }, '各城，和四圍破壞之處': 'step', '所有的日像': 'crash', '就回耶路撒冷去了': () => { bg(walkTo(hills.king, 26, -1)); hills.men.forEach(person => bg(walkTo(person, 30, person.p.z))); play('step'); setMood('rest'); } }, { endHold: 2.4 }); await close();
}

async function faithfulWorkers() {
  // 自己也幫忙扛石頭、木頭
  templeCourt(SKY.noon, { stage: 4, centre: P2() ? 13 : 14, pillars: true, mood: 'land' }); const [sx, sz] = [P2() ? 12.6 : 13, -1.8], scaffold = new Actor('scaffold', sx + 1.6, -2.6, { scale: 0.66 }), men = people((P2() ? [['mason', 11, -1.4, 'clay'], ['cutter', 14.8, -1.2, 'moss']] : [['mason', 11, -1.4, 'clay'], ['cutter', 15, -1.2, 'moss'], ['mason', 17, -1.5, 'ash']])); void scaffold; men.forEach(person => person.face('smith')); let told = false, placed = 0; enter(-1.6, 1.9, -5.6, 24, 3.7, 1.4); await title(S.part);
  const stuff = [['hallstone', 3.2, 0.3, 0.42], ['logs', 5, -0.2, 0.56], ['hallstone', 6.8, 0.4, 0.42], ['offeringchest', 8.8, -0.1, 0.62]].map(([name, x, z, scale]) => new Actor(name, x, z, { scale, edge: '#ffe2a0' })), beat = { t: 0 }; onUpdate(dt => { beat.t += dt; if (beat.t > 1.3) { beat.t = 0; const man = men[Math.floor(R() * men.length)]; glint(man.p.x + 0.5, 1.7, man.p.z, '#fff0c0', 5); play('dig'); } });
  bg(tell(8, 11, { '差遣亞薩利雅的兒子沙番': 'horn', '交給他': 'chime', '交給木匠、石匠': 'dig' }, { endHold: 1 }).then(() => { told = true; }));
  await reachEach(stuff, '搬去給修殿的工匠', (piece, index) => { play('pop'); bg(fly(piece, () => [sx + (index % 2 - 0.5) * 1.3, 0.9 + Math.floor(index / 2) * 0.9, sz], 0.9, 2).then(() => { play('thud'); dustUp(sx, 2, 12); placed += 1; })); }, 1.35); await until(() => told && placed >= 4); look(10.4, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] }); const singer = people([['singer', P2() ? 8.6 : 8, -1, 'linen']])[0]; holding(singer, 'lyre', { dx: 0.34, dy: 0.5, scale: 0.4 }); harpNotes(singer);
  await tell(12, 13, { '辦事誠實': () => { const light = heaven(sx, { rest: 0.4 }); light.pulse(2.6); play('light'); }, '善於作樂的利未人': () => { play('harp'); }, '作守門的': 'chime' }, { endHold: 2.6 }); await close();
}

async function theBookOfTheLaw() {
  goldenHall({ centre: 10.4, light: 0.8, mood: 'still' }); const priest = cast('希勒家', 11.8, { z: -1.2, flip: true }), scribe = cast('沙番', 8.8, { z: -1 }), chest = new Actor('offeringchest', 13.2, -1.3, { scale: 0.76 }); void chest; await arrive(10.4, '走進聖所');
  await tell(14, 15, { '偶然得了': () => { const light = heaven(13.2, { rest: 0.5 }); light.pulse(3.2); play('light'); glint(13.2, 2, -0.9, '#ffe8a0', 40); glimpse('bookroll', 10.4, pictureHeight() + 0.2, { size: 1.9, seconds: 6 }); }, '希勒家對書記沙番說': () => { priest.named(2.4); play('harp'); }, '遞給沙番': () => { scribe.named(2.2); play('scribble'); } }, { endHold: 0.6 }); await close(0.9);
  const court = await changeScene(() => { cedarHall({ mood: 'hold' }); return { king: cast('約西亞', 12.4, { z: -2.1, face: 'sit' }), scribe: cast('沙番', 9.4, { z: -1 }), others: people([['officer', 7.6, -1.2, 'sky'], ['judge', 6.4, -0.9, 'wool']]) }; }, { dark: 0.1 }); standBy(10.4); holding(court.scribe, 'bookroll', { dx: 0.35, dy: 0.7, scale: 0.42 });
  await tell(16, 18, { '都辦理了': 'chime', '遞給我一卷書': 'scribble', '面前讀那書': () => { court.scribe.face('down'); play('harp'); setMood('still'); } });
  await tell(19, 21, { '就撕裂衣服': () => { court.king.wear('sack'); court.king.face('glum'); play('crack'); later(0.4, () => play('heart')); }, '求問耶和華': () => { court.others.forEach(person => person.face('bow')); play('breath'); }, '倒在我們身上': 'low' }, { endHold: 2.4 }); await close();
}

async function yourHeartWasTender() {
  village({ ...SKY.gold, place: 'salem' }, { mood: 'hold', well: null }); const seer = cast('戶勒大', 12.6, { z: -1.2, flip: true }), men = [cast('希勒家', 9.6, { z: -1 }), ...people([['officer', 8.3, -1.3, 'sky'], ['scribe', 7, -1, 'ochre']])]; await arrive(10.4, '走到第二區戶勒大的家門口');
  await tell(22, 25, { '去見女先知戶勒大': () => { seer.named(2.6); play('flute'); }, '請問於她': () => men.forEach(person => person.face('bow')), '她對他們說': () => { const light = heaven(12.6, { rest: 0.4 }); light.pulse(2.4); play('light'); }, '總不熄滅': () => { bg(tweenEnv({ ...SKY.dusk }, 3)); play('low'); } }, { endHold: 0.5 }); await close(0.9);
  const room = await changeScene(() => { palaceRoof({ ...SKY.dusk, stars: 0.4 }, { mood: 'hold', lamps: 1 }); return { king: cast('約西亞', 10.4, { z: -1, garb: 'sack', face: 'bow' }), light: heaven(10.4, { rest: 0.3, width: 0.8 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(26, 28, { '要這樣回覆他': 'chime', '你便心裡敬服': () => { weep(room.king, 8); play('heart'); }, '因此我應允了你': () => { room.light.pulse(3.2); play('light'); play('harp'); setMood('light'); }, '平平安安': () => { room.king.face('up'); play('harp'); }, '回覆王去了': 'step' }, { endHold: 3 }); await close();
}

async function greatAndSmall() {
  templeCourt({ ...SKY.morning }, { stage: 4, centre: 11, pillars: true, mood: 'hold' }); const step = new Actor('bronzestage', 11, -2.5, { scale: 0.7 }), king = cast('約西亞', 11, { z: -2.4, face: 'down' }), folk = crowdOf(P2() ? 5 : 10, P2() ? 5.6 : 1.4, { spacing: P2() ? 1.4 : 1.15, z: -0.7 }); void step; king.p.y = 1.56; king.stand = 1.56; onUpdate(() => { king.p.y = 1.56; }); holding(king, 'scroll:open', { dx: 0.02, dy: 0.5, scale: 0.42 }); folk.forEach(person => person.face('up')); await arrive(10.4, '走到院子裡的眾人中間');
  await tell(29, 30, { '招聚猶大和耶路撒冷': 'horn', '無論大小': 'step', '念給他們聽': () => { callOut(king, '約西亞', 2.4); play('harp'); const light = heaven(11, { rest: 0.4 }); light.pulse(2.6); } });
  await tell(31, 33, { '盡心盡性地順從': () => { play('heart'); folk.forEach(person => person.face('bow')); }, '服從這約': () => { folk.forEach(person => person.face('up')); play('chime'); }, '盡都除掉': 'crash', '總不離開': () => { const light = heaven(11, { rest: 0.5, width: 0.9 }); light.pulse(3.2); play('light'); play('harp'); setMood('light'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [stillYoung, faithfulWorkers, theBookOfTheLaw, yourHeartWasTender, greatAndSmall];
