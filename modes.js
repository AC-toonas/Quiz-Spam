/* =====================================================================
   WAVE QUIZ - GAME MODES AND SPEEDS
   =====================================================================
   Edit the numbers to tune how each mode feels. Save and refresh the game.

   MODE FIELDS
     name / icon / desc  what the menu shows
     slope               wave modes: how steep the wave moves (1 = 45 degrees)
     iconScale           size of the icon
     hitR                hit radius in pixels (smaller = more forgiving)
     maxSlope            steepest terrain wall the generator will build for this mode
     gapMult             corridor height multiplier (bigger = easier)
     spikeH              height of question-tunnel spikes (fraction of the tunnel)
     swing: true         Swingcopter style (K = pull strength, umax = max swing speed)
     hold: true          (with swing) Ship style: HOLD to rise instead of click to flip. Kdown = sinking strength
     ufo: true           UFO style (jump = hop strength, G = gravity, ucap = max fall speed)
     mini: {...}         the values the 'Mini' size changes. Anything listed here replaces the normal value.
     surface: true       Ball / Spider style (G = gravity, ucap = max fall speed)
   The 'id' values and which style a mode uses (swing / surface / neither) are used by
   the game's code, so keep those as they are.

   SPEED FIELDS
     label, mult (how fast the screen scrolls), coins (reward per right answer),
     gap (corridor height multiplier, faster speeds get a bit more room)
   ===================================================================== */

window.WQ_MODES = {
  modes: [
    { id: 'wave',  name: 'Wave',        icon: '〰️', desc: 'Hold = up, let go = down. Classic 45° wave.',
      slope: 1, iconScale: 1, hitR: 6.5, maxSlope: 0.88, gapMult: 1, spikeH: 0.29, swing: false,
      mini: { desc: 'Mini wave: much steeper (60°), so you zig-zag up and down more.',
              slope: Math.tan(60 * Math.PI / 180), iconScale: 0.72, hitR: 5, maxSlope: 1.45, spikeH: 0.27 } },
    { id: 'swing', name: 'Swingcopter', icon: '🚁', desc: 'Click / tap / Space flips gravity. You swing with momentum, and you can rest on the floor, ceiling and blocks.',
      slope: 0, iconScale: 1, hitR: 6.5, maxSlope: 0.8, gapMult: 1.18, spikeH: 0.22, swing: true, K: 0.0122, umax: 1.1,
      mini: { desc: 'Mini swing: snappier and steeper swings.',
              iconScale: 0.72, hitR: 5, K: 0.018, umax: 1.7, maxSlope: 1.1, spikeH: 0.2 } },
    { id: 'ship',  name: 'Ship',        icon: '🚀', desc: 'HOLD to rise, let go to sink. Glide with momentum; you can rest on the floor, ceiling and blocks.',
      slope: 0, iconScale: 1, hitR: 6.5, maxSlope: 0.8, gapMult: 1.18, spikeH: 0.22, swing: true, hold: true, K: 0.0135, Kdown: 0.0065, umax: 1.05,
      mini: { desc: 'Mini ship: stronger thrust, so it climbs and dives much more steeply.',
              iconScale: 0.72, hitR: 5, K: 0.02, Kdown: 0.011, umax: 1.6, maxSlope: 1.1, spikeH: 0.2 } },
    { id: 'ufo',   name: 'UFO',         icon: '🛸', desc: 'Each click is a hop (like Flappy Bird). You can land on the floor and on top of blocks.',
      slope: 0, iconScale: 1, hitR: 6.5, maxSlope: 0.6, gapMult: 1.25, spikeH: 0.2, ufo: true, jump: 1.2, G: 0.0116, ucap: 1.35,
      mini: { desc: 'Mini UFO: bigger, snappier hops and heavier gravity.',
              iconScale: 0.72, hitR: 5, jump: 1.6, G: 0.0215, ucap: 1.9, maxSlope: 0.9, spikeH: 0.18 } },
    { id: 'ball',  name: 'Ball',        icon: '🔴', desc: 'Click flips gravity — you FALL to the other side. Dodge spikes and blocks!',
      slope: 0, iconScale: 1, hitR: 10, maxSlope: 0.3, gapMult: 1, spikeH: 0.26, swing: false, surface: true, G: 0.03, ucap: 3.2,
      mini: { desc: 'Mini ball: a smaller ball, so it fits through tighter gaps.', iconScale: 0.72, hitR: 7 } },
    { id: 'spider', name: 'Spider',     icon: '🕷️', desc: 'Click to teleport to the other side. Spikes in the way will still kill you on the way through!',
      slope: 0, iconScale: 1, hitR: 10, maxSlope: 0.3, gapMult: 1, spikeH: 0.26, swing: false, surface: true, G: 0.03, ucap: 3.2,
      mini: { desc: 'Mini spider: a smaller spider (still dies to spikes on the way through).', iconScale: 0.72, hitR: 7 } },
  ],
  speeds: [
    { id: 'slow',   label: 'Slow',   mult: 0.6, coins: 5,  gap: 1 },
    { id: 'normal', label: 'Normal', mult: 1,   coins: 10, gap: 1 },
    { id: 'x2',     label: '2×',     mult: 2,   coins: 15, gap: 1.1 },
    { id: 'x4',     label: '4×',     mult: 4,   coins: 20, gap: 1.25 },
  ],
};
