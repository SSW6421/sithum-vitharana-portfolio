/** Generated from showcase-content.txt and media-manifest.json. Run node projects/fpga-vga-arcade/sync_arcade.js to update. */
window.fpgaArcadeData = {
  "title": "FPGA VGA Arcade",
  "subtitle": "Real-time arcade gameplay on the Basys 3",
  "tagline": "No CPU. No frame buffer. Just hardware.",
  "category": "FPGA & Digital Hardware Design",
  "projectType": "Digital Systems Development",
  "developmentPeriod": "November 2026",
  "summary": "A complete arcade implementation in Verilog, combining VGA video generation, gameplay logic and onboard FPGA controls in a single hardware design.",
  "overview": "The project demonstrates how a playable graphical system can be built entirely with **digital hardware logic**. Instead of storing and drawing a full frame in memory, the FPGA computes pixel colours directly from screen coordinates and the current game state.",
  "highlights": [
    "640 × 480 VGA resolution",
    "59.52 Hz calculated refresh",
    "100 MHz system clock",
    "12-bit RGB colour",
    "16 configurable switches",
    "40-brick alternate mode"
  ],
  "gameplay": "The video captures an actual demonstration of the project, with the Basys 3 board serving as both the game console and controller. Move the paddle using the left and right buttons, keep the ball in play and enable the brick field for a different challenge. The centre button restarts the game.",
  "features": [
    "Paddle game with three lives and increasing speed",
    "Brick mode: four coloured rows and 40 bricks",
    "Four selectable background themes",
    "Starfield, glow, trail, rounded ball and rainbow effects",
    "Score, best score and life displays",
    "Turbo, auto-play and pause",
    "Optional buzzer signal"
  ],
  "architecture": "The **vga_sync** module generates pixel coordinates, horizontal and vertical sync, active video and a frame tick. The **pong** module updates gameplay once per frame and computes pixel colours directly. Independent hardware logic drives the scoreboard, LEDs and optional audio.",
  "timing": "The 100 MHz board clock produces a pixel enable every four cycles, equivalent to 25 MHz. At 800 total pixels per line and 525 total lines per frame, the calculated refresh rate is 59.52 Hz. The active video area contains 640 × 480 pixels, with 4 bits per RGB channel.",
  "implementationResults": [
    {
      "title": "Slice LUTs",
      "description": "846 / 20,800 (4.07%)"
    },
    {
      "title": "Flip-flops",
      "description": "250 / 41,600 (0.60%)"
    },
    {
      "title": "Block RAM and DSP",
      "description": "0 / 0"
    },
    {
      "title": "Setup WNS",
      "description": "+0.546 ns at 100 MHz"
    },
    {
      "title": "Routed DRC violations",
      "description": "0"
    },
    {
      "title": "Estimated chip power",
      "description": "0.092 W (low-confidence estimate)"
    }
  ],
  "validationNote": "Figures are from the supplied Vivado 2019.2 implementation reports, not new measurements. The photo and video record the development demonstration; the prebuilt bitstream is the original archived build.",
  "playItYourself": "Download the release ZIP or original Basys 3 bitstream, connect a VGA monitor and USB programming cable, programme the board through Vivado Hardware Manager, and start playing. No source rebuild is required for the included bitstream. Read the quick-start guide before programming. Target board: Digilent Basys 3 (XC7A35T-1CPG236).",
  "controls": [
    {
      "title": "btnL",
      "description": "Move left"
    },
    {
      "title": "btnR",
      "description": "Move right"
    },
    {
      "title": "btnC",
      "description": "Restart"
    },
    {
      "title": "SW13",
      "description": "Brick mode"
    },
    {
      "title": "SW10",
      "description": "Auto-play"
    },
    {
      "title": "SW15",
      "description": "Pause"
    }
  ],
  "technologies": [
    "Verilog HDL",
    "FPGA",
    "Digilent Basys 3",
    "Xilinx Artix-7",
    "Vivado 2019.2",
    "VGA",
    "RTL Design",
    "Digital Logic"
  ],
  "githubUrl": "https://github.com/SSW6421/basys3-vga-arcade",
  "releaseUrl": "https://github.com/SSW6421/basys3-vga-arcade/releases/tag/v1.0.0",
  "releaseDownloadUrl": "https://github.com/SSW6421/basys3-vga-arcade/releases/download/v1.0.0/basys3-vga-arcade-v1.0.0.zip",
  "bitstreamUrl": "https://github.com/SSW6421/basys3-vga-arcade/releases/download/v1.0.0/pong.bit",
  "quickStartUrl": "https://github.com/SSW6421/basys3-vga-arcade/blob/main/docs/QUICK_START.md",
  "media": {
    "hero": {
      "src": "../../assets/images/projects/10_FPGA%20VGA%20Arcade%20%E2%80%93%20Basys%203/1.jpg",
      "caption": "The Basys 3 arcade running on a physical VGA display"
    },
    "gallery": [
      {
        "src": "../../assets/images/projects/10_FPGA%20VGA%20Arcade%20%E2%80%93%20Basys%203/2.jpg",
        "caption": "Gameplay demonstration — still from the supplied video"
      },
      {
        "src": "../../assets/images/projects/10_FPGA%20VGA%20Arcade%20%E2%80%93%20Basys%203/3.jpg",
        "caption": "Pause display — video still"
      },
      {
        "src": "../../assets/images/projects/10_FPGA%20VGA%20Arcade%20%E2%80%93%20Basys%203/4.jpg",
        "caption": "Playing the arcade using onboard FPGA controls"
      }
    ],
    "video": {
      "src": "../../assets/images/projects/10_FPGA%20VGA%20Arcade%20%E2%80%93%20Basys%203/demo.mp4",
      "poster": "../../assets/images/projects/10_FPGA%20VGA%20Arcade%20%E2%80%93%20Basys%203/demo-poster.jpg",
      "caption": "Real gameplay demonstration · 24 seconds"
    },
    "architecture": {
      "src": "../../assets/images/projects/10_FPGA%20VGA%20Arcade%20%E2%80%93%20Basys%203/architecture.svg",
      "caption": "Architecture diagram based on the supplied RTL"
    }
  },
  "localReleaseZip": "downloads/basys3-vga-arcade-v1.0.0.zip",
  "links": {
    "github": "https://github.com/SSW6421/basys3-vga-arcade",
    "release": "https://github.com/SSW6421/basys3-vga-arcade/releases/tag/v1.0.0",
    "releaseDownload": "https://github.com/SSW6421/basys3-vga-arcade/releases/download/v1.0.0/basys3-vga-arcade-v1.0.0.zip",
    "bitstream": "https://github.com/SSW6421/basys3-vga-arcade/releases/download/v1.0.0/pong.bit",
    "quickStart": "https://github.com/SSW6421/basys3-vga-arcade/blob/main/docs/QUICK_START.md"
  }
};
