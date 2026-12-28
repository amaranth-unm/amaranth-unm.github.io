---
title: 3D Projects
layout: base
date: 2026-12-04
description: "Explore four UNM history projects using 3D printing to compare World War I monuments, roll cylinder seals, examine medieval capitals and model terrain."
header-title: "3D Pedagogy Projects"
header-links:
  war-memorials: "War memorials"
  cylinder-seals: "Roll a queen’s seal"
  carved-capitals: "Handle a carved capital"
  terrain: "Trace the terrain"
header-image: /assets/images/headers/projects-header-wwi-monuments.png
header-position: 74% 0%
header-caption: "At Port Sunlight the soldiers are part of a crowd. The composite memorial an AI produced, shown alongside, has one soldier alone on a pedestal."
---

What happens when you shrink a monument, enlarge a mountain, or roll a queen’s seal across a piece of Play-Doh? These are four experiments in teaching history with objects we can make in the studio.
{: .lead}

The projects have given us some good reasons to keep the photographs, too. For one thing, when you’ve printed a whole series of architectural details in different colors, it’s useful to be reminded which differences you introduced yourself.

{% assign projects = site.data['3d-projects'] | sort: "display-order" %}
{% include feature-blocks.html cards=projects screenshot=false %}


