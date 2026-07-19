/* =============================================================================
   YOUR WEBSITE CONTENT
   -----------------------------------------------------------------------------
   This is the ONLY file you normally need to edit.
   Everything on the page (name, photo, links, bio, news, publications,
   education) is generated from the object below.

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
