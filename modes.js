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
      slope: 1, iconScale: 1, hitR: 6.5, maxSlope: 0.88, gapMult: 1, spikeH: 0.29, swing: false },
    { id: 'mini',  name: 'Mini Wave',   icon: '📐', desc: 'Hold = up, let go = down, but much steeper (60°): more up and down!',
      slope: Math.tan(60 * Math.PI / 180), iconScale: 0.72, hitR: 5, maxSlope: 1.45, gapMult: 1, spikeH: 0.27, swing: false },
    { id: 'swing', name: 'Swingcopter', icon: '🚁', desc: 'Click / tap / Space flips gravity. You swing with momentum instead of turning instantly.',
      slope: 0, iconScale: 1, hitR: 6.5, maxSlope: 0.8, gapMult: 1.18, spikeH: 0.22, swing: true, K: 0.0122, umax: 1.1 },
    { id: 'ball',  name: 'Ball',        icon: '🔴', desc: 'Click flips gravity — you FALL to the other side. Dodge spikes and blocks!',
      slope: 0, iconScale: 1, hitR: 10, maxSlope: 0.3, gapMult: 1, spikeH: 0.26, swing: false, surface: true, G: 0.03, ucap: 3.2 },
    { id: 'spider', name: 'Spider',     icon: '🕷️', desc: 'Click to TELEPORT instantly to the other side. Dodge spikes and blocks!',
      slope: 0, iconScale: 1, hitR: 10, maxSlope: 0.3, gapMult: 1, spikeH: 0.26, swing: false, surface: true, G: 0.03, ucap: 3.2 },
  ],
  speeds: [
    { id: 'slow',   label: 'Slow',   mult: 0.6, coins: 5,  gap: 1 },
    { id: 'normal', label: 'Normal', mult: 1,   coins: 10, gap: 1 },
    { id: 'x2',     label: '2×',     mult: 2,   coins: 15, gap: 1.1 },
    { id: 'x4',     label: '4×',     mult: 4,   coins: 20, gap: 1.25 },
  ],
};
