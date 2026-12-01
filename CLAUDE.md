# CLAUDE.md — Star to Black Hole

Read this at the start of every session, before changing any code.

## Where the rules live

- `HANDOFF.md`, section 2: the rules that hold throughout (no science in `src/`, no film or franchise material, units on every number, declared scale, no student data, accessibility, the Git rule). Follow them; this file does not repeat them.
- `README.md`, "Editing it" and "Tests": build, serve and test commands.
- `DECISIONS.md` and `REVIEW.md`: decisions and open questions for the owner.

## three.js: check before you code

Your training data may be older than the three.js this repository uses, and three.js renames and removes APIs often. Do not write three.js code from memory alone.

1. **Find the pinned version.** It is in `package.json` (`"three": "0.187.0"`, which is r187, as of 1 December 2026). Code must work with that version, not with whatever version you remember.
2. **Find the latest release.** Check https://github.com/mrdoob/three.js/releases. If it is newer than the pinned version, tell the owner, but do not upgrade unless asked (see below).
3. **Read the current docs.** https://threejs.org/docs/llms.txt is the official guide written for AI models; https://threejs.org/docs/llms-full.txt has the full API. For anything that changed between versions, read the matching entries in https://github.com/mrdoob/three.js/wiki/Migration-Guide.
4. **When unsure, read the installed source.** `node_modules/three/src/` and `node_modules/three/examples/jsm/` are the version that actually ships. Check a class, method or shader chunk there before using it.
5. **Watch the console.** three.js prints a warning when code uses something deprecated or removed. After any change to three.js code, rebuild (`npm run build`), serve the site and run the tool (or `node test/tiers.mjs` and `node test/keyboard.mjs`), and make sure the console has no three.js warnings at any graphics tier.

### How this tool uses three.js

- `WebGLRenderer` with ACES filmic tone mapping and sRGB output (`src/engine.js`, `src/main.js`). Stay on WebGLRenderer; do not switch to `WebGPURenderer` or TSL unless the owner asks, because that is a different renderer, material system and shader language.
- Post-processing from `three/addons/postprocessing/`: `EffectComposer`, `RenderPass`, `UnrealBloomPass`, `ShaderPass`, `OutputPass` (`src/scene.js`).
- Most surfaces are custom GLSL in `ShaderMaterial`s (`src/scene.js`) that use the built-in chunks `#include <tonemapping_fragment>` and `#include <colorspace_fragment>`. If three.js renames a chunk, these shaders fail to compile, so check the chunk names in `node_modules/three/src/renderers/shaders/ShaderChunk/` after an upgrade.
- The black-hole lensing renders the scene into a `WebGLRenderTarget` first (`setRenderTarget`). Changes to viewports, scissors or pixel ratio show up there first; r187, for example, stopped scaling `setViewport()`/`setScissor()` by pixel ratio while a render target is bound. Check the black-hole ending (60 solar mass star) after any upgrade.
- `app.js` is built and committed. The GitHub check fails if it is out of date, so always commit the result of `npm run build`.

### Known changes to respect in new code

- Use `THREE.Timer`, not `THREE.Clock` (deprecated since r183).
- `PCFSoftShadowMap` was removed (r186); three.js now uses `PCFShadowMap`, which is soft, and prints a warning. Use `PCFShadowMap` if shadows are ever added.
- Since r186 every `Object3D` has `dispose()`. A custom subclass that defines `dispose()` must call `super.dispose()`.
- `WebGLRenderer.dispose()` is synchronous; only `WebGPURenderer.dispose()` became async (r186).

### Upgrading three.js (only when the owner asks)

Do it as its own commit, never as a side effect of another change:

1. `npm install three@<new version>` (this updates `package.json` and `package-lock.json`).
2. Read the Migration Guide entries from the old version to the new one and search `src/` for each changed API.
3. `npm run build` and `python3 tools/check.py`, then the browser tests in `README.md`.
4. Run every star through every beat at each graphics tier and check the console for three.js warnings. Compare screenshots of the supernova and the black-hole ending before and after.
5. Commit `package.json`, `package-lock.json` and every built file that changed (`app.js`, `sw.js`, and any of `prelab/index.html`, `print.html`, `worksheet/`), and note the upgrade in `REVIEW.md`.

Last checked: 1 December 2026, after the upgrade from r186.1 to r187 (0.187.0, the latest release). On r187, every star ran through every beat on the high, medium and low tiers with no three.js warnings, and the supernova and black-hole pictures matched r186.1 (`REVIEW.md`, section 7).
