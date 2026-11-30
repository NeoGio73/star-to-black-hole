# Instructor guide

How to use the tool in a course: what students practice in each mode, how long it takes, how to use the worksheets, which simplifications to mention, and how completion codes work. Setup, links and embedding are in `README.md`; open choices are in `DECISIONS.md`; the science review is in `REVIEW.md`.

This guide gives no answers. The answer key is made privately with `npm run key` (see "The worksheets" below).

## At a glance

| Mode | Course | The code needs | Answers to give (1 + 15 + 60 solar masses) | Points |
|---|---|---|---|---|
| Elements (`?mode=elements`) | Introductory chemistry, the periodic table | 3 stars | 11 + 32 + 32 | 3 (code BE) |
| Nuclear equations (`?mode=nuclear`) | Introductory chemistry, nuclear chemistry | 3 stars | 8 + 31 + 31 | 3 (code BN) |
| Energy and light (`?mode=genchem`) | General Chemistry I | 3 stars | 8 + 31 + 31 | 6 (code BG) |

The 5 and 25 solar mass stars are extras: students may run them, and the code does not need them. Points, prefixes and which stars count are set in `data/config.json` and `data/stars.json`; the counts above are from the data as of 30 November 2026.

## What students practice, by mode

These lists describe what the tool asks students to do. They are not the course's official objectives: match them to your syllabus.

### Elements

Students will be able to:
- read nuclear notation and count the protons and neutrons in a nucleus;
- explain that the number of protons decides the element, so fusion that adds protons makes a new element;
- follow a star building heavier elements stage by stage, from hydrogen to the iron group, and say (without numbers) why fusion stops there;
- name the cosmic source of familiar elements (the calcium in bones, the iron in blood, the gold in a ring) from the periodic table colored by origin;
- read an HR diagram: where a star sits and which way it moves as it ages.

In the tool: one question about the new nucleus at each fusion step, then three closing questions on where elements come from. The pre-lab has six sections for this mode.

### Nuclear equations

Students will be able to:
- complete a nuclear equation by keeping the mass numbers and the atomic numbers equal on both sides (each equation has one blank: a mass number, an atomic number or a symbol);
- recognize the particles in stellar reactions: proton, neutron, positron, electron, neutrino and gamma ray, and the two ways a proton becomes a neutron (positron emission, electron capture);
- work with half-life: the fraction of nickel-56 left after a whole number of half-lives (two questions at the supernova);
- explain why light nuclei release energy by fusing and very heavy ones by splitting, and why a massive star's core collapses after silicon burning;
- read an HR diagram.

The pre-lab has nine sections for this mode.

### Energy and light (General Chemistry I)

Everything in Nuclear equations, and students will be able to:
- find the energy of a nuclear reaction from the mass difference, in MeV and in kJ/mol (the tool works it for every step; the worksheet asks students to do three), and compare it with the energy of burning hydrogen (Energy tab);
- connect gas pressure to temperature with the ideal gas law (the pressure card), and explain what holds up a white dwarf (the Pauli exclusion principle);
- use Wien's law to find the wavelength at which a star shines brightest from its surface temperature;
- match a star's dark absorption lines to elements (Light tab);
- work out a star's brightness from its radius and surface temperature, L = R²T⁴ in units of the Sun's (HR tab).

The pre-lab has all eleven sections for this mode.

## Planning the time

- **Pre-lab:** about 15 minutes (`prelab_minutes` in `data/config.json`). It is ungraded and saves nothing; the self-check at the end shows why each answer is right or wrong. Assign it before the tool.
- **The tool:** the configuration's estimate is 15 minutes per star (`minutes_per_star`), not yet timed with students (`DECISIONS.md`, item 8). The 1 solar mass star is much shorter (8 to 11 answers); the 15 and 60 solar mass stars take about 31 answers each. Plan on 40 to 60 minutes for the three stars the code needs, more with the worksheet.
- **Wrong answers cost nothing.** After three tries the tool shows the worked answer and the student goes on, so no one gets stuck.

