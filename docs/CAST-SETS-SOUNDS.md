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

Add `#2` to an id for a second copy of the same person, such as `opisyal#2`.

`narr` in `lines.json` is the narrator, who is never on screen.

## Moves

- **Calm:** Idle, Explain, Point, Wave, Mano, Think, Scratch, Peer, Sit, Guard
- **Going somewhere:** Walk, Run, Crouch, Carry, Lift, Throw, Jacks
- **Feelings:** Cheer, Laugh, Taunt, Rage, Shout, Stomp, Droop, Startled, Panic, Clutch, Strain (holding it in), Cry
- **Special:** Suntok (punches), Tawag (phone at the ear), Sakay (riding a bike), Tingkayad (tiptoe)
- **Pointing at one's own body:** TuroTenga (ear), TuroBibig (mouth), TuroMata (eye), TuroKilay (eyebrow), TuroKili (armpit), TuroTiyan (belly)
- **Trouble:** Slip, Fall, Hang, Float, Fart, HatPop (only for a character with a hat)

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

## Sounds

- **Comedy:** bonk, pop, plop, poof, bleep, buzz, fart, fart2, whistle, eek, ghost
- **Hits:** thud, crash, snap, bush, skid, rattle, saw, creak
- **Shine:** ting, shing, chime, heaven, fanfare, sting
- **People:** crowd, cheer, scuff, step1, step2
- **Other:** whoosh, tick, heart, horn, engine
- **Background beds:** ambience, city, magicbed, hellbed

Your own sounds, added with `tools/add_sounds.py`, work by name too. They play so that their hit lands on the time you give. The names and lengths are in `my-sounds/sounds.json`.

All built-in sounds are made with maths, so nothing is borrowed from a sound library. `tools/make_sounds.py` has recipes you can copy.
