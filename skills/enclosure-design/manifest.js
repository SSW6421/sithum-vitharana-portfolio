/**
 * Enclosure Design & Fabrication Showcase — Editable Data Source
 *
 * HOW TO ADD NEW BUILDS OR AWARDS LATER:
 * 1. Drop new photographs into `skills/enclosure-design/media/` (for example `skills/enclosure-design/media/award-build-1/cover.jpg`).
 * 2. Append a new build object to `window.enclosureShowcaseData.builds` below using the template fields shown in comments.
 * 3. Only `builds` with `placement: "grid"` render in the hardware examples grid; additional photos, awards, fabrication chips, and project links appear automatically only when populated.
 * 4. To activate the CRE8DEN button, set `cre8den.url` to the verified https:// website URL.
 */
window.enclosureShowcaseData = {
  hero: {
    backLabel: 'Back to Skills',
    backHref: '../../index.html#skills',
    eyebrow: '07 // FABRICATION & HARDWARE PACKAGING',
    title: 'Enclosure Design & Fabrication',
    intro:
      'I plan and build enclosures for electronics projects, from undergraduate prototypes to builds I’ve helped other teams bring together. I work with laser-cut acrylic, formed panels, and 3D-printed components, with particular attention to how boards mount, how controls are accessed, and how the finished device goes together.',
    craftMethods: [
      'Laser-cut acrylic',
      'Heat-formed panels',
      '3D printing (FDM)',
      'PCB & control fitment'
    ]
  },

  sectionsHead: {
    featuredEyebrow: '01 / Featured Housing',
    featuredTitle: 'Fitting Electronics into a Curved Acrylic Footprint',
    examplesEyebrow: '02 / Selected Hardware Examples',
    examplesTitle: 'Enclosures Across Embedded & Biomedical Builds',
    examplesSubtitle:
      'Compact housings planned around real connectors, indicator visibility, internal clearances, and practical assembly.'
  },

  /**
   * Editable build entries.
   *
   * Supported fields on every entry:
   * - id               {string}        Unique slug
   * - placement        {"hero"|"grid"} "hero" pairs with the hero + attached feature card; "grid" renders in Selected Hardware Examples
   * - title            {string}        Display title (always visible on the page)
   * - subtitle         {string}        Compact sub-label / role tag
   * - coverImage       {object}        { src, alt, width, height, caption, discreetLabel?, stageTint? }
   * - shortDescription {string}        1–2 concise sentences on physical packaging and layout
   * - myContribution   {string}        Clear explanation of Sithum's individual contribution vs. team work
   * - fabricationMethods {string[]}    Confirmed methods/materials (hidden when empty)
   * - additionalPhotos {object[]}      Optional extra photos: [{ src, alt, width, height, caption }] (hidden when empty)
   * - projectLink      {object|null}   Optional link: { label, href, external } (hidden when null or empty)
   * - award            {object|null}   Optional award: { title, event, creditNote } (hidden when null)
   */
  builds: [
    {
      id: 'bottlemate-v2',
      placement: 'hero',
      title: 'BottleMate V2 — Smart Hydration Base',
      subtitle: 'Curved formed-acrylic enclosure & compact internal packaging',
      coverImage: {
        src: '../../projects/bottlemate-v2/evaluation/5.jpg',
        alt: 'Close-up photograph of the finished BottleMate V2.0 circular smart base resting on its product box, showing the curved heat-formed black acrylic housing, OLED display cutout, rotary knob, and etched top surface',
        width: 1004,
        height: 1280,
        caption: 'BottleMate V2.0 — finished curved acrylic enclosure with integrated OLED window, illuminated ring slot, and rotary knob.',
        discreetLabel: 'BottleMate V2 · Formed acrylic enclosure'
      },
      shortDescription:
        'For BottleMate V2, I worked on fitting the electronics into a compact, curved enclosure. We laser-cut the acrylic panels and heat-formed them to create the housing. The enclosure and custom PCB had to fit within the same physical footprint.',
      myContribution:
        'I designed the custom two-layer PCB in KiCad and led the Fusion 360 mechanical modelling to fit the OLED window, rotary control, load-cell assembly, battery, and light ring inside one circular envelope; the acrylic cutting/forming, embedded firmware, Android app, and graphic packaging were completed alongside my Group 05 teammates.',
      fabricationMethods: [
        'Laser-cut acrylic',
        'Heat-formed acrylic',
        'Fusion 360 CAD'
      ],
      additionalPhotos: [],
      projectLink: {
        label: 'View BottleMate V2 project',
        href: '../../projects/bottlemate-v2/index.html',
        external: false
      },
      award: null
    },
    {
      id: 'node-1',
      placement: 'grid',
      title: 'NODE 1 — Smart Power Socket',
      subtitle: 'Compact smart-plug housing & PCB integration',
      coverImage: {
        src: '../../assets/images/projects/2_NODE 1 – Smart & Intelligent Power Socket/showcase/hero/1-node1-v2-finished.jpeg',
        alt: 'Assembled NODE 1 V2 compact smart power socket featuring a dark textured 3D-printed body, universal 3-pin front outlet, green status LED, and glossy laser-etched acrylic faceplate',
        width: 1200,
        height: 1600,
        caption: 'NODE 1 V2 assembled smart power socket with universal 3-pin outlet, green status LED, and laser-etched acrylic faceplate.'
      },
      shortDescription:
        'A compact plug-in housing built around a recessed universal 3-pin outlet, front status indicator aperture, and glossy laser-etched acrylic faceplate. Every internal clearance is kept tight around mains conversion, relay switching, and backup sensing hardware.',
      myContribution:
        'As Co-Founder & Electronics Engineer in the three-member Nodamic team, I engineered the custom two-layer PCB with a stepped central cutout so the socket receptacle nests straight through the board plane, and assembled and fitted the internal electronics; the multi-part V2 3D-printed CAD housing and mechanical design were led by my co-founder.',
      fabricationMethods: [
        '3D-printed housing',
        'Laser-etched acrylic faceplate',
        'Central PCB cutout fitment'
      ],
      additionalPhotos: [],
      projectLink: {
        label: 'View NODE 1 project',
        href: '../../projects/node-1/index.html',
        external: false
      },
      award: null
    },
    {
      id: 'emg-prosthetic-hand',
      placement: 'grid',
      title: 'EMG Prosthetic Hand — Analog Front End',
      subtitle: 'Packaged biosignal AFE enclosure & front-panel I/O',
      coverImage: {
        src: '../../assets/images/projects/1_EMG Prosthetic Hand/4.jpeg',
        alt: 'Compact black benchtop enclosure for the EMG Analog Front-End showing four front panel JST input ports labeled CH 4 to CH 1, a green status LED, a side rocker switch, and engraved top labelling',
        width: 1445,
        height: 1088,
        caption: 'EMG Analog Front-End enclosure housing multi-channel biosignal acquisition circuitry with CH 1–CH 4 front-panel inputs, indicator LED, and side power switch.'
      },
      shortDescription:
        'A dedicated benchtop housing encloses the multi-channel surface EMG analog front-end while presenting four keyed JST input ports (CH 1–CH 4), a side rocker power switch, a green indicator LED, and clear front-panel channel labels.',
      myContribution:
        'Developed within our three-member final-year research team, where I contributed to hardware packaging and enclosure integration—aligning board mounting with perimeter sensor headers, switch access, and status visibility for reliable multi-channel sEMG testing.',
      fabricationMethods: [],
      additionalPhotos: [],
      projectLink: {
        label: 'View EMG FYP project',
        href: 'https://sites.google.com/view/sithumvitharana-fyp/',
        external: true
      },
      award: null
    }

    /* -------------------------------------------------------------------------
     * TEMPLATE FOR UPCOMING AWARD-WINNING BUILDS (uncomment & fill in later):
     * -------------------------------------------------------------------------
     * ,{
     *   id: 'award-build-1',
     *   placement: 'grid',
     *   title: 'Project Name — Enclosure Role',
     *   subtitle: 'Competition / Prototype Housing',
     *   coverImage: {
     *     src: 'media/award-build-1-cover.jpg',
     *     alt: 'Descriptive alt text of the finished enclosure',
     *     width: 1200,
     *     height: 900,
     *     caption: 'Short caption shown on hover/focus and in the photo viewer.'
     *   },
     *   shortDescription: 'Concise overview of enclosure fit, material choices, and hardware access.',
     *   myContribution: 'What I specifically planned, modelled, or fabricated within the team build.',
     *   fabricationMethods: ['Laser-cut acrylic', '3D printing'],
     *   additionalPhotos: [
     *     {
     *       src: 'media/award-build-1-detail.jpg',
     *       alt: 'Internal mounting view',
     *       width: 1200,
     *       height: 900,
     *       caption: 'Internal PCB standoffs and panel cutouts.'
     *     }
     *   ],
     *   projectLink: null,
     *   award: {
     *     title: 'Award Title (e.g. 1st Place)',
     *     event: 'Competition / Event Name',
     *     creditNote: 'Team achievement; I led the custom enclosure design and mechanical packaging.'
     *   }
     * }
     */
  ],

  cre8den: {
    eyebrow: '03 / Custom Fabrication Service',
    heading: 'Laser-Cutting Work through CRE8DEN',
    copy:
      'I also take on laser-cutting and fabrication work through CRE8DEN, including custom acrylic parts for electronics and student projects.',
    methodsNote: 'Custom acrylic cutting & engraving · Personal 3D printing offered separately in my prototyping workflow',
    actionLabel: 'Visit CRE8DEN',
    // Set the verified CRE8DEN website URL here (e.g. 'https://example.com') to reveal the button:
    url: ''
  }
};
