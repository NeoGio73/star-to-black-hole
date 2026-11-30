# Review notes

**Branch:** `claude/focused-allen-olkf6y`. The build is done on this working branch and reaches `main` through pull requests that the owner merges. The build changed no repository settings; the owner turned on GitHub Pages.

**Decisions waiting for the owner** are gathered, with options and a recommendation for each, in `DECISIONS.md`.

This file is for the owner and the physics reviewer. It lists every value that is still marked `to-verify` or `draft`, everything added to the data during the build, the text written during the build that the owner has not read yet, and the decisions the brief did not settle.

## How to review

- **On paper:** open `print.html` and print it (about 34 pages, black and white). It lists, for each star, every stage, value, unit, source and status; every equation with its energy; the constants, atomic masses and origin table; every sentence of science text the tool shows; the pre-lab readings and questions; and every flagged value, each with a notes column.
- **In the tool:** add `?review=1` to the address (for example `index.html?mode=nuclear&star=m15&review=1`). Every value marked `to-verify` or `draft` gets a ⚑ and its source inline. Every value is a button: select it for “About this value” (source and status). The same parameter works on the pre-lab page.
- **Regenerating this list:** `python3 tools/check.py --list` prints the flagged values. The count below matches the check script at the time of writing: **79**.

## 1. Values marked to-verify or draft

“Added” marks values that were added during the build (rule 2 of the brief); the rest came with the handoff data.

