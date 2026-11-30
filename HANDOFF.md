# HANDOFF: Star to Black Hole (working title)

Build brief for an unattended build. Read all of it before writing code.
Owner: John Picione. Date of this handoff: 2026-11-29.

## 1. What you are building

A browser teaching tool in three.js. A chemistry student picks a star's starting mass and runs its life in stages. At each stage the student works with the nuclear equations that power the star, a periodic table fills in with the elements the star makes, and the run ends with the object the star leaves behind: a white dwarf, a neutron star or a black hole.

It is used three ways, selected by a URL parameter:

| Mode | Course use | What the student does |
|---|---|---|
| `?mode=elements` | Introductory chemistry, periodic table chapter | Counts protons and neutrons as nuclei fuse; watches the periodic table fill in by cosmic origin |
| `?mode=nuclear` | Introductory chemistry, nuclear chemistry chapter | Completes each nuclear equation (one blank per equation); half-life questions at the supernova |
| `?mode=genchem` | General Chemistry I | Everything in `nuclear`, plus energy calculations, starlight and spectra, pressure against gravity |

With no `mode` parameter, show a start screen with the three modes as large buttons. The start screen and the top bar link to the pre-lab page for the current mode (section 6).
`?star=m1|m15|m25` preselects a star. `?review=1` turns on review marks (section 8).

The finished tool will be shown to a physics reviewer, who marks corrections on paper. Expect values to change after this build. That is why rule 2 below matters more than any other.

## 2. Rules that hold throughout

1. **Start from the owner's earlier lab.** Clone `https://github.com/NeoGio73/millers-planet-lab` and copy its structure into this repository: the page layout (3D view beside a panel), the panel machinery (formula cards, the "Now" highlight, the live line that works a formula out with current values), the beat system in `director.js`, the pause at each new equation, the starfield shader, the Web Audio approach, the text description on plots, and the esbuild setup with the same package versions.
2. **No science in the code.** Every number, limit, equation and sentence of science text comes from `data/*.json`, imported through esbuild. Nothing scientific is typed into `src/`. If you need a value that is not in the data files, add it to the right data file with a `source` and `"status": "to-verify"`, and list it in `REVIEW.md`. Do not invent a source.
3. **No film or franchise material.** Remove every trace of the film the earlier lab was based on: its names, ships, planet, story, the two `.glb` models, the three textures, `surface.js`, and all related text, comments and alt text. `tools/check.py` scans for these words and fails the build if any remain.
4. **Units on every number shown.** No bare numbers anywhere in the interface.
5. **Scale is always declared.** Every 3D view carries a scale bar with units. Any jump in scale is labeled (for example "zoom ×1,000"). Shell thicknesses in the cutaway are labeled "not to scale". Nothing is ever placed near the black hole's horizon.
6. **Nothing blocks completion.** A wrong answer gives specific feedback and another try. After three tries, show the worked answer and let the student continue.
7. **No student data.** No analytics, no network calls after load, no names, IDs, scores or logs stored or sent. `localStorage` may hold interface preferences (pause setting, sound, low detail) and progress (which stars are finished in each mode), nothing else. The username typed for the completion code (section 7) is used in memory only and is never stored or sent.
8. **Keyboard, mouse and touch.** Everything is reachable by keyboard with a visible focus ring. The periodic table is real HTML (a grid of buttons), not drawn in the canvas. The 3D view has a text description that updates with the stage. Color is never the only signal: each origin category also has a letter code and a pattern. Honor `prefers-reduced-motion`. Text contrast meets WCAG 2.1 AA.
9. **Light and fast, with graphics chosen on the start screen.** First load at or under 5 MB. It must run on a Chromebook and a phone. The start screen checks the device and picks a graphics tier, as described in section 4. The top tier should look as good as the device allows; the bottom tier must stay smooth on weak hardware.
10. **`python3 tools/check.py` passes before every commit.** It needs only the Python standard library.
11. **Git.** Commit in small steps. Use the same author name and email as the owner's recent commits in `https://github.com/NeoGio73/triplet` (author name `NeoGio73`); read them from that repository's log. The commit author is never an assistant. Keep the co-author and session lines at the end of each commit message, as that repository's commits do. If the environment only allows a working branch, use it and name the branch at the top of `REVIEW.md`. Do not change repository settings or enable hosting.

## 3. The data you have been given

