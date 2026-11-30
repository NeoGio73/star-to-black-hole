# Decisions for the owner

Each item is a choice the build could not make for you. For each one: what the tool does now, the options, what changes, and my recommendation. Answer in a message or edit this file. I make the data edits, rebuild, and run every check.

Values you can change yourself are named by file and key. After any data edit, run `npm run build` and `python3 tools/check.py`.

---

## 1. The origin table (done on 30 November; a quick look)

**Done.** I downloaded the full-size chart from the SDSS blog post, at your request. I measured the colored area of every cell and transcribed all 92 elements on it (hydrogen to uranium), each with its sources and their shares. The table is now `sourced`, and the "Draft data" badge is gone. 58 elements differed from the old draft (`REVIEW.md`, section 1b).

**Worth a glance:** five near-even cells.
- **Calcium, cadmium, praseodymium and tungsten:** each now carries a note that its order is uncertain.
- **Lead:** listed with dying low-mass stars first, as the post's text says.

**Your choice:** the closing questions accept any source with at least 25% of the element, so a 7% share (gold from low-mass stars) is not a right answer. Keep 25%, or change `accept_share` in `origin.json`.

Your answer:

---

## 2. Which star leaves the black hole? (done on 30 November; confirm)

**Done, at your request.** OpenStax Astronomy 2e, Table 23.1 gives a neutron star for stars of 10 to 40 solar masses and a black hole above 40. So:
- **A new star of 60 solar masses** now takes the black-hole ending. Its stage durations come from Limongi and Chieffi 2018 (ApJS 237, 13; arXiv:1805.09640, Table 5), and its size and surface temperature are calculated from the same table. Its core temperatures are still `to-verify`: no source found gives them for 60 solar masses, so it uses the 25 solar mass values, with a note saying so.
- **The model shows a real change of picture.** At the Sun's metallicity the star loses all its hydrogen to winds during helium burning. It becomes a Wolf-Rayet star: smaller than the Sun, about 200,000 K, and about 700,000 times as bright. The tool shows this: helium outer layers in the cutaway, its own caption, and the Sun drawn beside it, larger than the star.
- **The 25 solar mass star** now ends as a neutron star (about 1.4 solar masses, `to-verify`). Your LBNL stage values are unchanged.
- **The completion code** needs the 1, 15 and 60 solar mass stars. The 5 and 25 are extras, so students still finish three stars.

**Still open**
- **The black hole's mass.** 17 solar masses (`to-verify`) is the star's whole final mass in the model. Limongi and Chieffi assume such stars collapse whole without exploding; the tool, following OpenStax, shows a supernova first, which would leave a lighter black hole. The horizon radius on screen (50 km) follows from the mass. Keep 17, or give the reviewer's figure.
- **Required stars.** Keep the code on 1, 15 and 60? Or make it all five, or 1, 15, 25 and 60? Each star's `optional` flag in `data/stars.json` is the switch.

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

## 6. The extra stars (5 and 25 solar masses)

**Now.** Two stars are marked `optional`: students can run them, and the start screen calls them extras, but the completion code does not need them.
- **5 solar masses:** a blue-white star that ends as a white dwarf of about 1.0 solar masses, about Sirius B's mass and size (5,600 km), smaller than Earth. Since the second source check (30 November), its lifetimes come from the Geneva grid (Ekström et al. 2012) and its white dwarf from Cummings et al. 2018 and Sirius B; its core temperatures, radii and surface temperatures are still `to-verify` (`REVIEW.md`, section 1c).
- **25 solar masses:** your original third star. It now ends as a neutron star (item 2).

**Choices**
- **The 5 solar mass star:** keep it, change its mass, or remove it.
- **Required or optional:** as in item 2.

Your answer:

---

## 7. The answer key, and the print page

**Now.** Three worksheets are published with the site (`worksheet/elements.html`, `nuclear.html`, `genchem.html`, linked from the About box): each star's stages, every equation of the 1 and 15 solar mass runs, the closing questions of the mode, and (since 30 November) a part on the HR diagram; General Chemistry I adds energy from mass, Wien's law and a brightness from radius and temperature. The answer key is made from the same questions by `npm run key` into `answer-key/`, which git ignores, so it is not in the public repository or on the site. I sent you the three keys as files.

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
- **Radii and surface temperatures.** I added these for every stage so the star's size and color can change. The 1, 15 and 60 solar mass stars' values are now sourced or calculated; the 5 solar mass star's are still `to-verify`, and the 25 solar mass star's wait on item 9 (`REVIEW.md`, sections 1a and 1c).
- **Hydrogen's molar mass.** The data uses 1.00794 g/mol (inside the official CIAAW interval, and the value the check script uses); current textbooks and periodic tables print 1.008. Switch to 1.008 so the Energy tab matches what students see? Nothing shown at three or four significant figures changes.

Your answers:

---

## 9. The 25 solar mass star: red supergiant or Wolf-Rayet star?

**Now.** The tool shows the 25 solar mass star as a red supergiant from helium burning to the end: 800 to 1,100 times the Sun's radius, 3,500 to 3,800 K. These are typical figures, still `to-verify`. It ends as a neutron star.

**What the models say.** Both modern model grids make it a red supergiant for part of its helium burning, and both have its winds strip most of its hydrogen afterwards. They disagree on how far:
- **Limongi and Chieffi 2018**, the source of the 60 solar mass star: by the end of helium burning it has no hydrogen left at its surface. It is a Wolf-Rayet star like the 60 solar mass star: about 145,000 K and smaller than the Sun, to the end.
- **Ekström et al. 2012** (the Geneva grid): stars of 25 to 40 solar masses "evolve back to the blue after a red supergiant phase", keeping some hydrogen.
- **Weaver, Zimmerman and Woosley 1978**, older models with weaker winds: still a red supergiant at carbon ignition (960 solar radii, 4,360 K).

**Options**
- **A. Keep the red supergiant to the end** (now). The textbook picture and the simplest. Students already meet a red supergiant in the 15 solar mass star; this one is a larger version of it.
- **B. Follow Limongi and Chieffi, as for the 60 solar mass star.** Every value comes from one table, and the star becomes a Wolf-Rayet star from helium burning on. It would then look much like the 60 solar mass star, apart from its ending (a neutron star, not a black hole).
- **C. Red supergiant in helium burning, then hot and stripped.** The helium stage keeps a red supergiant; the late stages take Limongi and Chieffi's values, with a caption saying the winds have blown its outer layers away. Closest to what both grids share, but it mixes sources within one star.
- **D. Remove the star.** It is an extra: the completion code does not need it.

**What changes:** only the 25 solar mass star's `radius` and `surface_temperature` in `data/stars.json` (and, for C, one `remark`). I would source every new value as for the 60 solar mass star, and the HR diagram, worksheets and key follow by themselves.

**My recommendation:** A for now, with its values left flagged. The choice is about the outer layers only, and the tool teaches the core. If you or the reviewer prefer the modern picture, C shows students that heavy stars can lose their outer layers before they explode.

Your answer:
