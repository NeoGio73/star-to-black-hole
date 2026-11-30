# Decisions for the owner

Each item is a choice the build could not make for you. For each one: what the tool does now, the options, what changes, and my recommendation. Answer in a message or edit this file. I make the data edits, rebuild, and run every check.

Values you can change yourself are named by file and key. After any data edit, run `npm run build` and `python3 tools/check.py`.

---

## 1. The origin table (blocks student use)

**Now.** `data/origin/origin.json` is marked `draft`, written from memory of Jennifer Johnson's chart. The periodic table shows a "Draft data" badge on the origin coloring, and the summary and the three closing questions in Elements mode are answered from this table.

**What I checked.** Johnson's 2017 post on the SDSS blog (https://blog.sdss.org/2017/01/09/origin-of-the-elements-in-the-solar-system/) makes these statements in its text. All agree with the draft:
- lithium: mostly dying low-mass stars, some Big Bang, a little cosmic-ray fission;
- chromium and manganese: not only massive stars;
- iron: both massive stars and exploding white dwarfs;
- lead: mostly dying low-mass stars;
- gold: mostly merging neutron stars;
- technetium and promethium: no stable isotopes.

The other elements need the chart itself, which is only an image. Downloading it was refused by this session's permission settings.

**Also:** the chart's address in `data/origin/CREDITS.md` (`www.astronomy.ohio-state.edu/johnson.3064/nucleo/`) now returns "404 Not Found". The SDSS blog post above has the same chart.

**Options**
- **A. Let me transcribe it from the chart image** (recommended). Allow the download of `https://live-blog-sdssorg.pantheonsite.io/wp-content/uploads/2017/01/periodic_table.png` and I will read each element's areas, record the sources main-first, cite the image as the source, and list every element where the areas are close so you can look at those first. Status would become `to-verify` until you have looked.
- **B. Check it yourself** against the chart. `print.html` section 5 lists all 118 rows with a notes column.
- **C. Keep the draft** with the badge.

And: shall I add the SDSS blog address to `data/origin/CREDITS.md` and the About box, beside the old one?

Your answer:

---

## 2. Does the 25-solar-mass star leave a black hole?

