# How to write story.js

A story is a list of **shots**. A shot plays one or more voice lines. Inside a shot are **views**, and each view is one camera angle.

```js
export default ({ b, word, lerp, io, cl }) => ({
  title: ['FIRST ROW', 'SECOND ROW'],      // big words over the hook
  gold: /juan|nanay/i,                     // caption words that turn gold
  labels: { sign: 'HULAAN MO!' },          // words painted on sets
  hook: [ /* shots before the story */ ],
  mask: s => s.replace(/badword/ig, 'b*dword'),   // optional: stars in the captions only
  shots: [
    { k: ['n1'], pre: .1, post: .3, v: (T, W) => [
      [0,                { set: 'road', cam: [...], ch: t => [...] }],
      [W('n1', 'kotse'), b({ set: 'pop', cam: [...] })]
    ]}
  ]
});
```

- `k`: the voice lines, in order. `pre` and `post` are seconds of silence before and after.
- `W('n1', 'kotse')`: the moment the word is said. `W('n1', 'ng', 1)` is the second "ng".
- `T('n1', 0.5)`: halfway through the line. `T('n1', 1)` is its end.
- `b({...})`: marks the view as b-roll and adds a whoosh.
- `word('BOOM!', 'RED')`: a full-screen comic word. Colours: `RED`, `PURPLE`, `GOLD`, `GREY`.

## The camera

```js
cam: [[x, y, z], [x, y, z], [x, y, z], [x, y, z], 32]
//     from       to         look from  look to    lens
```

The camera glides from the first point to the second while looking from the third to the fourth. x is right, y is up, z is towards you. An adult is about 2.1 tall and the face is near y 1.7. A smaller lens number zooms in.

| Shot | Good start |
|---|---|
| One person | `[[-.3, 1.55, 4.8], [-.1, 1.55, 3.8], [0, 1.4, 0], [0, 1.42, 0], 31]` |
| Two people | `[[-1, 1.6, 6.4], [-.5, 1.6, 5.6], [0, 1.25, 0], [0, 1.25, 0], 32]` |
| Walking on the road | `[[-1.2, 1.7, 8.6], [-.4, 1.6, 7], [0, 1.2, .8], [0, 1.25, .8], 32]` |

## The people

```js
ch: t => [['juan', [[0, 'Walk'], [.9, 'Startled']], x, y, z, turn]]
```

`t` is seconds since the view started. The list says which move starts when. Add a third number for speed: `[0, 'Walk', .5]`. A negative start begins in the middle of a move. `turn` is in radians: `.5` faces a little to the right, `-.5` to the left.

- Whoever has the line moves their mouth. To make someone else say it, add `talk: 'juan'`.
- Two of the same person: `'juan#2'`. A ghost with a halo: `'juan#soul'`.

## Extras for a view

| Option | What it does |
|---|---|
| `sfx: [[0, 'ting', .8]]` | Sound: seconds after the cut, name, loudness |
| `shake: .05` | Camera shake, or `t => t > .8 ? .1 : 0` |
| `angry: 'nanay'` | The face slowly turns red |
| `bed: 'crowd'` | Background sound, when it is not the set's own |
| `mute: 0` | Turns off footsteps and other move sounds |
| `party: 1` | Confetti in the stadium |
| `pick: 0` | Which card grows on the `board` set (`0` or `1`) |
| `podium: false` | Hides the podium in `heaven` |
| `crack: .6` | The heart in `pop` breaks after this many seconds |
| `jeep: t => ({ x: t * 3 })` | A jeepney. Also `z`, `ry`, `rz`, `hit` |
| `follow: t => t * 3` | The camera travels along, for example with the jeepney |
| `chair: t => ({ p: [0, 0, 0] })` | A monoblock chair. `ask: 1` adds question marks |
| `fridge: t => ({ p: [0, 5 - t * 4, 0], rz: t })` | A refrigerator. `door` opens it |
| `gas: { p: [0, .8, -.3], len: 1 }` | A green cloud |
| `fruit: t => [['ubas', { p: [0, 0, 2] }]]` | Props from the list in CAST-SETS-SOUNDS.md. `s` is size, `r` is turn. For fruit, `n: 7` makes a tray with 7 left, and `h` puts it on a stool that high |
| `badge: t => '3'` | A big number or word at the top. It jumps when it changes |
| `cry: 'juan'` | Fountains of tears. A list works too: `cry: ['juan', 'hapon']` |
| `hold: { juan: ['telepono', [0, -.1, .03], [0, 1.2, 0]] }` | A prop in the left hand: name, place, turn |
| `dim: t => 1` | Night |
| `door: t => [1, 1.5]` | On the `ward` set: how much of the door is drawn (0 to 1), and its size |
| `hit: .4` | On the `ward` set: when someone runs into the board |
| `dust: [.5, [0, 0, 0]]` | A puff of dust: when and where |

