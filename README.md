# Edit a video with Claude Code

Every part of the picture lands on the word you say. The whole edit is one web page, so Claude can write it, look at stills, and fix it.

From the Reel by [@arya.vault](https://www.instagram.com/arya.vault/). Free to use and change.

**Download:** press the green **Code** button above, then **Download ZIP**, and unzip it.

**You need**
- Claude Code. It is not in the free Claude plan; the cheapest plan with it was Pro, $20 a month, when this was written (December 2026).
- [Node.js](https://nodejs.org) and [ffmpeg](https://ffmpeg.org). Both are free. Claude Code can help you install them.

**See it work (2 minutes)**
1. Open `scene.html` in your browser. It plays by itself.
2. In this folder run `npm install`, then `node render.mjs stills`. Pictures appear in `stills/`.
3. Run `node render.mjs video`. You get `video.mp4`.

**Make it yours**
1. Swap `cutout.svg` for your own cut-out, a PNG with a see-through background.
2. Open `PROMPT.md`, copy the prompt, and paste it into Claude Code.
3. Say no a lot. The first version is never the good one.

**What it does not do**
- Claude cannot watch the video or hear it. It gets your words as text with times, and it looks at still pictures. Watch the result yourself before you post it.
- The 3D laptop in the Reel is not in here. That was a separate job in Blender, which is also free.

The font is Anton, under the SIL Open Font License (`OFL.txt`).
