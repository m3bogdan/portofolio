---
title: This website
summary: A static portfolio built with Astro, where every project is a single Markdown file.
date: 2026-12-16
type: personal
tags: [Web]
stack: [Astro, TypeScript, CSS, Vercel]
links:
  github: https://github.com/m3bogdan/portofolio
---

## Overview

My portfolio used to be a Bootstrap template with about ten jQuery plugins and a contact form that needed PHP. I rebuilt it as a small Astro site that ships almost no JavaScript.

## How it works

Each project is a Markdown file in `src/content/projects/`. Astro validates the frontmatter against a schema at build time, generates this page from the body, and adds the project to the list on the home page. The only script on the site is the one that filters that list.

The design borrows from a Jupyter notebook: each section of the home page is a numbered cell, and the filter buttons rewrite the code in the projects cell.
