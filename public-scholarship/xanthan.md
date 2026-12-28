---
layout: base
title: Xanthan
description: "Xanthan is Amaranth's open-source Jekyll framework for academic websites. Free hosting, no vendor lock-in, AI-legible structure, and years of classroom use at UNM."
header-title: "Build for stability and growth"
header-links:
  what-xanthan-offers: "What’s included"
  built-with-xanthan: "Sites built with Xanthan"
  try-it: "Try a first page"
header-image: /assets/images/headers/bosse-taille-douce-1642.jpg
header-position: 75% 65%
header-caption: "Printers ink a copperplate and run it through a rolling press. The plate can be used again and again, which is the idea behind a website template."
showcase_sites:
  - Campus Histories
  - Metahistory
  - Medieval Elite Marriages
redirect_from: /projects/xanthan
---

Xanthan began with a fairly mundane teaching problem. How could we put a whole class’s work on one website and still be able to do something with it next semester? We wound up making a set of open-source templates that students, scholars, and community partners can use for their own sites.
{: .lead}

## What’s inside a website?
{: #a-new-kind-of-web-publishing}

Open a Xanthan project and you’ll find a folder of images, text files you can read and edit, and a set of instructions for turning them into webpages. A program called Jekyll follows those instructions. GitHub Pages hosts the site.

Having the files matters. If you’ve put ten years into annotating a collection of documents, you’d like to be able to change the way people browse them without spending the eleventh year copying and pasting.

## What Xanthan offers

Start with a Portfolio, Class Project, Object Collection, or ScrollStory template. The [Xanthan guides](https://xanthan-web.github.io) walk you through making a copy in your GitHub account and publishing a page.

We’re also experimenting with how well AI assistants can explain and edit these files. If you’d like to rearrange the collection by date, for instance, you can ask which file you’d need to change. Then there’s the interesting business of what to do with the undated documents.

## Built with Xanthan
Every semester we add a handful of new projects to our portfolio. Here are a few recent highlights.

{% assign showcase = "" | split: "" %}
{% for t in page.showcase_sites %}
  {% assign match = site.data.websites | where: "title", t | first %}
  {% if match %}{% assign showcase = showcase | push: match %}{% endif %}
{% endfor %}
{% include card-grid.html cards=showcase title-only=true gallery=true %}

<p class="mt-3 text-end"><a href="/public-scholarship/gallery" class="btn-cta">See more in the gallery →</a></p>


## Try it!

The documentation starts with setting up a site and takes you through building a scrolling narrative and changing the design. If you’d like company for the first few steps, [come by the studio](/about/space).

<p style="text-align: right"><a href="https://xanthan-web.github.io" class="btn-cta" target="_blank">Make a website with Xanthan →</a></p>
