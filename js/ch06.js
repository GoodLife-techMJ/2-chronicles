// 歷代志下第六章：所羅門在銅臺上向天舉手禱告
import { Actor, Beast, P, P2, R, bg, glint, later, onUpdate, people, petals, play, setMood, tween, tweenEnv } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { callOut, cast, heaven, sparkle } from './actors.js';
import { home } from './town.js';
import { dot, lights } from './handy.js';
import { crowdOf, openGround } from './kingdom.js';
import { gloryCloud, templeCourt } from './temple.js';

async function heHasFulfilled() {
  templeCourt(SKY.glory, { stage: 4, centre: 12.4, pillars: true, mood: 'rest' }); const mist = gloryCloud(12.4, { width: 7, high: 6 }); mist.to(0.35, 1); const king = cast('所羅門', 11.8, { z: -1.6, face: 'up' }), folk = crowdOf(P2() ? 4 : 8, P2() ? 6 : 1.8, { spacing: P2() ? 1.1 : 1.05, z: -0.5, spread: 0.6 }); folk.forEach(person => person.face('up')); await arrive(10.4, '走到會眾中間');
  await tell(1, 4, { '必住在幽暗之處': () => { king.named(2.4); play('breath'); }, '永遠的住處': 'harp', '王轉臉為': () => { king.face('down'); play('chime'); folk.forEach(person => person.face('side')); }, '親手成就了': () => { const light = heaven(11.8, { rest: 0.4 }); light.pulse(2.4); play('light'); } });
  await tell(5, 11, { '選擇耶路撒冷': 'horn', '曾立意要為': 'breath', '這意思甚好': 'heart', '惟你所生的兒子': 'chime', '接續我父大衛': 'harp', '櫃內有耶和華的約': () => { glimpse('covenantark', 10.4, pictureHeight() + 0.2, { size: 2.2, seconds: 5 }); play('star'); } }, { endHold: 2.4 }); await close();
}

async function onTheBronzeStage() {
  const court = templeCourt(SKY.dusk, { stage: 4, centre: P2() ? 6.6 : 5, pillars: true, mood: 'still', altar: P2() ? 7.6 : 6.4 }); void court; const stage = new Actor('bronzestage', 12, -1.7, { scale: 0.6 }), king = cast('所羅門', 12, { z: -1.6, face: 'up' }), folk = people((P2() ? [['elder', 9, -0.8, 'wool'], ['mother', 15, -0.8, 'rose']] : [['elder', 8.4, -0.8, 'wool'], ['youth', 7.2, -0.6, 'sky'], ['mother', 15.6, -0.8, 'rose'], ['father', 17, -0.6, 'moss'], ['boy', 18.2, -0.8, 'clay', 0.76]])), light = heaven(12, { rest: 0.35, width: 0.7 }); void stage; king.p.y += 1.32; const lift = king.p.y; onUpdate(() => { king.p.y = lift; }); folk.forEach(person => person.face('up')); await arrive(10.4, '走到院子當中的銅臺旁邊');
  await tell(12, 14, { '舉起手來': () => { king.named(2.4); king.face('pray'); play('chime'); }, '造一個銅臺': () => { glint(12, 1.6, -1.2, '#ffd890', 24); play('clang'); }, '跪下，向天舉手': () => { king.face('sit'); later(1, () => king.face('pray')); folk.forEach(person => person.face('bow')); play('harp'); }, '沒有神可比你的': () => { light.pulse(2.6); play('light'); }, '守約施慈愛': 'heart' });
  await tell(15, 17, { '親手成就，正如今日': 'harp', '就不斷人坐': 'chime', '求你成就向你僕人': 'breath' });
  await tell(18, 21, { '同住在地上嗎': () => { bg(tweenEnv({ ...SKY.night, stars: 0.9 }, 5)); play('star'); }, '尚且不足你居住的': () => { light.pulse(3); play('light'); }, '垂顧僕人的禱告': 'breath', '晝夜看顧這殿': 'harp', '垂聽而赦免': () => { light.pulse(2.6); play('chime'); sparkle(king, '#ffe8b0', 30, 1.6); } }, { endHold: 3 }); await close();
}