| Status | Where | Value | Source | Added |
|---|---|---|---|---|
| to-verify | `constants/gravitational_constant` | 6.6743e-11 m^3 kg^-1 s^-2 | CODATA 2018 |  |
| to-verify | `constants/solar_mass` | 1.98847e+30 kg | IAU nominal value GM_sun divided by CODATA 2018 G |  |
| to-verify | `constants/solar_radius` | 695700.0 km | IAU 2015 nominal solar radius |  |
| to-verify | `constants/sun_surface_temperature` | 5772.0 K | IAU 2015 nominal solar values (Resolution B3): effective temperature 5772 K; added during the build for the Sun drawn beside each star | yes |
| to-verify | `constants/earth_radius` | 6371.0 km | mean Earth radius, textbook value |  |
| to-verify | `constants/u_to_MeV` | 931.49410242 MeV/u | CODATA 2018 |  |
| to-verify | `constants/wien_constant` | 0.002897771955 m K | CODATA 2018 (exact from SI constants) |  |
| to-verify | `constants/h2_combustion_molar` | 285.8 kJ/mol of H2 burned to liquid water | textbook value, not re-sourced |  |
| to-verify | `constants/white_dwarf_radius` | 7000.0 km | about Earth-size (NASA describes it as roughly Earth-sized); the number itself is unchecked |  |
| to-verify | `constants/neutron_star_radius` | 12.0 km | typical textbook figure, unchecked |  |
| to-verify | `constants/planck_constant` | 6.62607015e-34 J s | SI definition (exact); added during the build | yes |
| to-verify | `constants/boltzmann_constant` | 1.380649e-23 J/K | SI definition (exact); added during the build | yes |
| to-verify | `constants/hydrogen_molar_mass` | 1.00794 g/mol | standard atomic weight of hydrogen as printed in general chemistry textbooks (the value tools/check.py uses); added during the build | yes |
| to-verify | `constants/h2_molar_mass` | 2.01588 g/mol | calculated as 2 x hydrogen_molar_mass; added during the build | yes |
| to-verify | `constants/days_per_year` | 365.25 days per year | Julian year (IAU definition); added during the build | yes |
| to-verify | `constants/days_per_month` | 30.4375 days per month | one twelfth of a Julian year; added during the build | yes |
| to-verify | `constants/visible_range` | 380.0 to 750.0 nm (range) | range of visible light as printed in general chemistry textbooks; added during the build | yes |
| draft | `constants/display_rgb_wavelengths` | 610.0 to 550.0 to 465.0 nm (red, green, blue) | rendering choice made during the build: the star's on-screen color is its blackbody brightness at these three wavelengths. Not a measurement. | yes |
| to-verify | `stars[0]/stages[0]/core_temperature (m1 hydrogen)` | 15000000.0 K | textbook figure for a star like the Sun, unchecked |  |
| to-verify | `stars[0]/stages[0]/duration (m1 hydrogen)` | 10000000000.0 years | textbook figure for a star like the Sun, unchecked |  |
| to-verify | `stars[0]/stages[0]/radius (m1 hydrogen)` | 1.0 solar radii | IAU 2015 nominal solar values (Resolution B3): 1 solar radius, effective temperature 5772 K | yes |
| to-verify | `stars[0]/stages[0]/surface_temperature (m1 hydrogen)` | 5772.0 K | IAU 2015 nominal solar values (Resolution B3): 1 solar radius, effective temperature 5772 K | yes |
| to-verify | `stars[0]/stages[1]/core_temperature (m1 helium)` | 100000000.0 K | textbook figure for a star like the Sun, unchecked |  |
| to-verify | `stars[0]/stages[1]/duration (m1 helium)` | 100000000.0 years | textbook figure for a star like the Sun, unchecked |  |
| to-verify | `stars[0]/stages[1]/radius (m1 helium)` | 10.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[0]/stages[1]/surface_temperature (m1 helium)` | 4700.0 K | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[0]/ending/remnant_mass (m1)` | 0.6 solar masses | typical textbook figure, unchecked |  |
| to-verify | `stars[1]/stages[0]/core_temperature (m5 hydrogen)` | 27000000.0 K | typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[1]/stages[0]/duration (m5 hydrogen)` | 100000000.0 years | typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[1]/stages[0]/radius (m5 hydrogen)` | 3.0 solar radii | typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[1]/stages[0]/surface_temperature (m5 hydrogen)` | 16000.0 K | typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[1]/stages[1]/core_temperature (m5 helium)` | 130000000.0 K | typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[1]/stages[1]/duration (m5 helium)` | 20000000.0 years | typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[1]/stages[1]/radius (m5 helium)` | 40.0 solar radii | typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[1]/stages[1]/surface_temperature (m5 helium)` | 5000.0 K | typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[1]/ending/remnant_mass (m5)` | 0.9 solar masses | typical value for the white dwarf left by a star of about 5 solar masses, as remembered during the build; no reference checked yet | yes |
| to-verify | `stars[1]/ending/remnant_radius (m5)` | 6000.0 km | estimated during the build from the Nauenberg (1972) approximation to the white dwarf mass-radius relation, as remembered; to be checked against a table of white dwarf radii | yes |
| to-verify | `stars[2]/stages[0]/core_temperature (m15 hydrogen)` | 35000000.0 K | Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper |  |
| to-verify | `stars[2]/stages[0]/duration (m15 hydrogen)` | 11000000.0 years | Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper |  |
| to-verify | `stars[2]/stages[0]/radius (m15 hydrogen)` | 6.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[2]/stages[0]/surface_temperature (m15 hydrogen)` | 30000.0 K | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[2]/stages[1]/core_temperature (m15 helium)` | 180000000.0 K | Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper |  |
| to-verify | `stars[2]/stages[1]/duration (m15 helium)` | 2000000.0 years | Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper |  |
| to-verify | `stars[2]/stages[1]/radius (m15 helium)` | 500.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[2]/stages[1]/surface_temperature (m15 helium)` | 4000.0 K | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[2]/stages[2]/core_temperature (m15 carbon)` | 830000000.0 K | Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper |  |
| to-verify | `stars[2]/stages[2]/duration (m15 carbon)` | 2000.0 years | Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper |  |
| to-verify | `stars[2]/stages[2]/radius (m15 carbon)` | 800.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[2]/stages[2]/surface_temperature (m15 carbon)` | 3600.0 K | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[2]/stages[3]/core_temperature (m15 neon)` | 1600000000.0 K | Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper |  |
| to-verify | `stars[2]/stages[3]/duration (m15 neon)` | 0.7 years | Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper |  |
| to-verify | `stars[2]/stages[3]/radius (m15 neon)` | 800.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[2]/stages[3]/surface_temperature (m15 neon)` | 3600.0 K | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[2]/stages[4]/core_temperature (m15 oxygen)` | 1900000000.0 K | Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper |  |
| to-verify | `stars[2]/stages[4]/duration (m15 oxygen)` | 2.6 years | Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper |  |
| to-verify | `stars[2]/stages[4]/radius (m15 oxygen)` | 800.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[2]/stages[4]/surface_temperature (m15 oxygen)` | 3600.0 K | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[2]/stages[5]/core_temperature (m15 silicon)` | 3300000000.0 K | Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper |  |
| to-verify | `stars[2]/stages[5]/duration (m15 silicon)` | 18.0 days | Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper |  |
| to-verify | `stars[2]/stages[5]/radius (m15 silicon)` | 800.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[2]/stages[5]/surface_temperature (m15 silicon)` | 3600.0 K | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[2]/ending (m15)` | core-collapse supernova, neutron star | Standard textbook outcome for this mass; reviewer to confirm |  |
| to-verify | `stars[2]/ending/remnant_mass (m15)` | 1.4 solar masses | typical textbook figure, unchecked |  |
| to-verify | `stars[3]/stages[0]/radius (m25 hydrogen)` | 8.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[3]/stages[0]/surface_temperature (m25 hydrogen)` | 37000.0 K | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[3]/stages[1]/radius (m25 helium)` | 800.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[3]/stages[1]/surface_temperature (m25 helium)` | 3800.0 K | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[3]/stages[2]/radius (m25 carbon)` | 1100.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[3]/stages[2]/surface_temperature (m25 carbon)` | 3500.0 K | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[3]/stages[3]/radius (m25 neon)` | 1100.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[3]/stages[3]/surface_temperature (m25 neon)` | 3500.0 K | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[3]/stages[4]/radius (m25 oxygen)` | 1100.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[3]/stages[4]/surface_temperature (m25 oxygen)` | 3500.0 K | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[3]/stages[5]/radius (m25 silicon)` | 1100.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| to-verify | `stars[3]/stages[5]/surface_temperature (m25 silicon)` | 3500.0 K | typical value added during the build from general textbook ranges; no reference checked yet | yes |
| draft | `stars[3]/ending (m25)` | core-collapse supernova, black hole | Whether a star of 25 solar masses leaves a black hole depends on the model. Reviewer to rule, or to pick a different starting mass for the black hole case. |  |
| draft | `stars[3]/ending/remnant_mass (m25)` | 5.0 solar masses | placeholder; the reviewer sets this |  |
| to-verify | `spectral_lines (all nine lines)` | nm | Air wavelengths as printed in general chemistry textbooks; unchecked against NIST. One field per line, so vacuum values can be swapped in. |  |
| draft | `origin (data/origin/origin.json, all 118 elements)` | categories | Draft assignment written from memory of Jennifer Johnson's Origin of the Elements chart. It has NOT been transcribed from the chart. Replace it with a checked transcription before any student sees the tool. |  |

