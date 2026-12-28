---
layout: base
title: Slicing Software
description: "Prepare a 3D model for the Anycubic Kobra 3 in the Orca slicer and check the layer-by-layer preview before you print."
subtitle:
author: Jonathan Seyfried
date: 2025-09-15
header-note: "The best time to spot a missing roof is before you print the building."
header-image: images/notre-dame-sliced.jpg
header-caption: "A cathedral model in the slicer’s preview. The preview shows how the printer will build the object, layer by layer, before you use any plastic."
redirect_from: /craft/3d-printing/slicing
---

A slicer shows you how the printer will build your object one layer at a time. Have a look at the preview before you print. It’s a good place to discover that the tiny detail you were particularly interested in has disappeared.
{: .lead}

## Preparing the Print File
- Open the [Orca app](https://www.orcaslicer.com/download/) and ensure that the Anycubic Kobra 3 printer is selected. The printer settings should look like the below screenshot.
{% include figure.html
  class="left"
  width="60%"
  caption="Printer settings in Orca Slicer"
  image-path="images/orca-printer-settings.jpg"
%}
  <br style="clear: both">
- Ensure the filament type matches the one loaded in the printer.
- Import the file for your model, usually in 3MF or STL format.
- After rotating it and snapping it to the build plate, it should look like what you see in the below screenshot.
{% include figure.html
  class="left"
  width="60%"
  caption="Printer settings in Orca Slicer"
  image-path="images/orca-slicer1.jpg"
%}
  <br style="clear: both">
- Adjust the print settings (e.g., layer height, infill percentage) based on your desired print quality.
- Click 'Slice plate' at the top right corner of the screen. After the slicing is complete, it should look like the screenshot below.
{% include figure.html
  class="left"
  width="60%"
  caption="Model after slicing"
  image-path="images/orca-slicer2.jpg"
%}
  <br style="clear: both">
- You can preview each layer, and nozzle position within each layer, by moving the toggle bars at the right and bottom of the screen. Save the sliced file as a .gcode file to an SD card or USB drive for printing.