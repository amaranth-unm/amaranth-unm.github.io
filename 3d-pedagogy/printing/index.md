---
layout: base
title: 3D Printing Overview
header-breadcrumb: "Try a print"
author: Jonathan Seyfried
date: 2025-09-15
description: "3D printing for teaching and research at UNM, free for faculty and for students working on any school-related project. Bring a model to the Amaranth studio and we’ll help you print it."
header-title: "Rescale reality"
header-links:
  what-would-you-like-to-hold: "What we’ve printed"
  where-to-look: "Find a model"
  how-it-works: "How it works"
  come-by: "Come by"
header-image: /assets/images/headers/Gemini_Generated_Image_8u1zjh8u1zjh8u1z.jpg
header-caption: "An imagined tabletop model of the cliff dwellings at Mesa Verde. Printing can bring a whole site down to a size that fits on a table."
redirect_from: /craft/3d-printing/

# The wall of prints. The first picture is large; add `wide: true` to stretch one across two columns.
prints:
  - title: "Brad and Chad"
    note: "Bronze filament, for a class on death"
    image: images/try-skulls.jpg
    alt: "Two shiny bronze-colored skulls facing one another."
    link: /3d-pedagogy/objex/skull
  - title: "Notre Dame"
    note: "About ten hours"
    image: images/try-notre-dame.jpg
    alt: "A small gray model of the cathedral, seen from above its two towers."
    link: /3d-pedagogy/objex/notredame
  - title: "A queen’s seal"
    note: "Best with Play-Doh"
    image: images/try-seal.jpg
    alt: "A white printed cylinder at the edge of a red slab of Play-Doh, with the figures it has just rolled out."
    link: /3d-pedagogy/cylinder-seals/
  - title: "Medieval Worms"
    note: "The Jewish quarter"
    image: images/try-worms.jpg
    alt: "Rows of tiny red houses along winding streets."
    link: /3d-pedagogy/objex/
  - title: "A jaguar"
    note: "92 minutes"
    image: images/try-jaguar.jpg
    alt: "A bright red jaguar head with an open mouth."
    link: /3d-pedagogy/objex/jaguars
  - title: "The Santa Fe Trail"
    note: "Printed in two pieces, finished with paint pens"
    image: images/try-santa-fe-trail.jpg
    alt: "A brown terrain model with white mountains at one end and a red trail drawn across it."
    link: /3d-pedagogy/terrain/
    wide: true
  - title: "Carved capitals"
    note: "From five columns"
    image: images/try-capitals.jpg
    alt: "Carved capitals in brown, black, and white, laid out on a table."
    link: /3d-pedagogy/capitals/
  - title: "A 1970s IUD"
    note: "Rebuilt from a diagram"
    image: images/try-iud.jpg
    alt: "A white T-shaped device with copper-colored bands."
    link: /3d-pedagogy/objex/

# Places to look for a model.
places:
  - title: "Something in a museum"
    text: "[Scan the World](https://www.myminifactory.com/scantheworld/) collects scans of sculpture and architecture. Our capitals came from here."
    image: images/find-museum.jpg
  - title: "A landscape you know"
    text: "Draw a box on the map in [Touch Terrain](https://touchterrain.geol.iastate.edu/main) and download the hills inside it."
    image: images/find-terrain.jpg
  - title: "A city"
    text: "[Mini Skyline](https://miniskyline.com/) turns a piece of a street map into buildings. We used it for Venice."
    image: images/find-city.jpg
  - title: "Almost anything else"
    text: "Try [Printables](https://www.printables.com/) or [Thingiverse](https://www.thingiverse.com/). We found a set of Mesoamerican pyramids and two skulls."
    image: images/find-anything.jpg

