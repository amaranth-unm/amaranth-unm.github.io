---
title: 3D Projects
layout: base
date: 2026-12-04
description: "3D printing ."
header-image: /assets/images/headers/playdoh-seal.jpg
header-tier: section
header-title: "3D Pedagogy Projects"
header-filter: photo
header-position: 20% 60%
header-caption: A 3D printed wax seal from Mesopotamia (c. 2026 BCE) embossed in Play-doh (c. 2026 CE).
---

## Projects

alternate right to left orientations for gallery of projects



## Encounter
{: .gallery-heading}

{% assign class_sites = site.data.3d-objex | where: "category", "encounter" | sort: "display-order" %}


## Inquiry
{: .gallery-heading}

{% assign portfolio_sites = site.data.3d-objex | where: "category", "inquiry" | sort: "display-order" %}
{% include feature-blocks.html cards=class_sites screenshot=true %}

