// 歷代志下第二十九章：希西家開了殿的門
import { Actor, Beast, P2, R, bg, dustUp, fly, glint, later, people, petals, play, setMood, tally, tween, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven, holding, sparkle } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { goldenHall, templeCourt } from './temple.js';
import { nameWall, roll } from './names.js';
import { singers } from './choir.js';

async function openedTheDoors() {
  templeCourt(SKY.mist, { stage: 4, centre: 11.6, pillars: true, mood: 'hold' }); const door = new Actor('shutdoor', 11.6, -5.2, { scale: 0.62, shadow: false }), king = cast('希西家', 9.6, { z: -1.2, face: 'up' }), levites = people((P2() ? [['levite', 7, -0.9, 'linen'], ['priest', 14.4, -0.9, 'linen']] : [['levite', 5.4, -0.9, 'linen'], ['priest', 6.8, -1.3, 'linen'], ['leviteb', 14, -0.9, 'linen'], ['priestb', 15.4, -1.3, 'linen']])), light = heaven(11.6, { rest: 0.01, z: -5, width: 1 }); levites.forEach(person => person.face('up')); await arrive(10.4, '走到鎖起來的殿門前');
  await tell(1, 3, { '年二十五歲': () => { king.named(2.4); play('horn'); }, '開了耶和華殿的門': () => { play('creak'); bg(tween(2, t => { door.u.uBirth.value = Math.max(0.001, 1 - t); })); later(1, () => { light.pulse(3); play('light'); play('harp'); bg(tweenEnv({ ...SKY.dawn }, 4)); }); } });
  await tell(4, 8, { '潔淨自己': 'splash', '離棄他，轉臉': () => { king.face('glum'); play('low'); }, '吹滅燈火': 'wind', '令人驚駭': 'low' });
  await tell(9, 11, { '也被擄掠': 'flute', '立約': () => { king.face('pray'); play('heart'); }, '現在不要懈怠': () => { king.face('down'); play('horn'); levites.forEach(person => { person.face('down'); sparkle(person, '#ffffff', 14, 1.5); }); } }, { endHold: 2.6 }); await close();
}

async function sixteenDays() {
  // 一天一天，把聖所清乾淨，燈又亮起來
  const hall = goldenHall({ centre: 10.4, light: 0.42, furnished: true, mood: 'hold' }); void hall; const heaps = (P2() ? [[7.4, -1.6], [12.8, -1.5]] : [[4.6, -1.5], [7.2, -1.9], [13.4, -1.7], [16.2, -1.5]]).map(([x, z], index) => new Actor('rubble:' + (1 + index % 2), x, z, { scale: 0.56 })), priests = people((P2() ? [['priest', 8.6, -1, 'linen'], ['levite', 11.8, -1, 'linen']] : [['priest', 5.8, -1, 'linen'], ['priestb', 8.4, -1.2, 'linen'], ['levite', 12.2, -1.2, 'linen'], ['leviteb', 15, -1, 'linen']])), names = ['瑪哈', '約珥', '基士', '亞撒利雅', '約亞', '伊甸', '申利', '耶利', '撒迦利雅', '瑪探雅', '耶歇', '示每', '示瑪雅', '烏薛'], wall = nameWall(10.4, names, { tone: 'linen', top: P2() ? 9 : 6.6, bottom: P2() ? 6.8 : 5.4 }); await arrive(10.4, '走進積了灰塵的聖所');
  await tell(12, 15, { ...roll(12, 14, (name, index) => wall.light(index), names), '進去潔淨耶和華的殿': () => { priests.forEach(person => person.face('dig')); play('splash'); } }); wall.clear();
  await tell(16, 17, { '搬到耶和華殿的院內': () => { heaps.forEach((heap, index) => later(index * 0.5, () => { play('thud'); dustUp(heap.p.x, 2, 18); bg(fly(heap, () => [heap.p.x > 10 ? 30 : -10, 2, -1], 1.4, 2).then(() => heap.remove())); })); }, '到外頭汲淪溪邊': 'splash', '到正月十六日': () => { bg(tally('正月', 1, 16, '日', 2.4)); bg(tweenEnv({ hemiI: 0.9, keyI: 1 }, 5)); play('harp'); setMood('light'); } });
  await tell(18, 19, { '都潔淨了；': () => { priests.forEach(person => person.face('up')); play('light'); for (let i = 0; i < 6; i++) later(i * 0.2, () => glint(10.4 + (i - 2.5) * 1.6, 1.8 + R() * 2, -2.6, '#fff0b0', 14)); }, '都在耶和華的壇前': 'chime' }, { endHold: 2.6 }); await close();
}

