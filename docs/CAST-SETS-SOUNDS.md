# Cast, sets and sounds

Run `npm run viewer` to see every character and move.

## Characters

| Id | Who |
|---|---|
| `juan` | Juan, the clever Pinoy |
| `kuya`, `bunso` | Teen son, small child |
| `nanay`, `tatay`, `lola` | Mother, father, grandmother |
| `amerikano`, `hapon`, `pranses` | American, Japanese, French |
| `pedro` | San Pedro at the gates of heaven |
| `magician` | Magician with a hat |
| `hari`, `kawal` | King with a crown, guard with a spear |
| `doktor` | Doctor with a white coat and glasses |
| `nars` | Nurse with a cap |
| `hurado` | Contest judge with a bow tie |
| `juanshorts` | Juan in shorts, for bed scenes |
| `koreyano` | Korean in a pink hoodie |
| `asawa`, `mia`, `ana` | Wife, two young women |
| `anghel` | Angel with wings |
| `pogi`, `pangit` | Very handsome man, very messy man |
| `madre`, `madreking` | Nun, and the same nun with a moustache |
| `sundalo`, `opisyal` | Soldier with a helmet, officer with a cap |
| `tatang` | Forgetful old man |
| `rendon` | Gym man with a headband |
| `manny`, `mannybox` | Man in a blue shirt, and the same man with boxing gloves |
| `magnanakaw` | Thief in a striped shirt and a bonnet |
| `announcer` | The American with a headset |
| `haponsombrero`, `haponslime` | The Japanese with a big hat, and with green slime on his head |
| `juansugat`, `pransessugat` | Juan and the French with plasters and a bump. Juan's shirt is torn |
| `juanfit` | Juan in gym clothes |
| `rubi` | Scout Ranger with a black beret and name tapes |
| `ranger` | Soldier in the same camouflage, with a helmet |
| `rebelde`, `rebelde2`, `rebelde3`, `kumander` | Rebels in dark clothes, and their leader |
| `mangingisda` | Fisherman with a wide hat |

Add `#2` to an id for a second copy of the same person, such as `opisyal#2`.

`narr` in `lines.json` is the narrator, who is never on screen.

## Moves

- **Calm:** Idle, Explain, Point, Wave, Mano, Think, Scratch, Peer, Sit, Guard
- **Going somewhere:** Walk, Run, Crouch, Carry, Lift, Throw, Jacks
- **Feelings:** Cheer, Laugh, Taunt, Rage, Shout, Stomp, Droop, Startled, Panic, Clutch, Strain (holding it in), Cry
- **Special:** Suntok (punches), Tawag (phone at the ear), Sakay (riding a bike), Tingkayad (tiptoe)
- **Pointing at one's own body:** TuroTenga (ear), TuroBibig (mouth), TuroMata (eye), TuroKilay (eyebrow), TuroKili (armpit), TuroTiyan (belly)
- **Trouble:** Slip, Fall, Hang, Float, Fart, HatPop (only for a character with a hat)
- **Action:** Barilin (stand and aim), Luhod (kneel and aim), Tago (duck behind cover), Martsa (walk with a rifle), Sugod (charge), Takas (run away in fear), Bulagta (hit; turn the person with `rx` in `ch` to fall on the back), Saludo (salute), Abot (hand over), Tikin (push a boat with a pole)
- **Sleep:** Tulog

## Sets

| Name | Place |
|---|---|
| `road` | Street in daylight |
| `room` | Bedroom |
| `condo` | Balconies of a tall building, with the street below |
| `forest` | Forest clearing |
| `stadium` | Podium, flags and a crowd |
| `magic` | Magician's stage. `labels.sign` changes the sign |
| `board` | Two rule cards. `labels.cards` changes the words |
| `isla` | Beach with palm trees and a raft |
| `court` | A king's throne in the jungle. The king stands at `0, .62, -2.0` |
| `ospital` | Outside a hospital. `labels.ospital` changes the sign |
| `ward` | Hospital room with a chalkboard and a door drawn on it. See `door` and `hit` in STORYBOARD.md |
| `interbyu` | Hospital interview room. `bukas: t => 1` opens the double door at the back (0 to 1). `labels.loob` and `labels.interbyu` change the two signs |
| `loob` | The padded room behind that door |
| `mukha` | A big empty face. `mukha: { tenga: .3, ilong: -1 }` says when each piece jumps on (`tenga`, `ilong`, `bibig`, `mata`, `kilay`). `-1` is already there, and a piece you leave out stays a question mark |
| `miting` | A table top at night, seen by a mosquito, with a big burning mosquito coil and a matchbox. `sindi: t => 0` puts the coil out |
| `pabahuan` | An outdoor contest ground with a banner. `labels.pabahuan: ['LINE 1', 'LINE 2']` changes the words |
| `lupa` | The ground seen by a fly, with a brief as big as a house |
| `heaven`, `hell` | Gates of heaven, door of hell |
| `pop` | Beating heart on a comic burst |
| `shout` | One big word. Use `word()` |
| `gameshow` | Quiz stage with three desks. `labels.sign`, `labels.prize` and `labels.flags` change it |
| `manonood` | The audience. `mood: 0` quiet, `1` clapping, `2` laughing |
| `mundo` | The Earth with a ray of light going around it. `laps: q => n` counts |
| `isip` | A brain full of ideas |
| `ilaw` | A light switch and a bulb. `on: q => true` turns it on |
| `langitkalsada` | A golden road in the clouds, along x |
| `simbahan` | Inside a church |
| `kampo` | A church with an army camp beside it |
| `japan`, `spain`, `amerika`, `pilipinas` | A street in that country, with its flag |
| `dagat` | The sea with a whole ship. `lubog: q => 1` sinks it (0 to 1) |
| `kubyerta` | On the deck of the ship. `lubog` lets the water rise |
| `dark` | Almost black, for the inside of something |

