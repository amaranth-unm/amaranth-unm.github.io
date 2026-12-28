---
layout: base
title: Events
description: "Upcoming and past events from Amaranth, UNM's Digital Humanities Studio. Workshops, talks, and hands-on sessions on digital storytelling, 3D printing, web development, and more."
header-title: "Events"
header-note: "A few of the things we’ve gathered to try, show, and talk about at UNM."
header-image: /assets/images/headers/woudanus-leiden-library-1610.jpg
header-position: 50% 67%
header-caption: "The university library at Leiden in 1610. Most of the visitors are standing in pairs, talking. Our events are for that too."
redirect_from: /studio/events
---

{% assign events = site.data.events %}

{% include event.html events = events %}