# How it works, following one print from start to finish.
steps:
  - title: "Find a model"
    text: "Look for a download in STL or 3MF, the file types that work best for us. Save the file or just copy the link. If you can’t decide between two, bring both."
    image: images/step-london.jpg
    alt: "A dark bronze sculpture of several faces emerging from one rough mass."
    caption: "We picked this memorial in London because of its rough surface. The scan was on Scan the World. Photo via [London Remembers](https://www.londonremembers.com/memorials/communist-victims)."
  - title: "Bring it to us"
    text: "[Email us the link](mailto:amaranth@unm.edu?subject=A%203D%20print%20for%20a%20class) or stop by with the file, and tell us about the class or project it’s for. We’ll open it together, pick a size and a color, and look at a preview. That tells us how long it will take, and whether the detail you like is going to survive."
    image: images/step-preview.jpg
    alt: "Software showing the sculpture in orange with green branching supports beneath the faces."
    caption: "The memorial in the preview. The green branches are there to hold up the chins."
  - title: "Watch it start, then leave"
    text: "We’ll help you start the printer and keep an eye on the first two layers. If those stick, the rest usually will too. You can go to class."
    image: images/step-printer.jpg
    alt: "The gray sculpture, still wrapped in its supports, on the plate of the printer."
    caption: "Done, after 12 hours and 23 minutes. Smaller prints can take an hour or two."
  - title: "Snap off the supports"
    text: "Come back, pop your print off the plate, and break away the bits that were holding it up. This is more satisfying than it sounds."
    image: images/step-finished.jpg
    alt: "The finished gray print, with its supports removed and the faces visible."
    caption: "The finished print, in a filament made to look like stone."
---

What would your class see if they could turn it over in their hands? Find a 3D model and bring it to the studio. We’ll help you print it, for a course you’re teaching or a project you’re working on, and you don’t need to know anything about printers.
{: .lead}

[Send us a model →](mailto:amaranth@unm.edu?subject=A%203D%20print%20for%20a%20class){: .btn-cta}

## What would you like to hold?

These all came off the printer in Mesa Vista Hall, many of them for a class or a research project. Most started as a file somebody else had already made. You can read more about [how we teach with them](/3d-pedagogy/).

<div class="print-wall">
{% for print in page.prints %}<a href="{{ print.link }}"{% if print.wide %} class="print-wall__wide"{% endif %}><img src="{{ print.image }}" alt="{{ print.alt | escape }}"><span><strong>{{ print.title }}</strong> {{ print.note }}</span></a>
{% endfor %}</div>

## Where to look

There’s a good chance somebody has already made a model of the thing you’re thinking of. Many are free to download.

<div class="print-places">
{% for place in page.places %}<div><img src="{{ place.image }}" alt=""><div><h3>{{ place.title }}</h3>{{ place.text | markdownify }}</div></div>
{% endfor %}</div>

For a first print, look for something small with a flat bottom and one detail you’re curious to see.

## How it works

<ol class="print-steps">
{% for step in page.steps %}<li><figure><img src="{{ step.image }}" alt="{{ step.alt | escape }}"><figcaption>{{ step.caption | markdownify | remove: "<p>" | remove: "</p>" | strip }}</figcaption></figure><div><h3>{{ step.title }}</h3>{{ step.text | markdownify }}</div></li>
{% endfor %}</ol>

## You might be wondering

**What does it cost?** Printing is free for faculty, and for students working on any school-related project, whether it’s for a class, a thesis, or research of your own. If you have something else in mind, ask us first.

**What if nobody has made a model of it?** If you have the object, we can try our [3D scanner](/about/equipment/3d-scanner/). If you have a simple drawing, AI can sometimes [turn it into a model](2d-to-3d), with mixed results.

**What if it’s too big for the printer?** We can shrink it, print the part you care about, or print it in pieces.

**What’s it made of?** Usually PLA, a plastic made from plants such as corn. We save [the scraps](/3d-pedagogy/objex/filament) for recycling.

**Can I learn to run the printer myself?** Please do. The poster beside it walks you through the buttons, and our guides cover [choosing a file](getting-a-model), [preparing it in the slicer](slicing), [using the printer](using-the-printer), [complex models](complex-models), and [supports that dissolve](using-pva).

## Come by

We’re in [Mesa Vista Hall 2068](/about/space). If you’d like to see how small is too small, come and compare a few of our prints.

{% include studio-hours.html %}
