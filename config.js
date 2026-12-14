/* =====================================================================
   WAVE QUIZ - CONFIG
   =====================================================================
   Edit this file, save, and refresh the game.

   ADMIN CODE
     adminCode is the 4-digit code that opens the Admin panel (Settings -> Admin).
     Change it here any time. Set it to "" to turn the admin panel off.
     NOTE: this is a game running in the browser, so anyone who opens the files
     (or "View source") can read this code. It keeps casual players out, but it is
     not real security, so don't reuse a code that protects anything important.
   ===================================================================== */

window.WQ_CONFIG = {

  adminCode: "1234",            // <-- change me! exactly 4 digits, in quotes

  /* Starting values of the Settings screen for players who haven't changed them yet.
     (Once a player changes a setting, their own choice is remembered.)
       difficulty : 0 = Easy, 1 = Normal, 2 = Hard
       spikeAfter : after how many questions even right tunnels get spikes (0 = never)
       customFreq : my-terrain use: 0 off, 1 sometimes, 2 often, 3 only mine
       terrain    : starting terrain difficulty slider stop (0-9, see terrainLevels below) */
  defaultSettings: {
    volume: 70, fastRespawn: false, shake: true, deathFx: true, flash: true, crashText: true,
    attemptText: true, bigText: false, fps: false, hitbox: false, autoPause: true,
    spikeAfter: 8, difficulty: 1, customFreq: 1, terrain: 4,
  },

  /* Difficulty levels (Easy, Normal, Hard, in this order). Times are in SECONDS of play.
       name   : label in Settings
       gap    : [min, max] seconds of plain terrain between questions (smaller = more questions)
       first  : seconds before the very first question
       calm   : seconds of calm corridor between the question appearing and the split
       d0     : starting terrain difficulty 0-1 (higher = narrower, trickier terrain from the start)
       start  : length of the opening straight in pixels (smaller = action starts sooner)   */
  difficulties: [
    { name: 'Easy',   gap: [2.4, 3.8], first: 2.0, calm: 2.0, d0: 0.0,  start: 450 },
    { name: 'Normal', gap: [0.5, 1.1], first: 0.8, calm: 1.0, d0: 0.35, start: 260 },
    { name: 'Hard',   gap: [0.1, 0.5], first: 0.4, calm: 0.6, d0: 0.65, start: 140 },
  ],

  /* questionLead: how many seconds EARLIER the question text appears before the tunnels split (bigger = more time to read) */
  questionLead: 1.6,

  /* TERRAIN DIFFICULTY  (the slider in Settings; this list is the slider's stops, in order)
     Every level can use these fields. Leave a field out to use its default.
       name, desc    what the slider shows
       changing      true = starts at Beginner and slowly climbs to Frustrating while you survive
       obstacles     false = no spikes or boxes at all (shaped corridor only)
       spikes        [min, max] = ONLY spikes, this many per obstacle section, and no boxes
       spikeSecProb  chance (0-1) that a section gets those spikes (default 0.5)
       obsMult       how often spike/box patterns appear (1 = normal)            [wave modes]
       spacing       distance between obstacles (1 = normal, smaller = tighter)
       floaters      share (0-1) of sections that are floating boxes and floating spikes
       needle        share (0-1) of sections that are frame-perfect "needle" sections
       needleWin     the timing window of a needle in pixels (12 = about 2 frames at Normal
                     speed, 8 = about 1.4 frames; smaller = nastier; faster speeds are harder)
       needleSteps   [min, max] turns in a needle section
       tapBuffer     Ball: seconds a too-early click is remembered (default 0.14; small = strict)
       dOffset       makes ALL terrain this much harder (0-1): narrower corridors, trickier shapes */
  terrainLevels: [
    { name: 'Changing',    desc: 'Starts easy and gets harder the longer you survive (Beginner up to Frustrating). Restarts every run.', changing: true },
    { name: 'Auto',        desc: 'Empty terrain: no spikes or boxes at all, just the shaped corridor.', obstacles: false },
    { name: 'Beginner',    desc: 'Gentle terrain. Obstacle sections have only 1-3 spikes, and there are no boxes.', spikes: [1, 3], spikeSecProb: 0.5, dOffset: -0.1 },
    { name: 'Easy',        desc: 'Obstacle sections have 3-5 spikes. Still no boxes.', spikes: [3, 5], spikeSecProb: 0.6, dOffset: -0.05 },
    { name: 'Normal',      desc: 'The standard mix of spikes and boxes.' },
    { name: 'Medium',      desc: 'Slightly more spikes and boxes, a little tighter.', obsMult: 1.5, spacing: 0.9, dOffset: 0.1 },
    { name: 'Hard',        desc: 'Adds floating boxes and floating spikes.', obsMult: 1.7, spacing: 0.85, floaters: 0.25, dOffset: 0.15 },
    { name: 'Frustrating', desc: 'Lots of floating boxes and spikes, packed close together, and much more of everything.', obsMult: 2.4, spacing: 0.72, floaters: 0.45, dOffset: 0.3 },
    { name: 'Grief',       desc: 'Frustrating plus frame-perfect needle sections (tight timing). Good luck.', obsMult: 2.4, spacing: 0.72, floaters: 0.35, needle: 0.3, needleWin: 12, needleSteps: [3, 5], tapBuffer: 0.05, dOffset: 0.4 },
    { name: 'FJ mode',     desc: 'Several frame-perfect sections back to back, with everything else turned up too.', obsMult: 2.6, spacing: 0.66, floaters: 0.35, needle: 0.5, needleWin: 8, needleSteps: [5, 8], tapBuffer: 0.03, dOffset: 0.5 },
  ],

  /* Coins: base reward per answer comes from the speed (modes.js).
     Streak bonus = streakBonus x (streak - 1), capped at streakMax.                       */
  coins: { streakBonus: 2, streakMax: 10 },
};
