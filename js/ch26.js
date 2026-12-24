// 歷代志下第二十六章：烏西雅尋求上帝就亨通；心高氣傲就跌倒
import { Actor, Beast, P2, bg, flash, glint, later, men, people, petals, play, setMood, tally, tween } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { callOut, cast, heaven, holding } from './actors.js';
import { wheatRows } from './land.js';
import { openGround } from './kingdom.js';
import { shoot } from './elah.js';
import { goldenHall } from './temple.js';
import { army, troopSize } from './battle.js';

async function heLovedTheSoil() {
  // 高原上的望樓、井、葡萄園和牲畜
  openGround({ ...SKY.harvest, place: 'goodland' }, { mood: 'land', width: 170, path: 0.9, grass: 600, trees: [[-9, -5.8, 'olive'], [45, -5.8, 'olive']] }); const king = cast('亞撒利雅', 7.6, { z: -0.9, label: '烏西雅', speed: 1.9 }); new Actor('gatetower', 15, -4.6, { scale: 0.6 }); [23.4, 29].forEach(x => new Actor('wallvine', x, -3.2, { scale: 0.86 })); const well = new Actor('wellmouth:open', 18.6, -1.6, { scale: 0.7 }), farmers = people([['reaper', 25, -1.2, 'ochre'], ['father', 30.6, -1.2, 'moss'], ['mother', 33, -1.2, 'rose']]); void well; farmers.forEach(person => person.face('dig')); wheatRows(34, 42, { z: -2.8, rows: 2, scale: 0.7 }); [[20.6, 'ox'], [22, 'sheep'], [36, 'cowfat'], [38, 'sheepb'], [39.4, 'sheep']].forEach(([x, kind], index) => new Beast(kind, x, -1 - index % 2 * 0.6, { flip: index % 2 === 0 })); await setOut(-3.6);
  await walkAndListen([
    [5.4, '走到烏西雅身邊', 1, 5, { '那時他年十六歲': () => { king.named(2.6); play('horn'); }, '定意尋求　神': () => { king.face('pray'); const light = heaven(king.p.x, { rest: 0.4 }); light.pulse(2.8); play('light'); }, '神就使他亨通': 'harp' }],
    [18, '跟著他看城樓和井', 6, 9, { '拆毀了迦特城': () => { bg(walkTo(king, 20.4, -0.9)); play('step'); }, '傳到埃及': 'chime', '建築城樓': () => { glint(15, 5, -4, '#ffe8b0', 20); play('thud'); } }],
    [30, '走到葡萄園和田裡', 10, 10, { '建築望樓': () => { bg(walkTo(king, 32, -0.9)); play('step'); }, '挖了許多井': 'splash', '修理葡萄園的人': () => farmers.forEach(person => person.face('down')), '他喜悅農事': () => { king.face('dig'); play('harp'); petals(31, 30); } }],
  ]); await close();
}

async function enginesOnTheTowers() {
  openGround({ ...SKY.noon, place: 'salem' }, { mood: 'war', width: 130, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']] }); const machines = (P2() ? [8.4, 13.4] : [4.6, 11.4, 18.2]).map((x, index) => { new Actor('courtwall', x, -3 - index * 0.02, { y: 0.72, sink: 0, shadow: false, scale: 0.56 }); return new Actor('engine', x, -2.4, { y: 2.9, scale: 0.6, sink: 0, shadow: false }); }), king = cast('亞撒利雅', P2() ? 10.8 : 9.4, { z: -0.9, label: '烏西雅' }), men = army('israel', troopSize(3, 6), P2() ? 12 : 12.4, { spacing: 1.1, z: -0.9 }); men.forEach(person => person.face('down')); await arrive(10.4, '走到耶路撒冷的城樓下');
  await tell(11, 13, { '烏西雅又有軍兵': () => { king.named(2.4); play('drum'); }, '共有二千六百人': () => bg(tally('勇士', 0, 2600, '人', 1.2)), '三十萬七千五百人': () => { bg(tally('軍兵', 0, 307500, '人', 1.6)); play('horn'); } });
  await tell(14, 15, { '甩石的機弦': () => { const row = pictureRow(['bigshield', 'spear', 'bronzehelm', 'sling'], 10.4, pictureHeight() + 0.8, { size: P2() ? 1.1 : 1.4 }); row.show(); later(4.4, () => row.hide()); play('clang'); }, '射箭發石': () => { machines.forEach((machine, index) => later(index * 0.5, () => { play('creak'); play('wind'); bg(tween(0.5, t => { machine.mesh.rotation.z = Math.sin(t * Math.PI) * 0.1; })); shoot(machine.p.x + 1.6, 4.6, machine.p.x + 16, -2, { seconds: 1.4, high: 4 }); })); }, '非常的幫助': () => { const light = heaven(king.p.x, { rest: 0.4 }); light.pulse(2.8); play('light'); play('harp'); } }, { endHold: 2.8 }); await close();
}

async function theIncenseAltar() {
  goldenHall({ centre: 10.4, mood: 'hold' }); const king = cast('亞撒利雅', 8.6, { z: -1.4, label: '烏西雅', garb: 'purple' }), priests = people((P2() ? [['zadok', 12.8, -1, 'linen'], ['priest', 14, -1.3, 'linen']] : [['zadok', 13, -1, 'linen'], ['priest', 14.2, -1.4, 'linen'], ['priestb', 15.4, -1, 'linen'], ['priest', 16.6, -1.4, 'linen']]), { sp: 2 }), censer = holding(king, 'goldvessel', { dx: 0.4, dy: 0.6, scale: 0.34 }); priests.forEach(person => person.face('side', true)); void censer; await arrive(10.4, '走進聖所');
  await tell(16, 18, { '心高氣傲': () => { king.named(2.4); play('low'); }, '在香壇上燒香': () => { bg(walkTo(king, 9.4, -1.6)); play('step'); }, '勇敢的祭司八十人': () => { priests.forEach((person, index) => bg(walkTo(person, 11.6 + index * 1.1, person.p.z, true))); bg(tally('祭司', 0, 80, '人', 1)); play('step'); }, '你出聖殿吧': () => { callOut(priests[0], '亞撒利雅', 2.4); play('horn'); } });
  await tell(19, 20, { '烏西雅就發怒': () => { king.face('side'); play('thunder'); }, '忽然發出': () => { flash.white = 0.4; bg(tween(0.8, t => { flash.white = 0.4 * (1 - t); })); king.wear?.('ash'); king.face('glum'); setMood('silent'); play('breath'); }, '急速出去': () => { bg(walkTo(king, -12, -1.2, true)); play('step'); setMood('grief'); } }, { endHold: 0.6 }); await close(0.9);
  const house = await changeScene(() => { openGround({ ...SKY.dusk, place: 'salem' }, { mood: 'grief', trees: [[-7, -5.6, 'cypress'], [27, -5.8, 'cypress']], town: 22 }); new Actor('house:3', 13, -3.6, { scale: 1 }); return { king: cast('亞撒利雅', 11, { z: -1.2, label: '烏西雅', garb: 'ash', face: 'sit' }), son: cast('約坦', 15.6, { z: -0.9, flip: true }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(21, 23, { '住在別的宮裡': () => { play('flute'); }, '兒子約坦': () => { house.son.named(2.4); }, '先知以賽亞所記': () => { glimpse('bookroll', 10.4, pictureHeight(), { size: 1.6, seconds: 4 }); play('scribble'); }, '與他列祖同睡': 'low' }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [heLovedTheSoil, enginesOnTheTowers, theIncenseAltar];
