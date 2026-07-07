---
title: "Markdown Slide Decks with Marp"
slug: "markdown-slide-decks-marp"
description: "Stop hand-formatting slides. Marp turns Markdown into version-controlled, brandable decks—one CSS theme, one export command, no PowerPoint hostage situation."
date: "2026-06-24"
category: "use-case"
tags:
  - Markdown Slides
  - Marp
  - Slide Decks
  - Markdown Presentations
  - Version-Controlled Presentations
draft: false
tothePoint: true
---

> _**TL;DR:** Marp turns Markdown into slide decks — version-controlled, brandable, and AI-readable — so your presentations stay as editable as your notes._

## The problem

You spent an hour getting the fonts right. Your colleague spent another hour fixing the logo. Neither of you can merge your work, search across decks, or see what changed without starting from scratch.

That's not a missing feature. That's **format lock-in**. And you're paying the subscription.

When your brand updates — new colors, new logo — someone has to reopen every deck by hand and fix them one by one. PowerPoint doesn't have a "re-theme all" button. It has a "bill you per seat" button. That's not a feature comparison. That's a business model.

The format is the problem. The fix is a format that works the way your team does — editable, searchable, mergable.

## The solution: Marp

Marp is a tool that turns plain Markdown files into presentation slides — PDF, PPTX, or HTML — from a single command.

Here's a complete, working, branded deck:

```markdown
---
marp: true
theme: company-theme
---

# Q3 Board Update
Revenue up. Churn down. AI doing the boring parts.

---

## Wins This Quarter
- Signed 3 new logos
- Cut reporting time by 80%
- Shipped the vault rebrand

---

## Asks
- Budget for OCR pipeline
- Intro to Acme's CFO
```

That's the whole deck. The `---` between sections separates slides. The small info block at the top (YAML frontmatter — stores settings like the theme name) tells Marp to render it as a deck. Everything else is plain Markdown — headings, lists, bold text.

You edit it like a note, commit it like code, share it as a PDF or PPTX. The AI reads the whole thing in milliseconds.

Need a section divider slide? A full-bleed title page? A table with brand-colored headers? Marp handles those too — the AI knows the directives and applies them automatically. You'll find a real example in the [migration toolkit](https://github.com/markdown-company/ai-native-migration-templates) at `templates/marp/example-deck.md`.

## Why it works

- **Plain text, plain truth.** Markdown diffs cleanly — a "diff" shows exactly what changed between two versions, line by line. Every change is a permanent record, not a "track changes" mess.
- **Prompt-native.** Your AI assistant reads the entire deck in milliseconds and can rewrite any slide from one instruction.
- **Time-proof.** No subscription. No license server. No vendor pivoting to a business model that locks your data. The tool is open-source and runs on your machine.
- **One theme, one brand.** Change your company colors once in a **CSS file** (a single document that defines how things look — fonts, colors, logo position, slide numbers). Re-export to PDF or PPTX. Every deck updates automatically — past and future.

## How to use it

### How to use it (one step)

Write a prompt for your AI:

> *"Write me a Marp presentation about Q3 results. Keep it to 5 slides — title slide, 3 content slides, closing call-to-action."*

The AI writes the entire deck in Markdown — correct frontmatter, theme reference, slide breaks. You save the file, run one export command, and get your deck. No formatting. No text box wrestling.

To make this repeatable, see the options below — add 2 lines to your `AGENTS.md` or create a skill file. Next time you say "write a deck about [topic]," the AI already knows your theme, frontmatter, and export setup.

### How to set it up

Three ways to run Marp. You'll likely need two.

#### Method 1: npx (for AI agents — recommended)

This is how AI agents will use Marp. Requires **Node.js**. Ask your AI agent to install it for you or download Node.js from [nodejs.org](https://nodejs.org) (choose the LTS version — it's the stable one). 
Then by running the following command from a terminal, your agents will be able to export your slides.

```bash
npx @marp-team/marp-cli deck.md -o deck.pdf
```

`npx` downloads and runs the tool in one step — no permanent install. The command reads `deck.md` and exports it as a PDF. The same command works for PowerPoint (`-o deck.pptx`) or HTML (`-o deck.html`).

Run it from your terminal, your AI agent, or your automation pipeline.

#### Method 2a: Obsidian (for quick preview)

[Obsidian](https://obsidian.md) is a free, open-source note-taking app built on Markdown — your notes are plain files on your computer, no lock-in.

Install the **Marp Slides** plugin: open Obsidian, go to Settings → Community plugins → Turn off Restricted Mode → Browse, search "Marp Slides", click Install, then Enable. Now you write and preview decks inside your vault, alongside your notes, CRM, and product specs. The slide preview updates as you type.

#### Method 2b: VSCodium or Visual Studio Code

If you already use [VS Code](https://code.visualstudio.com) or [VSCodium](https://vscodium.com), install the Marp extension from the marketplace. Write the deck, preview slides side-by-side, export with one click.

### Creating your company theme

A Marp theme is one CSS file — it defines fonts, colors, logo position, and slide numbers.

To build one from your existing brand:

- **Colors**: Open your website or brand guide. Look for hex codes like `#1a1a2e` or `#ff6b35` — these are your palette.
- **Fonts**: Note the font names your brand uses (e.g., "Inter" or "IBM Plex Sans").
- **Logo**: Get your logo file (SVG or PNG). Add it as a background image in the CSS.

Place the CSS file next to your deck. Reference it in the frontmatter: `theme: your-company-name`.

Grab the starter theme from the Marp docs — edit six values and you're branded.

## Ensure repeatability

### Option A: 2 lines in your AGENTS.md

Quickest setup. Add this to your `AGENTS.md`:

> To create a deck: write Markdown with `marp: true` and `theme: company-theme` in frontmatter, `---` between slides. Export with `npx @marp-team/marp-cli deck.md -o deck.pdf`.

Your AI reads `AGENTS.md` on every task. One mention and it knows.

### Option B: Create a skill

If you need more control (theme, frontmatter, export preferences bundled together), create a `.md` file in your skills folder with the full frontmatter template and theme reference. The AI reads it before generating any deck. Just ask your agent to create it for you.

### Frontmatter for collaboration

If your team works on the same decks, add metadata to the YAML frontmatter:

```yaml
---
marp: true
theme: company-theme
author: "Your Name"
status: draft
reviewers: ["colleague@company.com"]
version: 1
---
```

AI agents can search by status (`all decks where status: draft`), Git tracks who changed what (if you use Git), and everyone knows which version is current.

## What you gain

- **Decks in minutes, not afternoons.** Write once, export to PDF, PPTX, or HTML.
- **Brand consistency by default.** One CSS file, every deck looks like you.
- **Version-controlled history.** Every draft is a permanent snapshot. No more `final_v3` filename chaos.
- **AI-collaborative.** "Rewrite slide 4 to be punchier" — the AI reads the whole deck and executes that in seconds.
- **Portable forever.** Markdown outlives every presentation tool ever built.

## What's next

Decks ready. Now social media: [Generate Branded Social Posts with Remotion](/guide/remotion-social-posts-from-markdown).

---

> **Your data. Your rules. Let's write it that way.** By [Charles Henri Gayot](https://linkedin.com/in/gayot/).
