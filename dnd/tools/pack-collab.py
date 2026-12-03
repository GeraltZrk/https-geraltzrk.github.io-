#!/usr/bin/env python3
"""Build a zip for collaborators who cannot clone the repository: a snapshot of dnd/ without the images,
plus optional source material, plus the package note as 先读我.md at the top.

    python3 tools/pack-collab.py <out.zip> [--sources <dir>]        (run from dnd/)

--sources <dir>: a folder whose content goes into the zip as sources/ (for example s1751/eu4/..., s1751/wiki/...).
"""
import os, sys, zipfile

def main():
    args = sys.argv[1:]
    if not args:
        sys.exit(__doc__)
    out = args[0]
    sources = args[args.index('--sources') + 1] if '--sources' in args else None
    here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # dnd/
    keep_dirs = ['docs', 'js', 'tools']
    keep_files = ['package.json', 'README.md']
    skip_dirs = {'node_modules', '.git', 'workflows'}
    n = 0
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        z.write(os.path.join(here, 'docs', 'collab', 'PACK.md'), '先读我.md')
        for f in keep_files:
            z.write(os.path.join(here, f), os.path.join('dnd', f)); n += 1
        for d in keep_dirs:
            for root, dirs, files in os.walk(os.path.join(here, d)):
                dirs[:] = [x for x in dirs if x not in skip_dirs]
                for f in files:
                    p = os.path.join(root, f)
                    z.write(p, os.path.join('dnd', os.path.relpath(p, here))); n += 1
        if sources:
            for root, dirs, files in os.walk(sources):
                for f in files:
                    p = os.path.join(root, f)
                    z.write(p, os.path.join('sources', os.path.relpath(p, sources))); n += 1
    print(f'{out}: {n} files, {os.path.getsize(out) / 1e6:.1f} MB')

main()
