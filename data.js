/* =============================================================================
   YOUR WEBSITE CONTENT
   -----------------------------------------------------------------------------
   This is the ONLY file you normally need to edit.
   Everything on the page (name, photo, links, bio, news, publications,
   projects, education) is generated from the object below.

   HOW TO EDIT:
   - Change the text inside the quotes " ".
   - To add an item to a list, copy one { ... } block, paste it, and edit it.
     Keep the comma between blocks.
   - To remove an item, delete its whole { ... } block (and a comma).
   - Paths like "assets/profile.jpg" point to files in the "assets" folder.
   ============================================================================ */

const SITE_DATA = {
  /* ---------------------------------------------------------------------------
     PROFILE  (photo + contact links — shown top-left on desktop, on top on mobile)
     --------------------------------------------------------------------------- */
  profile: {
    // Put your photo file in the "assets" folder and update the name here.
    photo: "assets/profile.jpg",
    // Text used for screen readers / if the image fails to load.
    photoAlt: "Portrait of Kristian Paolo David",

    // These contact buttons appear under your photo.
    // Edit the "href" values. Keep "type" as-is (it picks the icon).
    links: [
      { type: "email",    label: "kpdavid02@gmail.com",    href: "kpdavid02@gmail.com" },
      { type: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/kristiandvd/" },
      { type: "cv",       label: "CV",       href: "assets/cv.pdf" }
    ]
  },

  /* ---------------------------------------------------------------------------
     INTRO  (your name + short bio — main column)
     --------------------------------------------------------------------------- */
  intro: {
    name: "Kristian Paolo David",
    role: "XR Developer & HCI Researcher",
    // Each string below becomes its own paragraph.
    bio: [
      "I am a researcher and XR developer from the Philippines 🇵🇭, passionate about human-computer interaction and spatial computing. I began experimenting with VR and AR back in high school and have since focused on creating XR systems that bridge real-time simulation and intuitive interaction. My undergraduate thesis, OHMNI, is a mixed reality circuit prototyping platform that integrates hand-tracking with real-time circuit simulation, enabling immersive and accessible electronics education",
      "Alongside research, I work as an XR developer at Tinker Studios Inc.  My long-term goal is to contribute to the XR and HCI research community by developing tools that expand creative expression, learning, and inclusion."
    ]
  },

  /* ---------------------------------------------------------------------------
     NEWS  (most recent first)
     --------------------------------------------------------------------------- */
  news: [
    {
      title: "ACM CHI 2026 — Poster Acceptance",
      date: "February 2026",
      description: "Accepted to the Poster Track of CHI 2026 for presentation in Barcelona, Spain."
    },
    {
      title: "ACM SIGGRAPH Asia 2025 — XR Track Acceptance",
      date: "August 2025",
      description: "Accepted to the XR Track of SIGGRAPH Asia 2025 for exhibition in Hong Kong."
    },
    {
      title: "ACM Symposium on User Interface Software and Technology (UIST) 2025 — Demo Track Acceptance",
      date: "August 2025",
      description: "Accepted to UIST under the Demo track and was also awarded a travel scholarship!"
    },
    {
      title: "Graduated College!",
      date: "July 2025",
      description: "Graduated from UPLB with a bachelor’s degree in Computer Science!"
    },
    {
      title: "Philippine Computing Science Congress 2025 - Oral Presentation",
      date: "May 2025",
      description: "I first submitted my ongoing thesis to the Student Research Workshop, but it was bumped to the main oral session, where I presented alongside faculty researchers and graduates."
    },
    {
      title: "Arduino Day Philippines 2025 - Main Resource Speaker",
      date: "March 2025",
      description: "Delivered a talk on XR and electronics, showing the intersection of Arduino, mixed reality, and education, to an audience of professionals, students, and hobbyists."
    }
  ],

  /* ---------------------------------------------------------------------------
     PUBLICATIONS  (most recent first)
     - "authors": your name is bolded automatically if it matches "highlightAuthor".
     - "links": optional buttons (PDF, DOI, Video, Code, etc.). Leave [] for none.
     --------------------------------------------------------------------------- */
  highlightAuthor: "Kristian Paolo David",
  publications: [
    {
      title: "Feelings, Not Feel: Affective Audio-Visual Pseudo-Haptics in Hand-Tracked XR",
      authors: "Kristian Paolo David, Mikkel Dominic Gamboa, Tyrone Justin Sta. Maria, Jordan Aiko Deja",
      venue: "Proceedings of CHI EA 26: CHI Conference on Human Factors in Computing Systems",
      year: "2026",
      links: [
        { label: "PDF", href: "assets/CHI%2026%20Poster.pdf" },
        { label: "DOI", href: "https://dl.acm.org/doi/10.1145/3761667.3761952" }
      ]
    },
    {
      title: "OHMNI: Hand-Tracked XR Circuit Prototyping with Integrated SPICE Simulation",
      authors: "Kristian Paolo David, Aldrin Joseph Hao, Val Randolf Madrid, Jaderick Pabico",
      venue: "Proceedings of SA 25: SIGGRAPH Asia 2025 XR",
      year: "2025",
      links: [
        { label: "PDF", href: "assets/SIGGRAPH%20Asia%2025%20XR.pdf" },
        { label: "DOI", href: "https://dl.acm.org/doi/10.1145/3772363.3798401" }
      ]
    }
  ],

  /* ---------------------------------------------------------------------------
     PROJECTS  (shown in the order listed below)

     Each project gets its own page on your site, opened at:
        /THE-SLUG   (e.g. kristiandavid.me/ohmni)
     Also keep a matching THE-SLUG/index.html page (copy an existing project folder).

     - "slug":     the short id used in the link. Lowercase, dashes, no spaces.
     - "tagline":  the one-line summary shown on the home page.
     - "body":     the longer write-up on the project's own page.
                   Each string becomes its own paragraph.
     - "tags":     optional small labels. Use [] for none.
     - "image":    optional cover image, e.g. "assets/ohmni.jpg". "" for none.
     - "screenshots": optional list of images shown side by side on the project page.
                   e.g. ["assets/a.jpg", "assets/b.jpg"]
                   or [{ "src": "assets/a.jpg", "alt": "..." }, ...]
     - "video":    optional video path, or a list of paths for multiple clips.
                   e.g. "assets/OHMNI/demo.mp4"  or  ["assets/a.mp4", "assets/b.mp4"]
                   "" or [] for none. Plays auto, looping, muted, with controls.
     - "links":    optional buttons (Paper, Video, Code...). Use [] for none.
     --------------------------------------------------------------------------- */
  projects: [
{
      slug: "ai-furby",
      title: "AI Furby Chatbot",
      year: "2025",
      tagline: "A hacked Furby that listens, responds through ChatGPT, and moves its mouth in sync with synthesized speech.",
      tags: ["Hardware", "Arduino", "ChatGPT", "Voice UI"],
      image: "",
      imageAlt: "",
      video: "assets/Furby/IMG_0097.mp4",
      body: [
        "I modified a Furby by connecting its original motor and sensors to an Arduino, then expanded the hardware and software beyond the original build with a custom Python-based conversation system.",
        "Because the Furby has no usable onboard microphone, I added a separate mic module to capture the user’s voice. That audio runs through OpenAI Whispher speech recognition then fed through ChatGPT. The generated reply is spoken aloud while the Furby’s mouth moves in sync.",
        "This was developed as an internal R&D project during my work at Tinker Studios."
      ],
      links: []
    },
{
      slug: "ohmni",
      title: "OHMNI",
      year: "2025",
      tagline: "A mixed-reality circuit sandbox for building and testing electronics in spatial 3D.",
      tags: ["Mixed Reality", "Hand Tracking", "Electronics Education"],
      image: "",
      imageAlt: "",
      video: "assets/OHMNI/1081-UIST_30s_Preview.mp4",
      body: [
        "OHMNI is a mixed-reality circuit sandbox for the Meta Quest 3 that lets you build and test electronics directly in spatial 3D. Components are placed, wired, and rearranged with your hands, so a circuit becomes something you assemble in the space around you rather than on a flat schematic. It uses real-time SPICE simulation updating as the circuit changes.",
        "Performance benchmarks — baseline XR comparisons, a GPU stress test, GPU vs. CPU load isolation, and a 30-minute stability run — showed OHMNI holding 72 fps under moderate load with stable long-session behavior.",
        "In a within-subjects study with 20 engineering students, we compared OHMNI to Tinkercad. Overall, OHMNI took longer on task (346 s vs. 216 s) and scored lower on SUS (62.8 vs. 73.8), but 30% of participants were faster in XR and still rated usability as “Good” (73.8). People praised the clearer spatial sense of the circuit; the main complaints were hand-tracking precision and how discoverable the UI felt.",
        "Together, the study and the benchmarks frame OHMNI as a workable standalone XR circuit prototyping tool. It was my undergraduate thesis at UPLB and was presented in the demo track of UIST 2025 and published in the XR track of SIGGRAPH Asia 2025."
      ],
      links: [
        { label: "Paper (PDF)", href: "assets/SIGGRAPH%20Asia%2025%20XR.pdf" },
        { label: "DOI", href: "https://dl.acm.org/doi/10.1145/3772363.3798401" }
      ]
    },
{
      slug: "affective-pseudo-haptics",
      title: "Affective Pseudo-Haptics",
      year: "2026",
      tagline: "A study on how visual and audio cues on the embodied hand can modulate emotions rather than physical touch.",
      tags: ["Pseudo-Haptics", "Affective Computing", "Hand-Tracked XR"],
      image: "",
      imageAlt: "",
      video: "assets/Affective Pseudohaptics/chi poster(1).mp4",
      body: [
        "Hand-tracked XR is completely free of the controller, and with it gone is the tactile feedback that controllers usually provide. Instead of treating that only as a missing sensation, this project asked whether pseudo-haptic cues on an embodied virtual hand work more like tactile substitutes or like affect substitutes that change how an interaction feels.",
        "We built a mixed-reality prototype that keeps the contacted surface visually neutral and renders the cues on the hand itself: motion modulation for texture, a color glow, and sound tied to movement. In a within-subjects study with 12 participants, each person experienced 12 conditions spanning four effects across audio-only, visual-only, and combined modalities, then reported subjective affect and cognitive demand.",
        "Participants rarely described lasting tactile or thermal sensations. Affect, however, moved in a consistent pattern: rough–hot cues lowered valence and raised arousal, while smooth–cold cues felt calmer and more pleasant. The takeaway is that pseudo-haptics in controller-free XR may be more useful as an affective feedback channel than as a direct stand-in for physical touch.",
        "This work was accepted to the Poster Track of ACM CHI 2026."
      ],
      links: [
        { label: "Poster (PDF)", href: "assets/CHI%2026%20Poster.pdf" },
        { label: "DOI", href: "https://dl.acm.org/doi/10.1145/3761667.3761952" }
      ]
    },
{
      slug: "xr-hand-keyboard",
      title: "XR Hand Keyboard",
      year: "2026",
      tagline: "An on-hand text/numerical input technique for VR. It uses thumb-typing on a curled index finger, like a phone, but on your own hand.",
      tags: ["VR", "Hand Tracking", "Text Entry", "MediaPipe"],
      image: "",
      imageAlt: "",
      video: [
        "assets/Text Input/OSpGNpDG.mp4",
        "assets/Text Input/_gcGq3HE.mp4"
      ],
      body: [
        "This project is an on-hand–anchored text/numerical input technique for VR. Instead of poking a floating keypad in mid-air, you type with your thumb on your own tracked hand by using a curled index finger as the surface, in the same spirit as smartphone thumb typing.",
        "To get more reliable hand detection than the Meta Quest 3’s built-in tracking, I integrated MediaPipe Hands as a fully on-device computer-vision pipeline and built the interaction in Unity. The prototype was iterated with a formal HCI evaluation and publication in mind.",
        "No formal user study has been conducted yet. For now this remains a working prototype that demonstrates the interaction technique."
      ],
      links: []
    },
{
      slug: "overgrowth",
      title: "Overgrowth",
      year: "2026",
      tagline: "A Unity mobile ecosystem game with autonomous creatures, built on DOTS ECS and can run on non high-end phones.",
      tags: ["Unity", "DOTS ECS", "Mobile Game", "Simulation"],
      image: "",
      imageAlt: "",
      video: "assets/Overgrowth/Trailer Draft1.mp4",
      body: [
        "Overgrowth is a mobile ecosystem game built in Unity. Players watch and manage a living world of autonomous creatures that feed, reproduce, age, and act according to their own behaviors. Under the hood, those systems run on DOTS ECS so the simulation can scale well beyond a handful of agents.",
        "I optimized animation, physics, IK, ragdolls, and the core simulation for low-end hardware. The game holds roughly 30 FPS with over 100 active creatures on a Tecno Spark Slim budget phone, and about 30 FPS with 50 creatures on a low-end RK3566 device."
      ],
      links: [
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.coldrice.overgrowth&pcampaignid=web_share" }
      ]
    },
    {
      slug: "parapa",
      title: "PARAPA - Mobile AR Robot Dog",
      year: "2026",
      tagline: "A mobile AR robot dog that explores how much of a physical companion pet can be recreated through an ordinary phone.",
      tags: ["Unity", "AR Foundation", "Hand Tracking", "Robotics Simulation"],
      image: "",
      imageAlt: "",
      video: "assets/PARAPA/PARAPA Prototype 1.mp4",
      videoPortrait: true,
      body: [
        "PARAPA is a mobile AR robot-pet project inspired by Sony’s AIBO. Built in Unity with AR Foundation, it supports real-time bare-hand tracking(MediaPipe Hands) and gesture interaction, physics-based movement, simulated IMU sensing, and modular motor-to-joint mapping. Motors can be disconnected or mapped to the wrong joints, so locomotion and recovery fail physically rather than playing a “broken” animation. Users can also interact through proximity, gestures, and hand collisions, letting the virtual robot react directly to them.",
        "The project is evolving toward a deeper modular robot simulation, reusing ideas from OHMNI. Planned work includes SpiceSharp-backed electrical simulation, replaceable parts including motors and sensors, offline voice interaction, persistent learned behavior that develops over repeated use, and an assembly experience where the robot starts as separate parts. A lightweight progression system may unlock new components without turning PARAPA into a conventional video-game, and a non-AR mode would keep the pet available when AR is inconvenient. The goal is to make PARAPA feel less like an AR demo and more like a virtual robot pet that can be understood, cared for, modified, and gradually bonded with."
      ],
      links: []
    },
    {
      slug: "arigato",
      title: "ARigato",
      year: "2026",
      tagline: "A mobile AR language assistant that combines OCR, object recognition, spatial tracking, and AI-generated context-aware phrases for navigating Japanese environments.",
      tags: ["Unity", "AR Foundation", "ARCore", "Computer Vision", "LLM"],
      image: "",
      imageAlt: "",
      screenshots: [
        { src: "assets/ARigato/A.jpg", alt: "ARigato OCR and translation over the camera view" },
        { src: "assets/ARigato/b.jpg", alt: "ARigato object labels and context-aware phrases in AR" }
      ],
      body: [
        "ARigato is an Android AR language app built in Unity. It can recognize Japanese text, translate it directly over the camera view, detect physical objects, and attach persistent labels to them in 3D space. The app also combines OCR, selected objects, spatial relationships, and optional user intent to generate short phrases relevant to the current situation, then displays them in Japanese, romaji, and English.",
        "Most perception runs locally on-device using ML Kit and YOLO, while ARCore handles spatial tracking and anchors. The project was designed and tested on a Tecno Spark Slim budget phone."
      ],
      links: []
    }
  ],

  /* ---------------------------------------------------------------------------
     EDUCATION  (most recent first)
     --------------------------------------------------------------------------- */
  education: [
    {
      degree: "B.S. in Computer Science",
      institution: "University of the Philippines Los Banos",
      period: "2020 — 2025",
      details: "Made the honor roll."
    }
  ],

  /* ---------------------------------------------------------------------------
     FOOTER
     --------------------------------------------------------------------------- */
  footer: {
    // Shown at the very bottom. Year is added automatically.
    name: "Kristian Paolo P. David"
  }
};
