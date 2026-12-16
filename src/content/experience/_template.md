---
# ─── HOW TO ADD A JOB OR DEGREE ──────────────────────────────────────
# 1. Copy this file and rename it, e.g. `my-job.md`.
#    The file name becomes the URL: /experience/my-job
# 2. Fill in the fields. Delete the optional lines you don't need.
# 3. Write about it under the second `---` (optional).
#
# To show a project under one of the courses below, add these two lines
# to the project's frontmatter (in src/content/projects/):
#   education: my-degree          # this file's name, without .md
#   course: Machine Learning      # exactly the course name below
# ─────────────────────────────────────────────────────────────────────

title: MSc Something                    # required
org: Some University                    # required
place: Copenhagen                       # required
kind: education                         # required: education | work
start: 2025-08                          # required, YYYY-MM
end: null                               # YYYY-MM, or null for "present"
summary: One line for the home page.    # optional
skills: [Python, Statistics]            # optional, shown as "Skills learned"
courses:                                # optional, for education. List them oldest
                                        # first; the page shows them newest first.
  - name: Machine Learning
    code: KSMALEA1KU                    # optional
    semester: Fall 2025                 # optional
    ects: 7.5                           # optional
    note: Thesis title, etc.            # optional, shown under the name
draft: true                             # optional: true hides it from the site
---

Optional text about the job or degree.
