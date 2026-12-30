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

`narr` in `lines.json` is the narrator, who is never on screen.

## Moves

- **Calm:** Idle, Explain, Point, Wave, Mano, Think, Scratch, Peer, Sit, Guard
- **Going somewhere:** Walk, Run, Crouch, Carry, Lift, Throw, Jacks
- **Feelings:** Cheer, Laugh, Taunt, Rage, Shout, Stomp, Droop, Startled, Panic, Clutch, Strain (holding it in), Cry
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
| `heaven`, `hell` | Gates of heaven, door of hell |
| `pop` | Beating heart on a comic burst |
| `shout` | One big word. Use `word()` |
| `dark` | Almost black, for the inside of something |

Props: `jeep` (`labels.jeep` changes its two signs), `chair`, `fridge`, `gas`, `dust`, and the `fruit` list: `mansanas`, `ubas`, `pinya` (one fruit or a tray of ten), `susi` (golden key), `bangko` (bench), `hilo` (stars around a dizzy head).

## Sounds

- **Comedy:** bonk, pop, plop, poof, bleep, buzz, fart, fart2, whistle, eek, ghost
- **Hits:** thud, crash, snap, bush, skid, rattle, saw, creak
- **Shine:** ting, shing, chime, heaven, fanfare, sting
- **People:** crowd, cheer, scuff, step1, step2
- **Other:** whoosh, tick, heart, horn, engine
- **Background beds:** ambience, city, magicbed, hellbed

Your own sounds, added with `tools/add_sounds.py`, work by name too. They play so that their hit lands on the time you give. The names and lengths are in `my-sounds/sounds.json`.

All built-in sounds are made with maths, so nothing is borrowed from a sound library. `tools/make_sounds.py` has recipes you can copy.
