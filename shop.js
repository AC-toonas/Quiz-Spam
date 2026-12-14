/* =====================================================================
   WAVE QUIZ - SHOP ITEMS
   =====================================================================
   Edit this file to change what is for sale. Save it and refresh the game.

   categories  - each group in the shop. The key (iconColor, trailColor, ...) is
                 used by the game, so don't rename the keys; edit what is inside.
   items       - one entry per thing you can buy:
                   id     unique short name inside its category (no spaces)
                   name   what the player sees
                   price  coins (0 = free and owned from the start)
                 plus category-specific fields:
                   iconColor / trailColor : color: "#rrggbb"  (rainbow: true = cycling colours)
                   level                  : hue: 0-360 (sat: 0-1 optional, rainbow: true)
                   crash                  : emoji shown on the tile
                   theme                  : hue, b (button colours) and vars (CSS colours)
                 Trail styles and icon shapes are drawn by the game, so new ids there
                 need code; you can freely change names and prices though.
   custom: true - a special item: once bought it opens a colour picker (or, for icon shape,
                  an image upload / pixel editor). Change its price like any other item.
   order       - the order of the shop tabs.
   defaults    - the item every player has equipped at the start (must be price 0).
   ===================================================================== */

window.WQ_SHOP = {
  categories: {
  iconColor: { label: 'Icon colour', emoji: '🎨', items: [
    { id: 'white',  name: 'White',  price: 0,   color: '#ffffff' },
    { id: 'cyan',   name: 'Cyan',   price: 40,  color: '#34e0ff' },
    { id: 'pink',   name: 'Pink',   price: 40,  color: '#ff6bd6' },
    { id: 'gold',   name: 'Gold',   price: 40,  color: '#ffd166' },
    { id: 'lime',   name: 'Lime',   price: 40,  color: '#b4ff5a' },
    { id: 'red',    name: 'Red',    price: 60,  color: '#ff4d6d' },
    { id: 'purple', name: 'Purple', price: 60,  color: '#b46bff' },
    { id: 'black',  name: 'Shadow', price: 60,  color: '#1a1a24' },
    { id: 'rainbow',name: 'Rainbow',price: 250, color: '#ffffff', rainbow: true },
    { id: 'custom', name: 'Custom colour', price: 1500, custom: true },      // opens a colour picker once bought
  ]},
  trailColor: { label: 'Trail colour', emoji: '🌈', items: [
    { id: 'subject', name: 'Subject colour', price: 0, color: null },
    { id: 'cyan',   name: 'Cyan',   price: 40, color: '#34e0ff' },
    { id: 'pink',   name: 'Pink',   price: 40, color: '#ff6bd6' },
    { id: 'gold',   name: 'Gold',   price: 40, color: '#ffd166' },
    { id: 'lime',   name: 'Lime',   price: 40, color: '#b4ff5a' },
    { id: 'orange', name: 'Orange', price: 50, color: '#ff9f5a' },
    { id: 'red',    name: 'Red',    price: 50, color: '#ff4d6d' },
    { id: 'purple', name: 'Purple', price: 50, color: '#b46bff' },
    { id: 'white',  name: 'White',  price: 60, color: '#ffffff' },
    { id: 'custom', name: 'Custom colour', price: 1200, custom: true },
  ]},
  trailStyle: { label: 'Trail style', emoji: '✨', items: [
    { id: 'solid',   name: 'Solid',   price: 0 },
    { id: 'thick',   name: 'Thick',   price: 80 },
    { id: 'dotted',  name: 'Dotted',  price: 120 },
    { id: 'sparkle', name: 'Sparkle', price: 180 },
    { id: 'rainbow', name: 'Rainbow', price: 220 },
  ]},
  iconShape: { label: 'Icon shape', emoji: '🔷', items: [
    { id: 'dart',     name: 'Dart',     price: 0 },
    { id: 'triangle', name: 'Triangle', price: 60 },
    { id: 'diamond',  name: 'Diamond',  price: 80 },
    { id: 'arrow',    name: 'Arrow',    price: 100 },
    { id: 'rocket',   name: 'Rocket',   price: 150 },
    { id: 'star',     name: 'Star',     price: 200 },
    { id: 'custom',   name: 'Custom icon', price: 3000, custom: true },       // upload an image or draw pixels once bought
  ]},
  crash: { label: 'Crash effect', emoji: '💥', items: [
    { id: 'shatter',   name: 'Shatter',   price: 0,   emoji: '🧩' },
    { id: 'confetti',  name: 'Confetti',  price: 100, emoji: '🎊' },
    { id: 'stars',     name: 'Stars',     price: 140, emoji: '⭐' },
    { id: 'pixels',    name: 'Pixels',    price: 140, emoji: '👾' },
    { id: 'bubbles',   name: 'Bubbles',   price: 160, emoji: '🫧' },
    { id: 'fireworks', name: 'Fireworks', price: 220, emoji: '🎆' },
  ]},
  level: { label: 'Level colour', emoji: '🏔️', items: [
    { id: 'auto',   name: 'Drifting', price: 0,   hue: null },
    { id: 'blue',   name: 'Blue',     price: 60,  hue: 215 },
    { id: 'purple', name: 'Purple',   price: 60,  hue: 275 },
    { id: 'green',  name: 'Green',    price: 80,  hue: 140 },
    { id: 'red',    name: 'Red',      price: 80,  hue: 352 },
    { id: 'orange', name: 'Orange',   price: 80,  hue: 28 },
    { id: 'pink',   name: 'Pink',     price: 80,  hue: 320 },
    { id: 'gold',   name: 'Gold',     price: 100, hue: 45 },
    { id: 'mono',   name: 'Mono',     price: 120, hue: 220, sat: 0.04 },
    { id: 'rainbow',name: 'Rainbow',  price: 250, rainbow: true },
    { id: 'custom', name: 'Custom colour', price: 1500, custom: true },
  ]},
  theme: { label: 'Website theme', emoji: '🖼️', items: [
    { id: 'night',  name: 'Night',  price: 0,   hue: 235, b: ['#5b6bff', '#3b3fd8'], vars: { '--b1': '#5b6bff', '--b2': '#3b3fd8', '--ov': 'rgba(8,6,28,.72)', '--t1': '#34e0ff', '--t2': '#b46bff', '--t3': '#ff6b8b', '--t4': '#ffd166', '--sel': '#ffd166', '--pagebg': '#0b0820' } },
    { id: 'sunset', name: 'Sunset', price: 150, hue: 345, b: ['#ff8a4d', '#d6336c'], vars: { '--b1': '#ff8a4d', '--b2': '#d6336c', '--ov': 'rgba(44,10,26,.75)', '--t1': '#ffd166', '--t2': '#ff8a4d', '--t3': '#ff4d8d', '--t4': '#b46bff', '--sel': '#ffd166', '--pagebg': '#1d0714' } },
    { id: 'ocean',  name: 'Ocean',  price: 150, hue: 195, b: ['#22c3e6', '#0b6fb3'], vars: { '--b1': '#22c3e6', '--b2': '#0b6fb3', '--ov': 'rgba(3,22,38,.75)', '--t1': '#7cf7ff', '--t2': '#34b4ff', '--t3': '#5b8cff', '--t4': '#b4ff5a', '--sel': '#7cf7ff', '--pagebg': '#04141f' } },
    { id: 'forest', name: 'Forest', price: 150, hue: 145, b: ['#3bd16f', '#1d7a45'], vars: { '--b1': '#3bd16f', '--b2': '#1d7a45', '--ov': 'rgba(4,26,14,.75)', '--t1': '#b4ff5a', '--t2': '#4dff91', '--t3': '#34e0c0', '--t4': '#ffd166', '--sel': '#b4ff5a', '--pagebg': '#05160c' } },
    { id: 'candy',  name: 'Candy',  price: 200, hue: 305, b: ['#ff6bd6', '#a35bff'], vars: { '--b1': '#ff6bd6', '--b2': '#a35bff', '--ov': 'rgba(40,8,52,.72)', '--t1': '#ff9be8', '--t2': '#b99bff', '--t3': '#6be6ff', '--t4': '#fff27a', '--sel': '#fff27a', '--pagebg': '#1a0824' } },
    { id: 'mono',   name: 'Mono',   price: 200, hue: 220, sat: 0.05, b: ['#9aa0ad', '#555b69'], vars: { '--b1': '#9aa0ad', '--b2': '#555b69', '--ov': 'rgba(12,12,14,.8)', '--t1': '#ffffff', '--t2': '#c8ccd6', '--t3': '#9aa0ad', '--t4': '#e8e8e8', '--sel': '#ffffff', '--pagebg': '#0d0d10' } },
    { id: 'royal',  name: 'Royal',  price: 250, hue: 45, sat: 0.9, b: ['#f7c948', '#b9770e'], vars: { '--b1': '#f7c948', '--b2': '#b9770e', '--ov': 'rgba(30,20,4,.78)', '--t1': '#fff1a8', '--t2': '#ffd166', '--t3': '#ff9f5a', '--t4': '#ffe9b0', '--sel': '#ffd166', '--pagebg': '#161004' } },
  ]},
},
  order: ['iconColor', 'iconShape', 'trailColor', 'trailStyle', 'crash', 'level', 'theme'],
  defaults: { iconColor: 'white', trailColor: 'subject', trailStyle: 'solid', iconShape: 'dart', crash: 'shatter', level: 'auto', theme: 'night' },
};
