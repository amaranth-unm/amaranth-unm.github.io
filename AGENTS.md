# Amaranth Project Guidelines

## What is Amaranth?
Amaranth is UNM's digital humanities studio. It supports student and faculty research, public humanities scholarship, and community engagement, and it offers hands-on AI help (workshops, tutorials, and one-on-one sessions) to every department at UNM. The website is both a resource hub and the studio's public face.

**Primary maintainers:** Fred Gibbs (director) + graduate student studio manager

**What the site should accomplish:**
- Anyone at UNM looking for help with AI should recognize Amaranth as a place to get it, whatever their department. Open the AI pages with a plain statement of what is offered, to whom, and how to ask. Keep the humanist argument, but put it after that.
- Teaching support for AI (course policies, syllabus statements) belongs mainly to the Center for Teaching & Learning. Point there for it. Amaranth's lane is AI for research and other work, plus the AI Sketchbook as a place to trade assignments.
- Humanities scholars should come away curious about what digital methods, now quicker to try with AI, could do with their own sources.
- Faculty and community partners should see Amaranth as a collaborator on grant proposals: pilot first, then proposal (`/digital-humanities/grants/`).

**Target audiences:**
- UNM students, staff, and faculty in any department who want to try AI on research or other work
- Humanities faculty and graduate students considering a digital or AI-assisted project, including a grant-funded one
- Faculty creating websites for research projects or groups
- Students building personal portfolios
- Instructors running multi-semester class projects
- Community partners and anyone interested in digital humanities collaboration

**Companion sites** (separate repos, published under amaranth.unm.edu):
- AI Workbench (`/ai-workbench/`, repo `ai-workbench`): AI workshops, tutorials, research examples, and methods. The workshop series was called Reliable AI until December 2026.
- AI Sketchbook (`/ai-sketchbook/`, repo `ai-sketchbook`): teaching activities and assignments.
- `/reliable-ai/` (repo `reliable-ai`) only redirects old addresses to AI Workbench.

