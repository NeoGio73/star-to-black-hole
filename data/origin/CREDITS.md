# Credits for the origin data

The origin data in this folder is transcribed from Jennifer Johnson's chart "The Origin of the Solar
System Elements", published with her post "Origin of the Elements in the Solar System" on the SDSS blog,
9 January 2017, and licensed CC BY-SA 4.0:
https://blog.sdss.org/2017/01/09/origin-of-the-elements-in-the-solar-system/

The chart was also published on Johnson's page at The Ohio State University,
https://www.astronomy.ohio-state.edu/johnson.3064/nucleo/index.html, which returned "404 Not Found"
when checked on 30 November 2026.

Background: J. A. Johnson, "Populating the periodic table: Nucleosynthesis of the elements," Science 363,
474-478 (2019).

STATUS: SOURCED. Transcribed on 30 November 2026 from the full-size chart image (3000 x 2100 pixels).
The chart shows each source's approximate share of an element as the area of its color in the element's
cell. tools/measure-origin-chart.py measured those areas; the shares are stored in origin.json. Where
two shares are about equal, the element carries a note. For lead, which the chart splits about evenly,
the post's text says dying low-mass stars make most of the lead, so they are listed first.

The chart covers hydrogen to uranium (elements 1 to 92). Elements 93 to 118 are not on it; origin.json
gives them "no stable isotopes".

Changes from the original: the chart's colored areas are given as an ordered list of sources with a
measured share for each. The category names are the chart's. In the comments on the post, Johnson writes
that the color labeled "merging neutron stars" would most correctly be labeled "r-process", since the site
of the r-process is still debated.
