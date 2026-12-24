# 歷代志下：尋求我的面

走進歷代志下的像素體驗遊戲（HD-2D 風格）。你是一位旅人，看所羅門建造耶和華的殿，雲充滿了殿；又走過猶大一代一代的王，看見誰自卑、禱告、尋求上帝的面，最後殿門前的燈熄了，波斯王古列卻說可以上去。經文會隨著畫面逐句亮起。

**開始玩：https://goodlife-techmj.github.io/2-chronicles/**

![遊戲畫面](cover.jpg)

所有書卷：[聖經目錄](https://goodlife-techmj.github.io/bible/)
前面幾卷：[創世記](https://goodlife-techmj.github.io/genesis/)、[出埃及記](https://goodlife-techmj.github.io/exodus/)、[利未記](https://goodlife-techmj.github.io/leviticus/)、[民數記](https://goodlife-techmj.github.io/numbers/)、[申命記](https://goodlife-techmj.github.io/deuteronomy/)、[約書亞記](https://goodlife-techmj.github.io/joshua/)、[士師記](https://goodlife-techmj.github.io/judges/)、[路得記](https://goodlife-techmj.github.io/ruth/)、[撒母耳記上](https://goodlife-techmj.github.io/1-samuel/)、[撒母耳記下](https://goodlife-techmj.github.io/2-samuel/)、[列王紀上](https://goodlife-techmj.github.io/1-kings/)、[列王紀下](https://goodlife-techmj.github.io/2-kings/)、[歷代志上](https://goodlife-techmj.github.io/1-chronicles/)

## 操作

- 手機：在畫面上拖曳
- 電腦：方向鍵或 WASD
- 進度存在自己的瀏覽器裡

## 章節

全卷 36 章、822 節都走得到。

- 第一章「求智慧」
- 第二章「預備木料」
- 第三章「摩利亞山」
- 第四章「銅海金燈」
- 第五章「雲充滿了殿」
- 第六章「向天舉手」
- 第七章「尋求我的面」
- 第八章「二十年」
- 第九章「示巴女王」
- 第十章「第三日再來」
- 第十一章「不可爭戰」
- 第十二章「銅盾牌」
- 第十三章「站在山上」
- 第十四章「仰賴你」
- 第十五章「就必尋見」
- 第十六章「遍察全地」
- 第十七章「走遍各城」
- 第十八章「我就說甚麼」
- 第十九章「設立審判官」
- 第二十章「唱歌走在前」
- 第二十一章「燈光不滅」
- 第二十二章「藏在殿裡」
- 第二十三章「第七年」
- 第二十四章「一個櫃子」
- 第二十五章「更多的賜給你」
- 第二十六章「他就亨通」
- 第二十七章「行正道」
- 第二十八章「放他們回去」
- 第二十九章「開了殿門」
- 第三十章「寫信給各地」
- 第三十一章「積成堆壘」
- 第三十二章「更大的同在」
- 第三十三章「歸回」
- 第三十四章「得了律法書」
- 第三十五章「這樣的逾越節」
- 第三十六章「可以上去」

## 帶學生讀之前

第十八、二十、二十五章的戰爭，第二十一到二十四章王室和撒迦利亞被殺，第二十八、三十三章焚燒兒女的惡事，第三十六章耶路撒冷被毀，內容比較沉重。經文照原樣呈現，畫面不畫這些場面，這些章開始前也會先提醒。請老師先看過，再決定怎麼帶。

## 程式怎麼分

- `js/engine.js`、`world.js`、`hero.js`：畫面、地形、旅人
- `js/kit.js`、`stagecraft.js`、`troupe.js`、`actors.js`、`narrate.js`、`deeds.js`、`visions.js`、`handy.js`：各章共用的舞台零件和說書方式
- `js/temple.js`：殿的院子、聖所、至聖所、銅海和十個燈臺
- `js/veil.js`：藍色、紫色、朱紅色線織的幔子，十分之一堆起來的穀子，城樓上的機器
- `js/choir.js`：彈琴唱歌的人和吹號的人
- `js/citadel.js`：香柏木的王宮、平頂、城門樓
- `js/shiloh.js`、`philistia.js`、`kingdom.js`、`elah.js`、`wild.js`：約櫃、牛車、人群、巨人、曠野和山洞
- `js/art.js`、`scenery.js`、`props.js`、`wares.js`、`relics.js`、`regalia.js`、`cast.js`、`places.js`：像素圖、器物、人物、地方
- `js/scriptureNN.js`、`js/chNN.js`：每一章的經文和劇本

## 在自己的電腦上執行

不需要安裝或編譯，用任何靜態網頁伺服器打開這個資料夾就可以，例如：

```
python3 -m http.server 8000
```

再用瀏覽器開啟 http://localhost:8000

## 出處與授權

- 經文：FHL和合本，取自[信望愛站](https://bible.fhl.net/index.html)
- 3D 程式庫：[three.js](https://threejs.org/)（MIT）
- 字型：俐方體 11 號（Cubic 11）、思源宋體（Noto Serif CJK TC，SIL OFL 1.1）

授權全文放在 `licenses/`。
