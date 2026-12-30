# Cartoon reel workflow

When the user gives a script or asks for a reel, use the `cartoon-reel` skill in `.claude/skills/cartoon-reel/SKILL.md`.

Always:
- Use the script word for word.
- Open with a b-roll hook, then b-roll every 3 to 5 seconds that matches the words being said.
- Look at the contact sheet before rendering, and at the finished video after.
- Delete the render cache when the video is approved.

Never:
- Commit `config.local.json`, `stories/`, `out/`, `my-sounds/`, voices, or keys.
- Write the shirt name, page name, voice id or any personal detail in a tracked file, commit message or issue.
- Push before `python3 tools/private_check.py` passes.