## Tech Stack
- **Static site generator:** Jekyll (GitHub Pages compatible)
- **CSS framework:** Bootstrap
- **Hosting:** GitHub Pages (amaranth-unm.github.io)
- **Related project:** [Xanthan](https://xanthan-web.github.io) - the template system Amaranth helps people use

## Running Locally
```bash
bundle exec jekyll serve
```
Then visit http://localhost:4000

## Project Structure

```
├── _config.yml          # Site configuration
├── _data/               # Data files (YAML)
│   ├── events.yml       # Events listing
│   ├── team.yml         # Team member info
│   └── top-nav.yml      # Navigation structure
├── _includes/           # Reusable components
├── _layouts/            # Page templates (base.html)
├── assets/images/       # All images, organized by type
│   ├── headers/         # Page header/hero images (2000px max)
│   ├── events/          # Event images (1600px max)
│   ├── posters/         # Poster images (1600px max)
│   ├── projects/        # Project images (1600px max)
│   ├── site/            # General site assets (1600px max)
│   └── team/            # Team photos (1200px max)
├── scripts/             # Utility scripts
│   ├── README.md            # shared with Xanthan — don't edit
│   ├── update-xanthan.sh    # copies in newer Xanthan components
│   ├── optimize-images.sh   # shared with Xanthan — don't edit
│   └── update-image-refs.sh # shared with Xanthan — don't edit
├── about/               # "About" menu: studio pages, equipment/, name-origins/
├── digital-humanities/  # "Digital Humanities" menu: overview, history/, grants/
├── ai/                  # "AI" menu
├── public-scholarship/  # "Public Scholarship" menu: websites, posters, audio guides
├── 3d-pedagogy/         # "3D Pedagogy" menu: index is Tactile Learning; printing/, objex/
└── collaborate.md       # top-level pages that sit outside the menus
```

## Content Guidelines

### Lead paragraph
The first paragraph of body text on every page (immediately after the frontmatter, before any `##` heading) must use lead styling and be exactly one paragraph:

```markdown
This is the opening paragraph that sets up the page.
{: .lead}
```

- Only one paragraph gets `{: .lead}` — always the first one, never a later one
- Do not apply `{: .lead}` to a paragraph that follows a `##` heading
- Keep the lede to 2–4 sentences; it should orient the reader, not summarize the whole page

### Tone & Voice
- **Inspirational and approachable** - we want to excite people about possibilities
- **Avoid sycophantic language** - no excessive praise or over-the-top enthusiasm
- **Clear and practical** - this is for people learning, so clarity beats cleverness
- **Encouraging but honest** - acknowledge that things can be learned without overpromising ease

### Writing for the Audience
Remember readers may be:
- Unfamiliar with web technologies
- Nervous about trying something new
- Looking for quick answers to specific questions
- Deciding whether Amaranth can help them

## File Naming Conventions

### Markdown Files
- Use lowercase with hyphens: `class-projects.md`, `oral-histories.md`
- Keep names short but descriptive
- Match URL structure expectations

### Images
- Use lowercase with hyphens: `poster-printer.jpg`, `vr-headsets.jpg`
- Prefer JPG for photos, PNG for graphics with transparency, SVG for icons
- Place in appropriate `assets/images/[type]/` folder
- Optimize large images before committing (see Image Management below)

### Front Matter
Standard page front matter:
```yaml
---
title: Page Title
layout: base
date: YYYY-MM-DD
header-image: /assets/images/headers/image-name.jpg
# HEADERS.md lists the header fields; a ScrollStory page also sets `scrollstory: true`
---
```

## Components shared with Xanthan
Amaranth uses Xanthan 2.0's components (`_data/xanthan.yml` says which version). Xanthan is the source: don't edit its files here. Fix or extend them in [xanthan-web](https://github.com/xanthan-web/xanthan-web.github.io), then copy the new versions in from a local copy of Xanthan:

```bash
bash scripts/update-xanthan.sh ../xanthan
```

The script lists every file it copies and leaves everything else alone. Look through the site locally before committing. Xanthan's [Component Library](https://xanthan-web.github.io/docs/reference/component-library) explains each component; the ones that work here are the ones in that list.

**Amaranth's styles always win.** Xanthan's styles load in a lower CSS layer (`assets/css/xanthan.css`), so any rule in Amaranth's own stylesheets overrides them:

| File | What it holds |
|------|---------------|
| `assets/css/amaranth-unm.css` | The palette, text, header, menus, footer, and everything particular to Amaranth |
| `assets/css/scrollstories.css` | Plates, and the paper text boxes that pass over pictures |
| `assets/css/xanthan-amaranth.css` | Amaranth's colors and fonts for Xanthan's components |
| `assets/css/posters.css`, `annual-report.css` | Styles for one page, loaded by `css:` in its front matter |

Amaranth's stylesheets don't use `!important`. If a rule doesn't take effect, make its selector as specific as the one it's replacing.

Pan-and-zoom's stylesheet is the one exception. It loads outside the layer, because it adjusts the text boxes.

**Amaranth's own includes** are the ones directly in `_includes/`, plus `scrollybox/plate.html` and `scrollybox/closing-note.html`. For a picture that floats beside the text use Amaranth's `figure.html`; for a centered one, or one that links to a page, use `images/figure.html`.

To plan a pan-and-zoom tour, or revise a published one, use Xanthan's [Area Finder](https://xanthan-web.github.io/docs/scrollstories/area-finder).

## Image Management

### Adding New Images
1. Place in the correct `assets/images/[type]/` folder
2. Use descriptive, hyphenated lowercase names
3. Optimize them — one run per size in the table below (see "Optimizing images")
4. Verify images display correctly locally

### Optimizing images
The image scripts and the **Optimize Images** workflow are shared, unmodified, with
Xanthan and its sites; `scripts/README.md` documents them. Don't edit them here —
copy newer versions from xanthan-web. What's specific to Amaranth is the sizes:

- **No command line:** Actions tab → Optimize Images → Run workflow. Set *Folder*
  and *Longest edge* from the table (e.g. `assets/images/headers` at `2000`), run
  once unticked to preview, then again with *Actually change the files* ticked.
  The job limits the *longest* edge, so a tall image comes out smaller than the
  width-based commands below would make it; use those for portrait images.
- **Locally:** add `--preview` first to see what would change.
  ```bash
  bash scripts/optimize-images.sh --no-backup --folder headers --width 2000
  bash scripts/optimize-images.sh --no-backup --recursive --base-dir about/name-origins --width 2000
  bash scripts/optimize-images.sh --no-backup --folder team --width 1200
  # everything else at the default 1600 — name the folders you've added images to
  bash scripts/optimize-images.sh --no-backup --recursive --base-dir craft --base-dir projects
  bash scripts/update-image-refs.sh   # once at the end, if any PNGs became JPGs
  ```
  Don't run it with no options or `--base-dir .` — that would shrink the 2000px
  images to 1600px.

### Size Guidelines
| Type | Max Width | Use Case |
|------|-----------|----------|
| headers | 2000px | Page heroes |
| ScrollStory backgrounds (`about/name-origins/images`) | 2000px | Full-screen `scrollybox/bg` images |
| events/posters/projects/services/site | 1600px | General content |
| team | 1200px | Portraits |

## Navigation
Navigation is defined in `_data/top-nav.yml`. Each top-level menu has one folder, and a page lives in the folder of the menu it appears under, so the URL matches the menu (About > The Studio is `about/space.md` at `/about/space`). Pages that aren't in a menu go in the folder of the section they belong to.

When adding new pages:
1. Create the markdown file in the folder for its menu
2. Add entry to `top-nav.yml` if it should appear in nav
3. Use `disabled: true` for placeholder/coming-soon items

When moving or renaming a page, keep its old URL working: `git mv` the page together with its `images/` folder, update links to it, and add the old URL to its front matter as `redirect_from: /old/path` (the `jekyll-redirect-from` plugin builds the redirect).

Don't create top-level folders that share a name with another amaranth-unm repo published under amaranth.unm.edu, such as `ai-workbench/`, `ai-sketchbook/`, `reliable-ai/`, or `campus-history/`. Those URLs belong to the separate sites.

## Common Tasks

### Adding a new page
1. Create `folder/page-name.md` with proper front matter
2. Add to `_data/top-nav.yml` if needed
3. Add header image to `assets/images/headers/` if using one

### Adding team members
Edit `_data/team.yml` and add photo to `assets/images/team/`

### Adding events
Edit `_data/events.yml` and add image to `assets/images/events/`

## Important Reminders
- This site should be maintainable by graduate students learning web tech
- Documentation and standardization are priorities
- When in doubt, favor clarity and consistency over cleverness
- Always test locally before pushing changes
- Xanthan (xanthan-web.github.io) is the separate template project we help people use
