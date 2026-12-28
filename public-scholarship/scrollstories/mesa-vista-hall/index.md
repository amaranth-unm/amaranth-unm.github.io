---
title: Mesa Vista Hall ScrollStory
header-breadcrumb: "Mesa Vista Hall"
description: "A short demonstration ScrollStory about Mesa Vista Hall at UNM. Watch what happens to the photographs as you scroll."
author: Fred Gibbs
layout: base
scrollstory: true
date: 2025-04-20
header-title: "Mesa Vista Hall"
header-id: mesa-vista-hall
header-note: "A small experiment in telling a building’s history as you scroll."
header-image: /assets/images/headers/cabinet.jpg
header-position: 70% 0%
header-caption: "A guide raises a long pointer to show visitors what to look at in a room where even the ceiling is covered. A ScrollStory does that job for a building."
social-image: images/mvh-construction.jpg
redirect_from: /websites/scrollstories/mesa-vista-hall/
---

## A quick demo
{% include figure.html class="right" width="60%" caption="Duis in sagittis arcu. Donec dictum aliquam congue. [Source](https://rmoa.unm.edu/docviewer.php?docId=nmu1unma028.xml)" image-path="images/mvh-tv-room.jpg" %}

This is a demonstration of how a ScrollStory works. We’ve left in the placeholder text so you can pay attention to what happens to the photographs as you scroll. (A rare invitation from a humanities professor to skip the reading.)

You can edit the story in one text file. Short instructions in the file tell the page where to put a picture, how long to leave it on screen, and when to bring in the next one.

### Placeholder text
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus pretium, nibh vel posuere pretium, neque ipsum maximus libero, ac maximus quam ante sit amet dolor. Integer pharetra semper sem sed sagittis. Curabitur mauris tortor, elementum non felis id, hendrerit efficitur metus. Praesent libero mi, pharetra vel neque sit amet, elementum tempor purus. 

Aliquam in sapien mauris. Aliquam erat volutpat. Nunc congue ultrices lacus, a efficitur massa pulvinar at. Sed luctus orci sed sem commodo, in rhoncus orci sagittis. Duis in sagittis arcu. Donec dictum aliquam congue. Nulla varius ipsum vitae nibh dapibus, et tincidunt turpis gravida. Sed hendrerit nisl in elit accumsan tincidunt. Mauris dolor ante, vehicula a turpis at, finibus suscipit mauris. Curabitur vitae commodo felis. Nulla facilisi. Suspendisse tincidunt elit finibus, porta felis vel, varius lacus.   


