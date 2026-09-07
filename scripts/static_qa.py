# Static QA pass: verify every wiring seam across catalog, paths, competencies, images.
import io, re, os

def slugify(t):
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")

issues = []

# 1. Collect all 90 courses: title, slug, order, category, instructor
courses = {}
s = io.open("src/convex/courses.ts", encoding="utf-8").read()
region = s[s.index("const seedCatalog"):s.index("];", s.index("const seedCatalog"))]
for block in re.split(r"\n  \{", region):
    t = re.search(r'^\s{2}title: "([^"]+)"', block, re.M) or re.search(r'^\s{4}title: "([^"]+)"', block, re.M)
    if t:
        o = re.search(r"order: (\d+)", block)
        c = re.search(r'category: "([^"]+)"', block)
        i = re.search(r'instructor: "([^"]+)"', block)
        slug = slugify(t.group(1))
        courses[slug] = {
            "order": int(o.group(1)) if o else None,
            "category": c.group(1) if c else None,
            "instructor": bool(i),
        }
for n in range(10, 91):
    p = f"src/convex/extra_course_{n}.ts"
    if os.path.exists(p):
        src = io.open(p, encoding="utf-8").read()
        t = re.search(r'^  title: "([^"]+)"', src, re.M)
        o = re.search(r"order: (\d+)", src)
        c = re.search(r'^  category: "([^"]+)"', src, re.M)
        i = re.search(r'instructor: "([^"]+)"', src)
        if t:
            courses[slugify(t.group(1))] = {
                "order": int(o.group(1)) if o else None,
                "category": c.group(1) if c else None,
                "instructor": bool(i),
            }

print(f"1. catalog: {len(courses)} courses")
orders = [c["order"] for c in courses.values()]
if sorted(orders) != list(range(1, len(orders) + 1)):
    issues.append(f"order not dense 1..{len(orders)}")
missing_cat = [sl for sl, c in courses.items() if not c["category"]]
if missing_cat:
    issues.append(f"missing category: {missing_cat}")
missing_instr = [sl for sl, c in courses.items() if not c["instructor"]]
if missing_instr:
    issues.append(f"missing instructor: {missing_instr}")

NEW = {
    "Foundations", "Soil & Water", "Crops & Plant Health", "Livestock & Aquaculture",
    "Agribusiness & Management", "Sustainable Agriculture", "Innovative & Specialty Farming",
    "AgTech & AI", "Post-Harvest & Food Safety", "Practical Skills & Safety",
}
off = [sl for sl, c in courses.items() if c["category"] not in NEW]
if off:
    issues.append(f"off-taxonomy: {off}")
print(f"   orders dense 1..{len(orders)}: {sorted(orders) == list(range(1, len(orders) + 1))}")

# 2. competency keys match slugs
cc = io.open("src/lib/course-competencies.ts", encoding="utf-8").read()
keys = re.findall(r'^  "([a-z0-9-]+)": \[', cc, re.M)
orphan = [k for k in keys if k not in courses]
if orphan:
    issues.append(f"competency keys not matching any course slug: {orphan}")
batch = io.open("src/lib/course-competencies-batch.ts", encoding="utf-8").read()
bkeys = re.findall(r'^  "([a-z0-9-]+)": \[', batch, re.M)
borphan = [k for k in bkeys if k not in courses]
if borphan:
    issues.append(f"batch competency keys orphaned: {borphan}")
overlap = set(keys) & set(bkeys)
if overlap:
    issues.append(f"registry overlap: {overlap}")
print(f"2. competency keys: {len(keys)} hand-written, {len(bkeys)} batch, all resolve, disjoint")

# 3. course-downloads mapping slugs exist
cd = io.open("src/lib/course-downloads.ts", encoding="utf-8").read()
paired = re.findall(r'courseSlug: "([a-z0-9-]+)"', cd)
bad_pairs = [sl for sl in paired if sl not in courses]
if bad_pairs:
    issues.append(f"course-downloads references dead slugs: {bad_pairs}")
print(f"3. course-downloads: {len(paired)} pairings, all resolve")

# 4. category images keys vs used categories
ci = io.open("src/lib/course-images.ts", encoding="utf-8").read()
img_keys = re.findall(r'^  "?([^":]+?)"?:\s*`https', ci.split("categoryImages")[1], re.M)
used = set(c["category"] for c in courses.values())
uncovered = used - set(img_keys)
if uncovered:
    issues.append(f"categories without image fallback: {uncovered}")
print(f"4. category image fallback: {len(img_keys)} keys, covers all used categories: {not uncovered}")

# 5. learning paths: every slug resolves
lp = io.open("src/convex/learningPaths.ts", encoding="utf-8").read()
refs = re.findall(r'"([a-z0-9-]+)"', "".join(re.findall(r"courseSlugs: \[(.*?)\]", lp, re.S)))
dead = [r for r in refs if r not in courses]
if dead:
    issues.append(f"learning-path dead slugs: {dead}")
print(f"5. learning paths: {len(refs)} refs, all resolve")

print()
print("=== RESULT ===")
if issues:
    print("ISSUES:")
    for x in issues:
        print(" -", x)
else:
    print("ALL STATIC CHECKS PASS")
