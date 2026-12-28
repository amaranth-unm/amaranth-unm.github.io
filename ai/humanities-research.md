---
layout: base
seo-title: DH + AI | AI for Humanities Research at UNM | Amaranth
title: DH + AI
author: Fred Gibbs
date: 2026-09-10
description: "When is AI worth using in humanities research? Amaranth’s examples at UNM show what AI makes easier to try and how to check the evidence behind a result."
header-title: "DH + AI"
header-links:
  research-workflows-we-support: "Tasks worth trying"
  from-census-scan-to-comparison: "Reading a census table"
  building-capability: "Checking the results"
  getting-started: "Where to start"
header-image: /assets/images/headers/punch-card-warehouse.jpg
header-position: 55% 57%
header-caption: "Boxes of punched cards fill a federal records warehouse in 1959. Data on this scale once took a building to store."
redirect_from: /projects/ai-humanities
---

How much time would you spend learning to make a map if you weren’t sure a map would tell you anything? An afternoon? A semester? One reason we’re interested in AI for digital humanities research is that you can often have a look before you decide.
{: .lead .digital-humanities-lead}

## What’s worth trying?
{: #research-workflows-we-support}

Say you’re reading a collection of letters and keep coming across the names of towns you’ve never heard of. You begin to wonder if they line up along an old trade route. It would be nice to see them on a map while you’re still thinking about the letters.

With a few places you can locate and a passage from each letter, you can ask an AI tool to write the code for a map. Click a town, read the passage. Now separate the places the writers visited from the ones they’d only heard about. Is the route still there?

The instructions for getting a point on a map tend to skip over the fairly consequential business of deciding what a point *is*. Making the first map gave you a reason to go back to the letters. For another version of the problem, see [what happened when we mapped a collection of photographs](/ai-workbench/research/geolocate-photos.html).

## Did the AI read that number?
{: #from-census-scan-to-comparison}

{% include figure.html
  class="right"
  width="44%"
  image-path="/ai-workbench/assets/mapping-with-ai/data/census-1910-nm-cities-table.png"
  alt="Census table for four New Mexico cities. The percentage increase for Albuquerque in 1910 is faint in the upper right."
  caption="Population of New Mexico cities, 1860–1910. *Thirteenth Census of the United States*, vol. 3, p. 158."
  source-url="https://usa.ipums.org/usa/resources/voliii/pubdocs/1910/Vol3/36894832v3ch2.pdf"
%}

In a workshop at UNM we gave Claude Code this census table and asked for a spreadsheet. It came back with a figure of **76.7%** for Albuquerque’s population growth from 1900 to 1910.

One of the digits was hard to read. The model told us it had worked out the percentage by dividing the increase of 4,782 people by the earlier population of 6,238. The arithmetic checks out.

Does that settle it? If you’re studying how fast Albuquerque grew, you can use the two population counts to calculate the change yourself. If you’re studying printing errors in census reports, the model may just have corrected the very thing you’re looking for.

[See the scan, the recorded reply, and the checked data](/ai-workbench/research/census-dashboard.html).

## What would convince you?
{: #building-capability .clear}

Working with a whole collection raises a different problem. A rough transcription of an interview can be enormously useful for finding the few minutes you want to hear again. A search for a person’s name across fifty interviews might miss many of the places it was mentioned. People use nicknames. Transcription software has a way of turning an unfamiliar name into a familiar word.

Before drawing conclusions about who remembered whom, listen to a few stretches of audio where the search turned up nothing. How often do you hear the name? Does it matter who’s speaking? The answer may change what you’re willing to say about the collection.

The same question comes up when a tool [suggests a bibliography](/ai-workbench/research/annotated-bib.html) or [criticizes a draft](/ai-workbench/research/specialist-reviewers.html). An objection can be worth pursuing even if the evidence offered for it falls apart.

<div class="meaning-note" markdown="1">
<span class="meaning-note__label">Would you do it again?</span>

For one small table it might be quicker to type the numbers yourself. For a hundred tables, try a clear scan and a messy one. Count the time you spend checking and correcting them. Keep both scans, your instructions, and the results so a colleague can see what you did.

[How we check AI-assisted research in Workbench](/ai-workbench/methods/)
</div>

## Bring us a question you’ve put off
{: #how-we-work-with-you}

If the technical work has been getting in the way, [come talk with us](/collaborate). We can try a small experiment together, work with a class, or visit your department. Sometimes the most useful outcome is finding out early that a different [digital humanities method](/digital-humanities/#selected-work) would serve you better.

A small experiment also makes a good start on a grant proposal. [See how a pilot can turn into a work plan](/digital-humanities/grants/).

If you’re working with interviews, student work, or unpublished material, we can start with a public example while we talk through permissions, [AI ethics](/ai/ethics), and whether [running a model locally](/ai/local-ai) makes sense.

## Where to start
{: #getting-started}

[Join a workshop](/ai-workbench/workshops/), [follow a tutorial on your own](/ai-workbench/tutorials/), or [email us about a project](mailto:amaranth@unm.edu?subject=DH%20and%20AI).

For the longer view, read [A Short History of Digital Humanities](/digital-humanities/history/). For the other half of the question, see [what the humanities bring to AI](/ai/humanities-for-ai).
