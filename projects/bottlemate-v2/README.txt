BOTTLEMATE V2.0 — PORTFOLIO PROJECT PAGE
=======================================

Installation
------------
Replace the existing projects/bottlemate-v2/ directory in your portfolio
repository with this folder (the ZIP has a single bottlemate-v2/ root).
Keep the main portfolio index, CSS, project-card mechanism and assets in place.
The existing card should use projects/bottlemate-v2/index.html as its page URL.
The root 1.jpg is the cover image. This project page retains a link back to
../../index.html#projects. The page has local styles and uses the same theme
storage key as the supplied template.

Updating content
----------------
1. Edit content.txt. Field names and bullet formats are documented by example.
2. Put media in the appropriate numbered folders. Name files 1.jpg, 2.jpg,
   etc. (or PNG/WebP); number uniquely across image extensions.
3. Add captions to captions.json using relative paths, e.g. "hardware/6.jpg".
4. Run: node sync_bottlemate.js
   This rebuilds manifest.js; no packages or extra dependencies are required.
5. Commit the folder to your portfolio repository.

Media folders: hero, evaluation, smart-base, oled-interface, hardware,
mechanical, firmware, app-light, app-dark, packaging, website, team, documents.
Videos (.mp4) can have a companion poster (1-poster.jpg). The poster is not
counted as a gallery image. PDF links appear when files exist in documents,
hardware or mechanical. Use numbered media in each section and put more images
in the other relevant folders.

Notes
-----
The page includes the supplied project media and additional raster previews
from the KiCad copper artwork and the two actual STL meshes. The raw KiCad
project/history, editable STL files, internal presentation, research document
and design simulator were used as reference; they are not placed in the
public-facing site. The project source archive remains unchanged.

Team names use the formal names provided in the evaluation presentation and
literature-review document. Individual responsibilities are specified for
Sithum; other areas are credited to the team collectively. No unverified
technical metrics or claims of medical performance are added.

The existing main portfolio is not part of the supplied ZIP. Therefore
navigation paths and project-card routing are preserved, but the main site's
integration must be checked after replacing this folder.