Props: `jeep` (`labels.jeep` changes its two signs), `chair`, `fridge`, `gas`, `dust`, and the `fruit` list: `mansanas`, `ubas`, `pinya` (one fruit or a tray of ten), `susi` (golden key), `bangko` (bench), `hilo` (stars around a dizzy head).

More for the `fruit` list:

- **Vehicles:** `lambo`, `bemwe`, `pula`, `itim`, `luma` (old and smoking), `bisikleta`, `motor`. They point along x. `go: 1` turns the wheels. Drivers use `Sit` with a turn of `Math.PI / 2`; the list `CAR` in `studio/props3.js` says where to put them. Riders use `Sakay` at `-.18, .22, 0`.
- **Animals:** `bibe` (duck). `sq` from 0 to 1 flattens it, `lakad: 1` makes it waddle, `o` gives each duck its own timing.
- **Things:** `telepono`, `kawali`, `sinturon` (champion belt), `itlog` (two eggs), `tali` (rope around two people), `palda` (a very wide skirt), `bumbilya`, `utak`, `pera`.
- **Home:** `gripo` (faucet; `agos` 0 to 1, `haba` = how far the water falls), `timba` (pail) and `tabo` (dipper; `laman: 0` = empty), `bentilador` (fan), `telebisyon`, `kuryente` (a bolt), `tsinelas` (slipper).
- **More vehicles:** `tricycle` (`yugyog: 1` shakes it) and `bus`, also along x.
- **Robot:** `robot`. `lakad: 1` walks, `huli: 1` grabs, `galit: 1` gives red eyes, `patay: 1` switches it off.
- **Elephant:** `elepante`. `upo` from 0 to 1 makes it sit, `iling: 1` shakes its head, `gulat: 1` shocks it, `luha: 1` makes it cry, `antok: 1` closes its eyes.
- **Table and drinks:** `mesa` (`ilan: 5` shows five bottles), `bote`, `baso`, `balde` (a bucket of green slime).
- **More things:** `sako` (a sack of loot), `salbabida` (a lifebuoy).
- **Mosquitoes:** `lamok` (one with a face: `usap: 1` talks, `taas: 1` hand up, `takot: 1` scared, `tapang: 1` headband and cape, `upo: 1` sits, `sunog` from 0 to 1 burns it, `patay: 1`, `kaluluwa: 1` halo, `kulay` is the shirt), `kuyog` (a swarm: `dami` is how many, up to 70, `lawak` is how wide).
- **Flies:** `bangaw` (one with a face: `ilong: 1` holds its nose, `usap: 1` talks, `kulay` is the shirt), `langawan` (a swarm: `dami`, `lawak`, and `upo: 1` lets some of them sit).
- **Contest things:** `brief-hapon`, `brief-kano`, `brief-pinoy`, `sampayan` (the three on a clothesline), `lente` (magnifying glass, `mata: 1` shows a huge eye in it).
- **Night things:** `katol` (mosquito coil, `sindi: 1` burns), `gamot` (medicine bottle).
- **More effects:** `suka` (green slime from a mouth), `tilamsik` (a splash, `t` is the seconds since it started).
- **Effects:** `kislap` (sparkles), `puso` (hearts), `amoy` (smell lines, `kulay` is the colour), `langaw` (flies).
- **Healthy things:** `gulay` (vegetables), `prutasan` (fruit pile), `yosi` (cigarette), `bawal` (a "not allowed" sign), `barbel`.
- **Weapons:** `m16`, `m203`, `ak`, `mgun` (on a tripod), `kalibre45`. The grip is at 0, 0, 0 and the barrel points along +z.
- **Battle things:** `balon` (one huge bullet in flight), `granada`, `basyo`, `basyo5`, `basyo60` (empty shells), `mina` (land mine), `radyo` (field radio), `hukbo` (a crowd of up to 60 rebels: `dami` how many, `lakad: 1` walks, `putok: 1` shoots, `burol` how steep the hill is).
- **Story things:** `sobre` (pay envelope), `medalya` (medal), `watawat` (Philippine flag), `pulangwatawat` (red flag), `kawayan` (bamboo pole), `kalendaryo` (`ilan` days, `araw` crossed out), `relos` (clock, `oras: 2.5` is 2:30), `bangka` (boat along x: `makina: 1` engine, `ilaw: 1` torch, `alog` rocking).

