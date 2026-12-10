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

When the digital becomes physical
{: .lead} 

Each week we add to our collection of models printed in the Studio. We playfully title this collection Objex with an X to emphasize the artificiality of the models. Some of these prints originated from scans of things in the real world and others came into existence as AI-generated renderings.


{% assign objex-placeholder = site.data.3d-objex | where: "category", "placeholder" | sort: "display-order" %}
{% include feature-blocks.html cards=objex-placeholder screenshot=false %}