## 2. Added to the data during the build

All additions carry a `source` and a status of `to-verify` or `draft`. No source was invented: where no reference was checked, the source says so.

- **`data/stars.json`**, a fourth star: **5 solar masses** (`m5`), added on the owner's request for more stars. It is marked `optional`, so the completion code still needs only the first three; every value is `to-verify`, with a source that says no reference was checked. It also brings `ending.remnant_radius`, a white dwarf radius for this star (about 6,000 km for 0.9 solar masses, from the Nauenberg approximation as remembered): a heavier white dwarf is smaller, so the general `white_dwarf_radius` (7,000 km) is used only where a star has no value of its own.
- **`data/stars.json`**: a `radius` (solar radii) and a `surface_temperature` (K) for every stage of every star, because the brief asks for the star's color and size to change by stage and for Wien's law from the surface temperature. The Sun's values follow the IAU 2015 nominal values; the others are typical textbook figures, marked as such. The giant and supergiant radii are the least certain.
- **`data/constants.json`**: `sun_surface_temperature` (5772 K, IAU 2015 nominal, for the color of the Sun drawn beside each star), `planck_constant` and `boltzmann_constant` (SI, for the blackbody curve), `hydrogen_molar_mass` (1.00794 g/mol, the value `tools/check.py` uses) and `h2_molar_mass`, `days_per_year` and `days_per_month` (for the timeline's log scale), `visible_range`, and `display_rgb_wavelengths` (a rendering choice for the star's on-screen color, marked `draft`).
- **`data/text.json`** (new file): every sentence of science text the tool shows (captions, cards, feedback, questions, the description of the 3D view, the About box) and the formulas as TeX. Status `draft`.
- **`data/prelab.json`**: a `reading` for each section (the pre-lab prose), `diagram` labels and explorer `help` text. The `points`, explorers and questions are unchanged.
- **`data/config.json`**: `minutes_per_star` (15, an estimate for the pre-lab's “Before you start”), with a note.

## 3. Text written during the build that the owner has not read

- `data/text.json`: all of it.
- `data/prelab.json`: the ten readings (111 to 147 words each), the diagram labels and the explorer help.
- `prelab/template.html`: the header, the “Before you start” section (credit, controls, what you need, progress and privacy) and the explorer interface text.
- `tools/build-prelab.mjs`: the text descriptions (`aria-label`) of the seven pre-lab diagrams.
- `index.html`: the start screen, the Graphics and About dialogs, and the privacy note.
- `src/codescreen.js`: the code screen.
- `data/worksheet.json`: the worksheets' headings, instructions and the choice of what they cover (the equations of the 1 and 15 solar mass runs; three reactions for the energy part). The questions and answers themselves are the tool's own (`src/questions.js`).
- `index.html`: the “Without a connection” note in the About box.

## 4. Open questions for the reviewer

- **25 solar masses:** the data leaves open whether this star leaves a black hole (`stars[3]/ending`, `draft`) and sets a placeholder remnant mass of 5 solar masses. The horizon radius on screen (14.8 km) follows from that mass.
- **Nickel-56 decay (`d1`):** the data notes that electron capture is the main channel and that the reviewer decides which form the tool shows. The tool shows the equation as it is in the data (electron capture).
- **Origin table:** draft data written from memory of the published chart. The periodic table shows a “Draft data” badge on the origin coloring, and the closing prompts in Elements mode are answered from it.
- **Reaction energies** include positron annihilation (atomic masses); the tool says so wherever an energy appears. Steps with negative energies (`he1`, `c3`, `ne1`, `ec1`) are shown as steps that absorb energy.
- **Surface temperatures and radii** in section 2 need checking before the colors and sizes in the 3D view can be trusted.

## 5. Rendering choices (not science values)

The Sun beside each star and the whole star beside the cut-open one are drawn at the true scale of the data (the scale bar follows when both stars are made smaller to fit); only their placement is chosen. When the Sun would be under 3 pixels across, a ring marks where it would be and the label says it would be smaller than a dot. When the star is less than twice the Sun's radius, the Sun is not drawn. These are drawn for effect and are labeled in the tool where they appear: the radii of the layers in the cutaway (“Shell thickness not to scale”), the colors of the layers, the size and shape of the glowing shells at the endings (“Illustration”), the strength of the light bending around the black hole (“Illustration”), the faint band of distant starlight behind the scene, and the display colors of the white dwarf and the neutron star (the data has no temperatures for them).

## 6. Proofreading notes (second night)

I read every sentence in `data/text.json` and the ten pre-lab readings against the data and the brief's reading level. Corrected:

- The horizon radius depends only on the mass **for a black hole that does not spin**; spin changes it too. Added in the horizon card, the black-hole caption and the pre-lab's last reading.
- Light tab, for a peak outside the visible range: the visible light is *tinted* toward the nearer end of the spectrum (a hot star looks blue-white, not violet). The earlier sentence said the color was "set by" that end.
- Two Energy-tab sentences repeated their own unit ("…releases 26.73 MeV per helium-4 nucleus formed" after "One helium-4 nucleus…"; "to liquid water" twice).

Left for the owner or the reviewer, because they are simplifications rather than errors:

- **Supernova caption:** "the infalling layers rebound off the collapsed core" is the textbook core-bounce picture; current models say neutrinos from the new neutron star drive the explosion.
- **1 solar mass, nebula caption:** "never gets hot enough to burn carbon" comes from the note in `stars.json`; the star does burn helium in a shell late in life, which the tool does not show.
- **Pressure card:** uses the ideal gas law for the core. Late in a massive star's life, and in a white dwarf, the core is partly or wholly degenerate; the Pauli card covers the white dwarf.
- **The iron-group limit** is kept qualitative in every mode, as the brief asks for the two introductory modes; the `genchem` chart shows the energies.

## Decisions made during the build

- Science text lives in `data/text.json`, so nothing scientific is typed into `src/`; the pre-lab readings live in `data/prelab.json` beside the points they teach.
- The star's on-screen color is its blackbody brightness at three display wavelengths (`display_rgb_wavelengths`, draft), with a contrast curve in the shader.
- Timeline: each stage's width is proportional to log₁₀ of its duration in units of a tenth of a day, so the shortest stage still shows; a bracket shows one factor of 10. The ending's segments are not on the time axis and say so.
- Every equation, card and question is an item in the run. A star is finished when the summary is reached and every item that needs an answer is answered, or shown after three tries.
- With “Pause at each equation” on, Continue on an unanswered item moves focus to its answer box instead of moving on; with it off, the animation never waits and open items are listed in the panel and the summary.
- Keyboard users land in the answer box when the run stops at a new item, and on Continue after answering; pointer users are left where they are, so phones do not pop up a keyboard.
- Elements mode asks for the protons of the blank's nucleus (when the data hides its atomic number or symbol) or its neutrons (when it hides the mass number). For `ec1`, whose blank is a free neutron, it asks how many protons a neutron has.
- Net equations (`ppnet`, `cnonet`, `henet`) have no blank in the data, so they are shown to read and check.
- The two half-life questions are multiple choice, with options made from the half-lives in the data.
- The closing prompts accept any origin category the data lists for the element.
- The “Beyond iron” card with `n1` and `n2` comes in every run, before the summary, including the star of 1 solar mass.
- The black disc is drawn at the horizon radius from r = 2GM/c², not the larger shadow, so the scale bar and the number agree. A faint band of distant starlight brightens behind it, so the black disc and the bending show against the sky.
- The Light tab's line matching is practice and does not count toward finishing a star.
- The pre-lab self-check shows the `why` text after any choice, right or wrong.
- The “not yet registered” warning uses the model game's sentence without its “Graybox build:” prefix: “This tool's code is not registered in the instructor's checker yet.”
- The completion code's date is the day the code is shown, because only the list of finished stars may be stored, not when they were finished.
- The code is also offered on the start screen once all three stars in a mode are finished.
- Switching stars in the top bar asks first if answered work on an unfinished star would be lost.
- Below 560 px the periodic table scrolls sideways instead of shrinking its cells below reading size.
- KaTeX stays, for the formula cards (as in the earlier lab), but it runs when `app.js` is built (`tools/build-app.mjs`): the page loads KaTeX's style sheet and fonts and none of its code, which makes the first load about a quarter smaller. A formula KaTeX cannot read stops the build.
- The test scripts in `test/` need Playwright and a static server; they are not part of `npm run build`.
- Sound is added for effect (space carries no sound), and the tool says so when sound is turned on. It is off by default.
- With `prefers-reduced-motion`, the zooms between scales and the star's change of size happen at once instead of sweeping; the supernova gets a dim fade instead of a flash.
- If the graphics check cannot collect 90 frames within its time limit, it judges the device on the frames it did get (at least 15), so a weak device lands on Low instead of staying on Medium.
- Every font the page can use is preloaded, so nothing is requested after the page has loaded.
- Screen readers: the hidden description of the 3D view is read once per beat (and when the cutaway is turned on or off), after the view has settled, instead of at every step of a zoom; the visible copy in the Star tab still follows the view. It now names the star by its mass (“Helium burning: the star of 15 solar masses appears orange-red…”) instead of its main-sequence description, which was wrong after the first stage. The “Now” badge is read as “, now”; the visible digits of the blank are not read twice; the balance sums are read with pauses; the item list says “to do” instead of “open”; the clock plot is a slider whose value is read out; the periodic table's card is no longer a live region, since each cell's name already says everything on the card. Checked with the accessibility tree in Chromium, not with a screen reader on a real device.
- Use without a connection: `sw.js` keeps the site's own files once a page has been opened online. Online it always fetches the newest files first and uses its copy only when the network is off or takes longer than four seconds, so a corrected value reaches students on their next load. The About box says so under “Without a connection”.
- The origin colors are lighter than a first draft so the dark symbols in colored cells keep at least 4.5:1 contrast, even on a pattern stripe.
- The cutaway's layer names sit in a column beside the star with leader lines to each layer.
- On High and Medium the view goes through three.js post-processing (render, light bending, bloom, tone mapping); Low renders directly and skips bloom.
- Convection cells appear only on cool surfaces (fading out above about 6,000 K); hot blue stars have radiative outer layers and are drawn calm. Starspots likewise appear only on cool stars. Both are rendering choices.
- The supernova cloud's color cools from white to red as it expands, and the planetary nebula has a brighter ring at its waist. Both are drawn for effect and labeled "Illustration".
- On Low the sky band is smooth and the glowing shells skip their second noise layer, to keep Low light (`test/tiercost.mjs` measures the tiers).
- The panels over the 3D view are 88% opaque, so their text meets AA even when the view behind them is white (during the supernova flash).
- Once a run has reached its summary, an answered item offers "Next open item" (or "back to the summary"), so open items left by running with the pause off can be finished in turn.
- The pause switch lives in the top bar, which shows once a run starts; the start screen does not have it. The setting is remembered from the last run.
- GitHub runs `tools/check.py`, the build (the committed built files must match the source), and the browser tests, accessibility audit included, on every push to `main` and every pull request.

