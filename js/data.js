/**
 * ==============================================================================
 * PORTFOLIO DATA STORE (data.js)
 * ==============================================================================
 * Authentic Profile & Academic Portfolio for Sithum Vitharana
 * Department of Electrical & Electronic Engineering, University of Peradeniya
 * ==============================================================================
 */

const portfolioData = {
  // ----------------------------------------------------------------------------
  // 1. GENERAL / PROFILE & HERO CONFIGURATION
  // ----------------------------------------------------------------------------
  personal: {
    firstName: "Sithum",
    lastName: "Vitharana",
    fullName: "Sithum Vitharana",
    role: "Electrical & Electronic Engineering Undergraduate",
    institution: "Department of Electrical & Electronic Engineering, University of Peradeniya",
    location: "Colombo / Peradeniya, Sri Lanka",
    
    // Hero Section specific copy
    heroIntroPrefix: "Introducing",
    heroHeadline: "Electrical & Electronic Engineer, based in Sri Lanka.",
    heroBio: "Final-year Electrical and Electronic Engineering undergraduate at the University of Peradeniya focusing on Electronics, Robotics, Embedded Systems, and Intelligent System Design. Experienced in national and international engineering competitions with multiple awards.",
    heroCtaText: "Explore My Works",
    heroCtaTarget: "#projects",
    
    status: {
      isAvailable: true,
      text: "Open for International Internships & Research Collaborations",
    },
    
    // Portrait image references
    avatar: "assets/images/sithum-portrait.png", // Front-facing suit portrait in Hero
    cvPath: "assets/cv/Sithum_Vitharana_CV.pdf",
    
    // Contact & Profile URLs
    email: "ssw6421@gmail.com",
    phone: "+94 76 430 4439",
    portfolioWebsite: "https://sites.google.com/view/sithumvitharana-fyp/",
    
    // Social / Professional profile links
    socialLinks: [
      {
        platform: "LinkedIn",
        url: "https://www.linkedin.com/in/sithum-vitharana",
        icon: "linkedin",
        ariaLabel: "View Sithum's LinkedIn Profile"
      },
      {
        platform: "Email",
        url: "mailto:ssw6421@gmail.com",
        icon: "mail",
        ariaLabel: "Send an Email to Sithum"
      },
      {
        platform: "GitHub",
        url: "https://github.com/SSW6421",
        icon: "github",
        ariaLabel: "View GitHub Profile (SSW6421)"
      },
      {
        platform: "Research Portfolio",
        url: "https://sites.google.com/view/sithumvitharana-fyp/",
        icon: "book-open",
        ariaLabel: "View Academic Project Portfolio"
      }
    ]
  },

  // ----------------------------------------------------------------------------
  // 2. HERO HIGHLIGHT STATS
  // ----------------------------------------------------------------------------
  heroStats: [
    { label: "Engineering Major", value: "B.Sc. Eng (Hons) EEE" },
    { label: "Institution", value: "Univ. of Peradeniya" },
    { label: "Academic Standing", value: "GPA: 3.65" },
    { label: "G.C.E. Advanced Level", value: "3A (z-score: 2.0306)" }
  ],

  // ----------------------------------------------------------------------------
  // 3. ABOUT SECTION
  // ----------------------------------------------------------------------------
  about: {
    title: "About Me",
    subtitle: "ENGINEERING PHILOSOPHY & ACADEMIC BACKGROUND",
    avatar: "assets/images/sithum-side.jpg", // Original side-profile photo as provided
    badgeText: "B.Sc. Eng (Hons) EEE • Final Year",
    departmentName: "Department of Electrical & Electronic Engineering",
    universityName: "University of Peradeniya",
    paragraphs: [
      "I am a final-year Electrical and Electronic Engineering undergraduate at the University of Peradeniya, with a strong interest in electronics, robotics, embedded systems and intelligent product development.",
      "My experience spans circuit and PCB design, firmware development, biomedical signal processing and autonomous robotics. Through national and international engineering competitions, I have developed a strong appreciation for practical innovation, collaborative engineering and research."
    ],
    education: [
      {
        degree: "B.Sc. Eng. (Hons.) in Electrical & Electronic Engineering",
        institution: "University of Peradeniya",
        period: "June 2023 – August 2027 (Expected)",
        gpa: "Current GPA: 3.65 / 4.00",
        highlights: [
          "Academic focus: Embedded Systems, Control Systems, Signal Processing, Power Electronics and Robotics."
        ]
      },
      {
        degree: "G.C.E. Advanced Level — Physical Science",
        institution: "Ananda College, Colombo",
        period: "2013 – 2022",
        gpa: "3 As | Z-score: 2.0306",
        highlights: [
          "Combined Mathematics, Physics and Chemistry."
        ]
      }
    ],
    researchInterests: [
      "Biomedical Signal Processing & Neural Interfaces",
      "Autonomous Robotics & Computer Vision",
      "Embedded Systems & Real-Time Firmware",
      "IoT, Smart Grids & Renewable Energy",
      "Electromagnetic Sensors & PCB Design"
    ]
  },

  // ----------------------------------------------------------------------------
  // 4. TECHNICAL PROJECTS
  // ----------------------------------------------------------------------------
  projects: [
    {
        "id": "project-fpga-soc-nios-ii-jpeg-encoder",
        "title": "FPGA SoC Design · Nios II Processor and JPEG Encoder",
        "cardTitle": "FPGA SoC — Nios II & JPEG Encoder",
        "category": "FPGA SoC Design & Embedded Systems",
        "cardCategory": "FPGA SOC · QUARTUS II · QSYS",
        "filterCategories": ["FPGA", "Embedded Systems"],
        "badge": "Ongoing",
        "cardBadge": "ONGOING",
        "isOngoing": false,
        "cardCta": "Explore Project",
        "projectType": "FPGA SoC Lab Project",
        "status": "Ongoing — Part 1 Completed",
        "duration": "",
        "featured": true,
        "customPageUrl": "projects/fpga-soc-nios2/index.html",
        "summary": "CO503 SoC design lab on an Altera DE2-115 (Cyclone IV E) using Quartus II 13.1, Qsys, and Nios II SBT. Part 1 (Nios II/s LED counter SoC with 256 KB on-chip RAM, 2,676 LEs) is complete; Part 2 (JPEG image encoder using onboard SDRAM and PLL) is ongoing.",
        "cardSummary": "Part 1 (Nios II/s LED counter SoC on Altera DE2-115 using Quartus II 13.1 & Qsys) is complete. Part 2 (JPEG encoder with SDRAM & PLL) is ongoing.",
        "cardHighlights": "DE2-115 · Quartus II · Qsys · Nios II/s · 2,676 LEs",
        "image": "assets/images/projects/fpga-soc-nios2/de2-115-board.jpg",
        "imageFit": "contain",
        "imagePosition": "center center",
        "images": [
            "assets/images/projects/fpga-soc-nios2/de2-115-board.jpg",
            "assets/images/projects/fpga-soc-nios2/de2-115-block-diagram.jpg",
            "assets/images/projects/fpga-soc-nios2/de2-115-board-bottom.jpg"
        ],
        "tags": ["FPGA", "Nios II", "Qsys", "Quartus II", "DE2-115"],
        "technologies": ["Altera DE2-115", "Quartus II 13.1", "Qsys", "Nios II/s", "SDRAM"],
        "projectUrl": "",
        "githubUrl": "https://github.com/SSW6421/de2-115-nios2-soc-design",
        "demoUrl": "",
        "documentationUrl": "",
        "linkedinUrl": ""
    },
    {
        "id": "project-emg-prosthetic-hand",
        "title": "sEMG-Based Prosthetic Hand Control System",
        "cardTitle": "sEMG-Based Prosthetic Hand Control System",
        "category": "Biomedical Engineering & Robotics",
        "cardCategory": "BIOMEDICAL · ROBOTICS",
        "filterCategories": ["Embedded Systems", "Robotics", "Signal Processing"],
        "badge": "",
        "cardBadge": "FINAL YEAR PROJECT",
        "projectType": "Final Year Research Project",
        "status": "Ongoing – Phase 1",
        "duration": "",
        "featured": true,
        "customPageUrl": "",
        "summary": "Turning human muscle signals into meaningful hand movements through biomedical signal processing, machine learning, and embedded intelligence.",
        "cardSummary": "Translating surface EMG muscle signals into intuitive prosthetic control via DSP and ML.",
        "cardHighlights": "sEMG · Biomedical DSP · Embedded Systems",
        "image": "assets/images/projects/1_EMG Prosthetic Hand/1.jpeg",
        "cardImage": "assets/images/projects/1_EMG Prosthetic Hand/4.jpeg",
        "imageFit": "cover",
        "imagePosition": "center center",
        "images": [
            "assets/images/projects/1_EMG Prosthetic Hand/1.jpeg",
            "assets/images/projects/1_EMG Prosthetic Hand/2.jpeg",
            "assets/images/projects/1_EMG Prosthetic Hand/3.jpeg",
            "assets/images/projects/1_EMG Prosthetic Hand/4.jpeg"
        ],
        "tags": [
            "sEMG",
            "Analog Electronics",
            "Biomedical DSP",
            "Machine Learning",
            "Robotics"
        ],
        "technologies": [
            "Biomedical Signal Processing",
            "Analog Circuit Design",
            "sEMG",
            "Digital Signal Processing",
            "Machine Learning",
            "Embedded Systems",
            "Assistive Robotics"
        ],
        "projectUrl": "https://sites.google.com/view/sithumvitharana-fyp/",
        "githubUrl": "",
        "demoUrl": "",
        "documentationUrl": "",
        "linkedinUrl": "",
        "fullDetails": {
            "overview": "An ongoing final-year research project focused on developing an intelligent prosthetic hand control system using surface electromyography (sEMG).\n\nThe project explores how electrical signals generated by human muscles can be acquired, processed, and interpreted to enable natural and intuitive control of a prosthetic hand.",
            "technicalApproach": "The system combines a custom-designed analog front-end for muscle signal acquisition with digital signal processing and machine learning for hand gesture recognition. The recognized gestures are intended to drive a prosthetic hand through an embedded control system, connecting biological signals with robotic movements.",
            "keyFocusAreas": [
                "Multi-channel surface EMG signal acquisition.",
                "Custom analog front-end design and development.",
                "Low-noise biosignal amplification and filtering.",
                "EMG feature extraction and gesture classification.",
                "Machine learning-based gesture recognition.",
                "Real-time embedded control and hardware integration."
            ],
            "keyFeatures": [],
            "myContributions": "",
            "designAndDevelopment": "",
            "designAndManufacturing": "",
            "challengesAndSolutions": "",
            "resultsAndOutcomes": "",
            "achievements": "",
            "currentProgress": "",
            "futureDevelopment": "",
            "problemStatement": "",
            "architecture": ""
        }
    },
    {
        "id": "project-node-1-smart-intelligent-power-socket",
        "title": "NODE 1 – Smart & Intelligent Power Socket",
        "cardTitle": "NODE 1 — Smart Power Socket",
        "category": "IoT & Smart Consumer Electronics",
        "cardCategory": "IoT · CONSUMER ELECTRONICS",
        "filterCategories": ["IoT", "Embedded Systems", "Electronics"],
        "badge": "",
        "cardBadge": "PRODUCT DESIGN",
        "projectType": "Hardware Product Development",
        "status": "",
        "duration": "",
        "featured": true,
        "customPageUrl": "projects/node-1/index.html",
        "summary": "An intelligent IoT-enabled power socket combining remote appliance control, smart scheduling, power interruption detection and weather-based alerts.",
        "cardSummary": "Smart connected socket with remote switching, automated schedules, and power-cut detection.",
        "cardHighlights": "ESP32 · PCB Design · Smart Home",
        "image": "assets/images/projects/2_NODE 1 – Smart & Intelligent Power Socket/1.jpeg",
        "imageFit": "contain",
        "imagePosition": "center center",
        "images": [
            "assets/images/projects/2_NODE 1 – Smart & Intelligent Power Socket/1.jpeg",
            "assets/images/projects/2_NODE 1 – Smart & Intelligent Power Socket/2.jpeg",
            "assets/images/projects/2_NODE 1 – Smart & Intelligent Power Socket/3.jpeg",
            "assets/images/projects/2_NODE 1 – Smart & Intelligent Power Socket/4.jpg",
            "assets/images/projects/2_NODE 1 – Smart & Intelligent Power Socket/5.jpg",
            "assets/images/projects/2_NODE 1 – Smart & Intelligent Power Socket/6.jpeg"
        ],
        "tags": [
            "ESP32",
            "IoT",
            "PCB Design",
            "Smart Home",
            "Automation"
        ],
        "technologies": [
            "ESP32-C3",
            "Embedded C++ (PlatformIO)",
            "Custom PCB Design (EasyEDA)",
            "React & Vite",
            "MQTT (TLS / HiveMQ)",
            "Firebase RTDB & Auth",
            "WeatherAPI",
            "Mechanical CAD"
        ],
        "team": [
            "Nodamic Engineering Team"
        ],
        "projectUrl": "https://nodamic.com/",
        "githubUrl": "https://github.com/its-thakshila/nodamic-smart-power-socket",
        "demoUrl": "",
        "documentationUrl": "",
        "linkedinUrl": "",
        "fullDetails": {
            "overview": "NODE 1 is designed to make ordinary electrical appliances smarter and more controllable. Combining custom embedded hardware built around an ESP32-C3 SuperMini, wireless MQTT and Firebase integration, and a responsive web dashboard, it enables remote switching, automated schedules, power-cut logging, and weather-based alerts.\n\nInitially showcased as a V1 prototype at EngEx 2025 (University of Peradeniya), NODE 1 progressed into a custom V2 hardware revision featuring a two-layer PCB with an integrated central socket cutout, glossy laser-etched acrylic faceplate, and compact enclosure.",
            "technicalApproach": "Built around an ESP32-C3 embedded controller with isolated 5 V AC-DC conversion, relay switching, mains-sense monitoring, and battery-backed continuity support, NODE 1 communicates over TLS-secured MQTT and Firebase Realtime Database with a React and Vite web application.",
            "keyFocusAreas": [],
            "keyFeatures": [
                "Remote appliance switching via the Nodamic web dashboard.",
                "Automated daily and one-shot schedules stored locally in NVS.",
                "Power interruption detection and durable offline/online outage logging.",
                "Local weather hazard alerts powered by WeatherAPI.",
                "Compact custom PCB with central cutout around the socket housing.",
                "Plug-and-play Wi-Fi provisioning via captive portal."
            ],
            "myContributions": "",
            "designAndDevelopment": "",
            "designAndManufacturing": "",
            "challengesAndSolutions": "",
            "resultsAndOutcomes": "",
            "achievements": "",
            "currentProgress": "",
            "futureDevelopment": "",
            "problemStatement": "",
            "architecture": ""
        }
    },
    {
        "id": "project-bottlemate-v2-0",
        "title": "BottleMate V2.0 – Smart Hydration Base & Android App",
        "cardTitle": "BottleMate V2.0 — Smart Hydration",
        "category": "Embedded Systems & Product Development",
        "cardCategory": "ELECTRONIC PRODUCT DESIGN",
        "filterCategories": ["Embedded Systems", "IoT", "Electronics"],
        "badge": "V2.0",
        "cardBadge": "VERSION 2.0",
        "projectType": "",
        "status": "",
        "duration": "",
        "featured": true,
        "customPageUrl": "projects/bottlemate-v2/index.html",
        "summary": "A connected hydration base that tracks actual water intake, adapts reminders and synchronises with an Android companion app.",
        "cardSummary": "Connected hydration base tracking real water intake with adaptive alerts and Android sync.",
        "cardHighlights": "Custom PCB · ESP32-C3 · Android Integration",
        "image": "projects/bottlemate-v2/1.jpg",
        "imageFit": "cover",
        "imagePosition": "center 52%",
        "images": [
            "projects/bottlemate-v2/1.jpg"
        ],
        "tags": [
            "ESP32-C3",
            "PCB Design",
            "Embedded Systems",
            "IoT",
            "Product Development"
        ],
        "technologies": [],
        "projectUrl": "https://bottlemate.github.io/",
        "githubUrl": "https://github.com/SSW6421/bottlemate-v2",
        "demoUrl": "",
        "documentationUrl": "",
        "linkedinUrl": "",
        "fullDetails": {
            "overview": "",
            "technicalApproach": "",
            "keyFocusAreas": [],
            "keyFeatures": [],
            "myContributions": "",
            "designAndDevelopment": "",
            "designAndManufacturing": "",
            "challengesAndSolutions": "",
            "resultsAndOutcomes": "",
            "achievements": "",
            "currentProgress": "",
            "futureDevelopment": "",
            "problemStatement": "",
            "architecture": ""
        }
    },
    {
        "id": "project-bjt-long-tail-pair-differential-amplifier",
        "title": "BJT Long-Tail Pair – Differential Amplifier Design",
        "cardTitle": "BJT Long-Tail Pair — Differential Amplifier",
        "category": "Analogue Electronics & Circuit Design",
        "cardCategory": "ANALOG ELECTRONICS · PCB DESIGN",
        "filterCategories": ["Electronics"],
        "badge": "",
        "projectType": "Electronic Circuit Design Project",
        "status": "",
        "duration": "",
        "featured": true,
        "customPageUrl": "",
        "summary": "Design, QUCS simulation and KiCad PCB development of a BJT-based differential amplifier, exploring differential gain, common-mode rejection and frequency response.",
        "cardSummary": "Differential amplifier design, QUCS simulation, and 2-layer KiCad PCB build for CMRR testing.",
        "cardHighlights": "BJT · Analog Design · KiCad PCB",
        "image": "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/1.jpg",
        "imageFit": "contain",
        "imagePosition": "center center",
        "images": [
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/1.jpg",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/2.jpg",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/3.jpg",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/4.jpg",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/5.jpg",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/6.jpg",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/7.jpg",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/8.jpg",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/9.jpg",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/10.jpg",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/11.jpg"
        ],
        "tags": [
            "BJT",
            "Analogue Electronics",
            "Circuit Design",
            "QUCS",
            "PCB Design"
        ],
        "technologies": [
            "BJT",
            "Analogue Electronics",
            "Differential Amplifiers",
            "Circuit Simulation",
            "QUCS",
            "KiCad",
            "PCB Design",
            "Frequency Response Analysis"
        ],
        "imageCaptions": {
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/1.jpg": "KiCad schematic and 2-layer 3D PCB visualisation for the BJT Long-Tail Pair",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/2.jpg": "Complete KiCad circuit schematic using dual SSM2212 matched NPN pairs",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/3.jpg": "Simulated DC transfer characteristic (Vod vs Vin, −0.2 V to +0.2 V, ±10 mV markers)",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/4.jpg": "Time-domain 200 Hz 10 mV differential input (top) and amplified output waveform (bottom)",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/5.jpg": "Differential gain frequency response (1 Hz – 100 MHz, 18.71 dB midband)",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/6.jpg": "Common-mode output voltage (linear, left) and common-mode gain in dB (log, right)",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/7.jpg": "Simulated CMRR vs frequency across 1 Hz – 100 MHz (184.95 dB to 22.87 dB)",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/8.jpg": "Extended 1 Hz – 300 MHz frequency sweep showing −3 dB bandwidth at 102 MHz",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/9.jpg": "KiCad 2-layer PCB layout showing symmetric differential routing and power rails",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/10.jpg": "KiCad 3D PCB render with SOIC-8 footprints (Q1, Q2) and Rc1, Rc2, Rref1",
            "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/11.jpg": "Etched single-sided copper PCB fabricated to solder-ready state"
        },
        "popupLayout": {
            "variant": "expanded",
            "hero": {
                "image": "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/1.jpg",
                "caption": "KiCad circuit schematic (SSM2212) and 2-layer PCB 3D visualisation of the BJT Long-Tail Pair",
                "tagline": "From transistor theory to circuit design.",
                "badges": [
                    "BJT Differential Pair",
                    "QUCS Simulation",
                    "CMRR Analysis",
                    "KiCad PCB Design"
                ],
                "showLinksInHeader": true,
                "highlights": [
                    {
                        "value": "8.56 V/V",
                        "label": "Simulated DC gain (18.7 dB vs 20 dB target)"
                    },
                    {
                        "value": "102 MHz",
                        "label": "Simulated -3 dB bandwidth (300 MHz sweep)"
                    },
                    {
                        "value": "185 → 23 dB",
                        "label": "Simulated CMRR across 1 Hz – 100 MHz"
                    }
                ]
            },
            "sections": [
                {
                    "id": "overview",
                    "eyebrow": "01 / Overview",
                    "title": "Designing for Differential Amplification",
                    "layout": "split",
                    "fit": "contain",
                    "paragraphs": [
                        "The **BJT long-tail pair** is a foundational analogue building block used in operational amplifiers and differential signal conditioning. This project investigates the design of a balanced differential amplifier meeting defined voltage gain and output swing targets under `±5 V` dual rails.",
                        "Combining **analytical transistor biasing**, **QUCS** time- and frequency-domain simulations, and **KiCad** schematic and PCB layout, the work evaluates DC transfer linearity, `200 Hz` transient amplification, differential/common-mode gain, **CMRR**, and `-3 dB` bandwidth."
                    ],
                    "images": [
                        "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/2.jpg"
                    ]
                },
                {
                    "id": "specs",
                    "eyebrow": "02 / Design Targets",
                    "title": "Design Targets & Biasing",
                    "layout": "specs",
                    "paragraphs": [
                        "Using `Vdc1 = Vdc2 = ±5 V`, thermal voltage `VT = 25 mV`, and target specifications **Av = 10 V/V** (`20 dB`) and **Vs = 1 V**, analytical calculations yield **Itail = 1 mA** (`Ic = 0.5 mA` per transistor, `gm = 0.02 S`), **Rc1 = Rc2 = 500 Ω**, and **Rref = 10 kΩ**."
                    ],
                    "metrics": [
                        {
                            "value": "10 V/V",
                            "label": "Target Voltage Gain (Av)"
                        },
                        {
                            "value": "20 dB",
                            "label": "Target Gain in Decibels"
                        },
                        {
                            "value": "1 V",
                            "label": "Target Undistorted Output Swing"
                        },
                        {
                            "value": "200 Hz",
                            "label": "Transient Test Frequency (10 mV)"
                        }
                    ],
                    "images": []
                },
                {
                    "id": "math",
                    "eyebrow": "03 / Mathematical Foundation",
                    "title": "Understanding the Transfer Characteristic",
                    "layout": "math",
                    "fit": "contain",
                    "paragraphs": [
                        "For an ideal matched BJT differential pair biased by a constant tail current `Itail`, the differential collector current follows the classic **S-shaped hyperbolic tangent** transfer characteristic:",
                        "Here **Vid** is the differential input voltage, **VT** is thermal voltage (`≈ 25 mV`), and **Itail** is tail current (`1 mA`). Small differential inputs around zero produce a nearly linear response (`Vod` markers at `±10 mV` yield `∓0.0856 V`), whereas larger inputs steer nearly all tail current into one transistor (`±0.45 V` saturation)."
                    ],
                    "formula": "Ic1 − Ic2 = Itail × tanh( Vid / (2 · VT) )",
                    "images": [
                        "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/3.jpg"
                    ]
                },
                {
                    "id": "simulation",
                    "eyebrow": "04 / Simulation & Performance Analysis",
                    "title": "Evaluating the Circuit Behaviour",
                    "layout": "gallery",
                    "fit": "contain",
                    "paragraphs": [
                        "All circuit simulations were executed in **QUCS** across DC sweep (`-0.2 V` to `+0.2 V`), transient (`200 Hz`, `10 mV` sinusoidal differential input), AC differential & common-mode sweeps (`1 Hz` to `100 MHz`), and an extended `300 MHz` bandwidth sweep. **CMRR(dB) = Ad(dB) − Acm(dB)** falls smoothly from `184.95 dB` at `1 Hz` to `22.87 dB` at `100 MHz` as tail parasitic capacitance reduces tail impedance at high frequencies."
                    ],
                    "images": [
                        "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/4.jpg",
                        "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/5.jpg",
                        "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/6.jpg",
                        "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/7.jpg",
                        "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/8.jpg"
                    ]
                },
                {
                    "id": "results",
                    "eyebrow": "05 / Design Results",
                    "title": "Performance at a Glance",
                    "layout": "specs",
                    "paragraphs": [
                        "Comparison between analytical design targets and **QUCS** simulation results. Note that an etched single-sided PCB was fabricated, but physical bench measurements could not be completed due to unavailability of the **SSM2212** IC in the laboratory."
                    ],
                    "table": {
                        "columns": [
                            "Parameter",
                            "Design Target",
                            "QUCS Simulated Result"
                        ],
                        "rows": [
                            [
                                "DC Voltage Gain (Av)",
                                "10 V/V (20 dB)",
                                "8.56 V/V (≈ 18.7 dB)"
                            ],
                            [
                                "Max Undistorted Output Swing",
                                "1.0 V",
                                "0.9 V (+0.45 V to −0.45 V)"
                            ],
                            [
                                "Differential Gain (1 Hz – 1 MHz)",
                                "20 dB",
                                "18.71 dB (15.61 dB @ 100 MHz)"
                            ],
                            [
                                "Common-Mode Gain (1 Hz → 100 MHz)",
                                "Low",
                                "−166.24 dB → −7.26 dB"
                            ],
                            [
                                "CMRR (1 Hz → 100 MHz)",
                                "High",
                                "184.95 dB → 22.87 dB"
                            ],
                            [
                                "−3 dB Bandwidth (300 MHz sweep)",
                                "Wideband",
                                "102 MHz"
                            ]
                        ]
                    },
                    "images": []
                },
                {
                    "id": "pcb",
                    "eyebrow": "06 / PCB Design & Fabrication",
                    "title": "From Schematic to PCB",
                    "layout": "gallery",
                    "fit": "contain",
                    "paragraphs": [
                        "The differential pair (`Q1`), current-mirror tail (`Q2`, **SSM2212** SOIC-8), and `Rc1`, `Rc2`, `Rref1` load/reference resistors were captured and routed symmetrically in **KiCad (10.0.4)**. A single-sided copper-clad PCB was etched to solder-ready state, awaiting **SSM2212** IC availability for final population and hardware testing."
                    ],
                    "images": [
                        "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/9.jpg",
                        "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/10.jpg",
                        "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/11.jpg"
                    ]
                },
                {
                    "id": "highlights",
                    "eyebrow": "07 / Key Highlights",
                    "title": "Summary of Engineering Work",
                    "layout": "highlights",
                    "items": [
                        "Matched **SSM2212** BJT differential pair and current-mirror tail design (`±5 V` supply).",
                        "Analytical DC biasing and gain/swing derivations (`Itail = 1 mA`, `Rc = 500 Ω`, `Rref = 10 kΩ`).",
                        "QUCS **DC transfer** (`8.56 V/V`, `0.9 V` swing) and **200 Hz transient** verification.",
                        "Wideband **1 Hz–100 MHz** differential and common-mode AC analysis.",
                        "Point-by-point **CMRR** (`184.95 dB → 22.87 dB`) and `102 MHz` **−3 dB bandwidth** extraction.",
                        "**KiCad 10** schematic, 2-layer PCB layout, 3D model, and etched solder-ready board."
                    ],
                    "images": []
                }
            ],
            "captions": {
                "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/1.jpg": "KiCad schematic and 2-layer 3D PCB visualisation for the BJT Long-Tail Pair",
                "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/2.jpg": "Complete KiCad circuit schematic using dual SSM2212 matched NPN pairs",
                "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/3.jpg": "Simulated DC transfer characteristic (Vod vs Vin, −0.2 V to +0.2 V, ±10 mV markers)",
                "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/4.jpg": "Time-domain 200 Hz 10 mV differential input (top) and amplified output waveform (bottom)",
                "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/5.jpg": "Differential gain frequency response (1 Hz – 100 MHz, 18.71 dB midband)",
                "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/6.jpg": "Common-mode output voltage (linear, left) and common-mode gain in dB (log, right)",
                "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/7.jpg": "Simulated CMRR vs frequency across 1 Hz – 100 MHz (184.95 dB to 22.87 dB)",
                "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/8.jpg": "Extended 1 Hz – 300 MHz frequency sweep showing −3 dB bandwidth at 102 MHz",
                "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/9.jpg": "KiCad 2-layer PCB layout showing symmetric differential routing and power rails",
                "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/10.jpg": "KiCad 3D PCB render with SOIC-8 footprints (Q1, Q2) and Rc1, Rc2, Rref1",
                "assets/images/projects/4_BJT Long-Tail Pair Differential Amplifier/11.jpg": "Etched single-sided copper PCB fabricated to solder-ready state"
            },
            "footer": {
                "showTechnologies": true,
                "showTeam": false,
                "showProjectLinksWhenProvided": true,
                "ctaTitle": "Explore the Complete Project",
                "ctaText": "Explore the complete circuit design, theoretical derivations, QUCS simulation files, KiCad project files and full EE403 report on GitHub."
            },
            "presentation": {
                "maxWidth": 1100,
                "maxViewportHeight": "90vh"
            }
        },
        "projectUrl": "",
        "githubUrl": "https://github.com/SSW6421/bjt-long-tail-pair",
        "demoUrl": "",
        "documentationUrl": "",
        "linkedinUrl": "",
        "fullDetails": {
            "overview": "The BJT long-tail pair is a core analogue building block used in operational amplifiers and differential signal processing stages. This project designs a balanced differential amplifier using matched **SSM2212** dual NPN transistor pairs (`±5 V` rails), combining theoretical biasing calculations, **QUCS** DC/AC/transient simulations, and a **KiCad** two-layer PCB layout with an etched copper prototype.",
            "technicalApproach": "A matched `SSM2212` current-mirror tail supplies `Itail = 1 mA` (`Ic = 0.5 mA` per branch, `Rref = 10 kΩ`) into matched `Rc = 500 Ω` collector loads for a target voltage gain of `10 V/V` (`20 dB`) and `1 V` maximum undistorted swing. Circuit behaviour was verified in QUCS across DC sweep, `200 Hz` transient waveforms, `1 Hz–100 MHz` differential/common-mode sweeps, and a `300 MHz` bandwidth sweep, then laid out in KiCad (`10.0.4`).",
            "keyFocusAreas": [],
            "keyFeatures": [
                "Matched SSM2212 dual NPN differential pair and current-mirror tail source.",
                "Theoretical DC biasing and gain derivation for Av = 10 (20 dB) and Vs = 1 V targets.",
                "QUCS DC transfer, 200 Hz transient, and 1 Hz–300 MHz AC frequency simulations.",
                "Point-by-point CMRR evaluation across 1 Hz–100 MHz (≈ 185 dB to ≈ 23 dB).",
                "KiCad schematic capture, 2-layer PCB routing, 3D model, and etched copper board."
            ],
            "myContributions": "",
            "designAndDevelopment": "",
            "designAndManufacturing": "",
            "challengesAndSolutions": "",
            "resultsAndOutcomes": "",
            "achievements": "",
            "currentProgress": "",
            "futureDevelopment": "",
            "problemStatement": "",
            "architecture": ""
        }
    },
    {
        "id": "project-autonomous-underwater-vehicle-auv-team-yathra",
        "title": "Team Yathra — Autonomous Underwater Vehicle",
        "cardTitle": "Team Yathra — Autonomous Underwater Vehicle",
        "category": "Autonomous Robotics & Marine Systems",
        "cardCategory": "ROBOTICS · AUTONOMOUS SYSTEMS",
        "filterCategories": ["Robotics", "Embedded Systems"],
        "badge": "",
        "projectType": "International Robotics Competition",
        "status": "",
        "duration": "Oct 2024 – Apr 2025",
        "featured": true,
        "customPageUrl": "projects/team-yathra-auv/index.html",
        "cardCta": "View Project",
        "summary": "An autonomous underwater robotic vehicle developed for intelligent navigation and mission-based operations in underwater environments.",
        "cardSummary": "An underwater robot built by the University of Peradeniya team under a tight budget and schedule. Joint 5th at SAUVC 2025.",
        "cardHighlights": "Robotics · Computer Vision · Control Systems",
        "image": "assets/images/projects/5_Autonomous Underwater Vehicle (AUV) – Team Yathra/7.jpg",
        "imageFit": "cover",
        "imagePosition": "center 60%",
        "images": [
            "assets/images/projects/5_Autonomous Underwater Vehicle (AUV) – Team Yathra/7.jpg",
            "assets/images/projects/5_Autonomous Underwater Vehicle (AUV) – Team Yathra/1.jpg",
            "assets/images/projects/5_Autonomous Underwater Vehicle (AUV) – Team Yathra/8.jpg",
            "assets/images/projects/5_Autonomous Underwater Vehicle (AUV) – Team Yathra/5.jpg",
            "assets/images/projects/5_Autonomous Underwater Vehicle (AUV) – Team Yathra/9.jpg",
            "assets/images/projects/5_Autonomous Underwater Vehicle (AUV) – Team Yathra/11.jpg",
            "assets/images/projects/5_Autonomous Underwater Vehicle (AUV) – Team Yathra/4.jpg",
            "assets/images/projects/5_Autonomous Underwater Vehicle (AUV) – Team Yathra/6.jpg",
            "assets/images/projects/5_Autonomous Underwater Vehicle (AUV) – Team Yathra/13.jpg",
            "assets/images/projects/5_Autonomous Underwater Vehicle (AUV) – Team Yathra/14.jpg",
            "assets/images/projects/5_Autonomous Underwater Vehicle (AUV) – Team Yathra/12.jpg",
            "assets/images/projects/5_Autonomous Underwater Vehicle (AUV) – Team Yathra/2.jpg",
            "assets/images/projects/5_Autonomous Underwater Vehicle (AUV) – Team Yathra/3.jpg",
            "assets/images/projects/5_Autonomous Underwater Vehicle (AUV) – Team Yathra/10.jpg"
        ],
        "tags": [
            "Robotics",
            "Autonomous Systems",
            "Computer Vision",
            "Embedded Systems",
            "Control Systems"
        ],
        "technologies": [
            "Autonomous Robotics",
            "Embedded Systems",
            "Computer Vision",
            "Control Systems",
            "Sensor Integration",
            "Mechanical Design",
            "Mission Planning"
        ],
        "team": [
            "Team Yathra – University of Peradeniya"
        ],
        "projectUrl": "",
        "githubUrl": "https://github.com/SSW6421/sauvc-auv-team-yathra",
        "demoUrl": "",
        "documentationUrl": "",
        "linkedinUrl": "",
        "fullDetails": {
            "overview": "Developed by Team Yathra to represent the University of Peradeniya at the Singapore Autonomous Underwater Vehicle Challenge (SAUVC) 2025, this project focused on designing and building an autonomous underwater vehicle from scratch.\n\nThe project brought together mechanical design, electronics, embedded systems, and autonomous control to address the challenges of underwater robotics.",
            "technicalApproach": "The vehicle integrates a custom mechanical structure, onboard electronics, sensor systems, and embedded control for autonomous underwater navigation.\n\nComputer vision, control algorithms, and mission-planning logic work together to enable the vehicle to perceive its surroundings, navigate underwater environments, and execute predefined tasks without manual intervention.",
            "keyFocusAreas": [],
            "keyFeatures": [
                "Autonomous underwater navigation.",
                "Vision-based object detection and navigation.",
                "Embedded control and sensor integration.",
                "Automated mission planning and execution.",
                "Custom mechanical and waterproof enclosure design.",
                "Multidisciplinary hardware and software integration."
            ],
            "myContributions": "",
            "designAndDevelopment": "",
            "designAndManufacturing": "",
            "challengesAndSolutions": "",
            "resultsAndOutcomes": "",
            "achievements": "Secured 5th Place at the Singapore Autonomous Underwater Vehicle Challenge (SAUVC) 2025, representing the University of Peradeniya on an international stage.",
            "currentProgress": "",
            "futureDevelopment": "",
            "problemStatement": "",
            "architecture": ""
        }
    },
    {
        "id": "project-sobel-filter-verilog-edge-detection",
        "title": "Sobel Filter – Verilog-Based Image Edge Detection",
        "cardTitle": "Sobel Filter — Verilog Edge Detection",
        "category": "Digital Systems & FPGA Design",
        "cardCategory": "DIGITAL SYSTEM DESIGN · FPGA",
        "filterCategories": ["FPGA", "Signal Processing"],
        "badge": "",
        "projectType": "Digital Hardware Design Project",
        "status": "",
        "duration": "",
        "featured": true,
        "customPageUrl": "",
        "summary": "A Verilog-based implementation of the Sobel edge detection operator, progressing from automated Xilinx Vivado behavioural simulation to real-time split-screen VGA output on a Basys 3 FPGA.",
        "cardSummary": "Real-time Verilog Sobel edge detection pipeline driving split-screen VGA on a Basys 3 FPGA.",
        "cardHighlights": "Verilog · FPGA · Image Processing",
        "image": "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/1.jpg",
        "imageFit": "contain",
        "imagePosition": "center center",
        "images": [
            "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/1.jpg",
            "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/2_input_256.jpg",
            "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/2.jpg",
            "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/3.jpg",
            "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/4.jpg",
            "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/5.jpg"
        ],
        "tags": [
            "Verilog",
            "Digital Design",
            "Image Processing",
            "RTL Design"
        ],
        "technologies": [
            "Verilog HDL",
            "Xilinx Vivado 2019.2",
            "Basys 3 (Artix-7 FPGA)",
            "RTL Design",
            "Digital Image Processing",
            "Sobel Operator",
            "VGA Timing (640×480 @ 60Hz)",
            "Python (OpenCV",
            "NumPy",
            "Matplotlib)"
        ],
        "imageCaptions": {
            "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/1.jpg": "Side-by-side comparison: Original 256×256 input vs. Verilog Sobel simulation output",
            "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/2.jpg": "Milestone 1 original test image (test_image.jpg, 736×1308 before 256×256 rescaling)",
            "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/3.jpg": "Milestone 1 Verilog behavioural simulation output (output_image.jpg, 256×256)",
            "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/4.jpg": "Milestone 2 source image (input_image.png, 240×320 / 320×480 BRAM target)",
            "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/5.jpg": "Physical Basys 3 FPGA VGA split-screen output: live original (left) vs. Sobel edges (right)"
        },
        "popupLayout": {
            "variant": "expanded",
            "hero": {
                "image": "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/1.jpg",
                "caption": "Milestone 1 Vivado simulation: Original 256×256 input (left) vs. Verilog Sobel output (right)",
                "tagline": "From pixels to hardware.",
                "badges": [
                    "Verilog HDL",
                    "Xilinx Vivado 2019.2",
                    "Basys 3 Artix-7 FPGA",
                    "VGA 640×480 @ 60Hz"
                ],
                "showLinksInHeader": true,
                "highlights": [
                    {
                        "value": "3 × 3",
                        "label": "Multiplier-free Sobel kernels (<< 1)"
                    },
                    {
                        "value": "256² & 320×480",
                        "label": "M1 simulation & M2 FPGA BRAM resolution"
                    },
                    {
                        "value": "25 MHz",
                        "label": "Live split-screen VGA pixel clock"
                    }
                ]
            },
            "sections": [
                {
                    "id": "overview",
                    "eyebrow": "01 / Overview",
                    "title": "From Image Processing to Digital Hardware",
                    "layout": "split",
                    "paragraphs": [
                        "This project explores **digital image edge detection** in **Verilog HDL**, translating the mathematical **Sobel convolution operator** into synthesizable RTL logic and validating it across both **behavioural simulation** and **physical FPGA hardware**.",
                        "Developed in two milestones, **Milestone 1** automates image-to-hex conversion, headless **Xilinx Vivado** simulation, and output reconstruction on `256 × 256` images, while **Milestone 2** deploys a pipelined streaming architecture on a **Digilent Basys 3 (Artix-7)** board driving a live `640 × 480` split-screen **VGA** monitor."
                    ],
                    "images": [
                        "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/5.jpg"
                    ]
                },
                {
                    "id": "results",
                    "eyebrow": "02 / Visual Results",
                    "title": "See the Difference",
                    "layout": "comparison",
                    "paragraphs": [
                        "Both **behavioural simulation** (Milestone 1) and **on-board FPGA execution** (Milestone 2) produce sharp structural edges while preserving clean boundaries without ghosting. Drag the interactive slider below to compare the `256 × 256` input against the **Verilog Sobel output**, or inspect the full Milestone 1 & Milestone 2 results."
                    ],
                    "comparison": {
                        "before": "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/2_input_256.jpg",
                        "after": "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/3.jpg",
                        "beforeLabel": "Original Input (256 × 256)",
                        "afterLabel": "Verilog Sobel Output (|Gx| + |Gy|)",
                        "meta": "Milestone 1 • Vivado Behavioural Simulation • 8-bit Grayscale (0–255)"
                    },
                    "images": [
                        "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/2.jpg",
                        "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/3.jpg",
                        "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/4.jpg",
                        "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/5.jpg"
                    ]
                },
                {
                    "id": "sobel-math",
                    "eyebrow": "03 / The Sobel Operator",
                    "title": "The Mathematics Behind Edge Detection",
                    "layout": "matrices",
                    "paragraphs": [
                        "The **Sobel operator** estimates horizontal (**Gx**) and vertical (**Gy**) intensity gradients across a `3 × 3` pixel neighbourhood. Both `sobel_calc.v` modules use the exact standard signed kernels shown below, replacing multiplication by `2` with a hardware bit-shift (`<< 1`).",
                        "Instead of computing the costly Euclidean square root **G = √(Gx² + Gy²)**, the Verilog core implements the hardware-friendly **Manhattan magnitude approximation** **G ≈ |Gx| + |Gy|** clamped to **8'd255** (`8'hFF`), preserving sharp edges with minimal LUT overhead."
                    ],
                    "kernels": [
                        {
                            "name": "Horizontal Kernel (Gx)",
                            "rows": [
                                [
                                    -1,
                                    0,
                                    1
                                ],
                                [
                                    -2,
                                    0,
                                    2
                                ],
                                [
                                    -1,
                                    0,
                                    1
                                ]
                            ],
                            "equation": "Gx = (p13 + 2·p23 + p33) − (p11 + 2·p21 + p31)"
                        },
                        {
                            "name": "Vertical Kernel (Gy)",
                            "rows": [
                                [
                                    -1,
                                    -2,
                                    -1
                                ],
                                [
                                    0,
                                    0,
                                    0
                                ],
                                [
                                    1,
                                    2,
                                    1
                                ]
                            ],
                            "equation": "Gy = (p31 + 2·p32 + p33) − (p11 + 2·p12 + p13)"
                        }
                    ],
                    "magnitudeFormula": {
                        "theory": "G = √(Gx² + Gy²)",
                        "hardware": "G ≈ |Gx| + |Gy|  (clamped to 255)"
                    },
                    "images": []
                },
                {
                    "id": "architecture",
                    "eyebrow": "04 / Hardware Architecture",
                    "title": "Inside the Digital Design",
                    "layout": "architecture",
                    "paragraphs": [
                        "In **Milestone 2** (`top_sobel_display.v`), a `100 MHz` board clock is divided to a `25 MHz` **VGA pixel clock**. Because the Basys 3 provides `225 KB` of Block RAM (less than the `307.2 KB` required for a full `640 × 480` 8-bit frame), the input image is stored at `320 × 480` (`153.6 KB`) in `image_rom.v` using `(* rom_style = \"block\" *)` and `$readmemh`.",
                        "Streaming pixels enter `pixel_window.v` (two `320`-pixel shift rows forming the `3 × 3` window) and pass through the 4-stage pipelined `sobel_calc.v`. An `output_row_buffer.v` (`(* ram_style = \"distributed\" *)`) absorbs the **5-cycle pipeline delay** (`pixel_x >= 5`) so the left `320 px` displays the live original image and the right `320 px` displays the Sobel edge map."
                    ],
                    "flow": [
                        {
                            "title": "Image ROM",
                            "detail": "320×480 8-bit BRAM via $readmemh",
                            "module": "image_rom.v"
                        },
                        {
                            "title": "3×3 Sliding Window",
                            "detail": "2-row shift buffer (p11–p33)",
                            "module": "pixel_window.v"
                        },
                        {
                            "title": "Pipelined Sobel Core",
                            "detail": "4-cycle Gx/Gy & |Gx|+|Gy|",
                            "module": "sobel_calc.v"
                        },
                        {
                            "title": "Split-Screen VGA",
                            "detail": "Row buffer sync @ 640×480 60Hz",
                            "module": "vga_controller.v"
                        }
                    ],
                    "images": []
                },
                {
                    "id": "verification",
                    "eyebrow": "05 / Simulation & FPGA Deployment",
                    "title": "Validating the Implementation",
                    "layout": "steps",
                    "paragraphs": [
                        "**Milestone 1** validates the combinational Sobel core (`milestone-1/src/sobel_calc.v`) through `tb_sobel.v` in **Xilinx Vivado 2019.2** (`-mode batch` via `run_sim.tcl` and `FULL_AUTO.bat`). Border pixels (`r == 0 || r == 255 || c == 0 || c == 255`) are zero-padded (`00`) while interior `3 × 3` windows write `output_image.hex`, reconstructed to `output_image.jpg` via Python OpenCV.",
                        "**Milestone 2** synthesizes and programs the complete streaming pipeline onto a **Basys 3 Artix-7 FPGA** (`Basys3_Master.xdc`: `clk_100MHz` on `W5`, `btnC` reset on `U18`, 12-bit VGA RGB + `h_sync`/`v_sync`), producing a distortion-free `640 × 480 @ 60 Hz` live split-screen display."
                    ],
                    "steps": [
                        {
                            "title": "Image → HEX",
                            "detail": "Python OpenCV resizes to 256² (M1) or center-crops 320×480 (M2) into 8-bit hex."
                        },
                        {
                            "title": "Vivado Simulation",
                            "detail": "tb_sobel.v streams 65,536 windows in batch TCL mode and writes output_image.hex."
                        },
                        {
                            "title": "HEX → Image",
                            "detail": "generate_image.py & show_results.py reconstruct output_image.jpg for inspection."
                        },
                        {
                            "title": "Basys 3 VGA",
                            "detail": "Synthesised bitstream drives live 640×480 @ 60Hz split-screen on a physical monitor."
                        }
                    ],
                    "images": []
                },
                {
                    "id": "highlights",
                    "eyebrow": "06 / Key Highlights",
                    "title": "What This Project Demonstrates",
                    "layout": "highlights",
                    "items": [
                        "Translating 2D **Sobel convolution** into multiplier-free **Verilog RTL** using bit-shifts.",
                        "Implementing **Manhattan magnitude approximation** (`|Gx| + |Gy|`) with 8-bit saturation.",
                        "Automated **Xilinx Vivado** headless batch simulation (`TCL` + `Python` OpenCV pipeline).",
                        "Pure Verilog `$readmemh` **Block RAM** inference (`153.6 KB`) within Basys 3 `225 KB` limits.",
                        "Synchronous **3 × 3 sliding window** and **distributed RAM row buffer** for 5-cycle alignment.",
                        "Physical **Basys 3 Artix-7 FPGA** deployment driving real-time **640 × 480 @ 60 Hz VGA**."
                    ],
                    "images": []
                }
            ],
            "captions": {
                "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/1.jpg": "Side-by-side comparison: Original 256×256 input vs. Verilog Sobel simulation output",
                "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/2.jpg": "Milestone 1 original test image (test_image.jpg, 736×1308 before 256×256 rescaling)",
                "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/3.jpg": "Milestone 1 Verilog behavioural simulation output (output_image.jpg, 256×256)",
                "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/4.jpg": "Milestone 2 source image (input_image.png, 240×320 / 320×480 BRAM target)",
                "assets/images/projects/6_Sobel Filter – Verilog Edge Detection/5.jpg": "Physical Basys 3 FPGA VGA split-screen output: live original (left) vs. Sobel edges (right)"
            },
            "footer": {
                "showTechnologies": true,
                "showTeam": false,
                "showProjectLinksWhenProvided": true,
                "ctaTitle": "Explore the Complete Project",
                "ctaText": "Explore the complete implementation, Verilog source code, Python scripts, Vivado batch pipeline and Milestone 2 report on GitHub."
            },
            "presentation": {
                "maxWidth": 1100,
                "maxViewportHeight": "90vh"
            }
        },
        "projectUrl": "",
        "githubUrl": "https://github.com/SSW6421/sobel-filter-verilog",
        "demoUrl": "",
        "documentationUrl": "",
        "linkedinUrl": "",
        "fullDetails": {
            "overview": "This project translates the Sobel edge detection operator into synthesizable Verilog HDL across two milestones: a **behavioural simulation pipeline** verified in Xilinx Vivado (`256 × 256` greyscale images via Python hex conversion) and a **real-time Basys 3 Artix-7 FPGA deployment** streaming a `640 × 480 @ 60 Hz` split-screen VGA display from Block RAM.",
            "technicalApproach": "Both milestones implement the 3×3 horizontal (`Gx`) and vertical (`Gy`) Sobel convolution kernels using shift-left (`<< 1`) arithmetic instead of multipliers and approximate gradient magnitude via Manhattan distance (`|Gx| + |Gy|`, clamped to `255`). Milestone 2 adds an inferred Block RAM `image_rom`, a `320 × 480` `pixel_window` 3×3 sliding buffer, a pipelined 4-cycle `sobel_calc` core, an `output_row_buffer`, and a `25 MHz` `vga_controller`.",
            "keyFocusAreas": [],
            "keyFeatures": [
                "Multiplier-free 3×3 Sobel convolution using bit-shift (`<< 1`) and signed arithmetic.",
                "Hardware-efficient Manhattan magnitude approximation (`|Gx| + |Gy|`) clamped to 8-bit (`255`).",
                "Automated Milestone 1 Vivado batch simulation pipeline (`Python` + `TCL` + `.bat`).",
                "Pure Verilog `$readmemh` Block RAM (`153.6 KB`) fitting within Basys 3's `225 KB` BRAM limit.",
                "Real-time `640 × 480 @ 60 Hz` VGA split-screen comparing original vs. hardware Sobel edges.",
                "Dedicated `output_row_buffer` compensating for the 5-cycle sliding-window and Sobel pipeline delay."
            ],
            "myContributions": "",
            "designAndDevelopment": "",
            "designAndManufacturing": "",
            "challengesAndSolutions": "",
            "resultsAndOutcomes": "",
            "achievements": "",
            "currentProgress": "",
            "futureDevelopment": "",
            "problemStatement": "",
            "architecture": ""
        }
    },
    {
        "id": "project-floodlink-real-time-flood-monitoring-prediction-system",
        "title": "FloodLink – Real-Time Flood Monitoring & Prediction System",
        "cardTitle": "FloodLink — Flood Prediction System",
        "category": "IoT & Environmental Monitoring",
        "cardCategory": "IoT · MONITORING",
        "filterCategories": ["IoT", "Embedded Systems"],
        "badge": "",
        "cardBadge": "AWARD WINNING",
        "projectType": "Team Innovation Project",
        "status": "",
        "duration": "Jun 2025 – Feb 2026",
        "featured": true,
        "customPageUrl": "",
        "summary": "A low-cost, IoT-based flood early warning system combining long-range wireless communication and machine learning to monitor river water levels and predict flood risks.",
        "cardSummary": "Low-cost river monitoring system using LoRa telemetry and ML for early flood prediction.",
        "cardHighlights": "2nd Place · I-to-I Innovation Award",
        "image": "assets/images/projects/7_FloodLink – Real-Time Flood Monitoring & Prediction System/1.jpg",
        "cardImage": "assets/images/projects/7_FloodLink – Real-Time Flood Monitoring & Prediction System/4.jpg",
        "imageFit": "cover",
        "imagePosition": "center 48%",
        "images": [
            "assets/images/projects/7_FloodLink – Real-Time Flood Monitoring & Prediction System/1.jpg",
            "assets/images/projects/7_FloodLink – Real-Time Flood Monitoring & Prediction System/2.jpg",
            "assets/images/projects/7_FloodLink – Real-Time Flood Monitoring & Prediction System/3.jpg",
            "assets/images/projects/7_FloodLink – Real-Time Flood Monitoring & Prediction System/4.jpg",
            "assets/images/projects/7_FloodLink – Real-Time Flood Monitoring & Prediction System/5.jpg",
            "assets/images/projects/7_FloodLink – Real-Time Flood Monitoring & Prediction System/6.jpg",
            "assets/images/projects/7_FloodLink – Real-Time Flood Monitoring & Prediction System/7.jpg",
            "assets/images/projects/7_FloodLink – Real-Time Flood Monitoring & Prediction System/8.jpg"
        ],
        "tags": [
            "IoT",
            "LoRa",
            "Machine Learning",
            "Embedded Systems",
            "Environmental Monitoring"
        ],
        "technologies": [
            "ESP32-C3",
            "SX1278 LoRa",
            "JSN-SR04T",
            "Machine Learning",
            "Linear Regression",
            "Embedded Systems",
            "IoT",
            "Telegram Integration"
        ],
        "team": [
            "Sithum Vitharana",
            "Olitha Induwara",
            "Yeshini Illagolla",
            "Nanduni Rathnayake"
        ],
        "projectUrl": "",
        "githubUrl": "https://github.com/SSW6421/floodlink-iot-monitoring",
        "demoUrl": "",
        "documentationUrl": "",
        "linkedinUrl": "",
        "fullDetails": {
            "overview": "FloodLink was developed to improve disaster preparedness in flood-prone regions of Sri Lanka. Rather than simply detecting rising water levels, the system predicts potential flood conditions in advance, giving vulnerable communities more time to respond.\n\nThe project focuses on providing an affordable and accessible early warning solution that can continue local monitoring and warning operations even during internet outages.",
            "technicalApproach": "The system uses ESP32-C3 microcontrollers and waterproof ultrasonic sensors to monitor river water levels in real time. Solar-powered sensor nodes transmit data to a central monitoring station through a long-range, low-power LoRa network.\n\nA machine learning-based prediction model analyses water level trends to estimate the time remaining before Alert, Minor, and Major flood thresholds are reached. Warnings are communicated through Telegram notifications and local sirens.",
            "keyFocusAreas": [],
            "keyFeatures": [
                "Real-time river water level monitoring.",
                "Long-range, low-power LoRa communication.",
                "Machine learning-based flood prediction.",
                "Time-to-threshold estimation for critical flood levels.",
                "Telegram notifications and local siren alerts.",
                "Solar-powered remote monitoring nodes.",
                "Support for drought monitoring."
            ],
            "myContributions": "",
            "designAndDevelopment": "",
            "designAndManufacturing": "",
            "challengesAndSolutions": "",
            "resultsAndOutcomes": "",
            "achievements": "2nd Place at the inaugural Idea to Invention (I-to-I) 2025 competition for the UPAA-USA Innovation Award.",
            "currentProgress": "",
            "futureDevelopment": "",
            "problemStatement": "",
            "architecture": ""
        }
    },
    {
        "id": "project-buzzer-system",
        "title": "Quiz Buzzer System – FinLit Expo 2026",
        "cardTitle": "Quiz Buzzer System — FinLit Expo",
        "category": "Electronics & Hardware Systems",
        "cardCategory": "ELECTRONICS · HARDWARE LOGIC",
        "filterCategories": ["Electronics"],
        "badge": "",
        "projectType": "Event-based Team Project",
        "status": "",
        "duration": "",
        "featured": true,
        "customPageUrl": "",
        "summary": "A plug-and-play, three-team quiz buzzer system built for reliable first-press detection and fair competition at FinLit Expo 2026.",
        "cardSummary": "Plug-and-play three-team competition buzzer built for reliable first-press hardware latching.",
        "cardHighlights": "Digital Logic · Hardware · Product Design",
        "image": "assets/images/projects/8_Buzzer_system/8_Buzzer system/1.jpg",
        "imageFit": "cover",
        "imagePosition": "center 55%",
        "images": [
            "assets/images/projects/8_Buzzer_system/8_Buzzer system/1.jpg",
            "assets/images/projects/8_Buzzer_system/8_Buzzer system/2.jpg",
            "assets/images/projects/8_Buzzer_system/8_Buzzer system/3.jpg",
            "assets/images/projects/8_Buzzer_system/8_Buzzer system/4.jpg",
            "assets/images/projects/8_Buzzer_system/8_Buzzer system/5.jpg"
        ],
        "tags": [
            "Digital Electronics",
            "Hardware Logic",
            "Product Design",
            "Laser Cutting"
        ],
        "technologies": [
            "Digital Electronics",
            "Hardware Logic",
            "RJ45 Connectivity",
            "Electronic Assembly",
            "Laser Cutting",
            "Hardware Prototyping",
            "Product Design"
        ],
        "team": [
            "Sithum Sathsara",
            "Olitha Induwara"
        ],
        "imageCaptions": {
            "assets/images/projects/8_Buzzer_system/8_Buzzer system/1.jpg": "Complete kit – controller, three team pads and cables",
            "assets/images/projects/8_Buzzer_system/8_Buzzer system/2.jpg": "Compact central controller and quizmaster reset",
            "assets/images/projects/8_Buzzer_system/8_Buzzer system/3.jpg": "Three team pads and long cable runs",
            "assets/images/projects/8_Buzzer_system/8_Buzzer system/4.jpg": "Labelled RJ45 team connections and controller interface",
            "assets/images/projects/8_Buzzer_system/8_Buzzer system/5.jpg": "Live quiz competition at the Arts Theatre"
        },
        "popupLayout": {
            "version": 1,
            "view": "popup",
            "variant": "expanded",
            "hero": {
                "image": "assets/images/projects/8_Buzzer_system/8_Buzzer system/1.jpg",
                "caption": "The complete three-team quiz buzzer kit",
                "label": "FinLit Expo 2026 · Live Event Project",
                "highlights": [
                    {
                        "value": "3",
                        "label": "Team inputs"
                    },
                    {
                        "value": "RJ45",
                        "label": "Wired connectivity"
                    },
                    {
                        "value": "Hardware",
                        "label": "First-press lockout"
                    }
                ]
            },
            "sections": [
                {
                    "id": "kit",
                    "title": "A compact, plug-and-play kit",
                    "eyebrow": "01 / PRODUCT DESIGN",
                    "paragraphs": [
                        "The system consists of a central quizmaster controller and three individual team pads. A dedicated reset button, sounder, and clearly labelled team ports keep the setup simple.",
                        "The custom laser-cut housings make the equipment compact and easy to handle, transport and set up on stage."
                    ],
                    "images": [
                        "assets/images/projects/8_Buzzer_system/8_Buzzer system/2.jpg"
                    ],
                    "layout": "split"
                },
                {
                    "id": "connectivity",
                    "title": "Simple connections, reliable operation",
                    "eyebrow": "02 / WIRED CONNECTIVITY",
                    "paragraphs": [
                        "Ordinary **Ethernet patch cables** connect the buzzer pads to the controller through **RJ45 sockets**. Long, replaceable cable runs allow teams to sit comfortably apart, while the locking connectors help keep the connections secure.",
                        "The cables carry direct button and indication signals rather than network traffic. There is no pairing, network configuration or wireless dependency."
                    ],
                    "images": [
                        "assets/images/projects/8_Buzzer_system/8_Buzzer system/3.jpg",
                        "assets/images/projects/8_Buzzer_system/8_Buzzer system/4.jpg"
                    ],
                    "layout": "gallery"
                },
                {
                    "id": "lockout",
                    "title": "First press wins",
                    "eyebrow": "03 / HARDWARE LOGIC",
                    "paragraphs": [
                        "The first valid button press is latched by the hardware. The controller activates the sounder and indication for that team, while the other inputs remain locked out until the quizmaster resets the round."
                    ],
                    "steps": [
                        {
                            "title": "Ready",
                            "description": "All three teams can respond."
                        },
                        {
                            "title": "First press",
                            "description": "The first team input is latched."
                        },
                        {
                            "title": "Lock & indicate",
                            "description": "Other inputs are disabled; feedback is activated."
                        },
                        {
                            "title": "Reset",
                            "description": "The quizmaster clears the round."
                        }
                    ],
                    "images": [],
                    "layout": "steps"
                },
                {
                    "id": "event",
                    "title": "From the workbench to the stage",
                    "eyebrow": "04 / LIVE DEPLOYMENT",
                    "paragraphs": [
                        "The completed quiz buzzer system was used at **FinLit Expo 2026**, organised by the Central Bank of Sri Lanka at the University of Peradeniya.",
                        "Its live deployment at the Arts Theatre made simple setup, dependable operation and accessibility to the quizmaster important practical design considerations."
                    ],
                    "images": [
                        "assets/images/projects/8_Buzzer_system/8_Buzzer system/5.jpg"
                    ],
                    "layout": "split"
                }
            ],
            "captions": {
                "assets/images/projects/8_Buzzer_system/8_Buzzer system/1.jpg": "Complete kit – controller, three team pads and cables",
                "assets/images/projects/8_Buzzer_system/8_Buzzer system/2.jpg": "Compact central controller and quizmaster reset",
                "assets/images/projects/8_Buzzer_system/8_Buzzer system/3.jpg": "Three team pads and long cable runs",
                "assets/images/projects/8_Buzzer_system/8_Buzzer system/4.jpg": "Labelled RJ45 team connections and controller interface",
                "assets/images/projects/8_Buzzer_system/8_Buzzer system/5.jpg": "Live quiz competition at the Arts Theatre"
            },
            "footer": {
                "showTechnologies": true,
                "showTeam": true,
                "showProjectLinksWhenProvided": true
            },
            "presentation": {
                "maxWidth": 1080,
                "maxViewportHeight": "90vh",
                "respectExistingTheme": true,
                "internalScroll": true,
                "compactTypography": true,
                "imageLightbox": true
            }
        },
        "projectUrl": "",
        "githubUrl": "https://github.com/SSW6421/finlit-quiz-buzzer-system",
        "demoUrl": "",
        "documentationUrl": "",
        "linkedinUrl": "",
        "fullDetails": {
            "overview": "Developed for FinLit Expo 2026, organised by the Central Bank of Sri Lanka at the University of Peradeniya, this project brought a practical hardware solution to a live quiz competition at the Arts Theatre.\n\nThe system combines a compact quizmaster controller with three team buzzer pads. Designed for quick setup and straightforward operation, it requires only wired connections and power before the competition can begin.",
            "technicalApproach": "The controller uses hardware-based first-press lockout logic. When a team presses its button, the circuit latches that team's input, activates audible and visual feedback, and prevents the remaining teams from registering a response. A dedicated reset button clears the state for the next question.\n\nStandard Ethernet patch cables and RJ45 connectors connect the team pads to the controller. The cables carry the buzzer and indicator signals directly; the system does not depend on Ethernet networking or wireless pairing.\n\nCustom laser-cut housings, accessible connections and a compact central controller make the kit easy to transport, deploy and maintain during an event.",
            "keyFocusAreas": [],
            "keyFeatures": [
                "Three independent team buzzer pads.",
                "Hardware-based first-press detection and lockout.",
                "Audible feedback and team indication.",
                "Dedicated quizmaster reset button.",
                "Plug-and-play RJ45 cable connections.",
                "Compact laser-cut controller and buzzer housings."
            ],
            "myContributions": "",
            "designAndDevelopment": "",
            "designAndManufacturing": "",
            "challengesAndSolutions": "",
            "resultsAndOutcomes": "The completed system was deployed during the live FinLit Expo 2026 quiz competition at the Arts Theatre, University of Peradeniya, demonstrating the practical value of designing dependable, easy-to-use electronics for a real event.",
            "achievements": "",
            "currentProgress": "",
            "futureDevelopment": "",
            "problemStatement": "",
            "architecture": ""
        }
    },
    {
        "id": "project-bottle-mate-v1-0-adaptive-hydration-monitoring-system",
        "title": "Bottle Mate V1.0 – Adaptive Hydration Monitoring System",
        "cardTitle": "Bottle Mate V1.0 — Adaptive Hydration",
        "category": "Embedded Systems & Smart Consumer Electronics",
        "cardCategory": "EMBEDDED SYSTEMS · AVR",
        "filterCategories": ["Embedded Systems", "Electronics"],
        "badge": "",
        "projectType": "Embedded Hardware Product Development",
        "status": "V1.0 – Completed Prototype",
        "duration": "",
        "featured": true,
        "customPageUrl": "",
        "summary": "A smart water bottle base that monitors actual water consumption and delivers adaptive hydration reminders based on drinking behaviour and environmental conditions.",
        "cardSummary": "First-generation smart hydration base built with AVR assembly firmware and adaptive reminders.",
        "cardHighlights": "AVR Assembly · Custom PCB · Product Design",
        "image": "assets/images/projects/9_Bottle Mate V1.0 – Adaptive Hydration Monitoring System/1.jpeg",
        "imageFit": "cover",
        "imagePosition": "center 52%",
        "images": [
            "assets/images/projects/9_Bottle Mate V1.0 – Adaptive Hydration Monitoring System/1.jpeg",
            "assets/images/projects/9_Bottle Mate V1.0 – Adaptive Hydration Monitoring System/2.jpeg",
            "assets/images/projects/9_Bottle Mate V1.0 – Adaptive Hydration Monitoring System/3.jpeg",
            "assets/images/projects/9_Bottle Mate V1.0 – Adaptive Hydration Monitoring System/4.jpg",
            "assets/images/projects/9_Bottle Mate V1.0 – Adaptive Hydration Monitoring System/5.jpeg",
            "assets/images/projects/9_Bottle Mate V1.0 – Adaptive Hydration Monitoring System/6.jpeg",
            "assets/images/projects/9_Bottle Mate V1.0 – Adaptive Hydration Monitoring System/7.jpeg"
        ],
        "tags": [
            "AVR Assembly",
            "Embedded Systems",
            "PCB Design",
            "Low-Power Design",
            "Product Development"
        ],
        "technologies": [
            "ATmega328P",
            "AVR Assembly",
            "HX711",
            "Embedded Systems",
            "Signal Processing",
            "PCB Design",
            "Fusion 360",
            "Low-Power Design",
            "Laser Cutting",
            "Acrylic Fabrication"
        ],
        "team": [
            "S.L. Adams",
            "H.A.O.I.A. Hettiarachchi",
            "S.S. Vitharana"
        ],
        "projectUrl": "",
        "githubUrl": "https://github.com/SSW6421/bottlemate-v1",
        "demoUrl": "",
        "documentationUrl": "",
        "linkedinUrl": "",
        "fullDetails": {
            "overview": "Bottle Mate V1.0 is the first iteration of an intelligent hydration monitoring device. Unlike conventional timer-based reminders, it tracks actual water consumption and dynamically adjusts reminder intervals based on drinking habits and ambient temperature.\n\nDesigned as a compact desktop device, Bottle Mate brings together embedded intelligence, energy efficiency, and practical product design.",
            "technicalApproach": "Built around an ATmega328P microcontroller, the system uses an HX711-based load cell interface to measure water consumption. The entire firmware is developed in AVR Assembly, enabling direct hardware control, efficient sensor processing, and low-power operation.\n\nThe system combines an adaptive reminder algorithm with interrupt-driven execution and deep-sleep power management.",
            "keyFocusAreas": [],
            "keyFeatures": [
                "Real-time water consumption monitoring.",
                "Adaptive hydration reminders.",
                "Temperature-aware reminder scheduling.",
                "Bare-metal firmware written entirely in AVR Assembly.",
                "Deep-sleep and interrupt-driven operation.",
                "Noise-filtered sensor processing.",
                "Integrated LCD interface."
            ],
            "myContributions": "",
            "designAndDevelopment": "",
            "designAndManufacturing": "The development journey began with hand-drawn sketches, followed by 3D modelling in Fusion 360 and custom electronics design.\n\nA custom-shaped, two-layer PCB was designed and fabricated in-house to maximise the available internal space. The curved enclosure was manufactured using laser-cut and heat-formed acrylic, resulting in a compact and fully integrated physical prototype.",
            "challengesAndSolutions": "",
            "resultsAndOutcomes": "",
            "achievements": "",
            "currentProgress": "",
            "futureDevelopment": "",
            "problemStatement": "",
            "architecture": ""
        }
    },
    {
        "id": "project-fpga-vga-arcade-basys-3",
        "title": "FPGA VGA Arcade – Basys 3",
        "cardTitle": "FPGA VGA Arcade — Basys 3",
        "category": "FPGA & Digital Hardware Design",
        "cardCategory": "DIGITAL SYSTEM DESIGN · FPGA",
        "filterCategories": ["FPGA", "Electronics"],
        "badge": "",
        "projectType": "Digital Systems Development",
        "status": "",
        "duration": "",
        "featured": true,
        "customPageUrl": "projects/fpga-vga-arcade/index.html",
        "summary": "A hardware-rendered arcade game built in Verilog on the Basys 3 FPGA, with VGA graphics, paddle and brick modes, and configurable visual effects.",
        "cardSummary": "Hardware-rendered Pong and brick arcade modes built in Verilog on a Basys 3 FPGA with VGA.",
        "cardHighlights": "Verilog · FPGA · VGA Rendering",
        "image": "assets/images/projects/10_FPGA VGA Arcade – Basys 3/1.jpg",
        "imageFit": "contain",
        "imagePosition": "center center",
        "images": [
            "assets/images/projects/10_FPGA VGA Arcade – Basys 3/1.jpg",
            "assets/images/projects/10_FPGA VGA Arcade – Basys 3/2.jpg",
            "assets/images/projects/10_FPGA VGA Arcade – Basys 3/3.jpg",
            "assets/images/projects/10_FPGA VGA Arcade – Basys 3/4.jpg",
            "assets/images/projects/10_FPGA VGA Arcade – Basys 3/architecture.svg",
            "assets/images/projects/10_FPGA VGA Arcade – Basys 3/demo-poster.jpg"
        ],
        "tags": [
            "Verilog",
            "FPGA",
            "VGA",
            "Digital Design",
            "Hardware Rendering"
        ],
        "technologies": [
            "Verilog HDL",
            "Digilent Basys 3",
            "Artix-7",
            "Vivado 2019.2",
            "VGA Timing",
            "RTL Design",
            "Digital Logic"
        ],
        "projectUrl": "https://github.com/SSW6421/basys3-vga-arcade/releases/tag/v1.0.0",
        "githubUrl": "https://github.com/SSW6421/basys3-vga-arcade",
        "demoUrl": "",
        "documentationUrl": "",
        "linkedinUrl": "",
        "fullDetails": {
            "overview": "The FPGA VGA Arcade implements gameplay, graphics and peripheral control directly in hardware. The Basys 3 board generates a VGA signal without a CPU, operating system or frame buffer, while its buttons and slide switches control the game and visual settings.",
            "technicalApproach": "A VGA timing module derives a 25 MHz pixel enable from the 100 MHz system clock. A game logic module updates the state during vertical blanking and generates RGB444 pixel colours from the current coordinates and game objects.",
            "keyFocusAreas": [],
            "keyFeatures": [
                "Paddle and 40-brick gameplay modes.",
                "640 × 480 VGA output with 12-bit colour.",
                "Sixteen switches for gameplay options and visual effects.",
                "On-screen and seven-segment scoring.",
                "Onboard button controls and optional sound.",
                "Downloadable prebuilt bitstream for the Basys 3."
            ],
            "myContributions": "",
            "designAndDevelopment": "",
            "designAndManufacturing": "",
            "challengesAndSolutions": "",
            "resultsAndOutcomes": "The original implementation was demonstrated on a physical Basys 3 and VGA monitor. The supplied Vivado reports show 846 LUTs (4.07%), 250 flip-flops (0.60%) and setup slack of +0.546 ns at 100 MHz.",
            "achievements": "",
            "currentProgress": "",
            "futureDevelopment": "",
            "problemStatement": "",
            "architecture": ""
        }
    },
    {
        "id": "project-smart-voice-based-attendance-system",
        "title": "Smart Voice-Based Attendance System",
        "cardTitle": "Smart Voice Attendance System",
        "category": "Digital Signal Processing & Machine Learning",
        "cardCategory": "SIGNAL PROCESSING · ML",
        "filterCategories": ["Signal Processing"],
        "badge": "",
        "projectType": "Academic Team Project",
        "status": "",
        "duration": "Aug 2025 – Oct 2025",
        "featured": true,
        "customPageUrl": "",
        "summary": "An intelligent attendance system that uses voice biometrics and speech signal processing to automatically identify individuals and record attendance.",
        "cardSummary": "Automated speaker identification and attendance logging via MFCC features and GMM biometrics.",
        "cardHighlights": "MFCC · GMM · Speech Processing",
        "image": "assets/images/projects/11_Smart Voice-Based Attendance System/1.jpg",
        "cardImage": "assets/images/projects/11_Smart Voice-Based Attendance System/2.jpg",
        "imageFit": "cover",
        "imagePosition": "center center",
        "images": [
            "assets/images/projects/11_Smart Voice-Based Attendance System/1.jpg",
            "assets/images/projects/11_Smart Voice-Based Attendance System/2.jpg",
            "assets/images/projects/11_Smart Voice-Based Attendance System/3.jpg",
            "assets/images/projects/11_Smart Voice-Based Attendance System/4.jpg"
        ],
        "tags": [
            "Speech Processing",
            "Machine Learning",
            "MFCC",
            "GMM",
            "Voice Biometrics"
        ],
        "technologies": [
            "Python",
            "Digital Signal Processing",
            "MFCC",
            "Gaussian Mixture Models",
            "Machine Learning",
            "Pattern Recognition",
            "Voice Biometrics"
        ],
        "team": [
            "Shanan Adams",
            "Sithum Sathsara",
            "Buwaneka Thilakarathna",
            "Olitha Induwara"
        ],
        "projectUrl": "",
        "githubUrl": "",
        "demoUrl": "",
        "documentationUrl": "",
        "linkedinUrl": "",
        "fullDetails": {
            "overview": "This project explores voice-based speaker identification as an alternative to conventional attendance systems. It aims to simplify attendance marking by identifying individuals through their unique vocal characteristics.\n\nThe system was developed and evaluated using multiple recognition approaches, with additional experiments on multilingual voice inputs.",
            "technicalApproach": "Two parallel speaker recognition approaches were developed and evaluated using Mel-Frequency Cepstral Coefficients (MFCC) and Gaussian Mixture Models (GMM).\n\nEach speaker was enrolled using a standard English phrase, with recorded voice signals processed to extract distinctive vocal characteristics. The system was then evaluated using different sentences to assess its ability to identify speakers beyond the original enrolment phrase.",
            "keyFocusAreas": [],
            "keyFeatures": [
                "Automatic speaker identification and attendance marking.",
                "MFCC-based voice feature extraction.",
                "Gaussian Mixture Model-based speaker recognition.",
                "Comparative evaluation of two recognition approaches.",
                "Multilingual testing with English, Sinhala, and Tamil.",
                "Interactive voice identification interface."
            ],
            "myContributions": "",
            "designAndDevelopment": "",
            "designAndManufacturing": "",
            "challengesAndSolutions": "",
            "resultsAndOutcomes": "The system demonstrated reliable speaker identification across different test sentences and promising results with multilingual voice inputs. A working prototype was also presented through a live demonstration at the project exhibition.",
            "achievements": "",
            "currentProgress": "",
            "futureDevelopment": "",
            "problemStatement": "",
            "architecture": ""
        }
    },
    {
        "id": "project-rpm-induction-sensor-electromagnetic-speed-measurement-system",
        "title": "RPM Induction Sensor – Electromagnetic Speed Measurement System",
        "cardTitle": "RPM Induction Speed Sensor",
        "category": "Instrumentation & Sensor Design",
        "cardCategory": "INSTRUMENTATION · SENSORS",
        "filterCategories": ["Electronics", "Signal Processing"],
        "badge": "",
        "projectType": "Academic Team Project",
        "status": "",
        "duration": "",
        "featured": true,
        "customPageUrl": "",
        "summary": "A non-contact rotational speed measurement system using electromagnetic induction and experimental calibration to convert rotational speed into measurable voltage signals.",
        "cardSummary": "Non-contact inductive tachometer converting shaft speed into calibrated oscilloscope voltage.",
        "cardHighlights": "Electromagnetics · Calibration · Instrumentation",
        "image": "assets/images/projects/12_RPM Induction Sensor – Electromagnetic Speed Measurement System/1.jpg",
        "cardImage": "assets/images/projects/12_RPM Induction Sensor – Electromagnetic Speed Measurement System/3.jpg",
        "imageFit": "cover",
        "imagePosition": "center 52%",
        "images": [
            "assets/images/projects/12_RPM Induction Sensor – Electromagnetic Speed Measurement System/1.jpg",
            "assets/images/projects/12_RPM Induction Sensor – Electromagnetic Speed Measurement System/2.jpg",
            "assets/images/projects/12_RPM Induction Sensor – Electromagnetic Speed Measurement System/3.jpg",
            "assets/images/projects/12_RPM Induction Sensor – Electromagnetic Speed Measurement System/4.jpg",
            "assets/images/projects/12_RPM Induction Sensor – Electromagnetic Speed Measurement System/5.jpg",
            "assets/images/projects/12_RPM Induction Sensor – Electromagnetic Speed Measurement System/6.jpg"
        ],
        "tags": [
            "Sensor Design",
            "Electromagnetics",
            "Instrumentation",
            "Calibration",
            "Data Modelling"
        ],
        "technologies": [
            "Electromagnetic Induction",
            "Sensor Design",
            "Instrumentation",
            "Signal Calibration",
            "Linear Regression",
            "Experimental Data Analysis"
        ],
        "team": [
            "S.L. Adams",
            "H.A.O.I.A. Hettiarachchi",
            "S.S. Vitharana"
        ],
        "projectUrl": "",
        "githubUrl": "https://github.com/SSW6421/RPM-Sensor",
        "demoUrl": "",
        "documentationUrl": "",
        "linkedinUrl": "",
        "fullDetails": {
            "overview": "This project focuses on designing and developing an electromagnetic induction-based sensor for measuring rotational speed in mechanical systems.\n\nThe system demonstrates the practical application of electromagnetic principles, sensor design, signal characterisation, and mathematical modelling to achieve accurate and reliable RPM measurements.",
            "technicalApproach": "Based on Faraday’s Law of Electromagnetic Induction, the sensor uses eight stationary copper coils and sixteen rotating neodymium magnets to generate a voltage that varies with rotational speed.\n\nThe system was experimentally calibrated using a lathe machine as a controlled RPM source. Measurements collected across 20 operating points were used to establish a linear transfer function relating rotational speed to output voltage.",
            "keyFocusAreas": [],
            "keyFeatures": [
                "Non-contact electromagnetic RPM measurement.",
                "Eight-coil and sixteen-magnet sensor configuration.",
                "Linear RPM-to-voltage conversion model.",
                "Experimental calibration using a lathe machine.",
                "Wide rotational speed measurement range.",
                "Statistical performance and error analysis."
            ],
            "myContributions": "",
            "designAndDevelopment": "",
            "designAndManufacturing": "",
            "challengesAndSolutions": "",
            "resultsAndOutcomes": "",
            "achievements": "",
            "currentProgress": "",
            "futureDevelopment": "",
            "problemStatement": "",
            "architecture": ""
        }
    },
    {
        "id": "project-smart-solar-inverter-intelligent-energy-management-system",
        "title": "Smart Solar Inverter – Intelligent Energy Management System",
        "cardTitle": "Smart Solar Inverter System",
        "category": "Power Electronics & Smart Energy Systems",
        "cardCategory": "POWER ELECTRONICS · SMART GRID",
        "filterCategories": ["Electronics", "IoT", "Embedded Systems"],
        "badge": "",
        "projectType": "Engineering Innovation Project",
        "status": "",
        "duration": "",
        "featured": true,
        "customPageUrl": "",
        "summary": "An IoT-enabled solar energy management system designed to optimise power utilisation through intelligent communication and coordination between multiple inverters.",
        "cardSummary": "IoT-coordinated solar inverter controller optimising multi-unit energy sharing and usage.",
        "cardHighlights": "Power Electronics · Solar · IoT Coordination",
        "image": "assets/images/projects/13_Smart Solar Inverter – Intelligent Energy Management System/1.jpeg",
        "imageFit": "cover",
        "imagePosition": "center 40%",
        "images": [
            "assets/images/projects/13_Smart Solar Inverter – Intelligent Energy Management System/1.jpeg",
            "assets/images/projects/13_Smart Solar Inverter – Intelligent Energy Management System/2.jpeg",
            "assets/images/projects/13_Smart Solar Inverter – Intelligent Energy Management System/3.jpeg",
            "assets/images/projects/13_Smart Solar Inverter – Intelligent Energy Management System/4.jpeg",
            "assets/images/projects/13_Smart Solar Inverter – Intelligent Energy Management System/5.jpeg"
        ],
        "tags": [
            "Power Electronics",
            "Solar Energy",
            "IoT",
            "Smart Grid",
            "Embedded Systems"
        ],
        "technologies": [
            "Power Electronics",
            "IoT",
            "Embedded Systems",
            "Renewable Energy Systems",
            "Distributed Energy Management",
            "Smart Grid"
        ],
        "projectUrl": "",
        "githubUrl": "",
        "demoUrl": "",
        "documentationUrl": "",
        "linkedinUrl": "",
        "fullDetails": {
            "overview": "The Smart Solar Inverter project explores a distributed approach to solar energy management, where multiple inverter units work together rather than operating independently.\n\nThe project aims to improve renewable energy utilisation, support intelligent load distribution, and contribute towards a more efficient and self-sustaining energy network.",
            "technicalApproach": "The system combines embedded control and IoT connectivity to establish communication between distributed solar inverter units.\n\nBy exchanging energy availability and load information, the proposed system supports coordinated energy management and intelligent power-sharing strategies within a connected solar energy network.",
            "keyFocusAreas": [],
            "keyFeatures": [
                "IoT-enabled solar energy management.",
                "Communication between multiple inverter units.",
                "Intelligent energy-sharing concept.",
                "Coordinated load distribution.",
                "Distributed power management.",
                "Smart grid-oriented system architecture."
            ],
            "myContributions": "",
            "designAndDevelopment": "",
            "designAndManufacturing": "",
            "challengesAndSolutions": "",
            "resultsAndOutcomes": "",
            "achievements": "",
            "currentProgress": "",
            "futureDevelopment": "",
            "problemStatement": "",
            "architecture": ""
        }
    },
    {
        "id": "project-vlsi-design-ongoing",
        "title": "VLSI Design Project",
        "cardTitle": "VLSI Design Project",
        "category": "VLSI & Digital IC Design",
        "cardCategory": "VLSI · DIGITAL IC DESIGN",
        "filterCategories": ["Electronics"],
        "badge": "Ongoing",
        "cardBadge": "ONGOING",
        "isOngoing": true,
        "projectType": "Final-Year Study Area Project",
        "status": "Ongoing",
        "duration": "",
        "featured": false,
        "customPageUrl": "",
        "summary": "Final-year VLSI design coursework and custom integrated circuit implementation currently in progress. Architecture, layout, and verification details will be added soon.",
        "cardSummary": "Final-year VLSI design and custom integrated circuit implementation currently in progress. Full layout and verification details coming soon.",
        "cardHighlights": "VLSI Design · RTL · Physical Layout",
        "image": "assets/images/projects/placeholders/vlsi-ongoing.svg",
        "imageFit": "cover",
        "imagePosition": "center center",
        "images": [],
        "tags": ["VLSI Design", "Digital IC", "Physical Layout"],
        "technologies": ["Verilog", "VLSI Design"],
        "projectUrl": "",
        "githubUrl": "",
        "demoUrl": "",
        "documentationUrl": "",
        "linkedinUrl": ""
    },
    {
        "id": "project-machine-intelligence-ongoing",
        "title": "Machine Intelligence Project",
        "cardTitle": "Machine Intelligence Project",
        "category": "Machine Intelligence & Smart Systems",
        "cardCategory": "MACHINE INTELLIGENCE · AI",
        "filterCategories": ["Signal Processing"],
        "badge": "Ongoing",
        "cardBadge": "ONGOING",
        "isOngoing": true,
        "projectType": "Final-Year Study Area Project",
        "status": "Ongoing",
        "duration": "",
        "featured": false,
        "customPageUrl": "",
        "summary": "Machine intelligence and smart systems project currently in progress. Model design, training evaluation, and deployment notes will be added soon.",
        "cardSummary": "Machine intelligence and smart systems project currently in progress. Model architecture, evaluation, and deployment details coming soon.",
        "cardHighlights": "Machine Intelligence · Smart Systems · ML",
        "image": "assets/images/projects/placeholders/machine-intelligence-ongoing.svg",
        "imageFit": "cover",
        "imagePosition": "center center",
        "images": [],
        "tags": ["Machine Intelligence", "Smart Systems", "ML"],
        "technologies": ["Python", "Machine Learning"],
        "projectUrl": "",
        "githubUrl": "",
        "demoUrl": "",
        "documentationUrl": "",
        "linkedinUrl": ""
    }
],

  // ----------------------------------------------------------------------------
  // 4. EVENTS & ENGAGEMENTS (EVENTS · PEOPLE · PROFESSIONAL GROWTH)
  // ----------------------------------------------------------------------------
  engagements: [
    {
        "id": "00-perabots-2026",
        "title": "PeraBots '26",
        "coverImage": "assets/images/engagements/00_PeraBots 2026/1.jpg",
        "coverPosition": "center 28%",
        "summary": "",
        "description": "Served as an Organising Committee Member for PeraBots '26 at the University of Peradeniya. Designed competition tasks, scoring systems, and technical evaluation criteria for both school and university categories, authored and refined the official rulebook through continuous review meetings with academic staff, and supervised arena fabrication and competition-wide setup to match every specification.",
        "eventUrl": "",
        "photos": [
            {
                "src": "assets/images/engagements/00_PeraBots 2026/1.jpg",
                "alt": "PeraBots '26 - Organising Committee",
                "caption": "PeraBots '26 • Organising Committee at the University of Peradeniya"
            },
            {
                "src": "assets/images/engagements/00_PeraBots 2026/2.jpg",
                "alt": "PeraBots '26 - Event Backdrop",
                "caption": "PeraBots '26 • Robotics Competition Showcase"
            },
            {
                "src": "assets/images/engagements/00_PeraBots 2026/3.jpg",
                "alt": "PeraBots '26 - Rulebook and Task Coordination",
                "caption": "PeraBots '26 • Coordinating Tasks, Rules & Evaluation"
            },
            {
                "src": "assets/images/engagements/00_PeraBots 2026/4.jpg",
                "alt": "PeraBots '26 - Competition Floor Operations",
                "caption": "PeraBots '26 • Competition Floor & Arena Supervision"
            },
            {
                "src": "assets/images/engagements/00_PeraBots 2026/5.jpg",
                "alt": "PeraBots '26 - Event Operations",
                "caption": "PeraBots '26 • On-Site Competition Execution"
            }
        ],
        "tags": []
    },
    {
        "id": "01-engex-2025",
        "title": "EngEx 2025",
        "coverImage": "assets/images/engagements/01_EngEx 2025/1.jpg",
        "summary": "",
        "description": "Presented NODE 1 – Smart & Intelligent Power Socket at EngEx 2025, the engineering exhibition celebrating the 75th anniversary of the Faculty of Engineering, University of Peradeniya. Also contributed to departmental exhibition activities.",
        "eventUrl": "",
        "photos": [
            {
                "src": "assets/images/engagements/01_EngEx 2025/1.jpg",
                "alt": "EngEx 2025 - Photo 1",
                "caption": "EngEx 2025 • Official Showcase"
            },
            {
                "src": "assets/images/engagements/01_EngEx 2025/2.jpg",
                "alt": "EngEx 2025 - Photo 2",
                "caption": "EngEx 2025 • Photograph 2"
            },
            {
                "src": "assets/images/engagements/01_EngEx 2025/3.jpg",
                "alt": "EngEx 2025 - Photo 3",
                "caption": "EngEx 2025 • Photograph 3"
            },
            {
                "src": "assets/images/engagements/01_EngEx 2025/4.jpg",
                "alt": "EngEx 2025 - Photo 4",
                "caption": "EngEx 2025 • Photograph 4"
            },
            {
                "src": "assets/images/engagements/01_EngEx 2025/5.jpg",
                "alt": "EngEx 2025 - Photo 5",
                "caption": "EngEx 2025 • Photograph 5"
            },
            {
                "src": "assets/images/engagements/01_EngEx 2025/6.jpg",
                "alt": "EngEx 2025 - Photo 6",
                "caption": "EngEx 2025 • Photograph 6"
            },
            {
                "src": "assets/images/engagements/01_EngEx 2025/7.jpg",
                "alt": "EngEx 2025 - Photo 7",
                "caption": "EngEx 2025 • Photograph 7"
            },
            {
                "src": "assets/images/engagements/01_EngEx 2025/8.jpg",
                "alt": "EngEx 2025 - Photo 8",
                "caption": "EngEx 2025 • Photograph 8"
            }
        ],
        "links": []
    },
    {
        "id": "02-luminex-eees-night",
        "title": "Luminex – EEES Night",
        "coverImage": "assets/images/engagements/02_Luminex EEES Night/1.0jpg.jpg",
        "summary": "",
        "description": "Delivered a speech on the future vision of EEES as the Secretary of the Electrical and Electronic Engineering Society, while contributing to the organisation of this networking and celebration event.",
        "eventUrl": "",
        "photos": [
            {
                "src": "assets/images/engagements/02_Luminex EEES Night/1.0jpg.jpg",
                "alt": "Luminex – EEES Night - Photo 1",
                "caption": "Luminex – EEES Night • Official Showcase"
            },
            {
                "src": "assets/images/engagements/02_Luminex EEES Night/1.jpg",
                "alt": "Luminex – EEES Night - Photo 2",
                "caption": "Luminex – EEES Night • Photograph 2"
            },
            {
                "src": "assets/images/engagements/02_Luminex EEES Night/2.jpg",
                "alt": "Luminex – EEES Night - Photo 3",
                "caption": "Luminex – EEES Night • Photograph 3"
            },
            {
                "src": "assets/images/engagements/02_Luminex EEES Night/3.jpg",
                "alt": "Luminex – EEES Night - Photo 4",
                "caption": "Luminex – EEES Night • Photograph 4"
            },
            {
                "src": "assets/images/engagements/02_Luminex EEES Night/4.jpg",
                "alt": "Luminex – EEES Night - Photo 5",
                "caption": "Luminex – EEES Night • Photograph 5"
            },
            {
                "src": "assets/images/engagements/02_Luminex EEES Night/5.jpg",
                "alt": "Luminex – EEES Night - Photo 6",
                "caption": "Luminex – EEES Night • Photograph 6"
            },
            {
                "src": "assets/images/engagements/02_Luminex EEES Night/6.jpg",
                "alt": "Luminex – EEES Night - Photo 7",
                "caption": "Luminex – EEES Night • Photograph 7"
            }
        ],
        "links": []
    },
    {
        "id": "03-ieee-iceeet-2026",
        "title": "IEEE ICEEET 2026",
        "coverImage": "assets/images/engagements/03_IEEE ICEEET 2026/1.jpg",
        "summary": "",
        "description": "Contributed as a volunteer at the IEEE International Conference on Electrical Engineering and Emerging Technologies, hosted by the Faculty of Engineering, University of Peradeniya.",
        "eventUrl": "",
        "photos": [
            {
                "src": "assets/images/engagements/03_IEEE ICEEET 2026/1.jpg",
                "alt": "IEEE ICEEET 2026 - Photo 1",
                "caption": "IEEE ICEEET 2026 • Official Showcase"
            },
            {
                "src": "assets/images/engagements/03_IEEE ICEEET 2026/2.jpg",
                "alt": "IEEE ICEEET 2026 - Photo 2",
                "caption": "IEEE ICEEET 2026 • Photograph 2"
            },
            {
                "src": "assets/images/engagements/03_IEEE ICEEET 2026/3.jpg",
                "alt": "IEEE ICEEET 2026 - Photo 3",
                "caption": "IEEE ICEEET 2026 • Photograph 3"
            },
            {
                "src": "assets/images/engagements/03_IEEE ICEEET 2026/4.jpg",
                "alt": "IEEE ICEEET 2026 - Photo 4",
                "caption": "IEEE ICEEET 2026 • Photograph 4"
            }
        ],
        "links": []
    },
    {
        "id": "04-icpc-sri-lanka-2025-26",
        "title": "ICPC Sri Lanka 2025/26",
        "coverImage": "assets/images/engagements/04_ICPC Sri Lanka 2025-26/1.0jpg.jpg",
        "summary": "",
        "description": "Served as a volunteer and organising committee member of the Sri Lankan regional edition of the International Collegiate Programming Contest, hosted by the University of Peradeniya.",
        "eventUrl": "",
        "photos": [
            {
                "src": "assets/images/engagements/04_ICPC Sri Lanka 2025-26/1.0jpg.jpg",
                "alt": "ICPC Sri Lanka 2025/26 - Photo 1",
                "caption": "ICPC Sri Lanka 2025/26 • Official Showcase"
            },
            {
                "src": "assets/images/engagements/04_ICPC Sri Lanka 2025-26/1.jpg",
                "alt": "ICPC Sri Lanka 2025/26 - Photo 2",
                "caption": "ICPC Sri Lanka 2025/26 • Photograph 2"
            },
            {
                "src": "assets/images/engagements/04_ICPC Sri Lanka 2025-26/2.jpg",
                "alt": "ICPC Sri Lanka 2025/26 - Photo 3",
                "caption": "ICPC Sri Lanka 2025/26 • Photograph 3"
            },
            {
                "src": "assets/images/engagements/04_ICPC Sri Lanka 2025-26/3.jpg",
                "alt": "ICPC Sri Lanka 2025/26 - Photo 4",
                "caption": "ICPC Sri Lanka 2025/26 • Photograph 4"
            },
            {
                "src": "assets/images/engagements/04_ICPC Sri Lanka 2025-26/4.jpg",
                "alt": "ICPC Sri Lanka 2025/26 - Photo 5",
                "caption": "ICPC Sri Lanka 2025/26 • Photograph 5"
            },
            {
                "src": "assets/images/engagements/04_ICPC Sri Lanka 2025-26/5.jpg",
                "alt": "ICPC Sri Lanka 2025/26 - Photo 6",
                "caption": "ICPC Sri Lanka 2025/26 • Photograph 6"
            },
            {
                "src": "assets/images/engagements/04_ICPC Sri Lanka 2025-26/6.jpg",
                "alt": "ICPC Sri Lanka 2025/26 - Photo 7",
                "caption": "ICPC Sri Lanka 2025/26 • Photograph 7"
            }
        ],
        "links": []
    },
    {
        "id": "05-perabots-2025",
        "title": "PeraBots 2025",
        "coverImage": "assets/images/engagements/05_PeraBots 2025/1.jpg",
        "summary": "",
        "description": "Contributed as a key organising committee member of PeraBots 2025, a national robotics competition organised by EEES, University of Peradeniya, bringing together young innovators from across Sri Lanka.",
        "eventUrl": "",
        "photos": [
            {
                "src": "assets/images/engagements/05_PeraBots 2025/1.jpg",
                "alt": "PeraBots 2025 - Photo 1",
                "caption": "PeraBots 2025 • Official Showcase"
            },
            {
                "src": "assets/images/engagements/05_PeraBots 2025/2.jpg",
                "alt": "PeraBots 2025 - Photo 2",
                "caption": "PeraBots 2025 • Photograph 2"
            },
            {
                "src": "assets/images/engagements/05_PeraBots 2025/3.jpg",
                "alt": "PeraBots 2025 - Photo 3",
                "caption": "PeraBots 2025 • Photograph 3"
            },
            {
                "src": "assets/images/engagements/05_PeraBots 2025/4.jpg",
                "alt": "PeraBots 2025 - Photo 4",
                "caption": "PeraBots 2025 • Photograph 4"
            },
            {
                "src": "assets/images/engagements/05_PeraBots 2025/5.jpg",
                "alt": "PeraBots 2025 - Photo 5",
                "caption": "PeraBots 2025 • Photograph 5"
            },
            {
                "src": "assets/images/engagements/05_PeraBots 2025/6.jpg",
                "alt": "PeraBots 2025 - Photo 6",
                "caption": "PeraBots 2025 • Photograph 6"
            },
            {
                "src": "assets/images/engagements/05_PeraBots 2025/7.jpg",
                "alt": "PeraBots 2025 - Photo 7",
                "caption": "PeraBots 2025 • Photograph 7"
            },
            {
                "src": "assets/images/engagements/05_PeraBots 2025/8.jpg",
                "alt": "PeraBots 2025 - Photo 8",
                "caption": "PeraBots 2025 • Photograph 8"
            }
        ],
        "links": []
    },
    {
        "id": "06-sauvc-2025",
        "title": "Singapore AUV Challenge – SAUVC 2025",
        "coverImage": "assets/images/engagements/06_SAUVC 2025/1.jpg",
        "summary": "",
        "description": "Represented the University of Peradeniya as a member of Team Yathra at the Singapore Autonomous Underwater Vehicle Challenge, securing 5th place in the international robotics competition.",
        "eventUrl": "",
        "photos": [
            {
                "src": "assets/images/engagements/06_SAUVC 2025/1.jpg",
                "alt": "Singapore AUV Challenge – SAUVC 2025 - Photo 1",
                "caption": "Singapore AUV Challenge – SAUVC 2025 • Official Showcase"
            },
            {
                "src": "assets/images/engagements/06_SAUVC 2025/2.jpg",
                "alt": "Singapore AUV Challenge – SAUVC 2025 - Photo 2",
                "caption": "Singapore AUV Challenge – SAUVC 2025 • Photograph 2"
            },
            {
                "src": "assets/images/engagements/06_SAUVC 2025/3.jpg",
                "alt": "Singapore AUV Challenge – SAUVC 2025 - Photo 3",
                "caption": "Singapore AUV Challenge – SAUVC 2025 • Photograph 3"
            },
            {
                "src": "assets/images/engagements/06_SAUVC 2025/4.jpg",
                "alt": "Singapore AUV Challenge – SAUVC 2025 - Photo 4",
                "caption": "Singapore AUV Challenge – SAUVC 2025 • Photograph 4"
            },
            {
                "src": "assets/images/engagements/06_SAUVC 2025/5.jpg",
                "alt": "Singapore AUV Challenge – SAUVC 2025 - Photo 5",
                "caption": "Singapore AUV Challenge – SAUVC 2025 • Photograph 5"
            },
            {
                "src": "assets/images/engagements/06_SAUVC 2025/6.jpg",
                "alt": "Singapore AUV Challenge – SAUVC 2025 - Photo 6",
                "caption": "Singapore AUV Challenge – SAUVC 2025 • Photograph 6"
            },
            {
                "src": "assets/images/engagements/06_SAUVC 2025/7.jpg",
                "alt": "Singapore AUV Challenge – SAUVC 2025 - Photo 7",
                "caption": "Singapore AUV Challenge – SAUVC 2025 • Photograph 7"
            },
            {
                "src": "assets/images/engagements/06_SAUVC 2025/8.jpg",
                "alt": "Singapore AUV Challenge – SAUVC 2025 - Photo 8",
                "caption": "Singapore AUV Challenge – SAUVC 2025 • Photograph 8"
            },
            {
                "src": "assets/images/engagements/06_SAUVC 2025/9.jpg",
                "alt": "Singapore AUV Challenge – SAUVC 2025 - Photo 9",
                "caption": "Singapore AUV Challenge – SAUVC 2025 • Photograph 9"
            },
            {
                "src": "assets/images/engagements/06_SAUVC 2025/10.jpg",
                "alt": "Singapore AUV Challenge – SAUVC 2025 - Photo 10",
                "caption": "Singapore AUV Challenge – SAUVC 2025 • Photograph 10"
            },
            {
                "src": "assets/images/engagements/06_SAUVC 2025/11.jpg",
                "alt": "Singapore AUV Challenge – SAUVC 2025 - Photo 11",
                "caption": "Singapore AUV Challenge – SAUVC 2025 • Photograph 11"
            }
        ],
        "links": []
    },
    {
        "id": "07-techno-2026",
        "title": "Techno 2026",
        "coverImage": "assets/images/engagements/07_Techno 2026/1.jpg",
        "summary": "",
        "description": "Represented the Faculty of Engineering, University of Peradeniya, as an exhibitor at Techno 2026, showcasing our EMG-based prosthetic hand control research project.",
        "eventUrl": "",
        "photos": [
            {
                "src": "assets/images/engagements/07_Techno 2026/1.jpg",
                "alt": "Techno 2026 - Photo 1",
                "caption": "Techno 2026 • Official Showcase"
            },
            {
                "src": "assets/images/engagements/07_Techno 2026/2.jpg",
                "alt": "Techno 2026 - Photo 2",
                "caption": "Techno 2026 • Photograph 2"
            },
            {
                "src": "assets/images/engagements/07_Techno 2026/3.jpg",
                "alt": "Techno 2026 - Photo 3",
                "caption": "Techno 2026 • Photograph 3"
            },
            {
                "src": "assets/images/engagements/07_Techno 2026/4.jpg",
                "alt": "Techno 2026 - Photo 4",
                "caption": "Techno 2026 • Photograph 4"
            },
            {
                "src": "assets/images/engagements/07_Techno 2026/5.jpg",
                "alt": "Techno 2026 - Photo 5",
                "caption": "Techno 2026 • Photograph 5"
            }
        ],
        "links": []
    },
    {
        "id": "08-eeeraps-2025-and-career-fair",
        "title": "EEERaPS 2025 & Career Fair",
        "coverImage": "assets/images/engagements/08_EEERaPS 2025 and Career Fair/1.jpg",
        "summary": "",
        "description": "Contributed to the organising committee of the Electrical and Electronic Engineering Research and Project Symposium and Career Fair, held at the Sri Lanka Foundation Institute, Colombo, representing EEES as its Secretary.",
        "eventUrl": "",
        "photos": [
            {
                "src": "assets/images/engagements/08_EEERaPS 2025 and Career Fair/1.jpg",
                "alt": "EEERaPS 2025 & Career Fair - Photo 1",
                "caption": "EEERaPS 2025 & Career Fair • Official Showcase"
            },
            {
                "src": "assets/images/engagements/08_EEERaPS 2025 and Career Fair/2.jpg",
                "alt": "EEERaPS 2025 & Career Fair - Photo 2",
                "caption": "EEERaPS 2025 & Career Fair • Photograph 2"
            },
            {
                "src": "assets/images/engagements/08_EEERaPS 2025 and Career Fair/3.jpg",
                "alt": "EEERaPS 2025 & Career Fair - Photo 3",
                "caption": "EEERaPS 2025 & Career Fair • Photograph 3"
            }
        ],
        "links": []
    },
    {
        "id": "09-oaeg-agm-2024",
        "title": "OAEG Annual General Meeting 2024",
        "coverImage": "assets/images/engagements/09_OAEG AGM 2024/FB_IMG_1725266433498.jpg",
        "summary": "",
        "description": "Attended the Annual General Meeting of the Old Anandian Engineers' Guild, held at Ananda College, Colombo, bringing together members of the Anandian engineering community.",
        "eventUrl": "",
        "photos": [
            {
                "src": "assets/images/engagements/09_OAEG AGM 2024/FB_IMG_1725266433498.jpg",
                "alt": "OAEG Annual General Meeting 2024 - Photo 1",
                "caption": "OAEG Annual General Meeting 2024 • Official Showcase"
            }
        ],
        "links": []
    },
    {
        "id": "10-electrolizer-25",
        "title": "ELECTROLIZER 25",
        "coverImage": "assets/images/engagements/10_Electrolizer 25/1.0jpg.jpg",
        "summary": "",
        "description": "Contributed to organising the departmental induction programme and delivered a speech welcoming the E22 undergraduate batch to the Department of Electrical and Electronic Engineering.",
        "eventUrl": "",
        "photos": [
            {
                "src": "assets/images/engagements/10_Electrolizer 25/1.0jpg.jpg",
                "alt": "ELECTROLIZER 25 - Photo 1",
                "caption": "ELECTROLIZER 25 • Official Showcase"
            },
            {
                "src": "assets/images/engagements/10_Electrolizer 25/1.jpg",
                "alt": "ELECTROLIZER 25 - Photo 2",
                "caption": "ELECTROLIZER 25 • Photograph 2"
            },
            {
                "src": "assets/images/engagements/10_Electrolizer 25/2.jpg",
                "alt": "ELECTROLIZER 25 - Photo 3",
                "caption": "ELECTROLIZER 25 • Photograph 3"
            },
            {
                "src": "assets/images/engagements/10_Electrolizer 25/3.jpg",
                "alt": "ELECTROLIZER 25 - Photo 4",
                "caption": "ELECTROLIZER 25 • Photograph 4"
            },
            {
                "src": "assets/images/engagements/10_Electrolizer 25/4.jpg",
                "alt": "ELECTROLIZER 25 - Photo 5",
                "caption": "ELECTROLIZER 25 • Photograph 5"
            },
            {
                "src": "assets/images/engagements/10_Electrolizer 25/5.jpg",
                "alt": "ELECTROLIZER 25 - Photo 6",
                "caption": "ELECTROLIZER 25 • Photograph 6"
            },
            {
                "src": "assets/images/engagements/10_Electrolizer 25/6.jpg",
                "alt": "ELECTROLIZER 25 - Photo 7",
                "caption": "ELECTROLIZER 25 • Photograph 7"
            }
        ],
        "links": []
    },
    {
        "id": "11-ieee-iciis-2025",
        "title": "IEEE ICIIS 2025",
        "coverImage": "assets/images/engagements/11_IEEE ICIIS 2025/1.jpg",
        "summary": "",
        "description": "Participated in the 19th IEEE International Conference on Industrial and Information Systems, hosted by the Faculty of Engineering, University of Peradeniya, bringing together researchers, academics and engineering professionals.",
        "eventUrl": "",
        "photos": [
            {
                "src": "assets/images/engagements/11_IEEE ICIIS 2025/1.jpg",
                "alt": "IEEE ICIIS 2025 - Photo 1",
                "caption": "IEEE ICIIS 2025 • Official Showcase"
            },
            {
                "src": "assets/images/engagements/11_IEEE ICIIS 2025/2.jpg",
                "alt": "IEEE ICIIS 2025 - Photo 2",
                "caption": "IEEE ICIIS 2025 • Photograph 2"
            },
            {
                "src": "assets/images/engagements/11_IEEE ICIIS 2025/IMG-20260117-WA0108.jpg",
                "alt": "IEEE ICIIS 2025 - Photo 3",
                "caption": "IEEE ICIIS 2025 • Photograph 3"
            },
            {
                "src": "assets/images/engagements/11_IEEE ICIIS 2025/IMG-20260126-WA0134.jpg",
                "alt": "IEEE ICIIS 2025 - Photo 4",
                "caption": "IEEE ICIIS 2025 • Photograph 4"
            },
            {
                "src": "assets/images/engagements/11_IEEE ICIIS 2025/IMG-20260126-WA0135.jpg",
                "alt": "IEEE ICIIS 2025 - Photo 5",
                "caption": "IEEE ICIIS 2025 • Photograph 5"
            },
            {
                "src": "assets/images/engagements/11_IEEE ICIIS 2025/IMG-20260126-WA0136.jpg",
                "alt": "IEEE ICIIS 2025 - Photo 6",
                "caption": "IEEE ICIIS 2025 • Photograph 6"
            }
        ],
        "links": []
    },
    {
        "id": "12-dharawa-26",
        "title": "Dharawa '26 – ධාරාව '26",
        "coverImage": "assets/images/engagements/12_Dharawa 26/FB_IMG_1771811749378.jpg",
        "summary": "",
        "description": "Contributed to organising Dharawa '26, the annual talent and entertainment showcase organised by the Electrical and Electronic Engineering Society (EEES), University of Peradeniya, celebrating creativity and artistic talent within the department.",
        "eventUrl": "",
        "photos": [
            {
                "src": "assets/images/engagements/12_Dharawa 26/FB_IMG_1771811749378.jpg",
                "alt": "Dharawa '26 – ධාරාව '26 - Photo 1",
                "caption": "Dharawa '26 – ධාරාව '26 • Official Showcase"
            },
            {
                "src": "assets/images/engagements/12_Dharawa 26/FB_IMG_1771811753048.jpg",
                "alt": "Dharawa '26 – ධාරාව '26 - Photo 2",
                "caption": "Dharawa '26 – ධාරාව '26 • Photograph 2"
            },
            {
                "src": "assets/images/engagements/12_Dharawa 26/FB_IMG_1771811801017.jpg",
                "alt": "Dharawa '26 – ධාරාව '26 - Photo 3",
                "caption": "Dharawa '26 – ධාරාව '26 • Photograph 3"
            },
            {
                "src": "assets/images/engagements/12_Dharawa 26/FB_IMG_1771811805604.jpg",
                "alt": "Dharawa '26 – ධාරාව '26 - Photo 4",
                "caption": "Dharawa '26 – ධාරාව '26 • Photograph 4"
            },
            {
                "src": "assets/images/engagements/12_Dharawa 26/FB_IMG_1771811823573.jpg",
                "alt": "Dharawa '26 – ධාරාව '26 - Photo 5",
                "caption": "Dharawa '26 – ධාරාව '26 • Photograph 5"
            },
            {
                "src": "assets/images/engagements/12_Dharawa 26/FB_IMG_1771811858737.jpg",
                "alt": "Dharawa '26 – ධාරාව '26 - Photo 6",
                "caption": "Dharawa '26 – ධාරාව '26 • Photograph 6"
            }
        ],
        "links": []
    },
    {
        "id": "13-supremesat-field-visit",
        "title": "Field Visit – SupremeSAT",
        "coverImage": "assets/images/engagements/13_SupremeSAT Field Visit/1.jpg",
        "summary": "",
        "description": "Visited the SupremeSAT teleport facility in Pallekele, gaining industry exposure to satellite communication systems, ground station infrastructure and telecommunications technology.",
        "eventUrl": "",
        "photos": [
            {
                "src": "assets/images/engagements/13_SupremeSAT Field Visit/1.jpg",
                "alt": "Field Visit – SupremeSAT - Photo 1",
                "caption": "Field Visit – SupremeSAT • Official Showcase"
            },
            {
                "src": "assets/images/engagements/13_SupremeSAT Field Visit/2.jpg",
                "alt": "Field Visit – SupremeSAT - Photo 2",
                "caption": "Field Visit – SupremeSAT • Photograph 2"
            },
            {
                "src": "assets/images/engagements/13_SupremeSAT Field Visit/3.jpg",
                "alt": "Field Visit – SupremeSAT - Photo 3",
                "caption": "Field Visit – SupremeSAT • Photograph 3"
            }
        ],
        "links": []
    },
    {
        "id": "14-oaeg-congregation",
        "title": "OAEG Congregation",
        "coverImage": "assets/images/engagements/14_OAEG Congregation/FB_IMG_1707392839990.jpg",
        "summary": "",
        "description": "Participated in and contributed to organising Congregation, the annual networking and welcoming event of the Old Anandian Engineers' Guild, connecting engineering undergraduates with experienced Anandian engineers.",
        "eventUrl": "",
        "photos": [
            {
                "src": "assets/images/engagements/14_OAEG Congregation/FB_IMG_1707392839990.jpg",
                "alt": "OAEG Congregation - Photo 1",
                "caption": "OAEG Congregation • Official Showcase"
            },
            {
                "src": "assets/images/engagements/14_OAEG Congregation/FB_IMG_1707393071661.jpg",
                "alt": "OAEG Congregation - Photo 2",
                "caption": "OAEG Congregation • Photograph 2"
            },
            {
                "src": "assets/images/engagements/14_OAEG Congregation/IMG-20240209-WA0043.jpg",
                "alt": "OAEG Congregation - Photo 3",
                "caption": "OAEG Congregation • Photograph 3"
            }
        ],
        "links": []
    },
    {
        "id": "15-dharawa-25",
        "title": "Dharawa '25 – ධාරාව '25",
        "coverImage": "assets/images/engagements/15_Dharawa 25/1.0jpg.jpg",
        "summary": "",
        "description": "Contributed to the organisation and served as a compère at Dharawa '25, the annual talent and entertainment showcase celebrating creativity within the Department of Electrical and Electronic Engineering.",
        "eventUrl": "",
        "photos": [
            {
                "src": "assets/images/engagements/15_Dharawa 25/1.0jpg.jpg",
                "alt": "Dharawa '25 – ධාරාව '25 - Photo 1",
                "caption": "Dharawa '25 – ධාරාව '25 • Official Showcase"
            },
            {
                "src": "assets/images/engagements/15_Dharawa 25/1.jpg",
                "alt": "Dharawa '25 – ධාරාව '25 - Photo 2",
                "caption": "Dharawa '25 – ධාරාව '25 • Photograph 2"
            },
            {
                "src": "assets/images/engagements/15_Dharawa 25/2.jpg",
                "alt": "Dharawa '25 – ධාරාව '25 - Photo 3",
                "caption": "Dharawa '25 – ධාරාව '25 • Photograph 3"
            },
            {
                "src": "assets/images/engagements/15_Dharawa 25/3.jpg",
                "alt": "Dharawa '25 – ධාරාව '25 - Photo 4",
                "caption": "Dharawa '25 – ධාරාව '25 • Photograph 4"
            },
            {
                "src": "assets/images/engagements/15_Dharawa 25/4.jpg",
                "alt": "Dharawa '25 – ධාරාව '25 - Photo 5",
                "caption": "Dharawa '25 – ධාරාව '25 • Photograph 5"
            },
            {
                "src": "assets/images/engagements/15_Dharawa 25/5.jpg",
                "alt": "Dharawa '25 – ධාරාව '25 - Photo 6",
                "caption": "Dharawa '25 – ධාරාව '25 • Photograph 6"
            },
            {
                "src": "assets/images/engagements/15_Dharawa 25/6.jpg",
                "alt": "Dharawa '25 – ධාරාව '25 - Photo 7",
                "caption": "Dharawa '25 – ධාරාව '25 • Photograph 7"
            }
        ],
        "links": []
    },
    {
        "id": "16-ieee-student-branch-agm-2024-25",
        "title": "IEEE Student Branch AGM 2024/25",
        "coverImage": "assets/images/engagements/16_IEEE Student Branch AGM 2024-25/FB_IMG_1756986534811.1jpg.jpg",
        "summary": "",
        "description": "Participated in the Annual General Meeting of the IEEE Student Branch, University of Peradeniya, connecting with fellow IEEE members and the university's engineering community.",
        "eventUrl": "",
        "photos": [
            {
                "src": "assets/images/engagements/16_IEEE Student Branch AGM 2024-25/FB_IMG_1756986534811.1jpg.jpg",
                "alt": "IEEE Student Branch AGM 2024/25 - Photo 1",
                "caption": "IEEE Student Branch AGM 2024/25 • Official Showcase"
            },
            {
                "src": "assets/images/engagements/16_IEEE Student Branch AGM 2024-25/FB_IMG_1756986534811.jpg",
                "alt": "IEEE Student Branch AGM 2024/25 - Photo 2",
                "caption": "IEEE Student Branch AGM 2024/25 • Photograph 2"
            },
            {
                "src": "assets/images/engagements/16_IEEE Student Branch AGM 2024-25/IMG-20250905-WA0009.jpg",
                "alt": "IEEE Student Branch AGM 2024/25 - Photo 3",
                "caption": "IEEE Student Branch AGM 2024/25 • Photograph 3"
            }
        ],
        "links": []
    }
],

  // 5. ACHIEVEMENTS & AWARDS (CARD GRID)
  // ----------------------------------------------------------------------------
  achievements: [
    {
        "id": "ach-upaa-usa-2026",
        "year": "2026",
        "title": "1st Runner-Up – UPAA USA Innovation Competition (I-to-I)",
        "issuer": "University of Peradeniya Alumni Association (UPAA) USA",
        "description": "Awarded for 'FloodLink'—a low-cost, LoRa-based real-time flood monitoring and prediction system combining IoT sensing and ML for disaster preparedness.",
        "badge": "1st Runner-Up",
        "certificateUrl": "#",
        "coverImage": "assets/images/achievements/1_UPAA USA 2026/1.jpg",
        "coverPosition": "center 22%",
        "photos": [
            "assets/images/achievements/1_UPAA USA 2026/1.jpg",
            "assets/images/achievements/1_UPAA USA 2026/2.01.jpg",
            "assets/images/achievements/1_UPAA USA 2026/2.jpg",
            "assets/images/achievements/1_UPAA USA 2026/3.jpg",
            "assets/images/achievements/1_UPAA USA 2026/IMG_20260117_200652_696.webp"
        ]
    },
    {
        "id": "ach-sauvc-2025",
        "year": "2025",
        "title": "Top 5 Global Finalist – Singapore AUV Challenge (SAUVC 2025)",
        "issuer": "IEEE OES & SAUVC International Robotics Committee, Singapore",
        "description": "Engineered an Autonomous Underwater Vehicle capable of computer vision navigation, embedded control, and mission planning, competing against international universities.",
        "badge": "Top 5 Global Finalist",
        "certificateUrl": "#",
        "coverImage": "assets/images/achievements/2_SAUVC 2025/2.jpg",
        "coverPosition": "center 35%",
        "photos": [
            "assets/images/achievements/2_SAUVC 2025/2.jpg",
            "assets/images/achievements/2_SAUVC 2025/1.jpg",
            "assets/images/achievements/2_SAUVC 2025/6.jpg"
        ]
    },
    {
        "id": "ach-engex-2025",
        "year": "2025",
        "title": "Official Prototype Showcase at EngEx 2025",
        "issuer": "Faculty of Engineering, University of Peradeniya",
        "description": "Selected to exhibit 'NODE 1 Smart Power Socket'—an IoT energy management and power-cut safety hardware system at the national engineering exhibition.",
        "badge": "Prototype Showcase",
        "certificateUrl": "#",
        "coverImage": "assets/images/achievements/3_EngEx 2025/4.jpg",
        "coverPosition": "center 35%",
        "photos": [
            "assets/images/achievements/3_EngEx 2025/4.jpg",
            "assets/images/achievements/3_EngEx 2025/3.jpg",
            "assets/images/achievements/3_EngEx 2025/6.jpg",
            "assets/images/achievements/3_EngEx 2025/8.jpg"
        ]
    },
    {
        "id": "ach-sliot-2022",
        "year": "2022",
        "title": "1st Runner-Up – SLIoT Challenge 2022 (Open Category)",
        "issuer": "Sri Lanka Telecom (SLT-Mobitel) & University of Moratuwa",
        "description": "Awarded for developing 'Smart Solar Inverter', an IoT-enabled distributed energy management platform for interconnected renewable solar micro-grids.",
        "badge": "1st Runner-Up",
        "certificateUrl": "#",
        "coverImage": "assets/images/achievements/4_SLIoT 2022/4.jpeg",
        "coverPosition": "center 26%",
        "photos": [
            "assets/images/achievements/4_SLIoT 2022/4.jpeg",
            "assets/images/achievements/4_SLIoT 2022/5.jpeg",
            "assets/images/achievements/4_SLIoT 2022/2.jpeg"
        ]
    }
],

  // ----------------------------------------------------------------------------
  // 6. LEADERSHIP & EXPERIENCE
  // ----------------------------------------------------------------------------
  experience: [
    {
      role: "Secretary",
      organization: "Electrical & Electronic Engineering Society – University of Peradeniya",
      period: "Jul 2025 – May 2026",
      location: "Faculty of Engineering, UoP",
      type: "Executive Leadership",
      description: "Directing society operations, technical symposiums, student-industry networking sessions, and academic workshops for the Department of EEE.",
      points: [
        "Overseeing departmental student activities, symposium planning, and external industry collaborations.",
        "Managing communications, documentation, and executive decision-making across multidisciplinary student initiatives.",
        "Coordinating technical competitions, guest lectures, and student welfare programs."
      ],
      skills: ["Executive Leadership", "Project Management", "Technical Coordination", "Public Speaking"]
    },
    {
      role: "Organising Committee Member · PeraBots 2025 & 2026",
      organization: "University of Peradeniya",
      period: "Aug 2025 – Dec 2026",
      location: "Faculty of Engineering, UoP",
      type: "Competition & Technical Leadership",
      description: "Led competition task architecture, evaluation rubrics, official rulebook authoring, and arena realization across both the school and university robotics categories.",
      points: [
        "Designed competition tasks, scoring systems, and technical evaluation criteria tailored for school and university robotics teams.",
        "Authored and refined the official rulebook content through continuous review meetings with academic staff to incorporate faculty insights and technical rigor.",
        "Supervised arena fabrication and end-to-end competition setup to ensure physical builds matched every rulebook specification."
      ],
      skills: ["Competition Design", "Rulebook Authoring", "Evaluation Rubrics", "Arena Fabrication"]
    },
    {
      role: "2nd Year Department Representative",
      organization: "Department of Electrical & Electronic Engineering – UoP",
      period: "Nov 2024 – Aug 2025",
      location: "University of Peradeniya",
      type: "Academic Representation",
      description: "Represented the 2nd year undergraduate batch in academic committee meetings, curriculum reviews, and departmental coordination.",
      points: [
        "Liaised directly with academic staff and faculty regarding academic timetabling, laboratory sessions, and course feedback.",
        "Facilitated batch-wide study resources, peer mentoring sessions, and exam coordination."
      ],
      skills: ["Student Advocacy", "Academic Coordination", "Negotiation", "Crisis Resolution"]
    },
    {
      role: "Executive Committee Member & Project Chairperson",
      organization: "Old Anandian Engineers' Guild – Student Chapter",
      period: "March 2023 – April 2024",
      location: "Colombo / University Chapter",
      type: "Engineering Community Leadership",
      description: "Spearheaded flagship engineering mentoring and outreach programs for junior undergraduates and school students.",
      points: [
        "Project Chairperson for 'Engineering Beyond' (May 2023 – June 2023), organizing professional engineering webinars and career roadmaps.",
        "Physics Subject Coordinator (May 2022 – Feb 2023), organizing and delivering advanced physics coaching for G.C.E. A/L students at Ananda College."
      ],
      skills: ["Event Organization", "Technical Mentorship", "Curriculum Planning", "Team Leadership"]
    },
    {
      role: "National Project Coordinator",
      organization: "Sasnaka Sansada Foundation",
      period: "May 2022 – March 2024",
      location: "National Level (Sri Lanka)",
      type: "Community Development",
      description: "Coordinated nationwide educational enhancement programs benefiting thousands of underprivileged school students.",
      points: [
        "National Project Coordinator for 'Niyatha Jaya Sadaha Maga' National Project (2023/24).",
        "National Project Coordinator for 'Remedial Teaching Programs' (2023/24).",
        "Active Project Member for 'Ganitha Saviya' National Project (2022/23)."
      ],
      skills: ["National Project Coordination", "Volunteer Management", "Resource Planning", "Social Impact"]
    }
  ],

  // ----------------------------------------------------------------------------
  // 7. VOLUNTEERING & COMMUNITY INITIATIVES
  // ----------------------------------------------------------------------------
  volunteering: [
    {
      id: "vol-stem-outreach",
      number: "01",
      category: "EDUCATION & COMMUNITY OUTREACH",
      title: "Empowering the Next Generation",
      subtitle: "Teaching STEM across Sri Lanka through more than 50 free educational seminars.",
      summary: "From outdoor lessons beneath the trees to classrooms across the country, sharing mathematics and STEM with students from diverse backgrounds while helping develop future volunteer educators.",
      coverImage: "assets/images/volunteering/stem-outreach/photos/01.jpg",
      coverAlt: "Outdoor STEM teaching session beneath the trees with students gathered around a whiteboard",
      href: "volunteering/stem-outreach/index.html",
      ctaLabel: "Explore My Journey"
    },
    {
      id: "vol-water-safety",
      number: "02",
      category: "LIFESAVING & WATER SAFETY",
      title: "Serving to Save Lives",
      subtitle: "Three years of surf lifesaving, Coast Guard service and community water safety.",
      summary: "Three years of surf lifesaving and Coast Guard service taught me the importance of being prepared, staying vigilant and working together to protect others. From coastal duties to the Poson Safety Programme in Anuradhapura, these experiences have shaped my understanding of service and responsibility.",
      coverImage: "assets/images/volunteering/water-safety/photos/01.jpg",
      coverAlt: "Ananda College lifesaving uniform overlooking a reservoir.",
      coverPosition: "center 35%",
      href: "volunteering/water-safety/index.html",
      ctaLabel: "Explore My Journey"
    }
  ],

  // ----------------------------------------------------------------------------
  // 8. TECHNICAL ARSENAL & SKILLS (CATEGORIZED CHIPS)
  // ----------------------------------------------------------------------------
  skills: [
    {
      category: "Embedded Systems & Hardware",
      icon: "cpu",
      description: "Microcontroller architecture, sensor integration, and firmware engineering.",
      items: [
        "Embedded Systems Design",
        "Microcontrollers (STM32, ESP32, PIC, AVR)",
        "PCB Design & Schematic Capture",
        "Circuit Design & SPICE Simulation",
        "Sensor Integration & Signal Conditioning",
        "UART / I2C / SPI / LoRaWAN",
        "FPGA (Verilog / Vivado)"
      ]
    },
    {
      category: "Software, Simulation & EDA Tools",
      icon: "layers",
      description: "Industry-standard engineering software, EDA suites, and CAD modeling.",
      items: [
        "KiCAD",
        "Altium Designer",
        "MATLAB & Simulink",
        "Proteus Simulation",
        "Autodesk Fusion 360",
        "Onshape CAD",
        "AutoCAD",
        "Xilinx Vivado",
        "Microchip Studio"
      ]
    },
    {
      category: "Programming & Computation",
      icon: "terminal",
      description: "Low-level system programming, scientific computing, and HDL.",
      items: [
        "C (Embedded C)",
        "C++ (Modern C++)",
        "Python (Scientific & Signal DSP)",
        "MATLAB",
        "Verilog HDL",
        "Git & Version Control",
        "Linux / Bash"
      ]
    },
    {
      category: "Manufacturing & Prototyping",
      icon: "zap",
      description: "Physical hardware fabrication, rapid prototyping, and laboratory validation.",
      items: [
        "3D Printing (FDM)",
        "Laser Cutting & Engraving",
        "PCB Fabrication & SMD Soldering",
        "Oscilloscopes & Signal Generators",
        "Hardware Debugging & Calibration"
      ]
    }
  ],

  featuredSkillShowcase: {
    eyebrow: "Featured Fabrication Practice",
    badge: "HARDWARE SHOWCASE",
    title: "Enclosure Design & Fabrication",
    description: "I plan, design, and fabricate custom housings for electronics, with close attention to component fit, material choice, and assembly.",
    cta: "View Enclosure Showcase",
    href: "skills/enclosure-design/index.html",
    thumbnail: {
      src: "projects/bottlemate-v2/evaluation/5.jpg",
      alt: "BottleMate V2.0 compact circular smart base with heat-formed black acrylic outer housing, OLED cutout, and rotary knob",
      width: 1004,
      height: 1280
    },
    highlights: [
      "Laser-Cut Acrylic",
      "Heat-Formed Panels",
      "3D Printing (FDM)",
      "PCB & Control Fitment"
    ]
  },

  // ----------------------------------------------------------------------------
  // 9. PROFESSIONAL MEMBERSHIPS & LANGUAGES
  // ----------------------------------------------------------------------------
  memberships: [
    {
      institution: "Institution of Engineers, Sri Lanka (IESL)",
      type: "Student Member",
      memberNo: "S-33745"
    },
    {
      institution: "Institute of Electrical and Electronics Engineers (IEEE)",
      type: "Student Member",
      memberNo: "101786969"
    },
    {
      institution: "International Life Saving Federation (ILS)",
      type: "Full Member (Surf Bronze Medalist)",
      memberNo: "Affiliated to Royal Life Saving (UK)"
    }
  ],

  languages: [
    { language: "Sinhala", level: "Native Proficiency" },
    { language: "English", level: "Professional Working Proficiency" },
    { language: "Mandarin Chinese", level: "Basic Knowledge" }
  ],

  // ----------------------------------------------------------------------------
  // 10. CONTACT & COMMUNICATION
  // ----------------------------------------------------------------------------
  contact: {
    title: "Get In Touch",
    subtitle: "LET'S DISCUSS RESEARCH, INTERNSHIPS, OR ENGINEERING CHALLENGES",
    message: "Whether you have an inquiry about a research collaboration, an international industrial internship, or an exciting robotics/hardware project, my inbox is always open.",
    email: "ssw6421@gmail.com",
    phone: "+94 76 430 4439",
    location: "Department of Electrical & Electronic Engineering, University of Peradeniya, Sri Lanka",
    formAction: "https://formsubmit.co/ajax/ssw6421@gmail.com",
    availability: "Currently open for International Engineering Internships & Research Collaborations."
  },

  // ----------------------------------------------------------------------------
  // 11. SITE METADATA & SEO
  // ----------------------------------------------------------------------------
  siteMeta: {
    siteTitle: "Sithum Vitharana | Electrical & Electronic Engineering Portfolio",
    description: "Official portfolio of Sithum Vitharana - Electrical and Electronic Engineering Undergraduate at University of Peradeniya specializing in Embedded Systems, Robotics, and IoT.",
    keywords: "Sithum Vitharana, Electrical Engineering, University of Peradeniya, Embedded Systems, Robotics, SAUVC, EMG Prosthetic, LoRaWAN, Sri Lanka",
    ogImage: "assets/images/sithum-portrait.png",
    siteUrl: "https://sites.google.com/view/sithumvitharana-fyp/"
  }
};

// Export to window object for browser access
if (typeof window !== "undefined") {
  window.portfolioData = portfolioData;
}

// Backward-compatibility alias
if (typeof portfolioData !== 'undefined') {
  portfolioData.experiences = portfolioData.engagements;
}
