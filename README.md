# Cartoon Reel Workflow

Give it a short script. Get back a vertical 3D cartoon reel (1080 x 1920) with a talking cast, voice over, captions, sound effects, a hook and b-roll.

The characters, sets and sounds are made by code, so there is no 3D software to learn. It works best with [Claude Code](https://code.claude.com/docs): you give the script, and Claude follows the skill in this repo to do the rest.

## The easy way: let Claude do it

1. Open this repo in Claude Code, on the web or on your computer.
2. Say this, with your script:

   > Make a cartoon reel from this script: "..."

3. Claude makes the voice, plans the shots, shows you pictures, renders, checks the video, and makes a folder with captions ready to upload.

If you want to hear the voice first, say: **"Give me the voice first, don't render yet."**

## One-time setup

You need [Node.js](https://nodejs.org) 18 or newer, [Python](https://www.python.org) 3.12 or newer, and [ffmpeg](https://ffmpeg.org).

```bash
npm run setup
cp config.example.json config.local.json
```

Open `config.local.json` and fill it in:

| Setting | What it is |
|---|---|
| `elevenLabsVoiceId` | The voice you want from your ElevenLabs account |
| `shirtName` | A small name printed at the bottom of every shirt. Leave it empty for plain shirts |
| `outputFolder` | Where finished videos go. A full path works too |
| `privateWords` | Words that must never reach GitHub, like your page name |

`config.local.json` stays on your computer. Git ignores it.

Your ElevenLabs key goes in an environment variable, never in a file:

```bash
export ELEVENLABS_API_KEY="your key"        # Mac and Linux
$env:ELEVENLABS_API_KEY="your key"          # Windows PowerShell
```

On Claude Code on the web, save the key as a credential for `api.elevenlabs.io` in the environment settings instead.

## Try the example (free, no key)

```bash
python3 tools/voice.py school-zone --draft
node tools/render.js school-zone sheet
node tools/render.js school-zone video
python3 tools/page.py school-zone
```

`--draft` makes a silent voice with estimated timing, so you can test the pictures without using credits. The video lands in `out/school-zone/`. On Windows, type `python` instead of `python3`.

## Make your own video, step by step

**1. Start a story**

```bash
python3 tools/new.py my-story
```

**2. Put the script** in `stories/my-story/script.txt`.

**3. Split it into lines** in `lines.json`: who says each line, and how to act it (`[laughing]`, `[whispers]`). The tool stops if a word differs from your script.

**4. Make the voice**

```bash
python3 tools/voice.py my-story
```

Listen to `stories/my-story/voice/`. To use the other take, change `"take": 0` to `1` and run it again.

**5. Write the shots** in `story.js`. The guide is [docs/STORYBOARD.md](docs/STORYBOARD.md), and `examples/school-zone/story.js` is a full example.

**6. Look before you render**

```bash
node tools/render.js my-story sheet
```

This makes one picture sheet of every shot and tells you if any stretch goes more than 5 seconds without b-roll.

**7. Render.** Sound, joining and checks happen by themselves.

```bash
node tools/render.js my-story video
```

A one-minute video takes about 5 minutes on a 4-core machine.

**8. Make the upload folder.** Write `caption.txt` and `other-captions.txt`, then:

```bash
python3 tools/page.py my-story
```

You get a zip with the video, captions and an upload checklist, and a small page to watch and download it.

**9. Free the space**

```bash
python3 tools/clean.py my-story
```

## See the characters

```bash
npm run viewer
```

Open http://localhost:8080 to turn each character around and play every move. The full list is in [docs/CAST-SETS-SOUNDS.md](docs/CAST-SETS-SOUNDS.md).

## Use your own sound effects

```bash
python3 tools/add_sounds.py path/to/sounds.zip
```

It trims each sound, evens the loudness, removes hidden tags and finds the moment it hits. Then:

- Any story can use a sound by its new name: `sfx: [[0, 'kids_cheering', 1]]`.
- `my-sounds/swap.json` lists which built-in sounds yours replace in every video. Edit it any time.

Your sounds stay in `my-sounds/`, which Git ignores. A clip from a song, movie, game or brand can get a reel muted, so use those with care.

## Keep your page private

- Keep this repo **private** on GitHub. The characters look the same as in your videos, so people who know your page could recognise them.
- Your stories, voices, own sounds, finished videos and `config.local.json` are ignored by Git.
- Before every push, run `python3 tools/private_check.py`. It stops you if your page name, email, links or keys are in any file.

## What is inside

| Folder | What it has |
|---|---|
| `.claude/skills/cartoon-reel/` | The skill Claude follows |
| `studio/` | Characters, sets, sounds, and the engine that draws the video |
| `tools/` | Voice, render, sound mix, checks, download page, cleanup |
| `examples/` | A small finished story to copy from |
| `templates/` | Blank story, upload checklist, download page |
| `docs/` | Storyboard guide, cast list, captions and image prompts |

three.js is under the MIT licence and the Anton font is under the SIL Open Font License. Both are in `licenses/`.
