#!/usr/bin/env python3
"""Checks the science data of the star tool. Standard library only.

Run from the repository root:   python3 tools/check.py
Exit code 0 means every check passed. Run it before every commit.

What it checks
  1. Every nuclear equation balances: mass numbers and charges are equal on both sides.
  2. Every stored reaction energy matches the value recomputed from data/masses.json.
  3. The steps of each chain add up to its net reaction, and hydrogen burning gives 26.73 MeV.
  4. Calculated constants match a fresh calculation.
  5. Every star stage points at reactions and elements that exist.
  6. Every science value carries a source and an allowed status.
  7. The origin table covers elements 1 to 118 with valid categories.
  8. No film or franchise words appear in the tool's files.
  9. The pre-lab sections and self-check questions are well formed, and every token they use exists.
 10. The configuration names three modes, each with points, a code prefix and a secret.
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
STATUSES = {"sourced", "calculated", "to-verify", "draft"}
PARTICLES = {"positron": (0, 1), "electron": (0, -1), "neutrino": (0, 0), "antineutrino": (0, 0), "gamma": (0, 0)}
# Film and franchise names only. Ordinary astronomy words such as "interstellar" stay allowed.
BANNED = ["gargantua", "romilly", "miller's planet", "millers planet", "miller planet",
          "the endurance", "the ranger", "kip thorne", "star wars", "starkiller", "millennium falcon"]
SCAN_DIRS = ["src", "data", "prelab"]
SCAN_FILES = ["index.html", "styles.css", "README.md", "REVIEW.md", "INSTRUCTOR.md", "DECISIONS.md"]

fails, passes = [], 0


def ok(cond, msg):
    global passes
    if cond:
        passes += 1
    else:
        fails.append(msg)


def load(*parts):
    with open(os.path.join(DATA, *parts), encoding="utf-8") as f:
        return json.load(f)


masses = load("masses.json")
reactions = load("reactions.json")["reactions"]
cdata = load("constants.json")
constants = cdata["constants"]
stars = load("stars.json")["stars"]
elements = load("elements.json")["elements"]
origin = load("origin", "origin.json")
U = masses["_about"]["u_to_MeV"]
symbols = {e["symbol"] for e in elements}
by_id = {r["id"]: r for r in reactions}


def az(term):
    if "p" in term:
        a, z = PARTICLES[term["p"]]
    else:
        a, z = term["A"], term["Z"]
    return a * term["n"], z * term["n"]


def mass(term):
    if "p" in term:
        return 0.0
    key = "n" if term["s"] == "n" else "%s-%d" % (term["s"], term["A"])
    return masses[key]["mass_u"] * term["n"]


def q_of(r):
    return (sum(mass(t) for t in r["lhs"]) - sum(mass(t) for t in r["rhs"])) * U


# 1 and 2: balance and energies
for r in reactions:
    la = sum(az(t)[0] for t in r["lhs"]); lz = sum(az(t)[1] for t in r["lhs"])
    ra = sum(az(t)[0] for t in r["rhs"]); rz = sum(az(t)[1] for t in r["rhs"])
    ok(la == ra, "%s: mass numbers do not balance (%d vs %d)" % (r["id"], la, ra))
    ok(lz == rz, "%s: charges do not balance (%d vs %d)" % (r["id"], lz, rz))
    for t in r["lhs"] + r["rhs"]:
        if "s" in t and t["s"] != "n":
            key = "%s-%d" % (t["s"], t["A"])
            ok(key in masses, "%s: no mass for %s" % (r["id"], key))
            ok(key in masses and masses[key]["Z"] == t["Z"], "%s: wrong atomic number for %s" % (r["id"], key))
    ok(abs(q_of(r) - r["q_MeV"]) < 0.002, "%s: stored energy %.3f MeV, recomputed %.3f MeV" % (r["id"], r["q_MeV"], q_of(r)))
    kj = q_of(r) * 1.602176634e-13 * 6.02214076e23 / 1000.0
    ok(abs(kj - r["q_kJ_per_mol"]) <= abs(kj) * 1e-3 + 1.0, "%s: stored %.4g kJ/mol, recomputed %.4g kJ/mol" % (r["id"], r["q_kJ_per_mol"], kj))
    if "blank" in r:
        side = r[r["blank"]["side"]]
        ok(r["blank"]["index"] < len(side) and "s" in side[r["blank"]["index"]], "%s: blank does not point at a nuclide" % r["id"])
        ok(r["blank"]["hide"] in ("A", "Z", "symbol"), "%s: blank hides an unknown part" % r["id"])

# 3: chains add up
q = lambda rid: q_of(by_id[rid])
pp = 2 * q("pp1") + 2 * q("pp2") + q("pp3")
cno = sum(q("cno%d" % i) for i in range(1, 7))
ok(abs(pp - q("ppnet")) < 0.005, "proton-proton chain steps (%.3f MeV) do not sum to the net (%.3f MeV)" % (pp, q("ppnet")))
ok(abs(cno - q("cnonet")) < 0.005, "CNO cycle steps (%.3f MeV) do not sum to the net (%.3f MeV)" % (cno, q("cnonet")))
ok(abs(q("ppnet") - 26.73) < 0.01, "hydrogen burning gives %.3f MeV, expected 26.73 MeV" % q("ppnet"))
ok(abs(q("he1") + q("he2") - q("henet")) < 0.005, "triple-alpha steps do not sum to the net")
ok(abs(q("henet") - 7.275) < 0.01, "triple-alpha gives %.3f MeV, expected 7.275 MeV" % q("henet"))

# 4: calculated constants
C = constants
kj_mol = 26.73 * C["MeV_to_J"]["value"] * C["avogadro"]["value"] / 1000.0
rel = lambda a, b: abs(a - b) <= abs(b) * 2e-3
ok(rel(C["hydrogen_fusion_per_mol_he"]["value"], kj_mol), "fusion energy per mole of helium is off")
ok(rel(C["hydrogen_fusion_per_g_h"]["value"], kj_mol / (4 * 1.00794)), "fusion energy per gram of hydrogen is off")
ok(rel(C["h2_combustion_per_g"]["value"], C["h2_combustion_molar"]["value"] / (2 * 1.00794)), "combustion energy per gram is off")
ok(rel(C["fusion_to_combustion_ratio"]["value"], (kj_mol / (4 * 1.00794)) / (C["h2_combustion_molar"]["value"] / (2 * 1.00794))) or
   abs(C["fusion_to_combustion_ratio"]["value"] - (kj_mol / (4 * 1.00794)) / (C["h2_combustion_molar"]["value"] / (2 * 1.00794))) < 2e4,
   "fusion to combustion ratio is off")
rs = 2 * C["gravitational_constant"]["value"] * C["solar_mass"]["value"] / C["speed_of_light"]["value"] ** 2 / 1000.0
ok(rel(C["horizon_radius_per_solar_mass"]["value"], rs), "horizon radius per solar mass is off (%.4f km)" % rs)

# 5: stars
ok(len(stars) >= 3, "fewer than three stars")
remnants = set()
for s in stars:
    remnants.add(s["ending"]["remnant"])
    ok(s["origin_category"] in origin["categories"], "%s: unknown origin category" % s["id"])
    for st in s["stages"]:
        for rid in st["reactions"]:
            ok(rid in by_id, "%s/%s: unknown reaction %s" % (s["id"], st["id"], rid))
        for sym in [st["fuel"]] + st["products"]:
            ok(sym in symbols, "%s/%s: unknown element %s" % (s["id"], st["id"], sym))
ok(remnants == {"white dwarf", "neutron star", "black hole"}, "the three endings are not all present: %s" % sorted(remnants))
required = [s for s in stars if not s.get("optional")]
ok(all(isinstance(s.get("optional", False), bool) for s in stars), "a star's optional flag must be true or false")
ok(len(required) >= 3, "the completion code needs at least three stars")
ok({s["ending"]["remnant"] for s in required} == {"white dwarf", "neutron star", "black hole"}, "the stars the code needs must reach all three endings")
ok(len({s["id"] for s in stars}) == len(stars), "two stars share an id")
for s in stars:
    rr = s["ending"].get("remnant_radius")
    if rr is not None:
        ok(s["ending"]["remnant"] == "white dwarf" and rr.get("unit") == "km", "%s: remnant_radius is for a white dwarf, in km" % s["id"])


# 6: every value object has a source and a status
def walk(node, path):
    if isinstance(node, dict):
        if "status" in node and ("value" in node or "source" in node):
            ok(node["status"] in STATUSES, "%s: status '%s' is not allowed" % (path, node["status"]))
            ok(bool(node.get("source")), "%s: no source" % path)
        for k, v in node.items():
            walk(v, path + "/" + k)
    elif isinstance(node, list):
        for i, v in enumerate(node):
            walk(v, "%s[%d]" % (path, i))


walk(constants, "constants"); walk(stars, "stars"); walk(cdata["spectral_lines"], "spectral_lines")
for r in reactions:
    ok(r.get("q_status") in STATUSES, "%s: energy has no status" % r["id"])

# 7: origin table
zs = [e["Z"] for e in origin["elements"]]
ok(zs == list(range(1, 119)), "origin table does not cover elements 1 to 118 in order")
for e in origin["elements"]:
    ok(e["symbol"] == elements[e["Z"] - 1]["symbol"], "origin: symbol mismatch at Z = %d" % e["Z"])
    ok(len(e["sources"]) >= 1 and all(c in origin["categories"] for c in e["sources"]), "origin: bad category at Z = %d" % e["Z"])
ok(origin["_about"]["status"] in STATUSES, "origin table has no status")
for e in origin["elements"]:
    if "shares" in e:
        ok(list(e["shares"]) == [c for c in e["sources"] if c in e["shares"]] and set(e["shares"]) == set(e["sources"]), "origin: shares and sources disagree at Z = %d" % e["Z"])
        ok(abs(sum(e["shares"].values()) - 1) < 0.01, "origin: shares do not add up to 1 at Z = %d" % e["Z"])
ok(0 <= origin["_about"].get("accept_share", 0) < 1 and 0 <= origin["_about"].get("letter_share", 0) < 1, "origin: accept_share and letter_share are fractions")

# 9: pre-lab
prelab = load("prelab.json")
config = load("config.json")
MODES = set(config["modes"])
ok(MODES == {"elements", "nuclear", "genchem"}, "config does not name the three modes")
tokens = set()
for sct in prelab["sections"]:
    ok(sct["modes"] and set(sct["modes"]) <= MODES, "pre-lab section %s: bad modes" % sct["id"])
    ok(len(sct["points"]) >= 2, "pre-lab section %s: too few points" % sct["id"])
    for pt_ in sct["points"]:
        tokens.update(re.findall(r"\{([a-z0-9_]+)\}", pt_))
for qq in prelab["questions"]:
    ok(set(qq["modes"]) <= MODES, "question %s: bad modes" % qq["id"])
    ok(len(qq["options"]) >= 3 and 0 <= qq["correct"] < len(qq["options"]), "question %s: bad options" % qq["id"])
    ok(len(set(qq["options"])) == len(qq["options"]), "question %s: repeated option" % qq["id"])
    ok(bool(qq["why"]), "question %s: no explanation" % qq["id"])
    for t_ in [qq["text"], qq["why"]] + qq["options"]:
        tokens.update(re.findall(r"\{([a-z0-9_]+)\}", t_))
for t_ in sorted(tokens):
    ok(t_ in constants, "pre-lab token {%s} is not in constants.json" % t_)
for m_ in MODES:
    ok(sum(1 for qq in prelab["questions"] if m_ in qq["modes"]) >= 6, "fewer than six self-check questions for mode %s" % m_)

# 10: configuration
prefixes = set()
for m_, cfg in config["modes"].items():
    ok(isinstance(cfg.get("extra_credit_points"), (int, float)) and cfg["extra_credit_points"] >= 0, "mode %s: no points" % m_)
    ok(re.fullmatch(r"[A-Z]{2}", cfg.get("code_prefix", "")) is not None, "mode %s: prefix must be two capital letters" % m_)
    ok(len(cfg.get("code_secret", "")) >= 24, "mode %s: secret too short" % m_)
    prefixes.add(cfg.get("code_prefix"))
ok(len(prefixes) == 3, "the three modes must have different code prefixes")
ok(not prefixes & {"DA", "LM", "RR", "SL", "TR"}, "a code prefix repeats one used by an earlier game")
ok(bool(config.get("title")), "config has no title")

# 11: worksheets
ws = load("worksheet.json")
star_ids = {s_["id"] for s_ in stars}
ok(ws.get("_about", {}).get("status") in ("draft", "to-verify", "sourced"), "worksheet.json has no status")
for sid in ws["equations"]["stars"]:
    ok(sid in star_ids, "worksheet: unknown star %s" % sid)
for rid in ws["energy"]["reactions"]:
    ok(rid in by_id, "worksheet: unknown reaction %s" % rid)
    if rid in by_id:
        ok(all("p" not in t or t["p"] == "gamma" for t in by_id[rid]["lhs"] + by_id[rid]["rhs"]), "worksheet: energy reaction %s has a lepton; its atomic-mass sum needs electron bookkeeping" % rid)
        for t in by_id[rid]["lhs"] + by_id[rid]["rhs"]:
            if "s" in t:
                ok("%s-%d" % (t["s"], t["A"]) in masses, "worksheet: no atomic mass for %s-%d" % (t["s"], t["A"]))
for c in ws["energy"]["constants"]:
    ok(c in constants, "worksheet: unknown constant %s" % c)
ok(set(ws["equations"]["missing"]) == {"A", "Z", "symbol"}, "worksheet: a label for each kind of blank")
for sid in ws["hr"]["stars"] + [ws["hr"]["size_star"], ws["hr"]["calc_star"]]:
    ok(sid in star_ids, "worksheet: unknown star %s in the HR part" % sid)
calc = [s_ for s_ in stars if s_["id"] == ws["hr"]["calc_star"]]
ok(bool(calc) and any(st["id"] == ws["hr"]["calc_stage"] for st in calc[0]["stages"]), "worksheet: the HR calculation names a stage the star does not have")
ok("{accept}" in ws["origin"]["text"], "worksheet: the origin part should give the share the tool accepts")

# 8: no film or franchise words
def scan(path):
    try:
        text = open(path, encoding="utf-8", errors="ignore").read().lower()
    except OSError:
        return
    for w in BANNED:
        if re.search(r"(?<![a-z])" + re.escape(w) + r"(?![a-z])", text):
            fails.append("banned word '%s' in %s" % (w, os.path.relpath(path, ROOT)))


for d in SCAN_DIRS:
    for base, _, files in os.walk(os.path.join(ROOT, d)):
        for f in files:
            if f.endswith((".js", ".json", ".html", ".css", ".md", ".txt", ".svg")):
                scan(os.path.join(base, f))
for f in SCAN_FILES:
    if os.path.exists(os.path.join(ROOT, f)):
        scan(os.path.join(ROOT, f))

# report
todo = []


def collect(node, path):
    if isinstance(node, dict):
        if node.get("status") in ("to-verify", "draft"):
            todo.append((node["status"], path))
        for k, v in node.items():
            collect(v, path + "/" + k)
    elif isinstance(node, list):
        for i, v in enumerate(node):
            collect(v, "%s[%d]" % (path, i))


collect(constants, "constants"); collect(stars, "stars"); collect(cdata["spectral_lines"], "spectral_lines"); collect(origin["_about"], "origin")
print("%d checks passed, %d failed" % (passes, len(fails)))
for f in fails:
    print("  FAIL:", f)
print("%d values still marked to-verify or draft (listed in REVIEW.md once the build writes it)" % len(todo))
if "--list" in sys.argv:
    for s, p in todo:
        print("  %-9s %s" % (s, p))
sys.exit(1 if fails else 0)