Three ways to run it:
1. **As homework:** the pre-lab, then the three stars, with the worksheet if you want written work. Students can stop and come back: finished stars are remembered in the same browser.
2. **In one class period:** assign the pre-lab beforehand. In class, run the 15 solar mass star together on a projector with **Pause at each equation** on (top bar), and let students answer aloud or on the worksheet. Students finish the 1 and 60 solar mass stars at home.
3. **As a lab:** the worksheet is the handout and the tool is the apparatus; students hand in the worksheet.

On a projector: `N`, `P` and `C` step to the next or previous stage and turn the cutaway on or off; the Space bar plays and pauses. A link such as `?mode=nuclear&star=m15` opens a star directly. Add `&tier=low` on an older machine.

What to tell students:
- Progress is kept only in the browser and on the device where they did the work. A different device, a different browser or a private window starts from the beginning.
- The first visit needs a connection; after that the pages also open offline in the same browser.
- Sound is off until they turn it on, and nothing needs it.

## The worksheets

Three worksheets, one per mode, are published with the tool (`worksheet/elements.html`, `nuclear.html`, `genchem.html`, linked from the About box). Each has:
- the stages of every star: fuel, products, core temperature and how long each stage lasts, and what the star leaves behind;
- every equation of the 1 and 15 solar mass runs, asked as the tool asks it (the heavier stars repeat the 15 solar mass star's steps);
- the mode's closing questions: where the elements come from (Elements) or half-life (the other two);
- the HR diagram: where the 1, 15 and 60 solar mass stars start and end, which way they move, and two short written answers;
- in Energy and light, also energy from atomic masses, Wien's law and a brightness from radius and temperature.

Because the tool checks every answer, a completed worksheet mostly records work the tool has already confirmed. The parts the tool does not check are the written HR questions and, in Energy and light, the energy and brightness calculations: grade those.

**The answer key.** `npm run key` writes the key for all three modes to `answer-key/`, which git ignores, so it never reaches the public repository or the site. Print it or keep it in a private folder; do not post it on a course page. The worksheets and the key are made from the data, so after any change to the data run `npm run build` and `npm run key` again, and reprint.

Note that `print.html`, the reviewer's page, is public and shows every equation complete (`DECISIONS.md`, item 7).

## Simplifications to mention

The tool simplifies in places that suit introductory chemistry. Students who read further will meet the fuller picture, so it helps to name these. The About box in the tool states several of them.

1. **The supernova "rebound".** The tool gives the textbook picture: the collapsing core bounces and drives the explosion. The modern view is that the bounce shock stalls and is revived by heating from neutrinos.
2. **Silicon burning** is shown as a ladder of helium-4 captures up to nickel-56. In a real star, gamma rays break some nuclei apart and the pieces are captured by others; the ladder shows the net result.
3. **Which stars leave black holes.** The tool follows OpenStax Astronomy 2e: 10 to 40 solar masses leave a neutron star, heavier stars a black hole. Models differ; some have stars above 25 solar masses collapse whole, with no supernova. The 60 solar mass star's black hole (17 solar masses) is the star's whole final mass, so it is an upper limit: an explosion would leave less.
4. **Reaction energies** come from atomic masses, so they include the energy released when positrons meet electrons; the energy carried off by neutrinos is not subtracted.
5. **The 1 solar mass star** stops after helium burning in its core. The later burning in shells around the core is not shown.
6. **The pressure card** uses the ideal gas law. Late cores and white dwarfs are degenerate, which the Pauli card covers for the white dwarf.
7. **The iron-group limit** is explained without numbers in every mode; Energy and light adds the energy chart.
8. **The 3D view is an illustration.** The star's size and color follow the data, and the Sun is drawn beside it at the same scale; the thickness of the layers in the cutaway is not to scale, and the glowing shells at the end are drawn for effect.
9. **Where the elements come from.** Each source's share was measured from the areas on Jennifer Johnson's chart and is shown to the nearest 5%. The "merging neutron stars" source stands for the rapid neutron-capture process, whose site is still debated. The closing questions accept any source with at least 25% of an element.
10. **The HR diagram** works out brightness from the radius and surface temperature in the data. The 15 solar mass star has one set of surface values for its last four stages, so its point does not move while its core burns carbon, neon, oxygen and silicon.
11. **Nickel-56 decay** is shown as electron capture (`DECISIONS.md`, item 3).
12. **The 25 solar mass star** stays a red supergiant to the end. Modern models have its winds strip much or all of its hydrogen first (`DECISIONS.md`, item 9).
13. **Values still to verify.** Some values (29 on 30 November 2026) are typical textbook figures that have not yet been checked against a source. `?review=1` marks each with a ⚑ and its source; `REVIEW.md` lists them.

## Completion codes and how to check them

**What students see.** When every star the code needs is finished in a mode, the star's summary offers **Get your completion code**. The student types a course username (the sign-in name, not the email address) and gets a code such as `BN-XXXX-XXXX`, with the points and the date underneath. They enter the username and the code in the course assignment.

**How the code is made.** With the scheme of the owner's other games (`src/code.js`, copied unchanged): SHA-256 of `secret|username|PREFIX|half-points|date`, the first 40 bits written as 8 characters (no 0, O, 1 or I) and shown as `PREFIX-XXXX-XXXX`. The username is trimmed, lowercased, its spaces removed and anything from an `@` on dropped. The date is the student's device date, as `YYYY-MM-DD`. Each mode has its own prefix and secret in `data/config.json`.

**Checking.**
1. Add the prefixes BE, BN and BG, with their secrets from `data/config.json` (`code_secret`), to your private checker.
2. Set `features.code_registered` to `true` in `data/config.json` and rebuild. Until then the code screen warns students that the code is not registered yet.
3. For each submission, the checker recomputes the code from the username, the mode's points and the date. A code made just before midnight and submitted after it carries the earlier date, so if a code fails, try the day before as well.

**Limits.** The tool must know the secret to make the code, so the secret is in the public files, as in the other games. A code shows that a student reached the end of the three stars in that browser; it is not proof against a determined student. Nothing is stored on a server, so there is no record to look up.

To turn codes off, set `features.completion_code` to `false`: the code screen and every mention of points disappear from the tool and the pre-lab.

## Privacy and accessibility

- **Nothing about students is recorded or sent.** The browser keeps only the settings (pause, sound, graphics) and which stars are finished in each mode. The username for the code stays in memory while the code screen is open and is never saved.
- **Accessibility.** Everything works from the keyboard. The 3D view has a written description that changes with each stage, and every chart has a text alternative. Controls are at least 44 pixels high, motion is reduced when the device asks for it, and nothing depends on sound. The tool, the pre-lab and the worksheets pass an automated WCAG 2.2 AA audit (`test/a11y.mjs`); a check with a real screen reader is still worth doing.

## If something goes wrong

- **The 3D view does not start.** The device or browser has no WebGL; the page says so and links to the pre-lab. Try another browser or device.
- **It runs slowly.** Choose **Graphics → Low** in the top bar, or add `?tier=low` to the link. `?perf=1` opens a device check whose report can be copied into an email.
- **A student lost their progress.** Progress lives in one browser on one device. A private window forgets it when closed.

## Changing things

Most settings are in the data files: points, minutes and the title in `data/config.json`; which stars the code needs (`optional`) in `data/stars.json`; the share that counts as a right answer (`accept_share`) in `data/origin/origin.json`; what the worksheets cover in `data/worksheet.json`. After any change, run `npm run build` and `python3 tools/check.py`, and `npm run key` for a new answer key.