async function whenTheyPray() {
  // 旱地、兩個鄰舍、饑荒：每一次向這裡禱告，就下起雨來
  openGround({ ...SKY.scorch, place: 'drycanaan' }, { mood: 'grief', width: 130, trees: [[27, -5.8, 'olive']], town: null, grass: 60 }); const stubble = Array.from({ length: P2() ? 6 : 11 }, (_, index) => new Actor('wheat:' + (1 + index % 2) + ':dry', (P2() ? 5.8 : 1.6) + index * 1.7, -3 - index % 2 * 0.6, { scale: 0.62 })), pair = people([['father', 9.4, -1, 'clay'], ['reaper', 11.4, -1, 'moss']]), kin = people((P2() ? [['widow', 13.4, -1.2, 'ash']] : [['widow', 14, -1.2, 'ash'], ['boy', 15.2, -1, 'sack', 0.74], ['elder', 6.4, -1.2, 'wool']])), rain = { k: 0 }; pair[0].face('side'); pair[1].face('side', true); kin.forEach(person => person.face('glum')); new Actor('templefront:4', P2() ? 14.4 : 17, -13, { scale: 0.34 }); onUpdate(dt => { for (let n = rain.k * 170 * dt; n > 0; n--) if (R() < n) P().emit({ x: 10.4 + (R() - 0.5) * 26, y: 8 + R() * 2, z: -5 + R() * 5, vy: -11, vx: -0.6, life: 1, size: 0.05, color: '#a8d0f0', bright: 1 }); }); await arrive(10.4, '走到乾旱的田裡');
  await tell(22, 25, { '人若得罪鄰舍': () => { pair[1].face('glum'); play('low'); }, '定義人有理': () => { play('chime'); pair[0].face('up'); }, '敗在仇敵面前': 'drum', '回心轉意': () => { pair.forEach(person => person.face('pray')); play('heart'); }, '歸回你賜給': 'harp' });
  await tell(26, 27, { '使天閉塞不下雨': 'wind', '向此處禱告': () => { [...pair, ...kin].forEach(person => person.face('pray')); play('breath'); }, '降雨在你的地': () => { play('thunder'); bg(tweenEnv({ ...SKY.storm, hemiI: 1 }, 2)); bg(tween(2, t => { rain.k = t; })); later(1.6, () => { stubble.forEach((stand, index) => later(index * 0.16, () => { stand.setArt('wheat:' + (1 + index % 2)); glint(stand.p.x, 1.4, -2.6, '#c8f0a0', 8); })); play('harp'); [...pair, ...kin].forEach(person => person.face('up')); setMood('rest'); }); } });
  await tell(28, 31, { '饑荒、瘟疫': () => { bg(tween(2, t => { rain.k = 1 - t; })); play('low'); }, '或是一人': () => { kin[0].face('pray'); play('breath'); }, '你是知道人心的': () => { const light = heaven(kin[0].p.x, { rest: 0.4 }); light.pulse(2.4); play('light'); bg(tweenEnv({ ...SKY.gold }, 4)); }, '一生一世敬畏你': 'harp' }, { endHold: 2.4 }); await close();
}

async function fromAFarCountry() {
  openGround({ ...SKY.gold, place: 'highland' }, { mood: 'land', width: 160, path: 0.9, trees: [[-9, -5.8, 'veg:cedar:2'], [30, -5.8, 'olive']], town: 26 }); new Actor('templefront:4', P2() ? 15 : 18, -12, { scale: 0.42 }); const guests = people((P2() ? [['stranger', 2, -1, 'plum'], ['cushite', 0.6, -1.3, 'sun']] : [['stranger', 2, -1, 'plum'], ['cushite', 0.6, -1.3, 'sun'], ['woman', -0.8, -1, 'teal'], ['stranger', -2.2, -1.4, 'ochre']]), { sp: 1.6 }), camel = new Beast('camel', -4.4, -1.8, { sp: 1.6 }); await arrive(10.4, '走到遠方來的人中間'); guests.forEach((person, index) => bg(walkTo(person, 11.4 - index * 1.4, person.p.z))); bg(camel.go(5));
  await tell(32, 35, { '不屬你民以色列的': () => { callOut(guests[0], '外邦人', 2.4); play('step'); }, '向這殿禱告': () => { guests.forEach(person => person.face('pray')); play('harp'); }, '天下萬民都認識': () => { const light = heaven(10.4, { rest: 0.4, width: 0.8 }); light.pulse(2.8); play('light'); }, '與仇敵爭戰': 'drum', '使他們得勝': 'horn' }, { endHold: 0.6 }); await close(0.9);
  // 被擄到遠地的人，朝著殿的方向開窗禱告
  const far = await changeScene(() => { home({}, { centre: 10.8, family: false, table: false, lamps: [5.6] }); bg(tweenEnv({ hemiI: 0.46, keyI: 0.42 }, 0.1)); setMood('grief'); const person = people([['elder', 11, -1.2, 'ash']])[0], child = people([['boy', 9.6, -1, 'sack', 0.74]])[0]; person.face('sit'); child.face('sit'); return { person, child, light: heaven(11, { rest: 0.12 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(36, 39, { '沒有不犯罪的人': 'low', '擄到或遠或近之地': 'wind', '回心轉意': () => { far.person.face('bow'); play('heart'); }, '我們有罪了': () => { weep(far.person, 5); play('flute'); }, '向自己的地': () => { far.person.face('pray'); far.child.face('pray'); far.light.pulse(1.8); play('breath'); }, '赦免他們的過犯': () => { far.light.pulse(3); bg(tweenEnv({ hemiI: 0.8, keyI: 0.8 }, 3)); setMood('rest'); play('light'); play('harp'); } }, { endHold: 2.8 }); await close();
}

async function eyesAndEars() {
  templeCourt({ ...SKY.night, stars: 1 }, { stage: 4, centre: 12, pillars: true, mood: 'still' }); const king = cast('所羅門', 10.4, { z: -1, face: 'pray' }), light = heaven(10.4, { rest: 0.4, width: 0.8 }), city = lights(120); for (let i = 0; i < 70; i++) dot(city, 10.4 + (R() - 0.5) * (P2() ? 10 : 22), 1 + R() * 1.4, -5.6, { colour: '#ffcf80', size: 0.18 + R() * 0.1, delay: R() * 2 }); await arrive(9.4, '走到所羅門身邊');
  await tell(40, 42, { '睜眼看，側耳聽': () => { king.named(2.4); light.pulse(2.6); play('light'); play('star'); }, '同入安息之所': () => { glimpse('covenantark', 10.4, pictureHeight() + 0.2, { size: 2.2, seconds: 5 }); play('harp'); }, '願你的聖民蒙福歡樂': () => { petals(10.4, 40); play('chime'); }, '大衛所施的慈愛': () => { light.pulse(3); play('heart'); } }, { endHold: 3.6 }); await close(1.8);
}

export const SCENES = [heHasFulfilled, onTheBronzeStage, whenTheyPray, fromAFarCountry, eyesAndEars];
