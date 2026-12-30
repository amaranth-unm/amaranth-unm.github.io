---
title: ScrollStories
layout: base
scrollstory: true
date: 2024-10-26
description: "Who gets to read your research? A ScrollStory about a locked library in 1610, and how Amaranth at UNM can help scholars reach more readers."
header-title: "Who gets to read it?"
header-note: "A ScrollStory about a library, its keys, and your research."
header-image: /assets/images/headers/scroll-journey.jpg
header-position: 79% 55%
header-caption: "A handscroll tells a journey one section at a time. Here the procession crosses a bridge and slips behind the hills until more of the scroll is unrolled."
redirect_from: /websites/scrollstories/

# The stops on the tour of the library. The notes at the top of
# _includes/scrollybox/pan-zoom.html explain each line.
tour:
  - area: "0 0 100 100"
    label: "Leiden, 1610"
    text: "This is the university library. People stroll between the bookcases, chat, and tip their hats. You’d think anybody could wander in."
  - area: "27 21 46 38"
    label: "The shelves"
    text: "The cases are labeled by subject. Theology gets six and law gets five. History has to make do with four, which is still more than mathematics."
  - area: "9 55 33 22"
    highlight: "9 57 32 9"
    label: "The desk"
    text: |
      Look just below the books. Those loops are chains. Each one ran to a ring on an iron rod, and the rod was locked.

      It made a book very hard to steal and quite easy to read. You stood at the desk and tipped the volume toward you.
  - area: "80 46 20 53"
    side: left
    highlight: "89 47 11 52"
    label: "The cabinet"
    text: "Joseph Scaliger left the university his manuscripts and his books in Hebrew, Arabic, and other languages of the East. They got a cabinet of their own, with his name on it and his globes on top. In the early years it mostly stayed shut."
  - area: "50 71 39 27"
    side: left
    highlight: "51 72 38 25"
    label: "The visitors"
    text: |
      Who’s missing? Students, at least officially. They’d been shut out in 1605 and weren’t allowed back until 1630.

      Before that, they had borrowed their professors’ keys and had copies made. Books went missing. The university changed the locks.
  - area: "12 82 42 18"
    highlight: "12.5 90 10 8.5, 44.5 92.5 7.5 7.5"
    label: "Also present"
    text: "Two dogs. We don’t know who gave them a key."
  - area: "16 57 24 16"
    label: "Back at the desk"
    text: "The readers haven’t looked up. Now watch the chains."
  - area: "16 57 24 16"
    image: images/leiden-library-proof.webp
    label: "The same desk, a little earlier"
    text: "This proof was printed before the engraver had finished. The books are open, and nobody has locked anything up yet."
  - area: "0 0 100 100"
    image: images/leiden-library-proof.webp
    label: "The room, unfinished"
    text: "No chains, no name on the cabinet, no dogs. What would you do with a library at this stage? Who would you let in?"
---

You’ve spent years on a piece of research. It’s in a good journal, or a filing cabinet, or a box of photographs under your desk. How would somebody who’d love it ever come across it?
{: .lead}

Keep scrolling. The picture will do most of the moving.

{% include scrollybox/pan-zoom.html
  image-path="images/leiden-library.webp"
  alt-text="An engraving of the Leiden University library. Two banks of tall bookcases, labeled by subject, face a central aisle. Books hang on chains above the reading desks. Men in cloaks and hats read, talk, and greet each other, and two dogs cross the floor. A closed cabinet with globes on top stands at the right."
  steps=page.tour
%}

## The picture got out

The chains weren’t foolish. Books were expensive, and a chained book was one the next reader could count on finding. But a great many people who’d have liked to see the room never would.

They could see the engraving, though. A Leiden bookseller published it in 1610 as one of four views of the university. It was copied again and again, and at least one copyist added a few more visitors.

{% include scrollybox/plate.html
  image-path="/assets/images/headers/bosse-taille-douce-1642.jpg"
  alt="Three men work in a printing shop. One wipes a copper plate, one inks another, and a third climbs the spokes of a rolling press. Finished prints hang on lines behind them."
  label="Paris, 1642"
  caption="One plate, a rolling press, and a good deal of leg work. Every sheet on the line can go somewhere the original can’t."
  source-url="https://www.metmuseum.org/art/collection/search/389892"
  source-label="Abraham Bosse, The Intaglio Printers"
%}

## Who has a key to your research?

An article does its job for the people who already know where to look. What about the family in the photograph, the teacher down the road, or the person who walks past the building every day? They may not need a simpler version. They may just need a way in.

That’s a good reason to try something like this page. You put the evidence on the screen, decide where a reader should look first, and bring in your explanation when it’s wanted.

## Bring us something

We’d love to help you find more readers. Bring an article, a chapter, or that box of photographs, and we’ll look for the story in it together.

- **One good image is enough.** A map, a painting, a page of a manuscript, or a photograph with a lot going on. The larger the scan, the closer you can go.
- **Three or four things you’d point to.** If we were standing in front of it, where would you put your finger?
- **Somebody you’d like to reach.** It helps to have a person in mind.

You don’t need to write any code. The tour above is a list of stops in a text file: which part of the picture to show, and what to say about it. We build these with [Xanthan](/public-scholarship/xanthan), and we’ll show you how to change it yourself.

[Tell us what you’re working on →](/collaborate)
{: .section-link-bar}

## More to scroll through

A ScrollStory can also hold a picture still, swap one for another, or set two maps side by side. See [the story behind Amaranth’s name](/about/name-origins/) and [a short history of digital humanities](/digital-humanities/history/), or try one of these.

{% assign all_sites = site.data.websites | where: "category", "scrollstory" | sort: "display-order" %}
{% assign sites = all_sites | slice: 0, 3 %}
{% include card-grid.html cards=sites title-only=true gallery=true %}

<p class="mt-3 text-end"><a href="/public-scholarship/gallery" class="btn-cta">See all examples →</a></p>

## Sources

The library’s rules, the copied keys, and Scaliger’s cabinet come from Christiane Berkvens-Stevelinck, [*Magna Commoditas: Leiden University’s Great Asset*](https://hdl.handle.net/1887/21412) (Leiden University Press, 2012), pp. 28, 34, 37–39, and 63.

Willem van Swanenburg engraved the library after a drawing by Jan Cornelisz. van ’t Woudt, also known as Woudanus. Both prints in the tour are in the Rijksmuseum and in the public domain: [a later printing of the finished plate](https://www.rijksmuseum.nl/nl/collectie/object/Bibliotheek-van-de-Universiteit-van-Leiden--d95588fb2840307c9b2dbdbb4b50c87c) and [the unfinished proof](https://www.rijksmuseum.nl/nl/collectie/object/Bibliotheek-van-de-Universiteit-van-Leiden--f6333838c6ea4cbf9114b8c5ff810c6e). We trimmed the margins and adjusted the proof so the two line up.
