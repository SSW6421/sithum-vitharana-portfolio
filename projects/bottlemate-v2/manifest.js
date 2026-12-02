/** Generated from content.txt and captions.json. Run node sync_bottlemate.js to update. */
window.bottleMateData = {
  "title": "BottleMate V2.0 – Smart Hydration Base & Android App",
  "category": "Embedded Systems & Product Development",
  "badge": "V2.0",
  "featured": "true",
  "detailView": "page",
  "pageUrl": "projects/bottlemate-v2/index.html",
  "tags": [
    "ESP32-C3",
    "PCB Design",
    "Embedded Systems",
    "IoT",
    "Product Development"
  ],
  "tagline": "Every sip, counted.",
  "projectType": "Electronic Product Design & Manufacture",
  "developmentPeriod": "October – November 2026",
  "evaluationDate": "26 November 2026",
  "teamSummary": "Group 05 · University of Peradeniya",
  "productWebsiteUrl": "https://bottlemate.github.io/",
  "githubUrl": "https://github.com/SSW6421/bottlemate-v2",
  "summary": "A connected hydration base that tracks actual water intake, adapts reminders and synchronises with an Android companion app.",
  "heroIntro": "BottleMate V2.0 turns an ordinary bottle into a smart hydration companion. It brings together **custom ESP32-C3 electronics**, a **compact Fusion 360 enclosure**, an **animated OLED interface** and a connected **Android application** in a complete product prototype.",
  "overview": "BottleMate V2.0 takes a different approach to everyday hydration. Instead of relying on fixed reminder intervals, it measures **actual water consumption** and adapts reminders based on drinking behaviour.\n\nBuilding on the original BottleMate V1.0, this version brings together **custom embedded hardware**, **intelligent sensing**, an interactive physical interface and a connected Android application.\n\nThe result is a complete product prototype designed for practical everyday use.",
  "researchValidation": "The project draws on the water-turnover study by **Yamada et al. (Science, 2022)** and published hydration guidance. Our evaluation compared the goal and reminder calculations on the embedded controller and the app against the same examples—verifying **implementation consistency** rather than clinical or medical validation.",
  "highlights": [
    "ESP32-C3 controller",
    "24-bit HX711 sensing",
    "128×64 OLED display",
    "12-LED light ring",
    "Bluetooth LE & Wi-Fi",
    "Android companion app"
  ],
  "demoTitle": "Product Evaluation & Live Demonstration",
  "demoCaption": "Product Evaluation — 26 November 2026 · Working base, Android app, smartwatch notification and packaging.",
  "demoIntro": "Presented as a complete product experience, with the working base, **Android companion app**, smartwatch notifications and **branded packaging** alongside printed user guides and a warranty card.",
  "myContributionsIntro": "My primary contribution focused on the **electronic hardware and mechanical product design**, from circuit development and custom PCB layout to Fusion 360 modelling, enclosure design and physical system integration. Other areas—including the Android application, firmware logic and graphic packaging—were developed collaboratively by the project team.",
  "myContributionsList": [
    "Electronic circuit and hardware architecture",
    "Custom two-layer PCB design in KiCad",
    "PCB fabrication and hardware integration",
    "Fusion 360 mechanical modelling",
    "Enclosure design and space optimisation",
    "Product prototyping and evaluation"
  ],
  "smartBaseTagline": "Intelligence in a compact form.",
  "smartBaseDescription": "The BottleMate base measures changes in bottle weight to recognise **sips and refills**. It operates independently through its **rotary control**, **animated OLED interface** and **colour-coded light ring**, with optional connectivity to the Android application.",
  "smartBaseInterfaces": [
    {
      "title": "128 × 64 OLED Display",
      "description": "Real-time hydration information, reminder countdowns, consumption statistics and device settings."
    },
    {
      "title": "12-LED Light Ring",
      "description": "Colour-coded visual feedback for reminders, connectivity and hydration progress."
    },
    {
      "title": "Rotary Control",
      "description": "Direct interaction with calibration, settings and device features without requiring a smartphone."
    }
  ],
  "smartBaseFeatures": [
    "Automatic sip and refill detection",
    "Adaptive reminder scheduling",
    "Ambient temperature and humidity sensing",
    "Standalone rotary control",
    "Animated OLED & local history",
    "Rechargeable battery operation"
  ],
  "oledCaptions": {
    "1": "OLED — Home & countdown",
    "2": "OLED — Sip recorded",
    "3": "OLED — Refill detected",
    "4": "OLED — Reminder alert",
    "5": "OLED — Daily intake stats",
    "6": "OLED — Room environment",
    "7": "OLED — Rotary menu",
    "8": "OLED — Goal reached"
  },
  "hardwareIntro": "The hardware was designed around the physical product, rather than fitting a conventional circuit board into a generic enclosure. A **custom two-layer PCB** brings the controller, sensing interfaces, lighting and peripheral connections together within the available space.",
  "hardwareCopperLabel": "Two-layer PCB — Top and Bottom Copper Layouts",
  "hardwareSubsections": [
    {
      "title": "Electronic System Design",
      "description": "The electronic system integrates an **ESP32-C3 controller**, **HX711 load-cell measurement interface**, environmental sensing, OLED display, rotary control and power management within a compact embedded architecture."
    },
    {
      "title": "Custom Two-Layer PCB",
      "description": "The PCB was designed in **KiCad**, considering component placement, routing on both copper layers, connector accessibility and the mechanical constraints of the enclosure."
    },
    {
      "title": "From PCB to Physical Prototype",
      "description": "The team fabricated the boards **in-house**, progressing from copper pattern transfer and etching to drilling, component assembly, testing and final hardware integration."
    }
  ],
  "mechanicalDescription": "The enclosure was developed in **Fusion 360** as a compact, circular assembly, integrating the weighing mechanism, electronics, battery, OLED display, rotary control and lighting system.\n\nThe upper and lower enclosure parts were designed separately to accommodate internal components while maintaining a clean, practical external form.",
  "firmwareOverview": "The embedded firmware coordinates **real-time weight sensing**, signal filtering, sip and refill detection, adaptive reminder scheduling and interactive display feedback.\n\nThe system supports **Bluetooth Low Energy** for communication with the Android application, alongside **Wi-Fi connectivity**, offline history and cloud synchronisation. Firmware development was led collaboratively by the project team.",
  "firmwareHighlights": [
    "Noise-filtered weight sensing",
    "Sip and refill detection",
    "Adaptive reminder scheduling",
    "Low-power sleep modes",
    "Bluetooth LE live link",
    "Wi-Fi & offline cloud sync"
  ],
  "firmwareTimeline": [
    {
      "title": "Early prototype",
      "description": "Arduino Uno · weighing, calibration and reminders"
    },
    {
      "title": "Connected prototype",
      "description": "ESP32-C3 · Bluetooth LE and local sip history"
    },
    {
      "title": "Feature integration",
      "description": "Wi-Fi backup, personalised goals and adaptive reminders"
    },
    {
      "title": "Final V2.x hardware",
      "description": "Custom PCB, rotary control, OLED, environmental sensing and light ring"
    }
  ],
  "appTagline": "Your hydration, in your hands.",
  "appIntro": "The companion Android application extends BottleMate beyond the physical device, bringing **personalised hydration goals**, **real-time intake monitoring**, guided calibration and detailed hydration insights into a connected mobile experience.\n\nBuilt using **React, Vite and Capacitor**, the application integrates **Bluetooth LE**, **Firebase** and interactive visualisations using **Three.js**.",
  "appFeatures": [
    "Real-time hydration dashboard",
    "Personalised goals & guided calibration",
    "Interactive 3D body visualisation",
    "Historical consumption insights",
    "Bluetooth device management",
    "Background notifications & cloud sync"
  ],
  "appTechnologies": [
    "React",
    "Vite",
    "Capacitor",
    "Three.js",
    "Bluetooth LE",
    "Firebase"
  ],
  "productExperienceHeading": "Beyond the Prototype",
  "productExperienceIntro": "From the electronics inside the base to the packaging around it, BottleMate was developed with the complete user experience in mind. The project extends beyond hardware and software into **product presentation, documentation and branding**.",
  "packagingTitle": "Product Packaging",
  "packagingDescription": "A custom-branded packaging design that presents BottleMate as a complete consumer product.",
  "manualsTitle": "Designed to Get Started",
  "manualsDescription": "A detailed **A3 fold-out user manual** and a compact **A5 quick-start guide** introduce users to setup, calibration, daily operation and device features.",
  "warrantyTitle": "Designed with Confidence",
  "warrantyHighlight": "12-Month Warranty Card Design",
  "warrantyDescription": "The product presentation includes a warranty card concept with registration information, product identification and support details.",
  "identificationTitle": "Attention to the Details",
  "identificationDescription": "A dedicated product rating label completes the presentation, including device identification, technical information and a QR code linking to product resources.",
  "productDevelopmentNote": "The team also evaluated prototyping and small-batch fabrication costs (**LKR 7,185** estimated prototype BOM and fabrication budget), exploring how consolidated PCB assembly could scale unit production.",
  "websiteHeading": "Explore BottleMate",
  "websiteTagline": "The complete product experience, online.",
  "websiteDescription": "The dedicated BottleMate website brings together an interactive product showcase, feature explanations, application previews, setup information and downloadable resources.",
  "teamCourseNote": "Group 05 · Electronic Product Design and Manufacture · Department of Electrical & Electronic Engineering, University of Peradeniya.",
  "teamMembers": [
    {
      "title": "S.S. Vitharana (Sithum Vitharana)",
      "description": "Hardware, circuit and PCB design; Fusion 360 enclosure and integration"
    },
    {
      "title": "S.L. Adams",
      "description": "Project team member"
    },
    {
      "title": "H.A.O.I.A. Hettiarachchi",
      "description": "Project team member"
    }
  ],
  "technologies": [
    "ESP32-C3",
    "Embedded Systems",
    "PCB Design",
    "Fusion 360",
    "Load Cell Sensing",
    "Bluetooth LE",
    "Wi-Fi",
    "React",
    "Capacitor",
    "Firebase",
    "Product Design",
    "Hardware Prototyping"
  ],
  "coverImage": "1.jpg",
  "media": {
    "hero": {
      "images": [
        {
          "src": "hero/1.jpg",
          "caption": "BottleMate V2.0 — finished product render"
        }
      ],
      "videos": [],
      "documents": []
    },
    "evaluation": {
      "images": [
        {
          "src": "evaluation/1.jpg",
          "caption": "Complete product kit with documentation"
        },
        {
          "src": "evaluation/2.jpg",
          "caption": "Live demonstration with a bottle"
        },
        {
          "src": "evaluation/3.jpg",
          "caption": "Finished smart base at evaluation"
        },
        {
          "src": "evaluation/4.jpg",
          "caption": "Reminder notification on a smartwatch"
        },
        {
          "src": "evaluation/5.jpg",
          "caption": "Base and packaging on display"
        },
        {
          "src": "evaluation/6.jpg",
          "caption": "Project evaluation setup"
        }
      ],
      "videos": [
        {
          "src": "evaluation/1.mp4",
          "caption": "Evaluation day · 26 November 2026",
          "poster": "evaluation/1-poster.jpg"
        }
      ],
      "documents": []
    },
    "smart-base": {
      "images": [
        {
          "src": "smart-base/1.jpg",
          "caption": "Smart base: OLED, rotary knob and light ring"
        },
        {
          "src": "smart-base/2.jpg",
          "caption": "Side profile and illuminated ring"
        }
      ],
      "videos": [],
      "documents": []
    },
    "oled-interface": {
      "images": [
        {
          "src": "oled-interface/1.jpg",
          "caption": "Home · progress and countdown"
        },
        {
          "src": "oled-interface/2.jpg",
          "caption": "Sip recorded"
        },
        {
          "src": "oled-interface/3.jpg",
          "caption": "Refill detected"
        },
        {
          "src": "oled-interface/4.jpg",
          "caption": "Reminder notification"
        },
        {
          "src": "oled-interface/5.jpg",
          "caption": "Daily intake statistics"
        },
        {
          "src": "oled-interface/6.jpg",
          "caption": "Room temperature and humidity"
        },
        {
          "src": "oled-interface/7.jpg",
          "caption": "Rotary menu"
        },
        {
          "src": "oled-interface/8.jpg",
          "caption": "Daily goal reached"
        }
      ],
      "videos": [],
      "documents": []
    },
    "hardware": {
      "images": [
        {
          "src": "hardware/1.png",
          "caption": "KiCad 3D view · component side"
        },
        {
          "src": "hardware/2.png",
          "caption": "PCB routing and copper layout"
        },
        {
          "src": "hardware/3.png",
          "caption": "KiCad 3D view · opposite side"
        },
        {
          "src": "hardware/4.png",
          "caption": "Top copper layer · artwork export"
        },
        {
          "src": "hardware/5.png",
          "caption": "Bottom copper layer · artwork export"
        }
      ],
      "videos": [],
      "documents": []
    },
    "mechanical": {
      "images": [
        {
          "src": "mechanical/1.png",
          "caption": "Fusion 360 · internal assembly and component fit"
        },
        {
          "src": "mechanical/2.jpg",
          "caption": "Exploded product visualisation"
        },
        {
          "src": "mechanical/3.png",
          "caption": "Upper enclosure · render from supplied STL"
        },
        {
          "src": "mechanical/4.png",
          "caption": "Lower enclosure · render from supplied STL"
        }
      ],
      "videos": [],
      "documents": []
    },
    "firmware": {
      "images": [],
      "videos": [
        {
          "src": "firmware/1.mp4",
          "caption": "Standalone base and interface demonstration",
          "poster": "firmware/1-poster.jpg"
        }
      ],
      "documents": []
    },
    "app-light": {
      "images": [
        {
          "src": "app-light/1.jpg",
          "caption": "Home and daily progress"
        },
        {
          "src": "app-light/2.jpg",
          "caption": "3D body visualisation"
        },
        {
          "src": "app-light/3.jpg",
          "caption": "Hydration insights"
        },
        {
          "src": "app-light/4.jpg",
          "caption": "Device settings and live connection"
        },
        {
          "src": "app-light/5.jpg",
          "caption": "Profile and preferences"
        }
      ],
      "videos": [],
      "documents": []
    },
    "app-dark": {
      "images": [
        {
          "src": "app-dark/1.jpg",
          "caption": "Sign in or continue as guest"
        },
        {
          "src": "app-dark/2.jpg",
          "caption": "Personal hydration goal"
        },
        {
          "src": "app-dark/3.jpg",
          "caption": "Bluetooth pairing"
        },
        {
          "src": "app-dark/4.jpg",
          "caption": "Guided bottle calibration"
        },
        {
          "src": "app-dark/5.jpg",
          "caption": "Dark theme dashboard"
        }
      ],
      "videos": [],
      "documents": []
    },
    "packaging": {
      "images": [
        {
          "src": "packaging/1.jpg",
          "caption": "BottleMate packaging design"
        },
        {
          "src": "packaging/2.jpg",
          "caption": "Packaging panel layout"
        },
        {
          "src": "packaging/3.jpg",
          "caption": "A3 fold-out user manual"
        },
        {
          "src": "packaging/4.jpg",
          "caption": "A5 quick-start guide"
        },
        {
          "src": "packaging/5.jpg",
          "caption": "Warranty card design"
        },
        {
          "src": "packaging/6.jpg",
          "caption": "Warranty registration and information"
        },
        {
          "src": "packaging/7.jpg",
          "caption": "Product identification and rating label"
        }
      ],
      "videos": [],
      "documents": []
    },
    "website": {
      "images": [
        {
          "src": "website/1.jpg",
          "caption": "Interactive product website"
        },
        {
          "src": "website/2.jpg",
          "caption": "Product features"
        },
        {
          "src": "website/3.jpg",
          "caption": "Light-ring guide"
        },
        {
          "src": "website/4.jpg",
          "caption": "Companion app overview"
        },
        {
          "src": "website/5.jpg",
          "caption": "Packaging and documentation"
        },
        {
          "src": "website/6.jpg",
          "caption": "Hydration motivation"
        },
        {
          "src": "website/7.jpg",
          "caption": "Research background"
        },
        {
          "src": "website/8.jpg",
          "caption": "How the base works"
        }
      ],
      "videos": [],
      "documents": []
    },
    "team": {
      "images": [
        {
          "src": "team/1.jpg",
          "caption": "Group 05 at the evaluation showcase"
        },
        {
          "src": "team/2.jpg",
          "caption": "Team at the department"
        }
      ],
      "videos": [],
      "documents": []
    },
    "documents": {
      "images": [],
      "videos": [],
      "documents": []
    }
  }
};
