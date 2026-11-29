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
        "id": "project-emg-prosthetic-hand",
        "title": "EMG-Based Prosthetic Hand Control System",
        "category": "Biomedical Engineering & Robotics",
        "badge": "",
        "projectType": "Final Year Research Project",
        "status": "Ongoing – Phase 1",
        "duration": "",
        "featured": true,
        "customPageUrl": "",
        "summary": "Turning human muscle signals into meaningful hand movements through biomedical signal processing, machine learning, and embedded intelligence.",
        "image": "assets/images/projects/1_EMG Prosthetic Hand/1.jpeg",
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
        "category": "IoT & Smart Consumer Electronics",
        "badge": "",
        "projectType": "Hardware Product Development",
        "status": "",
        "duration": "",
        "featured": true,
        "customPageUrl": "",
        "summary": "A smart, connected power socket that brings remote control, intelligent automation, and power management to everyday electrical appliances.",
        "image": "assets/images/projects/2_NODE 1 – Smart & Intelligent Power Socket/1.jpeg",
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
            "ESP32",
            "Embedded Systems",
            "IoT Connectivity",
            "PCB Design",
            "Web Application Integration",
            "Hardware Prototyping",
            "Smart Energy Management"
        ],
        "team": [
            "Nodamic Engineering Team"
        ],
        "projectUrl": "",
        "githubUrl": "",
        "demoUrl": "",
        "documentationUrl": "",
        "linkedinUrl": "",
        "fullDetails": {
            "overview": "NODE 1 is designed to make ordinary electrical appliances smarter, safer, and more accessible. It allows users to remotely control their devices, automate daily routines, and stay informed about power interruptions and changing weather conditions.\n\nWith its compact, plug-and-play design, NODE 1 brings smart home functionality to everyday appliances without requiring complex installation.",
            "technicalApproach": "Built around an ESP32-based embedded system, NODE 1 integrates wireless connectivity, intelligent power management, and a web-based control interface within a compact device.\n\nThe development process combines custom PCB design, embedded firmware development, web application integration, enclosure design, and hardware prototyping.",
            "keyFocusAreas": [],
            "keyFeatures": [
                "Remote appliance control from anywhere.",
                "Smart scheduling for automated power management.",
                "Power cut detection and notifications.",
                "Weather-based alerts for environmental awareness.",
                "Web-based control and monitoring interface.",
                "Compact, plug-and-play product design."
            ],
            "myContributions": "",
            "designAndDevelopment": "NODE 1 was developed from an initial concept into a physical smart socket prototype, combining custom-designed electronics, PCB fabrication, hardware assembly, and enclosure development. The design focuses on integrating functionality and usability into a compact, modern consumer product.",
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
        "category": "Embedded Systems & Product Development",
        "badge": "V2.0",
        "projectType": "",
        "status": "",
        "duration": "",
        "featured": true,
        "customPageUrl": "projects/bottlemate-v2/index.html",
        "summary": "A connected hydration base that tracks actual water intake, adapts reminders and synchronises with an Android companion app.",
        "image": "projects/bottlemate-v2/1.jpg",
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
        "githubUrl": "",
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
        "id": "project-autonomous-underwater-vehicle-auv-team-yathra",
        "title": "Autonomous Underwater Vehicle (AUV) – Team Yathra",
        "category": "Autonomous Robotics & Marine Systems",
        "badge": "",
        "projectType": "International Robotics Competition",
        "status": "",
        "duration": "Oct 2024 – Apr 2025",
        "featured": true,
        "customPageUrl": "",
        "summary": "An autonomous underwater robotic vehicle developed for intelligent navigation and mission-based operations in underwater environments.",
        "image": "assets/images/projects/4_Autonomous Underwater Vehicle (AUV) – Team Yathra/1.jpg",
        "images": [
            "assets/images/projects/4_Autonomous Underwater Vehicle (AUV) – Team Yathra/1.jpg",
            "assets/images/projects/4_Autonomous Underwater Vehicle (AUV) – Team Yathra/2.jpg",
            "assets/images/projects/4_Autonomous Underwater Vehicle (AUV) – Team Yathra/3.jpg"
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
        "githubUrl": "",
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
        "id": "project-floodlink-real-time-flood-monitoring-prediction-system",
        "title": "FloodLink – Real-Time Flood Monitoring & Prediction System",
        "category": "IoT & Environmental Monitoring",
        "badge": "",
        "projectType": "Team Innovation Project",
        "status": "",
        "duration": "Jun 2025 – Feb 2026",
        "featured": true,
        "customPageUrl": "",
        "summary": "A low-cost, IoT-based flood early warning system combining long-range wireless communication and machine learning to monitor river water levels and predict flood risks.",
        "image": "assets/images/projects/5_FloodLink – Real-Time Flood Monitoring & Prediction System/1.jpg",
        "images": [
            "assets/images/projects/5_FloodLink – Real-Time Flood Monitoring & Prediction System/1.jpg",
            "assets/images/projects/5_FloodLink – Real-Time Flood Monitoring & Prediction System/2.jpg",
            "assets/images/projects/5_FloodLink – Real-Time Flood Monitoring & Prediction System/3.jpg",
            "assets/images/projects/5_FloodLink – Real-Time Flood Monitoring & Prediction System/4.jpg",
            "assets/images/projects/5_FloodLink – Real-Time Flood Monitoring & Prediction System/5.jpg",
            "assets/images/projects/5_FloodLink – Real-Time Flood Monitoring & Prediction System/6.jpg",
            "assets/images/projects/5_FloodLink – Real-Time Flood Monitoring & Prediction System/7.jpg",
            "assets/images/projects/5_FloodLink – Real-Time Flood Monitoring & Prediction System/8.jpg"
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
        "githubUrl": "",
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
        "id": "project-smart-voice-based-attendance-system",
        "title": "Smart Voice-Based Attendance System",
        "category": "Digital Signal Processing & Machine Learning",
        "badge": "",
        "projectType": "Academic Team Project",
        "status": "",
        "duration": "Aug 2025 – Oct 2025",
        "featured": true,
        "customPageUrl": "",
        "summary": "An intelligent attendance system that uses voice biometrics and speech signal processing to automatically identify individuals and record attendance.",
        "image": "assets/images/projects/6_Smart Voice-Based Attendance System/1.jpg",
        "images": [
            "assets/images/projects/6_Smart Voice-Based Attendance System/1.jpg",
            "assets/images/projects/6_Smart Voice-Based Attendance System/2.jpg",
            "assets/images/projects/6_Smart Voice-Based Attendance System/3.jpg",
            "assets/images/projects/6_Smart Voice-Based Attendance System/4.jpg"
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
        "id": "project-bottle-mate-v1-0-adaptive-hydration-monitoring-system",
        "title": "Bottle Mate V1.0 – Adaptive Hydration Monitoring System",
        "category": "Embedded Systems & Smart Consumer Electronics",
        "badge": "",
        "projectType": "Embedded Hardware Product Development",
        "status": "V1.0 – Completed Prototype",
        "duration": "",
        "featured": true,
        "customPageUrl": "",
        "summary": "A smart water bottle base that monitors actual water consumption and delivers adaptive hydration reminders based on drinking behaviour and environmental conditions.",
        "image": "assets/images/projects/7_Bottle Mate V1.0 – Adaptive Hydration Monitoring System/1.jpeg",
        "images": [
            "assets/images/projects/7_Bottle Mate V1.0 – Adaptive Hydration Monitoring System/1.jpeg",
            "assets/images/projects/7_Bottle Mate V1.0 – Adaptive Hydration Monitoring System/2.jpeg",
            "assets/images/projects/7_Bottle Mate V1.0 – Adaptive Hydration Monitoring System/3.jpeg",
            "assets/images/projects/7_Bottle Mate V1.0 – Adaptive Hydration Monitoring System/4.jpg",
            "assets/images/projects/7_Bottle Mate V1.0 – Adaptive Hydration Monitoring System/5.jpeg",
            "assets/images/projects/7_Bottle Mate V1.0 – Adaptive Hydration Monitoring System/6.jpeg",
            "assets/images/projects/7_Bottle Mate V1.0 – Adaptive Hydration Monitoring System/7.jpeg"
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
        "githubUrl": "",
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
        "id": "project-buzzer-system",
        "title": "Quiz Buzzer System – FinLit Expo 2026",
        "category": "Electronics & Hardware Systems",
        "badge": "",
        "projectType": "Event-based Team Project",
        "status": "",
        "duration": "",
        "featured": true,
        "customPageUrl": "",
        "summary": "A plug-and-play, three-team quiz buzzer system built for reliable first-press detection and fair competition at FinLit Expo 2026.",
        "image": "assets/images/projects/8_Buzzer_system/8_Buzzer system/1.jpg",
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
        "githubUrl": "",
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
        "id": "project-rpm-induction-sensor-electromagnetic-speed-measurement-system",
        "title": "RPM Induction Sensor – Electromagnetic Speed Measurement System",
        "category": "Instrumentation & Sensor Design",
        "badge": "",
        "projectType": "Academic Team Project",
        "status": "",
        "duration": "",
        "featured": true,
        "customPageUrl": "",
        "summary": "A non-contact rotational speed measurement system using electromagnetic induction and experimental calibration to convert rotational speed into measurable voltage signals.",
        "image": "assets/images/projects/9_RPM Induction Sensor – Electromagnetic Speed Measurement System/1.jpg",
        "images": [
            "assets/images/projects/9_RPM Induction Sensor – Electromagnetic Speed Measurement System/1.jpg",
            "assets/images/projects/9_RPM Induction Sensor – Electromagnetic Speed Measurement System/2.jpg",
            "assets/images/projects/9_RPM Induction Sensor – Electromagnetic Speed Measurement System/3.jpg",
            "assets/images/projects/9_RPM Induction Sensor – Electromagnetic Speed Measurement System/4.jpg",
            "assets/images/projects/9_RPM Induction Sensor – Electromagnetic Speed Measurement System/5.jpg",
            "assets/images/projects/9_RPM Induction Sensor – Electromagnetic Speed Measurement System/6.jpg"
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
        "githubUrl": "",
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
        "category": "Power Electronics & Smart Energy Systems",
        "badge": "",
        "projectType": "Engineering Innovation Project",
        "status": "",
        "duration": "",
        "featured": true,
        "customPageUrl": "",
        "summary": "An IoT-enabled solar energy management system designed to optimise power utilisation through intelligent communication and coordination between multiple inverters.",
        "image": "assets/images/projects/10_Smart Solar Inverter – Intelligent Energy Management System/1.jpeg",
        "images": [
            "assets/images/projects/10_Smart Solar Inverter – Intelligent Energy Management System/1.jpeg",
            "assets/images/projects/10_Smart Solar Inverter – Intelligent Energy Management System/2.jpeg",
            "assets/images/projects/10_Smart Solar Inverter – Intelligent Energy Management System/3.jpeg",
            "assets/images/projects/10_Smart Solar Inverter – Intelligent Energy Management System/4.jpeg",
            "assets/images/projects/10_Smart Solar Inverter – Intelligent Energy Management System/5.jpeg"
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
    }
],

  // ----------------------------------------------------------------------------
  // 4. EVENTS & ENGAGEMENTS (EVENTS · PEOPLE · PROFESSIONAL GROWTH)
  // ----------------------------------------------------------------------------
  engagements: [
    {
        "id": "1-sauvc-2025",
        "title": "Singapore AUV Challenge (SAUVC 2025)",
        "year": "2025",
        "location": "Singapore",
        "subtitle": "International Autonomous Marine Robotics Competition",
        "role": "Participant",
        "coverImage": "assets/images/events/1_SAUVC 2025/1.svg",
        "summary": "Representing Sri Lanka on the global stage, competing with an Autonomous Underwater Vehicle against international universities.",
        "description": "The Singapore Autonomous Underwater Vehicle Challenge (SAUVC) tests student engineering teams worldwide in designing and executing an AUV capable of navigating complex subsea obstacle courses, acoustic localization, underwater docking, and object manipulation with zero human intervention or tether.",
        "involvement": "Led the subsea computer vision pipeline, microcontroller communication architecture, and mission telemetry testing during the trial and competition rounds in Singapore.",
        "whatIGained": [
            "Autonomous systems validation in high-pressure competition environments",
            "Cross-border technical exchange with international robotics teams",
            "Subsea embedded vision and acoustic localization experience",
            "High-stakes team coordination across rapid mission turnaround cycles"
        ],
        "highlights": [
            "Achieved Top 5 Global Finalist among international university robotics teams",
            "Successfully executed autonomous acoustic pinger tracking and vision-guided gate navigation",
            "Validated custom waterproof electronics hull with zero leakage across all pressurized pool runs"
        ],
        "photos": [
            {
                "src": "assets/images/events/1_SAUVC 2025/1.svg",
                "alt": "Singapore AUV Challenge (SAUVC 2025) - Photo 1",
                "caption": "Singapore AUV Challenge (SAUVC 2025) • Official Showcase"
            },
            {
                "src": "assets/images/events/1_SAUVC 2025/2.svg",
                "alt": "Singapore AUV Challenge (SAUVC 2025) - Photo 2",
                "caption": "Singapore AUV Challenge (SAUVC 2025) • Photograph 2"
            },
            {
                "src": "assets/images/events/1_SAUVC 2025/3.svg",
                "alt": "Singapore AUV Challenge (SAUVC 2025) - Photo 3",
                "caption": "Singapore AUV Challenge (SAUVC 2025) • Photograph 3"
            },
            {
                "src": "assets/images/events/1_SAUVC 2025/4.svg",
                "alt": "Singapore AUV Challenge (SAUVC 2025) - Photo 4",
                "caption": "Singapore AUV Challenge (SAUVC 2025) • Photograph 4"
            }
        ],
        "links": [
            {
                "label": "SAUVC Official Portal",
                "url": "https://sauvc.org"
            },
            {
                "label": "Project Technical Overview",
                "url": "https://sites.google.com/view/sithumvitharana-fyp/"
            }
        ]
    },
    {
        "id": "2-round-table-conference-2026",
        "title": "Round Table Conference 2026 (RTC '26)",
        "year": "2026",
        "location": "University of Moratuwa",
        "subtitle": "Powering Sri Lanka's Clean Energy Transition",
        "role": "Attendee",
        "coverImage": "assets/images/events/2_Round Table Conference 2026/1.svg",
        "summary": "Attended high-level discussions on powering Sri Lanka's clean energy transition, grid modernization, and distributed renewable integration.",
        "description": "RTC '26 brought together policymakers, utility leaders from CEB, academic researchers, and energy sector innovators to address challenges and opportunities in accelerating Sri Lanka's renewable energy targets.",
        "involvement": "Engaged in policy panel discussions, explored grid-scale battery storage deployments, and interacted with industry power systems engineers.",
        "whatIGained": [
            "Exposure to national clean energy policy, renewable grid integration, and power systems challenges",
            "Technical insights into micro-grid stability and renewable tariff frameworks",
            "Industry connections across utility providers and green energy developers"
        ],
        "highlights": [
            "Gained deep insights into national grid stability challenges under high renewable penetration",
            "Interacted with distinguished energy sector speakers and utility engineers",
            "Explored integration architectures for IoT-based smart metering and demand response"
        ],
        "photos": [
            {
                "src": "assets/images/events/2_Round Table Conference 2026/1.svg",
                "alt": "Round Table Conference 2026 (RTC '26) - Photo 1",
                "caption": "Round Table Conference 2026 (RTC '26) • Official Showcase"
            },
            {
                "src": "assets/images/events/2_Round Table Conference 2026/2.svg",
                "alt": "Round Table Conference 2026 (RTC '26) - Photo 2",
                "caption": "Round Table Conference 2026 (RTC '26) • Photograph 2"
            },
            {
                "src": "assets/images/events/2_Round Table Conference 2026/3.svg",
                "alt": "Round Table Conference 2026 (RTC '26) - Photo 3",
                "caption": "Round Table Conference 2026 (RTC '26) • Photograph 3"
            },
            {
                "src": "assets/images/events/2_Round Table Conference 2026/4.svg",
                "alt": "Round Table Conference 2026 (RTC '26) - Photo 4",
                "caption": "Round Table Conference 2026 (RTC '26) • Photograph 4"
            }
        ],
        "links": [
            {
                "label": "University of Moratuwa RTC Details",
                "url": "https://uom.lk"
            }
        ]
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
        "coverImage": "assets/images/achievements/1_UPAA USA 2026/1.svg",
        "photos": [
            "assets/images/achievements/1_UPAA USA 2026/1.svg",
            "assets/images/achievements/1_UPAA USA 2026/2.svg"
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
        "coverImage": "assets/images/achievements/2_SAUVC 2025/1.svg",
        "photos": [
            "assets/images/achievements/2_SAUVC 2025/1.svg",
            "assets/images/achievements/2_SAUVC 2025/2.svg"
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
        "coverImage": "assets/images/achievements/3_EngEx 2025/1.svg",
        "photos": [
            "assets/images/achievements/3_EngEx 2025/1.svg",
            "assets/images/achievements/3_EngEx 2025/2.svg"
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
        "coverImage": "assets/images/achievements/4_SLIoT 2022/1.svg",
        "photos": [
            "assets/images/achievements/4_SLIoT 2022/1.svg",
            "assets/images/achievements/4_SLIoT 2022/2.svg"
        ]
    },
    {
        "id": "ach-ils-surf-lifeguard-2020",
        "year": "2020",
        "title": "ILS Surf Lifeguard & Surf Bronze Medalist",
        "issuer": "International Life Saving Federation (ILS) / Sri Lanka Life Saving",
        "description": "Successfully completed ILS Surf Lifeguard examination. Full member affiliated with Royal Life Saving (Commonwealth) and International Maritime Rescue Federation (IMRF - UK).",
        "badge": "Bronze Medalist",
        "certificateUrl": "#",
        "coverImage": "assets/images/achievements/5_ILS Surf Lifeguard 2020/1.svg",
        "photos": [
            "assets/images/achievements/5_ILS Surf Lifeguard 2020/1.svg",
            "assets/images/achievements/5_ILS Surf Lifeguard 2020/2.svg"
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
