"""
ONE COMMAND:  python apply_all.py AgencyPortfolio.jsx
Output:       AgencyPortfolio.final.jsx   (original untouched)

Keep these 3 files in the SAME folder as this script:
  patch_layout.py   lightBackground.jsx   apply_all.py

It does:
 1. New layout: Services rows, Websites cards, About section
 2. Light-mode background (peach/mint, no purple), placed in the right spot
    (constant above `const styles`, and ${lightBackgroundStyles} at the end of styles).
    Any old pasted copy of the block at the end of your file is removed.
"""
import os, re, subprocess, sys

here = os.path.dirname(os.path.abspath(__file__))
src = sys.argv[1]

# 1. layout patch
subprocess.run([sys.executable, os.path.join(here, "patch_layout.py"), src], check=True)
patched = re.sub(r"\.jsx?$", "", src) + ".patched.jsx"
text = open(patched, encoding="utf-8").read()

# 2. light background
lb = open(os.path.join(here, "lightBackground.jsx"), encoding="utf-8").read()
m = re.search(r"/\*\n\s*LIGHT MODE BACKGROUND.*?\*/\s*const lightBackgroundStyles = `.*?`;", lb, re.S)
if not m:
    sys.exit("lightBackground.jsx block not found")
block = m.group(0)

# remove any old copy pasted at the end of the user's file
text, n = re.subn(r"\n?/\*\n\s*LIGHT MODE BACKGROUND.*?\*/\s*const lightBackgroundStyles = `.*?`;\s*$", "\n", text, flags=re.S)
print(("removed old block at end" if n else "no old block at end"))

# constant goes above `const styles`
text, n1 = re.subn(r"const styles = `", lambda _: block + "\n\nconst styles = `", text, count=1)
# and is used at the end of styles
text, n2 = re.subn(r"\n`;\n\n// ===== AGENCY SETTINGS", lambda _: "\n  ${lightBackgroundStyles}\n`;\n\n// ===== AGENCY SETTINGS", text, count=1)
print("OK   const placed" if n1 else "MISS const placed")
print("OK   used in styles" if n2 else "MISS used in styles")

out = re.sub(r"\.jsx?$", "", src) + ".final.jsx"
open(out, "w", encoding="utf-8").write(text)
print("->", out)