**Now.** It does, with a remnant of 5 solar masses that the data marks as a placeholder (`stars.json`, the 25 solar mass star's `ending`, status `draft`). The horizon radius on screen, 14.8 km, follows from that mass.

**Options**
- **A. Keep the black hole**, and give the remnant mass (the horizon radius follows).
- **B. Make it a neutron star**, and add a heavier star for the black hole (for example 40 solar masses). That needs that star's stages and values from the reviewer.
- **C. Keep the black hole but change the starting mass** to one where the outcome is less model-dependent.

**What the source check found (30 November):** OpenStax Astronomy 2e, the free textbook many introductory courses use, says in Table 23.1 that stars of 10 to 40 solar masses end in a supernova that leaves a **neutron star**, and only stars above 40 solar masses leave a black hole. A student who reads that table will see the tool disagree with it.

**My recommendation, changed:** C, with a starting mass above 40 solar masses for the black-hole star, so the tool agrees with the textbook and keeps all three endings. That star needs its stage values; I can look for a source with them, or the reviewer can supply them. Until then, keep the 25 solar mass star as it is (`draft`), and the About box keeps saying the outcome depends on the model.

Your answer:

---

## 3. Which form of the nickel-56 decay?

**Now.** `d1` is shown as electron capture, as written in the data (`reactions.json`): nickel-56 plus an electron gives cobalt-56 and a neutrino. The data's note says electron capture is the main channel and the reviewer decides.

**Options**
- **A. Electron capture** (now). This is what actually happens most of the time.
- **B. Positron emission**: nickel-56 gives cobalt-56, a positron and a neutrino. It matches the positron emissions students meet earlier in the run, and the atomic-number bookkeeping is the same.

**What changes:** only `d1` (and, if you like, `d2`) in `reactions.json`. The energy, worked from atomic masses, stays the same, and the check script confirms the balance.

**My recommendation:** A, because it is what happens. It also teaches electron capture, which the collapse (`ec1`) uses too.

Your answer:

---

## 4. Extra credit and the completion code

**Now.** The points are 3 for Elements, 3 for Nuclear equations and 6 for General Chemistry I (`config.json`, `extra_credit_points`, from your first figure of 6 for the whole tool). The prefixes BE, BN and BG are not yet in your private checker, so the code screen shows the "not registered" warning (`features.code_registered: false`).

**To do:**
- Confirm or change the points.
- Add BE, BN and BG with their secrets to your checker, then set `code_registered` to `true`.

Your answer:

---

## 5. Four simplifications in the text

These are listed in `REVIEW.md` section 6. They are fine for introductory chemistry, but you or the reviewer may want them changed:
1. **The supernova "rebound".** The caption gives the textbook core-bounce picture. Neutrino heating is the modern view. Woosley and Janka (2005), the source now cited for the 15 solar mass star, say so directly: once it was thought the bounce itself was the origin of the explosion, but "Now it is known that this does not occur"; the shock stalls. OpenStax (section 23.3) still describes the rebound.
2. **The 1 solar mass star** "never gets hot enough to burn carbon". True, but the late helium-shell burning is not shown.
3. **The pressure card** uses the ideal gas law; late cores and white dwarfs are degenerate (the Pauli card covers the white dwarf).
4. **The iron-group limit** is qualitative in every mode, with the energy chart in General Chemistry I.

For each: keep, or tell me the change.

Your answer:

---

## 6. The new star

**Now.** A star of **5 solar masses** is in the tool: a blue-white star that burns hydrogen by the CNO cycle, then helium, and ends as a white dwarf of about 0.9 solar masses, smaller than the Sun's (about 6,000 km against 7,000 km): a heavier white dwarf is smaller. It shows that the white-dwarf path covers more than Sun-like stars, and how much faster a heavier star lives (100 million years on hydrogen against 10 billion). Every value is `to-verify`, with a source that says no reference was checked (`REVIEW.md` section 1 lists them).

It is marked `optional` in `data/stars.json`: students can run it, the start screen calls it an extra, and the completion code still needs only the 1, 15 and 25 solar mass stars.

**Choices**
- **Mass.** Keep 5 solar masses, or another (for example 3, or one just under the white-dwarf boundary of about 8).
- **Completion code.** Keep it optional, or make it required (remove `"optional": true`; the code then needs all four, and the pre-lab and code screen say so by themselves).

Your answer:

---

## 7. The answer key, and the print page

**Now.** Three worksheets are published with the site (`worksheet/elements.html`, `nuclear.html`, `genchem.html`, linked from the About box): each star's stages, every equation of the 1 and 15 solar mass runs, and the closing questions of the mode (plus energy from mass and Wien's law in General Chemistry I). The answer key is made from the same questions by `npm run key` into `answer-key/`, which git ignores, so it is not in the public repository or on the site. I sent you the three keys as files.

**But:** `print.html`, the reviewer's page, is public and linked from the About box, and it shows every equation complete. A student who finds it has most of the nuclear-equation answers. (The tool's own code also contains every answer, as any web page that checks answers must; that takes more effort to read.)

**Options**
- **A. Keep `print.html` public** but drop its link from the About box (recommended until the review is done). It stays reachable for you and the reviewer by its address.
- **B. Keep it as it is.** The tool already shows the worked answer after three tries, so the equations are not secret in the tool either.
- **C. Take it off the site** and keep it in the repository for the reviewer only (it would no longer open from the published address).

Your answer:

---

## 8. Smaller things

- **Title.** "Star to Black Hole" is a working title (`config.json`, `title`). Keep or change.
- **Minutes per star.** `minutes_per_star: 15` is my estimate for the pre-lab's "Before you start". Change after you have timed a run.
- **The "not registered" warning.** It uses your game's sentence without its "Graybox build:" prefix. Keep or reword.
- **The pause switch** ("Pause at each equation") is in the top bar, which appears once a run starts. Should the start screen have it too, for running on a projector?
- **Radii and surface temperatures.** I added these for every stage so the star's size and color can change. The source check confirmed the 1 solar mass star's and the 15 solar mass star's red-supergiant values; the rest are still `to-verify`, with notes giving the nearest source found (`REVIEW.md`, sections 1 and 1a).
- **Hydrogen's molar mass.** The data uses 1.00794 g/mol (inside the official CIAAW interval, and the value the check script uses); current textbooks and periodic tables print 1.008. Switch to 1.008 so the Energy tab matches what students see? Nothing shown at three or four significant figures changes.

Your answers:
