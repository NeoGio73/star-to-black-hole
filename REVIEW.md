# Review notes

**Branch:** `claude/focused-allen-olkf6y`. The build is done on this working branch and reaches `main` through pull requests that the owner merges. The build changed no repository settings; the owner turned on GitHub Pages.

**Decisions waiting for the owner** are gathered, with options and a recommendation for each, in `DECISIONS.md`.

This file is for the owner and the physics reviewer. It lists every value that is still marked `to-verify` or `draft`, everything added to the data during the build, the text written during the build that the owner has not read yet, and the decisions the brief did not settle.

## How to review

- **On paper:** open `print.html` and print it (about 34 pages, black and white). It lists, for each star, every stage, value, unit, source and status; every equation with its energy; the constants, atomic masses and origin table; every sentence of science text the tool shows; the pre-lab readings and questions; and every flagged value, each with a notes column.
- **In the tool:** add `?review=1` to the address (for example `index.html?mode=nuclear&star=m15&review=1`). Every value marked `to-verify` or `draft` gets a ⚑ and its source inline. Every value is a button: select it for “About this value” (source and status). The same parameter works on the pre-lab page.
- **Regenerating this list:** `python3 tools/check.py --list` prints the flagged values. The count below matches the check script at the time of writing: **40** (79 before the source check of 30 November 2026, section 1a, which left 35; the 60 solar mass star, section 2, added 7 and its change to the 25 solar mass star's ending removed 1; the origin table, section 1b, is now sourced).

## 1. Values marked to-verify or draft

“Added” marks values that were added during the build (rule 2 of the brief); the rest came with the handoff data.

| Status | Where | Value | Source, and what the source check found | Added |
|---|---|---|---|---|
| to-verify | `constants/hydrogen_molar_mass` | 1.00794 g/mol | standard atomic weight of hydrogen as printed in general chemistry textbooks (the value tools/check.py uses); added during the build — Checked 2026-11-30: 1.00794 lies inside the CIAAW standard atomic weight interval for hydrogen, [1.00784, 1.00811], in force since 2009 (ciaaw.org/hydrogen.htm). Most current textbooks print the conventional value 1.008; the owner may prefer it (DECISIONS.md). | yes |
| to-verify | `constants/days_per_year` | 365.25 days per year | Julian year (IAU definition); added during the build — The Julian year is defined as 365.25 days. The IAU page on units could not be fetched on 2026-11-30 (404), so the definition is not yet cited from a page. Second source check, 30 November 2026: the IAU pages on units have moved and the new ones were not found; still not cited from a page. | yes |
| draft | `constants/display_rgb_wavelengths` | [610.0, 550.0, 465.0] nm (red, green, blue) | rendering choice made during the build: the star's on-screen color is its blackbody brightness at these three wavelengths. Not a measurement. | yes |
| to-verify | `stars[1]/stages[0]/core_temperature (m5 hydrogen)` | 27000000.0 K | typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekström et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment. | yes |
| to-verify | `stars[1]/stages[0]/radius (m5 hydrogen)` | 3.0 solar radii | typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekström et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment. | yes |
| to-verify | `stars[1]/stages[0]/surface_temperature (m5 hydrogen)` | 16000.0 K | typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekström et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment. | yes |
| to-verify | `stars[1]/stages[1]/core_temperature (m5 helium)` | 130000000.0 K | typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekström et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment. | yes |
| to-verify | `stars[1]/stages[1]/radius (m5 helium)` | 40.0 solar radii | typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekström et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment. | yes |
| to-verify | `stars[1]/stages[1]/surface_temperature (m5 helium)` | 5000.0 K | typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekström et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment. | yes |
| to-verify | `stars[3]/stages[0]/radius (m25 hydrogen)` | 8.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 6 solar radii and a surface temperature of 39,800 K for this stage. | yes |
| to-verify | `stars[3]/stages[0]/surface_temperature (m25 hydrogen)` | 37000.0 K | typical value added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 6 solar radii and a surface temperature of 39,800 K for this stage. | yes |
| to-verify | `stars[3]/stages[1]/radius (m25 helium)` | 800.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 68 solar radii and a surface temperature of 15,800 K for this stage. | yes |
| to-verify | `stars[3]/stages[1]/surface_temperature (m25 helium)` | 3800.0 K | typical value added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 68 solar radii and a surface temperature of 15,800 K for this stage. | yes |
| to-verify | `stars[3]/stages[2]/radius (m25 carbon)` | 1100.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage. | yes |
| to-verify | `stars[3]/stages[2]/surface_temperature (m25 carbon)` | 3500.0 K | typical value added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage. | yes |
| to-verify | `stars[3]/stages[3]/radius (m25 neon)` | 1100.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage. | yes |
| to-verify | `stars[3]/stages[3]/surface_temperature (m25 neon)` | 3500.0 K | typical value added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage. | yes |
| to-verify | `stars[3]/stages[4]/radius (m25 oxygen)` | 1100.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage. | yes |
| to-verify | `stars[3]/stages[4]/surface_temperature (m25 oxygen)` | 3500.0 K | typical value added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage. | yes |
| to-verify | `stars[3]/stages[5]/radius (m25 silicon)` | 1100.0 solar radii | typical value added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage. | yes |
| to-verify | `stars[3]/stages[5]/surface_temperature (m25 silicon)` | 3500.0 K | typical value added during the build from general textbook ranges; no reference checked yet — Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage. | yes |
| to-verify | `stars[3]/ending/remnant_mass (m25)` | 1.4 solar masses | the typical neutron star mass: Woosley and Janka 2005 (Nature Physics 1, 147; arXiv:astro-ph/0601261), about 1.4 solar masses; checked 2026-11-30 — A typical figure, as for the 15 solar mass star; a 25 solar mass star may leave a somewhat heavier neutron star. | yes |
| to-verify | `stars[4]/stages[0]/core_temperature (m60 hydrogen)` | 58000000.0 K | Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found. — Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekström et al. 2012 give no central temperatures in their tables; still no source for this mass. | yes |
| to-verify | `stars[4]/stages[1]/core_temperature (m60 helium)` | 230000000.0 K | Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found. — Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekström et al. 2012 give no central temperatures in their tables; still no source for this mass. | yes |
| to-verify | `stars[4]/stages[2]/core_temperature (m60 carbon)` | 930000000.0 K | Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found. — Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekström et al. 2012 give no central temperatures in their tables; still no source for this mass. | yes |
| to-verify | `stars[4]/stages[3]/core_temperature (m60 neon)` | 1700000000.0 K | Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found. — Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekström et al. 2012 give no central temperatures in their tables; still no source for this mass. | yes |
| to-verify | `stars[4]/stages[4]/core_temperature (m60 oxygen)` | 2300000000.0 K | Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found. — Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekström et al. 2012 give no central temperatures in their tables; still no source for this mass. | yes |
| to-verify | `stars[4]/stages[5]/core_temperature (m60 silicon)` | 4100000000.0 K | Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found. — Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekström et al. 2012 give no central temperatures in their tables; still no source for this mass. | yes |
| to-verify | `stars[4]/ending/remnant_mass (m60)` | 17.0 solar masses | the star's whole final mass, 17.0 solar masses, in Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 ≤ [Fe/H] ≤ 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30 — An upper limit: Limongi and Chieffi assume stars above 25 solar masses collapse whole into a black hole. If the star explodes, as the tool shows, the black hole is lighter. The reviewer sets this. | yes |

## 1a. Source check of 30 November 2026

Every flagged value was looked up in a primary source that could be fetched. A value now marked `sourced` was confirmed against the source named in its own `source` field (with the date of the check); `calculated` means it follows from sourced values by the formula named there. **44 of the 79 flagged values are now sourced or calculated; 35 remained.** The table above also lists what was added later the same day: the 60 solar mass star's core temperatures and black-hole mass, and the 25 solar mass star's neutron-star mass (41 in all). Nine values were corrected.

**Sources consulted** (all fetched on 30 November 2026):
- NIST, CODATA 2022 recommended values (physics.nist.gov/cuu/Constants); NIST Atomic Spectra Database (observed air wavelengths); NIST Chemistry WebBook (water).
- IAU 2015 Resolution B3, nominal solar values (Mamajek et al., arXiv:1510.07674).
- NASA Earth Fact Sheet; NASA Sun facts (science.nasa.gov/sun/facts).
- CIAAW, atomic weight of hydrogen (ciaaw.org/hydrogen.htm).
- OpenStax Astronomy 2e, sections 22.1, 22.4, 23.1 and 23.2; OpenStax Chemistry 2e, section 6.1.
- Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1.
- Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I; and Weaver, Zimmerman and Woosley 1978, Presupernova Evolution of Massive Stars, UCRL-80460 (OSTI 5261383), Table I. Both are scans: the tables were read from the page images.
- NICER: Riley et al. 2019 (ApJL 887, L21; arXiv:1912.05702) and Miller et al. 2019 (ApJL 887, L24; arXiv:1912.05705).

Not reachable: Woosley, Heger and Weaver 2002 (Rev. Mod. Phys. 74, 1015), which the data cited for the 15 and 25 solar mass stars (no open copy found), and the IAU page on units (404).

**Confirmed, value unchanged:** G, the solar radius and the Sun's surface temperature, Earth's radius, Wien's constant, the Planck and Boltzmann constants, the heat of burning hydrogen (285.8 kJ/mol; NIST gives −285.830 ± 0.040 kJ/mol for liquid water), all nine spectral lines, every core temperature and duration of the 1 solar mass star, the 15 solar mass star's durations and five of its six core temperatures, the 1 solar mass star's radii and its main-sequence surface temperature, the 15 solar mass star's surface temperature as a red supergiant (3,600 K, Betelgeuse in OpenStax), its ending (OpenStax: 10 to 40 solar masses leave a neutron star) and its remnant mass (about 1.4 solar masses). `h2_molar_mass` and `days_per_month` are now `calculated`.

**Corrected:**

| Value | Was | Now | Why |
|---|---|---|---|
| `constants/solar_mass` | 1.98847 × 10³⁰ kg | 1.98841 × 10³⁰ kg | The IAU GM☉ divided by G gives this; the old figure used the 2014 value of G. Status `calculated`. The horizon radius (2.953 km per solar mass) is unchanged. |
| `constants/u_to_MeV` (and `masses.json`) | 931.49410242 MeV/u | 931.49410372 MeV/u | CODATA 2022 replaces CODATA 2018. No energy shown in the tool changes at the precision shown. |
| `constants/neutron_star_radius` | 12 km | 13 km | NICER measured 12.71 and 13.02 km (each about ±1.2 km) for a neutron star of about 1.4 solar masses. |
| 15 solar masses, carbon burning, core temperature | 830 million K | 810 million K | Woosley and Janka 2005, Table 1: 0.81 × 10⁹ K. |
| 15 solar masses, radius in carbon to silicon burning (4 values) | 800 solar radii | 720 solar radii | OpenStax Table 22.2: Betelgeuse, a red supergiant of 16 solar masses, radius 500,000,000 km. |
| 1 solar mass, helium burning, surface temperature | 4,700 K | 4,800 K | OpenStax Table 22.4. |

**Supporting evidence for values already sourced:** the 25 solar mass star's core temperatures and durations were already sourced in the handoff data (LBNL Nuclear Science Wall Chart, Table 10-1). The check found the same values, stage for stage, in the primary paper behind that table, Weaver and Woosley 1978, Table I (5, 20, 80, 150, 200 and 350 keV; 7 million years, 500,000 years, 600 years, 1 year, 6 months, 1 day); each carries a note saying so. The 15 solar mass values, which cited Woosley, Heger and Weaver 2002 from memory, now cite Woosley and Janka 2005, which matches them except for the one correction below.

**Still flagged (35), by group:**
- **The 5 solar mass star** (10 values): no source among those consulted gives values for that mass.
- **Radii and surface temperatures** of the 25 solar mass star (12) and of the 15 solar mass star's hydrogen and helium stages (4): no observed or textbook figure for these exact stars. Each carries a note with the 1978 model values for comparison (for example 960 solar radii and 4,360 K for the 25 solar mass star after carbon ignition, where the data has 1,100 and 3,500).
- **White dwarf radius** (7,000 km), **the 1 solar mass star's white dwarf mass** (0.6), **the Julian year** and **the visible range**: no page with the number was found.
- **Hydrogen's molar mass**, 1.00794 g/mol: inside the CIAAW interval [1.00784, 1.00811], but current textbooks print 1.008 (`DECISIONS.md`, item 8).
- **Drafts:** the display wavelengths (a rendering choice) and the origin table. (The 25 solar mass ending, a draft at the time of the check, was settled the same day: it now leaves a neutron star, and a 60 solar mass star leaves the black hole. See section 2 and `DECISIONS.md`, item 2.)

## 1b. The origin table, transcribed from the chart (30 November 2026)

`data/origin/origin.json` is now transcribed from Jennifer Johnson's chart "The Origin of the Solar System Elements", from her post on the SDSS blog of 9 January 2017 (full-size image, 3000 × 2100 pixels), and its status is `sourced`. The post says the chart shows "the approximate amount due to each process … by the amount of area". `tools/measure-origin-chart.py` measures the area of each legend color in each cell, so each element now lists its sources largest first with a measured `shares` entry. Anyone with the image can rerun it.

- **58 of the 92 elements changed from the draft.** Examples:
  - Rubidium: the draft said merging neutron stars; the chart says exploding massive stars.
  - Polonium to protactinium: the draft said "no stable isotopes"; the chart colors them merging neutron stars, through the decay of uranium and thorium.
  - Many elements gain a small second source: magnesium, aluminium and phosphorus from exploding white dwarfs; gold and platinum from dying low-mass stars.
- **Near-even cells, worth a glance:**
  - Calcium, cadmium, praseodymium and tungsten carry a note that the order of their first two sources is uncertain.
  - Lead is split about evenly on the chart. It lists dying low-mass stars first because the post's text says they "make … most of the Pb in the solar system".
- **Elements 93 to 118** are not on the chart (it ends at uranium). They keep "no stable isotopes", with a note.
- **In the tool:**
  - The cell letters mark sources with at least 5% of the element (`letter_share`).
  - The element card gives each share ("about 50%").
  - In the Elements mode's closing questions, the main source and any source with at least 25% (`accept_share`) count as right. So for gold, "dying low-mass stars" (7%) is not accepted.
  - The "Draft data" badge is gone.
- **Category label:** in the post's comments, Johnson writes that the "merging neutron stars" color would most correctly be labeled "r-process". The tool keeps the chart's label; `CREDITS.md` notes it.

## 1c. Second source check (30 November 2026)

A second pass over the 40 values still flagged. **11 are now sourced or calculated; 29 remain.** Every new figure was read in the paper or page named in its `source` field, fetched the same day.

**Sources consulted:**
- Limongi and Chieffi 2018 (ApJS 237, 13; arXiv:1805.09640), Table 5, the grid already used for the 60 solar mass star. Its rows give each model at the end of each phase ("MS" is the start of hydrogen burning).
- Ekström et al. 2012, the Geneva grid (A&A 537, A146; arXiv:1110.5049), Table 2 (the duration of each burning phase) and section 4.
- Cummings et al. 2018, the white dwarf initial-final mass relation (arXiv:1809.01673), equations 1 to 6.
- Bond, Bergeron and Bédard 2017 (ApJ 848, 16; arXiv:1709.00478), Table 1: measured masses and radii of the four white dwarfs in nearby visual binaries (Procyon B, Sirius B, Stein 2051 B, 40 Eridani B).
- NASA Science, Visible Light (science.nasa.gov/ems/09_visiblelight).

**Changed:**

| Value | Was | Now | Source |
|---|---|---|---|
| 15 solar masses, hydrogen burning, surface temperature and radius | 30,000 K; 6 solar radii | 32,000 K; 4.5 solar radii | Limongi and Chieffi 2018, 15 solar mass model, start of hydrogen burning (log Teff 4.50, log L 4.27); the radius is calculated |
| 15 solar masses, helium burning, surface temperature and radius | 4,000 K; 500 solar radii | 3,600 K; 700 solar radii | the same model at the end of helium burning (log Teff 3.56, log L 4.89) |
| 5 solar masses, duration of hydrogen and helium burning | 100 and 20 million years | 88.2 and 19.4 million years | Ekström et al. 2012, Table 2, the 5 solar mass model without rotation |
| 5 solar masses, white dwarf mass | 0.9 solar masses | 1.0 solar masses (`calculated`) | Cummings et al. 2018: 0.98 and 1.01 from their two fits (scatter 0.06) |
| 5 solar masses, white dwarf radius | 6,000 km | 5,600 km | Sirius B, 1.018 solar masses, 0.008098 solar radii (Bond, Bergeron and Bédard 2017, Table 1) |
| 1 solar mass, white dwarf mass | 0.6 solar masses | 0.57 solar masses (`calculated`) | Cummings et al. 2018: 0.56 and 0.57 from their two fits |
| `constants/white_dwarf_radius` (the 1 solar mass star's white dwarf) | 7,000 km | 8,600 km | Procyon B, 0.592 solar masses, 0.01232 solar radii (the same table; 40 Eridani B, 0.573 solar masses and hotter, is 9,100 km). Still "about the size of Earth" (6,371 km), as the tool says. |
| `constants/visible_range` | 380 to 750 nm | 380 to 700 nm | NASA: "Typically, the human eye can detect wavelengths from 380 to 700 nanometers." |

The 15 solar mass star's surface values now come from a different model than its durations and core temperatures (Woosley and Janka 2005); each note says so. Its red-supergiant values in carbon to silicon burning stay the Betelgeuse figures from OpenStax.

**Still flagged (29):**
- **The 5 solar mass star's core temperatures, radii and surface temperatures** (8): Ekström et al. 2012 give them only in the grid's electronic tracks, which could not be reached from the build environment (the CDS and Geneva servers are not on its network list). Each value notes this.
- **The 60 solar mass star's core temperatures** (6): neither grid's tables give central temperatures. They stay the 25 solar mass values.
- **The 25 solar mass star's radii and surface temperatures** (12): these depend on a choice for the owner, below and in `DECISIONS.md`, item 9.
- **The remnant masses** of the 60 solar mass star (its black hole) and the 25 solar mass star (its neutron star) (2): `DECISIONS.md`, item 2.
- **The Julian year** (the IAU's pages on units have moved), **hydrogen's molar mass** (`DECISIONS.md`, item 8) and the **display wavelengths** (a rendering choice, `draft`).

**The 25 solar mass star: red supergiant or Wolf-Rayet star?** The tool shows it as a red supergiant from helium burning to the end (800 to 1,100 solar radii, 3,500 to 3,800 K; typical figures, flagged). The two modern grids agree that such a star is a red supergiant for part of its helium burning and that winds then strip most of its hydrogen; they disagree on how far.
- **Limongi and Chieffi 2018** (the 60 solar mass star's source): at the end of helium burning the 25 solar mass model has no hydrogen left at its surface. It is a Wolf-Rayet star of 8.7 solar masses at log Teff 5.16 (about 145,000 K, about 0.7 solar radii), and stays one to the end.
- **Ekström et al. 2012:** "Stars with initial masses between 25 and 40 M⊙ evolve back to the blue after a red supergiant phase." Their 25 solar mass model keeps some hydrogen: at the end of carbon burning it has 8.3 solar masses left and a surface helium mass fraction of 0.83.
- **Weaver, Zimmerman and Woosley 1978** (older models, with weaker winds): a red supergiant at carbon ignition, 960 solar radii and 4,360 K.

## 2. Added to the data during the build

All additions carry a `source` and a status of `to-verify` or `draft`. No source was invented: where no reference was checked, the source says so.

- **`data/stars.json`**, a fifth star: **60 solar masses** (`m60`), added on 30 November 2026 to take the black-hole ending, since OpenStax Astronomy 2e (Table 23.1) gives a neutron star for 10 to 40 solar masses. Its durations come from Limongi and Chieffi 2018, Table 5 (`sourced`); its radii and surface temperatures are calculated from that table's log Teff and log L (`calculated`/`sourced`); its core temperatures are the 25 solar mass values (`to-verify`, with a note); its black hole of 17 solar masses is the model's whole final mass (`to-verify`). From helium burning on, its stages carry `"envelope": "He"` (the star has lost its hydrogen and is a Wolf-Rayet star) and the helium stage carries its own `remark`; the hydrogen and carbon stages carry a `note`, each with a `note_source`. The 25 solar mass star now ends as a neutron star (about 1.4 solar masses, `to-verify`) and is `optional`, so the completion code needs the 1, 15 and 60 solar mass stars.
- **`data/stars.json`**, a fourth star (added earlier): **5 solar masses** (`m5`), added on the owner's request for more stars. It is marked `optional`, so the completion code still needs only the first three. Its values were all `to-verify` when added; the second source check (section 1c) sourced its lifetimes, its white dwarf's mass and its radius. It also brings `ending.remnant_radius`, a white dwarf radius for this star (5,600 km for 1.0 solar masses, from Sirius B): a heavier white dwarf is smaller, so the general `white_dwarf_radius` (8,600 km) is used only where a star has no value of its own.
- **`data/stars.json`**: a `radius` (solar radii) and a `surface_temperature` (K) for every stage of every star, because the brief asks for the star's color and size to change by stage and for Wien's law from the surface temperature. The Sun's values follow the IAU 2015 nominal values; the others are typical textbook figures, marked as such. The giant and supergiant radii are the least certain.
- **`data/constants.json`**: `sun_surface_temperature` (5772 K, IAU 2015 nominal, for the color of the Sun drawn beside each star), `planck_constant` and `boltzmann_constant` (SI, for the blackbody curve), `hydrogen_molar_mass` (1.00794 g/mol, the value `tools/check.py` uses) and `h2_molar_mass`, `days_per_year` and `days_per_month` (for the timeline's log scale), `visible_range`, and `display_rgb_wavelengths` (a rendering choice for the star's on-screen color, marked `draft`).
- **`data/text.json`** (new file): every sentence of science text the tool shows (captions, cards, feedback, questions, the description of the 3D view, the About box) and the formulas as TeX. Status `draft`.
- **`data/prelab.json`**: a `reading` for each section (the pre-lab prose), `diagram` labels and explorer `help` text. On 30 November 2026, after the tool's HR tab: a new section, "Reading an HR diagram" (`hr`, with its points, reading, the chart drawn from the star data and a "Follow a star" explorer), self-check questions `q16` to `q18`, and a sentence in the ending section on which stars leave black holes.
- **`data/constants.json`**: `black_hole_boundary` (40 solar masses, starting mass; `sourced`, OpenStax Astronomy 2e, Table 23.1, the source the 60 solar mass star's ending already cites), for the pre-lab's ending section and its diagram.
- **`data/config.json`**: `minutes_per_star` (15, an estimate for the pre-lab's “Before you start”), with a note.

## 3. Text written during the build that the owner has not read

- `data/text.json`: all of it.
- `data/prelab.json`: the eleven readings (114 to 156 words each), the diagram labels and caption, the explorer help, and questions `q16` to `q18`.
- `prelab/template.html`: the header, the “Before you start” section (credit, controls, what you need, progress and privacy) and the explorer interface text.
- `tools/build-prelab.mjs`: the text descriptions (`aria-label`) of the pre-lab diagrams (the HR diagram's is in `data/prelab.json`).
- `prelab/template.html`: the "Follow a star" explorer's sentences (which way the star moved since the stage before).
- `index.html`: the start screen, the Graphics and About dialogs, and the privacy note.
- `src/codescreen.js`: the code screen.
- `data/stars.json` (60 solar masses): the hydrogen and carbon stage `note`s and the helium stage `remark` (Wolf-Rayet star); `data/text.json`: `view.layer_envelope_he`, `view.sun_bigger` and the About sentence on which stars leave black holes.
- `data/text.json`: the HR diagram tab's text (`hr`) and its formula (`formulas.luminosity`).
- `data/worksheet.json`: the worksheets' headings, instructions and the choice of what they cover (the equations of the 1 and 15 solar mass runs; three reactions for the energy part). The questions and answers themselves are the tool's own (`src/questions.js`), except the HR part, added on 30 November: its three questions and the key's answer on size (`hr.size_key`) are written in that file; the key's numbers and directions are worked out from the star data.
- `index.html`: the “Without a connection” note in the About box.

## 4. Open questions for the reviewer

- **The black-hole star** is now 60 solar masses (section 2); the 25 solar mass star ends as a neutron star, as OpenStax Astronomy 2e, Table 23.1 gives for 10 to 40 solar masses. Open: the black hole's mass (17 solar masses, the model's whole final mass; a supernova would leave less) and the 60 solar mass star's core temperatures (`DECISIONS.md`, item 2).
- **Nickel-56 decay (`d1`):** the data notes that electron capture is the main channel and that the reviewer decides which form the tool shows. The tool shows the equation as it is in the data (electron capture).
- **Origin table:** transcribed from the chart on 30 November 2026 (section 1b). Open: a glance at the five near-even cells, and the 25% share that counts as a right answer in the closing questions.
- **Reaction energies** include positron annihilation (atomic masses); the tool says so wherever an energy appears. Steps with negative energies (`he1`, `c3`, `ne1`, `ec1`) are shown as steps that absorb energy.
- **Surface temperatures and radii:** the 1, 15 and 60 solar mass stars' values are now sourced or calculated (sections 1a and 1c); the 5 solar mass star's still need checking, and the 25 solar mass star's wait on a choice (section 1c; `DECISIONS.md`, item 9).

## 5. Rendering choices (not science values)

- **HR diagram tab** (all modes): each star's brightness is worked out from its radius and surface temperature in the data, L = R² T⁴ in units of the Sun's, so the diagram has no values of its own; it is as good as those radii and temperatures. For the 1 solar mass star's helium stage this gives 48 times the Sun (OpenStax Table 22.4 gives 50); for the 60 solar mass star it gives back Limongi and Chieffi's luminosities. The "main sequence" band joins the five stars' hydrogen-burning points; the dashed lines join points of equal radius. The stars' remnants are not drawn.

The Sun beside each star is drawn at the true scale of the data (the scale bar follows when the star is made smaller to fit); only its placement is chosen. When the Sun would be under 3 pixels across, a ring marks where it would be and the label says it would be smaller than a dot. When the star is less than twice the Sun's radius, the Sun is not drawn. These are drawn for effect and are labeled in the tool where they appear: the radii of the layers in the cutaway (“Shell thickness not to scale”), the colors of the layers, the size and shape of the glowing shells at the endings (“Illustration”), the strength of the light bending around the black hole (“Illustration”), the faint band of distant starlight behind the scene, and the display colors of the white dwarf and the neutron star (the data has no temperatures for them).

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

## 7. Library versions

- **three.js 0.187.0 (r187)**, upgraded from 0.186.1 on 1 December 2026 by the steps in `CLAUDE.md`. 0.187.0 is the latest release on npm.
  - **Migration Guide, r186 to r187:** none of its changes touch what the tool uses. There is no TSL, PMREM, XR, `setViewport` or `setScissor` in `src/`, and the post-processing add-ons do not call the last two. Every `THREE` name and shader chunk the tool uses is still there, and the three.js license is unchanged.
  - **Checks:** every star ran through every beat at High, Medium and Low (270 views), on 0.186.1 and on 0.187.0. Neither version printed any three.js warning.
  - **Pictures:** the supernova and black-hole screenshots at each tier match the 0.186.1 ones, apart from the animated particles.
  - **Tests:** `python3 tools/check.py` and all 13 browser test suites in `test/` pass on 0.187.0 (the timing tests aside).
  - **What changed:** only `app.js` and `sw.js` were rebuilt. No science value or text changed.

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