## Sets for an action story

These sets take `oras: 'araw' | 'hapon' | 'gabi' | 'bagyo' | 'umaga'` (day, sunset, night, storm, morning).

| Name | Place and options |
|---|---|
| `pantalan` | A pier with cover, huts, a police post and a hill. The person behind the cover stands at `0, 0, 2.35` and turns by `Math.PI`. `giba` makes a hut fall, `kalampag` shakes the post, `takip: false` removes the cover |
| `baryo` | A village home. `bagyo` is the wind, `bubong` tears a roof off |
| `ilog` | A bamboo bridge over a river. `baha` floods it, `bali` breaks the bridge |
| `daan` | A mountain road. `guho` is the seconds since the slope gave way |
| `laot` | Open sea. `isla: [x, z, size]` adds an island, `alon` makes bigger waves |
| `parangal` | A stage for a medal, with `party: 1` |
| `aksyon` | A studio for close-ups. `kulay`: `apoy`, `asul`, `pula`, `ginto`, `berde` |
| `kusina` | A kitchen. People stand behind the table at `x` -1, 0, 1 and `z` -.45. The table top is at `y` .84. `mesa: 0` hides the table |
| `banyo` | A bathroom. Stand at 0, 0, -.30 under the shower. `tubig: q => 0..1` is how strong the water is. `tuyo: 1` makes it dry, with one drop |
| `laban` | Blue against yellow, with a white crack between them. `panig: -1` or `1` darkens the other side |
| `mapa` | A 3D map made from real terrain (see below) |
| `burol` | A funny wake |

### The 3D map

The map shows the north-east corner of Mindanao. `LL(longitude, latitude)` gives the place on the map, and `TAAS` gives the height there. Both come into your story function.

```js
{ set: 'mapa', cam: [...], mapa: {
  ruta: [{ p: [[125.93, 9.33], [125.60, 9.70]], k: t => t / 1.2, kulay: '#2f7ff0' }],   // an arrow that draws itself
  pin: [{ p: [125.85, 9.53], tx: 'PANTALAN', a: .5 }],                                  // a pin that drops after .5 s
  tx: [{ p: [125.7, 9.6], tx: 'SURIGAO', s: 1.2 }],                                     // a label
  norte: t => 1, bagyo: t => t / 2 } }                                                  // a province glows, a storm comes in
```

Labels move by themselves so they never leave the picture. The heights come from [Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/), and the borders from [philippines-json-maps](https://github.com/faeldon/philippines-json-maps) (MIT).

## Sounds

- **Comedy:** bonk, pop, plop, poof, bleep, buzz, fart, fart2, whistle, eek, ghost
- **Hits:** thud, crash, snap, bush, skid, rattle, saw, creak
- **Shine:** ting, shing, chime, heaven, fanfare, sting
- **People:** crowd, cheer, scuff, step1, step2
- **Other:** whoosh, tick, heart, horn, engine
- **Guns:** putok1, putok2, putok3, ratrat (burst), ratrat2 (short burst), malayo (far away), ricochet, tama (hits wood), basyo (shells), kasa (bolt), lunsad (launcher), parating (incoming)
- **Booms:** sabog, sabog2, sabogmalayo, wasak (wood breaks), guho (landslide), kulog (thunder), saboy (water)
- **Tension:** bagsak (deep hit), pataas (riser), kabog (heartbeat), radyo
- **Background beds:** ambience, city, magicbed, hellbed, ulanbed (rain), alonbed (waves), motorbed (boat), gabibed (night)
- **Music for `musika`:** digmabed (battle), kababed (suspense), bayanibed (hero)

Your own sounds, added with `tools/add_sounds.py`, work by name too. They play so that their hit lands on the time you give. The names and lengths are in `my-sounds/sounds.json`.

All built-in sounds are made with maths, so nothing is borrowed from a sound library. `tools/make_sounds.py` and `tools/make_war_sounds.py` have recipes you can copy.