| File | Holds |
|---|---|
| `data/stars.json` | Three stars (1, 15 and 25 solar masses): stages, fuels, products, core temperatures, durations, endings |
| `data/reactions.json` | 35 nuclear equations with calculated energies, and which part is blank for the student |
| `data/masses.json` | Atomic masses used to calculate those energies |
| `data/constants.json` | Limits, half-lives, conversion values, spectral lines |
| `data/elements.json` | Atomic number, symbol and name for elements 1 to 118 |
| `data/origin/origin.json` | Draft cosmic origin of each element, with its own license and credits |
| `data/config.json` | The title, the three modes with their extra-credit points and completion-code settings, feature switches |
| `data/prelab.json` | The pre-lab page's sections (the ideas each must teach), its explorers and 15 self-check questions |

Every value is an object with `value`, `unit`, `source` and `status`. Status is one of `sourced`, `calculated`, `to-verify`, `draft`. Show the value and unit; keep the source available in an "About this value" popover.

Reaction energies use atomic masses, so they include positron annihilation; say so wherever an energy is shown. A few steps are endothermic (negative energy). Show those honestly as steps that absorb energy; they are teaching points, not errors.

## 4. Screen layout

- **Top bar:** title, star picker (three starting masses), current mode, "Pause at each equation" switch, Sound, Graphics, About.
- **3D view:** the star. Controls for "Cutaway" and for stepping through stages.
- **Panel tabs:** Star (stage, fuel, core temperature, time spent, scale), Equation, Periodic table. In `genchem` mode add Energy and Light.
- **Timeline:** the star's stages as segments on a logarithmic time axis, each labeled with its duration and unit, with play, pause and step controls. The shrinking durations (millions of years down to one day) are a main point; make them visible.

Below 900 px wide the panel moves under the 3D view, as in the earlier lab.

### Start screen and graphics check

The opening page decides the graphics settings, the way the owner's game does. Read `daughter/game/src/main.js` (the parts on tiers and the benchmark) and `daughter/game/src/engine.js` in `https://github.com/NeoGio73/CHM1025`, and follow the same method.

- **Three tiers: High, Medium and Low.** Define them in one table in `src/engine.js`: render scale, maximum device pixel ratio, detail of the star-surface shader, particle counts, glow, quality of the light-bending effect, size of the star field. Text, equations, the periodic table and every number are identical in all tiers. Only the look changes.
- **The check.** The start screen shows a live star behind the mode buttons. While it measures, the Start buttons are disabled and read "Checking graphics…". Measure about 90 frames at Medium. If frames are fast (under about 18.5 ms), try High and keep it only if it stays fast. If frames are slow (over about 34 ms), drop to Low. Then show the result in words, for example "Graphics: Medium (58 frames per second measured)", and enable Start.
- **The student can override.** Buttons for Auto, High, Medium and Low sit on the start screen and in the Graphics panel during a run. `?tier=high|medium|low` picks a tier and skips the check. Remember the choice in `localStorage`.
- **During a run, in Auto:** if the frame rate stays under 30 per second for more than 4 seconds, lower the render scale in steps, then drop a tier.
- Keep the standard WebGL renderer from the earlier lab. Do not move to the WebGPU renderer in this build. If WebGL is not available, show a plain message and the link to the pre-lab instead of a blank page.

## 5. What happens in a run

1. **Pick a star.** One line says what kind of star it is (`like` in the data).
2. **Each stage is a beat.** The star's color and size change; in the cutaway a new burning shell appears inside the previous ones, labeled with its fuel. The panel shows the stage's equations one at a time.
3. **Equation work, by mode.**
   - `elements`: a counting card. Example: "3 helium-4 nuclei make 1 carbon-12. Protons: 3 × 2 = 6. Neutrons: 3 × 2 = 6." Then one question, such as "How many protons does the new nucleus have?"
   - `nuclear` and `genchem`: the equation appears with one blank (`blank` in the data names the term and whether its mass number, atomic number or symbol is hidden). The student fills it in. Show the check underneath: the sum of mass numbers on each side, and the sum of atomic numbers on each side. Use the textbook notation, mass number as a superscript and atomic number as a subscript to the left of the symbol, with the positron written as an electron symbol with atomic number +1 and the beta particle with −1. Render equations as accessible HTML so the blank is a real labeled input.
   - `genchem`: after each completed equation, show its energy in MeV and in kJ/mol with a worked line.
