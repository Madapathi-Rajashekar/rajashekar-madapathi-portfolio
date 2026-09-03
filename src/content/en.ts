import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    siteName: "Rajashekar Madapathi",
    tagline: "Product builder: operations to shipped software",
    description:
      "I write the specification and then build the thing. PRD author and sole builder of Atlas, an 18-module operating system for e-bike workshops. Product portfolio of Rajashekar Madapathi, Berlin.",
    ogAlt: "Rajashekar Madapathi · product portfolio",
  },
  nav: {
    home: "Home",
    work: "Work",
    about: "About",
    contact: "Contact",
    cv: "CV",
    menu: "Menu",
    close: "Close",
    language: "Language",
    skipToContent: "Skip to content",
    elsewhere: "Elsewhere",
  },
  common: {
    availability: "Open to Product roles",
    location: "Berlin, Germany",
    email: "Email",
    linkedin: "LinkedIn",
    downloadCv: "Download CV",
    readCase: "Read the case study",
    allWork: "All work",
    nextCase: "Next case",
    prevCase: "Previous case",
    backToWork: "Back to work",
    onRequest: "Walkthrough available on request",
    role: "Role",
    context: "Context",
    status: "Status",
    period: "Period",
    stack: "Stack",
    outcomeLabels: {
      measured: "Measured",
      target: "Target, not yet measured",
      qualitative: "Qualitative",
      open: "Still open",
    },
    decisionTable: {
      decision: "Decision",
      why: "Reasoning",
      tradeoff: "Trade-off accepted",
    },
    confidentialityTitle: "A note on confidentiality",
    confidentialityBody:
      "This work was done inside a company. Internal source code, credentials, supplier data, internal addresses and colleague names are deliberately absent. Every interface shown on this site is redrawn from scratch with invented data to illustrate the product decision, never a capture of a live system.",
    illustrative:
      "Illustrative reconstruction. Invented data, drawn for this site.",
  },

  home: {
    eyebrow: "Berlin, Germany · Open to Product roles",
    headline: ["I write the", "specification,", "then I build", "the thing."],
    lede:
      "I am a spare-parts specialist by job title. In practice I authored the product requirements document for Atlas, an 18-module operating system for e-bike workshops, and then built and deployed its first production module myself. Most of my work starts on a workshop floor, with a problem nobody has written down yet.",
    ctaPrimary: "See the work",
    ctaSecondary: "Download CV",
    quickFacts: [
      { value: "18", label: "Module specifications authored as document owner" },
      { value: "1", label: "Of them built and deployed in production" },
      { value: "3", label: "Product surfaces on one bike-identity layer" },
      { value: "150+", label: "EU supplier portals in daily operational scope" },
    ],
    patternTitle: "How I work",
    patternLede:
      "The same loop, run repeatedly, mostly without being asked and mostly alone. It is the part of product work I already have evidence for.",
    pattern: [
      {
        step: "01",
        title: "Stand inside the problem",
        text: "I am the person doing the operational job, so discovery is not a research sprint. I already know which step hurts and who it hurts.",
      },
      {
        step: "02",
        title: "Write it down before building",
        text: "A specification exists so the sequencing can be argued with. Eighteen module specs and a phased roadmap came before a single line of Atlas.",
      },
      {
        step: "03",
        title: "Scope hard, including what not to build",
        text: "Ranking OCR last in a weighted matrix and recommending against it was a better outcome than shipping it would have been.",
      },
      {
        step: "04",
        title: "Ship, then keep correcting",
        text: "A leadership report went through nine-plus weekly release cycles on direct feedback. Shipping once is not the same as being useful.",
      },
    ],
    workTitle: "Selected work",
    workLede:
      "Five cases, chosen for what they prove rather than for coverage. Three are stages of the same product thesis; one is a research decision; one is the small tool with the cleanest adoption evidence.",
    capabilitiesTitle: "What I bring",
    capabilitiesLede:
      "Listed only where there is a deliverable behind it. Nothing here is aspirational tooling.",
    capabilities: [
      {
        group: "Product",
        items: [
          "PRD and module specification authorship",
          "Problem discovery from inside operations",
          "Phased scoping and deliberate de-scoping",
          "Persona and journey design",
          "Weighted decision matrices and trade-off documentation",
          "Stakeholder-facing documentation and pitch decks",
        ],
      },
      {
        group: "Engineering",
        items: [
          "React 19, TypeScript, Vite, Tailwind",
          "TanStack Router and Query",
          "NestJS and Node.js",
          "Google Apps Script at production scale",
          "Puppeteer and headless Chrome pipelines",
          "Vercel serverless, Git, Turborepo",
        ],
      },
      {
        group: "Data and AI",
        items: [
          "BigQuery, Metabase, SQL",
          "Session-authenticated API integration and async polling",
          "AI agent design with confidence scoring and anti-fabrication rules",
          "LLM natural-language search over live inventory",
          "Reorder-point modelling, ABC and Syntetos-Boylan classification",
          "Knowing where not to apply a model",
        ],
      },
    ],
    shippedTitle: "Also shipped",
    shippedLede:
      "Smaller internal systems, each solving one operational problem. They repeat the same pattern, so they sit here rather than becoming five more case studies.",
    closingTitle: "Looking for the structure I have been working without.",
    closingText:
      "I have run discovery, specification, build and iteration on my own, alongside a full-time operations role. What I have not done is run it inside a formal product organisation. That is exactly the gap I am hiring myself into.",
  },

  work: {
    title: "Work",
    lede:
      "Five case studies. Each one states what I personally did, which decisions I made, and which outcomes are measured rather than intended.",
    shippedTitle: "Also shipped",
    shippedLede:
      "Internal systems that solve a single operational problem each. Short entries, because the pattern is already established above.",
  },

  about: {
    title: "About",
    lede:
      "Operations specialist who kept finding product-shaped answers to operational problems, and eventually started writing the specifications too.",
    bio: [
      "I work at Europe's largest refurbished e-bike platform, in the spare-parts function of a refurbishment facility. The job is sourcing and procurement across more than 150 EU supplier portals, inventory accuracy, invoice reconciliation and weekly reporting. It is a genuinely operational role, and I am not going to dress it up as something else.",
      "What I did with it is the part worth talking about. Every day I was standing in the gap between what the workshop needed and what the systems could tell it, so I started closing those gaps myself, first with small tools, then with a request pipeline that replaced chat and email, then with a formal product requirements document for a workshop operating system, and finally by building the first module of that system and putting it into production.",
      "Before this I co-founded and ran product at an early-stage venture building an AI-agentic compliance workspace for EU reporting obligations, where I ran discovery interviews with more than fifteen organisations and translated regulatory frameworks into user journeys. Earlier still: workforce management analysis at scale in India, inventory operations in Berlin, and an Agile delivery internship at JPMorgan Chase.",
      "The thread is consistent. I am drawn to the unglamorous middle of an operation, where the real constraints live, and I am happiest when I can turn what I learn there into something people actually use.",
    ],
    timelineTitle: "Track record",
    gapsTitle: "What I have not done yet",
    gapsLede:
      "Stated plainly, because a hiring manager will find these out in the first interview anyway, and because knowing them is part of the argument.",
    gaps: [
      "I have not worked inside a formal product organisation, no company-scale roadmap or OKR cycle, no cross-functional squad around me.",
      "Most of my execution has been solo. I have coordinated across mechanics, procurement, finance and leadership, but I have not led a delivery team.",
      "Several of my outcomes are targets set against a documented current state, not results measured after the fact. Where that is true on this site, I have labelled it.",
      "My German is A2 and improving. I work in English today and I am studying towards professional German.",
    ],
    educationTitle: "Education",
    education: [
      {
        period: "2023 to 2024",
        title: "MBA, General Management",
        org: "SRH Hochschule Berlin, Germany",
      },
      {
        period: "2019 to 2021",
        title: "Bachelor of Commerce",
        org: "Gandhi Institute of Technology and Management, Visakhapatnam, India",
      },
    ],
    languagesTitle: "Languages",
    languages: [
      { name: "English", level: "C1, all skills" },
      { name: "German", level: "A2, all skills" },
      { name: "Telugu", level: "Mother tongue" },
      { name: "Hindi", level: "Conversational" },
    ],
    authTitle: "Work authorisation",
    authBody:
      "German residence permit with full work rights. Based in Berlin, available across Germany and the EU.",
  },

  contact: {
    title: "Contact",
    lede:
      "The quickest way to judge whether this is a fit is a conversation. I answer everything.",
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    cvLabel: "Curriculum vitae",
    cvNote: "PDF, two pages of substance plus references.",
    locationLabel: "Based in",
    locationValue: "Berlin, Germany. Open across the EU",
    lookingTitle: "What I am looking for",
    lookingLede:
      "Primarily product roles where discovery sits close to the operation. Mobility, logistics, industrial and hardware-adjacent products are where my domain knowledge compounds.",
    looking: [
      "Product Manager, Associate or Junior Product Manager",
      "Product Owner, Digital Product Manager",
      "Product Operations",
      "AI Product and technical product roles",
    ],
    responseNote:
      "Interface walkthroughs of the internal systems described on this site can be given live in an interview. They are not published here, for the reasons set out on each case study.",
  },

  notFound: {
    title: "This page does not exist",
    body: "The link is broken or the page has moved. The work is all still here.",
    cta: "Go to the work",
  },

  timeline: [
    {
      period: "Feb 2026 to present",
      role: "Spare Parts Specialist",
      key: "upway",
      org: "Upway Germany GmbH",
      place: "Stuttgart refurbishment facility, Germany",
      lines: [
        "Hired into a spare-parts operations role; expanded it into product ownership of the workshop's software stack.",
        "Authored the Atlas PRD and all 18 module specifications as document owner, then built and deployed the first production module.",
        "Own sourcing, procurement and supplier-credential management across 150+ EU supplier portals, plus inventory accuracy and accounts-payable reconciliation.",
      ],
    },
    {
      period: "Sep 2024 to present",
      role: "Product Manager and Co-Founder",
      key: "cosvyn",
      org: "Cosvyn",
      place: "Berlin, Germany (remote)",
      lines: [
        "Early-stage venture building an AI-agentic ESG compliance workspace for EU reporting obligations.",
        "Ran discovery interviews with 15+ organisations and translated them into prioritised user stories, epics and specifications.",
        "Mapped CSRD, ESRS and GRI frameworks onto business processes and user journeys.",
      ],
    },
    {
      period: "2023 to 2024",
      role: "Working Student, Inventory Associate",
      key: "eisenwolf",
      org: "Eisenwolf",
      place: "Berlin, Germany",
      lines: [
        "End-to-end inventory control across warehouse, Amazon fulfilment and e-commerce channels.",
        "Improved picking efficiency through systematic labelling and quality control.",
      ],
    },
    {
      period: "Aug to Dec 2023",
      role: "Project Manager, Internship",
      key: "jpmorganchase",
      org: "JPMorgan Chase & Co.",
      place: "Berlin, Germany",
      lines: [
        "Agile delivery with Jira, Trello and Slack; authored and prioritised eight user stories with effort estimation.",
        "Led daily stand-ups and facilitated sprint reviews and retrospectives.",
      ],
    },
    {
      period: "2021 to 2023",
      role: "Senior Workforce Management Analyst",
      key: "techmahindra",
      org: "Tech Mahindra",
      place: "Hyderabad, India",
      lines: [
        "Live dashboards and weekly reporting on 15+ key metrics for operations leadership.",
        "Identified workflow bottlenecks; contributed to a 12% improvement in service-level adherence.",
      ],
    },
    {
      period: "2017 to 2021",
      role: "System Administrator",
      key: "anoos",
      org: "Anoo's Skin, Hair and Weight Loss Clinic",
      place: "Hyderabad, India",
      lines: [
        "Maintained IT infrastructure, security and support across clinical operations; trained staff on new systems.",
      ],
    },
  ],

  shipped: [
    {
      name: "AI spare-parts sourcing agent",
      problem:
        "Mechanics sourcing parts across fragmented EU supplier catalogues had no fast lookup, and a naive assistant would confidently invent part numbers.",
      decision:
        "Graded confidence tiers, verified, partial, unverified, instead of a binary answer, so uncertainty is visible to the mechanic rather than hidden behind fluent prose.",
      metrics: ["Google Gemini", "Anti-fabrication rules", "Grounded search"],
    },
    {
      name: "Parts Assistant",
      problem:
        "Finding a part, its shelf and its reorder point meant walking shelves or querying spreadsheets.",
      decision:
        "Natural-language search over live stock rather than a SKU tree, because mechanics describe parts the way they talk about them.",
      metrics: ["7,833 parts", "105 flagged to reorder", "Metabase sync"],
    },
    {
      name: "Floor board and pick board",
      problem:
        "Locating a sold bike meant walking the aisles, and bikes coming off the photo studio were parked wherever there was room.",
      decision:
        "Sourced from a curated analytics view after the raw table proved to hold a stale check-in snapshot; the data-source choice was the whole fix.",
      metrics: ["2,000+ bikes", "30-second refresh", "Kiosk display"],
    },
    {
      name: "Leadership reporting pipeline",
      problem:
        "Leadership was reading workshop risk out of a raw, unformatted tracker.",
      decision:
        "Grouped by four operational zones rather than by status, because leadership needed to act on the data, not classify it. KPI totals had to reconcile exactly with row counts.",
      metrics: ["9+ weekly release cycles", "HTML to PDF", "Headless Chrome"],
    },
    {
      name: "Mechanic tool accountability",
      problem:
        "Tools left the bench with no kit baseline and no data to justify a replacement budget.",
      decision:
        "A standard-set baseline with a single critical threshold, so the report answers one question instead of presenting a dashboard.",
      metrics: ["18 mechanics", "104-tool standard", "Automated follow-ups"],
    },
    {
      name: "Warehouse addressing scheme",
      problem:
        "Locations were described conversationally, so no system could resolve where anything was.",
      decision:
        "A line, rack and shelf convention across an 18-line warehouse and two mechanic sheds, paired with an adoption tool; the convention is worthless unless people use it.",
      metrics: ["18-line warehouse", "Two mechanic sheds", "Adoption tool"],
    },
    {
      name: "Demand forecasting model",
      problem:
        "Reorder decisions for spare parts were made by feel, risking both stockouts and tied-up capital.",
      decision:
        "ABC classification combined with Syntetos-Boylan categorisation, because intermittent demand breaks a single forecasting method.",
      metrics: ["235 active SKUs", "Continuous-review reorder points", "Real lead times"],
    },
    {
      name: "Supplier coverage gap analysis",
      problem:
        "The integration scope for a procurement platform depended on how many suppliers a common standard actually reached.",
      decision:
        "Measure before architecting. Roughly 22% coverage meant the design could not assume the standard; it had to treat it as one channel among several.",
      metrics: ["162 suppliers assessed", "~22% reachable", "Set integration scope"],
    },
  ],

  cases: [
    // ------------------------------------------------------------------ 01
    {
      slug: "atlas-diagnostic-hub",
      index: "01",
      eyebrow: "Atlas · Stage one · Internal",
      title: "Atlas Diagnostic Hub",
      subtitle:
        "Specified as an eighteen-module operating system for the e-bike workshop. Shipped as the one module every other module needs.",
      status: "Live in production",
      statusTone: "live",
      org: "Upway Germany GmbH",
      period: "2026",
      role: "Document owner, architect, sole builder",
      visual: "atlas",
      visualCaption:
        "The diagnostic lifecycle: identity resolves first, the drive system is detected from the real bike record, and the report is filed back against that identity.",
      facts: [
        { value: "18", label: "Module specifications authored" },
        { value: "7", label: "Phase roadmap" },
        { value: "6", label: "OEM drive systems in the lifecycle" },
        { value: "1", label: "Module built, deployed and live" },
      ],
      sections: [
        {
          id: "context",
          label: "Context",
          blocks: [
            {
              kind: "p",
              text: "A refurbishment workshop processes a large volume of used e-bikes, and each one arrives with no reliable history. A mechanic's working day is spread across manufacturer diagnostic tools, a warehouse system, spreadsheets and chat. None of those things know about each other, and none of them are anchored to the specific bike on the stand.",
            },
            {
              kind: "p",
              text: "I was not hired to fix that. I was hired to source spare parts, which meant I spent every day downstream of the consequences: parts ordered against a bike whose configuration nobody had recorded.",
            },
          ],
        },
        {
          id: "problem",
          label: "Problem",
          blocks: [
            {
              kind: "p",
              text: "Diagnostics were happening, but they were not being captured against bike identity. Each drive system, Bosch, Shimano, Yamaha, Specialized, TQ, FIT, ships its own desktop tool with its own installation and connection ritual. The mechanic ran the right tool, read the result, fixed the bike, and the record of what the tool said stayed on whichever laptop happened to run it.",
            },
            {
              kind: "p",
              text: "So the next person to touch that bike started from zero. Multiply that across a refurbishment pipeline and you get a workshop that cannot answer basic questions about its own throughput or its own quality.",
            },
          ],
        },
        {
          id: "users",
          label: "Users",
          blocks: [
            {
              kind: "list",
              items: [
                "Mechanics, the primary users, working at a stand with a specific bike in front of them and no interest in software for its own sake.",
                "Workshop leads, who need to know what state the pipeline is in without walking it.",
                "Procurement, my own function, sitting downstream of every diagnostic decision.",
                "Operations leadership, who need throughput and quality to be measurable rather than anecdotal.",
              ],
            },
          ],
        },
        {
          id: "discovery",
          label: "Discovery",
          blocks: [
            {
              kind: "p",
              text: "Discovery here was participant observation rather than a research sprint, and I want to be precise about that because it is both the strength and the limitation of this case. I was inside the operation daily, so I did not need to be told where the friction was. What I did need to do was reconcile two pictures: what the floor actually did, step by step, and what the company's analytics layer already knew about each bike.",
            },
            {
              kind: "p",
              text: "That reconciliation produced the central finding. The data to identify a bike properly already existed. It was simply not reachable from the place where the work happened.",
            },
          ],
        },
        {
          id: "thinking",
          label: "Product thinking",
          blocks: [
            {
              kind: "p",
              text: "Four decisions shaped the product more than anything else, and each one cost something.",
            },
            {
              kind: "decisions",
              rows: [
                {
                  decision: "Specify eighteen modules, then ship exactly one.",
                  why: "An operating system pitched as a single delivery does not get built. Writing the full scope made the sequencing argument possible; shipping the diagnostic hub first made the argument credible, because it is the module every other module depends on for identity and reporting.",
                  tradeoff:
                    "Read without the shipped module, an eighteen-module specification looks like over-scoping.",
                },
                {
                  decision:
                    "Resolve bike identity from the existing analytics layer rather than a new database.",
                  why: "The organisation already held the truth about each bike. A parallel bike table would have started drifting from that truth on day one, and reconciling them later is a far worse problem than the one being solved.",
                  tradeoff:
                    "The product inherits the latency and refresh characteristics of an analytics layer that was never designed for interactive lookups.",
                },
                {
                  decision:
                    "Model the manufacturer tool as a lifecycle, not a launch button.",
                  why: "Detect, install, connect, run, file. The failures live in the gaps between those steps, and a mechanic needs to know which step failed in order to do anything about it. A single button that either works or does not is unusable on a shop floor.",
                  tradeoff:
                    "Considerably more state to design, build and test than a launcher would need.",
                },
                {
                  decision:
                    "Put on-hardware tool control in a separate native agent, not in the browser.",
                  why: "A browser cannot drive manufacturer desktop tooling. Pretending otherwise would have forced a compromise into the core architecture to preserve a single-deployable story that nobody had asked for.",
                  tradeoff:
                    "A second deployable, a Windows dependency, and a slower path to a complete experience.",
                },
              ],
            },
          ],
        },
        {
          id: "solution",
          label: "Solution",
          blocks: [
            {
              kind: "p",
              text: "A mechanic types a bike identifier. Atlas resolves the real bike from the company's data layer, detects which drive system it uses, and walks the manufacturer tool lifecycle for that system, installing if needed, connecting, running, and then filing the resulting report back against that bike's identity.",
            },
            {
              kind: "p",
              text: "The point is the last step. The value is not the diagnostic; the workshop was already doing diagnostics. The value is that the diagnostic now belongs to the bike, so the next person inherits it.",
            },
          ],
        },
        {
          id: "role",
          label: "My role",
          blocks: [
            {
              kind: "p",
              text: "I authored the product requirements document and all eighteen module specifications as named document owner. I designed the module boundaries and the phase order. I then built and deployed the first module, the React front end and the NestJS bike and reports API, and I am currently building the .NET Windows agent that handles on-hardware tool control.",
            },
            {
              kind: "note",
              text: "To be exact about what is shipped: the front end and API are live. The Windows agent is in build and is not in production. I would rather say that here than be corrected in an interview.",
            },
            {
              kind: "p",
              text: "There was no product team, no designer and no second engineer. That is the honest shape of it, and it is both why the case is unusual and why I want my next role to have those people in it.",
            },
          ],
        },
        {
          id: "execution",
          label: "Execution",
          blocks: [
            {
              kind: "p",
              text: "The hardest engineering problem was not the interface. It was making an analytics layer behave acceptably as an interactive lookup, session-authenticated access and asynchronous polling to absorb query latency without making the mechanic stare at a spinner with no explanation.",
            },
            {
              kind: "p",
              text: "The hardest product problem was resisting module two. Every conversation about the diagnostic hub surfaced an adjacent thing that could be built next, and the specification existed precisely so those conversations could end with a phase number rather than a new branch.",
            },
          ],
        },
        {
          id: "outcome",
          label: "Outcome",
          blocks: [
            {
              kind: "outcomes",
              rows: [
                {
                  kind: "measured",
                  text: "Module one is built, deployed and in use. The eighteen specifications and the seven-phase roadmap exist as the reference document for the programme.",
                },
                {
                  kind: "measured",
                  text: "The same bike-identity layer now underpins two further surfaces: a B2B procurement prototype and a consumer storefront.",
                },
                {
                  kind: "target",
                  text: "Time from bike arriving at a stand to a filed diagnostic report. I designed for it; I have not yet instrumented it.",
                },
                {
                  kind: "open",
                  text: "Diagnostic capture rate across the pipeline. This is the number that would prove the thesis, and it is the first thing I would build measurement for.",
                },
              ],
            },
          ],
        },
        {
          id: "learnings",
          label: "Learnings",
          blocks: [
            {
              kind: "list",
              items: [
                "Writing the whole specification and shipping a fraction of it is not a contradiction. The document's job is to make sequencing arguable; the module's job is to prove the sequence starts somewhere real.",
                "Building what I had specified changed how I specify. I write far less ambiguity now, because I am the one who has to resolve it at two in the morning.",
                "I should have instrumented the first module at the same time I built it. Shipping without measurement meant the strongest argument for phase two had to be made from reasoning rather than data.",
              ],
            },
          ],
        },
        {
          id: "next",
          label: "Next iteration",
          blocks: [
            {
              kind: "list",
              items: [
                "Finish and deploy the Windows agent, closing the loop between the interface and the hardware.",
                "Instrument capture rate and time-to-report before building anything else.",
                "Take module two only after that data exists, and let it change the phase order if it wants to.",
              ],
            },
          ],
        },
      ],
      stack: [
        { group: "Front end", items: ["React 19", "TypeScript", "Vite", "Tailwind", "TanStack Router and Query"] },
        { group: "Services", items: ["NestJS", "Node.js", ".NET 8 Windows agent (in build)"] },
        { group: "Data", items: ["BigQuery", "Metabase", "SQL", "Async polling over session-authenticated access"] },
      ],
    },

    // ------------------------------------------------------------------ 02
    {
      slug: "frame-number-identity",
      index: "02",
      eyebrow: "Research · Product judgment",
      title: "Frame-number identity and the battery passport",
      subtitle:
        "A fifteen-thousand-word investigation that reframed a data-quality annoyance as a compliance exposure, and recommended against the obvious solution.",
      status: "Investigation delivered",
      statusTone: "research",
      org: "Upway Germany GmbH · self-initiated",
      period: "2026",
      role: "Sole author and investigator",
      visual: "identity",
      visualCaption:
        "Five graded options scored against weighted criteria. The automated-reading option ranked last, and the recommendation followed the score rather than the fashion.",
      facts: [
        { value: "~15,000", label: "Words of structured investigation" },
        { value: "5", label: "Solution options scored in a weighted matrix" },
        { value: "103/175", label: "Score of the OCR option, ranked last" },
        { value: "Feb 2027", label: "EU battery passport obligation" },
      ],
      sections: [
        {
          id: "context",
          label: "Context",
          blocks: [
            {
              kind: "p",
              text: "Frame numbers are how a bicycle is identified in the world: for theft registers, for warranty, for recalls, and shortly for regulated battery documentation. In a refurbishment operation they are captured by hand, by a person, at intake, at speed.",
            },
            {
              kind: "p",
              text: "Nobody asked me to look at this. I was outside the team that owned it. I looked because I kept meeting the downstream symptoms in procurement and wanted to understand the cause.",
            },
          ],
        },
        {
          id: "problem",
          label: "Problem",
          blocks: [
            {
              kind: "p",
              text: "The framing I inherited was that inaccurate frame numbers are an operational inefficiency. The investigation's central argument is that this framing is wrong, and dangerously so.",
            },
            {
              kind: "p",
              text: "A transcription error does not fail a stolen-goods register check. It silently passes one. The system reports that a verification occurred; what actually occurred was a lookup of a number that belongs to no bike, or worse, to a different one. The output is a false record of a check that never meaningfully happened, and false records are a different category of risk from slow processes.",
            },
            {
              kind: "p",
              text: "There is also a clock on it. The EU battery passport obligation for light means of transport takes effect in February 2027, and it presumes a durable, correct link between a physical unit and its documentation.",
            },
          ],
        },
        {
          id: "users",
          label: "Users and stakeholders",
          blocks: [
            {
              kind: "list",
              items: [
                "Intake staff, who capture the number under time pressure and currently have no legitimate way to say 'I cannot read this'.",
                "The workshop platform team, who own the field and the validation rules.",
                "Legal and compliance, who inherit the exposure and were not part of the original conversation.",
                "Customers, whose ownership documentation depends on the number being right.",
              ],
            },
          ],
        },
        {
          id: "discovery",
          label: "Discovery",
          blocks: [
            {
              kind: "p",
              text: "I researched how serial numbers are actually constructed across the brands the operation handles, several major manufacturer groups, each with its own format, position and character set, with a view to whether format validation could be expressed as rules at all.",
            },
            {
              kind: "p",
              text: "I assessed the third-party supplier-data standard in use and established that it offers no frame-number validation, which closed off the easiest hoped-for answer.",
            },
            {
              kind: "p",
              text: "And I looked for a second, independent capture of the same number somewhere else in the business. There is a plausible one in the acquisition record: a number captured at a different moment, by a different person, for a different purpose. That is the definition of an independent signal, and it may already exist at zero engineering cost. I flagged verifying it as the single highest-value unknown.",
            },
          ],
        },
        {
          id: "thinking",
          label: "Product thinking",
          blocks: [
            {
              kind: "p",
              text: "This case is here because of what it recommends against. Five graded options were scored against weighted criteria; the automated-reading option came last.",
            },
            {
              kind: "decisions",
              rows: [
                {
                  decision:
                    "Recommend against optical character recognition as the primary capture mechanism.",
                  why: "Two reasons, and the second matters more. First, most of the value people expect from OCR actually comes from having stored the photograph, not from having read it, and you can store the photograph today. Second, showing an operator an automated reading before they commit their own destroys the independence that makes two-signal verification meaningful. An anchored second signal is not a second signal.",
                  tradeoff:
                    "Declining the visibly modern solution, in an environment where 'we added AI' is an easier sentence to say than 'we scored it and it lost'.",
                },
                {
                  decision:
                    "Model the frame number as a verified attribute of a bike-identity entity, not as a primary key.",
                  why: "No universal serial standard exists, legitimate cross-brand duplicates occur, and there is no cross-manufacturer resolution database to arbitrate them. Any schema that assumes uniqueness will eventually be wrong about a real bike, and will resolve that conflict destructively.",
                  tradeoff:
                    "A more complex data model than a unique-constrained string field, and a harder conversation with anyone who wants a simple key.",
                },
                {
                  decision:
                    "Photograph the frame-number location at intake as the highest-value single intervention.",
                  why: "It is cheap, it is available now, and, critically, it retains its full value even if no automation is ever built on top of it. It converts an unrecoverable error into a recoverable one.",
                  tradeoff:
                    "Adds a step to an intake process that is already under time pressure.",
                },
                {
                  decision:
                    "Introduce a legitimate 'unreadable' status with an escalation path.",
                  why: "Where a system demands a value, a person under time pressure will supply one. Forcing a field produces fiction and then launders it as data. Making 'unreadable' a valid, visible, routed outcome is how you keep the dataset honest.",
                  tradeoff:
                    "A visible queue of unresolved bikes, which looks worse on a dashboard than a silently complete field.",
                },
              ],
            },
            {
              kind: "note",
              text: "The document also lists ten things explicitly not to build yet, among them hard-blocking validation, brand-format libraries across the full inventory, uniqueness constraints, and automatic model derivation from the number. The 'not yet' list took longer to write than the recommendations.",
            },
          ],
        },
        {
          id: "solution",
          label: "Recommendation",
          blocks: [
            {
              kind: "p",
              text: "Capture the photograph now. Reconcile against the existing independent capture if verification confirms it exists. Build a multi-signal confidence model rather than a binary valid-or-invalid flag. Let 'unreadable' be a real answer. Sequence anything automated behind an experiment with pre-committed success gates, and treat the regulatory date as the forcing function it is.",
            },
          ],
        },
        {
          id: "role",
          label: "My role",
          blocks: [
            {
              kind: "p",
              text: "Sole author and investigator. Self-initiated, unsolicited, and outside my job description. I did the brand-format research, the standards assessment, the data-modelling argument, the weighted decision matrix, the phased roadmap and the experiment design with explicit success gates.",
            },
          ],
        },
        {
          id: "outcome",
          label: "Outcome",
          blocks: [
            {
              kind: "outcomes",
              rows: [
                {
                  kind: "measured",
                  text: "The investigation is complete and delivered: a structured document with a decision matrix, a phased verification roadmap and an experiment design.",
                },
                {
                  kind: "qualitative",
                  text: "It changed how the problem is framed, from an efficiency complaint to a documented compliance exposure with a date attached.",
                },
                {
                  kind: "open",
                  text: "I cannot claim a roadmap outcome from it. What this case offers is the reasoning, not a result, and I would rather present it that way than overstate it.",
                },
              ],
            },
          ],
        },
        {
          id: "learnings",
          label: "Learnings",
          blocks: [
            {
              kind: "list",
              items: [
                "Reframing a problem is often worth more than solving the version you were handed. The efficiency framing had no urgency; the compliance framing has a date.",
                "The most valuable output of an investigation can be a well-argued no. Ranking the appealing option last, in writing, with a score, is a thing a product person has to be able to do.",
                "A recommendation that produces no decision is an incomplete piece of work. Next time I would agree the decision forum and the decision date before writing fifteen thousand words.",
              ],
            },
          ],
        },
        {
          id: "next",
          label: "Next iteration",
          blocks: [
            {
              kind: "list",
              items: [
                "Verify the independent second capture. It is the cheapest possible win and it is still an unknown.",
                "Run the photograph-at-intake change as a scoped experiment with the pre-committed gates already designed.",
                "Revisit automated reading only after there is a photograph corpus to evaluate it against, the score changes when the inputs change.",
              ],
            },
          ],
        },
      ],
      stack: [
        { group: "Method", items: ["Weighted decision matrix", "Phased roadmap", "Experiment design with success gates"] },
        { group: "Research", items: ["Brand serial-format analysis", "Regex validation design", "Third-party standard assessment"] },
        { group: "Domain", items: ["EU battery passport regulation", "Stolen-goods register mechanics", "Identity data modelling"] },
      ],
    },

    // ------------------------------------------------------------------ 03
    {
      slug: "atlas-procurement-network",
      index: "03",
      eyebrow: "Atlas · Stage two · B2B",
      title: "Atlas Procurement Network",
      subtitle:
        "A procurement layer over more than 150 fragmented EU supplier portals, proven as a seventeen-screen prototype before a line of production code.",
      status: "Specified and prototyped",
      statusTone: "prototype",
      org: "Upway Germany GmbH",
      period: "2026",
      role: "Specification author, prototype designer",
      visual: "procurement",
      visualCaption:
        "Five personas across a single order lifecycle. Every supplier conversation resolves back to the purchase order, the bike, the shipment and the invoice.",
      facts: [
        { value: "150+", label: "Fragmented EU supplier portals" },
        { value: "17", label: "Screens in the interactive prototype" },
        { value: "5", label: "Personas the flow was designed against" },
        { value: "~18 min", label: "To identify one part, documented current state" },
      ],
      sections: [
        {
          id: "context",
          label: "Context",
          blocks: [
            {
              kind: "p",
              text: "Sourcing a spare part for a European e-bike means visiting the manufacturer's business portal. There are a great many manufacturers, each portal is separate, and access is granted per brand and per country. This is my actual job, so the current state described below is not a research artefact; it is my working day, written down.",
            },
          ],
        },
        {
          id: "problem",
          label: "Problem",
          blocks: [
            {
              kind: "p",
              text: "One login per brand, per country, with no shared session. Around ten browser tabs open in parallel for a single search. Roughly eighteen minutes to identify one part, and a wrong-part rate of about sixteen per cent.",
            },
            {
              kind: "p",
              text: "The regional dimension is the part people miss. A login issued in one country returns that country's stock and that country's catalogue. A bike sold in Germany should not be sourcing its parts from a neighbouring country's warehouse by accident, and the portal will not stop you; it has no idea what you are working on.",
            },
            {
              kind: "note",
              text: "Both figures are documented current-state measurements from the requirements work, not results of a fix. The targets set against them appear under Outcome, labelled as targets.",
            },
          ],
        },
        {
          id: "users",
          label: "Users",
          blocks: [
            {
              kind: "p",
              text: "The single most useful discovery in this whole piece of work was about who the user is not.",
            },
            {
              kind: "p",
              text: "Mechanics do not order parts. They request them. Procurement staff at that specific facility validate compatibility and place the order on the regional portal, because portal access is held per facility and carries commercial terms. A product designed around 'mechanic buys part' would have been rejected on contact with the operation, and it is the obvious design if you have never stood in the building.",
            },
            {
              kind: "list",
              items: [
                "Mechanic, raises a request against a bike, needs to know it was heard.",
                "Facility procurement, validates, sources, places the order, owns the supplier relationship.",
                "Finance, matches purchase orders to invoices and chases what does not reconcile.",
                "Workshop lead, needs to know what is blocking which bike.",
                "Administrator, manages portal credentials and supplier records.",
              ],
            },
          ],
        },
        {
          id: "discovery",
          label: "Discovery",
          blocks: [
            {
              kind: "p",
              text: "Before designing the integration architecture I measured how far the obvious shortcut would actually get us. A common supplier-data standard exists in this industry, and the tempting assumption is to build on it and be done.",
            },
            {
              kind: "p",
              text: "I ran a coverage gap analysis across 162 suppliers. Roughly twenty-two per cent were reachable through the standard. That single number set the scope of the entire procurement phase: the standard is one channel among several, not the foundation, and any architecture that assumed otherwise would have failed at four suppliers in five.",
            },
          ],
        },
        {
          id: "thinking",
          label: "Product thinking",
          blocks: [
            {
              kind: "decisions",
              rows: [
                {
                  decision:
                    "Build a seventeen-screen, five-persona interactive prototype instead of production code.",
                  why: "Integrating with a large number of portals is a programme, not a sprint. The expensive mistake is not a slow integration; it is a fast integration into the wrong workflow. A prototype makes the workflow arguable with the people who live in it, before the cost is committed.",
                  tradeoff:
                    "A prototype is not evidence of delivery, and I have to say plainly that this stage is not shipped.",
                },
                {
                  decision:
                    "Design around request-and-fulfil rather than direct ordering.",
                  why: "It matches how authority and commercial terms actually sit in the organisation. Fighting that structure with software is a fight software loses.",
                  tradeoff:
                    "A slower path for the mechanic, and a hand-off that has to be made fast enough not to be routed around.",
                },
                {
                  decision:
                    "Make correspondence a first-class object linked to the order.",
                  why: "The truth of a procurement dispute lives in email threads nobody can find. Auto-linking every supplier conversation to its purchase order, bike, shipment and invoice turns the argument from recollection into a record.",
                  tradeoff:
                    "Meaningful complexity in matching and threading, for a feature that only proves its worth when something goes wrong.",
                },
                {
                  decision:
                    "Treat supplier data as fetched-and-retained rather than pre-collected.",
                  why: "Catalogue and stock data goes stale almost immediately, and a stale answer presented confidently is worse than no answer. Retaining what was actually returned also builds a record of what was true at the time an order was placed, which is what a dispute needs.",
                  tradeoff:
                    "Latency on a first lookup, and a caching layer that has to be right.",
                },
              ],
            },
          ],
        },
        {
          id: "solution",
          label: "Solution",
          blocks: [
            {
              kind: "p",
              text: "One order queue with an explicit lifecycle, purchase-order and invoice matching, supplier performance and spend visibility, and a shared mailbox where every supplier conversation resolves back to the order it belongs to. The mechanic raises a request against a bike; procurement sees it in context and acts; finance can trace what happened afterwards without asking anyone.",
            },
          ],
        },
        {
          id: "role",
          label: "My role",
          blocks: [
            {
              kind: "p",
              text: "I documented the current state from my own operational role, ran the supplier coverage analysis, wrote the specification for this stage as part of the Atlas module set, defined the five personas and their journeys, and designed the interactive prototype across all seventeen screens.",
            },
            {
              kind: "note",
              text: "I did not build this stage. It is specified and prototyped. Stage one of Atlas is the shipped one.",
            },
          ],
        },
        {
          id: "outcome",
          label: "Outcome",
          blocks: [
            {
              kind: "outcomes",
              rows: [
                {
                  kind: "measured",
                  text: "A documented current state, around eighteen minutes per part search, roughly sixteen per cent wrong-part rate, that had never previously been written down as a number.",
                },
                {
                  kind: "measured",
                  text: "Supplier coverage established at roughly 22% of 162 suppliers through the common standard, which set the integration scope.",
                },
                {
                  kind: "measured",
                  text: "A seventeen-screen, five-persona interactive prototype that can be walked through end to end.",
                },
                {
                  kind: "target",
                  text: "Part identification under three minutes and a wrong-part rate below five per cent. These are the targets the specification commits to. They are not results.",
                },
              ],
            },
          ],
        },
        {
          id: "learnings",
          label: "Learnings",
          blocks: [
            {
              kind: "list",
              items: [
                "Measuring the coverage of the convenient standard before designing around it was the highest-leverage hour in the project. Twenty-two per cent is a different architecture from ninety.",
                "Working the operational job is an unfair discovery advantage, and it has a matching blind spot: I have to be deliberate about validating with people whose role I do not hold.",
                "Prototyping in five personas exposed hand-off failures that no single-persona flow would have surfaced. Most of the pain in procurement is at the seams.",
              ],
            },
          ],
        },
        {
          id: "next",
          label: "Next iteration",
          blocks: [
            {
              kind: "list",
              items: [
                "Test the prototype with procurement staff at a second facility, to separate what is true of the operation from what is true of my facility.",
                "Integrate the highest-volume suppliers first and let real usage rank the rest, rather than pursuing coverage for its own sake.",
                "Instrument time-to-identify from day one, so the target becomes a measurement instead of a promise.",
              ],
            },
          ],
        },
      ],
      stack: [
        { group: "Product", items: ["Module specification", "Five personas and journeys", "17-screen interactive prototype"] },
        { group: "Analysis", items: ["Supplier coverage gap analysis", "Current-state process mapping", "SLA and spend modelling"] },
        { group: "Concept architecture", items: ["Order lifecycle model", "PO and invoice matching", "Correspondence linking"] },
      ],
    },

    // ------------------------------------------------------------------ 04
    {
      slug: "parts-marketplace",
      index: "04",
      eyebrow: "Atlas · Stage three · B2C",
      title: "Parts Marketplace",
      subtitle:
        "Enter a frame number and the entire storefront re-scopes to parts that fit that specific bike. The same identity layer, pointed outward.",
      status: "Live demo",
      statusTone: "live",
      org: "Upway Germany GmbH",
      period: "2026",
      role: "Designer and sole builder",
      visual: "marketplace",
      visualCaption:
        "Identity first, catalogue second. Fitment is resolved before the shopper browses, rather than being their problem to verify at checkout.",
      facts: [
        { value: "46", label: "SKUs across five categories" },
        { value: "1", label: "Frame number scopes the whole storefront" },
        { value: "3", label: "Steps from basket to order" },
        { value: "React 19", label: "With Vite, deployed on Vercel" },
      ],
      sections: [
        {
          id: "context",
          label: "Context",
          blocks: [
            {
              kind: "p",
              text: "Having built the internal identity layer for Atlas, the obvious question was whether it was worth anything facing outward. Consumers buying e-bike parts have the same underlying problem the workshop has, without any of the workshop's expertise to compensate.",
            },
          ],
        },
        {
          id: "problem",
          label: "Problem",
          blocks: [
            {
              kind: "p",
              text: "Buying a part for an e-bike online fails at fitment, not at browsing. The catalogue is usually fine. What the shopper cannot do is establish, with confidence, that a given component fits their specific bike, and e-bikes make this materially harder than bicycles, because the drive system constrains far more of the machine than a shopper expects.",
            },
            {
              kind: "p",
              text: "Almost every storefront resolves this by making compatibility the buyer's problem, with a filter list and a disclaimer. That produces two bad outcomes: abandoned baskets from people who are not sure, and returns from people who were wrong.",
            },
          ],
        },
        {
          id: "users",
          label: "Users",
          blocks: [
            {
              kind: "p",
              text: "A rider who owns one bike, is not an expert in it, needs one part, and has a frame number available on the bike itself. They are not shopping for pleasure; they are trying to make something work again.",
            },
          ],
        },
        {
          id: "discovery",
          label: "Discovery",
          blocks: [
            {
              kind: "p",
              text: "This came from the internal work rather than from consumer research, and I will not dress it up as the latter. Building the diagnostic hub made it concrete that bike identity resolves cleanly from a frame number, and once you have that, the consumer question inverts: rather than filtering a catalogue down, you can scope it from the start.",
            },
          ],
        },
        {
          id: "thinking",
          label: "Product thinking",
          blocks: [
            {
              kind: "decisions",
              rows: [
                {
                  decision: "Identity first, catalogue second.",
                  why: "The shopper enters a frame number before they browse, and the storefront re-scopes to what fits. It moves the fitment burden from the least-informed party to the system that can actually answer it.",
                  tradeoff:
                    "A gate before browsing, which is exactly the sort of friction conventional e-commerce advice tells you to remove. It earns its place only because the answer behind it is genuinely useful.",
                },
                {
                  decision:
                    "Forty-six SKUs across five categories, not a full catalogue.",
                  why: "The thesis under test is fitment-scoped browsing. Catalogue breadth tests nothing and costs weeks. A narrow catalogue makes the mechanism visible.",
                  tradeoff:
                    "It reads as a demo rather than a product, and I present it as one.",
                },
                {
                  decision: "Fitment shown on the card, not at checkout.",
                  why: "Confidence is only worth anything at the moment of consideration. Confirming compatibility after someone has committed is reassurance; showing it while they choose is the product.",
                  tradeoff:
                    "More information density on each card, and a harder layout problem on small screens.",
                },
                {
                  decision: "Three-step checkout with no account requirement.",
                  why: "An account gate in front of a thirty-euro part is where conversion goes to die, and the shopper has no reason to expect a relationship with the seller.",
                  tradeoff:
                    "No persistent order history and no retention hook, both deliberately out of scope for what this was testing.",
                },
              ],
            },
          ],
        },
        {
          id: "solution",
          label: "Solution",
          blocks: [
            {
              kind: "p",
              text: "A rider enters a frame number. The storefront re-scopes to parts that fit that bike. Faceted search by brand, drive system and price narrows further, every card carries an explicit fitment indicator, and checkout is three steps with no account.",
            },
          ],
        },
        {
          id: "role",
          label: "My role",
          blocks: [
            {
              kind: "p",
              text: "Sole designer and builder. Interaction design, interface, catalogue modelling, fitment logic, build and deployment.",
            },
          ],
        },
        {
          id: "outcome",
          label: "Outcome",
          blocks: [
            {
              kind: "outcomes",
              rows: [
                {
                  kind: "measured",
                  text: "Built and deployed as a working demonstration on the same bike-identity model as the internal product.",
                },
                {
                  kind: "qualitative",
                  text: "It demonstrates that the identity layer has value beyond the workshop, the strategic point of building it in the first place.",
                },
                {
                  kind: "open",
                  text: "No commercial deployment, so no conversion or return-rate data. The consumer thesis is argued here, not proven.",
                },
              ],
            },
          ],
        },
        {
          id: "learnings",
          label: "Learnings",
          blocks: [
            {
              kind: "list",
              items: [
                "An internal data model with a clear identity spine turns out to be a product asset, not just plumbing. That was the transferable insight.",
                "Deliberately restricting the catalogue kept the build to something I could actually finish alone, and made the mechanism easier to explain than a broad one would have been.",
                "Without conversion data this remains an argument. I would rather build the measurement than add more SKUs.",
              ],
            },
          ],
        },
        {
          id: "next",
          label: "Next iteration",
          blocks: [
            {
              kind: "list",
              items: [
                "Test the frame-number gate against a conventional catalogue entry, because the gate is the riskiest decision in the design.",
                "Handle the unknown-frame-number case properly. Right now the happy path is well served and the edge is not.",
                "Instrument the step from scoped catalogue to basket, which is where the thesis either holds or does not.",
              ],
            },
          ],
        },
      ],
      stack: [
        { group: "Front end", items: ["React 19", "TypeScript", "Vite", "Tailwind"] },
        { group: "Product", items: ["Fitment model", "Faceted search", "Three-step checkout"] },
        { group: "Delivery", items: ["Vercel", "Git"] },
      ],
    },

    // ------------------------------------------------------------------ 05
    {
      slug: "procurement-request-pipeline",
      index: "05",
      eyebrow: "Internal tool · Shipped and adopted",
      title: "Making every parts request visible",
      subtitle:
        "The tool that replaced chat, email and word-of-mouth with a single queue. The smallest thing here, and the one with the cleanest adoption evidence.",
      status: "Live and in daily use",
      statusTone: "live",
      org: "Upway Germany GmbH",
      period: "2026",
      role: "Sole designer and builder",
      visual: "pipeline",
      visualCaption:
        "A four-stage lifecycle with one shared view. Both the person who asked and the person who buys are looking at the same record.",
      facts: [
        { value: "50", label: "Requests delivered at snapshot" },
        { value: "23", label: "Open in the queue at snapshot" },
        { value: "4", label: "Stages in the lifecycle" },
        { value: "1", label: "Shared view for requester and buyer" },
      ],
      sections: [
        {
          id: "context",
          label: "Context",
          blocks: [
            {
              kind: "p",
              text: "This came before Atlas, and in a real sense it is why Atlas exists. It is the smallest possible version of the same idea: make an invisible operational process visible.",
            },
          ],
        },
        {
          id: "problem",
          label: "Problem",
          blocks: [
            {
              kind: "p",
              text: "Supply requests arrived by chat, by email and by someone catching me on the workshop floor. They were untracked and unprioritised, so they were routinely lost, occasionally bought twice, and impossible to answer questions about.",
            },
            {
              kind: "p",
              text: "The most expensive symptom was not the lost request. It was the volume of conversation generated by people asking where their request had got to, a cost paid by everyone, every day, forever.",
            },
          ],
        },
        {
          id: "users",
          label: "Users",
          blocks: [
            {
              kind: "list",
              items: [
                "Mechanics and workshop staff raising requests, usually standing at a bench with a phone.",
                "Procurement, me, working the queue.",
                "Workshop leads who need to know what is blocking a bike.",
              ],
            },
          ],
        },
        {
          id: "discovery",
          label: "Discovery",
          blocks: [
            {
              kind: "p",
              text: "I was the bottleneck, so the discovery was reading my own inbox. What made it useful was noticing the split: a minority of messages were new requests, and the majority were status chases. That ratio determined the entire design.",
            },
          ],
        },
        {
          id: "thinking",
          label: "Product thinking",
          blocks: [
            {
              kind: "decisions",
              rows: [
                {
                  decision:
                    "One shared pipeline visible to requester and buyer, not a buyer-side queue.",
                  why: "If most of the traffic is status-chasing, then showing status is not a nice-to-have; it is the feature. A private queue would have fixed my problem and left everyone else's untouched.",
                  tradeoff:
                    "The work in progress is visible to everyone, including when it is slow. That is uncomfortable and it is also the point.",
                },
                {
                  decision: "A unique identifier on every request.",
                  why: "You cannot have a conversation about a thing that has no name. The identifier is what makes a request referenceable in a corridor, in an email and in a report.",
                  tradeoff: "None worth mentioning. This should have existed already.",
                },
                {
                  decision: "Two urgency levels, not five.",
                  why: "A five-level priority scale becomes all-urgent within a month, and then it is a zero-level scale that took longer to build. Two levels force a real choice.",
                  tradeoff:
                    "Genuine nuance is lost, and occasionally something is flagged urgent that is merely important.",
                },
                {
                  decision: "Mobile-first intake.",
                  why: "The requester is standing at a bench with dirty hands, not sitting at a desk. A form that assumes a desk does not get filled in, and a process nobody uses is not a process.",
                  tradeoff:
                    "Constrained form design and less structured data captured per request than a desktop form could have gathered.",
                },
              ],
            },
          ],
        },
        {
          id: "solution",
          label: "Solution",
          blocks: [
            {
              kind: "p",
              text: "A mobile-first intake form feeds a live queue with four stages, open, pending, ordered, delivered, with a unique identifier and an urgency flag on every request, sorted so the queue itself says what to do next. It was later extended into broader inventory tracking with zone-based stock.",
            },
          ],
        },
        {
          id: "role",
          label: "My role",
          blocks: [
            {
              kind: "p",
              text: "Sole designer and builder, and also the primary user, which is the best and worst possible position. Best, because the feedback loop is instant. Worst, because I had to keep checking I was building for the workshop rather than for my own convenience.",
            },
          ],
        },
        {
          id: "outcome",
          label: "Outcome",
          blocks: [
            {
              kind: "outcomes",
              rows: [
                {
                  kind: "measured",
                  text: "Fifty requests delivered and twenty-three open in the live queue at the point the figures were taken. The ad-hoc chat and email channel was replaced rather than supplemented.",
                },
                {
                  kind: "qualitative",
                  text: "Status-chasing conversations dropped noticeably once status was visible, which was the design intent.",
                },
                {
                  kind: "open",
                  text: "I never measured request cycle time before and after. It is the obvious number and I did not capture the baseline, a mistake I have not repeated.",
                },
              ],
            },
          ],
        },
        {
          id: "learnings",
          label: "Learnings",
          blocks: [
            {
              kind: "list",
              items: [
                "Adoption came from removing an annoyance for the requester, not from being a better system for me. Tools built for the person with the problem get used; tools built for the person with the queue do not.",
                "Two urgency levels was the decision I was most tempted to reverse and most glad I did not.",
                "Capture the baseline before you ship. I have a strong before-and-after story here and no numbers to put behind it.",
              ],
            },
          ],
        },
        {
          id: "next",
          label: "Next iteration",
          blocks: [
            {
              kind: "list",
              items: [
                "Add cycle-time measurement per stage, so the queue can show where it is actually slow instead of where it feels slow.",
                "Link requests to the bike they are blocking, which is the join that makes this part of Atlas rather than adjacent to it.",
                "Close the loop back to the requester on delivery, rather than relying on them to notice.",
              ],
            },
          ],
        },
      ],
      stack: [
        { group: "Build", items: ["Google Apps Script", "HtmlService single-page app", "Google Sheets as data layer"] },
        { group: "Product", items: ["Four-stage lifecycle", "Mobile-first intake", "Shared status visibility"] },
        { group: "Access", items: ["Workspace authentication", "Role-aware views"] },
      ],
    },
  ],
};
