# Star to Black Hole (working title)

A browser teaching tool for chemistry, built with three.js. A student picks a star's starting mass (1, 5, 15, 25 or 60 solar masses) and runs its life in stages. On a wide screen each stage shows the whole star beside the same star cut open, with the Sun drawn at the same scale for size. At each stage the student works the nuclear equations that power the star, a periodic table fills in with the elements the star makes, an HR diagram shows where the star is on the chart of temperature against brightness, and the run ends with what the star leaves behind: a white dwarf, a neutron star or a black hole.

The title is set in `data/config.json` and nowhere else.

## The three modes

| Mode | Course use | What the student does |
|---|---|---|
| `?mode=elements` | Introductory chemistry, periodic table chapter | Counts protons and neutrons as nuclei fuse; watches the periodic table fill in by cosmic origin; three closing questions on where the elements in us came from |
| `?mode=nuclear` | Introductory chemistry, nuclear chemistry chapter | Completes each nuclear equation (one blank each); two half-life questions at the supernova |
| `?mode=genchem` | General Chemistry I | Everything in Nuclear equations, plus the energy of every step in MeV and kJ/mol, the Energy tab (fusion against burning), the Light tab (Wien's law and a spectrum to match), and cards on gas pressure and the Pauli exclusion principle |

**Teaching with it:** `INSTRUCTOR.md` is the instructor guide: what students practice in each mode, how long it takes, how to use the worksheets, the simplifications worth mentioning in class, and how completion codes are made and checked.

Other parameters: `?star=m1|m5|m15|m25|m60` picks a star, `?tier=high|medium|low` picks a graphics setting and skips the check, `?review=1` turns on review marks.

### Checking a real device

Add `perf=1` to the address (for example https://neogio73.github.io/star-to-black-hole/?perf=1) to open the device check in the lower left corner. It shows the frame rate, the frame time, the graphics setting the start screen chose, how many pixels are drawn, the graphics chip and what the browser reports about the device. **Time each graphics setting** shows the same four views (a star cut open, a supernova, a planetary nebula and a black hole) in Low, Medium and High and gives the median time per frame of each, then puts the setting back. **Copy the report** copies all of it as text, to paste into an email. Nothing is sent anywhere.

For a class set of devices, the useful figures are the setting Auto chose and the frame times in the table: below 33 ms (30 frames per second) the animation looks smooth.

### Links for a course page

GitHub Pages publishes the `main` branch (Settings → Pages → deploy from `main`, root). The links are:

| | Tool | Pre-lab |
|---|---|---|
| Elements | https://neogio73.github.io/star-to-black-hole/?mode=elements | https://neogio73.github.io/star-to-black-hole/prelab/?mode=elements |
| Nuclear equations | https://neogio73.github.io/star-to-black-hole/?mode=nuclear | https://neogio73.github.io/star-to-black-hole/prelab/?mode=nuclear |
| Energy and light | https://neogio73.github.io/star-to-black-hole/?mode=genchem | https://neogio73.github.io/star-to-black-hole/prelab/?mode=genchem |

Without a `mode` the tool opens on a start screen with the three modes, and the pre-lab shows every section with a mode chooser at the top.

### Worksheets and the answer key

Three printable worksheets, one per mode, are published with the tool: https://neogio73.github.io/star-to-black-hole/worksheet/elements.html, `.../worksheet/nuclear.html` and `.../worksheet/genchem.html` (also linked from the About box). Each has the stages of every star, every equation of the 1 and 15 solar mass runs asked as the tool asks it, the mode's closing questions, and a part on the HR diagram (where the 1, 15 and 60 solar mass stars start and end, and which way they move); General Chemistry I adds energy from atomic masses, Wien's law and a brightness worked out from radius and temperature. They are made from the same data and questions as the tool, so they change when the data does.

The answer key is not published. `npm run key` writes it to `answer-key/` (ignored by git, so it never reaches the public repository): open a file there and print it.

### Embedding it in a course page

In the course page's HTML editor, insert this (change the mode to suit the course):

```html
<iframe src="https://neogio73.github.io/star-to-black-hole/?mode=nuclear"
        title="Star to Black Hole: a star's life in nuclear equations"
        width="100%" height="860" style="border:0;"
        allow="fullscreen" allowfullscreen></iframe>
```

Below 900 px wide the panel moves under the 3D view and the page scrolls, so the frame works on phones too. A link that opens in a new window gives students the most room.

### What students need

A phone, tablet, Chromebook or computer with a current browser. The first load is about 1 MB (about 370 kB as the server sends it, compressed). The start screen measures the device and picks a graphics setting (High, Medium or Low); students can change it. Progress (which stars are finished in each mode) and settings stay in the browser. Nothing about the student is recorded or sent. Once a page has been opened online, the tool, the pre-lab and the print page also open without a connection in that browser (`sw.js`, written by the build, keeps the site's files; online, the newest files are always used, so a corrected value reaches students at once).

### Extra credit

Finishing the 1, 15 and 60 solar mass stars in a mode gives a completion code (the 5 and 25 solar mass stars are extras, marked `optional` in `data/stars.json`; remove the flag to make one count), made with the owner's existing scheme (`src/code.js`, copied unchanged). Points, prefixes and secrets are in `data/config.json`. While `features.code_registered` is `false` the code screen says the code is not registered in the instructor's checker yet. Setting `features.completion_code` to `false` removes the code screen and every mention of points and codes, in the tool and in the pre-lab.

## For the reviewer

`print.html` is one long page for printing: every value, unit, source and status, and every equation with its energy, generated from the same data. `REVIEW.md` lists every value still marked `to-verify` or `draft` and everything added during the build.

## Editing it

Every number, equation and sentence of science text is in `data/*.json`; nothing scientific is typed into `src/`. To change a value, edit the data, then rebuild:

```sh
npm install
npm run build              # writes app.js, prelab/index.html, print.html, worksheet/ and sw.js
python3 tools/check.py     # must print zero failures before every commit
python3 -m http.server     # or any static server, then open http://localhost:8000
```

| File | What it holds |
|---|---|
| `data/stars.json` | The stars: stages, fuels, products, temperatures, durations, radii, endings |
| `data/reactions.json` | The 35 nuclear equations, their energies and which part is blank |
| `data/masses.json`, `data/constants.json` | Atomic masses, constants, spectral lines |
| `data/elements.json`, `data/origin/` | The elements and their cosmic origin, transcribed from Jennifer Johnson's chart (CC BY-SA 4.0); `tools/measure-origin-chart.py` measures the chart |
| `data/text.json` | Every sentence of science text the tool shows |
| `data/prelab.json` | The pre-lab's sections, readings, explorers and questions |
| `data/config.json` | Title, modes, points, code settings, feature switches |
| `src/main.js` | Start screen, graphics check, render loop, transport, labels and scale bar |
| `src/engine.js` | The three graphics tiers, in one table |
| `src/scene.js` | Star field, star surface, cutaway, glow, ending shells, remnants, light bending |
| `src/director.js` | The beats of a run and what the 3D view shows at each moment |
| `src/panel.js`, `src/equations.js` | The panel, the equation cards, feedback and worked answers |
| `src/periodic.js`, `src/timeline.js`, `src/plots.js` | Periodic table, timeline, light curve and other plots |
| `src/hr.js`, `src/hrchart.js` | The HR diagram tab: every star's path, with a dot that follows the run; the chart itself is shared with the pre-lab |
| `src/genchem.js`, `src/codescreen.js`, `src/code.js` | Energy and Light tabs, the completion code |
| `src/perf.js` | The device check (`?perf=1`) |
| `src/audio.js` | Sound, made in the browser with the Web Audio API |
| `tools/build-app.mjs`, `src/formulas.js` | Builds `app.js`; turns the formulas into HTML with KaTeX at build time |
| `tools/build-prelab.mjs`, `prelab/template.html` | The pre-lab page |
| `tools/build-print.mjs` | The print page |
| `tools/build-worksheet.mjs`, `data/worksheet.json`, `src/questions.js` | The worksheets (`npm run build`) and the answer key (`npm run key`), from the questions the tool asks |
| `tools/build-sw.mjs` | Writes `sw.js`, which keeps the site's files for use without a connection |
| `tools/check.py` | Checks the science data and the rules of the build (Python standard library only) |

### Tests

With a static server on port 8123 (`python3 -m http.server 8123`) and Playwright:

- `node test/keyboard.mjs` runs every star in every mode with key presses only (`--wrong` answers some wrong three times).
- `node test/code.mjs` checks the completion code against `certCode()`.
- `node test/prelab.mjs` checks the pre-lab in each mode on a desktop and a phone, and without JavaScript.
- `node test/tiers.mjs` checks the graphics check, each tier chosen by hand and reduced motion; `node test/nowebgl.mjs` checks the message without WebGL.
- `node test/paths.mjs` covers the pause turned off, switching stars, resizing, a hidden tab, sound, review marks and the view controls.
- `node test/a11y.mjs` runs an axe-core accessibility audit (WCAG 2.2 A and AA) over 160 views, the worksheets and the HR diagram included; it needs `npm install --no-save axe-core`.
- `node test/perf.mjs` checks the device check (`?perf=1`).
- `node test/offline.mjs` opens the tool, the pre-lab and the print page with the network off after one visit online.
- `node test/screenreader.mjs` checks what a screen reader hears: how often the live regions speak, card titles, the blank, the balance sums and the clock plot.
- `node test/tiercost.mjs` times the same views in each graphics tier, to compare their cost.

GitHub runs `tools/check.py`, the build and all of these tests except the timing on every push to `main` and every pull request (`.github/workflows/check.yml`). The build check fails if the committed `app.js`, `prelab/index.html`, `print.html`, `sw.js` or a worksheet is out of date, so always commit the result of `npm run build`.

## Credits and licenses

- Code: MIT License (`LICENSE`). Text and data: CC BY 4.0 (`LICENSE-CONTENT`), except `data/origin/`, which is CC BY-SA 4.0 and adapted from Jennifer Johnson's chart “Origin of the Elements in the Solar System” (see `data/origin/CREDITS.md`).
- Built with [three.js](https://threejs.org) and [KaTeX](https://katex.org) (MIT licenses) and the Barlow Semi Condensed and IBM Plex Mono fonts (SIL Open Font License). The license texts are in `licenses/`.
- The data sources are named in the `source` field of every value, in the About box and on the print page.
