---
title: Portfolio Websites
layout: base
date: 2024-10-26
description: "Build a professional academic portfolio you own and control. Free hosting on GitHub Pages, no subscriptions, freedom to relocate. Showcase your research, teaching, and digital projects sustainably."
header-title: "Own your professional identity"
header-links:
  dont-build-on-borrowed-ground: "Choose what to share"
  built-to-last: "Keep your site portable"
  getting-started: "Get started"
  a-few-examples: "Browse portfolios"
header-image: /assets/images/headers/wormiani.jpg
header-position: 50% 50%
header-caption: "Ole Worm’s collection, sorted onto labeled shelves and hung from the ceiling. A portfolio is your own version: what you’ve made and how you choose to arrange it."
redirect_from: /websites/portfolios
---

Your CV tells me you’ve taught a course on food history four times. I’d love to see the assignment you’ve kept all four times. I’d be at least as interested in the one you tried once and will never, ever do again.
{: .lead}

## What belongs on your site?
{: #dont-build-on-borrowed-ground}

A portfolio gives you room to put a syllabus next to an account of how the course went, a photograph next to the article it took you three years to write, or a link to the archive you wish you’d known about when you started. Pick one thing you’d like a particular reader to find.

## Built to last

We use GitHub Pages. You keep a copy of the text, images, and files that turn them into a website. If you change institutions or decide to host the site elsewhere, the files can come with you. You’ll still have to update your CV.

## What you’ll learn
{: #digital-fluency-not-coding}

Start with the sample page. Change a heading, replace the photograph, and follow a link back to the homepage. Once you know where those three things live, you can do quite a bit on your own.

## If you’d like some help with the code
{: #ai-can-handle-syntax-you-make-the-decisions}

You can ask an AI assistant to find the file that controls the height of the header and explain how to change it. Try the change on one page and have a look on your phone. Did the new header push your name off the screen? Our [website tutorial](/ai-workbench/tutorials/building-websites-with-ai/) shows how to check an edit and undo it.

## Getting started
Check out the [Xanthan portfolio demo site](https://xanthan-web.github.io/portfolio-template/) to get a sense of the basic template. 

Follow the [Xanthan getting started guide](https://xanthan-web.github.io/docs/getting-started) to make your own copy. We’re happy to [work through the setup with you](/collaborate).

<p style="text-align: right"><a href="https://xanthan-web.github.io/docs/getting-started" class="btn-cta" target="_blank">Create your Portfolio! →</a></p>


## A few examples

{% assign sites = site.data.websites | where: "category", "portfolio" | sort: "display-order" %}
{% include card-grid.html cards=sites title-only=true gallery=true cols=2 %}

<p class="mt-3 text-end"><a href="/public-scholarship/gallery" class="btn-cta">See all examples →</a></p>


