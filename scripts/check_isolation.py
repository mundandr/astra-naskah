import os
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "src", "plugins"))
ISOLATED_KITABS = [
    "bintang-dua-belas",
    "tajul-muluk",
    "betaljemur-adammakna",
    "astronomy-real-sky",
    "theme-backdrop",
    "icon-art-studio",
    "kaedah-yurisprudensi",
    "card-atelier",
    "islamic-quiz-arena",
    "warisan-aceh-praja",
    "open-badges-studio",
    "manazil-al-qamar",
    "hijri-imsakiyah",
    "renungan-tokoh-audio",
    "astra-signature-art",
    "lentera-sanad-bridge",
]

IMPORT_RE = re.compile(r"""(?:import|export)\s+[^'"]*?from\s+['"]([^'"]+)['"]|import\s*\(\s*['"]([^'"]+)['"]\s*\)""")

violations = []
checked_files = 0

for plugin_name in ISOLATED_KITABS:
    plugin_dir = os.path.join(ROOT, plugin_name)
    if not os.path.isdir(plugin_dir):
        continue
    for dirpath, _, filenames in os.walk(plugin_dir):
        for fn in filenames:
            if not fn.endswith(".js") and not fn.endswith(".mjs"):
                continue
            fpath = os.path.join(dirpath, fn)
            checked_files += 1
            text = open(fpath, "rb").read()
            for m in IMPORT_RE.finditer(text):
                spec = m.group(1) or m.group(2)
                if not spec:
                    continue
                for other in ISOLATED_KITABS:
                    if other == plugin_name:
                        continue
                    if other in spec:
                        violations.append((plugin_name, fpath, spec, other))

print("Checked plugin files: %d" % checked_files)
if violations:
    print("FAIL: Cross-plugin contamination detected!")
    for src_p, fp, spec, dst_p in violations:
        print("  [%s] %s imports '%s' (forbidden: %s)" % (src_p, fp, spec, dst_p))
    sys.exit(1)
else:
    print("PASS: 100% Zero Cross-Contamination across all isolated plugins!")
    sys.exit(0)
