---
title: Objex
layout: base
date: 2025-08-03
header-image: images/com-print-done-cropped.jpg
header-title: "Objects worth holding"
header-tier: section
header-filter: photo
cards:
  - title: "Chalchiuhtlicue"
    image: "images/chalchiuhtlicue-temp.jpg"
    summary: Challenging expectations of artifact size.
    link: "chalchiuhtlicue"

  - title: "Teotihuacan Jaguars"
    image: "/assets/images/headers/jaguars-temp.jpg"
    summary: Showing different outcomes based on print detail settings.
    link: "jaguars"

  - title: "Brad & Chad"
    image: "/assets/images/headers/skull-temp.jpg"
    summary: Connecting an object to a concept.
    link: "skull"

  - title: "Communism Memorial"
    image: "images/anticommunist.png"
    summary: Demonstrating the potential for capturing texture.
    link: "anticommunist"

  - title: "Notre Dame"
    image: "images/notre-dame-side-zoom-1.jpg"
    summary: Showcasing an especially intricate model.
    link: "notredame"

  - title: "Printer Turds"
    image: "images/extrusion-bronze.jpg"
    summary: Explaining the material used for 3D printing.
    link: "filament"
redirect_from: /projects/objex/
---

## Gallery of 3D Printed Objex

## Encounter
{: .gallery-heading}

{% assign objex-encounter = site.data.3d-objex | where: "category", "encounter" | sort: "display-order" %}
{% include feature-blocks.html cards=objex-encounter screenshot=false %}


## Inquiry
{: .gallery-heading}

{% assign objex-inquiry = site.data.3d-objex | where: "category", "inquiry" | sort: "display-order" %}
{% include feature-blocks.html cards=objex-inquiry screenshot=false %}