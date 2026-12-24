// 歷代志下第十九章：約沙法設立審判官
import { P2, bg, later, people, play } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, sparkle } from './actors.js';
import { village } from './town.js';
import { openGround } from './kingdom.js';
import { cedarPorch } from './citadel.js';

async function jehuMeetsHim() {
  openGround({ ...SKY.dawn, place: 'salem' }, { mood: 'hold', width: 130, path: 0.9, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 12 }); const king = cast('約沙法', 2, { z: -1, speed: 1.6 }), men = people([['soldier', 0.6, -1.3, 'iron'], ['soldier', -0.6, -1, 'moss']], { sp: 1.6 }), seer = cast('先知耶戶', 13, { z: -0.9, flip: true }); await arrive(10.4, '走到耶路撒冷的城外'); [king, ...men].forEach((person, index) => bg(walkTo(person, 10.4 - index * 1.3, person.p.z)));
  await tell(1, 3, { '平平安安地回': () => { king.named(2.4); play('step'); }, '先見哈拿尼的兒子耶戶': () => { seer.named(2.6); play('chime'); }, '豈當幫助惡人': () => { king.face('glum'); play('low'); }, '你還有善行': () => { king.face('up'); play('harp'); const light = heaven(10.4, { rest: 0.4 }); light.pulse(2.4); }, '立定心意尋求': 'heart' }, { endHold: 2.6 }); await close();
}

async function notForManButForTheLord() {
  // 從別是巴走到以法蓮山地：一座城一位審判官
  village({ ...SKY.noon, place: 'beer' }, { mood: 'city', centre: 13, well: 22 }); const king = cast('約沙法', 9.4, { z: -1 }), judges = people((P2() ? [['judge', 11.4, -1.3, 'plum'], ['elder', 12.8, -1, 'wool']] : [['judge', 11.4, -1.3, 'plum'], ['elder', 12.8, -1, 'wool'], ['judge', 14.2, -1.3, 'sky'], ['chief', 15.6, -1, 'ochre']])), poor = people([['widow', 7.4, -1.2, 'ash'], ['boy', 6.6, -0.9, 'sack', 0.74]]), light = heaven(12.6, { rest: 0.3, width: 0.7 }); void poor; judges.forEach(person => person.face('side', true)); await arrive(10.4, '走到別是巴的城裡');
  await tell(4, 5, { '從別是巴直到': () => { king.named(2.4); play('step'); }, '引導民歸向': 'harp', '設立審判官': () => { judges.forEach((person, index) => later(index * 0.3, () => { sparkle(person, '#ffe2a0', 14, 1.5); play('chime'); })); } });
  await tell(6, 7, { '乃是為耶和華': () => { light.pulse(3); play('light'); judges.forEach(person => person.face('up')); }, '必與你們同在': 'harp', '不偏待人': () => { glimpse('scales', 10.4, pictureHeight() + 0.2, { size: 1.8, seconds: 5 }); play('chime'); }, '也不受賄賂': () => { play('clang'); judges.forEach(person => person.face('bow')); } }, { endHold: 2.8 }); await close();
}

async function actWithCourage() {
  cedarPorch(SKY.gold, { mood: 'hold', throne: null }); const king = cast('約沙法', 10.4, { z: -1.3, face: 'down' }), priest = cast('祭司', 12.4, { z: -1.1, label: '亞瑪利雅', face: 'down' }), chief = cast('長老', 14, { z: -1.4, label: '西巴第雅', face: 'down' }), levites = people((P2() ? [['levite', 8.2, -1.1, 'linen']] : [['levite', 8.2, -1.1, 'linen'], ['leviteb', 6.8, -1.5, 'linen'], ['levite', 5.4, -1.1, 'linen']])); levites.forEach(person => person.face('down')); await arrive(10.4, '走進耶路撒冷審案的地方');
  await tell(8, 10, { '派定人': 'chime', '忠心誠實辦事': () => { king.named(2.4); play('heart'); }, '要警戒他們': 'low', '你們就沒有罪了': 'harp' });
  await tell(11, 11, { '大祭司亞瑪利雅': () => { priest.named(2.4); play('chime'); }, '兒子西巴第雅': () => { chief.named(2.4); play('chime'); }, '有利未人作官長': () => { levites.forEach(person => sparkle(person, '#ffffff', 12, 1.4)); }, '壯膽辦事': () => { [priest, chief, ...levites].forEach(person => person.face('up')); const light = heaven(10.4, { rest: 0.4, width: 0.8 }); light.pulse(2.8); play('horn'); play('harp'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [jehuMeetsHim, notForManButForTheLord, actWithCourage];
