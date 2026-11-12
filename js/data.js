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
        url: "https://github.com",
        icon: "github",
        ariaLabel: "View GitHub Repository"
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
    { label: "Academic Standing", value: "GPA: 3.68" },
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
      "I am a final-year Electrical and Electronic Engineering undergraduate at the University of Peradeniya with a strong passion for Electronics, Robotics, Embedded Systems, and Intelligent Product Development.",
      "My practical and academic experience spans multidisciplinary engineering challenges—including biomedical signal processing, autonomous underwater robotics, IoT telemetry, and custom sensor instrumentation. I enjoy taking complex engineering systems from foundational circuit architecture and PCB design to real-time firmware execution and field testing.",
      "As an active participant in national and international engineering competitions (such as SAUVC Singapore, UPAA USA, and SLIoT), I thrive in collaborative, high-stakes technical environments and aspire to gain international industrial research experience."
    ],
    education: [
      {
        degree: "B.Sc. (Hons) in Electrical and Electronic Engineering",
        institution: "University of Peradeniya, Sri Lanka",
        period: "June 2023 – August 2027 (Expected)",
        gpa: "Current GPA: 3.68 / 4.00",
        highlights: [
          "Specialization in Embedded Systems, Control Systems, Signal Processing, Power Electronics, and Robotics.",
          "Elected Secretary of the Electrical & Electronic Engineering Society (UoP) and 2nd Year Department Representative."
        ]
      },
      {
        degree: "G.C.E. Advanced Level (Physical Science Stream)",
        institution: "Ananda College, Colombo 10",
        period: "2013 – 2022",
        gpa: "3 As (Island z-score: 2.0306)",
        highlights: [
          "Distinctions in Combined Mathematics, Higher Physics, and Chemistry.",
          "Vice President of the Ananda College Science Union and Physics Subject Coordinator."
        ]
      }
    ],
    researchInterests: [
      "Biomedical Signal Processing & Neural Interfaces (sEMG)",
      "Autonomous Robotics & Computer Vision (AUV / ROV)",
      "Embedded Systems & Real-Time Firmware (C/C++, Verilog)",
      "IoT Telemetry, Smart Grid & Renewable Energy Management",
      "Precision Non-Contact Electromagnetic Sensors & PCB EDA"
    ]
  },

  // ----------------------------------------------------------------------------
  // 4. TECHNICAL PROJECTS
  // ----------------------------------------------------------------------------
  projects: [
    {
      id: "project-emg-prosthetic",
      title: "EMG-Based Prosthetic Hand Control System",
      category: "Biomedical Signal Processing & Robotics",
      featured: true,
      summary: "Biomedical signal processing pipeline utilizing surface EMG (sEMG) for intuitive prosthetic hand manipulation with ML-based gesture classification.",
      image: "assets/images/project-robotics.svg",
      tags: ["sEMG", "Biomedical DSP", "Machine Learning", "Embedded Systems", "Gesture Recognition", "Assistive Robotics"],
      demoUrl: "https://sites.google.com/view/sithumvitharana-fyp/",
      githubUrl: "https://github.com",
      fullDetails: {
        problemStatement: "Conventional prosthetic limbs lack fluid, multi-degree-of-freedom intuitive actuation due to noisy biological signal acquisition and high computational classification latency.",
        architecture: "Developed an integrated pipeline comprising multi-channel differential sEMG analog front-end conditioning, bandpass filtering, time-domain feature extraction, and ML gesture classification deployed on an embedded controller.",
        keyFeatures: [
          "Low-noise analog signal conditioning circuitry with high common-mode rejection ratio (CMRR).",
          "Machine learning-based classification of intricate hand opening, closing, and fine-pinch gestures.",
          "End-to-end integration from biosignal electrode acquisition to embedded motor servo actuation.",
          "Ongoing research focus on assistive robotics and intelligent human-machine interfaces."
        ],
        outcomes: "Demonstrated high gesture recognition accuracy and low-latency motor response for real-time assistive manipulation."
      }
    },
    {
      id: "project-sauvc-auv",
      title: "Autonomous Underwater Vehicle (AUV) – SAUVC 2025",
      category: "Autonomous Robotics & Marine Systems",
      featured: true,
      summary: "End-to-end autonomous underwater robotic system featuring vision-based navigation, embedded control, and mission planning, achieving Top 5 Global Finalist at SAUVC 2025.",
      image: "assets/images/project-iot.svg",
      tags: ["Autonomous Robotics", "Computer Vision", "Embedded C++", "Control Systems", "SAUVC", "Hydrodynamics"],
      demoUrl: "https://sites.google.com/view/sithumvitharana-fyp/",
      githubUrl: "https://github.com",
      fullDetails: {
        problemStatement: "Autonomous underwater tasks demand robust localization, vision-based target alignment, and multi-thruster hydrodynamic control without GPS or human intervention.",
        architecture: "Integrated embedded microcontrollers, IMU/pressure telemetry sensors, onboard computer vision processing, and PID depth/heading controllers inside a custom sealed hull.",
        keyFeatures: [
          "Computer vision pipeline for underwater acoustic pinger tracking, gate navigation, and object manipulation.",
          "Closed-loop PID multi-thruster vector control for 6-DOF stable orientation.",
          "Custom waterproof electronics bay, power distribution board, and emergency fail-safe protocols.",
          "Represented Sri Lanka internationally at the Singapore Autonomous Underwater Vehicle Challenge (SAUVC 2025)."
        ],
        outcomes: "Achieved Top 5 Finalist globally at SAUVC 2025 in Singapore among international university robotics teams."
      }
    },
    {
      id: "project-floodlink",
      title: "FloodLink – IoT Disaster Early Warning System",
      category: "IoT & Environmental Sensing",
      featured: true,
      summary: "Low-cost, LoRa-based real-time flood monitoring and prediction system combining distributed IoT sensing and ML forecasting. 1st Runner-Up at UPAA USA 2026.",
      image: "assets/images/project-inverter.svg",
      tags: ["LoRaWAN", "IoT Sensing", "Machine Learning", "Disaster Prevention", "ESP32", "Early Warning"],
      demoUrl: "",
      githubUrl: "https://github.com",
      fullDetails: {
        problemStatement: "Flood-prone rural and riverine communities suffer severe damages due to the lack of affordable, real-time localized water level telemetry and predictive warning.",
        architecture: "Solar-backed wireless sensor nodes deployed along riverbanks transmitting water level, rainfall, and flow metrics over LoRa to a centralized ML prediction gateway.",
        keyFeatures: [
          "Long-range, low-power LoRa wireless telemetry capable of transmitting over several kilometers without cellular connectivity.",
          "Machine learning model for time-to-peak flood forecasting and localized risk assessment.",
          "Real-time alerts dispatched to emergency response teams and community dashboards.",
          "Awarded 1st Runner-Up at the UPAA USA Innovation (Idea to Innovation) Competition 2026."
        ],
        outcomes: "Validated on simulated reservoir and river testbeds with dependable real-time telemetry and sub-minute alert dispatch."
      }
    },
    {
      id: "project-smart-inverter",
      title: "Smart Solar Inverter – Distributed Energy Management",
      category: "Power Electronics & Smart Grid",
      featured: false,
      summary: "IoT-enabled energy management system enabling intelligent power sharing and distributed power balancing between interconnected solar inverters. 1st Runner-Up at SLIoT 2022.",
      image: "assets/images/project-inverter.svg",
      tags: ["Power Electronics", "Smart Grid", "IoT", "Solar Energy", "Energy Management"],
      demoUrl: "",
      githubUrl: "https://github.com",
      fullDetails: {
        problemStatement: "Distributed residential solar micro-installations experience power curtailment during local grid overvoltages and cannot easily share surplus energy among neighbors.",
        architecture: "Integrated IoT communication controllers with solar inverters to establish peer-to-peer telemetry and dynamic load sharing algorithms.",
        keyFeatures: [
          "Distributed power balancing and intelligent energy sharing between adjacent solar inverters.",
          "Real-time grid parameter tracking, fault detection, and cloud-based performance monitoring.",
          "Awarded 1st Runner-Up at the national Sri Lanka IoT (SLIoT) Challenge 2022 (Open Category)."
        ],
        outcomes: "Demonstrated efficient power balancing and peak grid shaving across networked solar units."
      }
    },
    {
      id: "project-node1-socket",
      title: "NODE 1 – Intelligent Smart Power Socket",
      category: "Embedded IoT & Consumer Hardware",
      featured: false,
      summary: "IoT-enabled smart power socket for automated appliance control, smart scheduling, power-cut detection, and weather alerts. Showcased at EngEx 2025.",
      image: "assets/images/project-iot.svg",
      tags: ["Embedded Systems", "IoT Modules", "Power Management", "Smart Home", "KiCAD"],
      demoUrl: "",
      githubUrl: "https://github.com",
      fullDetails: {
        problemStatement: "Domestic appliances waste standby power and are vulnerable to sudden power grid surges and lightning spikes during stormy weather.",
        architecture: "Custom compact PCB housed inside a wall socket form factor featuring current/voltage sensing ICs, Wi-Fi telemetry, and solid-state relay switching.",
        keyFeatures: [
          "Remote appliance telemetry, scheduling, and automatic standby power cut-off.",
          "Grid power-cut detection and automatic notifications.",
          "Weather-based safety alerts and automated disconnection during severe thunderstorm warnings.",
          "Selected for official prototype showcase at EngEx 2025 Exhibition."
        ],
        outcomes: "Fabricated functional prototypes tested with various residential loads up to 13A."
      }
    },
    {
      id: "project-rpm-sensor",
      title: "Non-Contact Electromagnetic RPM Induction Sensor",
      category: "Instrumentation & Sensor Design",
      featured: false,
      summary: "Non-contact electromagnetic induction sensor delivering precision rotational speed measurement across 10–3500 RPM range with hardware calibration.",
      image: "assets/images/project-robotics.svg",
      tags: ["Electromagnetics", "Sensor Design", "Signal Conditioning", "Instrumentation", "Hardware Calibration"],
      demoUrl: "",
      githubUrl: "https://github.com",
      fullDetails: {
        problemStatement: "Industrial rotating machinery often requires non-invasive, optically uninhibited speed monitoring that can operate reliably in dusty or harsh environments.",
        architecture: "Custom inductive pickup coil combined with active high-pass filtering, variable-gain amplification, Schmitt trigger thresholding, and MCU frequency counting.",
        keyFeatures: [
          "Wide measurement range from 10 to 3500 RPM with sub-1% measurement linearity.",
          "Non-contact electromagnetic induction requiring zero optical line-of-sight.",
          "Calibrated against precision optical tachometers with hardware-level noise suppression."
        ],
        outcomes: "Accurately verified on motor test-benches across dynamic acceleration and deceleration cycles."
      }
    },
    {
      id: "project-voice-attendance",
      title: "Multilingual Voice-Biometric Attendance System",
      category: "Speech AI & Digital Signal Processing",
      featured: false,
      summary: "Speaker identification system utilizing MFCC feature extraction and Gaussian Mixture Models (GMM) supporting English, Sinhala, and Tamil voice recognition.",
      image: "assets/images/project-iot.svg",
      tags: ["DSP", "MFCC", "GMM", "Python", "Multilingual Speech", "Voice Biometrics"],
      demoUrl: "",
      githubUrl: "https://github.com",
      fullDetails: {
        problemStatement: "Contact-based biometric attendance methods create bottlenecks and lack accessibility for multilingual regional environments.",
        architecture: "Python acoustic processing engine computing 13-dimensional Mel-Frequency Cepstral Coefficients (MFCCs) paired with GMM statistical speaker models.",
        keyFeatures: [
          "Speaker recognition supporting English, Sinhala, and Tamil voice identification.",
          "Automated attendance logging with timestamp verification and noise-robust acoustic filtering."
        ],
        outcomes: "Achieved over 92% accurate speaker identification in classroom acoustic environments."
      }
    }
  ],

  // ----------------------------------------------------------------------------
  // ----------------------------------------------------------------------------
  // 4. EVENTS & ENGAGEMENTS (EVENTS · PEOPLE · PROFESSIONAL GROWTH)
  // ----------------------------------------------------------------------------
  /**
   * ============================================================================
   * EVENTS & ENGAGEMENTS DATA STORE
   * ============================================================================
   * 1. DISPLAY ORDER: The sequence in this array strictly controls gallery display.
   * 2. ROLE LABELS: 'Organizing Committee' | 'Volunteer' | 'Participant' | 
   *                 'Attendee' | 'Presenter' | 'Representative'
   * 3. WHAT I GAINED: Bullet points communicating the experience's value & growth.
   * 4. MY INVOLVEMENT: Detail on participation, roles & contributions.
   * ============================================================================
   */
  engagements: [
    // EVENT 01: SAUVC 2025 (Singapore)
    {
      id: "sauvc-2025",
      title: "Singapore AUV Challenge (SAUVC 2025)",
      year: "2025",
      location: "Singapore",
      subtitle: "International Autonomous Marine Robotics Competition",
      role: "Participant",
      coverImage: "assets/images/events/sauvc-2025/cover.svg",
      summary: "Representing Sri Lanka on the global stage, competing with an Autonomous Underwater Vehicle against international universities.",
      description: "The Singapore Autonomous Underwater Vehicle Challenge (SAUVC) tests student engineering teams worldwide in designing and executing an AUV capable of navigating complex subsea obstacle courses, acoustic localization, underwater docking, and object manipulation with zero human intervention or tether.",
      involvement: "Led the subsea computer vision pipeline, microcontroller communication architecture, and mission telemetry testing during the trial and competition rounds in Singapore.",
      whatIGained: [
        "Autonomous systems validation in high-pressure competition environments",
        "Cross-border technical exchange with global marine robotics teams",
        "Subsea acoustic localization & real-time embedded debugging",
        "High-stakes team coordination across rapid mission turnaround cycles"
      ],
      highlights: [
        "Achieved Top 5 Global Finalist among international university robotics teams",
        "Successfully executed autonomous acoustic pinger tracking and vision-guided gate navigation",
        "Validated custom waterproof electronics hull with zero leakage across all pressurized pool runs"
      ],
      photos: [
        {
          src: "assets/images/events/sauvc-2025/cover.svg",
          alt: "SAUVC 2025 Official Event Showcase",
          caption: "Official competition showcase at the Singapore AUV Challenge 2025"
        },
        {
          src: "assets/images/events/sauvc-2025/photo-01.svg",
          alt: "AUV Pool Testing & Calibration",
          caption: "Calibrating thruster PID loop and underwater optical sensors in Singapore competition pool"
        },
        {
          src: "assets/images/events/sauvc-2025/photo-02.svg",
          alt: "International Team Collaboration",
          caption: "Technical exchange and robot inspection with competing global engineering teams"
        },
        {
          src: "assets/images/events/sauvc-2025/photo-03.svg",
          alt: "Mission Planning & Diagnostics",
          caption: "Pre-mission sensory checks, acoustic hydrophone diagnostics, and battery health telemetry"
        }
      ],
      links: [
        {
          label: "SAUVC Official Portal",
          url: "https://sauvc.org"
        },
        {
          label: "Project Technical Overview",
          url: "https://sites.google.com/view/sithumvitharana-fyp/"
        }
      ]
    },

    // EVENT 02: UPAA USA Innovation Competition (2026)
    {
      id: "upaa-usa-2026",
      title: "UPAA USA Innovation Award (I-to-I)",
      year: "2026",
      location: "Colombo & USA",
      subtitle: "Idea-to-Innovation Competition",
      role: "Presenter",
      coverImage: "assets/images/events/upaa-usa-2026/cover.svg",
      summary: "Awarded 1st Runner-Up for FloodLink, presenting our low-cost LoRa-based disaster early warning system to international engineering judges.",
      description: "Organized by the University of Peradeniya Alumni Association (UPAA) in the USA, the Idea-to-Innovation (I-to-I) competition evaluates cutting-edge technological innovations addressing severe real-world challenges with commercially viable, community-centric engineering architectures.",
      involvement: "Presented the complete hardware telemetry, LoRa transceiver integration, and predictive machine learning models to the US-based panel of judges and alumni leaders.",
      whatIGained: [
        "Defending novel hardware architecture to engineering executives and alumni mentors",
        "Commercialization insights and community-scale disaster resilience frameworks",
        "Advanced technical pitching, documentation, and product storytelling"
      ],
      highlights: [
        "Awarded 1st Runner-Up in the competitive international innovation track",
        "Praised for low-cost, off-grid disaster resilience in vulnerable riverine regions",
        "Secured project development mentorship with international industry experts"
      ],
      photos: [
        {
          src: "assets/images/events/upaa-usa-2026/cover.svg",
          alt: "UPAA USA Innovation Presentation",
          caption: "UPAA USA Innovation Competition 2026 • 1st Runner-Up Award Recognition"
        },
        {
          src: "assets/images/events/upaa-usa-2026/photo-01.svg",
          alt: "Hardware Demonstration & Pitch",
          caption: "Presenting FloodLink LoRa telemetry nodes and water-level sensing hardware to the judging panel"
        },
        {
          src: "assets/images/events/upaa-usa-2026/photo-02.svg",
          alt: "Technical Evaluation Session",
          caption: "Deep-dive session defending battery energy harvesting and predictive ML time-to-peak models"
        },
        {
          src: "assets/images/events/upaa-usa-2026/photo-03.svg",
          alt: "Award Ceremony & Recognition",
          caption: "Celebrating the 1st Runner-Up achievement with teammates and faculty mentors"
        }
      ],
      links: [
        {
          label: "UPAA USA Official Site",
          url: "https://upaa-usa.org"
        }
      ]
    },

    // EVENT 03: EngEx 2025 National Engineering Exhibition
    {
      id: "engex-2025",
      title: "EngEx 2025 National Exhibition",
      year: "2025",
      location: "Faculty of Engineering, Peradeniya",
      subtitle: "Flagship National Engineering Exhibition",
      role: "Organizing Committee",
      coverImage: "assets/images/events/engex-2025/cover.svg",
      summary: "Official public prototype showcase of the NODE 1 Smart Power Socket to thousands of school students, academics, and industrial delegates.",
      description: "EngEx is the premier national engineering exhibition hosted by the Faculty of Engineering, University of Peradeniya, showcasing breakthrough research and undergraduate engineering prototypes to industry partners, government leaders, and the general public.",
      involvement: "Fabricated physical functional enclosures, managed live demonstration power benches, and delivered interactive technical demonstrations to visiting delegates.",
      whatIGained: [
        "Large-scale event planning, booth staging, and demonstration safety management",
        "Public technical communication tailored to audiences from school students to industry CEOs",
        "Stress-testing hardware under continuous multi-day public demonstration cycles"
      ],
      highlights: [
        "Selected for official departmental prototype showcase at EngEx 2025",
        "Demonstrated automated appliance telemetry and thunderstorm surge protection live to over 10,000 visitors",
        "Engaged with prospective industrial partners for consumer device certification"
      ],
      photos: [
        {
          src: "assets/images/events/engex-2025/cover.svg",
          alt: "EngEx 2025 Showcase Booth",
          caption: "NODE 1 Smart Power Socket interactive exhibition booth at EngEx 2025"
        },
        {
          src: "assets/images/events/engex-2025/photo-01.svg",
          alt: "Public Demo & Appliance Control",
          caption: "Demonstrating real-time appliance power cut-off and mobile scheduling to exhibition attendees"
        },
        {
          src: "assets/images/events/engex-2025/photo-02.svg",
          alt: "Faculty & Industry Dignitaries",
          caption: "Discussing embedded hardware design with engineering faculty deans and industrial delegates"
        },
        {
          src: "assets/images/events/engex-2025/photo-03.svg",
          alt: "Exhibition Team Photo",
          caption: "Department of Electrical & Electronic Engineering project showcase team"
        }
      ],
      links: [
        {
          label: "EngEx Exhibition Details",
          url: "https://eng.pdn.ac.lk"
        }
      ]
    },

    // EVENT 04: IEEE ESYP Congress 2024
    {
      id: "ieee-esyp-2024",
      title: "IEEE ESYP Congress 2024",
      year: "2024",
      location: "Colombo, Sri Lanka",
      subtitle: "Student & Young Professionals Congress",
      role: "Participant",
      coverImage: "assets/images/events/ieee-esyp-2024/cover.svg",
      summary: "Participated in the IEEE Education Engineering Student & Young Professionals Congress 2024, connecting with regional engineering leaders.",
      description: "The IEEE ESYP Congress brings together student branch delegates, emerging engineers, and senior IEEE fellows across Sri Lanka to explore sustainable technologies, professional leadership, and industry trends.",
      involvement: "Participated in technical plenary tracks, IEEE Power & Energy Society (PES) student roundtables, and collaborative leadership sessions with fellow university delegates.",
      whatIGained: [
        "Professional networking with IEEE regional leaders and industry mentors",
        "Leadership perspectives on driving university student branch activities",
        "Exposure to clean energy transitions and professional engineering ethical standards"
      ],
      highlights: [
        "Engaged in technical symposium tracks on emerging power electronics and clean energy",
        "Collaborated with inter-university IEEE student branches across Sri Lanka",
        "Expanded professional network across senior IEEE members and industry engineers"
      ],
      photos: [
        {
          src: "assets/images/events/ieee-esyp-2024/cover.svg",
          alt: "IEEE ESYP Congress 2024",
          caption: "IEEE Education Engineering Student & Young Professionals Congress 2024"
        },
        {
          src: "assets/images/events/ieee-esyp-2024/photo-01.svg",
          alt: "IEEE ESYP Technical Plenary",
          caption: "Participating in sustainable technology plenary discussions and technical panels"
        },
        {
          src: "assets/images/events/ieee-esyp-2024/photo-02.svg",
          alt: "Student Branch Networking",
          caption: "Cross-university networking session with IEEE student branch leaders"
        },
        {
          src: "assets/images/events/ieee-esyp-2024/photo-03.svg",
          alt: "Young Professionals Roundtable",
          caption: "Deliberating career pathways and industrial mentorship at the Young Professionals forum"
        }
      ],
      links: [
        {
          label: "IEEE Sri Lanka Section",
          url: "https://ieee.lk"
        }
      ]
    },

    // EVENT 05: Round Table Conference 2026 (RTC '26)
    {
      id: "rtc-2026",
      title: "Round Table Conference 2026 (RTC '26)",
      year: "2026",
      location: "University of Moratuwa",
      subtitle: "Driving Change - Clean Energy Transition",
      role: "Attendee",
      coverImage: "assets/images/events/rtc-2026/cover.svg",
      summary: "Attended high-level discussions on powering Sri Lanka's clean energy transition, grid modernization, and distributed renewable integration.",
      description: "RTC '26 brought together policymakers, utility leaders from CEB, academic researchers, and energy sector innovators to address challenges and opportunities in accelerating Sri Lanka's renewable energy targets.",
      involvement: "Engaged in policy panel discussions, explored grid-scale battery storage deployments, and interacted with industry power systems engineers.",
      whatIGained: [
        "Exposure to national clean energy policy, renewable grid integration, and power systems challenges",
        "Technical insights into micro-grid stability and renewable tariff frameworks",
        "Industry connections across utility providers and green energy developers"
      ],
      highlights: [
        "Gained deep insights into national grid stability challenges under high renewable penetration",
        "Interacted with distinguished energy sector speakers and utility engineers",
        "Explored integration architectures for IoT-based smart metering and demand response"
      ],
      photos: [
        {
          src: "assets/images/events/rtc-2026/cover.svg",
          alt: "RTC '26 Conference Showcase",
          caption: "Round Table Conference 2026 • Driving Change - Powering Sri Lanka's Clean Energy Transition"
        },
        {
          src: "assets/images/events/rtc-2026/photo-01.svg",
          alt: "Energy Transition Panel",
          caption: "Attending high-level panel on distributed renewable generation and CEB grid integration"
        },
        {
          src: "assets/images/events/rtc-2026/photo-02.svg",
          alt: "Smart Grid Policy Deliberations",
          caption: "Discussion on battery energy storage systems (BESS) and national tariff models"
        },
        {
          src: "assets/images/events/rtc-2026/photo-03.svg",
          alt: "Industry Networking at RTC",
          caption: "Networking with power sector professionals and academic researchers"
        }
      ],
      links: [
        {
          label: "University of Moratuwa RTC Details",
          url: "https://uom.lk"
        }
      ]
    },

    // EVENT 06: EEES University of Peradeniya Leadership & Symposium
    {
      id: "eees-uop",
      title: "EEES Annual Technical Symposium & Industry Day",
      year: "2025 – 2026",
      location: "University of Peradeniya",
      subtitle: "Department of EEE Technical Forum",
      role: "Organizing Committee",
      coverImage: "assets/images/events/eees-uop/cover.svg",
      summary: "Serving as Secretary of the Electrical & Electronic Engineering Society (EEES), organizing academic conferences, symposiums, and industrial bootcamps.",
      description: "The Electrical and Electronic Engineering Society (EEES) at the University of Peradeniya coordinates all student activities, industry collaborations, academic symposiums, and skill-building bootcamps for the department.",
      involvement: "Directing administrative operations, symposium schedule management, guest keynote speaker hospitality, and inter-batch coordination.",
      whatIGained: [
        "Event planning and management for high-profile departmental symposiums",
        "Executive leadership, committee delegation, and official documentation",
        "Exposure to industry professionals and building corporate-academic partnerships"
      ],
      highlights: [
        "Elected Secretary for the 2025–2026 executive tenure",
        "Coordinated hands-on hardware workshops and guest industrial seminars for 200+ undergraduates",
        "Liaised between faculty academic heads and undergraduate batch representatives"
      ],
      photos: [
        {
          src: "assets/images/events/eees-uop/cover.svg",
          alt: "EEES Leadership Official Cover",
          caption: "Department of Electrical & Electronic Engineering Society Leadership"
        },
        {
          src: "assets/images/events/eees-uop/photo-01.svg",
          alt: "Annual General Meeting",
          caption: "Addressing the department assembly upon election as Secretary"
        },
        {
          src: "assets/images/events/eees-uop/photo-02.svg",
          alt: "Technical Industry Panel",
          caption: "Moderating industrial symposium panel with leading power and electronics industry leaders"
        },
        {
          src: "assets/images/events/eees-uop/photo-03.svg",
          alt: "Student Community Gathering",
          caption: "Leading annual departmental welcome and technical mentoring initiatives"
        }
      ],
      links: [
        {
          label: "Department of EEE Website",
          url: "https://ee.pdn.ac.lk"
        }
      ]
    },

    // EVENT 07: Old Anandian Engineers' Guild – 'Engineering Beyond'
    {
      id: "engineering-beyond",
      title: "Engineering Beyond Flagship Initiative",
      year: "2023 – 2024",
      location: "Colombo, Sri Lanka",
      subtitle: "National Mentorship & Career Guidance",
      role: "Organizing Committee",
      coverImage: "assets/images/events/engineering-beyond/cover.svg",
      summary: "Serving as Project Chairperson for 'Engineering Beyond', mentoring high school students and junior undergraduates on engineering career paths.",
      description: "Organized by the Old Anandian Engineers' Guild (OAEG) Student Chapter, 'Engineering Beyond' is a flagship national program providing school students and early undergraduates with practical roadmaps across civil, electrical, mechanical, and electronic disciplines.",
      involvement: "Project Chairperson (May 2023 – June 2023). Managed program design, speaker line-ups, online platforms, and volunteer coordination.",
      whatIGained: [
        "Team coordination and chairperson-level program management",
        "Public speaking, panel moderation, and student community empowerment",
        "Multi-stakeholder communication across alumni engineers and high school students"
      ],
      highlights: [
        "Spearheaded program delivery impacting over 500 aspiring physical science and engineering students",
        "Curated expert panels featuring distinguished academic researchers and engineering executives",
        "Recognized by the Old Anandian Engineers' Guild for exemplary youth leadership"
      ],
      photos: [
        {
          src: "assets/images/events/engineering-beyond/cover.svg",
          alt: "Engineering Beyond Event Cover",
          caption: "Engineering Beyond • Flagship Youth Engineering Mentorship Forum"
        },
        {
          src: "assets/images/events/engineering-beyond/photo-01.svg",
          alt: "Opening Address & Keynote",
          caption: "Chairperson's opening remarks to aspiring engineers and high school students"
        },
        {
          src: "assets/images/events/engineering-beyond/photo-02.svg",
          alt: "Mentorship Discussion Breakouts",
          caption: "Facilitating interactive Q&A breakouts with senior engineering professionals"
        },
        {
          src: "assets/images/events/engineering-beyond/photo-03.svg",
          alt: "Executive Committee Debrief",
          caption: "OAEG Student Chapter organizing committee post-event debrief"
        }
      ],
      links: []
    },

    // EVENT 08: SLIoT Challenge 2022
    {
      id: "sliot-2022",
      title: "Sri Lanka IoT Challenge 2022",
      year: "2022",
      location: "Colombo, Sri Lanka",
      subtitle: "National IoT Challenge (Open Category)",
      role: "Presenter",
      coverImage: "assets/images/events/sliot-2022/cover.svg",
      summary: "Secured 1st Runner-Up in the Open Category for developing the IoT-enabled Smart Solar Inverter distributed energy management platform.",
      description: "The Sri Lanka IoT Challenge, organized jointly by Sri Lanka Telecom (SLT-Mobitel) and the Department of Electronic & Telecommunication Engineering, evaluates transformative industrial and consumer IoT solutions built on custom hardware and software stacks.",
      involvement: "Developed hardware inverter control telemetry, MQTT broker communication scripts, and delivered live functional demos to judges.",
      whatIGained: [
        "Technical knowledge in real-time IoT micro-grid synchronization",
        "Competitive presentation and handling unexpected hardware challenges live",
        "Valuable exposure to industrial telecom executives and technology incubators"
      ],
      highlights: [
        "Won 1st Runner-Up in the competitive Open Category",
        "Successfully proved dynamic peer-to-peer load balancing between micro-inverters",
        "Awarded cash prize and technology incubator support by SLT-Mobitel"
      ],
      photos: [
        {
          src: "assets/images/events/sliot-2022/cover.svg",
          alt: "SLIoT Challenge 2022 Award",
          caption: "Receiving the 1st Runner-Up trophy at SLIoT Challenge 2022 (Open Category)"
        },
        {
          src: "assets/images/events/sliot-2022/photo-01.svg",
          alt: "Smart Solar Inverter Demonstration Rig",
          caption: "Testing distributed energy management and grid synchronization on the competition bench"
        },
        {
          src: "assets/images/events/sliot-2022/photo-02.svg",
          alt: "Final Stage Pitch Session",
          caption: "Pitching renewable micro-grid scalability to the telecom and technology judging panel"
        },
        {
          src: "assets/images/events/sliot-2022/photo-03.svg",
          alt: "Celebration with Officials",
          caption: "Podium celebration with SLT-Mobitel executive officials and university mentors"
        }
      ],
      links: [
        {
          label: "SLT-Mobitel IoT Portal",
          url: "https://www.sltmobitel.lk"
        }
      ]
    },

    // EVENT 09: Sasnaka Sansada Foundation Educational Outreach
    {
      id: "sasnaka-sansada",
      title: "Sasnaka Sansada National Educational Outreach",
      year: "2022 – 2024",
      location: "Rural Districts, Sri Lanka",
      subtitle: "Rural STEM Access & Teaching Initiative",
      role: "Volunteer",
      coverImage: "assets/images/events/sasnaka-sansada/cover.svg",
      summary: "Coordinating nationwide remedial teaching programs and motivational workshops for high school students in underserved rural schools.",
      description: "Sasnaka Sansada Foundation is one of Sri Lanka's foremost youth-led community organizations dedicated to uplifting rural education through structured remedial teaching, exam prep, and leadership development.",
      involvement: "National Project Coordinator for 'Niyatha Jaya Sadaha Maga' (2023/24) and 'Remedial Teaching Programs' (2023/24), coordinating logistics and teacher teams.",
      whatIGained: [
        "Grassroots volunteer mobilization and community-driven empathy",
        "Adaptive communication for students with limited STEM educational resources",
        "Logistical planning and team leadership across distributed field locations"
      ],
      highlights: [
        "Coordinated academic workshops across multiple rural school zones throughout the country",
        "Mobilized undergraduate volunteer teachers in physics, mathematics, and science",
        "Authored educational support guides distributed free of charge to underprivileged students"
      ],
      photos: [
        {
          src: "assets/images/events/sasnaka-sansada/cover.svg",
          alt: "Sasnaka Sansada Project Cover",
          caption: "Niyatha Jaya Sadaha Maga • Nationwide Educational Outreach Initiative"
        },
        {
          src: "assets/images/events/sasnaka-sansada/photo-01.svg",
          alt: "Rural Student Workshop",
          caption: "Conducting interactive physical science revision sessions in rural school auditoriums"
        },
        {
          src: "assets/images/events/sasnaka-sansada/photo-02.svg",
          alt: "Regional Teaching Program",
          caption: "Guiding A/L students through challenging physics theory and problem-solving techniques"
        },
        {
          src: "assets/images/events/sasnaka-sansada/photo-03.svg",
          alt: "Volunteer Corps Recognition",
          caption: "National coordination committee meeting with community foundation directors"
        }
      ],
      links: []
    },

    // EVENT 10: Department of EEE Hands-on PCB & Hardware Bootcamps
    {
      id: "pcb-bootcamp",
      title: "Department of EEE PCB & Hardware Bootcamps",
      year: "2024 – 2025",
      location: "Faculty of Engineering, UoP",
      subtitle: "Hands-on Technical Skills & Prototyping",
      role: "Presenter",
      coverImage: "assets/images/events/pcb-bootcamp/cover.svg",
      summary: "Coordinating and participating in rigorous hands-on PCB design, surface-mount soldering, and microcontroller hardware bring-up workshops.",
      description: "Hands-on engineering workshops organized within the Department of Electrical & Electronic Engineering, bridging theoretical analog/digital circuit concepts with rapid physical prototyping in KiCAD, reflow soldering, and logic analyzer debugging.",
      involvement: "Conducted peer-assisted KiCAD schematic design tutorials, guided junior undergraduates in 4-layer PCB design rules, and assisted in laboratory equipment calibration.",
      whatIGained: [
        "Instructional communication and breaking down complex electronics concepts",
        "Laboratory safety, SMD manufacturing standards, and bench debugging mastery",
        "Fostering a collaborative maker mindset among engineering peers"
      ],
      highlights: [
        "Trained junior undergraduates in SMD component soldering, hot-air rework, and PCB inspection",
        "Demonstrated oscilloscope high-speed signal integrity and bus probing techniques",
        "Strengthened departmental Maker culture and hands-on laboratory readiness"
      ],
      photos: [
        {
          src: "assets/images/events/pcb-bootcamp/cover.svg",
          alt: "Hardware Lab & PCB Prototyping",
          caption: "Department of EEE Electronics Prototyping & PCB Design Lab"
        },
        {
          src: "assets/images/events/pcb-bootcamp/photo-01.svg",
          alt: "Schematic Capture in KiCAD",
          caption: "Collaborative schematic capture and 4-layer PCB trace layout in the computer lab"
        },
        {
          src: "assets/images/events/pcb-bootcamp/photo-02.svg",
          alt: "Surface-Mount SMD Soldering",
          caption: "Hands-on microscope soldering of 0603 passive components and QFP microcontrollers"
        },
        {
          src: "assets/images/events/pcb-bootcamp/photo-03.svg",
          alt: "Oscilloscope Hardware Debugging",
          caption: "Testing SPI/UART bus waveforms and signal ripple on digital storage oscilloscopes"
        }
      ],
      links: []
    },

    // EVENT 11: Sri Lanka Life Saving (ILS) & Surf Bronze Championship
    {
      id: "surf-lifesaving",
      title: "International Surf Lifeguarding & Bronze Medal",
      year: "2018 – 2022",
      location: "Coastal Bases, Sri Lanka",
      subtitle: "Aquatic Safety & Voluntary Beach Patrol",
      role: "Volunteer",
      coverImage: "assets/images/events/surf-lifesaving/cover.svg",
      summary: "Dedicated 4+ years to coastal surf patrol, aquatic rescue operations, and earning the prestigious ILS Surf Bronze Medal.",
      description: "Affiliated with the International Life Saving Federation (ILS), Royal Life Saving (Commonwealth), and IMRF (UK), surf lifeguards undergo rigorous open-water physical conditioning, tube/board rescue drills, spinal management, and resuscitation examinations.",
      involvement: "Qualified ILS Surf Lifeguard and active coastal patrol crew member, conducting ocean rescues and public safety education along exposed beaches.",
      whatIGained: [
        "High-stress decision making, situational alertness, and physical resilience",
        "Team coordination during critical emergency rescue scenarios",
        "Lifelong commitment to humanitarian service and community safety"
      ],
      highlights: [
        "Awarded Surf Bronze Medalist (2019-2020) upon passing international standards",
        "Completed 4+ years of active voluntary weekend surf beach patrols",
        "Certified in open-water rescue, resuscitation (CPR), and marine emergency triage"
      ],
      photos: [
        {
          src: "assets/images/events/surf-lifesaving/cover.svg",
          alt: "ILS Surf Lifeguard Bronze Cover",
          caption: "International Life Saving Federation (ILS) Surf Bronze Medalist Recognition"
        },
        {
          src: "assets/images/events/surf-lifesaving/photo-01.svg",
          alt: "Coastal Surf Rescue Drill",
          caption: "Open-water rescue board drills and rip current navigation off the southern coast"
        },
        {
          src: "assets/images/events/surf-lifesaving/photo-02.svg",
          alt: "First Aid & Aquatic Resuscitation",
          caption: "Advanced resuscitation and emergency medical triage certification exercises"
        },
        {
          src: "assets/images/events/surf-lifesaving/photo-03.svg",
          alt: "National Lifesaving Championship",
          caption: "National lifesaving awards ceremony celebrating coastal volunteer lifesavers"
        }
      ],
      links: []
    },

    // EVENT 12: Ananda College Science Union & Astronomy Camps
    {
      id: "science-union",
      title: "Ananda College Science Union Leadership",
      year: "2020 – 2022",
      location: "Colombo 10",
      subtitle: "National Science Day & Astronomy Camps",
      role: "Representative",
      coverImage: "assets/images/events/science-union/cover.svg",
      summary: "Vice President of the Science Union, spearheading annual national science exhibitions, night astronomy camps, and student physics coaching.",
      description: "The Science Union of Ananda College is one of the island's most storied student scientific societies, fostering excellence in physical sciences, research, and astronomy through annual competitions and hands-on laboratory expos.",
      involvement: "Vice President (2020–2021) and Physics Subject Coordinator (2022–2023). Organized the college Science Day, public lectures, and telescope observation nights.",
      whatIGained: [
        "Leadership and representation across prestigious school scientific bodies",
        "Organizing large-scale student conferences and overnight educational camps",
        "Public engagement and inspiring young learners in physical sciences"
      ],
      highlights: [
        "Elected Vice President of the Ananda College Science Union",
        "Organized practical physics demonstration stalls for thousands of visiting school delegations",
        "Conducted nighttime celestial observation sessions using equatorial reflecting telescopes"
      ],
      photos: [
        {
          src: "assets/images/events/science-union/cover.svg",
          alt: "Science Union Leadership Cover",
          caption: "Ananda College Science Union & Astronomy Society Leadership"
        },
        {
          src: "assets/images/events/science-union/photo-01.svg",
          alt: "Annual Science Exhibition",
          caption: "Showcasing live electromagnetic physics demonstrations at the college science exhibition"
        },
        {
          src: "assets/images/events/science-union/photo-02.svg",
          alt: "Night Sky Astronomy Observation",
          caption: "Aligning optical reflecting telescopes during the annual astronomy observation camp"
        },
        {
          src: "assets/images/events/science-union/photo-03.svg",
          alt: "Physics Revision Coaching",
          caption: "Conducting revision seminars for G.C.E. A/L physical science candidates"
        }
      ],
      links: []
    }
  ],

  // 5. ACHIEVEMENTS & AWARDS (CARD GRID)
  // ----------------------------------------------------------------------------
  achievements: [
    {
      year: "2026",
      title: "1st Runner-Up – UPAA USA Innovation Competition (I-to-I)",
      issuer: "University of Peradeniya Alumni Association (UPAA) USA",
      description: "Awarded for 'FloodLink'—a low-cost, LoRa-based real-time flood monitoring and prediction system combining IoT sensing and ML for disaster preparedness.",
      badge: "1st Runner-Up",
      certificateUrl: "#",
      coverImage: "assets/images/events/upaa-usa-2026/cover.svg"
    },
    {
      year: "2025",
      title: "Top 5 Global Finalist – Singapore AUV Challenge (SAUVC 2025)",
      issuer: "IEEE OES & SAUVC International Robotics Committee, Singapore",
      description: "Engineered an Autonomous Underwater Vehicle capable of computer vision navigation, embedded control, and mission planning, competing against international universities.",
      badge: "Top 5 Global Finalist",
      certificateUrl: "#",
      coverImage: "assets/images/events/sauvc-2025/cover.svg"
    },
    {
      year: "2025",
      title: "Official Prototype Showcase at EngEx 2025",
      issuer: "Faculty of Engineering, University of Peradeniya",
      description: "Selected to exhibit 'NODE 1 Smart Power Socket'—an IoT energy management and power-cut safety hardware system at the national engineering exhibition.",
      badge: "Prototype Showcase",
      certificateUrl: "#",
      coverImage: "assets/images/events/engex-2025/cover.svg"
    },
    {
      year: "2022",
      title: "1st Runner-Up – SLIoT Challenge 2022 (Open Category)",
      issuer: "Sri Lanka Telecom (SLT-Mobitel) & University of Moratuwa",
      description: "Awarded for developing 'Smart Solar Inverter', an IoT-enabled distributed energy management platform for interconnected renewable solar micro-grids.",
      badge: "1st Runner-Up",
      certificateUrl: "#",
      coverImage: "assets/images/events/sliot-2022/cover.svg"
    },
    {
      year: "2020",
      title: "ILS Surf Lifeguard & Surf Bronze Medalist",
      issuer: "International Life Saving Federation (ILS) / Sri Lanka Life Saving",
      description: "Successfully completed ILS Surf Lifeguard examination. Full member affiliated with Royal Life Saving (Commonwealth) and International Maritime Rescue Federation (IMRF - UK).",
      badge: "Bronze Medalist",
      certificateUrl: "#",
      coverImage: "assets/images/events/surf-lifesaving/cover.svg"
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
      id: "vol-sasnaka",
      title: "Sasnaka Sansada National Educational Outreach",
      role: "National Project Coordinator",
      organization: "Sasnaka Sansada Foundation",
      period: "2022 – 2024",
      description: "Organized and managed nationwide remedial teaching programs and educational development seminars for high school students in rural and underserved districts across Sri Lanka.",
      impact: "Reached thousands of students nationwide with free mathematics, science, and higher education guidance.",
      gallery: [
        { title: "National Outreach Seminar", caption: "Coordinating student seminars", image: "assets/images/vol-1.svg" },
        { title: "Remedial Program", caption: "Conducting academic workshops", image: "assets/images/vol-2.svg" }
      ]
    },
    {
      id: "vol-lifesaving",
      title: "International Surf Lifeguarding & Aquatic Safety",
      role: "ILS Certified Surf Lifeguard & Bronze Medalist",
      organization: "Sri Lanka Life Saving / International Life Saving Federation (ILS)",
      period: "2018 – 2022",
      description: "Served as a qualified surf lifeguard providing coastal aquatic safety, emergency medical response, and public water safety awareness.",
      impact: "Dedicated 4+ years to coastal patrol, water rescue operations, and youth lifesaving training.",
      gallery: [
        { title: "Coastal Patrol", caption: "Surf rescue training and patrol", image: "assets/images/vol-3.svg" }
      ]
    },
    {
      id: "vol-ananda-science",
      title: "Ananda College Science Union & Teaching Programs",
      role: "Vice President & Physics Lead",
      organization: "Ananda College, Colombo 10",
      period: "2020 – 2022",
      description: "Elected Vice President of the Science Union. Organized national science exhibitions, astronomy camps, and volunteered as a physics teacher for A/L physical science students.",
      impact: "Mentored hundreds of school students in advanced physics concepts and practical laboratory techniques.",
      gallery: []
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
    formAction: "https://formspree.io/f/placeholder",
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
