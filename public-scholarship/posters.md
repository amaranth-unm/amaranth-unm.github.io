---
layout: base
title: Designing Posters
seo-title: "Research Poster Design and Printing at UNM | Amaranth"
date: 2025-02-01
description: "Explore 15 posters from exhibitions, literary magazines, lectures and UNM research projects. Bring a draft to Amaranth for design help and large-format printing."
header-title: "Posters worth a second look"
header-links:
  lettering: "Play with type"
  comparisons: "Compare designs"
  unm-posters: "Posters at UNM"
  clarity-through-constraint: "Make a poster"
header-image: /assets/images/headers/bosse-taille-douce-1642.jpg
header-position: 50% 4%
header-caption: "Prints hang to dry behind three men working a rolling press. The posters on this page are hung up for a closer look."
redirect_from: /craft/posters
css: posters.css
---

Somebody on the way to get coffee has stopped in front of your poster. What caught their eye from twenty feet away? What do they get to discover from two?
{: .lead}

<div class="poster-essay">
  <section aria-labelledby="lettering">
    <div class="poster-heading">
      <h2 id="lettering">Let the letters do some of the work</h2>
      <span>Choose any poster to enlarge it.</span>
    </div>
    {% include poster-wall.html group="lettering" %}
  </section>

  <section aria-labelledby="comparisons" class="poster-comparisons">
    <h2 id="comparisons">Two ways to make a point</h2>
    <div class="poster-study">
      <div>
        <h3>Where does the title go?</h3>
        <p>Well, at the top, obviously. Unless you’re Pierre Bonnard and you’ve just given yourself an enormous expanse of black coat to write on.</p>
        <p>A year later, advertising the same literary magazine, <em>La Revue blanche</em>, Henri de Toulouse-Lautrec tucked the title in beside a hat. Cover up the lettering on either poster. Can you see where it belongs?</p>
      </div>
      {% include poster-wall.html group="journal" %}
    </div>
    <div class="poster-study">
      <div>
        <h3>How do you draw photography?</h3>
        <p>One designer gives us a camera and a photograph. A thin white line connects the lens to the building. The other gives us a photographer. Follow the line down the middle of the face, through the camera and into the tripod.</p>
        <p>In the first poster the line connects the camera to what’s in front of it. In the second, to the person behind it.</p>
      </div>
      {% include poster-wall.html group="photography" %}
    </div>
    <div class="poster-study">
      <div>
        <h3>What if you turned around?</h3>
        <p>If you’d been asked to advertise a new way to show moving pictures, would you have given so much room to the people watching?</p>
        <p>Toulouse-Lautrec goes a bit further. The woman in black is in the audience. You have to go looking for the singer, whose head didn’t even make it onto the poster.</p>
        <p>What would happen if your poster about a museum started with a photograph of the visitors?</p>
      </div>
      {% include poster-wall.html group="audience" %}
    </div>
  </section>

  <section aria-labelledby="unm-posters">
    <h2 id="unm-posters">Around the halls at UNM</h2>
    <p>How much can you say about a scholar’s argument before anyone gets around to reading the title of the talk? Three experiments from UNM’s Spatial Humanities Working Group.</p>
    {% include poster-wall.html group="lectures" %}
    <div class="poster-study">
      <div>
        <h3>Leave something for the visitor to do</h3>
        <p>At UNM’s Research and Discovery Week we put a little cylinder and some Play-Doh on the table in front of one of these posters. It takes a fair amount of prose to explain how a Mesopotamian seal works. It takes about three seconds to roll one out.</p>
        <p>For the other poster we asked AI to come up with a “typical” First World War memorial. We left room for a whole crowd of actual monuments so you could pick one out and ask why it looked so little like the supposedly typical one.</p>
        <p><a href="{{ '/assets/images/site/four-posters.jpg' | relative_url }}">See four student posters together</a></p>
      </div>
      {% include poster-wall.html group="studio" %}
    </div>
  </section>
</div>

## Make a first draft
{: #clarity-through-constraint}

Put two images from your research side by side. Write one sentence explaining why you’d like somebody to look at them together. Now switch them around. Do you still want to write the same sentence?

If you’ve spent a surprisingly productive hour moving things around and are now considerably less sure what your poster is about, that’s a very good time to [come by the studio](/about/space). Bring the images. We can try a few arrangements together and [print the poster in Mesa Vista Hall](/about/equipment/poster-printer/).

[Work through the design guide →](/public-scholarship/poster-design){: .btn-cta}

For more on why posters belong in humanities scholarship, see [Consider the Poster](https://fredgibbs.net/archive/consider-the-poster).

<dialog id="poster-viewer" aria-labelledby="poster-viewer-title">
  <div class="poster-controls">
    <button type="button" data-move="-1" aria-label="Previous poster">←</button>
    <span id="poster-count"></span>
    <button type="button" data-move="1" aria-label="Next poster">→</button>
    <button type="button" data-close autofocus>Close</button>
  </div>
  <div class="poster-view">
    <div aria-live="polite" aria-atomic="true">
      <h2 id="poster-viewer-title"></h2>
      <p class="poster-description"></p>
      <div class="poster-credit"></div>
      <a class="poster-original" target="_blank" rel="noopener">Open full-size image ↗</a>
    </div>
  </div>
</dialog>
<script defer src="{{ '/assets/js/posters.js' | relative_url }}"></script>