4. **Periodic table.** Elements light up as the star makes them (`products` of each stage). A toggle colors all 118 elements by origin category. Selecting an element opens a card: name, symbol, atomic number, its origin sources, and whether this star made it and at which stage. Elements whose origin list contains the star's own `origin_category` light up at the ending, as "released or made when this star dies".
5. **Iron-group limit.** After silicon burning, a card states that fusing nuclei heavier than the iron group absorbs energy instead of releasing it, so the core has no fuel left. Keep it qualitative in the two introductory modes. In `genchem`, show a small chart of the reaction energies by stage from the data.
6. **The ending** (`ending` in the data).
   - *White dwarf:* the outer layers drift away as a glowing shell and a small hot core remains. Zoom with labeled scale to show it is about the size of Earth.
   - *Supernova, then neutron star or black hole:* the core collapses (show the electron capture equation `ec1`), a flash, an expanding shell. A light-curve panel shows brightness fading with the half-lives of nickel-56 and cobalt-56 from the data, with two half-life questions in the nuclear modes (for example, the fraction of nickel-56 left after 12.2 days).
   - *Black hole:* a black disc with a simple bending of the background stars around it, labeled "illustration". Compute the horizon radius from the remnant mass with r = 2GM/c², shown with units. In `genchem`, add the clock-rate plot from the earlier lab for a distant observer. Do not place any object near the horizon.
7. **Summary.** "Your star made these elements. It could not make these, which need a different source." Three closing prompts in `elements` mode: where did the calcium in bone, the iron in blood and the gold in a ring come from? Answer each from the origin data.
8. **Beyond iron.** A short card using `n1` and `n2` shows how heavier elements are built by neutron capture followed by beta decay.

`genchem` extras:
- **Energy tab:** fusion of hydrogen in kJ per mole of helium and kJ per gram of hydrogen, against burning hydrogen in kJ per gram, with every step of the arithmetic shown and the ratio at the end. All values from `constants.json`.
- **Light tab:** the star's color from its surface temperature (Wien's law with the constant in the data), and an absorption spectrum with the lines in `spectral_lines`, with a "which element made this line?" matching task. Surface temperatures are not in the data yet: add them to `stars.json` as `to-verify`.
- **Pressure card:** gas pressure holding the star up against gravity, tied to the ideal gas law in words. At the white dwarf, a card on the Pauli exclusion principle and the 1.44 solar mass limit from the data.

## 6. The pre-lab page

Students read a pre-lab before they run a star, as they do for the owner's other games. Build `prelab/index.html`.

- **Model.** Follow the layout and patterns of the owner's existing pre-lab at `https://github.com/NeoGio73/CHM1025/tree/main/daughter/prelab` (read `index.html` there): a header saying what the page is, a line "Not graded · about N minutes", a link to start, numbered sections that each pair a short reading with a small interactive "explorer", a "Before you start" section, a "Check yourself" quiz, and Sources at the end. Unlike that page, this one has no story or characters. Use a plain voice.
- **One file, built from data.** The page is self-contained (inline CSS and JavaScript, no external requests). A small script, `tools/build-prelab.mjs`, run by `npm run build`, writes it from `prelab/template.html`, `data/prelab.json`, `data/constants.json` and `data/config.json`. Tokens in braces in `prelab.json`, such as `{ni56_half_life}`, are replaced with the value and unit of that key in `constants.json`. No number is typed into the template.
- **Mode.** `prelab/?mode=elements|nuclear|genchem` shows only the sections and questions whose `modes` list includes that mode. The start link carries the mode to the tool. With no mode, show all sections and let the student choose a mode at the top.
- **Sections.** For each section in `prelab.json`, write a short reading (about 80 to 150 words) that teaches the listed `points`, at the reading level of an introductory chemistry textbook, with the nuclear notation written the textbook way. Add one simple diagram per section where it helps, drawn in SVG and marked "not to scale" where that applies.
- **Explorers.** Build the explorer named in each section that has one. Each is a small, self-explaining interactive with labeled controls, units on every number and a text result that a screen reader announces.
- **Before you start.** How credit works (points for this mode from `config.json`, and the completion code if that feature is on), the controls, what the student needs (it runs on a phone, tablet, Chromebook or computer), how long it takes, that progress is saved in the browser, and that nothing about the student is recorded or sent.
- **Check yourself.** The questions for the mode from `prelab.json`. Choosing an answer shows whether it is right and the `why` text. Answers can be changed. Nothing is scored, stored or sent. Shuffle the options when the page loads.
- **Sources.** List the references named in the `source` fields of every value the page uses, generated from the data.
- **Without JavaScript** the readings and diagrams still work; say at the top that the explorers and the self-check need it.
- It works on a phone and prints cleanly. `print.html` (section 8) includes the pre-lab readings and questions so the reviewer sees them on paper.
- List the pre-lab prose in `REVIEW.md` as text written during the build that the owner has not yet read.

