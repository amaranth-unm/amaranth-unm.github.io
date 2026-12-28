---
title: Collaborative Class Projects
layout: base
date: 2024-10-26
description: "Turn course assignments into public scholarship. Amaranth helps UNM instructors showcase class research with websites that are free, durable, and fundamentally collaborative."
header-title: "Bring students together"
header-links:
  designing-for-an-audience: "Writing for the public"
  built-to-last: "After the semester"
  how-it-works: "Running a class site"
  examples: "Student projects"
header-image: /assets/images/headers/oil-painting.jpg
header-position: 72% 73%
header-caption: "Everyone in this painter’s workshop has a job, from the master at the canvas to the apprentices practicing their drawing. A class project divides the work the same way."
redirect_from: /websites/class-projects
---

The instructor usually knows why a student has written a paper on the history of a particular building at UNM. (Quite possibly the instructor assigned it.) Someone who finds the essay by looking up the building where her grandmother worked has an entirely different set of questions. What would it take to write for both of them?
{: .lead}

## Designing for an audience

On a class website, one student’s essay becomes part of the context for another’s. Put a photograph of the building next to a floor plan. Can you see where people worked? Who got an office? If a classmate has written about the people who cleaned the building, where would you want to put the link?

## Digital literacy without coding

Students write in plain text files. They learn how to put an image on a page, how the title gets into the menu, and how to recover yesterday’s version of an essay. (This last skill tends to acquire a certain urgency all at once.)

## Built to last

We publish class sites on GitHub Pages and keep the source files together so another class can add to the project. Some of our earliest sites are still online nearly a decade later. It’s worth deciding early who will look after the site and how students would like to be credited, and making arrangements for anyone who’d prefer to keep their work private.

## How it works

The instructor can start with a GitHub account and a copy of the class template. Try replacing one sample page with an assignment you already use. The [Xanthan getting started guide](https://xanthan-web.github.io/docs/getting-started) walks through the setup. Our [Instructor’s Guide](/public-scholarship/instructors-guide) helps you decide when to work on the site during the semester. We’re [happy to visit your class](/collaborate).

## Examples

{% assign all_sites = site.data.websites | where: "category", "class-project" | sort: "display-order" %}
{% include feature-blocks.html cards=all_sites screenshot=true %}

<p class="mt-3 text-end"><a href="/public-scholarship/gallery" class="btn-cta">See portfolios and ScrollStories too →</a></p>
