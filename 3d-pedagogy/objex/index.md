---
title: Objex
description: "Experiments from the Amaranth studio’s 3D printers at UNM, and what happened to the detail, texture, and proportions of each object along the way."
layout: base
date: 2025-08-03
header-title: "Gallery of 3D Printed Objex"
header-note: "Some of the most instructive prints are the ones we’d do differently."
header-image: images/com-print-done-cropped.jpg
header-caption: "A print of the memorial, just finished. The thin branches under the faces are supports the printer added, and they snap off afterward."
redirect_from: /projects/objex/
---

What comes off the printer depends quite a bit on what went into the scan. We keep some of our experiments here so you can see what happens to the details of a carving, the texture of a surface, or the proportions of an object along the way.
{: .lead}

{% assign objex-placeholder = site.data['3d-objex'] | where: "category", "placeholder" | sort: "display-order" %}
{% include feature-blocks.html cards=objex-placeholder screenshot=false %}



