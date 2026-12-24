// 歷代志下第二十四章：殿門外的一個櫃子
import { Actor, P2, S, bg, dustUp, enter, fade, fly, glint, later, look, onUpdate, people, petals, play, setMood, tally, title, until } from './kit.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { cast, heaven } from './actors.js';
import { reachEach } from './deeds.js';
import { openGround } from './kingdom.js';
import { templeCourt } from './temple.js';
import { tossTo } from './choir.js';
import { quake } from './battle.js';
import { stoneHall } from './palace.js';

async function toRepairTheHouse() {
  const court = templeCourt(SKY.mist, { stage: 3, centre: P2() ? 14 : 15, pillars: false, mood: 'hold' }); void court; [[6.4, -2.6], [17.6, -2]].forEach(([x, z], index) => new Actor('rubble:' + (1 + index), x, z, { scale: 0.7 })); const king = cast('約阿施', 10.6, { z: -1 }), priest = cast('耶何耶大', 8.8, { z: -1.1 }), levites = people((P2() ? [['levite', 12.4, -1.2, 'linen']] : [['levite', 12.6, -1.2, 'linen'], ['leviteb', 14, -0.9, 'linen']])); levites.forEach(person => person.face('side', true)); await arrive(10.4, '走到舊了的殿前面');
  await tell(1, 3, { '年七歲': () => { king.named(2.4); play('flute'); }, '看為正的事': 'harp', '耶何耶大為他娶': () => { priest.named(2.4); } });
  await tell(4, 7, { '有意重修': () => { king.face('up'); play('chime'); }, '不急速辦理': () => { levites.forEach(person => person.face('glum')); play('low'); }, '你為何不叫利未人': 'breath', '曾拆毀　神的殿': () => { play('crack'); dustUp(P2() ? 14 : 15, 3, 16); } }, { endHold: 2.4 }); await close();
}

async function theChest() {
  // 自己也把銀子投進櫃子裡
  templeCourt(SKY.gold, { stage: 4, centre: P2() ? 15 : 17, pillars: true, mood: 'rest' }); const chest = new Actor('offeringchest', 11, -1.4, { scale: 0.86 }), folk = people((P2() ? [['mother', 13, -1, 'rose'], ['father', 14.2, -1.2, 'moss']] : [['mother', 13, -1, 'rose'], ['father', 14.4, -1.2, 'moss'], ['elder', 15.8, -0.9, 'wool'], ['widow', 17, -1.2, 'ash']])), scribe = cast('書記', 9.2, { z: -1.3 }); void chest; folk.forEach(person => person.face('side', true)); let told = false, given = 0; enter(-1.6, 1.9, -5.6, 24, 3.7, 1.4); await title(S.part);
  const coins = [[3.6, 0.3], [5.4, -0.2], [7.2, 0.4], [8.8, -0.1]].map(([x, z]) => new Actor('silver', x, z, { scale: 0.54, edge: '#e8f0ff' })); const drop = () => { play('clang'); glint(11, 1.8, -1.2, '#e8f0ff', 14); };
  bg(tell(8, 11, { '眾人做了一櫃': 'thud', '通告猶大和耶路撒冷': 'horn', '都歡歡喜喜地將銀子送來': () => { folk.forEach((person, index) => later(index * 0.5, () => { bg(tossTo('silver', [person.p.x - 0.3, 1.4], [11, 1.4, -1.3], { high: 1.8, scale: 0.36 }).then(drop)); person.face('up'); })); petals(11, 40); play('harp'); }, '日日都是這樣': () => { scribe.named(2.2); play('scribble'); } }, { endHold: 1 }).then(() => { told = true; }));
  await reachEach(coins, '把銀子投進櫃子裡', coin => { play('pop'); bg(fly(coin, () => [11, 1.4, -1.3], 0.9, 2.2).then(() => { coin.remove(); drop(); given += 1; })); }, 1.35); await until(() => told && given >= 4); look(10.4, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] });
  const masons = people([['mason', P2() ? 14 : 15, -2.4, 'clay'], ['cutter', P2() ? 15.4 : 18.6, -2.2, 'moss']]); masons.forEach(person => person.face('smith'));
  await tell(12, 14, { '雇了石匠、木匠': 'dig', '甚是堅固': () => { const light = heaven(P2() ? 15 : 17, { rest: 0.4, z: -4.6 }); light.pulse(2.6); play('light'); }, '金銀的器皿': () => { const row = pictureRow(['goldvessel', 'silverbowl'], 10.4, pictureHeight() + 0.4, { size: 1.5 }); row.show(); later(4.6, () => row.hide()); play('chime'); } }, { endHold: 2.6 }); await close();
}

