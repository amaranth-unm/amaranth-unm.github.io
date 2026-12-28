---
layout: base
title: About Amaranth
author: Fred Gibbs
date: 2025-01-01
description: "Amaranth is the University of New Mexico’s digital humanities studio. Our mission, our vision, what we do, and where we’re headed next."
header-title: "About Amaranth"
header-links:
  what-we-do: "What we do"
  our-vision: "Our vision"
  whats-next: "What’s next"
  team: "Who we are"
header-image: /assets/images/headers/oil-painting.jpg
header-position: 50% 73%
header-caption: "Painting was collaborative work. While the master paints the large canvas, an assistant prepares a palette, two men grind the colors and apprentices practice their drawing."
redirect_from:
  - /studio/ethos
  - /about/future-directions
  - /studio/future-directions
  - /about/overview
  - /projects/overview
  - /about/why-amaranth
  - /studio/why-amaranth
---

Amaranth is the University of New Mexico’s digital humanities studio. Our mission is to help people across the university make things with digital tools and think critically about them, in their courses, their research, and the work they share with the public.
{: .lead}

## What we do

**Course projects.** We help instructors plan digital assignments and help students finish them. In our first year we worked with 180 students in 14 courses, and nine class websites went online.

**AI literacy.** We run [AI workshops](/ai/) for every department at UNM and help people try AI on their own work. Using it well includes knowing how to check what it gives you, and when to do without it.

**Research.** We work alongside faculty and graduate students who want to see what digital methods could add to a project. A small pilot can become a [grant proposal](/digital-humanities/grants/).

**Public scholarship.** We help people publish [websites, exhibits, podcasts, and posters](/public-scholarship/) that readers outside the university will want to spend time with, and [3D replicas](/3d-pedagogy/) they can pick up.

## Our vision

We want UNM to be a place where humanists help decide what AI is good for, and where new kinds of digital research in the humanities reach scholars and the public alike.
{: .statement}

The humanities have a great deal of experience with questions that new technology keeps raising. Whose voices are missing? What does a source leave out? Who gets to decide? We’d like the people who ask those questions to be building the tools, too.

That takes collaboration across departments and with partners beyond the university, and it contributes to UNM’s 2040 goals for research and experiential learning.

## What’s next
{: #whats-next}

**Historical maps with AI.** We’re exploring how AI can help line up old maps with modern ones, so that a class could take on a mapping project without giving up half the semester.

**Data the public can explore.** We’re working on charts and maps for our class websites that let readers follow questions of their own and get back to the sources.

**More partners.** We worked with eight campus partners in our first year. We’d like to work with more faculty, schools, museums, and archives, and to [pursue funding together](/digital-humanities/grants/).

<p class="section-link-bar"><a href="/collaborate">Work with us →</a></p>

## Team

{% for member in site.data.team.people %}
<div class="card card-horizontal mb-4" style="max-width: 100%;">
  <div class="row g-0 align-items-center">
    <div class="col-md-4">
      <img src="{{ site.baseurl }}/assets/images/team/{{ member.pic }}" class="img-fluid rounded-start" alt="{{ member.name }}"
        style="object-fit:cover; height:100%; min-height:220px;">
    </div>
    <div class="col-md-8">
      <div class="card-body">
        <h6 class="card-subtitle mb-1">{{ member.position }}</h6>
        <h4 class="card-title mb-2">{{ member.name }}</h4>
        <p class="card-text">{{ member.bio }}</p>
        {% if member.link %}
        <p class="card-text"><small class="text-muted"><a href="{{ member.link }}" target="_blank">{{ member.link }}</a></small></p>
        {% endif %}
      </div>
    </div>
  </div>
</div>
{% endfor %}

## More about the studio

- [The studio](/about/space) has our hours, our equipment, and how to find us in Mesa Vista Hall.
- [Why the name?](/about/name-origins/) follows amaranth from Greek myth to sacred grain to a particularly tenacious weed.
- [Year 1 review](/about/annual-report-25-26/) looks back at what we made.
- [Events](/about/events) lists workshops and gatherings we’ve hosted. For AI workshops, see the [AI Workbench calendar](/ai-workbench/workshops/).
- [Header images](/about/header-images) gathers the prints and photographs that open each page, with what they show and where they came from.
