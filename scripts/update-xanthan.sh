#!/bin/bash
# Copy Xanthan's shared components into this site.
#
# Usage, from the top of this site, with a copy of Xanthan somewhere on your computer:
#   bash scripts/update-xanthan.sh ../xanthan
#
# It overwrites only the files listed below, so don't edit those here: fix them in
# Xanthan and run this again. Amaranth's own layout, header, menus, footer, text
# styles and plates are not Xanthan's, and this script never touches them.
# Afterward, look through the site locally before you commit.

set -e
SRC="$1"
if [ ! -f "$SRC/_data/xanthan.yml" ] || [ ! -f "$SRC/assets/css/base.css" ]; then
  echo "Give the path to a copy of Xanthan: bash scripts/update-xanthan.sh ../xanthan" >&2
  exit 1
fi
if [ ! -f _includes/header-studio.html ]; then
  echo "Run this from the top of the Amaranth site." >&2
  exit 1
fi

FILES="
_data/xanthan.yml
_includes/cards/card-grid.html
_includes/cards/card-stack.html
_includes/cards/card-toc.html
_includes/cards/card-toc-compact.html
_includes/helpers/card-image.html
_includes/helpers/find-item.html
_includes/helpers/image-path.html
_includes/helpers/link-path.html
_includes/images/carousel.html
_includes/images/figure.html
_includes/images/figure-wrap.html
_includes/images/image-grid.html
_includes/images/jumbotron.html
_includes/images/juxtapose.html
_includes/layout/expandable.html
_includes/layout/expandable-end.html
_includes/layout/feature-grid.html
_includes/layout/feature-row.html
_includes/layout/people.html
_includes/maps/figure-map.html
_includes/maps/map-assets.html
_includes/maps/map-config.html
_includes/maps/story-map.html
_includes/maps/story-map-end.html
_includes/maps/story-map-panel.html
_includes/maps/story-map-panel-end.html
_includes/maps/story-map-step.html
_includes/media/audio.html
_includes/media/player.html
_includes/nav/collection-table.html
_includes/nav/gallery-grid.html
_includes/nav/map.html
_includes/nav/previous-next.html
_includes/scrollstory/sequence.html
_includes/scrollstory/slides.html
_includes/scrollybox/auto-scroll.html
_includes/scrollybox/bg.html
_includes/scrollybox/bg-multi-long.html
_includes/scrollybox/bg-multi-long-end.html
_includes/scrollybox/bg-multi-long-close.html
_includes/scrollybox/bg-ss.html
_includes/scrollybox/bg-ss-image.html
_includes/scrollybox/bg-ss-end.html
_includes/scrollybox/bg-ss-close.html
_includes/scrollybox/bg-sticky.html
_includes/scrollybox/bg-switch.html
_includes/scrollybox/pan-zoom.html
assets/css/backgrounds.css
assets/css/buttons.css
assets/css/cards.css
assets/css/collection.css
assets/css/expandable.css
assets/css/feature-grid.css
assets/css/gallery.css
assets/css/images.css
assets/css/jumbotron.css
assets/css/map.css
assets/css/media.css
assets/css/pan-zoom.css
assets/css/people.css
assets/css/slides.css
assets/css/story-map.css
assets/css/story-sequence.css
assets/css/tags.css
assets/css/toc.css
assets/js/map-features.js
assets/js/pan-zoom.js
assets/js/slides.js
assets/js/story-map.js
assets/js/story-sequence.js
assets/js/tables.js
scripts/README.md
scripts/optimize-images.sh
scripts/update-image-refs.sh
"

missing=0
for f in $FILES; do
  if [ ! -f "$SRC/$f" ]; then
    echo "Xanthan no longer has $f" >&2
    missing=1
  fi
done
[ "$missing" = 0 ] || { echo "Nothing was copied. Update the list in this script first." >&2; exit 1; }

for f in $FILES; do
  mkdir -p "$(dirname "$f")"
  cp "$SRC/$f" "$f"
done

# Xanthan's base.css sets colors, fonts and spacing in one :root block, then
# styles whole pages. Amaranth needs only the block.
{
  echo "/* Xanthan's settings, copied from the :root block of its base.css by"
  echo "   scripts/update-xanthan.sh. Don't edit this file: Amaranth's own values are in"
  echo "   xanthan-amaranth.css. */"
  awk '/^ *:root *\{/ {on=1} on {print} on && /^ *\}/ {exit}' "$SRC/assets/css/base.css"
} > assets/css/xanthan-tokens.css

echo "Copied Xanthan $(sed -n 's/^version: *//p' _data/xanthan.yml). Now check the site locally."
