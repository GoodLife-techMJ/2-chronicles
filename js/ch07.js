// 歷代志下第七章：火從天上降下來；若是自卑、禱告、尋求我的面
import { Actor, P, P2, R, bg, later, people, petals, play, setMood, tally, tween, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { palaceRoof } from './citadel.js';
import { gloryCloud, templeCourt } from './temple.js';
import { singers } from './choir.js';
import { quake } from './battle.js';

async function fireAndGlory() {
  const court = templeCourt(SKY.dusk, { stage: 4, centre: P2() ? 7 : 6, pillars: true, mood: 'still', altar: 13, fireOn: false }), cloud = gloryCloud(P2() ? 7 : 6, { width: 7, high: 7 }), king = cast('所羅門', 10.6, { z: -1, face: 'pray' }), folk = people((P2() ? [['elder', 9.4, -0.6, 'wool'], ['mother', 15.4, -0.8, 'rose']] : [['elder', 8.4, -0.7, 'wool'], ['youth', 7, -0.5, 'sky'], ['mother', 15.6, -0.8, 'rose'], ['father', 17, -0.6, 'moss'], ['boy', 18.2, -0.9, 'clay', 0.76]])), choir = singers(P2() ? 4.6 : 2, { count: P2() ? 2 : 4, z: -1 }); await arrive(10.4, '走到院子裡的壇前');
  await tell(1, 3, { '祈禱已畢': () => { king.named(2.4); play('breath'); }, '火從天上降下來': () => { play('thunder'); const beam = heaven(13, { rest: 0.3, width: 0.9, z: -2.6 }); beam.pulse(3.6); for (let i = 0; i < 100; i++) later(i * 0.016, () => P().emit({ x: 13 + (R() - 0.5) * 1.6, y: 9 + R(), z: -2.2, vy: -9 - R() * 3, life: 0.9, size: 0.22, color: R() < 0.5 ? '#ffb040' : '#fff0b0', bright: 2 })); later(0.9, () => { court.flame.to(1, 0.6); play('fire'); quake(0.16, 1.2); }); }, '榮光充滿了殿': () => { cloud.to(0.8, 2.4); later(5, () => cloud.to(0.34, 3)); bg(tweenEnv({ ...SKY.glory, bloom: 0.34, expo: 0.92 }, 3)); play('light'); setMood('light'); }, '不能進殿': 'wind', '俯伏叩拜': () => { [king, ...folk].forEach(person => person.face('bow')); play('harp'); }, '他的慈愛永遠長存': () => { choir.sing(1); choir.crash(); play('horn'); } });
  await tell(4, 7, { '牛二萬二千': () => { bg(tally('牛', 0, 22000, '隻', 1.4)); play('drum'); }, '羊十二萬': () => bg(tally('羊', 0, 120000, '隻', 1.4)), '祭司侍立': () => { choir.sing(1); play('harp'); }, '在眾人面前吹號': () => { play('horn'); later(0.8, () => play('horn')); [king, ...folk].forEach(person => person.face('up')); }, '當中分別為聖': 'chime' }, { endHold: 2.8 }); await close();
}

async function homeWithJoy() {
  openGround({ ...SKY.harvest, place: 'salem' }, { mood: 'light', width: 150, path: 0.8, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 3 }); [[5.4, -3.2], [15.8, -3.4]].forEach(([x, z]) => new Actor('booth', x, z, { scale: 0.8 })); const king = cast('所羅門', 9.2, { z: -1.2 }), folk = people((P2() ? [['father', 11, -1, 'moss'], ['mother', 12.2, -1.2, 'rose'], ['girl', 13.2, -0.9, 'sun', 0.76]] : [['father', 11, -1, 'moss'], ['mother', 12.2, -1.2, 'rose'], ['girl', 13.2, -0.9, 'sun', 0.76], ['elder', 14.4, -1.2, 'wool'], ['youth', 15.6, -0.9, 'sky'], ['widow', 7, -1.2, 'plum']]), { sp: 1.4 }); await arrive(10.4, '走進守節的人中間');
  await tell(8, 9, { '從哈馬口直到': () => { king.named(2.4); play('horn'); }, '守節七日': () => { bg(tally('守節', 0, 7, '日', 1.4)); play('harp'); cheer(folk, 11, { flowers: 50 }); }, '第八日': 'chime' });
  await tell(10, 11, { '王遣散眾民': 'horn', '都心中喜樂': () => { folk.forEach((person, index) => bg(walkTo(person, index % 2 ? 32 : -12, person.p.z, index % 2 === 0))); petals(11, 50); play('harp'); play('step'); }, '順順利利地': () => { king.face('up'); play('chime'); } }, { endHold: 2.6 }); await close();
}

async function seekMyFace() {
  palaceRoof({ ...SKY.night, stars: 0.9 }, { mood: 'still', lamps: 60 }); const king = cast('所羅門', 10.6, { z: -1.2, face: 'pray' }), light = heaven(10.6, { rest: 0.3, width: 0.8 }); await arrive(9.4, '走上王宮的平頂');
  await tell(12, 13, { '向所羅門顯現': () => { king.named(2.4); light.pulse(3); play('light'); }, '已聽了你的禱告': 'harp', '使天閉塞不下雨': 'wind', '蝗蟲吃': 'low' }, { endHold: 0.5 }); await close(0.9);
  // 自卑、禱告、尋求我的面：地就一片一片得了醫治
  const field = await changeScene(() => { openGround({ ...SKY.scorch, place: 'drycanaan' }, { mood: 'still', trees: [], town: null, grass: 40 }); const folk = people((P2() ? [['father', 9, -1, 'clay'], ['mother', 10.4, -1.2, 'ash'], ['boy', 11.6, -0.9, 'sack', 0.76], ['elder', 12.8, -1.2, 'wool']] : [['elder', 6.2, -1.2, 'wool'], ['father', 7.8, -1, 'clay'], ['mother', 9.4, -1.2, 'ash'], ['boy', 10.6, -0.9, 'sack', 0.76], ['judge', 12.2, -1.2, 'plum'], ['widow', 13.6, -1, 'dim'], ['youth', 15, -1.2, 'moss']])); folk.forEach(person => person.face('glum')); const crop = Array.from({ length: P2() ? 14 : 26 }, (_, index) => new Actor('wheat:' + (1 + index % 2), (P2() ? 5.4 : 0.4) + index % (P2() ? 7 : 13) * 1.7, -2.8 - Math.floor(index / (P2() ? 7 : 13)) * 1.1, { scale: 0.74, birth: 0.001 })), trees = (P2() ? [6, 15.4] : [-1, 5, 16.6, 22]).map((x, index) => new Actor('tree:olive:' + (1 + index), x, -5.4, { scale: 0.9, birth: 0.001 })); return { folk, crop, trees, light: heaven(10.4, { rest: 0.3, width: 1 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(14, 16, { '若是自卑': () => { field.folk.forEach(person => person.face('bow')); play('breath'); }, '禱告，尋求我的面': () => { field.folk.forEach(person => person.face('pray')); field.light.pulse(2.4); play('heart'); }, '轉離他們的惡行': 'chime', '從天上垂聽': () => { field.light.pulse(3.2); play('light'); }, '醫治他們的地': () => { bg(tweenEnv({ ...SKY.morning }, 4)); field.crop.forEach((stand, index) => later(index * 0.12, () => bg(stand.birth(1.6)))); field.trees.forEach((tree, index) => later(0.6 + index * 0.3, () => bg(tree.birth(2)))); play('harp'); setMood('light'); }, '必睜眼看、側耳聽': () => { field.folk.forEach(person => person.face('up')); play('star'); }, '我的眼、我的心': () => { field.light.pulse(2.6); play('heart'); } }, { endHold: 1.6 });
  await tell(17, 22, { '必堅固你的國位': 'horn', '倘若你們轉去丟棄': () => { bg(tweenEnv({ ...SKY.storm }, 3)); setMood('hold'); play('low'); }, '拔出根來': () => { field.trees.forEach(tree => bg(tween(2, t => { tree.mesh.rotation.z = 0.16 * t; }))); play('rumble'); }, '經過的人必驚訝說': 'wind', '離棄耶和華': 'flute' }, { endHold: 2.8 }); await close(1.6);
}

export const SCENES = [fireAndGlory, homeWithJoy, seekMyFace];