## Revealing a background
{: #revealed-background-are-fun}
As you scroll, the document behind the text comes into view. It gives one of the administration’s reasons for building Mesa Vista Hall.

Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Praesent id feugiat tellus, at luctus elit. Fusce dapibus venenatis felis, sed tristique diam volutpat in. Donec odio elit, euismod non quam vel, posuere sagittis arcu. Vestibulum in augue et arcu porttitor dapibus a vitae velit. Mauris ultricies suscipit gravida. 

{% include scrollybox/bg.html
  height="220"
  image-path="images/mvh-women-supervision.jpg"
  pre-box-space="100"
  box-content='One stated reason for building a men-only dorm (Mesa Vista) was that existing Hokona Hall could be then be used as a women-only dorm, where they would have supervision "of the best sort".'
%}


## And we're back
Now that the text box (or scrollybox) has scrolled out of view, we can continue on with our story.

Pellentesque viverra hendrerit sapien eu consequat. Curabitur leo ante, vestibulum a tincidunt eget, placerat eu nunc. Donec ut sem mi. Vivamus commodo nec sem eget pretium. Nulla ullamcorper volutpat venenatis. Aliquam tempor dolor magna, in dictum ipsum suscipit non. Cras magna nunc, efficitur id laoreet ac, laoreet quis turpis. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed consequat, lacus id blandit ornare, mi nisi rutrum ante, vitae dignissim mauris nisl mattis nisl.

### Background switching
Having a large background transition from one image
Duis eros odio, fringilla et pulvinar vitae, eleifend quis elit. Sed eleifend lectus in bibendum elementum. Vivamus ut velit dignissim, cursus libero nec, commodo orci. Morbi lacus metus, posuere ut pretium ac, malesuada id ligula. Maecenas eu auctor sapien. Sed gravida vel ipsum in porta. Nam vitae cursus elit. Morbi posuere lacinia sem a molestie. Etiam sagittis augue ut imperdiet aliquet. Donec urna lorem, pharetra in augue nec, tristique luctus enim.


<!-- this is an unclosed div that needs to be closed with bg-multi-long-close-->
{% include scrollybox/bg-multi-long.html
  bg-id="bg1"
  image-path="images/mvh-floorplan.jpg"
  pre-box-space="0"
%}

Now we have a text box scrolling up over the image. At various points (clearly marked in the following text) **the background image will switch.**

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus nec ante ligula. Nulla fringilla ligula sit amet nisl consectetur ultricies. Mauris ac tellus eu ante lobortis rhoncus non eu nisl. Curabitur consectetur placerat commodo. Maecenas sagittis facilisis turpis vel porta. Nulla facilisi. Nam viverra eget metus eget efficitur.
 

{% include scrollybox/bg-switch.html
  image-path="images/mvh-tv-room.jpg"
  switch-id="switch1"
  bg-id="bg1"
%}


### Image switch here
At this point, your text is about in the middle of the screen and the background image should switch to another image.

Duis ut dui dolor. Integer eu lectus at tellus accumsan euismod eget a ligula. Morbi venenatis, elit eu varius fermentum, ligula est dictum massa, sit amet ullamcorper augue nisl ut nunc. Integer placerat vitae metus vitae faucibus. Pellentesque consectetur augue ac volutpat dignissim. Sed laoreet congue ligula sit amet vestibulum. 


#### Almost done
This is the end of the story, and you should see the text box scroll out of view followed by the background image.


{% include scrollybox/bg-multi-long-close.html %}


## Background reveals are DONE
The rest of the page shows a few other elements that you can easily use on your page.

Integer eu lectus at tellus accumsan euismod eget a ligula. Morbi venenatis, elit eu varius fermentum, ligula est dictum massa, sit amet ullamcorper augue nisl ut nunc. Integer placerat vitae metus vitae faucibus. Pellentesque consectetur augue ac volutpat dignissim. Sed laoreet congue ligula sit amet vestibulum. Duis vehicula erat et diam pharetra iaculis. Etiam rutrum scelerisque nunc, ut interdum justo pellentesque sit amet. Vivamus cursus massa mauris, a finibus felis laoreet quis. Integer vel molestie neque. Quisque in ipsum eget dui mattis efficitur sed in diam. In odio sem, tincidunt non venenatis a, consequat sed ligula.


{% include figure.html class="right" width="48%" caption="Mauris dolor ante, vehicula a turpis at, finibus suscipit mauris." image-path="images/mvh-history-stays.jpg" %}
   


### Nothing really new
Here is just more placeholder text and another fabulous image on the right side of the page.

**But the fun part is just below the fold---a slide carousel!**

If you have lots of fun images but can't really work them into your essay, you can display them in a compact carousel. You can control the size and add captions to the images as well, although this one is just the plain photos from the University Archives.

Sed luctus orci sed sem commodo, in rhoncus orci sagittis. Duis in sagittis arcu. Donec dictum aliquam congue. Nulla varius ipsum vitae nibh dapibus, et tincidunt turpis gravida. Sed hendrerit nisl in elit accumsan tincidunt. Mauris dolor ante, vehicula a turpis at, finibus suscipit mauris. Curabitur vitae commodo felis. Nulla facilisi. Suspendisse tincidunt elit finibus, porta felis vel, varius lacus.


{% assign images = 
"images/mvh-room-cost.jpg,
images/mvh-menu.jpg,
images/mvh-floorplan.jpg" | split: ','
%}

{% include carousel.html
images = images
width = "70%"
%}


## Pull quotes are helpful
Pulling a sentence out of a paragraph changes how much weight a reader gives it. Try reading this section with and without the quotation.

Praesent sed vehicula velit, vel hendrerit neque. Vivamus scelerisque sed nunc nec congue. Curabitur sapien risus, finibus id tincidunt iaculis, porta et ipsum. Cras eu mollis sapien. Sed a mauris finibus orci molestie mollis. Pellentesque dui justo, rhoncus at felis eu, dapibus bibendum sem. Etiam quis mauris nec sem sollicitudin posuere quis in orci. Phasellus ultrices massa nunc, vitae malesuada sapien semper non.

> This is a sample pull quote that pulls something interesting out of the text, or maybe says something new. It's your choice. But it's quite noticeable in the context of the regular text flow. --_the author_


## Conclusion
Thanks for scrolling!

Duis eros odio, fringilla et pulvinar vitae, eleifend quis elit. Sed eleifend lectus in bibendum elementum. Vivamus ut velit dignissim, cursus libero nec, commodo orci. Morbi lacus metus, posuere ut pretium ac, malesuada id ligula. Maecenas eu auctor sapien. Sed gravida vel ipsum in porta. Nam vitae cursus elit. Morbi posuere lacinia sem a molestie. Etiam sagittis augue ut imperdiet aliquet. Donec urna lorem, pharetra in augue nec, tristique luctus enim.


## Bibliography
- Hooker, Van Dorn, Melissa Howard, and V. B Price. _Only in New Mexico: An Architectural History of the University of New Mexico: The First Century, 1889-1989_. Albuquerque, NM: University of New Mexico Press, 2000.
- University of New Mexico. Bainbridge Bunting Photograph Collection, 1870-1980, collection PICT 000-385, box 6	folder 102. Center for Southwest Research, University Libraries, University of New Mexico.
- University of New Mexico. Dept. of Facility Planning architectural drawings, 1892-2011, collection SWA UNMFPLAN Drawings, Stack 13	Drawer 01. Center for Southwest Research, University Libraries, University of New Mexico.
- University of New Mexico. Dept. of Facility Planning Records, 1889-, collection UNMA 028,Box  34. Center for Southwest Research, University Libraries, University of New Mexico.