async function theSongBegan() {
  const court = templeCourt(SKY.morning, { stage: 4, centre: P2() ? 6.6 : 5, pillars: true, mood: 'hold', altar: P2() ? 9 : 9.4, fireOn: false }), king = cast('希西家', P2() ? 11 : 11.4, { z: -0.9, face: 'up' }), choir = singers(P2() ? 13.6 : 16.2, { count: P2() ? 3 : 6, z: -1.5, spacing: P2() ? 1.2 : 1.3 }), horns = people((P2() ? [['priest', 6.8, -1, 'linen']] : [['priest', 5.4, -1, 'linen'], ['priestb', 6.8, -1.3, 'linen']])); horns.forEach(person => holding(person, 'silvertrumpet', { dx: 0.62, dy: 0.86, scale: 0.4 })); await arrive(10.4, '清早，走到殿的院子');
  await tell(20, 24, { '清早起來': () => { king.named(2.4); play('flute'); }, '七隻公牛': () => bg(tally('公牛、公羊、羊羔、公山羊，各', 0, 7, '隻', 1.2)), '按手在其上': 'heart', '為以色列眾人贖罪': () => { king.face('bow'); play('breath'); } });
  await tell(25, 28, { '敲鈸，鼓瑟，彈琴': () => { choir.sing(0.3); play('chime'); }, '拿大衛的樂器': 'harp', '燔祭一獻，就唱讚美': () => { court.flame.to(1, 1); play('fire'); choir.sing(1, 0.8); choir.crash(); play('horn'); later(0.9, () => play('horn')); play('harp'); setMood('light'); }, '會眾都敬拜': () => { petals(11, 60); play('harp'); } });
  await tell(29, 30, { '都俯伏敬拜': () => { [king, ...horns].forEach(person => person.face('bow')); play('breath'); }, '大衛和先見亞薩的詩詞': 'scribble', '歡歡喜喜地頌讚': () => { king.face('up'); choir.sing(1); choir.crash(); const light = heaven(11, { rest: 0.4, width: 1 }); light.pulse(2.8); play('light'); } }, { endHold: 3 }); await close();
}

async function gladly() {
  openGround({ ...SKY.gold, place: 'salem' }, { mood: 'light', width: 150, path: 0.9, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 3 }); const king = cast('希西家', 12.8, { z: -1.1, flip: true }), folk = people((P2() ? [['father', 2, -0.9, 'moss'], ['mother', 0.6, -1.2, 'rose']] : [['father', 2, -0.9, 'moss'], ['mother', 0.6, -1.2, 'rose'], ['elder', -0.8, -0.9, 'wool'], ['youth', -2.2, -1.2, 'sky']]), { sp: 1.8 }), beasts = [['ox', -4], ['sheep', -5.8], ['sheepb', -7]].map(([kind, x]) => new Beast(kind, x, -1.4, { sp: 1.8 })); await arrive(10.4, '走到會眾中間'); folk.forEach((person, index) => bg(walkTo(person, 10.8 - index * 1.3, person.p.z))); beasts.forEach((beast, index) => bg(beast.go(5 - index * 1.6)));
  await tell(31, 33, { '凡甘心樂意的': () => { king.named(2.4); play('harp'); folk.forEach(person => person.face('up')); }, '公牛七十隻': () => bg(tally('公牛', 0, 70, '隻', 1)), '羊羔二百隻': () => bg(tally('羊羔', 0, 200, '隻', 1)), '綿羊三千隻': () => { bg(tally('綿羊', 0, 3000, '隻', 1.2)); play('chime'); } });
  await tell(34, 36, { '利未人幫助他們': () => { const helper = cast('利未人', 14.8, { z: -0.9, flip: true }); helper.appear?.(0.8); helper.named(2.4); play('step'); }, '俱都齊備了': 'chime', '這事辦的甚速': () => { cheer(folk, 10.4, { flowers: 80 }); play('horn'); play('harp'); } }, { endHold: 3.2 }); await close(1.6);
}

export const SCENES = [openedTheDoors, sixteenDays, theSongBegan, gladly];
