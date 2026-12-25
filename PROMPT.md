Open this folder in Claude Code, put your video in it, and paste this:

---

Edit my video as code. The video is **[your file name]**.

1. Read `scene.html`, `words.js` and `render.mjs` first, so you know how this template works.
2. Pull the sound out of my video and save it as `voice.wav`. Turn it into text with a speech-to-text tool that gives a time for every word. If you need to install something, tell me what it is and ask me first.
3. Write my words and their times into `words.js`, and set `LENGTH` to the length of the video.
4. Before you build, show me three different looks (colours, type, layout) as still pictures. I pick one.
5. Build the scenes in `scene.html`. Every part must land on the word it belongs to, with `land(part, "word")`. One idea on screen at a time. Never cover my face with text.
6. Run `node render.mjs stills` and LOOK at every picture. List what is broken: words cut off, text over a face, things overlapping, an empty screen. Fix it and look again. Repeat until the list is empty.
7. Show me the stills. Only when I say yes, run `node render.mjs video`.

Do not invent facts, numbers or logos. Tell me what you could not check, because you cannot watch the finished video or hear it. I will.
