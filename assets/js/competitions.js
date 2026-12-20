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
        "About the challenge",
        [
          "Open to all students of FCIT Old Campus and New Campus. Teams have only 2 members.",
          "Choose a principle of Quaid-e-Azam—unity, faith, discipline, integrity, education or equal citizenship—and connect it to a real problem in Pakistan.",
          "Build a practical, working digital prototype for daily life, government services or another citizen-facing sector."
        ]
      ],
      [
        "Venue and time · 23 December",
        [
          "Venue: Main Lab – Lab B.",
          "Everyone must stay in the lab from 11:00 AM to 4:00 PM.",
          "The problem will be revealed at 11:00 AM sharp.",
          "Work in the lab from 11:00 AM to 3:00 PM. After 3:00 PM, you may go home and continue working.",
          "The GitHub repository will close on 24 December at 11:00 AM—exactly 24 hours after the problem starts. No push will be accepted after that."
        ]
      ],
      [
        "Rules and required deliverables",
        [
          "No coding before the problem statements are revealed.",
          "Submit a one-line plan for approval before building.",
          "At the end of Day 1, submit your prototype with a one-page summary and feature list.",
          "The summary must cover Quaid’s principle, the problem, the solution and who benefits.",
          "A feature counts only if it works in the live demo. Mockups without working functionality earn little.",
          "AI use is allowed, but evaluation checks your thought process and idea. A solution made only by AI will not be enough.",
          "Web apps will go through security testing for vulnerabilities.",
          "All work must be created during the event. Respect the code of conduct and judges’ decisions."
        ]
      ],
      [
        "Evaluation and results",
        [
          "Evaluation checks the working features, link to Quaid’s vision, usefulness, presentation and innovation.",
          "The idea and thought process will be assessed, and web apps will be security tested.",
          "The Mini Hackathon result will be announced on 24 December after the repository closes at 11:00 AM."
        ]
      ],
      [
        "What to bring",
        [
          "Bring your own laptop and internet backup. University internet will be available.",
          "Bring chargers, required hardware and your student ID."
        ]
      ]
    ],
    "registration": "https://docs.google.com/forms/d/e/1FAIpQLSdFVUng56yqC36Bt8xdzV6EVsecf0gO17jFacfx7KrJ-TYzSg/viewform?usp=publish-editor",
    "date": "Wednesday, 23 December 2026 · 11:00 AM",
    "venue": "Main Lab – Lab B",
    "deadline": "Tue, 22 Dec · 6 PM PKT"
  },
  "ui": {
    "title": "UI/UX Design Sprint",
    "fee": 400,
    "subtitle": "Digital Pakistan · Citizen Companion",
    "intro": "Design a mobile civic app that lets citizens report local issues and understand or track public services.",
    "sections": [
      [
        "The design challenge",
        [
          "Teams have only 2 members and design the same mobile civic app, Citizen Companion.",
          "Help citizens report local issues and understand or track public services with clear steps, fees, documents and status.",
          "Choose one primary user and connect the design to at least one Quaid principle: unity, faith, discipline, integrity, education or equal citizenship."
        ]
      ],
      [
        "Required deliverables · end of Day 1",
        [
          "One-page user snapshot, diagrams for the required user flows, a clickable Figma or similar prototype, and a one-page design rationale.",
          "Usability test note from at least one person outside the team, including what changed after testing.",
          "Six end-to-end flows: first launch and language choice, report an issue, track a report, service guide, confirm or dispute a resolution, and help/accessibility."
        ]
      ],
      [
        "Design requirements",
        [
          "Design for a small, basic smartphone screen and support Urdu and English in the core flows.",
          "Support low-literacy, low-vision and older users; use accessible contrast and clear low-bandwidth, offline and failure states.",
          "Use realistic sample content, respect the Quaid’s name and image, and credit every UI kit, icon set, font or template.",
          "AI tools may help, but the design thinking and decisions must remain the team’s own."
        ]
      ],
      [
        "Final rules",
        [
          "No design work before the brief is revealed. Research and inspiration collection beforehand is fine.",
          "Everyone must design Citizen Companion as described in the brief.",
          "At the start of Day 1, state which bonus awards you want to enter: multilingual, cultural and/or vision-inspired.",
          "Tools such as Figma are allowed. Credit all UI kits, icons, fonts and templates.",
          "The design thinking and decisions must be the team’s own.",
          "Judges’ decisions are final."
        ]
      ],
      [
        "Venue and time · 23 December",
        [
          "Venue: Main Lab – Lab B.",
          "Everyone must stay in the lab from 11:00 AM to 4:00 PM.",
          "The problem will be revealed at 11:00 AM sharp.",
          "Working time is 11:00 AM to 3:00 PM—4 hours only.",
          "Bring your own laptop and your own internet. University internet will be available as backup.",
          "Submit your work on Google Drive. The Drive will close at 4:00 PM; no upload will be accepted after that."
        ]
      ],
      [
        "Evaluation and results",
        [
          "Evaluation checks your thought process and idea. A solution made only by AI will not be enough.",
          "AI use is allowed.",
          "The UI/UX result will be announced on 24 December."
        ]
      ],
      [
        "Bonus awards",
        [
          "Best Multilingual Design: show core flows in Urdu, English and at least two regional languages, with correct scripts, RTL layouts, natural wording and low-literacy support.",
          "Best Cultural Design: submit a design-system page and apply culturally authentic, credited inspiration across the core flows without reducing usability.",
          "Best Vision-Inspired Design: submit a principles page linking at least two Quaid principles to specific, visible design decisions with a dignified tone.",
          "Bonus awards are separate from the main prizes. Teams may win more than one; judges vote for bonus ties."
        ]
      ]
    ],
    "registration": "https://docs.google.com/forms/d/e/1FAIpQLSf9Ae2o91r6WJpNGdjBiGDeVH51GGkRKJ98kFp1h1eISFghmA/viewform?usp=publish-editor",
    "date": "Wednesday, 23 December 2026 · 11:00 AM",
    "venue": "Main Lab – Lab B",
    "deadline": "Tue, 22 Dec · 6 PM PKT"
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