async function theyWouldNotListen() {
  openGround({ ...SKY.dusk, place: 'salem' }, { mood: 'grief', trees: [[-7, -5.6, 'cypress'], [27, -5.8, 'cypress']], town: 20 }); new Actor('cave', 13.4, -3.2, { scale: 0.9 }); const kin = people([['levite', 11, -1.1, 'linen'], ['elder', 9.6, -1.2, 'wool']]); kin.forEach(person => person.face('bow')); await arrive(10.4, '走到耶何耶大的墳墓前');
  await tell(15, 16, { '一百三十歲': () => { bg(tally('耶何耶大', 0, 130, '歲', 1.8)); play('flute'); }, '葬在大衛城列王': 'harp' }, { endHold: 0.6 }); await close(0.9);
  const court = await changeScene(() => { templeCourt(SKY.storm, { stage: 4, centre: P2() ? 14 : 15, pillars: true, mood: 'grief' }); const stage = new Actor('bronzestage', 11.4, -1.8, { scale: 0.44 }), prophet = cast('撒迦利雅', 11.4, { z: -1.7, garb: 'linen', label: '撒迦利亞', face: 'down' }), folk = people((P2() ? [['officer', 7.6, -1, 'armour'], ['judge', 8.8, -0.7, 'plum']] : [['officer', 6.4, -1, 'armour'], ['judge', 7.8, -0.7, 'plum'], ['stranger', 9.2, -1, 'clay'], ['officer', 14, -0.8, 'ash']])); void stage; prophet.p.y += 0.96; const top = prophet.p.y; onUpdate(() => { prophet.p.y = top; }); folk.forEach(person => person.face('side', person.p.x > 11)); return { prophet, folk }; }, { dark: 0.1 }); standBy(10.4);
  await tell(17, 20, { '王就聽從他們': 'low', '去事奉亞舍拉': () => { glimpse('asherah', 10.4, pictureHeight(), { size: 1.6, seconds: 3.6 }); play('low'); }, '卻不肯聽': () => court.folk.forEach(person => person.face('side', person.p.x < 11)), '站在上面對民說': () => { court.prophet.named(2.6); const light = heaven(11.4, { rest: 0.4 }); light.pulse(2.6); play('light'); }, '所以他也離棄你們': 'flute' });
  // 不畫這件事：畫面暗下來，只剩他站過的地方有一點光
  await tell(21, 22, { '同心謀害': () => { bg(fade(0.94, 1.4)); play('low'); setMood('silent'); court.folk.forEach(person => { person.a.mesh.visible = false; }); court.prophet.a.mesh.visible = false; }, '不想念': () => { bg(fade(0, 2.4)); play('wind'); }, '鑒察伸冤': () => { const light = heaven(11.4, { rest: 0.7 }); light.pulse(2.4); play('heart'); setMood('grief'); } }, { endHold: 3 }); await close();
}

async function writtenInTheBook() {
  stoneHall({ hemiI: 0.42, keyI: 0.38 }, { x1: 28, pillars: [P2() ? 4.4 : 2.4, P2() ? 16.6 : 18.8], lamp: 13, mood: 'grief' }); new Actor('bed', 12.4, -1.8, { scale: 0.9 }); const king = cast('約阿施', 12, { z: -1.5, face: 'glum' }), scribe = cast('書記', 8.8, { z: -1, face: 'sit' }); new Actor('scroll:open', 9.6, -0.5, { scale: 0.46 }); await arrive(10.4, '走進約阿施的屋子');
  await tell(23, 25, { '亞蘭的軍兵上來': () => { play('rumble'); quake(0.1, 1.2); }, '雖來了一小隊': 'drum', '他患重病': () => { king.named(2.2); king.face('bow'); play('low'); }, '不葬在列王': () => { bg(fade(0.9, 1.2).then(() => { king.a.mesh.visible = false; return fade(0, 1.8); })); play('flute'); } });
  await tell(26, 27, { '寫在列王的傳上': () => { scribe.named(2); play('scribble'); }, '亞瑪謝接續他': 'low' }, { endHold: 2.8 }); await close(1.6);
}

export const SCENES = [toRepairTheHouse, theChest, theyWouldNotListen, writtenInTheBook];
