---
layout: base
title: Terrain
header-parent: /3d-pedagogy/3d-projects/
description: "Print a terrain model of the Santa Fe Trail and see what changing the vertical scale does to the valleys, passes, and distances."
subtitle: 
author: Jonathan Seyfried
date: 2025-08-04
header-title: "Printing Terrain in 3D"
header-links:
  recommendations-for-3d-printing-terrain: "Choose a scale"
  some-examples: "Sample landscapes"
  use-multicolor-mode-to-create-visible-layers: "Color by elevation"
  add-acrylic-paint: "Paint the Santa Fe Trail"
header-image: /assets/images/headers/cliff-dwellings.jpg
header-caption: "An illustration of a printed terrain model. The steps in the slopes are the layers of the print, each one a little higher than the last."

redirect_from: /projects/3d-pedagogy/terrain/
---

How much taller would you make the mountains on a map of the Santa Fe Trail so someone could trace the route by touch? Try changing the scale of a terrain model and watch what happens to the valleys, passes, and distances you want to discuss.
{: .lead #printing-terrain}

## Recommendations for 3D Printing Terrain

You can assemble your own elevation data if you need precise control. For a first experiment, try [Touch Terrain](https://touchterrain.geol.iastate.edu/main) from Iowa State University. It prepares an STL file, a description of the shape that a program like Orca Slicer can turn into instructions for the printer.

Drag the rectangle over the area you want to print and resize it to fit. The options on the right let you choose a source for the elevation data and change the shape of the model.

Pay particular attention to vertical distortion. Try a preview at the original scale, then exaggerate the heights. The more territory you fit onto a small print, the harder it can be to make out differences in elevation. Keep a note of the setting so you can tell students what you changed.

After you choose your settings, click on the large green button at the bottom right. From the next screen you can preview the 3D print file, in STL format, or simply download it in a zipped folder. After unzipping that folder, you will have a 3D print file ready for slicing. 

## Some examples
The following images will provide you with further recommendations for how to print terrain.

### Sandia Mountains Model to Demonstrate Printing in Two Colors and Single Color
The below image shows two prints of the same model file, one printed with three colors and the other printed with only the fossil gradient filament. The vertical distortion for this model is x30.

{% include figure.html
  class="left"
  width="100%"
  caption="Printed 3D model of the Sandias and Rio Grande Valley"
  image-path="images/two-sandia-prints.jpg"
%}
<br style="clear: both">

### Zooming Out and Printing in Four Colors
The following images in the carousel show screenshots of Touch Terrain and the printing of a model of terrain further zoomed out but with New Mexico in the center. This model demonstrates the result of using all four colors to indicate water and topography. The vertical distortion for this model is x50. 

{% assign images =
"images/sw-50-vert-ex.jpg,
images/touchter-preview.jpg,
images/multi-color-mid-print.jpg,
images/multicolor-sw-nwmex.jpg" | split: ','
%}

{% assign image_descriptions =
"The Touch Terrain website, with a red box drawn over a map of the Southwest and northern Mexico, and the vertical exaggeration set to 50|
Touch Terrain's gray preview of the model, with Baja California along its left side|
The model partly printed: blue filament for the Gulf of California, brown for low land, and open gridwork where the mountains will go|
The finished print in four colors: blue water, brown lowlands, orange higher ground, and white mountains" | split: '|'
%}

{% include images/carousel.html
images = images
alt-texts = image_descriptions
width = "min(100%, 42rem)"
height = "400px"
%}


## Use Multicolor Mode to Create Visible Layers
The 3D printer in Amaranth supports multi-colored printing. This can be done by layer, so as to further illustrate elevation and topography.

On Orca Slicer, use the Paint button to change the filament color by layer height. 
{% include figure.html
  class="left"
  width="60%"
  caption="Paint by layer on Orca"
  image-path="images/painting-by-layer.jpg"
%}

For additional explanation of multi-color printing on the Anycubic Kobra 3 printer, watch the video below.

<br style="clear: both">


## Add Acrylic Paint
For this model of the Santa Fe Trail, we wanted to create something larger than the size of the build plate. First we selected a rectangular piece of terrain whose dimensions would add up to the length and width of two build plates on the printer. 
{% include figure.html
  class="left"
  width="60%"
  caption="Touch terrain screenshot of SF Trail"
  image-path="images/sftrail-touchter-select.jpg"
%}
<br style="clear: both">
Then we sliced the model on two plates, as shown in the image below.

{% include figure.html
  class="left"
  width="60%"
  caption="Santa Fe Trail model in Orca Slicer"
  image-path="images/printing-with-two-plates.jpg"
%}

{% include figure.html
  class="left"
  width="40%"
  caption="Using a projector to trace the trail"
  image-path="images/low-tech-terrain.jpg"
%}

{% include figure.html
  class="left"
  width="50%"
  caption="Model with acrylic paint pen work added"
  image-path="images/acrylic-terrain.jpg"
%}

After printing out the first half and removing it from the build plate, the printer could proceed with printing the second plate. With both plates printed, we used a projection of the Santa Fe Trail to trace its path using acrylic paint pens. This allowed for greater detail and significantly reduced the duration of the 3D printing. If we were to do this 3D print over again, we would not choose a gradient filament because this created a color difference between the top layers of the two plates.

