---
name: cartoon-reel
description: Turn a short script into a finished vertical 3D cartoon reel with voice over, captions, hook, b-roll, sound effects and an upload folder. Use when the user gives a joke or story script, asks for a cartoon video or reel, wants a new character, set or move for one, or wants captions for one.
---

# Cartoon reel

The user gives a script. You do everything else. Commands run from the repo root; `NAME` is the story's folder.

If the tools do not start, run `npm run setup` once. In a Claude Code cloud session Playwright and its browser are already there, so only `pip install -r requirements.txt` may be needed.

## 1. Script

1. `python3 tools/new.py NAME`, then put the script in `stories/NAME/script.txt` exactly as given. Never fix, cut or add words.
2. If the message has two versions of a script, use the one the user calls the right one.
3. List what the script needs: who speaks, places, props, the punchline.

## 2. Voice

Fill in `lines.json`. Every line has `id`, `who`, `text` (exact script words, shown as captions) and `say` (the same words plus acting directions).

- One narrator voice reads everything, acting each part. Group lines into passages of 2 to 4 so the acting flows, and split passages where the mood changes.
- Directions go in square brackets: `[storyteller, amused]`, `[angry]`, `[whispers]`, `[laughing]`, `[deadpan]`. Put the strongest one on the punchline.
- `say` may spell a number the way it is spoken ("twenty-fourth" for "24th"), but it must have the same number of words.
- Settings that sound funny: `eleven_v4`, stability 0.30, similarity 0.80, style 0.55, speaker boost on. For a calmer read: stability 0.38, style 0.35.
- The hook gets its own line with `"hook": true`. It teases the story and does not give away the ending.

Run `python3 tools/voice.py NAME`. It makes two takes of each passage, checks every word, cuts the lines and makes the lip sync. Use `--draft` first when the pictures are not planned yet, because it costs nothing.

**Credits:** each take costs about one ElevenLabs credit per character. Before a second round of takes, add up what the queued scripts still need. One or two takes each for every script is better than many takes for the first ones. Use `lock` and `tempo` (see `docs/STORYBOARD.md`) to keep a good take.

If the user wants to judge the voice first, send the mp3 and stop there. If you cannot listen yourself, say so, and run `tools/transcribe.py` to confirm the words.

## 3. Pictures

Read `docs/STORYBOARD.md` and `docs/CAST-SETS-SOUNDS.md`, then write `story.js`.

- **Hook, first 3 seconds:** 3 or 4 fast shots with the big title. Show the strangest moment. Hide the answer.
- **B-roll every 3 to 5 seconds:** cut to a picture of the exact words being said, on the word, with a sound. Use `W('line', 'word')` for the time.
- **Places fit the script:** the set follows where the line happens. Build a new set when none fits.
- **Motion in every shot:** the camera always pushes or slides a little, and characters are always in a move.
- **Reactions:** cut to the face of whoever is being talked about, mostly just before the punchline.
- **Ending:** hold one or two seconds on the last laugh.

New character: add it to `CAST` in `studio/character.js`. New move: add it to `MOVES` with its sounds. New set: add a function to `studio/props2.js` and one entry to `MAKE` in `studio/engine.js`. New sound: `tools/make_sounds.py`. Make them original: do not copy a known cartoon character, brand or logo.

**The user's own sounds.** If they send sound files, run `python3 tools/add_sounds.py FOLDER`, then read `my-sounds/swap.json` and fix wrong guesses.

- Pick by meaning: impact on a big word, chime on a right answer, counter or suspense while someone thinks, cheer on a win, a voice meme only as a reaction.
- One strong sound per moment. Leave long or voice clips out from under the voice over.
- Use clips from songs, movies, games or brands only if the user says so, and tell them the reel may be muted.
- A new cloud session has no `my-sounds/`. Ask for the files again or fetch them from where the user keeps them.

## 4. Look, then render

`node tools/render.js NAME sheet`, then open every sheet and check:

- Faces and hands are inside the frame, and the title does not cover eyes.
- The caption is readable and not over a mouth.
- The right person is talking, and the expression fits the line.
- Nobody goes through a wall or floor, and nobody is hidden.
- The longest stretch without b-roll is under 5 seconds.

Fix and repeat. A sheet takes seconds and a render takes minutes. Then run `node tools/render.js NAME video` in the background.

## 5. Check the video

The render counts frames and looks for black or frozen parts. You still have to:

1. Run `python3 tools/transcribe.py out/NAME/NAME.mp4` and compare it with the script. The speech model misspells Tagalog; look for missing lines, not spelling.
2. Pull frames from the finished file and look at them.
3. Tell the user anything you could not check, such as how the sound feels.

## 6. Captions and upload folder

Write `caption.txt` (best one) and `other-captions.txt` (a short one and a story one). Rules are in `docs/CAPTIONS-AND-PROMPTS.md`. Then run `python3 tools/page.py NAME`.

## 7. Clean up

After the user has the video: `python3 tools/clean.py NAME`. Keep the story folder and the finished file.

## Mistakes already made, so skip them

- **A cut on the wrong word.** `W()` finds the first match. For a repeated word pass a count: `W('n1', 'ng', 1)` is the second one. Words under 4 letters must match in full.
- **Stills looked fine, the move did not.** Check three moments of each shot, which the sheet does.
- **Cropped heads.** These characters have big heads. For one person use a camera distance of 3.5 to 5; for two people, 5.5 to 7.
- **Weak anger.** Use `Rage` with `angry: 'id'` so the face turns red.
- **Voice requests refused.** Send at most two at a time. The tool already does.
- **Long check scripts.** Keep checks near a minute and split long work into parts that run together.
- **A finished video too big to share.** `page.py` makes a copy under 30 MB.

## Privacy

Never write the shirt name, page name, voice id, email or a home folder in a tracked file or commit message. Run `python3 tools/private_check.py` before every push. Never ask for an API key in chat.
