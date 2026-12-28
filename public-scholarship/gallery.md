---
layout: base
title: Gallery
date: 2026-01-30
description: "Examples of student and faculty websites built with Amaranth and Xanthan at UNM. Collaborative class projects, portfolios, ScrollStories, and research sites."
header-title: "Website Gallery"
header-note: "Which of these ideas would you borrow for your own site?"
header-image: /assets/images/headers/gallery.webp
header-position: 53% 88%
header-caption: "A collector’s gallery, hung floor to ceiling, with visitors gathered around one painting. This page is the same idea with websites."
redirect_from: /websites/gallery
---

## What gets built here

UNM students and faculty made these sites with Amaranth and [Xanthan](https://xanthan-web.github.io). If you see a page that does something you’d like to try, [send us the link](/collaborate). We can show you how it works.
{: .lead}

## Class Projects
{: .gallery-heading}

{% assign class_sites = site.data.websites | where: "category", "class-project" | sort: "display-order" %}
{% include feature-blocks.html cards=class_sites screenshot=true %}

## Portfolios
{: .gallery-heading}

{% assign portfolio_sites = site.data.websites | where: "category", "portfolio" | sort: "display-order" %}
{% include card-grid.html cards=portfolio_sites title-only=true gallery=true cols=2 %}

## ScrollStories
{: .gallery-heading}

{% assign scroll_sites = site.data.websites | where: "category", "scrollstory" | sort: "display-order" %}
{% include card-grid.html cards=scroll_sites title-only=true gallery=true %}
