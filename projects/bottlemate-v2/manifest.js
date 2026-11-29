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
  "summary": "A connected hydration base that tracks actual water intake, adapts reminders and synchronises with an Android companion app.",
  "heroIntro": "BottleMate V2.0 turns an ordinary bottle into a smart hydration companion. It brings together custom electronics, a compact enclosure, an interactive OLED interface and an Android application in a complete product prototype.",
  "overview": "Traditional hydration reminders follow a timer, whether or not a person has already had a drink. BottleMate takes a different approach: the base measures bottle weight to recognise drinking and refilling, and uses that information to adapt its reminders.\n\nBuilding on the original BottleMate V1.0, this version introduces ESP32-C3 hardware, Bluetooth and Wi-Fi connectivity, a redesigned physical interface and companion software. Personalised goals and reminder logic draw on published hydration research. It is a wellness prototype, not a medical device.",
  "researchValidation": "The project draws on the water-turnover study by Yamada et al. (Science, 2022) and published hydration guidance. Our evaluation compared the goal and reminder calculations on the embedded controller and the app against the same examples. This checks implementation consistency rather than clinical accuracy.",
  "highlights": [
    "ESP32-C3 embedded controller",
    "Load cell and 24-bit HX711",
    "128×64 OLED display",
    "12-LED status ring",
    "Bluetooth LE and Wi-Fi",
    "Android companion app"
  ],
  "demoTitle": "Product Evaluation & Live Demonstration",
  "demoCaption": "26 November 2026 · The assembled base, mobile app, smartwatch notification, packaging and project team.",
  "demoIntro": "Presented as a complete product experience, with the working base, companion app and branded packaging alongside the user guides and warranty card. The video and photographs capture the final evaluation at the department.",
  "myContributionsIntro": "My primary contribution was the electronic hardware and physical product design. I led the circuit design, custom PCB layout and Fusion 360 enclosure development, working with the team to bring these subsystems together in the finished prototype.",
  "myContributionsList": [
    "Electronic circuit and hardware architecture",
    "Custom two-layer PCB design in KiCad",
    "PCB fabrication planning and hardware integration",
    "Fusion 360 mechanical modelling and enclosure design",
    "Component placement and internal space optimisation",
    "Prototype development and collaborative product evaluation"
  ],
  "smartBaseDescription": "Place a bottle on the base, lift it to drink and return it. Weight changes are processed to distinguish a sip from a refill or incidental movement. The base works independently of a phone, with a rotary knob for navigating the OLED interface and a colour-coded light ring for immediate feedback.",
  "smartBaseFeatures": [
    "Automatic sip and refill detection",
    "Adaptive reminder scheduling",
    "Ambient temperature and humidity sensing",
    "Standalone operation with rotary control",
    "Animated OLED interface and local history",
    "Colour-coded LED ring and audible reminders",
    "Rechargeable, battery-powered operation"
  ],
  "oledCaptions": {
    "1": "Home · progress and countdown",
    "2": "Sip recorded",
    "3": "Refill detected",
    "4": "Reminder notification",
    "5": "Daily intake statistics",
    "6": "Room temperature and humidity",
    "7": "Rotary menu",
    "8": "Daily goal reached"
  },
  "hardwareIntro": "The hardware was designed around the physical product rather than packaged into a generic enclosure. The PCB integrates the controller and peripheral connections while making effective use of the available space. The team fabricated and assembled the boards in-house.",
  "hardwareSubsections": [
    {
      "title": "Electronic system design",
      "description": "An ESP32-C3 controller interfaces with the HX711 load-cell measurement system, environmental sensor, OLED display, rotary control, lighting and power subsystem. The custom board brings these connections together for the integrated prototype."
    },
    {
      "title": "Custom two-layer PCB",
      "description": "I developed the KiCad layout with routing on both copper layers and a compact component arrangement, considering the enclosure geometry, access to connectors and practical assembly."
    },
    {
      "title": "From PCB to physical prototype",
      "description": "The board was fabricated in-house using copper pattern transfer, etching and drilling. The team then populated the board, assembled the peripherals and used component-level testing to check the hardware before integration."
    }
  ],
  "mechanicalDescription": "The enclosure was modelled in Fusion 360 as a compact, circular assembly. The mechanical design accommodates the weighing platform, load cell, PCB, battery, OLED, rotary control and lighting assembly while keeping the device easy to use.\n\nThe upper and lower enclosure parts were developed as separate components, with attention to component fit and the placement of the weighing mechanism. The supplied STL models below show the actual geometry used in the design, alongside the assembled CAD view and exploded product illustration.",
  "firmwareOverview": "The team's ESP32-C3 firmware coordinates load-cell sampling, signal filtering, sip and refill detection, adaptive reminder logic and interactive display feedback. An event-driven approach allows the interface, sensing and connectivity to work together.\n\nBluetooth LE provides live communication with the Android app. A local history and Wi-Fi cloud backup support continuity when the phone is away, with data synchronised when connectivity is restored.",
  "firmwareHighlights": [
    "Noise-filtered weight measurements",
    "Sip and refill recognition",
    "Adaptive reminder planner",
    "Low-power operation",
    "Bluetooth LE connectivity",
    "Wi-Fi and offline data synchronisation"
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
  "appIntro": "The companion Android application extends the base with personalised onboarding, real-time monitoring, hydration insights and device management. Developed by the team using React and Capacitor, it links to the base over Bluetooth LE and uses Firebase for account and cloud synchronisation.",
  "appFeatures": [
    "Personalised goals and guided calibration",
    "Live intake and device status",
    "Daily and historical hydration insights",
    "3D body visualisation",
    "Background reminders and notifications",
    "Offline history synchronisation",
    "Light and dark themes"
  ],
  "appTechnologies": [
    "React",
    "Vite",
    "Capacitor",
    "Three.js",
    "Bluetooth LE",
    "Firebase"
  ],
  "productExperienceIntro": "The team took the design beyond a working circuit. BottleMate was presented with a branded box, printed user guides, a warranty card and a product label, making the prototype feel like a complete consumer device.",
  "productDevelopmentNote": "The project presentation also considered manufacturing costs and scalability, with an estimated prototype parts and fabrication budget of LKR 7,185. The team explored how consolidated PCB assembly and production tooling could reduce unit costs at scale.",
  "productExperienceItems": [
    "Branded product packaging",
    "A3 fold-out user manual and A5 quick-start guide",
    "Warranty card and product rating label",
    "QR code linking to product resources"
  ],
  "websiteDescription": "The dedicated BottleMate website introduces the product, explains the light-ring feedback, showcases the mobile app and provides access to downloads and setup resources.",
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
    "HX711",
    "Embedded Systems",
    "KiCad",
    "PCB Design",
    "Fusion 360",
    "CAD",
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
