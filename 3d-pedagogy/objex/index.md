---
title: Objex
layout: base
date: 2025-08-03
header-image: images/com-print-done-cropped.jpg
header-title: "Gallery of 3D Printed Objex"
header-tier: section
header-filter: photo
redirect_from: /projects/objex/
---

Each week we add to our collection of models printed in the Studio. We playfully title this collection Objex with an X to emphasize the artificiality of the models. Some of these prints originated from scans of things in the real world and others came into existence as AI-generated renderings.
{: .lead} 


## 3D Pedagogy
Through three broad categories -- Encounter, Inquiry, and Comparsion -- we investigate how 3D objects change the way we understand humanities topics. 

## Encounter
{: .gallery-heading}

How does transforming space, scale, or dimensionality change historical understanding?

{% assign objex-encounter = site.data.3d-objex | where: "category", "encounter" | sort: "display-order" %}
{% include feature-blocks.html cards=objex-encounter screenshot=false %}


## Inquiry
{: .gallery-heading}

{% assign objex-inquiry = site.data.3d-objex | where: "category", "inquiry" | sort: "display-order" %}
{% include feature-blocks.html cards=objex-inquiry screenshot=false %}