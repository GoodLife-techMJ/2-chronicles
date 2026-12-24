// 歷代志下第二十八章：把擄來的弟兄送回耶利哥
import { Actor, Beast, P2, bg, enter, fade, fly, later, look, people, play, setMood, tally, tweenEnv, until } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, sparkle } from './actors.js';
import { reachEach } from './deeds.js';
import { openGround } from './kingdom.js';
import { templeCourt } from './temple.js';
import { quake, smokeColumn } from './battle.js';

async function underEveryGreenTree() {
  openGround({ ...SKY.storm, place: 'ephraimhills' }, { mood: 'grief', hill: 1.8, trees: [[-7, -5.6, 'oak'], [4, -5.4, 'oak'], [15, -5.6, 'oak'], [27, -5.8, 'oak']] }); const king = cast('亞哈斯', 10.4, { z: -1 }); [12.6, 15.4].forEach((x, index) => new Actor(index ? 'asherah' : 'baalaltar', x, -2.2, { scale: 0.7 })); smokeColumn(12.6, -2.4, { y: 2.6, strength: 0.7 }); await arrive(9.8, '走到山岡的青翠樹下');
  await tell(1, 4, { '不像他祖大衛': () => { king.named(2.4); play('low'); }, '用火焚燒他的兒女': () => { bg(fade(0.86, 1.6).then(() => fade(0, 2.6))); play('low'); setMood('silent'); }, '各青翠樹下': () => { setMood('grief'); play('wind'); } }, { endHold: 0.6 }); await close(0.9);
  const line = await changeScene(() => { openGround({ ...SKY.dust, place: 'judea' }, { mood: 'grief', width: 160, path: 0.9, trees: [[-7, -5.6, 'oak'], [27, -5.8, 'oak']], town: 4 }); const captives = people((P2() ? [['mother', 9.4, -1, 'ash'], ['boy', 8.4, -1.3, 'sack', 0.74], ['elder', 7.2, -1, 'dim'], ['girl', 6.4, -1.3, 'sack', 0.7]] : [['mother', 11, -1, 'ash'], ['boy', 10, -1.3, 'sack', 0.74], ['elder', 8.6, -1, 'dim'], ['girl', 7.6, -1.3, 'sack', 0.7], ['widow', 6.4, -1, 'ash'], ['father', 5.2, -1.3, 'dim'], ['youth', 4, -1, 'sack']]), { sp: 0.5 }), guards = people([['soldier', 13, -1.2, 'clay'], ['soldier', 14.4, -0.9, 'iron']], { sp: 0.5 }); captives.forEach(person => person.face('glum')); return { captives, guards }; }, { dark: 0.1 }); standBy(10.4); [...line.captives, ...line.guards].forEach(person => bg(walkTo(person, person.p.x + 9, person.p.z)));
  await tell(5, 8, { '交在亞蘭王手裡': 'drum', '十二萬': () => { play('low'); }, '連婦人帶兒女共有二十萬': () => { bg(tally('被擄的', 0, 200000, '人', 2)); play('flute'); }, '帶到撒馬利亞去了': 'step' }, { endHold: 2.4 }); await close();
}

