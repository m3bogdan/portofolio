---
# ─── HOW TO ADD A PROJECT ────────────────────────────────────────────
# 1. Copy this file and rename it, e.g. `my-cool-project.md`.
#    The file name becomes the URL: /projects/my-cool-project
#    (Files starting with "_" are ignored, so this template never shows up.)
# 2. Fill in the fields below. Delete the optional lines you don't need.
#    Tip: wrap text in "quotes" if it contains a colon (:) or a # sign.
# 3. Write about the project under the second `---`.
#    Leave it empty if you only want a card that links to GitHub/demo.
# 4. Put PDFs/reports in `public/files/` and link them as `/files/name.pdf`.
# 5. Run `npm run dev` to preview, then push. Vercel redeploys automatically.
# ─────────────────────────────────────────────────────────────────────

title: My project title                 # required
summary: One sentence about what it does. # required, shown in the list
date: 2025-01-31                        # required, used for sorting (newest first)
type: school                            # required: school | personal
tags: [ML, Python]                      # used for the filter buttons

course: Machine Learning                # optional, for school projects
education: bsc-data-science             # optional: lists this project under `course`
                                        # on /experience/bsc-data-science
stack: [Python, PyTorch, pandas]        # optional
links:                                  # optional, any of these three
  github: https://github.com/m3bogdan/repo
  demo: https://example.com
  report: /files/my-report.pdf
featured: false                         # optional: true pins it to the top
draft: true                             # optional: true hides it from the site
---

## Overview

What is this project, in two or three sentences?

## Problem

What question were you trying to answer, or what were you trying to build?

## Approach

Data, methods, models, tools. What did you try, and why?

## Results

Numbers, figures, what worked and what didn't.

## What I learned

One or two things you'd do differently next time.
