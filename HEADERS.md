# Amaranth page headers

The base layout includes `_includes/header-studio.html`. Every page gets one title. Put that title in the front matter and start the body with the opening paragraph. Use `##` for the first section heading.

## An illustrated page

```yaml
---
layout: base
title: The Space
header-title: "Where the work happens"
header-links:
  come-by: Studio hours
  directions: Directions
  whats-here: Equipment
  a-look-inside: 360° tour
header-image: /assets/images/headers/studio-in-august.jpg
header-position: 47% 46%
header-caption: "The studio’s worktable, big enough for a seminar, with VR headsets out and the 3D printer behind."
header-color: true
---
```

The title sits beside the image on desktop and mobile. The header fills about 60% of the window’s height, and the image takes about 60% of its width. The credit sits right under the image in small, faint type, aligned right. The caption follows it, slightly dimmed so that the title stays the brightest thing in the header. On phones they span the width of the header. Select the picture to see the entire image, or follow the credit to the collection record.

Use two to four short links when someone might come for one particular section. Pair the heading’s existing ID (without a hash) with a label that makes sense by itself. Keep them in reading order. Check each destination after changing a heading.

For a short page or an essay that works best in order, use one sentence in `header-note` to give someone a reason to read on. Leave it out if it would repeat the first paragraph. Use only one of these fields per page.

The header grows if the title wraps or the reader enlarges the text. All pages share the same type, spacing and alignment. Skip page-specific height, tier, opacity, zoom and filter settings. The layout no longer uses them.

ScrollStory pages open on a title page. Add `scrollstory: true` and the picture fills the window below the menu bar. The breadcrumb, title and links sit over its lower left corner, which is darkened, and the credit and caption sit in a panel at the lower right. A small ScrollStory label at the top links to the ScrollStories page. The layout also ends the page with a note that says what a ScrollStory is and links to the same place (`_includes/scrollybox/closing-note.html`). On a phone the credit and caption follow the picture. Use it only on pages built with the `scrollybox` includes. If other pages use it, the full window stops meaning “this one moves as you scroll.” Check `header-position` at desktop and phone widths, because the title covers the lower left of the picture.

- Use an early modern print or other relevant historical illustration. The stylesheet renders it in warm monochrome. Digital Humanities uses black-and-white photographs of early computing. The source file, images in the body and social previews keep their original colors.
- Pages under `/3d-pedagogy/` show the original colors in the header as well. Use a photograph, scan or model that shows the point of the page.
- Omit `header-image` on reference pages that need only a title, such as the studio equipment guides.
- The homepage alone uses the full-screen botanical illustration with `header-eyebrow` below the title.

## The breadcrumb trail

The small line above the title is a breadcrumb trail: the menu, any page in between, then this page. It uses the short names from the menus (`_data/top-nav.yml`), so The Studio page reads “About / The Studio” above its title, “Where the work happens.” That leaves `header-title` free to be more descriptive than the menu name.

- A page in a menu takes its name from the menu. Any other page uses `header-breadcrumb`, or `title` if there isn’t one.
- A page in a subfolder picks up the folder’s index page automatically, as the Objex pages do. Set `header-parent` when the parent lives somewhere else.
- The last step is left out when it would repeat the title word for word.
- Every step but the last is a link. A menu’s first page shows the menu’s full name on its own.

## Writing an image caption

Every page with a header picture and a caption is listed automatically on [Header images](/about/header-images), along with its credit and a link to the original. There is nothing to update by hand: the list is built by `_includes/header-gallery.html` from each page’s front matter and `_data/header-art.yml`.

Use `header-caption` to say what the picture shows and why it’s on this page. On About Amaranth, the painter’s workshop is there because painting was collaborative work, so the caption says so and names who is doing what. Make a statement, not a puzzle for the reader. A sentence or two is usually enough. If two pages use the same image, let each page’s subject decide which part of the picture you describe. Check that the detail is visible in the crop.

Keep the shared facts in `_data/header-art.yml`. Look up the image by its full path from the site root, even when the page uses a relative path. For a new image, add a record like this one.

```yaml
/assets/images/headers/collaboration.jpg:
  year: "1857"
  credit: "Utagawa Kunisada, Artisans"
  source: "https://www.metmuseum.org/art/collection/search/55723"
  alt: "Women carve, print and handle sheets of paper in a woodblock printing workshop."
```

Include the year, the maker when known, the subject or title, and a visual description. Link the credit to a collection record when available. Use `photo` for a separate photographic credit. Indicate an approximate date or range if the evidence warrants it. For a recent studio project, say what the year dates, especially if the object is much older than the replica. A file upload date alone cannot establish when a photograph was made.

## Optional fields

| Field | Use |
|---|---|
| `header-title` | A display title if it differs from `title`. |
| `header-links` | Selected section IDs and link labels, as in the example above. |
| `header-note` | A short observation or question under the title. |
| `header-id` | A previous heading’s anchor, without the hash, so old links still work. |
| `header-breadcrumb` | A short name for the breadcrumb trail when `title` is long or the page isn’t in a menu. |
| `header-parent` | The page this one belongs under, as a site path, when the folders don’t show it. The equipment guides use `/about/space#whats-here`. |
| `header-image` | Image path relative to the page, or an absolute site path starting with a slash. |
| `header-position` | Horizontal and vertical focal point for the crop. The default is centered. |
| `header-color` | Set to `true` to retain a source’s color, as on the studio and annual review pages and the hand-colored page on the name essay. |
| `scrollstory` | Set to `true` on a ScrollStory page for the full-window title page and the closing note described above. |
| `header-fit` | Set to `contain` if readers need the entire image, as with Aldus’s printer’s mark. |
| `header-caption` | What the picture shows and why it’s on this page, below the shared credit. Include one on each illustrated interior page. |
| `header-alt` | Override the shared visual description when a particular crop needs a different one. |
| `social-image` | Keep a project photo for link previews when the header uses a historical print. Defaults to the header image. |
| `social-image-alt` | Describe that photo for social previews. |

To adjust all interior headers, edit the `.page-header` rules in `assets/css/amaranth-unm.css`. Check the wide and narrow crops after changing an image. On a phone, make sure the detail that prompted you to choose the picture is still visible.