async function clothedAndFed() {
  // 自己也拿衣服、鞋、水和餅給他們
  openGround({ ...SKY.mist, place: 'highland' }, { mood: 'hold', width: 150, path: 0.9, trees: [[-7, -5.6, 'oak'], [27, -5.8, 'oak']], town: 24 }); const prophet = cast('先知', 8.6, { z: -0.9, label: '俄德' }), guards = people([['soldier', 11, -1.1, 'clay'], ['soldier', 12.2, -0.8, 'iron']]), captives = people((P2() ? [['mother', 13.6, -1.2, 'sack'], ['boy', 14.6, -0.9, 'sack', 0.74]] : [['mother', 14, -1.2, 'sack'], ['boy', 15, -0.9, 'sack', 0.74], ['elder', 16.2, -1.2, 'sack'], ['girl', 17.2, -0.9, 'sack', 0.7]])), chiefs = people((P2() ? [['judge', 6, -1.4, 'plum'], ['chief', 7.2, -1.6, 'ochre']] : [['judge', 4.6, -1.4, 'plum'], ['chief', 5.9, -1.7, 'ochre'], ['officer', 7.2, -1.4, 'moss'], ['judge', 3.4, -1.7, 'teal']])); [...guards].forEach(person => person.face('side', true)); captives.forEach(person => person.face('glum')); chiefs.forEach(person => person.face('side')); await arrive(10.4, '走到先知俄德身邊');
  await tell(9, 11, { '名叫俄德': () => { prophet.named(2.8); play('chime'); }, '怒氣沖天': 'drum', '你們豈不也有得罪': () => { guards.forEach(person => person.face('glum')); play('heart'); }, '釋放回去': () => { const light = heaven(11, { rest: 0.4, width: 0.8 }); light.pulse(2.8); play('light'); } });
  await tell(12, 14, { '起來攔擋': () => { chiefs.forEach((person, index) => bg(walkTo(person, 9.6 - index * 1.1, person.p.z))); play('step'); }, '不可帶進這被擄的人來': 'horn', '留在眾首領': () => { guards.forEach(person => bg(walkTo(person, 34, person.p.z))); play('clang'); } }, { endHold: 0.5 });
  const folk = captives.map(person => person), gifts = [['garment:2', 3.6, 0.3], ['sandals', 5.4, -0.1], ['waterjug', 7.4, 0.4], ['bread', 9.4, 0]].map(([name, x, z]) => new Actor(name, x, z, { scale: 0.6, edge: '#ffe2a0' })); let given = 0; await fade(1, 0.5); bg(fade(0, 0.9)); enter(1.6, 1.9, -5.6, 24, 3.7, 1.4);
  await reachEach(gifts, '拿去給他們', (gift, index) => { const to = folk[index % folk.length]; play('pop'); bg(fly(gift, () => [to.p.x, 1.4, to.p.z + 0.2], 0.9, 2).then(() => { gift.remove(); to.wear?.(['rose', 'sky', 'wool', 'sun'][index % 4]); to.face('up'); sparkle(to, '#ffe2a0', 16, 1.2); play('chime'); given += 1; })); }, 1.35); await until(() => given >= 4); look(10.4, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] }); const donkey = new Beast('donkey', P2() ? 15.4 : 18.4, -1.6, { flip: false, sp: 1.2 });
  await tell(15, 15, { '拿出衣服和鞋來': () => { folk.forEach((person, index) => person.wear?.(['rose', 'sky', 'wool', 'sun'][index % 4])); play('harp'); setMood('rest'); }, '用膏抹他們': () => { folk.forEach(person => sparkle(person, '#ffe8a0', 12, 1.4)); play('chime'); }, '騎驢': () => play('step'), '送到棕樹城耶利哥': () => { bg(tweenEnv({ ...SKY.gold }, 4)); folk.forEach(person => { person.sp = 1.2; bg(walkTo(person, person.p.x + 18, person.p.z)); }); bg(donkey.go(donkey.p.x + 18)); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function doorsShut() {
  const court = templeCourt(SKY.dusk, { stage: 4, centre: 12, pillars: true, mood: 'grief' }); void court; const king = cast('亞哈斯', 9.4, { z: -1 }), men = people([['officer', 7.8, -1.2, 'ash'], ['servant', 14.8, -1, 'clay']]), shade = new Actor('shutdoor', 12, -5.2, { scale: 0.62, birth: 0.001, shadow: false }); await arrive(10.4, '走到殿的門前');
  await tell(16, 21, { '求他們幫助': () => { king.named(2.4); play('breath'); }, '非利士人也來': 'drum', '使猶大卑微': 'low', '反倒欺凌他': () => { play('rumble'); quake(0.12, 1.2); }, '這也無濟於事': () => { king.face('glum'); play('clang'); } });
  await tell(22, 25, { '越發得罪耶和華': 'low', '他好幫助我': () => { glimpse('damascusaltar', 10.4, pictureHeight(), { size: 1.6, seconds: 4 }); }, '毀壞了': () => { play('crash'); men.forEach(person => person.face('smith')); }, '封鎖耶和華殿的門': () => { bg(shade.birth(1.6)); play('thud'); bg(tweenEnv({ ...SKY.deepnight }, 4)); later(1, () => { play('low'); setMood('silent'); }); }, '惹動耶和華': 'wind' });
  await tell(26, 27, { '都寫在猶大': () => { setMood('grief'); play('scribble'); }, '希西家接續他': () => { const son = cast('希西家', 15.6, { z: -0.8, flip: true }); son.appear?.(1); son.named(2.6); play('chime'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [underEveryGreenTree, clothedAndFed, doorsShut];
