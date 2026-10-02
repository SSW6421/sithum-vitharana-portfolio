/**
 * ==============================================================================
 * PORTFOLIO DATA STORE (data.js)
 * ==============================================================================
 * All content rendered across the portfolio is managed centrally in this file.
 * To update any section (Hero, About, Projects, Timeline, Skills, etc.), simply
 * modify the corresponding object or array below.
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
    institution: "Faculty of Engineering, University of Moratuwa",
    location: "Colombo, Sri Lanka",
    
    // Hero Section specific copy
    heroIntroPrefix: "Introducing",
    heroHeadline: "Electrical & Electronic Engineer, based in Colombo.",
    heroBio: "I engineer high-reliability embedded firmware, precision analog & power circuitry, and intelligent control systems. Constantly exploring the edge between hardware architecture and computational intelligence.",
    heroCtaText: "Explore My Work",
    heroCtaTarget: "#projects",
    
    status: {
      isAvailable: true,
      text: "Open for Research Internships & Engineering Collaborations",
    },
    
    // Portrait image for the hero section (Transparent Cutout, No Boxed Background)
    avatar: "assets/images/sithum-hero-side.png",
    cvPath: "assets/cv/Sithum_Vitharana_CV.pdf",
    
    // Social / Professional profile links
    socialLinks: [
      {
        platform: "LinkedIn",
        url: "https://linkedin.com",
        icon: "linkedin",
        ariaLabel: "View LinkedIn Profile"
      },
      {
        platform: "GitHub",
        url: "https://github.com",
        icon: "github",
        ariaLabel: "View GitHub Profile"
      },
      {
        platform: "Email",
        url: "mailto:sithum.vitharana.placeholder@gmail.com",
        icon: "mail",
        ariaLabel: "Send an Email"
      },
      {
        platform: "ResearchGate",
        url: "https://researchgate.net",
        icon: "book-open",
        ariaLabel: "View ResearchGate Profile"
      }
    ]
  },

  // ----------------------------------------------------------------------------
  // 2. HERO HIGHLIGHT STATS
  // ----------------------------------------------------------------------------
  heroStats: [
    { label: "Engineering Major", value: "B.Sc. Eng (Hons) EE" },
    { label: "Focus Areas", value: "Embedded Systems & Control" },
    { label: "Key Projects", value: "08+ Built" },
    { label: "Academic Standing", value: "Dean's List Honoree" }
  ],

  // ----------------------------------------------------------------------------
  // 3. ABOUT SECTION
  // ----------------------------------------------------------------------------
  about: {
    title: "About Me",
    subtitle: "ACADEMIC BACKGROUND & ENGINEERING PHILOSOPHY",
    avatar: "assets/images/sithum-portrait.png",
    paragraphs: [
      "I am an Electrical and Electronic Engineering undergraduate dedicated to understanding physical systems at their fundamental level and translating theoretical principles into reliable hardware and firmware.",
      "My core academic and practical interests lie at the intersection of embedded microcontrollers, power electronics, digital signal processing, and robotics. I enjoy working through the entire design lifecycle—from schematic capture and PCB layout to low-level C/C++ firmware development and testing.",
      "Currently exploring efficient control algorithms, IoT-enabled power monitoring systems, and hardware-accelerated computation. Always eager to collaborate on challenging multidisciplinary engineering problems."
    ],
    education: [
      {
        degree: "B.Sc. (Hons) in Electrical & Electronic Engineering",
        institution: "University of Moratuwa",
        period: "2023 – Present (Expected 2027)",
        gpa: "GPA: 3.92 / 4.00 (Ranked Top 5%)",
        highlights: [
          "Relevant Coursework: Microcontrollers & Embedded Systems, Signals & Systems, Power Electronics, Analog Circuit Design, Control Systems Engineering, Digital Logic Design.",
          "Dean's Commendation for Academic Excellence across multiple semesters."
        ]
      },
      {
        degree: "G.C.E. Advanced Level (Physical Science Stream)",
        institution: "Ananda College, Colombo",
        period: "2019 – 2021",
        gpa: "3 As (Island Rank: Top 50)",
        highlights: [
          "Distinction in Combined Mathematics, Higher Physics, and Chemistry.",
          "Captain of the College Science and Astronomy Society."
        ]
      }
    ],
    researchInterests: [
      "Real-Time Embedded Firmware (ARM Cortex-M / RTOS)",
      "Power Converters & Smart Grid Monitoring",
      "Model Predictive Control & Robotics Kinematics",
      "Low-Power IoT Telemetry & Industrial Sensors",
      "FPGA-Based Digital System Design"
    ]
  },

  // ----------------------------------------------------------------------------
  // 4. PROJECTS SECTION
  // ----------------------------------------------------------------------------
  projects: [
    {
      id: "project-1",
      title: "Autonomous Grid-Tied Solar Inverter with MPPT & Telemetry",
      category: "Power Electronics & Embedded",
      featured: true,
      summary: "Designed and implemented a 500W pure sine wave inverter featuring Perturb & Observe MPPT tracking, STM32 real-time control, and CAN-bus telemetry.",
      image: "assets/images/project-inverter.svg",
      tags: ["STM32", "Power Electronics", "Altium Designer", "C/C++", "FreeRTOS", "CAN Bus"],
      demoUrl: "https://github.com",
      githubUrl: "https://github.com",
      fullDetails: {
        problemStatement: "Small-scale renewable setups often suffer from inefficient power conversion during partial shading and lack robust hardware-level overcurrent/thermal protection diagnostics.",
        architecture: "Employed a two-stage topology: a synchronous boost converter for MPPT voltage stepping followed by a full-bridge H-bridge SPWM DC-AC inverter driven by isolated gate drivers.",
        keyFeatures: [
          "94.2% peak conversion efficiency with 20kHz SPWM switching frequency.",
          "Dual-core interrupt handling on STM32F4 for sub-millisecond fault cut-off.",
          "Custom 4-layer PCB with dedicated power plane thermal relief and low EMI footprint.",
          "Real-time OLED diagnostic HUD and remote CAN bus telemetry uplink."
        ],
        outcomes: "Successfully validated on laboratory resistive/inductive loads with THD under 3.2% conforming to grid standards."
      }
    },
    {
      id: "project-2",
      title: "Dual-Axis Robotic Arm with Inverse Kinematics on FPGA",
      category: "Robotics & Digital Systems",
      featured: false,
      summary: "Hardware-accelerated coordinate computation and closed-loop PID servo positioning implemented in Verilog on a Xilinx Artix-7 FPGA.",
      image: "assets/images/project-robotics.svg",
      tags: ["Verilog", "FPGA", "Xilinx Vivado", "Control Systems", "MATLAB / Simulink"],
      demoUrl: "",
      githubUrl: "https://github.com",
      fullDetails: {
        problemStatement: "High-speed multi-axis robotic manipulation requires sub-microsecond inverse kinematic coordinate resolution that bottlenecks conventional single-core microcontrollers.",
        architecture: "Pipelined fixed-point CORDIC trigonometric engine synthesized on FPGA fabric connected to high-resolution quadrature encoder feedback channels.",
        keyFeatures: [
          "Fixed-point CORDIC algorithm executing trigonometric transformations in 14 clock cycles at 100MHz.",
          "Optical encoder quadrature decoding with 4096 pulses-per-revolution precision.",
          "MATLAB Simulink simulation model validated against real-world physical prototype."
        ],
        outcomes: "Achieved 0.15mm repeatable trajectory precision with zero MCU processing overhead."
      }
    },
    {
      id: "project-3",
      title: "Industrial LoRaWAN Environmental Monitoring Node",
      category: "IoT & Instrumentation",
      featured: false,
      summary: "Ultra-low power remote sensing station measuring air quality, vibration, and ambient metrics with 2+ years expected battery lifetime on solar backup.",
      image: "assets/images/project-iot.svg",
      tags: ["ESP32", "LoRaWAN", "Sensors", "KiCAD", "Python Backend", "Grafana"],
      demoUrl: "",
      githubUrl: "https://github.com",
      fullDetails: {
        problemStatement: "Off-grid agricultural and industrial substations lack low-bandwidth, non-cellular telemetric monitoring without expensive infrastructure.",
        architecture: "Custom KiCAD low-dropout power supply with sleep-mode power gating, interfaced with BME680 and ADXL345 sensors broadcasting to The Things Network via LoRaWAN RFM95W.",
        keyFeatures: [
          "Deep-sleep current consumption limited to 14.8µA between 10-minute sensor telemetry bursts.",
          "Solar energy harvesting circuit with MPPT LiFePO4 battery management.",
          "Grafana dashboard integrated via MQTT and influxDB cloud backend."
        ],
        outcomes: "Deployed 3 test nodes across a 4.5km line-of-sight testbed with 99.4% packet reception rate."
      }
    }
  ],

  // ----------------------------------------------------------------------------
  // 5. ACHIEVEMENTS & AWARDS
  // ----------------------------------------------------------------------------
  achievements: [
    {
      year: "2025",
      title: "1st Place Winner – National Engineering Robotics Challenge",
      issuer: "Institute of Engineers & IEEE Student Branch",
      description: "Led a 4-member multidisciplinary team in developing a high-speed autonomous warehouse navigation rover with LIDAR mapping and sensor fusion.",
      badge: "National Champion",
      certificateUrl: "#"
    },
    {
      year: "2024",
      title: "Dean's List for Academic Excellence",
      issuer: "Faculty of Engineering",
      description: "Awarded to the top 5% of undergraduates demonstrating stellar academic performance across all theoretical and laboratory engineering modules.",
      badge: "Honor",
      certificateUrl: "#"
    },
    {
      year: "2023",
      title: "Top 3 Finalist – CleanTech Hardware Hackathon",
      issuer: "Ministry of Power & Renewable Energy",
      description: "Engineered a low-cost non-invasive smart current transducer for residential load profiling and peak surge warning.",
      badge: "Finalist",
      certificateUrl: "#"
    }
  ],

  // ----------------------------------------------------------------------------
  // 6. EXPERIENCE & LEADERSHIP
  // ----------------------------------------------------------------------------
  experience: [
    {
      role: "Undergraduate Research Assistant",
      organization: "Power Systems & Smart Grid Laboratory",
      period: "Nov 2024 – Present",
      location: "University Campus",
      type: "Academic Research",
      description: "Conducting experimental hardware-in-the-loop (HIL) simulations and evaluating micro-inverter power quality under dynamic load disturbances.",
      points: [
        "Implemented digital PID controllers in C for DC-DC buck-boost prototypes.",
        "Created automated MATLAB scripts for harmonic distortion FFT analysis.",
        "Collaborated with postgraduate researchers on IEEE conference manuscript preparation."
      ],
      skills: ["MATLAB / Simulink", "C++", "Oscilloscopes & Spectrum Analyzers", "HIL Testing"]
    },
    {
      role: "Vice Chairperson / Technical Lead",
      organization: "IEEE Student Branch – Power & Energy Society (PES)",
      period: "Jan 2024 – Present",
      location: "Faculty Chapter",
      type: "Leadership",
      description: "Coordinating technical workshops, hands-on PCB design bootcamps, and industrial panel discussions for over 250 engineering undergraduates.",
      points: [
        "Conducted a 3-day hands-on workshop on KiCAD PCB design from schematic to gerber export.",
        "Managed a budget of $1,500+ and oversaw logistics for the annual symposium.",
        "Mentored junior undergraduates in microcontroller fundamentals and debugging."
      ],
      skills: ["Project Management", "Technical Training", "Public Speaking", "Community Leadership"]
    },
    {
      role: "Engineering Trainee (Industrial Internship)",
      organization: "Leading Power Distribution & Automation Co.",
      period: "May 2024 – Aug 2024",
      location: "Industrial Zone",
      type: "Industry",
      description: "Gained hands-on experience with industrial SCADA systems, programmable logic controllers (PLCs), and medium-voltage switchgear maintenance.",
      points: [
        "Assisted in ladder logic programming for Siemens S7-1200 automated conveyor line.",
        "Inspected 33kV substation protective relays and calibrated trip delay settings.",
        "Documented standard operating procedures (SOPs) for safety compliance."
      ],
      skills: ["Siemens PLC", "SCADA", "Industrial Safety", "Switchgear Testing"]
    }
  ],

  // ----------------------------------------------------------------------------
  // 7. VOLUNTEERING & SOCIAL ACTIVITIES
  // ----------------------------------------------------------------------------
  volunteering: [
    {
      id: "vol-1",
      title: "STEM Outreach for Rural Schools Initiative",
      role: "Lead Project Coordinator",
      organization: "Rotaract Club & Engineering Society",
      period: "2024",
      description: "Spearheaded a program delivering hands-on physics and electronics practical kits to over 300 underprivileged high school students in rural districts.",
      impact: "Supplied 25 schools with custom-built low-cost breadboard laboratory kits and training guides.",
      gallery: [
        { title: "Circuit Workshop", caption: "Teaching basic circuit analysis to high school students", image: "assets/images/vol-1.svg" },
        { title: "Kit Distribution", caption: "Donating hands-on electronics kits", image: "assets/images/vol-2.svg" }
      ]
    },
    {
      id: "vol-2",
      title: "Community Solar Water Pump Installation",
      role: "Technical Volunteer",
      organization: "Engineers Without Borders Student Chapter",
      period: "2023",
      description: "Collaborated with community leaders to size, assemble, and commission a 1.2kW solar-powered borehole water pumping facility for a dry-zone village.",
      impact: "Provided sustainable, zero-fuel clean water access to 180+ local families.",
      gallery: [
        { title: "Panel Assembly", caption: "Mounting solar arrays on off-grid structure", image: "assets/images/vol-3.svg" }
      ]
    },
    {
      id: "vol-3",
      title: "University Annual Tech Exhibition Organizing Committee",
      role: "Logistics & Stage Director",
      organization: "Faculty Student Union",
      period: "2023",
      description: "Organized floor logistics, interactive tech demo booths, and public safety protocols for over 10,000 visiting school students and industry delegates.",
      impact: "Facilitated smooth showcase for 60+ undergraduate innovation projects.",
      gallery: []
    }
  ],

  // ----------------------------------------------------------------------------
  // 8. SKILLS (CATEGORIZED CHIPS)
  // ----------------------------------------------------------------------------
  skills: [
    {
      category: "Embedded & Hardware",
      icon: "cpu",
      description: "Microcontroller platforms, firmware development, and hardware architecture.",
      items: [
        "STM32 (ARM Cortex-M)",
        "ESP32 & ESP8266",
        "AVR / Arduino",
        "FreeRTOS",
        "Bare-Metal C / Embedded C++",
        "UART / I2C / SPI / CAN Bus",
        "FPGA (Verilog / Vivado)"
      ]
    },
    {
      category: "Power & Control Systems",
      icon: "zap",
      description: "Power conversion, electrical modeling, and control theory implementation.",
      items: [
        "DC-DC Buck / Boost Converters",
        "Inverters & SPWM Modulation",
        "PID & State-Space Control",
        "MATLAB & Simulink",
        "PLECS & LTspice",
        "Motor Drives & BLDC Control",
        "Grid Synchronization (PLL)"
      ]
    },
    {
      category: "Circuit Design & PCB EDA",
      icon: "layers",
      description: "Schematic capture, high-speed routing, prototyping, and lab testing.",
      items: [
        "Altium Designer",
        "KiCAD",
        "Multi-layer PCB Routing",
        "Signal Integrity & EMI Mitigation",
        "SMD Soldering & Rework",
        "Oscilloscopes & Logic Analyzers",
        "Power Supply Design"
      ]
    },
    {
      category: "Software & Engineering Tools",
      icon: "terminal",
      description: "Computational tools, scientific languages, and development workflows.",
      items: [
        "Python (NumPy, SciPy, Pandas)",
        "C / C++ (C++17)",
        "Git & GitHub Version Control",
        "Linux / Bash Scripting",
        "LaTeX Documentation",
        "LabVIEW & NI DAQ",
        "AutoCAD Electrical"
      ]
    }
  ],

  // ----------------------------------------------------------------------------
  // 9. CONTACT & FOOTER
  // ----------------------------------------------------------------------------
  contact: {
    title: "Get In Touch",
    subtitle: "LET'S DISCUSS ENGINEERING, RESEARCH, OR OPPORTUNITIES",
    message: "Whether you have an inquiry about a research project, an internship opportunity, or an interesting engineering problem to solve, my inbox is always open.",
    email: "sithum.vitharana.placeholder@gmail.com",
    phone: "+94 77 123 4567",
    location: "Department of Electrical Engineering, University of Moratuwa, Sri Lanka",
    formAction: "https://formspree.io/f/placeholder",
    availability: "Currently available for 2026/2027 Engineering Internships & Research Fellowships."
  },

  // ----------------------------------------------------------------------------
  // 10. METADATA & SITE CONFIG
  // ----------------------------------------------------------------------------
  siteMeta: {
    siteTitle: "Sithum Vitharana | Electrical & Electronic Engineering Portfolio",
    description: "Official portfolio of Sithum Vitharana - Electrical and Electronic Engineering Undergraduate specializing in embedded systems, power electronics, and control systems.",
    keywords: "Electrical Engineering, Electronic Engineering, Embedded Systems, STM32, Power Electronics, PCB Design, Robotics, Portfolio, Moratuwa Engineering",
    ogImage: "assets/images/og-cover.png",
    siteUrl: "https://sithumvitharana.github.io"
  }
};

// Export to window object for browser access
if (typeof window !== "undefined") {
  window.portfolioData = portfolioData;
}
