/** Generated from showcase-content.txt, captions.json and showcase/ media. Run node projects/node-1/sync_node1.js to update. */
window.node1Data = {
  "title": "NODE 1 — Smart & Intelligent Power Socket",
  "category": "IoT & Smart Consumer Electronics",
  "badge": "V1 / V2 HARDWARE",
  "tagline": "Everyday power. Smarter control.",
  "projectType": "Hardware Product Development",
  "developmentPeriod": "EngEx 2025",
  "teamSummary": "Nodamic Engineering Team",
  "productWebsiteUrl": "https://www.nodamic.com/nodamic",
  "altWebsiteUrl": "https://its-thakshila.github.io/nodamic-website/",
  "githubFirmwareUrl": "https://github.com/its-thakshila/nodamic-smart-power-socket",
  "githubHardwareUrl": "https://github.com/SSW6421/NODE-1-Smart-Power-Socket",
  "heroIntro": "NODE 1 brings intelligent control to everyday electrical appliances. Combining custom embedded hardware, wireless connectivity and a web-based control interface, it introduces a smarter approach to power management at home and in the workplace.",
  "overview": "Conventional electrical appliances offer limited control over when and how power is consumed. **Frequent power interruptions** and **unnecessary electricity usage** create additional challenges for households and workplaces.\n\nNODE 1 was developed by the **Nodamic engineering team** to address these challenges through a compact, connected power socket that combines **remote appliance control**, **automated scheduling**, **power-cut detection** and **environmental awareness**.\n\nFollowing its **V1 prototype debut at EngEx 2025**, NODE 1 was refined into a **V2 hardware build** featuring a custom two-layer PCB with an internal socket cutout, rounded enclosure geometry and a laser-etched acrylic faceplate.",
  "highlights": [
    "ESP32-C3 SuperMini embedded controller",
    "Custom two-layer PCB with central cutout",
    "TLS MQTT & Firebase RTDB sync",
    "Configurable frequent power-cut cutoff",
    "Local NVS scheduling & offline log queue",
    "React + Vite responsive web dashboard"
  ],
  "featuresList": [
    {
      "title": "Remote Control",
      "description": "Switch connected appliances ON or OFF remotely in real time through the Nodamic web dashboard over MQTT."
    },
    {
      "title": "Smart Scheduling",
      "description": "Automate appliance routines with repeating or one-shot time windows evaluated directly on the device using local timezone offsets."
    },
    {
      "title": "Power-Cut Detection",
      "description": "Monitor mains supply transitions on VSENSE, record outage events to Firebase (with offline NVS buffering), and optionally cut output after repeated rapid interruptions."
    },
    {
      "title": "Weather Alerts",
      "description": "Fetch local weather warnings every 5 minutes via WeatherAPI and surface power-critical alerts such as thunderstorms, high winds and heavy rain in the dashboard."
    }
  ],
  "productDescription": "NODE 1 combines connected electronics with a compact, plug-and-play product design. Intended to fit into everyday environments without complex installation, the device sits between a standard wall outlet and an everyday appliance while exposing a clean front status indicator and physical reset switch.\n\nAcross development, the hardware evolved from the **V1 Type-G prototype** demonstrated at **EngEx 2025** into the **V2 compact build** featuring a **universal 3-pin outlet**, glossy **laser-etched acrylic faceplate**, and custom **node 1** branding.",
  "myContributionsIntro": "Within the three-member **Nodamic co-founding team**, I served as **Co-Founder & Electronics Engineer**, taking ownership of the electronic hardware architecture, schematic capture, custom PCB layout, soldering, hardware integration and exhibition prototyping—while hardware firmware, cloud communication and web software were led by my teammates.",
  "myContributionsList": [
    "Designed the **EasyEDA electronic schematic (REV 1.0)** integrating the **ESP32-C3 SuperMini**, **HLK-5M05** 5 V supply module, **G5LA-14-DC5** relay, NPN driver circuitry and battery backup ORing diodes.",
    "Engineered the **custom two-layer PCB layout** with a stepped **central mechanical cutout** allowing the socket receptacle to nest inside the board footprint.",
    "Generated fabrication **Gerber files** and assembled, hand-soldered and tested the fabricated matte-black **NODE 1** boards, including bottom-layer NeoPixel mounting and power trace reinforcement.",
    "Integrated internal electronics with the **backup power path and boost circuitry**, fitting and soldering sub-assemblies inside the custom enclosure.",
    "Co-demonstrated the working **NODE 1 prototype** alongside the Nodamic team during **EngEx 2025** at the University of Peradeniya."
  ],
  "hardwareIntro": "NODE 1 integrates embedded control, appliance switching, mains-sense feedback and battery-backed continuity circuitry within a tight three-dimensional enclosure envelope. Every electronic design choice reflects the physical constraint of fitting control, power conversion and an appliance outlet inside a compact wall-mounted plug-in unit.",
  "hardwareSubsections": [
    {
      "title": "Electronic System Design",
      "description": "Built around an **ESP32-C3 SuperMini** (`U2`), the board combines an isolated **HLK-5M05** AC-to-5 V converter (`U3`), an Omron **G5LA-14-DC5** relay (`J1`) switched by a **BC547CBU** transistor (`Q1`) with **1N4007-B** flyback protection (`D1`), and dual **1N5819RLG** Schottky diodes (`D2`, `D3`) ORing primary 5 V with a backup battery charger and boost stage (`U7`/`U8`) so outage events remain detectable during power loss."
    },
    {
      "title": "Custom PCB Development",
      "description": "Designed in **EasyEDA** as a compact two-layer matte-black PCB featuring a distinctive **central U-shaped cutout** around the socket terminals. Separating logic routing from wider relay and AC supply traces lets the socket receptacle pass straight through the board plane without increasing overall product thickness."
    },
    {
      "title": "Hardware Prototyping & Soldering",
      "description": "Fabricated bare boards carry `NODE 1` and `DESIGNED BY nodamic` silkscreen markings. Female pin headers seat the **ESP32-C3 SuperMini** beside the **HLK-5M05** module and relay, while the **NeoPixel RGB LED** mounts on the underside directly aligned with the top indicator aperture and high-current tracks receive solder reinforcement."
    },
    {
      "title": "Enclosure Hardware Integration",
      "description": "Assembled electronics nest tightly around internal structural supports inside the enclosure, integrating the mains **VSENSE** interface (`GPIO1`), tactile reset/config push button (`KEY1` on `GPIO10`), relay output (`GPIO3`), and compact Li-ion battery backup sub-assembly for uninterrupted logging through brief blackouts."
    }
  ],
  "hardwareCopperLabel": "Two-Layer PCB — Copper Layouts & Bare Fabricated Boards",
  "mechanicalIntro": "The mechanical design brings the electronic system into a compact physical product. Component placement, internal support ribs, socket clearances and rear plug geometry were coordinated directly with the custom PCB cutout to achieve a practical, pocket-sized form factor.",
  "twoEnclosureGenerationsMarkTheProgression": "the **V1 Type-G prototype** displayed at **EngEx 2025**, followed by the **V2 compact housing** engineered from multi-part **3D CAD models** (`Front Panel.STEP`, `Back Panel Part 1.STEP`, `Back Panel Part 2.STEP` and `Support.STEP`) topped with a custom **glossy black acrylic faceplate**.",
  "firmwareIntro": "The firmware runs on the **ESP32-C3 SuperMini** (PlatformIO / Arduino framework) and manages wireless provisioning, TLS cloud communication, relay switching, autonomous outage detection and scheduled control even when internet connectivity is temporarily lost.",
  "firmwareArchitecture": [
    {
      "title": "User Web App",
      "description": "React + Vite dashboard with Google Sign-In"
    },
    {
      "title": "Cloud & Messaging",
      "description": "HiveMQ TLS MQTT (2s heartbeat & LWT) + Firebase RTDB"
    },
    {
      "title": "NODE 1 Controller",
      "description": "ESP32-C3 SuperMini, WiFiManager captive portal & NVS storage"
    },
    {
      "title": "Physical Hardware",
      "description": "G5LA-14-DC5 relay, VSENSE outage monitor & NeoPixel LED"
    }
  ],
  "firmwareFeatures": [
    {
      "title": "Captive Portal & Provisioning",
      "description": "Boots `Nodamic-Smart-Power-Socket` soft-AP via `WiFiManager` when unconfigured; a 5-second hold on `KEY1` (`GPIO10`) triggers factory reset and clears pending Firebase registration."
    },
    {
      "title": "Real-Time MQTT Over TLS",
      "description": "Connects with `ISRG Root X1` TLS verification, publishing `online`/`offline` LWT presence and 2-second heartbeats while handling retained topics for relay state, algorithm toggle, mains status and schedules."
    },
    {
      "title": "Frequent Power-Cut Detection",
      "description": "Samples `VSENSE` (`GPIO1`) with 40 ms debounce; interruptions ≥300 ms increment a sliding window (default 3+ cuts within 60 s). When **Algorithm Control** is enabled, excessive cuts automatically switch the relay OFF and log events (buffering up to 30 offline entries in NVS before syncing to Firebase RTDB)."
    },
    {
      "title": "On-Device Scheduler & Status LED",
      "description": "Evaluates daily repeating or one-shot schedules using stored UTC timezone offset (`tzOffsetMin`), while the single **NeoPixel LED** (`GPIO0`) indicates state cleanly: green (Relay ON), red (Relay OFF), white (AP Setup Mode)."
    }
  ],
  "webAppTagline": "Your appliances, wherever you are.",
  "webAppIntro": "The NODE 1 web application, built in **React** and **Vite** by the Nodamic team, gives users a unified responsive dashboard to pair sockets via **Firebase Authentication (Google Sign-In)**, toggle appliances remotely over **MQTT**, schedule daily routines, inspect power-cut history and monitor weather hazard warnings.",
  "webAppFeatures": [
    {
      "title": "Device Information & Live Presence",
      "description": "Displays paired device ID, friendly name, live **ONLINE/OFFLINE** heartbeat status and socket state with 10-second MQTT command watchdog protection."
    },
    {
      "title": "Manual & Smart Schedule Control",
      "description": "Instant **ON/OFF** manual toggle or configurable start/end schedule card with repeat and mode options synchronized via retained MQTT messages."
    },
    {
      "title": "Algorithm Control & Power-Cut Logs",
      "description": "Dedicated toggle for the embedded frequent-outage protection algorithm paired with a scrollable log table storing the 10 latest outage records in **Firebase RTDB**."
    },
    {
      "title": "Location-Aware Weather Alerts",
      "description": "Integrates **WeatherAPI.com** polling every 5 minutes, filtering power-critical hazards (**Thunderstorm / Lightning**, **High Wind**, **Heavy Rain**) ranked by severity so users receive timely awareness alongside their socket controls."
    }
  ],
  "webAppStack": [
    "React",
    "Vite",
    "Firebase Auth",
    "Firebase Realtime Database",
    "HiveMQ MQTT (WSS)",
    "WeatherAPI.com"
  ],
  "experienceIntro": "NODE 1 is designed around a straightforward three-step workflow connecting physical power delivery with cloud control.",
  "experienceSteps": [
    {
      "title": "01 — Plug In",
      "description": "Insert NODE 1 into a standard wall outlet and connect your appliance. No specialized rewiring is required."
    },
    {
      "title": "02 — Connect",
      "description": "Pair NODE 1 over its built-in Wi-Fi setup portal (`Nodamic-Smart-Power-Socket`) and link it with your Google account in the web dashboard."
    },
    {
      "title": "03 — Control",
      "description": "Toggle power manually, set automated time schedules, review power-cut logs and monitor local weather alerts from desktop or mobile."
    }
  ],
  "exhibitionBadge": "ENGEX 2025",
  "exhibitionIntro": "NODE 1 made its public debut at **EngEx 2025** (Faculty of Engineering, University of Peradeniya), where the Nodamic team demonstrated the connected V1 prototype live—showcasing remote web switching, power interruption detection, scheduling and system architecture to visitors, engineers and faculty reviewers.",
  "websiteHeading": "Explore NODE 1",
  "websiteTagline": "A smarter approach to everyday power.",
  "websiteDescription": "Alongside the core hardware and control dashboard, the team built two dedicated web experiences introducing **NODE 1**: the official product site at **nodamic.com/nodamic** and an interactive real-time **Three.js / React Three Fiber 3D hardware showcase** highlighting the V2 enclosure design.",
  "teamNote": "NODE 1 was co-founded and built by three undergraduate engineers at the **University of Peradeniya**, bringing together embedded firmware, custom power electronics and mechanical CAD design.",
  "teamMembers": [
    {
      "title": "Thakshila Bandara",
      "description": "Founder · Firmware Engineer"
    },
    {
      "title": "Sithum Vitharana",
      "description": "Co-Founder · Electronics Engineer"
    },
    {
      "title": "Anupama Dewpura",
      "description": "Co-Founder · Mechanical Engineer"
    }
  ],
  "technologies": [
    "ESP32-C3 SuperMini",
    "Embedded C++ (PlatformIO)",
    "EasyEDA PCB Design",
    "Two-Layer Gerber Fabrication",
    "KiCad / STEP 3D CAD",
    "Solid / Acrylic Fabrication",
    "TLS MQTT (PubSubClient / HiveMQ)",
    "Firebase RTDB & Auth",
    "React & Vite",
    "WeatherAPI",
    "Hardware Prototyping",
    "Power-Cut Sensing"
  ],
  "coverImage": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/1.jpeg",
  "media": {
    "hero": {
      "images": [
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/hero/1-node1-v2-finished.jpeg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/hero/1-node1-v2-finished.jpeg",
          "caption": "Finished NODE 1 V2 compact smart socket with laser-etched glossy acrylic top panel and green status LED",
          "alt": "Finished NODE 1 V2 compact smart socket with laser-etched glossy acrylic top panel and green status LED",
          "section": "hero",
          "order": 1,
          "kind": "image"
        }
      ],
      "videos": [],
      "documents": []
    },
    "product": {
      "images": [
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/product/1-node1-v1-wall.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/product/1-node1-v1-wall.jpg",
          "caption": "NODE 1 V1 Type-G prototype plugged into a wall outlet during EngEx 2025 testing",
          "alt": "NODE 1 V1 Type-G prototype plugged into a wall outlet during EngEx 2025 testing",
          "section": "product",
          "order": 1,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/product/2-node1-v2-render.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/product/2-node1-v2-render.jpg",
          "caption": "Nodamic NODE 1 V2 hardware studio showcase render highlighting universal socket and branding",
          "alt": "Nodamic NODE 1 V2 hardware studio showcase render highlighting universal socket and branding",
          "section": "product",
          "order": 2,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/product/3-v1-vs-v2-evolution.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/product/3-v1-vs-v2-evolution.jpg",
          "caption": "Hardware evolution from NODE 1 V1.0 prototype to the refined V2.0 compact design",
          "alt": "Hardware evolution from NODE 1 V1.0 prototype to the refined V2.0 compact design",
          "section": "product",
          "order": 3,
          "kind": "image"
        }
      ],
      "videos": [],
      "documents": []
    },
    "demonstration": {
      "images": [],
      "videos": [],
      "documents": []
    },
    "hardware": {
      "images": [
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/hardware/1-schematic.png",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/hardware/1-schematic.png",
          "caption": "EasyEDA REV 1.0 full electronic schematic by ssw6421 (ESP32-C3 SuperMini, HLK-5M05, G5LA-14-DC5 relay, backup power path)",
          "alt": "EasyEDA REV 1.0 full electronic schematic by ssw6421 (ESP32-C3 SuperMini, HLK-5M05, G5LA-14-DC5 relay, backup power path)",
          "section": "hardware",
          "order": 1,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/hardware/2-pcb-populated-front.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/hardware/2-pcb-populated-front.jpg",
          "caption": "Assembled NODE 1 PCB fitted with ESP32-C3 SuperMini, HLK-5M05 AC-DC module, Omron relay and support components",
          "alt": "Assembled NODE 1 PCB fitted with ESP32-C3 SuperMini, HLK-5M05 AC-DC module, Omron relay and support components",
          "section": "hardware",
          "order": 2,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/hardware/3-pcb-power-relay.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/hardware/3-pcb-power-relay.jpg",
          "caption": "HLK-5M05 isolated 5 V power supply, relay and header rails mounted around the central cutout",
          "alt": "HLK-5M05 isolated 5 V power supply, relay and header rails mounted around the central cutout",
          "section": "hardware",
          "order": 3,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/hardware/4-pcb-bottom-solder.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/hardware/4-pcb-bottom-solder.jpg",
          "caption": "Bottom PCB face showing solder-reinforced mains traces and surface-mount NeoPixel RGB status LED",
          "alt": "Bottom PCB face showing solder-reinforced mains traces and surface-mount NeoPixel RGB status LED",
          "section": "hardware",
          "order": 4,
          "kind": "image"
        }
      ],
      "videos": [],
      "documents": []
    },
    "pcb": {
      "images": [
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/pcb/1-pcb-top-copper.png",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/pcb/1-pcb-top-copper.png",
          "caption": "Two-layer PCB top copper routing layout surrounding the central socket cutout",
          "alt": "Two-layer PCB top copper routing layout surrounding the central socket cutout",
          "section": "pcb",
          "order": 1,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/pcb/2-pcb-bottom-copper.png",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/pcb/2-pcb-bottom-copper.png",
          "caption": "Two-layer PCB bottom copper plane with wide high-current traces",
          "alt": "Two-layer PCB bottom copper plane with wide high-current traces",
          "section": "pcb",
          "order": 2,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/pcb/3-pcb-bare-boards.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/pcb/3-pcb-bare-boards.jpg",
          "caption": "Fabricated matte-black custom NODE 1 PCBs with nodamic silkscreen markings",
          "alt": "Fabricated matte-black custom NODE 1 PCBs with nodamic silkscreen markings",
          "section": "pcb",
          "order": 3,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/pcb/4-pcb-3d-showcase.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/pcb/4-pcb-3d-showcase.jpg",
          "caption": "Nodamic 3D visualization highlighting the custom stepped cutout PCB architecture",
          "alt": "Nodamic 3D visualization highlighting the custom stepped cutout PCB architecture",
          "section": "pcb",
          "order": 4,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/pcb/5-pcb-3d-cad-model.png",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/pcb/5-pcb-3d-cad-model.png",
          "caption": "EasyEDA 3D PCB assembly model (OBJ_node 1 power socket) showing populated HLK-5M05, relay, headers and cutout geometry",
          "alt": "EasyEDA 3D PCB assembly model (OBJ_node 1 power socket) showing populated HLK-5M05, relay, headers and cutout geometry",
          "section": "pcb",
          "order": 5,
          "kind": "image"
        }
      ],
      "videos": [],
      "documents": []
    },
    "enclosure": {
      "images": [
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/enclosure/1-v2-housing-front.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/enclosure/1-v2-housing-front.jpg",
          "caption": "3D-printed NODE 1 V2 main enclosure showing universal 3-pin front socket interface",
          "alt": "3D-printed NODE 1 V2 main enclosure showing universal 3-pin front socket interface",
          "section": "enclosure",
          "order": 1,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/enclosure/2-v2-housing-rear.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/enclosure/2-v2-housing-rear.jpg",
          "caption": "Rear plug interface housing with recessed fasteners and Type-G prong geometry",
          "alt": "Rear plug interface housing with recessed fasteners and Type-G prong geometry",
          "section": "enclosure",
          "order": 2,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/enclosure/3-acrylic-faceplate.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/enclosure/3-acrylic-faceplate.jpg",
          "caption": "Glossy laser-etched acrylic faceplate with nodamic and node 1 Sri Lanka branding",
          "alt": "Glossy laser-etched acrylic faceplate with nodamic and node 1 Sri Lanka branding",
          "section": "enclosure",
          "order": 3,
          "kind": "image"
        }
      ],
      "videos": [],
      "documents": []
    },
    "development": {
      "images": [
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/development/1-soldering-assembly.jpeg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/development/1-soldering-assembly.jpeg",
          "caption": "Hand-soldering internal wiring and hardware integration inside the compact NODE 1 enclosure",
          "alt": "Hand-soldering internal wiring and hardware integration inside the compact NODE 1 enclosure",
          "section": "development",
          "order": 1,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/development/2-workbench-prototyping.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/development/2-workbench-prototyping.jpg",
          "caption": "Electronics development bench with bare PCBs, assembled modules and multimeter inspection",
          "alt": "Electronics development bench with bare PCBs, assembled modules and multimeter inspection",
          "section": "development",
          "order": 2,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/development/3-internal-battery-fit.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/development/3-internal-battery-fit.jpg",
          "caption": "Internal enclosure fit showing custom PCB, backup Li-ion battery and boost converter wiring",
          "alt": "Internal enclosure fit showing custom PCB, backup Li-ion battery and boost converter wiring",
          "section": "development",
          "order": 3,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/development/4-pcb-module-headers.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/development/4-pcb-module-headers.jpg",
          "caption": "PCB pin-header sub-assembly ready for ESP32-C3 SuperMini integration",
          "alt": "PCB pin-header sub-assembly ready for ESP32-C3 SuperMini integration",
          "section": "development",
          "order": 4,
          "kind": "image"
        }
      ],
      "videos": [],
      "documents": []
    },
    "web-app": {
      "images": [
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/web-app/1-dashboard-desktop.png",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/web-app/1-dashboard-desktop.png",
          "caption": "Nodamic React + Vite web dashboard showing Device Info, Manual/Schedule toggle, Algorithm Control, Weather Alerts and Power-Cut Logs",
          "alt": "Nodamic React + Vite web dashboard showing Device Info, Manual/Schedule toggle, Algorithm Control, Weather Alerts and Power-Cut Logs",
          "section": "web-app",
          "order": 1,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/web-app/2-dashboard-mobile.png",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/web-app/2-dashboard-mobile.png",
          "caption": "Responsive mobile dashboard view for remote switching, algorithm status and weather hazard alerts",
          "alt": "Responsive mobile dashboard view for remote switching, algorithm status and weather hazard alerts",
          "section": "web-app",
          "order": 2,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/web-app/3-webapp-connected-showcase.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/web-app/3-webapp-connected-showcase.jpg",
          "caption": "Cross-device desktop and mobile interface overview for connected NODE 1 management",
          "alt": "Cross-device desktop and mobile interface overview for connected NODE 1 management",
          "section": "web-app",
          "order": 3,
          "kind": "image"
        }
      ],
      "videos": [],
      "documents": []
    },
    "website": {
      "images": [
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/website/1-nodamic-official.png",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/website/1-nodamic-official.png",
          "caption": "Official Nodamic NODE 1 product showcase website (nodamic.com/nodamic)",
          "alt": "Official Nodamic NODE 1 product showcase website (nodamic.com/nodamic)",
          "section": "website",
          "order": 1,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/website/2-nodamic-3d-showcase.png",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/website/2-nodamic-3d-showcase.png",
          "caption": "Interactive React Three Fiber 3D hardware showcase (its-thakshila.github.io/nodamic-website)",
          "alt": "Interactive React Three Fiber 3D hardware showcase (its-thakshila.github.io/nodamic-website)",
          "section": "website",
          "order": 2,
          "kind": "image"
        }
      ],
      "videos": [],
      "documents": []
    },
    "exhibition": {
      "images": [
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/exhibition/1-engex-booth-demo.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/exhibition/1-engex-booth-demo.jpg",
          "caption": "Live NODE 1 hardware demonstration at the EngEx 2025 exhibition booth, University of Peradeniya",
          "alt": "Live NODE 1 hardware demonstration at the EngEx 2025 exhibition booth, University of Peradeniya",
          "section": "exhibition",
          "order": 1,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/exhibition/2-smart-city-signage.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/exhibition/2-smart-city-signage.jpg",
          "caption": "NODE 1 Smart Power Socket exhibition display signage at EngEx 2025",
          "alt": "NODE 1 Smart Power Socket exhibition display signage at EngEx 2025",
          "section": "exhibition",
          "order": 2,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/exhibition/3-team-engex-wall.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/exhibition/3-team-engex-wall.jpg",
          "caption": "Exhibition team standing in front of the NODE 1 Smart Power Socket display wall at EngEx 2025",
          "alt": "Exhibition team standing in front of the NODE 1 Smart Power Socket display wall at EngEx 2025",
          "section": "exhibition",
          "order": 3,
          "kind": "image"
        }
      ],
      "videos": [],
      "documents": []
    },
    "team": {
      "images": [
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/team/1-founders-engex-booth.jpg",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/team/1-founders-engex-booth.jpg",
          "caption": "Nodamic founding team (Anupama Dewpura, Thakshila Bandara and Sithum Vitharana) at EngEx 2025",
          "alt": "Nodamic founding team (Anupama Dewpura, Thakshila Bandara and Sithum Vitharana) at EngEx 2025",
          "section": "team",
          "order": 1,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/team/2-thakshila-bandara.png",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/team/2-thakshila-bandara.png",
          "caption": "Thakshila Bandara — Founder, Firmware & Web Engineer",
          "alt": "Thakshila Bandara — Founder, Firmware & Web Engineer",
          "section": "team",
          "order": 2,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/team/3-sithum-vitharana.png",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/team/3-sithum-vitharana.png",
          "caption": "Sithum Vitharana — Co-Founder, Electronics & PCB Engineer",
          "alt": "Sithum Vitharana — Co-Founder, Electronics & PCB Engineer",
          "section": "team",
          "order": 3,
          "kind": "image"
        },
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/team/4-anupama-dewpura.png",
          "repoPath": "assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/team/4-anupama-dewpura.png",
          "caption": "Anupama Dewpura — Co-Founder, Mechanical Engineer",
          "alt": "Anupama Dewpura — Co-Founder, Mechanical Engineer",
          "section": "team",
          "order": 4,
          "kind": "image"
        }
      ],
      "videos": [],
      "documents": []
    },
    "documents": {
      "images": [],
      "videos": [],
      "documents": [
        {
          "src": "../../assets/images/projects/2_NODE%201%20%E2%80%93%20Smart%20%26%20Intelligent%20Power%20Socket/showcase/documents/NODE-1-Schematic.pdf",
          "title": "NODE 1 Circuit Schematic REV 1.0 (EasyEDA)",
          "section": "documents",
          "order": 1
        }
      ]
    }
  }
};
