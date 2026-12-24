// 歷代志下第二十章：歌唱的人走在軍前
import { Actor, P2, bg, later, people, petals, play, setMood, splash, tally, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { cast, heaven, sparkle } from './actors.js';
import { cheer, crowdOf, openGround } from './kingdom.js';
import { harbour, templeCourt } from './temple.js';
import { dance, musicians, singers } from './choir.js';
import { army, quake, troopSize } from './battle.js';

async function ourEyesAreOnYou() {
  openGround({ ...SKY.dust, place: 'negev' }, { mood: 'war', width: 130, trees: [[-7, -5.6, 'palm'], [27, -5.8, 'palm']] }); const runner = people([['messenger', 20, -0.8, 'clay']], { sp: 4 })[0], king = cast('約沙法', 10.4, { z: -1 }); await arrive(9.6, '走到約沙法身邊'); bg(walkTo(runner, 12.2, -0.8, true));
  await tell(1, 3, { '有人來報告': () => { play('step'); }, '有大軍來攻擊你': () => { play('rumble'); quake(0.1, 1.2); }, '約沙法便懼怕': () => { king.named(2.4); king.face('glum'); play('heart'); }, '宣告禁食': () => { king.face('pray'); play('breath'); } }, { endHold: 0.6 }); await close(0.9);
  const court = await changeScene(() => { templeCourt(SKY.storm, { stage: 4, centre: 15, pillars: true, mood: 'grief' }); const king = cast('約沙法', 11, { z: -1.4, face: 'up' }), folk = people((P2() ? [['father', 8.4, -0.8, 'moss'], ['mother', 9.6, -0.6, 'rose'], ['boy', 12.6, -0.7, 'sky', 0.74], ['elder', 13.8, -0.9, 'wool']] : [['father', 6, -0.8, 'moss'], ['mother', 7.2, -0.6, 'rose'], ['girl', 8.2, -0.8, 'sun', 0.7], ['elder', 9.4, -0.6, 'wool'], ['boy', 12.8, -0.7, 'sky', 0.74], ['widow', 14, -0.9, 'ash'], ['youth', 15.4, -0.6, 'clay'], ['reaper', 16.8, -0.9, 'ochre']])); folk.forEach(person => person.face('up')); return { king, folk, light: heaven(11, { rest: 0.3, width: 0.8 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(4, 9, { '站在耶和華殿的新院前': () => { court.king.named(2.2); court.king.face('pray'); play('chime'); }, '不是天上的　神嗎': () => { court.light.pulse(2.6); play('light'); }, '你朋友亞伯拉罕': 'harp', '向你呼求': 'heart' });
  await tell(10, 13, { '怎樣報復我們': 'low', '我們無力抵擋': () => { court.king.face('bow'); play('breath'); }, '單仰望你': () => { court.king.face('up'); court.folk.forEach(person => person.face('up')); court.light.pulse(3); setMood('still'); play('heart'); }, '嬰孩、妻子、兒女': 'flute' }, { endHold: 2.8 }); await close();
}

async function notYoursButGods() {
  templeCourt(SKY.dusk, { stage: 4, centre: P2() ? 6.4 : 4.4, pillars: true, mood: 'still' }); const levite = cast('利未人', 11.4, { z: -1.2, label: '雅哈悉', face: 'up' }), king = cast('約沙法', 13.4, { z: -1 }), folk = people((P2() ? [['father', 8.6, -0.8, 'moss'], ['mother', 9.8, -0.6, 'rose']] : [['father', 7.4, -0.8, 'moss'], ['mother', 8.6, -0.6, 'rose'], ['elder', 9.8, -0.9, 'wool'], ['youth', 15.4, -0.8, 'sky'], ['widow', 16.8, -0.6, 'ash']])), light = heaven(11.4, { rest: 0.35, width: 0.7 }), choir = singers(P2() ? 14.6 : 19, { count: P2() ? 2 : 4, z: -1.8 }); king.face('side', true); await arrive(10.4, '走到會眾中間');
  await tell(14, 15, { '耶和華的靈在會中': () => { light.pulse(3); play('light'); }, '兒子雅哈悉': () => { levite.named(2.8); levite.face('down'); play('chime'); }, '不要因這大軍恐懼': 'harp', '乃在乎　神': () => { light.pulse(3); play('horn'); king.face('up'); } });
  await tell(16, 19, { '從洗斯坡上來': 'breath', '要擺陣站著': 'drum', '明日當出去迎敵': 'horn', '面伏於地': () => { [king, ...folk].forEach(person => person.face('bow')); play('breath'); }, '用極大的聲音讚美': () => { choir.sing(1); choir.crash(); play('horn'); play('harp'); } }, { endHold: 3 }); await close();
}

async function singersBeforeTheArmy() {
  // 歌唱的人穿著聖潔的禮服走在最前面，拿槍的在後面
  openGround({ ...SKY.dawn, place: 'judea' }, { mood: 'still', width: 190, path: 1, grass: 300, trees: [[-9, -5.8, 'olive'], [22, -5.8, 'broom'], [50, -5.8, 'broom']] }); const choir = musicians(P2() ? 4 : 7, P2() ? 8.4 : 7.6, { speed: 1.5 }), king = cast('約沙法', P2() ? 6.6 : 5.6, { z: -0.8, speed: 1.5 }), men = army('israel', troopSize(3, 6), P2() ? 2.4 : -1.6, { spacing: 1.05, z: -1.4 }); await setOut(-3.6);
  const march = distance => { [...choir, king, ...men].forEach(person => { person.sp = 1.5; bg(walkTo(person, person.p.x + distance, person.p.z)); }); play('step'); };
  await walkAndListen([[5.2, '清早，跟著眾人起來', 20, 20, { '次日清早': 'flute', '約沙法站著說': () => { king.named(2.4); king.face('down'); play('horn'); }, '信耶和華': () => { const light = heaven(king.p.x, { rest: 0.4 }); light.pulse(2.6); play('light'); } }], [25.4, '跟著歌唱的人走在軍前', 21, 22, { '設立歌唱的人': () => { choir.forEach(person => sparkle(person, '#ffffff', 14, 1.5)); play('chime'); }, '走在軍前讚美': () => { march(22); play('harp'); dance(choir, 0.1); }, '他的慈愛永遠長存': () => { petals(26, 60); play('horn'); play('harp'); later(1, () => play('cymbal')); setMood('light'); bg(tweenEnv({ ...SKY.gold }, 4)); }, '唱歌讚美的時候': 'harp', '就被打敗了': 'low' }]]); await close(0.9);
  // 到了望樓，只看見安靜的曠野和敵人留下的東西
  const view = await changeScene(() => { openGround({ ...SKY.mist, place: 'negev' }, { mood: 'still', width: 130, trees: [] }); new Actor('gatetower', P2() ? 7.6 : 6, -4, { scale: 0.6 }); [[12, -1], [13.6, -1.6], [15.4, -0.9], [17.4, -1.5]].forEach(([x, z], index) => new Actor(['bigshield', 'gemchest', 'tent:1', 'garment:2'][index], x, z, { scale: [0.5, 0.6, 0.5, 0.6][index] })); return { king: cast('約沙法', 10.4, { z: -1 }), men: people([['soldier', 9, -1.3, 'iron'], ['levite', 8, -0.9, 'linen']]) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(23, 25, { '彼此自相擊殺': 'low', '沒有一個逃脫的': () => { [view.king, ...view.men].forEach(person => person.face('bow')); play('wind'); }, '收取了三日': () => { bg(tally('收取', 0, 3, '日', 1.4)); view.men.forEach(person => person.face('dig')); play('clang'); } }, { endHold: 2.4 }); await close();
}

async function valleyOfBlessing() {
  openGround({ ...SKY.gold, place: 'adullam' }, { mood: 'light', width: 130, hill: 2, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']] }); const king = cast('約沙法', 11, { z: -1.2, face: 'up' }), folk = crowdOf(P2() ? 5 : 9, P2() ? 5.8 : 2.4, { spacing: P2() ? 1.9 : 1.8, z: -2.2, spread: 0.7 }), choir = singers(P2() ? 13.6 : 16, { count: P2() ? 2 : 4, z: -0.9 }); folk.forEach(person => person.face('up')); await arrive(10.4, '走進比拉迦谷');
  await tell(26, 28, { '第四日': 'flute', '稱頌耶和華。': () => { king.named(2.4); king.face('pray'); choir.sing(1); const light = heaven(10.4, { rest: 0.4, width: 1 }); light.pulse(2.8); play('light'); play('harp'); }, '歡歡喜喜地回': () => { cheer(folk, 10.4, { flowers: 70 }); play('horn'); }, '彈琴、鼓瑟、吹號': () => { choir.crash(); play('harp'); } });
  await tell(29, 30, { '就甚懼怕': 'low', '得享太平': () => { play('chime'); bg(tweenEnv({ ...SKY.dusk }, 5)); }, '賜他四境平安': 'harp' }, { endHold: 2.8 }); await close();
}

async function theBrokenShips() {
  const { vessel } = harbour({ ...SKY.noon, place: 'redsea' }, { ship: 14, mood: 'hold', place: 'redsea' }), king = cast('約沙法', 9.8, { z: -0.7 }), other = cast('亞哈謝', 11.4, { z: -0.9, flip: true }), prophet = cast('先知', 1, { z: -0.6, speed: 2, label: '以利以謝' }); await arrive(10.4, '走到以旬．迦別的海邊', { pitch: 13, up: [4, 3.2], lane: 1.3 });
  await tell(31, 34, { '作王二十五年': () => { king.named(2.4); bg(tally('作王', 0, 25, '年', 1.4)); }, '看為正的事': 'harp', '還沒有廢去': 'low', '寫在哈拿尼的兒子': 'scribble' });
  await tell(35, 37, { '亞哈謝交好': () => { other.named(2.4); play('breath'); }, '二王合夥造船': 'dig', '以利以謝向約沙法': () => { bg(walkTo(prophet, 8.2, -0.6)); prophet.named(2.8); play('step'); }, '必破壞你所造的': () => { play('thunder'); bg(tweenEnv({ ...SKY.storm }, 2)); }, '後來那船果然破壞': () => { play('crash'); quake(0.24, 1.6); vessel.setArt('ship:broken'); play('bigsplash'); for (let i = 0; i < 9; i++) later(i * 0.1, () => splash(12 + i * 0.5, -3.6, 18, 2.4)); [king, other].forEach(person => person.face('glum')); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [ourEyesAreOnYou, notYoursButGods, singersBeforeTheArmy, valleyOfBlessing, theBrokenShips];