## 7. Extra credit and the completion code

The owner gives extra credit for these tools, checked by a completion code. Use the owner's existing scheme without changing it.

- Copy `daughter/game/src/code.js` unchanged from `https://github.com/NeoGio73/CHM1025` into `src/code.js` and call `certCode(prefix, secret, username, points, day)` from it. Read `daughter/game/src/config.js` and the code screen in that game to match the behavior.
- Prefix, secret and points for each mode are in `data/config.json`. The three prefixes are new and must stay as given.
- The code is offered only when the student has finished all three stars in the current mode. There is no partial-credit code.
- The code screen asks for "your course username", shows the code as `PREFIX-XXXX-XXXX` with the points and the date, and tells the student to enter the username and code in the course assignment. One course uses a different learning system from the other, so do not name a system.
- While `features.code_registered` is false, show the same "not yet registered" warning the model game shows in that state.
- If `features.completion_code` is false, remove the code screen and every mention of points and codes, in the tool and in the pre-lab.

## 8. Review marks

The origin table is draft data. Show a visible "Draft data" badge on the periodic table's origin coloring at all times until `origin.json` says otherwise.

With `?review=1`, mark every value whose status is `to-verify` or `draft` with a small symbol and show its source inline. Without the parameter, hide those marks.

Also build `print.html`: one long page for printing, generated from the same data, with wide margins and room to write. For each star it lists every stage, value, unit, source and status, and every equation with its energy. The reviewer works on paper, so this page matters as much as the tool.

Write `REVIEW.md` listing every `to-verify` and `draft` item (`python3 tools/check.py --list` prints them), plus anything you added.

## 9. Licenses and credits

- `LICENSE`: MIT, "Copyright (c) 2026 John Picione", for the code.
- `LICENSE-CONTENT`: CC BY 4.0 for text and data outside `data/origin/`.
- `data/origin/` keeps its own `LICENSE` (CC BY-SA 4.0) and `CREDITS.md`. Do not move those files or merge that data into another file.
- `licenses/`: third-party license texts (three.js, KaTeX, fonts), as in the earlier lab.
- The About box credits the data sources named in the data files and states that the tool collects no data.

## 10. Order of work

Finish each level completely before starting the next.

- **P1.** Repository set up from the earlier lab with all film material removed and `tools/check.py` passing. Start screen with the graphics check and the three tiers, star picker, timeline, the star view with color and size by stage, the cutaway shells, all stages for all three stars, `elements` and `nuclear` modes complete, the three endings, the periodic table with origin coloring, the summary.
- **P2.** The pre-lab page with its explorers and self-check, the completion code, `genchem` mode (Energy, Light, pressure and exclusion-principle cards), `print.html`, `REVIEW.md`, review marks, `README.md` with the three mode links, the three pre-lab links and an embed snippet for a course page.
- **P3.** Sound, tuning of the three graphics tiers, polish of the endings, a reduced-motion pass.

Out of scope for this build: pre-rendered image sequences, a physics-course mode, real stellar-model data, any change to the science values.

## 11. Done means

- `python3 tools/check.py` prints zero failures.
- `npm run build` succeeds and the page loads from a static server with no console errors.
- All three stars can be run from start to ending in each mode using only the keyboard.
- The start screen checks the graphics and settles on a tier, and each tier can also be chosen by hand.
- Every number on screen has a unit; every 3D view has a scale bar.
- A wrong answer never traps the student.
- The pre-lab page works in each mode, on a phone, with every explorer and the self-check usable by keyboard.
- A completion code appears only after all three stars are finished in a mode, and matches what `certCode` gives for the same inputs.
- `print.html` prints cleanly in black and white.
- `REVIEW.md` exists and lists every unverified value.
- No film or franchise word appears anywhere in the repository except in this file and `tools/check.py`.

If you hit a choice this brief does not settle, take the simpler option, write one line about it under "Decisions made during the build" at the end of `REVIEW.md`, and keep going.
