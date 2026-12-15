/**
 * Enclosure Design & Fabrication Showcase — Editable Data Source
 *
 * HOW TO ADD THE REMAINING ENCLOSURE OR SWAP PHOTOS LATER:
 * 1. Save photos inside `skills/enclosure-design/media/` (for example `media/seventh-enclosure.webp`).
 * 2. Populate the trailing placeholder entry in `gallery` below (`title`, `caption`, `image.src`, `image.alt`, `image.width`, `image.height`).
 * 3. Optional `additionalPhotos` on any build automatically turns that card's lightbox into a multi-photo sequence (e.g. AquaSense's 3-photo lightbox).
 * 4. Any gallery entry whose `title` or `image.src` is empty (`""`) — or has `enabled: false` — remains hidden from the public page.
 */
window.enclosureShowcaseData = {
  intro: {
    backLabel: 'Back to Skills',
    backHref: '../../index.html#skills',
    eyebrow: '07 // FABRICATION & HARDWARE PACKAGING',
    title: 'Enclosure Design & Fabrication',
    copy:
      'I design and fabricate enclosures for electronics prototypes and team builds. I focus on how boards mount, how connectors and controls are accessed, and how the housing comes together during assembly. My work includes laser-cut acrylic, heat-formed panels, and 3D-printed components.'
  },

  /**
   * FEATURED BUILD (Largest landscape image on the page; image beside text on desktop, image above text on mobile)
   */
  featured: {
    id: 'bottlemate-v2',
    eyebrow: 'Featured Build',
    title: 'BottleMate V2 — Smart Hydration Base',
    description:
      'I led the Fusion 360 modelling for this curved acrylic enclosure. Our team laser-cut and heat-formed the panels to create a compact housing that fits the custom PCB, display, rotary control, and load-cell assembly.',
    image: {
      src: '../../projects/bottlemate-v2/evaluation/5.jpg',
      alt: 'Finished BottleMate V2 smart hydration base showing its curved heat-formed black acrylic housing, front OLED display window, illuminated ring slot, and top rotary control',
      width: 1004,
      height: 1280,
      fit: 'cover',
      objectPosition: '50% 56%',
      lightboxCaption: 'BottleMate V2 — curved laser-cut and heat-formed acrylic housing with integrated OLED display and rotary control.'
    },
    additionalPhotos: [],
    projectLink: {
      label: 'View BottleMate V2 project',
      href: '../../projects/bottlemate-v2/index.html',
      external: false
    }
  },

  /**
   * SELECTED ENCLOSURES GALLERY (3 columns desktop | 2 columns tablet | 1 column mobile)
   */
  gallerySection: {
    eyebrow: 'Hardware Packaging & Fabrication',
    title: 'Selected Enclosures'
  },

  gallery: [
    // 1. NODE 1
    {
      id: 'node-1',
      enabled: true,
      title: 'NODE 1 — Smart Power Socket',
      caption:
        'I designed the PCB cutout to fit around the socket receptacle and assembled and fitted the internal electronics. My co-founder led the V2 housing design.',
      image: {
        src: '../../assets/images/projects/2_NODE 1 – Smart & Intelligent Power Socket/showcase/hero/1-node1-v2-finished.jpeg',
        alt: 'Assembled NODE 1 V2 smart power socket featuring a dark 3D-printed body, recessed universal 3-pin outlet, green status LED, and laser-etched acrylic faceplate',
        width: 1200,
        height: 1600,
        fit: 'contain',
        backdropBlur: true,
        objectPosition: '50% 50%',
        lightboxCaption: 'NODE 1 — Smart Power Socket with universal 3-pin receptacle, status indicator, and laser-etched acrylic faceplate.'
      },
      additionalPhotos: [],
      projectLink: {
        label: 'View NODE 1 project',
        href: '../../projects/node-1/index.html',
        external: false
      }
    },

    // 2. EMG Analog Front End
    {
      id: 'emg-analog-front-end',
      enabled: true,
      title: 'EMG Analog Front End',
      caption:
        'I contributed to packaging the multi-channel sEMG board, aligning the enclosure with the front-panel inputs, power switch, and status LED.',
      image: {
        src: '../../assets/images/projects/1_EMG Prosthetic Hand/4.jpeg',
        alt: 'Black benchtop enclosure for the EMG Analog Front End showing four front-panel JST input ports labeled CH 4 to CH 1, a green status LED, a side rocker power switch, and engraved top labels',
        width: 1445,
        height: 1088,
        fit: 'cover',
        objectPosition: '50% 50%',
        lightboxCaption: 'EMG Analog Front End — benchtop enclosure aligned to CH 1–CH 4 front-panel inputs, power switch, and status LED.'
      },
      additionalPhotos: [],
      projectLink: {
        label: 'View final-year project',
        href: 'https://sites.google.com/view/sithumvitharana-fyp/',
        external: true
      }
    },

    // 3. AquaSense — Smart Water Meter (3-image lightbox: cover -> plate detail -> packaging)
    {
      id: 'aquasense',
      enabled: true,
      title: 'AquaSense — Smart Water Meter',
      caption:
        'Engraved control plate with cutouts for the display and controls, paired with a perforated side panel.',
      image: {
        src: 'media/aquasense-enclosure.webp',
        alt: 'AquaSense smart water meter enclosure featuring a slate-blue body, black engraved acrylic top control plate with display window, pushbuttons and rocker switch, perforated side panel, and threaded pipe port',
        width: 1448,
        height: 1086,
        fit: 'cover',
        objectPosition: '50% 50%',
        lightboxCaption: 'AquaSense — Smart Water Meter: engraved control plate with cutouts for the display and controls, paired with a perforated side panel.'
      },
      additionalPhotos: [
        {
          src: 'media/aquasense-plate-detail.webp',
          alt: 'Angled close-up of the AquaSense enclosure showing the flush black engraved top control plate, display window cutout, labeled controls, and perforated side grille above the pipe fitting',
          width: 1448,
          height: 1086,
          lightboxCaption: 'AquaSense — angled detail of the engraved top control plate, cutouts, and perforated side panel.'
        },
        {
          src: 'media/aquasense-packaging.webp',
          alt: 'Assembled AquaSense enclosure connected to a water pipe and cable on a wooden bench beside its printed presentation box',
          width: 1448,
          height: 1086,
          lightboxCaption: 'AquaSense — assembled unit fitted with pipe connection alongside its product packaging.'
        }
      ],
      projectLink: null
    },

    // 4. LeakLock — Detector and Valve Housings
    {
      id: 'leaklock',
      enabled: true,
      title: 'LeakLock — Detector and Valve Housings',
      caption:
        'Engraved labels identify the status indicators, while cutouts expose the display, sensor and controls. The smaller valve housing carries matching branding.',
      image: {
        src: 'media/leaklock-engraved-panels.webp',
        alt: 'Top view of the LeakLock detector and valve housings with black engraved acrylic front panels showing status LED labels, rotary knob, OLED display cutout, gas sensor opening, ventilation slots, and matching smaller valve unit',
        width: 1448,
        height: 1086,
        fit: 'cover',
        objectPosition: '50% 50%',
        lightboxCaption: 'LeakLock — detector enclosure with engraved indicator labels and cutouts for the display, sensor and controls, paired with the matching valve housing.'
      },
      additionalPhotos: [],
      projectLink: null
    },

    // 5. Smart Metrolac — Control Enclosure
    {
      id: 'smart-metrolac',
      enabled: true,
      title: 'Smart Metrolac — Control Enclosure',
      caption:
        'The angled front plate brings together the keypad, LCD window and engraved branding.',
      image: {
        src: 'media/smart-metrolac-enclosure.webp',
        alt: 'Smart Metrolac measurement setup featuring a two-tone control enclosure with an angled black front plate integrating a 4x4 membrane keypad, illuminated LCD window, and engraved Smart Metrolac branding',
        width: 1448,
        height: 1086,
        fit: 'cover',
        objectPosition: '50% 50%',
        lightboxCaption: 'Smart Metrolac — control enclosure with angled front plate integrating the keypad, LCD window, and engraved branding.'
      },
      additionalPhotos: [],
      projectLink: null
    },

    // 6. Spectra Leaf — Smart Tea Fermentation System (4-image lightbox: 01 -> 02 -> 03 -> 04)
    {
      id: 'spectra-leaf',
      enabled: true,
      title: 'Spectra Leaf',
      subtitle: 'Smart Tea Fermentation System',
      caption:
        'I designed and fabricated the enclosure for Spectra Leaf, with a laser-engraved acrylic front plate, a display opening, and a vented side panel.',
      image: {
        src: 'media/01-spectra-leaf-isometric.webp',
        alt: 'Three-quarter view of the fabricated Spectra Leaf enclosure showing its engraved front plate, carrying strap and vented side panel',
        width: 1408,
        height: 880,
        fit: 'cover',
        objectPosition: '50% 50%',
        lightboxCaption: 'Spectra Leaf — Three-quarter view of the fabricated enclosure showing its engraved front plate, carrying strap and vented side panel.'
      },
      additionalPhotos: [
        {
          src: 'media/02-spectra-leaf-front.webp',
          alt: 'Straight-on view of the Spectra Leaf enclosure showing the engraved acrylic plate and display opening',
          width: 1440,
          height: 960,
          lightboxCaption: 'Spectra Leaf — straight-on view of the engraved acrylic plate and display opening.'
        },
        {
          src: 'media/03-spectra-leaf-packaging.webp',
          alt: 'Spectra Leaf enclosure displayed with its box and user manual',
          width: 1440,
          height: 960,
          lightboxCaption: 'Spectra Leaf — enclosure displayed with its box and user manual.'
        },
        {
          src: 'media/04-spectra-leaf-reference-render.webp',
          alt: 'Reference render showing the Spectra Leaf enclosure and vent layout',
          width: 2048,
          height: 1152,
          lightboxCaption: 'AI-generated reference render'
        }
      ],
      projectLink: null
    }
  ],

  /**
   * CRE8DEN BLOCK (Laser cutting & engraving focus)
   */
  cre8den: {
    eyebrow: 'CRE8DEN',
    heading: 'Laser Cutting & Engraving through CRE8DEN',
    copy:
      'Through CRE8DEN, I also take on custom laser-cutting and engraving work. Explore more of my work, including acrylic parts, robot chassis, and engraved pieces.',
    actionLabel: 'Explore CRE8DEN',
    url: 'https://cre8den.nodamic.com/'
  }
};
