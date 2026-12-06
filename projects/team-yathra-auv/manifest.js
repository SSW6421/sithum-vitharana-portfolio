const AUV_IMG_BASE =
  '../../assets/images/projects/5_Autonomous%20Underwater%20Vehicle%20(AUV)%20%E2%80%93%20Team%20Yathra/';

window.teamYathraAuvData = {
  title: 'Team Yathra — Autonomous Underwater Vehicle',
  supportingHeadline: 'Built with local hardware. Joint 5th at SAUVC 2025.',
  badge: 'Joint 5th · SAUVC 2025',
  detailLine: 'University of Peradeniya · Team Yathra · LK01',
  heroCopy:
    'We built an autonomous underwater vehicle to represent the University of Peradeniya at the Singapore Autonomous Underwater Vehicle Challenge. With a tight budget, a short build schedule, and limited fabrication resources, we used locally available hardware wherever we could and designed custom parts where we needed them. In Singapore, Team Yathra finished joint fifth.',
  sauvcResultsUrl: 'https://sauvc.org/2025/',
  githubUrl: 'https://github.com/SSW6421/sauvc-auv-team-yathra',
  sauvcSubmissionPostUrl:
    'https://www.linkedin.com/posts/sauvc_singapore-auv-challenge-activity-7272115664796966912-7YSt',

  heroPhoto: {
    src: AUV_IMG_BASE + '7.jpg',
    caption: 'The assembled Team Yathra AUV.',
    alt: 'The assembled Team Yathra autonomous underwater vehicle resting on a workshop table at SAUVC 2025'
  },

  constraints: {
    heading: 'Building Around What We Could Source',
    copy:
      'Our main body started with a PVC pipe and threaded fittings from local hardware shops. We measured the parts we could buy, then designed custom brackets and interfaces around them. Using readily available hardware for the straightforward parts reduced how much we needed to fabricate and print, leaving more time to assemble, integrate, and test the vehicle.',
    steps: [
      {
        title: 'Source',
        description: 'Find available pipe, fittings, and suitable hardware.'
      },
      {
        title: 'Measure',
        description: 'Work from the dimensions of the parts we actually bought.'
      },
      {
        title: 'Adapt',
        description: 'Model custom brackets and interfaces to fit those parts.'
      }
    ]
  },

  contribution: {
    heading: 'Mechanical Layout & Robotic Arm',
    copy:
      'My main contribution was planning the vehicle’s overall mechanical layout and the attached robotic-arm mechanism. I helped decide how the assemblies would fit together and modelled the custom components we needed to mount or connect locally sourced parts. The full vehicle was a team effort spanning mechanical design, electronics, embedded control, computer vision, and mission planning.',
    cadAssembly: {
      modelSrc: 'models/robotic-arm-assembly.glb',
      posterSrc: 'models/arm-preview.png',
      note: 'Relative placements between independent STL exports are unverified in CAD, so the viewer provides a non-overlapping Component preview and an Illustrative exploded view.',
      parts: [
        {
          meshName: 'PartStudio1_GripperHub',
          label: 'Gripper Hub (Part Studio 1)',
          dims: '79.8 × 33.0 × 89.9 mm',
          explodeOffset: [-0.028, 0.032, 0.014]
        },
        {
          meshName: 'PartStudio1_SlottedCamDisc',
          label: 'Slotted Cam Disc (Part Studio 1)',
          dims: '104.3 × 5.5 × 98.0 mm',
          explodeOffset: [-0.028, -0.032, -0.014]
        },
        {
          meshName: 'RobotArm_BallJointHousing',
          label: 'Ball Joint & Jaw Housing',
          dims: '46.0 × 59.9 × 57.5 mm',
          explodeOffset: [0.004, 0.028, 0.018]
        },
        {
          meshName: 'RobotArm_CollarRing',
          label: 'Collar Ring',
          dims: '32.0 × 6.0 × 32.0 mm',
          explodeOffset: [0.004, -0.030, -0.014]
        },
        {
          meshName: 'RobotArm_PivotClevis',
          label: 'Pivot Clevis',
          dims: '15.0 × 22.0 × 33.0 mm',
          explodeOffset: [0.030, 0.026, -0.012]
        },
        {
          meshName: 'RobotArm_ShaftCoupler',
          label: 'Shaft Coupler',
          dims: '16.0 × 15.0 × 16.0 mm',
          explodeOffset: [0.030, -0.028, 0.016]
        }
      ]
    },
    additionalComponents: [
      {
        id: 'cad-bracket',
        title: 'PVC Body Mounting Bracket',
        subtitle: '130.0 × 60.0 × 197.4 mm · Additional CAD component',
        modelSrc: 'models/bracket.glb',
        posterSrc: 'models/bracket-preview.png',
        alt: '3D CAD preview of the circular PVC body mounting bracket with side lug ears'
      },
      {
        id: 'cad-propeller',
        title: 'Thruster Shroud & Hub',
        subtitle: '101.0 × 100.0 × 95.0 mm · Additional CAD component',
        modelSrc: 'models/propeller.glb',
        posterSrc: 'models/propeller-preview.png',
        alt: '3D CAD preview of the 3-strut thruster shroud and mounting plate'
      }
    ]
  },

  technical: {
    heading: 'From Components to an Autonomous Vehicle',
    copy:
      'The vehicle brought together a custom mechanical structure, onboard electronics, sensors, and embedded control. Computer vision supported target detection and navigation, while the control and mission logic were designed to guide the vehicle through predefined tasks.',
    groups: [
      {
        title: 'Mechanical',
        description: 'Main body, enclosure, mounting, and arm mechanism.'
      },
      {
        title: 'Electronics and control',
        description: 'Onboard electronics, sensors, and embedded control.'
      },
      {
        title: 'Autonomy',
        description: 'Computer vision, navigation, and mission execution.'
      }
    ],
    poolPhotos: [
      {
        src: AUV_IMG_BASE + '2.jpg',
        caption: 'Underwater testing in the pool.',
        alt: 'Team Yathra AUV submerged during underwater pool testing alongside a swimmer',
        aspect: '0.7664'
      },
      {
        src: AUV_IMG_BASE + '3.jpg',
        caption: 'Preparing the vehicle at the pool edge.',
        alt: 'Team Yathra members preparing the vehicle and laptop at the pool edge',
        aspect: '0.5625'
      },
      {
        src: AUV_IMG_BASE + '1.jpg',
        caption: 'Team Yathra with the vehicle during pool testing.',
        alt: 'Team Yathra members posing poolside while holding the AUV during pool testing',
        aspect: '1.3333'
      }
    ]
  },

  singapore: {
    heading: 'From Pool Testing to Singapore',
    copy:
      'Team Yathra competed in Singapore as Team LK01, representing the University of Peradeniya. The official standings record a qualifiers rank of 20th and a final rank of joint fifth. For us, that result was the culmination of the choices we made to get a working vehicle ready with the time and resources we had.',
    ranks: [
      { value: '20th', label: 'Qualifiers rank' },
      { value: 'Joint 5th', label: 'Final rank' }
    ],
    submissionContext: 'The organizer received 67 videos during the submission round.',
    photos: [
      {
        src: AUV_IMG_BASE + '5.jpg',
        caption: 'Team Yathra and its AUV at SAUVC 2025.',
        alt: 'Team Yathra standing with the Sri Lankan flag and AUV next to the SAUVC 2025 banner in Singapore',
        slotClass: 'auv-sg-lead'
      },
      {
        src: AUV_IMG_BASE + '8.jpg',
        caption: 'A view of the competition floor.',
        alt: 'SAUVC 2025 team worktables and competition hall floor with the Team Yathra AUV on the foreground table',
        slotClass: 'auv-sg-side'
      },
      {
        src: AUV_IMG_BASE + '4.jpg',
        caption: 'Team Yathra AUV with the Sri Lankan flag at SAUVC 2025.',
        alt: 'Team member holding the Sri Lankan flag beside the assembled Team Yathra AUV on the pool deck',
        slotClass: 'auv-sg-sub auv-sg-flag'
      },
      {
        src: AUV_IMG_BASE + '11.jpg',
        caption: 'Team Yathra on deck at SAUVC 2025.',
        alt: 'Team Yathra members gathered around the AUV on deck at SAUVC 2025 in Singapore',
        slotClass: 'auv-sg-sub'
      },
      {
        src: AUV_IMG_BASE + '14.jpg',
        caption: 'Team Yathra in Singapore.',
        alt: 'Team Yathra members standing along the Singapore waterfront skyline at night',
        slotClass: 'auv-sg-sub'
      }
    ]
  }
};
