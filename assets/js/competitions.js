/* Competition data. Update this value when the reel submission form is ready.
   Keep it empty until the separate Google Form is supplied. */
const REEL_SUBMISSION_URL = "";

const COMPETITIONS = {
  "reel": {
    "title": "Reel Competition",
    "fee": 200,
    "subtitle": "Submission rules",
    "intro": "Tell a story about Quaid-e-Azam, his vision or its relevance to Pakistan today.",
    "sections": [
      [
        "Format and submission",
        [
          "Individual entry. Reels must be no longer than 80 seconds. Documentaries must be no longer than 3 minutes.",
          "Entries may be in Urdu or English. Subtitles are encouraged.",
          "Submit the completed video before the event date, Thursday, 24 December. Late entries will not be accepted.",
          "Selected entries will be screened during the event."
        ]
      ],
      [
        "Rules",
        [
          "The work must be original. Credit any third-party music, images or footage you use.",
          "Ensure the video can be played on the event system."
        ]
      ],
      [
        "Judging criteria",
        [
          "Concept and relevance — 30 points",
          "Storytelling and script — 25 points",
          "Visuals, editing and sound — 25 points",
          "Creativity and originality — 20 points"
        ]
      ]
    ],
    "reel": true,
    "registration": "https://docs.google.com/forms/d/e/1FAIpQLSea3BsQdhzUQ8cUG6coFESGTaEBph84eQBN1dH_pAXtZMYztw/viewform?usp=publish-editor",
    "date": "Thursday, 24 December 2026",
    "venue": "Senate Hall",
    "deadline": "Wed, 23 Dec · 6 PM PKT"
  },
  "speech": {
    "title": "Speech Competition",
    "fee": 200,
    "subtitle": "Prepared speech · 4 minutes",
    "intro": "Deliver a speech on the assigned topic for Youm-e-Quaid.",
    "topic": "اے روحِ قائد، آج کے دن ہم تجھ سے وعدہ کرتے ہیں",
    "roman": "Ae Rooh-e-Quaid, aaj ke din hum tujh se wada karte hain.",
    "translation": "O spirit of the Quaid, on this day we make a promise to you.",
    "sections": [
      [
        "Format and rules",
        [
          "Prepare your speech on the assigned topic.",
          "Each participant has four minutes to deliver their speech.",
          "Stay relevant to the topic."
        ]
      ]
    ],
    "registration": "https://docs.google.com/forms/d/e/1FAIpQLSfhc2kzcWUdTJyXNOuH9UVh7YeDQBxVnzM5Q_-AiN6nTDh8Ww/viewform?usp=dialog",
    "date": "Thursday, 24 December 2026",
    "venue": "Senate Hall",
    "deadline": "Wed, 23 Dec · 6 PM PKT"
  },
  "quiz": {
    "title": "Quiz Competition",
    "fee": 100,
    "subtitle": "Individual knockout competition",
    "intro": "Test your knowledge of Quaid-e-Azam, his life, vision and the Pakistan Movement.",
    "sections": [
      [
        "Competition format",
        [
          "Participate individually. Questions will be asked to each contestant.",
          "The quiz proceeds through knockout stages. Contestants with the highest scores advance to the next stage.",
          "The final stage determines the winner."
        ]
      ],
      [
        "Scoring",
        [
          "One point per correct answer. No negative marking.",
          "In the event of a tie, a tie-breaker question decides who advances."
        ]
      ]
    ],
    "registration": "https://docs.google.com/forms/d/e/1FAIpQLSd1uBnTJjqY2a2mATvEzzFChlPnrKluo8R9pvvGZXQnEnRsiQ/viewform?usp=publish-editor",
    "date": "Thursday, 24 December 2026",
    "venue": "Senate Hall",
    "deadline": "Wed, 23 Dec · 6 PM PKT"
  },
  "solo": {
    "title": "Singing Competition — Solo",
    "fee": 200,
    "subtitle": "Individual performance",
    "intro": "Celebrate Pakistan through national songs.",
    "sections": [
      [
        "Format and rules",
        [
          "Register as a solo performer.",
          "Only national songs (milli naghmay) are allowed."
        ]
      ]
    ],
    "registration": "https://docs.google.com/forms/d/e/1FAIpQLScyLxwLSzBZBKuxdZ-B5ynScJnnYL1zpEWeCyWo2B2CRA4KHw/viewform?usp=publish-editor",
    "date": "Thursday, 24 December 2026",
    "venue": "Senate Hall",
    "deadline": "Wed, 23 Dec · 6 PM PKT"
  },
  "group": {
    "title": "Singing Competition — Group",
    "fee": 300,
    "subtitle": "Group performance",
    "intro": "Perform a national song as a group.",
    "sections": [
      [
        "Format and rules",
        [
          "Register through the group competition form.",
          "Only national songs (milli naghmay) are allowed."
        ]
      ]
    ],
    "registration": "https://docs.google.com/forms/d/e/1FAIpQLSeUKPWhyMlMkRMrt_BZR27gGdva6RTQoMO21_PkQv-jqzZoUQ/viewform?usp=publish-editor",
    "date": "Thursday, 24 December 2026",
    "venue": "Senate Hall",
    "deadline": "Wed, 23 Dec · 6 PM PKT"
  },
  "hack": {
    "title": "Mini Hackathon",
    "fee": 400,
    "subtitle": "Digital Pakistan · Quaid’s Vision, Today’s Tech",
    "intro": "Connect one of Quaid-e-Azam’s principles to a real problem in Pakistan and build a working digital prototype.",
    "sections": [
      [
        "Eligibility and format",
        [
          "Open to BSSE and BSCS students. Teams of 3–4 members.",
          "23 December: problem reveal, plan approval and a six-hour build session. The supplied brief also specifies live demos and judging on 24 December.",
          "Choose a problem linked to unity, faith, discipline, integrity, education or equal citizenship."
        ]
      ],
      [
        "Rules and deliverables",
        [
          "No coding before problem statements are revealed. Get your one-line plan approved before building.",
          "Submit a working prototype, one-page summary and feature list by the end of Day 1.",
          "All work must be created during the event. AI is allowed as a helper only; it must not be the core feature or theme.",
          "Bring laptops, chargers and student IDs. An offline demo backup is recommended."
        ]
      ],
      [
        "Judging · 100 points",
        [
          "Working features: 35 · Quaid’s vision and problem clarity: 20 · Usefulness and impact: 20 · Presentation and demo: 15 · Innovation: 10.",
          "Live demo: 3 minutes, followed by 2 minutes of Q&A."
        ]
      ]
    ],
    "pdf": "Digital Pakistan Mini Hackathon Event Pack.pdf",
    "pdf_label": "Download full hackathon event pack (PDF)",
    "registration": "https://docs.google.com/forms/d/e/1FAIpQLSdFVUng56yqC36Bt8xdzV6EVsecf0gO17jFacfx7KrJ-TYzSg/viewform?usp=publish-editor",
    "date": "Wednesday, 23 December 2026",
    "venue": "Main Lab",
    "deadline": "Tue, 22 Dec · 6 PM PKT",
    "pdf_url": "assets/pdfs/mini-hackathon-event-pack.pdf"
  },
  "ui": {
    "title": "UI/UX Design Sprint",
    "fee": 400,
    "subtitle": "Digital Pakistan · Citizen Companion",
    "intro": "Design a mobile civic app that lets citizens report local issues and understand or track public services.",
    "sections": [
      [
        "Format",
        [
          "Teams of 3–4 members. Everyone designs the same Citizen Companion app.",
          "23 December: brief reveal and a six-hour design session. The supplied brief also specifies presentations and judging on 24 December.",
          "Choose a primary user and connect your design to at least one Quaid principle."
        ]
      ],
      [
        "Required deliverables",
        [
          "User snapshot (one page), user flows, clickable Figma or similar prototype, one-page design rationale, and a usability test note from at least one person outside your team.",
          "Six end-to-end flows: first launch, report an issue, track a report, service guide, confirm or dispute a resolution, and help/accessibility."
        ]
      ],
      [
        "Rules and design requirements",
        [
          "No design work before the brief is revealed. Prior research is allowed.",
          "Mobile-first design with Urdu and English in the core flows. Support low-literacy users, basic phones, accessible contrast and low-bandwidth/offline states.",
          "Credit all UI kits, icons, fonts and templates. AI may assist, but design thinking must be your own.",
          "Declare bonus award categories at the start: multilingual, cultural, and/or vision-inspired design."
        ]
      ],
      [
        "Judging · 100 points",
        [
          "User/problem understanding: 20 · Usability and flows: 25 · Quaid’s vision: 15 · Visual consistency: 15 · Accessibility/local fit: 15 · Presentation: 10.",
          "Five-minute presentation: 3-minute demo and 2-minute Q&A."
        ]
      ]
    ],
    "pdf": "UI UX Design Competition Brief Citizen Companion.pdf",
    "pdf_label": "Download full UI/UX competition brief (PDF)",
    "registration": "https://docs.google.com/forms/d/e/1FAIpQLSf9Ae2o91r6WJpNGdjBiGDeVH51GGkRKJ98kFp1h1eISFghmA/viewform?usp=publish-editor",
    "date": "Wednesday, 23 December 2026",
    "venue": "Main Lab",
    "deadline": "Tue, 22 Dec · 6 PM PKT",
    "pdf_url": "assets/pdfs/ui-ux-competition-brief.pdf"
  },
  "skit": {
    "title": "Skit Competition",
    "fee": 300,
    "subtitle": "Team performance",
    "intro": "Bring a story to life on stage in honour of Youm-e-Quaid.",
    "sections": [
      [
        "Registration and rules",
        [
          "The team leader must register the team.",
          "Submit the skit script with the registration."
        ]
      ]
    ],
    "registration": "https://docs.google.com/forms/d/e/1FAIpQLScaW6o8PX1ZWZcxdPSszpz0_tETAKNgN1nPBcK36hMC96myFg/viewform?usp=publish-editor",
    "date": "Thursday, 24 December 2026",
    "venue": "Senate Hall",
    "deadline": "Wed, 23 Dec · 6 PM PKT"
  }
};