## Action: guns, booms, weather and music

The sound, the flash, the recoil and the camera shake come by themselves.

| Option | What it does |
|---|---|
| `putok: { rubi: [.1, .5] }` | Single shots at these seconds. `{ a: 0, b: 1.5 }` fires a burst. The gun is the one in `hold` |
| `sabog: [[.5, [x, y, z], 1.3]]` | An explosion: when, where, how big. A `1` at the end makes it a water blast |
| `bala: [{ mula: [..], papunta: [..], a: 0, b: 1, n: 14, kalat: [1, 1], tama: 'kahoy' }]` | Bullet streaks from one place to another. They hit wood (`kahoy`), water (`tubig`), stone (`bato`) or nothing (`''`) |
| `musika: ['digmabed', 1]` | Music that goes on through the next views, until another one starts. `null` stops it |
| `ulan: 1`, `kidlat: [.5]` | Rain, and lightning at these seconds. Add the sound `kulog` yourself |
| `guhit: 1` | Speed lines |
| `sakit: t => ...` | Red edges, when someone is hurt |
| `teleskopyo: 1` | The view through a scope |
| `plaka: { a: .2, tx: ['NAME', 'who it is'], y: 1290 }` | A name bar |
| `tono: 'digma'` | A warmer, stronger picture |
| `uga: 3` | More recoil shake |

Guns sit in the hands with ready-made places. Import them at the top of the story:

```js
import { GUN, GUNLAKAD, GUNTAGO, GUNLIKOD } from '/studio/props9.js';   // aiming, walking, ducking, on the back
hold: { rubi: ['m16', ...GUN] }
```

`hold` can also be a function of time, `t => t < .5 ? [...] : [...]`, for example when a rifle drops. `cam` can be a function too: `t => [[eye], [look], fov]`.

Give booms room: leave `post: .8` or more after a line, so the action plays without the voice.

## A version with bleeps

Put `"bleep": ["word"]` in `lines.json`. Words that start with it are covered by a beep in a second file, `NAME-clean.mp4`. The first file keeps the voice as it is.

## A better voice take

In `lines.json`, a passage can have:

- `take: 2` uses take number 2. The first is 0.
- `lock: true` keeps that take, so running the voice again costs no credits for it.
- `tempo: 1.08` speaks 8% faster without changing the pitch.

Every take uses ElevenLabs credits. When the credits are gone, `tools/voice.py NAME --draft` still makes a silent version, so you can draw the storyboard first.

## A voice made on the ElevenLabs website

Use this when the API refuses the voice, for example on a free plan.

1. `python3 tools/import_voice.py NAME --text` prints the text to paste into the website.
2. Download the MP3, then run `python3 tools/import_voice.py NAME voice.mp3`. It finds the time of every word, checks that the whole script is there, and makes the voice files without using credits.

## If something is wrong

The tools name the mistake: a word that is not in the line, a move or sound that does not exist, or a view shorter than 0.25 seconds.
