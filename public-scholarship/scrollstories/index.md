---
title: ScrollStories
layout: base
date: 2024-10-26
description: "ScrollStories are scroll-driven digital narratives where backgrounds shift and text emerges as readers move through your argument. Built with Xanthan at Amaranth, UNM."
header-title: "Stories designed to be experienced"
header-note: "When should a reader see the evidence?"
header-image: /assets/images/headers/scroll-journey.jpg
header-position: 79% 55%
header-caption: "A handscroll tells a journey one section at a time. Here the procession crosses a bridge and slips behind the hills until more of the scroll is unrolled."
redirect_from: /websites/scrollstories/
---

Look at a photograph of a crowded street. How long did it take you to notice the sign in the upstairs window? If the sign has a good deal to do with your argument, when would you like your reader to see it?
{: .lead}

## A webpage designed to move through

A ScrollStory lets you keep the photograph in view while a few lines of text appear, move in on a detail, or bring in a second photograph of the same street. The reader controls the pace by scrolling.

Try [the story behind Amaranth’s name](/about/name-origins/) or [a short history of digital humanities](/digital-humanities/history/). Notice how long you have to look at an image before the next one appears. That’s an editorial decision you get to make, much as you’d decide where to end a paragraph.

We build these stories with [Xanthan](/public-scholarship/xanthan). Bring a couple of images you’d like to put in conversation. We can [try a sequence with you](/collaborate) and show you where to change the text and pictures.

{% assign all_sites = site.data.websites | where: "category", "scrollstory" | sort: "display-order" %}
{% assign sites = all_sites | slice: 0, 3 %}
{% include card-grid.html cards=sites title-only=true gallery=true %}

<p class="mt-3 text-end"><a href="/public-scholarship/gallery" class="btn-cta">See all examples →</a></p>
