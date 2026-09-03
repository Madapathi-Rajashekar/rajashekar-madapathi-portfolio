import type { Dictionary } from "./types";

export const de: Dictionary = {
  meta: {
    siteName: "Rajashekar Madapathi",
    tagline: "Product Builder: von der Operations-Praxis zur ausgelieferten Software",
    description:
      "Ich schreibe die Spezifikation und baue sie anschließend selbst. PRD-Autor und alleiniger Entwickler von Atlas, einem Betriebssystem aus 18 Modulen für E-Bike-Werkstätten. Produkt-Portfolio von Rajashekar Madapathi, Berlin.",
    ogAlt: "Rajashekar Madapathi · Produkt-Portfolio",
  },
  nav: {
    home: "Start",
    work: "Arbeiten",
    about: "Über mich",
    contact: "Kontakt",
    cv: "Lebenslauf",
    menu: "Menü",
    close: "Schließen",
    language: "Sprache",
    skipToContent: "Zum Inhalt springen",
    elsewhere: "Weiterführend",
  },
  common: {
    availability: "Offen für Produktrollen",
    location: "Berlin, Deutschland",
    email: "E-Mail",
    linkedin: "LinkedIn",
    downloadCv: "Lebenslauf herunterladen",
    readCase: "Case Study lesen",
    allWork: "Alle Arbeiten",
    nextCase: "Nächster Case",
    prevCase: "Vorheriger Case",
    backToWork: "Zurück zu den Arbeiten",
    onRequest: "Live-Demonstration auf Anfrage",
    role: "Rolle",
    context: "Kontext",
    status: "Status",
    period: "Zeitraum",
    stack: "Technologie",
    outcomeLabels: {
      measured: "Gemessen",
      target: "Zielwert, noch nicht gemessen",
      qualitative: "Qualitativ",
      open: "Weiterhin offen",
    },
    decisionTable: {
      decision: "Entscheidung",
      why: "Begründung",
      tradeoff: "Bewusst akzeptierter Nachteil",
    },
    confidentialityTitle: "Hinweis zur Vertraulichkeit",
    confidentialityBody:
      "Diese Arbeit ist im Unternehmenskontext entstanden. Interner Quellcode, Zugangsdaten, Lieferantendaten, interne Adressen und Namen von Kolleginnen und Kollegen fehlen hier bewusst. Jede auf dieser Seite gezeigte Oberfläche ist von Grund auf neu gezeichnet und mit erfundenen Daten gefüllt, um die Produktentscheidung zu illustrieren, nie eine Aufnahme eines laufenden Systems.",
    illustrative: "Illustrative Rekonstruktion. Erfundene Daten, eigens gezeichnet.",
  },

  home: {
    eyebrow: "Berlin, Deutschland · Offen für Produktrollen",
    headline: ["Ich schreibe die", "Spezifikation", "und baue sie", "anschließend selbst."],
    lede:
      "Meine Stellenbezeichnung lautet Ersatzteilspezialist. Tatsächlich habe ich das Product Requirements Document für Atlas verfasst, ein Betriebssystem aus 18 Modulen für E-Bike-Werkstätten, und dessen erstes Produktivmodul anschließend selbst gebaut und ausgeliefert. Der Ausgangspunkt meiner Arbeit ist fast immer eine Werkstatthalle und ein Problem, das noch niemand aufgeschrieben hat.",
    ctaPrimary: "Arbeiten ansehen",
    ctaSecondary: "Lebenslauf herunterladen",
    quickFacts: [
      { value: "18", label: "Modulspezifikationen als Document Owner verfasst" },
      { value: "1", label: "Davon gebaut und produktiv ausgeliefert" },
      { value: "3", label: "Produktflächen auf einer Bike-Identity-Ebene" },
      { value: "150+", label: "EU-Lieferantenportale im täglichen operativen Zuständigkeitsbereich" },
    ],
    patternTitle: "Wie ich arbeite",
    patternLede:
      "Immer dieselbe Schleife, mehrfach durchlaufen, meist ungefragt und meist allein. Es ist der Teil der Produktarbeit, für den ich bereits Belege habe.",
    pattern: [
      {
        step: "01",
        title: "Im Problem stehen",
        text: "Ich mache die operative Arbeit selbst, deshalb ist Discovery bei mir kein Research-Sprint. Ich weiß bereits, welcher Schritt wehtut und wem.",
      },
      {
        step: "02",
        title: "Erst schreiben, dann bauen",
        text: "Eine Spezifikation existiert, damit über die Reihenfolge gestritten werden kann. Achtzehn Modulspezifikationen und eine Phasen-Roadmap kamen vor der ersten Zeile Atlas-Code.",
      },
      {
        step: "03",
        title: "Hart schneiden, auch was nicht gebaut wird",
        text: "OCR in einer gewichteten Matrix auf den letzten Platz zu setzen und davon abzuraten war das bessere Ergebnis, als es gebaut zu haben.",
      },
      {
        step: "04",
        title: "Ausliefern und weiter korrigieren",
        text: "Ein Report für die Leitung durchlief über neun wöchentliche Release-Zyklen mit direktem Feedback. Einmal ausliefern ist nicht dasselbe wie nützlich sein.",
      },
    ],
    workTitle: "Ausgewählte Arbeiten",
    workLede:
      "Fünf Cases, ausgewählt danach, was sie belegen, nicht danach, was sie abdecken. Drei sind Stufen derselben Produktthese, einer ist eine Rechercheentscheidung, einer das kleine Werkzeug mit den saubersten Adoptionsbelegen.",
    capabilitiesTitle: "Was ich mitbringe",
    capabilitiesLede:
      "Aufgeführt nur dort, wo ein Ergebnis dahintersteht. Nichts davon ist Wunschdenken.",
    capabilities: [
      {
        group: "Produkt",
        items: [
          "PRD- und Modulspezifikations-Autorenschaft",
          "Problem-Discovery aus dem operativen Betrieb heraus",
          "Phasenweises Scoping und bewusstes Weglassen",
          "Personas und Journey-Design",
          "Gewichtete Entscheidungsmatrizen und dokumentierte Trade-offs",
          "Dokumentation und Pitch-Decks für Stakeholder",
        ],
      },
      {
        group: "Engineering",
        items: [
          "React 19, TypeScript, Vite, Tailwind",
          "TanStack Router und Query",
          "NestJS und Node.js",
          "Google Apps Script im Produktivbetrieb",
          "Puppeteer- und Headless-Chrome-Pipelines",
          "Vercel Serverless, Git, Turborepo",
        ],
      },
      {
        group: "Daten und KI",
        items: [
          "BigQuery, Metabase, SQL",
          "Session-authentifizierte API-Integration und asynchrones Polling",
          "KI-Agenten-Design mit Confidence-Scoring und Anti-Fabrication-Regeln",
          "LLM-gestützte natürlichsprachliche Suche über Live-Bestände",
          "Meldebestandsmodellierung, ABC- und Syntetos-Boylan-Klassifikation",
          "Zu wissen, wo ein Modell nichts verloren hat",
        ],
      },
    ],
    shippedTitle: "Außerdem ausgeliefert",
    shippedLede:
      "Kleinere interne Systeme, jedes für genau ein operatives Problem. Sie wiederholen dasselbe Muster und stehen deshalb hier, statt fünf weitere Case Studies zu werden.",
    closingTitle: "Ich suche die Struktur, ohne die ich bisher gearbeitet habe.",
    closingText:
      "Discovery, Spezifikation, Umsetzung und Iteration habe ich allein durchlaufen, neben einer operativen Vollzeitrolle. Was ich nicht getan habe: das Ganze innerhalb einer formalen Produktorganisation. Genau in diese Lücke möchte ich mich bewerben.",
  },

  work: {
    title: "Arbeiten",
    lede:
      "Fünf Case Studies. Jede benennt, was ich persönlich getan habe, welche Entscheidungen ich getroffen habe und welche Ergebnisse gemessen und nicht bloß beabsichtigt sind.",
    shippedTitle: "Außerdem ausgeliefert",
    shippedLede:
      "Interne Systeme für jeweils ein operatives Problem. Kurz gehalten, weil das Muster oben bereits belegt ist.",
  },

  about: {
    title: "Über mich",
    lede:
      "Operations-Spezialist, der immer wieder produktförmige Antworten auf operative Probleme gefunden hat, und irgendwann angefangen hat, auch die Spezifikationen zu schreiben.",
    bio: [
      "Ich arbeite bei Europas größter Plattform für aufbereitete E-Bikes, im Ersatzteilbereich eines Refurbishment-Standorts. Der Job umfasst Beschaffung über mehr als 150 EU-Lieferantenportale, Bestandsgenauigkeit, Rechnungsabgleich und wöchentliches Reporting. Das ist eine durch und durch operative Rolle, und ich werde sie nicht zu etwas anderem umdeuten.",
      "Interessant ist, was ich daraus gemacht habe. Ich stand täglich in der Lücke zwischen dem, was die Werkstatt brauchte, und dem, was die Systeme darüber sagen konnten, also habe ich angefangen, diese Lücken selbst zu schließen. Erst mit kleinen Werkzeugen, dann mit einer Anfragen-Pipeline, die Chat und E-Mail ersetzte, dann mit einem formalen Product Requirements Document für ein Werkstatt-Betriebssystem, und schließlich damit, dessen erstes Modul zu bauen und in Produktion zu bringen.",
      "Davor habe ich als Mitgründer das Produkt eines Frühphasen-Unternehmens verantwortet, das einen KI-gestützten Compliance-Workspace für EU-Berichtspflichten entwickelt. Dort habe ich Discovery-Interviews mit über fünfzehn Organisationen geführt und regulatorische Rahmenwerke in User Journeys übersetzt. Davor: Workforce-Management-Analyse in Indien, Bestandsmanagement in Berlin und ein Agile-Delivery-Praktikum bei JPMorgan Chase.",
      "Der rote Faden ist konstant. Mich zieht es in die unglamouröse Mitte eines Betriebs, dort wo die echten Randbedingungen liegen, und am liebsten mache ich aus dem, was ich dort lerne, etwas, das Menschen tatsächlich benutzen.",
    ],
    timelineTitle: "Werdegang",
    gapsTitle: "Was ich noch nicht getan habe",
    gapsLede:
      "Offen benannt, weil eine Hiring-Managerin oder ein Hiring-Manager das im ersten Gespräch ohnehin herausfindet, und weil es zum Argument dazugehört.",
    gaps: [
      "Ich habe noch nicht in einer formalen Produktorganisation gearbeitet, keine Roadmap oder OKR-Zyklen auf Unternehmensebene, kein cross-funktionales Team um mich herum.",
      "Der Großteil meiner Umsetzung war Alleinarbeit. Ich habe zwischen Mechanikern, Beschaffung, Finance und Leitung koordiniert, aber kein Delivery-Team geführt.",
      "Mehrere meiner Ergebnisse sind Zielwerte gegen einen dokumentierten Ist-Zustand, keine nachträglich gemessenen Resultate. Wo das zutrifft, ist es auf dieser Seite so gekennzeichnet.",
      "Mein Deutsch liegt bei A2 und wird besser. Aktuell arbeite ich auf Englisch und lerne gezielt auf Berufsniveau weiter.",
    ],
    educationTitle: "Ausbildung",
    education: [
      {
        period: "2023 bis 2024",
        title: "MBA, General Management",
        org: "SRH Hochschule Berlin, Deutschland",
      },
      {
        period: "2019 bis 2021",
        title: "Bachelor of Commerce",
        org: "Gandhi Institute of Technology and Management, Visakhapatnam, Indien",
      },
    ],
    languagesTitle: "Sprachen",
    languages: [
      { name: "Englisch", level: "C1, alle Fertigkeiten" },
      { name: "Deutsch", level: "A2, alle Fertigkeiten" },
      { name: "Telugu", level: "Muttersprache" },
      { name: "Hindi", level: "Konversationssicher" },
    ],
    authTitle: "Arbeitserlaubnis",
    authBody:
      "Deutscher Aufenthaltstitel mit uneingeschränkter Arbeitserlaubnis. Wohnhaft in Berlin, verfügbar deutschland- und EU-weit.",
  },

  contact: {
    title: "Kontakt",
    lede:
      "Am schnellsten lässt sich im Gespräch beurteilen, ob es passt. Ich antworte auf alles.",
    emailLabel: "E-Mail",
    linkedinLabel: "LinkedIn",
    cvLabel: "Lebenslauf",
    cvNote: "PDF, zwei Seiten Substanz plus Referenzen.",
    locationLabel: "Standort",
    locationValue: "Berlin, Deutschland. EU-weit verfügbar",
    lookingTitle: "Wonach ich suche",
    lookingLede:
      "In erster Linie Produktrollen, in denen Discovery nah am operativen Geschäft sitzt. In Mobilität, Logistik, Industrie und hardwarenahen Produkten zahlt sich mein Domänenwissen am stärksten aus.",
    looking: [
      "Product Manager, Associate oder Junior Product Manager",
      "Product Owner, Digital Product Manager",
      "Product Operations",
      "AI Product und technische Produktrollen",
    ],
    responseNote:
      "Die auf dieser Seite beschriebenen internen Systeme kann ich in einem Gespräch live durchgehen. Sie sind hier nicht veröffentlicht, aus den Gründen, die in jeder Case Study stehen.",
  },

  notFound: {
    title: "Diese Seite existiert nicht",
    body: "Der Link ist fehlerhaft oder die Seite wurde verschoben. Die Arbeiten sind alle noch da.",
    cta: "Zu den Arbeiten",
  },

  timeline: [
    {
      period: "Feb 2026 bis heute",
      role: "Ersatzteilspezialist",
      key: "upway",
      org: "Upway Germany GmbH",
      place: "Refurbishment-Standort Stuttgart, Deutschland",
      lines: [
        "Eingestellt für eine operative Ersatzteilrolle; daraus die Produktverantwortung für den Software-Stack der Werkstatt entwickelt.",
        "Das Atlas-PRD und alle 18 Modulspezifikationen als Document Owner verfasst, anschließend das erste Produktivmodul gebaut und ausgeliefert.",
        "Verantwortlich für Sourcing, Beschaffung und Zugangsverwaltung über 150+ EU-Lieferantenportale sowie Bestandsgenauigkeit und Kreditorenabgleich.",
      ],
    },
    {
      period: "Sep 2024 bis heute",
      role: "Product Manager und Mitgründer",
      key: "cosvyn",
      org: "Cosvyn",
      place: "Berlin, Deutschland (remote)",
      lines: [
        "Frühphasen-Unternehmen für einen KI-agentischen ESG-Compliance-Workspace für EU-Berichtspflichten.",
        "Discovery-Interviews mit 15+ Organisationen geführt und in priorisierte User Stories, Epics und Spezifikationen übersetzt.",
        "CSRD-, ESRS- und GRI-Rahmenwerke auf Geschäftsprozesse und User Journeys abgebildet.",
      ],
    },
    {
      period: "2023 bis 2024",
      role: "Werkstudent, Inventory Associate",
      key: "eisenwolf",
      org: "Eisenwolf",
      place: "Berlin, Deutschland",
      lines: [
        "End-to-End-Bestandsführung über Lager, Amazon-Fulfilment und E-Commerce-Kanäle.",
        "Kommissionierleistung durch systematische Kennzeichnung und Qualitätskontrolle verbessert.",
      ],
    },
    {
      period: "Aug bis Dez 2023",
      role: "Project Manager, Praktikum",
      key: "jpmorganchase",
      org: "JPMorgan Chase & Co.",
      place: "Berlin, Deutschland",
      lines: [
        "Agile Delivery mit Jira, Trello und Slack; acht User Stories mit Aufwandsschätzung verfasst und priorisiert.",
        "Daily Stand-ups geleitet sowie Sprint Reviews und Retrospektiven moderiert.",
      ],
    },
    {
      period: "2021 bis 2023",
      role: "Senior Workforce Management Analyst",
      key: "techmahindra",
      org: "Tech Mahindra",
      place: "Hyderabad, Indien",
      lines: [
        "Live-Dashboards und wöchentliches Reporting zu 15+ Kennzahlen für die Operations-Leitung.",
        "Workflow-Engpässe identifiziert; Beitrag zu einer Verbesserung der Service-Level-Einhaltung um 12%.",
      ],
    },
    {
      period: "2017 bis 2021",
      role: "Systemadministrator",
      key: "anoos",
      org: "Anoo's Skin, Hair and Weight Loss Clinic",
      place: "Hyderabad, Indien",
      lines: [
        "IT-Infrastruktur, Sicherheit und Support im klinischen Betrieb betreut; Mitarbeitende an neuen Systemen geschult.",
      ],
    },
  ],

  shipped: [
    {
      name: "KI-Agent für Ersatzteilbeschaffung",
      problem:
        "Mechaniker, die Teile über fragmentierte EU-Lieferantenkataloge beschaffen, hatten keine schnelle Recherchemöglichkeit, und ein naiver Assistent hätte Teilenummern selbstbewusst erfunden.",
      decision:
        "Abgestufte Confidence-Stufen, verifiziert, teilweise, unbestätigt, statt einer Ja-oder-Nein-Antwort, damit Unsicherheit für den Mechaniker sichtbar bleibt und nicht hinter flüssiger Sprache verschwindet.",
      metrics: ["Google Gemini", "Anti-Fabrication-Regeln", "Grounded Search"],
    },
    {
      name: "Parts Assistant",
      problem:
        "Ein Teil, sein Regalplatz und sein Meldebestand ließen sich nur durch Ablaufen der Regale oder Tabellenabfragen finden.",
      decision:
        "Natürlichsprachliche Suche über den Live-Bestand statt eines SKU-Baums, Mechaniker beschreiben Teile so, wie sie darüber sprechen.",
      metrics: ["7.833 Teile", "105 zur Nachbestellung markiert", "Metabase-Sync"],
    },
    {
      name: "Hallenboard und Pick-Board",
      problem:
        "Ein verkauftes Bike zu finden hieß, die Gänge abzulaufen; Bikes aus dem Fotostudio wurden geparkt, wo gerade Platz war.",
      decision:
        "Bezug aus einer kuratierten Analytics-View, nachdem sich die Rohtabelle als veralteter Check-in-Snapshot erwies, die Wahl der Datenquelle war die eigentliche Lösung.",
      metrics: ["2.000+ Bikes", "30-Sekunden-Refresh", "Kiosk-Anzeige"],
    },
    {
      name: "Reporting-Pipeline für die Leitung",
      problem:
        "Die Leitung las das Werkstattrisiko aus einem rohen, unformatierten Tracker.",
      decision:
        "Gruppierung nach vier operativen Zonen statt nach Status, weil die Leitung auf den Daten handeln und sie nicht erst sortieren muss. KPI-Summen mussten exakt mit den Zeilenzahlen übereinstimmen.",
      metrics: ["9+ wöchentliche Release-Zyklen", "HTML zu PDF", "Headless Chrome"],
    },
    {
      name: "Werkzeugverantwortung je Mechaniker",
      problem:
        "Werkzeuge verließen die Werkbank ohne Soll-Bestand und ohne Datenbasis für ein Ersatzbudget.",
      decision:
        "Ein Soll-Satz mit einem einzigen kritischen Schwellenwert, damit der Report eine Frage beantwortet statt ein Dashboard zu präsentieren.",
      metrics: ["18 Mechaniker", "104-Werkzeug-Standard", "Automatische Nachfassmails"],
    },
    {
      name: "Lager-Adressierungsschema",
      problem:
        "Orte wurden umgangssprachlich beschrieben, sodass kein System auflösen konnte, wo etwas liegt.",
      decision:
        "Eine Linien-, Regal- und Fachkonvention über ein 18-Linien-Lager und zwei Mechanikerhallen, gepaart mit einem Adoptionswerkzeug, eine Konvention ist wertlos, wenn niemand sie benutzt.",
      metrics: ["18-Linien-Lager", "Zwei Mechanikerhallen", "Adoptionswerkzeug"],
    },
    {
      name: "Bedarfsprognosemodell",
      problem:
        "Nachbestellentscheidungen für Ersatzteile wurden aus dem Bauch getroffen, mit dem Risiko von Fehlbeständen und gebundenem Kapital.",
      decision:
        "ABC-Klassifikation kombiniert mit Syntetos-Boylan-Kategorisierung, weil sporadische Nachfrage jede einzelne Prognosemethode sprengt.",
      metrics: ["235 aktive SKUs", "Meldebestände bei kontinuierlicher Überwachung", "Reale Lieferzeiten"],
    },
    {
      name: "Analyse der Lieferantenabdeckung",
      problem:
        "Der Integrationsumfang einer Beschaffungsplattform hing davon ab, wie viele Lieferanten ein gemeinsamer Standard tatsächlich erreicht.",
      decision:
        "Erst messen, dann architektieren. Rund 22% Abdeckung bedeutete: Der Standard trägt das Design nicht, er ist ein Kanal unter mehreren.",
      metrics: ["162 Lieferanten geprüft", "~22% erreichbar", "Setzte den Integrationsumfang"],
    },
  ],

  cases: [
    // ------------------------------------------------------------------ 01
    {
      slug: "atlas-diagnostic-hub",
      index: "01",
      eyebrow: "Atlas · Stufe eins · Intern",
      title: "Atlas Diagnostic Hub",
      subtitle:
        "Spezifiziert als Betriebssystem aus achtzehn Modulen für die E-Bike-Werkstatt. Ausgeliefert als genau das eine Modul, das alle anderen brauchen.",
      status: "Produktiv im Einsatz",
      statusTone: "live",
      org: "Upway Germany GmbH",
      period: "2026",
      role: "Document Owner, Architekt, alleiniger Entwickler",
      visual: "atlas",
      visualCaption:
        "Der Diagnose-Lebenszyklus: Zuerst wird die Identität aufgelöst, dann das Antriebssystem aus dem echten Bike-Datensatz erkannt, und der Report wird gegen genau diese Identität abgelegt.",
      facts: [
        { value: "18", label: "Verfasste Modulspezifikationen" },
        { value: "7", label: "Phasen-Roadmap" },
        { value: "6", label: "OEM-Antriebssysteme im Lebenszyklus" },
        { value: "1", label: "Modul gebaut, ausgeliefert und live" },
      ],
      sections: [
        {
          id: "context",
          label: "Kontext",
          blocks: [
            {
              kind: "p",
              text: "Ein Refurbishment-Betrieb verarbeitet gebrauchte E-Bikes in großer Zahl, und jedes einzelne kommt ohne verlässliche Historie an. Der Arbeitstag eines Mechanikers verteilt sich auf Herstellerdiagnosewerkzeuge, ein Lagersystem, Tabellen und Chat. Keines dieser Dinge weiß vom anderen, und keines ist an das konkrete Bike auf dem Ständer gebunden.",
            },
            {
              kind: "p",
              text: "Ich wurde nicht eingestellt, um das zu lösen. Ich wurde für die Ersatzteilbeschaffung eingestellt, und damit verbrachte ich jeden Tag stromabwärts der Folgen: Teile, bestellt für ein Bike, dessen Konfiguration niemand erfasst hatte.",
            },
          ],
        },
        {
          id: "problem",
          label: "Problem",
          blocks: [
            {
              kind: "p",
              text: "Diagnosen fanden statt, wurden aber nicht gegen die Bike-Identität erfasst. Jedes Antriebssystem, Bosch, Shimano, Yamaha, Specialized, TQ, FIT, bringt sein eigenes Desktop-Tool mit eigenem Installations- und Verbindungsritual mit. Der Mechaniker startete das richtige Tool, las das Ergebnis, reparierte das Bike, und der Nachweis dessen, was das Tool gesagt hatte, blieb auf dem Laptop, der zufällig gerade lief.",
            },
            {
              kind: "p",
              text: "Die nächste Person an diesem Bike begann also wieder bei null. Multipliziert über eine gesamte Refurbishment-Kette ergibt das eine Werkstatt, die grundlegende Fragen zu ihrem eigenen Durchsatz und ihrer eigenen Qualität nicht beantworten kann.",
            },
          ],
        },
        {
          id: "users",
          label: "Nutzer",
          blocks: [
            {
              kind: "list",
              items: [
                "Mechaniker als primäre Nutzer, am Ständer mit einem konkreten Bike vor sich und ohne Interesse an Software um ihrer selbst willen.",
                "Werkstattleitungen, die wissen müssen, in welchem Zustand die Kette ist, ohne sie abzulaufen.",
                "Die Beschaffung, meine eigene Funktion, die stromabwärts jeder Diagnoseentscheidung liegt.",
                "Die Operations-Leitung, für die Durchsatz und Qualität messbar statt anekdotisch sein müssen.",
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
              text: "Discovery war hier teilnehmende Beobachtung und kein Research-Sprint, und darauf lege ich Wert, weil genau das zugleich die Stärke und die Grenze dieses Cases ist. Ich war täglich im Betrieb, mir musste niemand sagen, wo es reibt. Was ich tun musste, war zwei Bilder abzugleichen: was auf der Fläche Schritt für Schritt tatsächlich passiert, und was die Analytics-Ebene des Unternehmens über jedes Bike ohnehin schon weiß.",
            },
            {
              kind: "p",
              text: "Dieser Abgleich brachte den zentralen Befund. Die Daten, um ein Bike sauber zu identifizieren, existierten bereits. Sie waren nur von dort, wo die Arbeit stattfindet, nicht erreichbar.",
            },
          ],
        },
        {
          id: "thinking",
          label: "Produktdenken",
          blocks: [
            {
              kind: "p",
              text: "Vier Entscheidungen haben das Produkt stärker geprägt als alles andere, und jede hatte ihren Preis.",
            },
            {
              kind: "decisions",
              rows: [
                {
                  decision: "Achtzehn Module spezifizieren, dann genau eines ausliefern.",
                  why: "Ein Betriebssystem, das als eine einzige Lieferung gedacht ist, wird nicht gebaut. Den vollen Umfang zu schreiben machte die Reihenfolge diskutierbar; das Diagnosemodul zuerst auszuliefern machte das Argument glaubwürdig, weil alle anderen Module für Identität und Reporting darauf aufbauen.",
                  tradeoff:
                    "Ohne das ausgelieferte Modul gelesen, wirkt eine Spezifikation über achtzehn Module wie Überplanung.",
                },
                {
                  decision:
                    "Die Bike-Identität aus der bestehenden Analytics-Ebene auflösen statt aus einer neuen Datenbank.",
                  why: "Die Wahrheit über jedes Bike lag bereits im Unternehmen. Eine parallele Bike-Tabelle hätte am ersten Tag begonnen, davon abzudriften, und dieses Auseinanderlaufen später zu versöhnen ist ein deutlich schlimmeres Problem als das ursprüngliche.",
                  tradeoff:
                    "Das Produkt erbt Latenz und Aktualisierungsverhalten einer Analytics-Ebene, die nie für interaktive Abfragen gedacht war.",
                },
                {
                  decision:
                    "Das Herstellerwerkzeug als Lebenszyklus modellieren, nicht als Startknopf.",
                  why: "Erkennen, installieren, verbinden, ausführen, ablegen. Die Fehler leben in den Lücken zwischen diesen Schritten, und ein Mechaniker muss wissen, welcher Schritt gescheitert ist, um überhaupt etwas tun zu können. Ein einzelner Knopf, der funktioniert oder nicht, ist in einer Werkstatt unbrauchbar.",
                  tradeoff:
                    "Erheblich mehr Zustand zu entwerfen, zu bauen und zu testen, als ein Starter gebraucht hätte.",
                },
                {
                  decision:
                    "Die Hardwaresteuerung in einen separaten nativen Agenten legen, nicht in den Browser.",
                  why: "Ein Browser kann Hersteller-Desktopwerkzeuge nicht steuern. Etwas anderes zu behaupten hätte einen Kompromiss in die Kernarchitektur gezwungen, nur um eine Ein-Artefakt-Erzählung zu retten, nach der niemand gefragt hatte.",
                  tradeoff:
                    "Ein zweites Deployment, eine Windows-Abhängigkeit und ein langsamerer Weg zum vollständigen Erlebnis.",
                },
              ],
            },
          ],
        },
        {
          id: "solution",
          label: "Lösung",
          blocks: [
            {
              kind: "p",
              text: "Ein Mechaniker tippt eine Bike-Kennung ein. Atlas löst das echte Bike aus der Datenebene des Unternehmens auf, erkennt das verwendete Antriebssystem und durchläuft den Herstellerwerkzeug-Lebenszyklus für dieses System, installiert bei Bedarf, verbindet, führt aus und legt den entstehenden Report wieder gegen die Identität dieses Bikes ab.",
            },
            {
              kind: "p",
              text: "Der letzte Schritt ist der Punkt. Der Wert liegt nicht in der Diagnose; diagnostiziert wurde vorher auch. Der Wert liegt darin, dass die Diagnose jetzt zum Bike gehört und die nächste Person sie erbt.",
            },
          ],
        },
        {
          id: "role",
          label: "Meine Rolle",
          blocks: [
            {
              kind: "p",
              text: "Ich habe das Product Requirements Document und alle achtzehn Modulspezifikationen als benannter Document Owner verfasst. Ich habe die Modulgrenzen und die Phasenreihenfolge entworfen. Anschließend habe ich das erste Modul gebaut und ausgeliefert, das React-Frontend und die NestJS-API für Bikes und Reports, und baue derzeit den .NET-Windows-Agenten für die Hardwaresteuerung.",
            },
            {
              kind: "note",
              text: "Um genau zu sein, was ausgeliefert ist: Frontend und API sind live. Der Windows-Agent ist im Bau und nicht in Produktion. Das sage ich lieber hier, als mich im Gespräch korrigieren zu lassen.",
            },
            {
              kind: "p",
              text: "Es gab kein Produktteam, keine Designerin und keinen zweiten Entwickler. Das ist die ehrliche Gestalt der Sache, und zugleich der Grund, warum der Case ungewöhnlich ist und warum ich diese Menschen in meiner nächsten Rolle dabeihaben möchte.",
            },
          ],
        },
        {
          id: "execution",
          label: "Umsetzung",
          blocks: [
            {
              kind: "p",
              text: "Das härteste technische Problem war nicht die Oberfläche. Es war, eine Analytics-Ebene dazu zu bringen, sich akzeptabel wie eine interaktive Abfrage zu verhalten, session-authentifizierter Zugriff und asynchrones Polling, um Abfragelatenz aufzufangen, ohne dass der Mechaniker unkommentiert auf einen Spinner starrt.",
            },
            {
              kind: "p",
              text: "Das härteste Produktproblem war, Modul zwei zu widerstehen. Jedes Gespräch über den Diagnostic Hub brachte etwas Angrenzendes hervor, das man als Nächstes bauen könnte, und die Spezifikation existierte genau dafür, dass solche Gespräche mit einer Phasennummer enden statt mit einem neuen Ast.",
            },
          ],
        },
        {
          id: "outcome",
          label: "Ergebnis",
          blocks: [
            {
              kind: "outcomes",
              rows: [
                {
                  kind: "measured",
                  text: "Modul eins ist gebaut, ausgeliefert und im Einsatz. Die achtzehn Spezifikationen und die Sieben-Phasen-Roadmap existieren als Referenzdokument für das Programm.",
                },
                {
                  kind: "measured",
                  text: "Dieselbe Bike-Identity-Ebene trägt inzwischen zwei weitere Flächen: einen B2B-Beschaffungsprototypen und einen Endkunden-Shop.",
                },
                {
                  kind: "target",
                  text: "Zeit vom Eintreffen des Bikes am Ständer bis zum abgelegten Diagnosereport. Ich habe dafür entworfen; instrumentiert habe ich es noch nicht.",
                },
                {
                  kind: "open",
                  text: "Erfassungsquote der Diagnosen über die gesamte Kette. Das ist die Zahl, die die These belegen würde, und dafür würde ich als Erstes die Messung bauen.",
                },
              ],
            },
          ],
        },
        {
          id: "learnings",
          label: "Erkenntnisse",
          blocks: [
            {
              kind: "list",
              items: [
                "Die ganze Spezifikation zu schreiben und nur einen Bruchteil auszuliefern ist kein Widerspruch. Aufgabe des Dokuments ist, die Reihenfolge verhandelbar zu machen; Aufgabe des Moduls ist zu beweisen, dass die Reihenfolge irgendwo real beginnt.",
                "Das zu bauen, was ich spezifiziert hatte, hat verändert, wie ich spezifiziere. Ich schreibe heute deutlich weniger Mehrdeutigkeit, weil ich derjenige bin, der sie um zwei Uhr nachts auflösen muss.",
                "Ich hätte das erste Modul zeitgleich mit dem Bau instrumentieren sollen. Ohne Messung auszuliefern hieß, das stärkste Argument für Phase zwei aus Begründung statt aus Daten führen zu müssen.",
              ],
            },
          ],
        },
        {
          id: "next",
          label: "Nächster Schritt",
          blocks: [
            {
              kind: "list",
              items: [
                "Den Windows-Agenten fertigstellen und ausliefern, um den Kreis zwischen Oberfläche und Hardware zu schließen.",
                "Erfassungsquote und Zeit-bis-Report instrumentieren, bevor irgendetwas anderes gebaut wird.",
                "Modul zwei erst angehen, wenn diese Daten vorliegen, und die Phasenreihenfolge ändern lassen, falls die Daten das nahelegen.",
              ],
            },
          ],
        },
      ],
      stack: [
        { group: "Frontend", items: ["React 19", "TypeScript", "Vite", "Tailwind", "TanStack Router und Query"] },
        { group: "Services", items: ["NestJS", "Node.js", ".NET 8 Windows-Agent (im Bau)"] },
        { group: "Daten", items: ["BigQuery", "Metabase", "SQL", "Asynchrones Polling über session-authentifizierten Zugriff"] },
      ],
    },

    // ------------------------------------------------------------------ 02
    {
      slug: "frame-number-identity",
      index: "02",
      eyebrow: "Recherche · Produktentscheidung",
      title: "Rahmennummer-Identität und der Batteriepass",
      subtitle:
        "Eine Untersuchung über fünfzehntausend Wörter, die ein Datenqualitätsärgernis als Compliance-Risiko neu rahmte, und von der naheliegenden Lösung abriet.",
      status: "Untersuchung übergeben",
      statusTone: "research",
      org: "Upway Germany GmbH · eigeninitiativ",
      period: "2026",
      role: "Alleiniger Autor und Untersuchender",
      visual: "identity",
      visualCaption:
        "Fünf abgestufte Optionen, bewertet gegen gewichtete Kriterien. Die Option der automatisierten Erkennung landete auf dem letzten Platz, und die Empfehlung folgte der Bewertung, nicht der Mode.",
      facts: [
        { value: "~15.000", label: "Wörter strukturierter Untersuchung" },
        { value: "5", label: "Lösungsoptionen in einer gewichteten Matrix bewertet" },
        { value: "103/175", label: "Punktzahl der OCR-Option, letzter Platz" },
        { value: "Feb 2027", label: "EU-Batteriepass-Pflicht" },
      ],
      sections: [
        {
          id: "context",
          label: "Kontext",
          blocks: [
            {
              kind: "p",
              text: "Rahmennummern sind die Art, wie ein Fahrrad in der Welt identifiziert wird: für Diebstahlregister, für Gewährleistung, für Rückrufe und demnächst für regulierte Batteriedokumentation. In einem Refurbishment-Betrieb werden sie von Hand erfasst, von einem Menschen, beim Wareneingang, unter Zeitdruck.",
            },
            {
              kind: "p",
              text: "Niemand hat mich gebeten, mir das anzusehen. Ich stand außerhalb des zuständigen Teams. Ich habe hingesehen, weil mir die nachgelagerten Symptome in der Beschaffung ständig begegneten und ich die Ursache verstehen wollte.",
            },
          ],
        },
        {
          id: "problem",
          label: "Problem",
          blocks: [
            {
              kind: "p",
              text: "Die Rahmung, die ich vorfand, lautete: Ungenaue Rahmennummern sind eine operative Ineffizienz. Das zentrale Argument der Untersuchung ist, dass diese Rahmung falsch ist, und zwar gefährlich falsch.",
            },
            {
              kind: "p",
              text: "Ein Übertragungsfehler lässt eine Abfrage im Diebstahlregister nicht scheitern. Er lässt sie still bestehen. Das System meldet, dass eine Prüfung stattgefunden hat; tatsächlich stattgefunden hat die Abfrage einer Nummer, die zu keinem Bike gehört, oder schlimmer, zu einem anderen. Das Ergebnis ist ein falscher Nachweis über eine Prüfung, die nie sinnvoll stattgefunden hat, und falsche Nachweise sind eine andere Risikokategorie als langsame Prozesse.",
            },
            {
              kind: "p",
              text: "Und es läuft eine Uhr. Die EU-Batteriepass-Pflicht für leichte Verkehrsmittel greift im Februar 2027 und setzt eine dauerhafte, korrekte Verbindung zwischen physischer Einheit und Dokumentation voraus.",
            },
          ],
        },
        {
          id: "users",
          label: "Nutzer und Stakeholder",
          blocks: [
            {
              kind: "list",
              items: [
                "Wareneingangsmitarbeitende, die die Nummer unter Zeitdruck erfassen und derzeit keine legitime Möglichkeit haben zu sagen: „Das kann ich nicht lesen.“",
                "Das Team der Werkstattplattform, dem Feld und Validierungsregeln gehören.",
                "Recht und Compliance, die das Risiko erben und am ursprünglichen Gespräch nicht beteiligt waren.",
                "Kundinnen und Kunden, deren Eigentumsdokumentation davon abhängt, dass die Nummer stimmt.",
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
              text: "Ich habe recherchiert, wie Seriennummern über die im Betrieb vorkommenden Marken hinweg tatsächlich aufgebaut sind, mehrere große Herstellergruppen, jede mit eigenem Format, eigener Position und eigenem Zeichenvorrat, mit der Frage, ob sich Formatvalidierung überhaupt als Regelwerk ausdrücken lässt.",
            },
            {
              kind: "p",
              text: "Ich habe den eingesetzten Standard für Lieferantendaten geprüft und festgestellt, dass er keinerlei Rahmennummernvalidierung bietet, womit die einfachste erhoffte Antwort ausschied.",
            },
            {
              kind: "p",
              text: "Und ich habe nach einer zweiten, unabhängigen Erfassung derselben Nummer an anderer Stelle im Unternehmen gesucht. Im Ankaufsdatensatz gibt es eine plausible: eine Nummer, erfasst zu einem anderen Zeitpunkt, von einer anderen Person, zu einem anderen Zweck. Das ist die Definition eines unabhängigen Signals, und es existiert womöglich bereits zu null Entwicklungskosten. Diese Annahme zu verifizieren habe ich als die wertvollste offene Frage markiert.",
            },
          ],
        },
        {
          id: "thinking",
          label: "Produktdenken",
          blocks: [
            {
              kind: "p",
              text: "Dieser Case steht hier wegen dessen, wovon er abrät. Fünf abgestufte Optionen wurden gegen gewichtete Kriterien bewertet; die automatisierte Erkennung landete auf dem letzten Platz.",
            },
            {
              kind: "decisions",
              rows: [
                {
                  decision:
                    "Von optischer Zeichenerkennung als primärem Erfassungsmechanismus abraten.",
                  why: "Zwei Gründe, und der zweite wiegt schwerer. Erstens stammt der Nutzen, den man sich von OCR erhofft, größtenteils daraus, das Foto gespeichert zu haben, nicht daraus, es gelesen zu haben, und das Foto lässt sich heute speichern. Zweitens zerstört es die Unabhängigkeit, die eine Zwei-Signal-Prüfung überhaupt erst sinnvoll macht, wenn man einer Person das maschinelle Leseergebnis zeigt, bevor sie ihre eigene Eingabe festlegt. Ein verankertes zweites Signal ist kein zweites Signal.",
                  tradeoff:
                    "Der sichtbar modernen Lösung abzusagen, in einem Umfeld, in dem „wir haben KI eingebaut“ leichter zu sagen ist als „wir haben es bewertet und es hat verloren“.",
                },
                {
                  decision:
                    "Die Rahmennummer als verifiziertes Attribut einer Bike-Identity-Entität modellieren, nicht als Primärschlüssel.",
                  why: "Es gibt keinen universellen Seriennummernstandard, legitime markenübergreifende Dubletten kommen vor, und es existiert keine herstellerübergreifende Auflösungsdatenbank, die darüber entscheiden könnte. Jedes Schema, das Eindeutigkeit voraussetzt, wird sich irgendwann über ein reales Bike irren, und diesen Konflikt zerstörerisch auflösen.",
                  tradeoff:
                    "Ein komplexeres Datenmodell als ein eindeutig indiziertes Textfeld, und ein schwierigeres Gespräch mit allen, die sich einen einfachen Schlüssel wünschen.",
                },
                {
                  decision:
                    "Beim Wareneingang die Stelle der Rahmennummer fotografieren, die wertvollste Einzelmaßnahme.",
                  why: "Sie ist billig, sofort verfügbar und behält, entscheidend, ihren vollen Wert, selbst wenn nie eine Automatisierung darauf aufgesetzt wird. Sie verwandelt einen nicht behebbaren Fehler in einen behebbaren.",
                  tradeoff:
                    "Ein zusätzlicher Schritt in einem Wareneingang, der ohnehin unter Zeitdruck steht.",
                },
                {
                  decision:
                    "Einen legitimen Status „nicht lesbar“ mit Eskalationspfad einführen.",
                  why: "Wo ein System einen Wert verlangt, wird eine Person unter Zeitdruck einen liefern. Ein Pflichtfeld erzeugt Fiktion und wäscht sie anschließend als Daten. „Nicht lesbar“ zu einem gültigen, sichtbaren, weitergeleiteten Ergebnis zu machen, hält den Datenbestand ehrlich.",
                  tradeoff:
                    "Eine sichtbare Warteschlange ungeklärter Bikes, die auf einem Dashboard schlechter aussieht als ein still vollständiges Feld.",
                },
              ],
            },
            {
              kind: "note",
              text: "Das Dokument listet außerdem zehn Dinge, die ausdrücklich noch nicht gebaut werden sollen, darunter hart blockierende Validierung, Markenformat-Bibliotheken über den gesamten Bestand, Eindeutigkeitsbedingungen und automatische Modellableitung aus der Nummer. Die „Noch-nicht“-Liste zu schreiben dauerte länger als die Empfehlungen.",
            },
          ],
        },
        {
          id: "solution",
          label: "Empfehlung",
          blocks: [
            {
              kind: "p",
              text: "Jetzt das Foto erfassen. Gegen die bestehende unabhängige Erfassung abgleichen, sofern die Prüfung bestätigt, dass es sie gibt. Ein Multi-Signal-Konfidenzmodell bauen statt eines binären Gültig-oder-ungültig-Flags. „Nicht lesbar“ als echte Antwort zulassen. Alles Automatisierte hinter ein Experiment mit vorab festgelegten Erfolgsschwellen einreihen und das regulatorische Datum als das behandeln, was es ist: ein Zwang zum Handeln.",
            },
          ],
        },
        {
          id: "role",
          label: "Meine Rolle",
          blocks: [
            {
              kind: "p",
              text: "Alleiniger Autor und Untersuchender. Eigeninitiativ, unaufgefordert und außerhalb meiner Stellenbeschreibung. Von mir stammen die Markenformat-Recherche, die Standardbewertung, das Datenmodellierungs-Argument, die gewichtete Entscheidungsmatrix, die Phasen-Roadmap und das Experimentdesign mit expliziten Erfolgsschwellen.",
            },
          ],
        },
        {
          id: "outcome",
          label: "Ergebnis",
          blocks: [
            {
              kind: "outcomes",
              rows: [
                {
                  kind: "measured",
                  text: "Die Untersuchung ist abgeschlossen und übergeben: ein strukturiertes Dokument mit Entscheidungsmatrix, phasenweiser Verifizierungs-Roadmap und Experimentdesign.",
                },
                {
                  kind: "qualitative",
                  text: "Sie hat die Rahmung des Problems verändert, von einer Effizienzbeschwerde hin zu einem dokumentierten Compliance-Risiko mit Datum.",
                },
                {
                  kind: "open",
                  text: "Ein Roadmap-Ergebnis kann ich daraus nicht beanspruchen. Was dieser Case bietet, ist die Begründung, nicht das Resultat, und so möchte ich ihn lieber darstellen, als ihn zu überhöhen.",
                },
              ],
            },
          ],
        },
        {
          id: "learnings",
          label: "Erkenntnisse",
          blocks: [
            {
              kind: "list",
              items: [
                "Ein Problem neu zu rahmen ist oft mehr wert, als die übergebene Version zu lösen. Die Effizienzrahmung hatte keine Dringlichkeit; die Compliance-Rahmung hat ein Datum.",
                "Das wertvollste Ergebnis einer Untersuchung kann ein gut begründetes Nein sein. Die attraktive Option schriftlich, mit Punktzahl, auf den letzten Platz zu setzen, muss eine Produktperson können.",
                "Eine Empfehlung, die keine Entscheidung erzeugt, ist unfertige Arbeit. Beim nächsten Mal würde ich Entscheidungsgremium und Entscheidungsdatum klären, bevor ich fünfzehntausend Wörter schreibe.",
              ],
            },
          ],
        },
        {
          id: "next",
          label: "Nächster Schritt",
          blocks: [
            {
              kind: "list",
              items: [
                "Die unabhängige Zweiterfassung verifizieren. Das ist der billigstmögliche Gewinn und weiterhin offen.",
                "Die Foto-beim-Wareneingang-Änderung als abgegrenztes Experiment mit den bereits entworfenen Schwellen fahren.",
                "Automatisierte Erkennung erst dann erneut bewerten, wenn es einen Fotobestand gibt, an dem man sie prüfen kann, die Bewertung ändert sich, wenn sich die Eingaben ändern.",
              ],
            },
          ],
        },
      ],
      stack: [
        { group: "Methode", items: ["Gewichtete Entscheidungsmatrix", "Phasen-Roadmap", "Experimentdesign mit Erfolgsschwellen"] },
        { group: "Recherche", items: ["Analyse von Marken-Seriennummernformaten", "Entwurf von Regex-Validierung", "Bewertung eines Drittstandards"] },
        { group: "Domäne", items: ["EU-Batteriepass-Verordnung", "Mechanik von Diebstahlregistern", "Identitäts-Datenmodellierung"] },
      ],
    },

    // ------------------------------------------------------------------ 03
    {
      slug: "atlas-procurement-network",
      index: "03",
      eyebrow: "Atlas · Stufe zwei · B2B",
      title: "Atlas Procurement Network",
      subtitle:
        "Eine Beschaffungsebene über mehr als 150 fragmentierte EU-Lieferantenportale, belegt als Prototyp mit siebzehn Screens, vor der ersten Zeile Produktivcode.",
      status: "Spezifiziert und prototypisiert",
      statusTone: "prototype",
      org: "Upway Germany GmbH",
      period: "2026",
      role: "Autor der Spezifikation, Prototyp-Designer",
      visual: "procurement",
      visualCaption:
        "Fünf Personas entlang eines Bestell-Lebenszyklus. Jede Lieferantenkonversation löst sich zurück auf Bestellung, Bike, Sendung und Rechnung auf.",
      facts: [
        { value: "150+", label: "Fragmentierte EU-Lieferantenportale" },
        { value: "17", label: "Screens im interaktiven Prototyp" },
        { value: "5", label: "Personas, gegen die der Flow entworfen wurde" },
        { value: "~18 Min.", label: "Für ein Teil, dokumentierter Ist-Zustand" },
      ],
      sections: [
        {
          id: "context",
          label: "Kontext",
          blocks: [
            {
              kind: "p",
              text: "Ein Ersatzteil für ein europäisches E-Bike zu beschaffen heißt, das Geschäftsportal des Herstellers aufzurufen. Es gibt sehr viele Hersteller, jedes Portal steht für sich, und Zugänge werden je Marke und je Land vergeben. Das ist mein tatsächlicher Job, der unten beschriebene Ist-Zustand ist also kein Forschungsartefakt, sondern mein aufgeschriebener Arbeitstag.",
            },
          ],
        },
        {
          id: "problem",
          label: "Problem",
          blocks: [
            {
              kind: "p",
              text: "Ein Login je Marke, je Land, ohne gemeinsame Session. Rund zehn parallel geöffnete Browser-Tabs für eine einzige Suche. Etwa achtzehn Minuten, um ein Teil zu identifizieren, und eine Falschteilquote von rund sechzehn Prozent.",
            },
            {
              kind: "p",
              text: "Die regionale Dimension wird dabei meist übersehen. Ein in einem Land ausgestelltes Login liefert den Bestand und den Katalog dieses Landes. Ein in Deutschland verkauftes Bike sollte seine Teile nicht versehentlich aus dem Lager eines Nachbarlandes beziehen, und das Portal wird einen nicht daran hindern, denn es weiß nicht, woran man arbeitet.",
            },
            {
              kind: "note",
              text: "Beide Zahlen sind dokumentierte Ist-Messungen aus der Anforderungsarbeit, keine Ergebnisse einer Lösung. Die daran gesetzten Zielwerte stehen unter „Ergebnis“ und sind dort als Ziele gekennzeichnet.",
            },
          ],
        },
        {
          id: "users",
          label: "Nutzer",
          blocks: [
            {
              kind: "p",
              text: "Die nützlichste Erkenntnis dieser ganzen Arbeit betraf die Frage, wer der Nutzer nicht ist.",
            },
            {
              kind: "p",
              text: "Mechaniker bestellen keine Teile. Sie fordern sie an. Die Beschaffung an genau diesem Standort prüft die Kompatibilität und setzt die Bestellung im regionalen Portal ab, weil Portalzugänge je Standort gehalten werden und kommerzielle Konditionen tragen. Ein Produkt, das um „Mechaniker kauft Teil“ herum entworfen ist, wäre beim ersten Kontakt mit dem Betrieb abgelehnt worden, und es ist der naheliegende Entwurf, wenn man nie in der Halle gestanden hat.",
            },
            {
              kind: "list",
              items: [
                "Mechaniker, stellt eine Anfrage gegen ein Bike und muss wissen, dass sie angekommen ist.",
                "Standortbeschaffung, prüft, beschafft, bestellt, verantwortet die Lieferantenbeziehung.",
                "Finance, gleicht Bestellungen mit Rechnungen ab und verfolgt, was nicht zusammenpasst.",
                "Werkstattleitung, muss wissen, was welches Bike blockiert.",
                "Administration, verwaltet Portalzugänge und Lieferantenstammdaten.",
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
              text: "Bevor ich die Integrationsarchitektur entworfen habe, wollte ich messen, wie weit die naheliegende Abkürzung tatsächlich trägt. In dieser Branche existiert ein gemeinsamer Standard für Lieferantendaten, und die verlockende Annahme lautet: darauf aufbauen, fertig.",
            },
            {
              kind: "p",
              text: "Ich habe eine Abdeckungsanalyse über 162 Lieferanten durchgeführt. Rund zweiundzwanzig Prozent waren über den Standard erreichbar. Diese eine Zahl hat den Umfang der gesamten Beschaffungsphase gesetzt: Der Standard ist ein Kanal unter mehreren, nicht das Fundament, und jede Architektur, die etwas anderes voraussetzt, wäre bei vier von fünf Lieferanten gescheitert.",
            },
          ],
        },
        {
          id: "thinking",
          label: "Produktdenken",
          blocks: [
            {
              kind: "decisions",
              rows: [
                {
                  decision:
                    "Einen interaktiven Prototyp mit siebzehn Screens und fünf Personas bauen statt Produktivcode.",
                  why: "Die Anbindung sehr vieler Portale ist ein Programm, kein Sprint. Der teure Fehler ist nicht eine langsame Integration, sondern eine schnelle Integration in den falschen Workflow. Ein Prototyp macht den Workflow mit den Menschen verhandelbar, die darin leben, bevor die Kosten festgelegt sind.",
                  tradeoff:
                    "Ein Prototyp ist kein Auslieferungsnachweis, und ich muss klar sagen, dass diese Stufe nicht ausgeliefert ist.",
                },
                {
                  decision:
                    "Um Anfordern-und-Erfüllen herum entwerfen statt um direktes Bestellen.",
                  why: "Es entspricht der tatsächlichen Verteilung von Befugnis und kommerziellen Konditionen in der Organisation. Diese Struktur mit Software zu bekämpfen ist ein Kampf, den Software verliert.",
                  tradeoff:
                    "Ein langsamerer Weg für den Mechaniker und eine Übergabe, die schnell genug sein muss, damit sie nicht umgangen wird.",
                },
                {
                  decision:
                    "Korrespondenz zu einem erstklassigen, an die Bestellung gebundenen Objekt machen.",
                  why: "Die Wahrheit eines Beschaffungsstreits lebt in E-Mail-Verläufen, die niemand wiederfindet. Jede Lieferantenkonversation automatisch mit Bestellung, Bike, Sendung und Rechnung zu verknüpfen macht aus dem Streit einen Nachweis statt einer Erinnerung.",
                  tradeoff:
                    "Erhebliche Komplexität in Zuordnung und Threading, für eine Funktion, die sich erst bewährt, wenn etwas schiefgeht.",
                },
                {
                  decision:
                    "Lieferantendaten als live abgerufen und aufbewahrt behandeln statt als vorab gesammelt.",
                  why: "Katalog- und Bestandsdaten veralten fast sofort, und eine veraltete, selbstbewusst präsentierte Antwort ist schlimmer als gar keine. Das tatsächlich Zurückgelieferte aufzubewahren erzeugt zudem einen Nachweis darüber, was zum Bestellzeitpunkt galt, genau das, was ein Streitfall braucht.",
                  tradeoff:
                    "Latenz bei der ersten Abfrage und eine Caching-Ebene, die stimmen muss.",
                },
              ],
            },
          ],
        },
        {
          id: "solution",
          label: "Lösung",
          blocks: [
            {
              kind: "p",
              text: "Eine Bestellwarteschlange mit explizitem Lebenszyklus, Abgleich von Bestellungen und Rechnungen, Sichtbarkeit von Lieferantenleistung und Ausgaben sowie ein gemeinsames Postfach, in dem sich jede Lieferantenkonversation auf die zugehörige Bestellung auflöst. Der Mechaniker stellt eine Anfrage gegen ein Bike; die Beschaffung sieht sie im Kontext und handelt; Finance kann im Nachhinein nachvollziehen, was passiert ist, ohne jemanden zu fragen.",
            },
          ],
        },
        {
          id: "role",
          label: "Meine Rolle",
          blocks: [
            {
              kind: "p",
              text: "Ich habe den Ist-Zustand aus meiner eigenen operativen Rolle dokumentiert, die Lieferantenabdeckungsanalyse durchgeführt, die Spezifikation für diese Stufe als Teil des Atlas-Modulsatzes geschrieben, die fünf Personas und ihre Journeys definiert und den interaktiven Prototyp über alle siebzehn Screens entworfen.",
            },
            {
              kind: "note",
              text: "Diese Stufe habe ich nicht gebaut. Sie ist spezifiziert und prototypisiert. Ausgeliefert ist Stufe eins von Atlas.",
            },
          ],
        },
        {
          id: "outcome",
          label: "Ergebnis",
          blocks: [
            {
              kind: "outcomes",
              rows: [
                {
                  kind: "measured",
                  text: "Ein dokumentierter Ist-Zustand, rund achtzehn Minuten je Teilesuche, etwa sechzehn Prozent Falschteilquote, der zuvor nie als Zahl festgehalten worden war.",
                },
                {
                  kind: "measured",
                  text: "Lieferantenabdeckung mit rund 22% von 162 Lieferanten über den gemeinsamen Standard ermittelt, was den Integrationsumfang setzte.",
                },
                {
                  kind: "measured",
                  text: "Ein interaktiver Prototyp mit siebzehn Screens und fünf Personas, der sich durchgängig durchspielen lässt.",
                },
                {
                  kind: "target",
                  text: "Teileidentifikation unter drei Minuten und eine Falschteilquote unter fünf Prozent. Das sind die Zielwerte, auf die sich die Spezifikation festlegt. Es sind keine Ergebnisse.",
                },
              ],
            },
          ],
        },
        {
          id: "learnings",
          label: "Erkenntnisse",
          blocks: [
            {
              kind: "list",
              items: [
                "Die Abdeckung des bequemen Standards zu messen, bevor man darum herum entwirft, war die wirksamste Stunde im Projekt. Zweiundzwanzig Prozent sind eine andere Architektur als neunzig.",
                "Den operativen Job selbst zu machen ist ein unfairer Discovery-Vorteil, mit passendem blindem Fleck: Ich muss bewusst mit Menschen validieren, deren Rolle ich nicht innehabe.",
                "Der Prototyp über fünf Personas hat Übergabefehler sichtbar gemacht, die kein Einzel-Persona-Flow gezeigt hätte. Der meiste Schmerz in der Beschaffung sitzt an den Nahtstellen.",
              ],
            },
          ],
        },
        {
          id: "next",
          label: "Nächster Schritt",
          blocks: [
            {
              kind: "list",
              items: [
                "Den Prototyp mit Beschaffungsmitarbeitenden an einem zweiten Standort testen, um zu trennen, was für den Betrieb gilt und was nur für meinen Standort.",
                "Die umsatzstärksten Lieferanten zuerst anbinden und die übrigen von realer Nutzung sortieren lassen, statt Abdeckung um ihrer selbst willen zu verfolgen.",
                "Die Zeit bis zur Identifikation vom ersten Tag an instrumentieren, damit aus dem Zielwert eine Messung wird statt eines Versprechens.",
              ],
            },
          ],
        },
      ],
      stack: [
        { group: "Produkt", items: ["Modulspezifikation", "Fünf Personas und Journeys", "Interaktiver Prototyp mit 17 Screens"] },
        { group: "Analyse", items: ["Lieferantenabdeckungsanalyse", "Ist-Prozessaufnahme", "SLA- und Ausgabenmodellierung"] },
        { group: "Konzeptarchitektur", items: ["Bestell-Lebenszyklusmodell", "Bestell- und Rechnungsabgleich", "Verknüpfung von Korrespondenz"] },
      ],
    },

    // ------------------------------------------------------------------ 04
    {
      slug: "parts-marketplace",
      index: "04",
      eyebrow: "Atlas · Stufe drei · B2C",
      title: "Parts Marketplace",
      subtitle:
        "Rahmennummer eingeben, und der gesamte Shop verengt sich auf Teile, die zu genau diesem Bike passen. Dieselbe Identity-Ebene, nach außen gedreht.",
      status: "Live-Demo",
      statusTone: "live",
      org: "Upway Germany GmbH",
      period: "2026",
      role: "Designer und alleiniger Entwickler",
      visual: "marketplace",
      visualCaption:
        "Identität zuerst, Katalog danach. Die Passung wird aufgelöst, bevor gestöbert wird, statt beim Checkout zum Problem der Kundin oder des Kunden zu werden.",
      facts: [
        { value: "46", label: "SKUs über fünf Kategorien" },
        { value: "1", label: "Rahmennummer verengt den gesamten Shop" },
        { value: "3", label: "Schritte vom Warenkorb zur Bestellung" },
        { value: "React 19", label: "Mit Vite, deployt auf Vercel" },
      ],
      sections: [
        {
          id: "context",
          label: "Kontext",
          blocks: [
            {
              kind: "p",
              text: "Nachdem die interne Identity-Ebene für Atlas stand, lautete die naheliegende Frage, ob sie auch nach außen etwas wert ist. Endkundinnen und -kunden, die E-Bike-Teile kaufen, haben dasselbe zugrundeliegende Problem wie die Werkstatt, nur ohne deren Fachwissen zum Ausgleich.",
            },
          ],
        },
        {
          id: "problem",
          label: "Problem",
          blocks: [
            {
              kind: "p",
              text: "Ein E-Bike-Teil online zu kaufen scheitert an der Passung, nicht am Stöbern. Der Katalog ist meist in Ordnung. Was die Kundin nicht kann, ist mit Sicherheit feststellen, dass eine bestimmte Komponente an ihr konkretes Bike passt, und E-Bikes machen das deutlich schwerer als Fahrräder, weil das Antriebssystem weit mehr am Rad festlegt, als man erwartet.",
            },
            {
              kind: "p",
              text: "Fast jeder Shop löst das, indem er die Kompatibilität zum Problem des Käufers macht, mit einer Filterliste und einem Haftungsausschluss. Daraus folgen zwei schlechte Ergebnisse: abgebrochene Warenkörbe von Leuten, die unsicher sind, und Retouren von Leuten, die sich geirrt haben.",
            },
          ],
        },
        {
          id: "users",
          label: "Nutzer",
          blocks: [
            {
              kind: "p",
              text: "Jemand, der ein Bike besitzt, kein Experte dafür ist, ein Teil braucht und die Rahmennummer am Rad ablesen kann. Es ist kein Vergnügungseinkauf, es geht darum, etwas wieder zum Laufen zu bringen.",
            },
          ],
        },
        {
          id: "discovery",
          label: "Discovery",
          blocks: [
            {
              kind: "p",
              text: "Das kam aus der internen Arbeit und nicht aus Endkundenforschung, und ich werde es nicht als Letzteres ausgeben. Der Bau des Diagnostic Hub machte konkret, dass sich die Bike-Identität sauber aus einer Rahmennummer auflösen lässt, und damit dreht sich die Endkundenfrage um: Statt einen Katalog herunterzufiltern, kann man ihn von Anfang an eingrenzen.",
            },
          ],
        },
        {
          id: "thinking",
          label: "Produktdenken",
          blocks: [
            {
              kind: "decisions",
              rows: [
                {
                  decision: "Identität zuerst, Katalog danach.",
                  why: "Die Kundin gibt eine Rahmennummer ein, bevor sie stöbert, und der Shop verengt sich auf das Passende. Damit wandert die Last der Passung von der am schlechtesten informierten Partei zu dem System, das sie tatsächlich beantworten kann.",
                  tradeoff:
                    "Eine Hürde vor dem Stöbern, also genau die Reibung, die klassische E-Commerce-Ratschläge entfernen wollen. Sie rechtfertigt sich nur, weil die Antwort dahinter wirklich nützt.",
                },
                {
                  decision: "Sechsundvierzig SKUs über fünf Kategorien, kein Vollsortiment.",
                  why: "Geprüft wird die These des passungsgefilterten Stöberns. Katalogbreite prüft nichts und kostet Wochen. Ein schmaler Katalog macht den Mechanismus sichtbar.",
                  tradeoff:
                    "Es liest sich als Demo und nicht als Produkt, und genau so stelle ich es dar.",
                },
                {
                  decision: "Passung auf der Karte zeigen, nicht im Checkout.",
                  why: "Sicherheit ist nur im Moment der Abwägung etwas wert. Kompatibilität zu bestätigen, nachdem sich jemand festgelegt hat, ist Beruhigung; sie während der Auswahl zu zeigen, ist das Produkt.",
                  tradeoff:
                    "Mehr Informationsdichte je Karte und ein schwierigeres Layoutproblem auf kleinen Displays.",
                },
                {
                  decision: "Drei-Schritt-Checkout ohne Kontopflicht.",
                  why: "Eine Kontohürde vor einem Dreißig-Euro-Teil ist der Ort, an dem Conversion stirbt, und die Kundin hat keinen Anlass, eine Beziehung zum Verkäufer zu erwarten.",
                  tradeoff:
                    "Keine dauerhafte Bestellhistorie und kein Retention-Haken, beides bewusst außerhalb dessen, was hier geprüft wurde.",
                },
              ],
            },
          ],
        },
        {
          id: "solution",
          label: "Lösung",
          blocks: [
            {
              kind: "p",
              text: "Eine Rahmennummer wird eingegeben. Der Shop verengt sich auf Teile, die zu diesem Bike passen. Facettensuche nach Marke, Antriebssystem und Preis grenzt weiter ein, jede Karte trägt eine explizite Passungsangabe, und der Checkout hat drei Schritte ohne Konto.",
            },
          ],
        },
        {
          id: "role",
          label: "Meine Rolle",
          blocks: [
            {
              kind: "p",
              text: "Alleiniger Designer und Entwickler. Interaktionsdesign, Oberfläche, Katalogmodellierung, Passungslogik, Umsetzung und Deployment.",
            },
          ],
        },
        {
          id: "outcome",
          label: "Ergebnis",
          blocks: [
            {
              kind: "outcomes",
              rows: [
                {
                  kind: "measured",
                  text: "Gebaut und als funktionierende Demonstration auf demselben Bike-Identity-Modell wie das interne Produkt ausgeliefert.",
                },
                {
                  kind: "qualitative",
                  text: "Es zeigt, dass die Identity-Ebene über die Werkstatt hinaus Wert hat, der strategische Grund, sie überhaupt zu bauen.",
                },
                {
                  kind: "open",
                  text: "Kein kommerzieller Einsatz, also keine Conversion- oder Retourendaten. Die Endkundenthese wird hier argumentiert, nicht bewiesen.",
                },
              ],
            },
          ],
        },
        {
          id: "learnings",
          label: "Erkenntnisse",
          blocks: [
            {
              kind: "list",
              items: [
                "Ein internes Datenmodell mit klarem Identitätsrückgrat erweist sich als Produktvermögen, nicht bloß als Infrastruktur. Das war die übertragbare Einsicht.",
                "Den Katalog bewusst zu beschränken hielt den Bau in einem Umfang, den ich allein fertigstellen konnte, und machte den Mechanismus leichter erklärbar als ein breiter Katalog.",
                "Ohne Conversion-Daten bleibt das ein Argument. Ich würde lieber die Messung bauen als weitere SKUs.",
              ],
            },
          ],
        },
        {
          id: "next",
          label: "Nächster Schritt",
          blocks: [
            {
              kind: "list",
              items: [
                "Die Rahmennummern-Hürde gegen einen klassischen Katalogeinstieg testen, denn sie ist die riskanteste Entscheidung im Entwurf.",
                "Den Fall der unbekannten Rahmennummer sauber behandeln. Derzeit ist der Happy Path gut bedient, der Rand nicht.",
                "Den Schritt vom eingegrenzten Katalog in den Warenkorb instrumentieren, dort hält die These oder eben nicht.",
              ],
            },
          ],
        },
      ],
      stack: [
        { group: "Frontend", items: ["React 19", "TypeScript", "Vite", "Tailwind"] },
        { group: "Produkt", items: ["Passungsmodell", "Facettensuche", "Drei-Schritt-Checkout"] },
        { group: "Delivery", items: ["Vercel", "Git"] },
      ],
    },

    // ------------------------------------------------------------------ 05
    {
      slug: "procurement-request-pipeline",
      index: "05",
      eyebrow: "Internes Werkzeug · Ausgeliefert und angenommen",
      title: "Jede Teileanfrage sichtbar machen",
      subtitle:
        "Das Werkzeug, das Chat, E-Mail und Zuruf durch eine einzige Warteschlange ersetzt hat. Das Kleinste hier, und das mit den saubersten Adoptionsbelegen.",
      status: "Live und täglich im Einsatz",
      statusTone: "live",
      org: "Upway Germany GmbH",
      period: "2026",
      role: "Alleiniger Designer und Entwickler",
      visual: "pipeline",
      visualCaption:
        "Ein vierstufiger Lebenszyklus in einer gemeinsamen Ansicht. Wer angefragt hat und wer einkauft, sehen denselben Datensatz.",
      facts: [
        { value: "50", label: "Anfragen zum Stichtag geliefert" },
        { value: "23", label: "Zum Stichtag offen in der Warteschlange" },
        { value: "4", label: "Stufen im Lebenszyklus" },
        { value: "1", label: "Gemeinsame Ansicht für Anfragende und Einkauf" },
      ],
      sections: [
        {
          id: "context",
          label: "Kontext",
          blocks: [
            {
              kind: "p",
              text: "Das kam vor Atlas, und in gewissem Sinn ist es der Grund, warum es Atlas gibt. Es ist die kleinstmögliche Fassung derselben Idee: einen unsichtbaren operativen Prozess sichtbar machen.",
            },
          ],
        },
        {
          id: "problem",
          label: "Problem",
          blocks: [
            {
              kind: "p",
              text: "Materialanfragen kamen per Chat, per E-Mail und dadurch, dass mich jemand in der Halle abfing. Sie waren nicht erfasst und nicht priorisiert, gingen also regelmäßig verloren, wurden gelegentlich doppelt bestellt und ließen sich zu nichts befragen.",
            },
            {
              kind: "p",
              text: "Das teuerste Symptom war nicht die verlorene Anfrage. Es war die Menge an Gesprächen darüber, wo eine Anfrage gerade steht, bezahlt von allen, jeden Tag, endlos.",
            },
          ],
        },
        {
          id: "users",
          label: "Nutzer",
          blocks: [
            {
              kind: "list",
              items: [
                "Mechaniker und Werkstattpersonal, die Anfragen stellen, meist an der Werkbank, mit dem Telefon in der Hand.",
                "Die Beschaffung, ich, die die Warteschlange abarbeitet.",
                "Werkstattleitungen, die wissen müssen, was ein Bike blockiert.",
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
              text: "Ich war der Engpass, Discovery hieß also: mein eigenes Postfach lesen. Nützlich wurde es durch eine Beobachtung zur Aufteilung, eine Minderheit der Nachrichten waren neue Anfragen, die Mehrheit waren Statusnachfragen. Dieses Verhältnis hat den gesamten Entwurf bestimmt.",
            },
          ],
        },
        {
          id: "thinking",
          label: "Produktdenken",
          blocks: [
            {
              kind: "decisions",
              rows: [
                {
                  decision:
                    "Eine gemeinsame Pipeline, sichtbar für Anfragende und Einkauf, keine einkaufsseitige Warteschlange.",
                  why: "Wenn der Großteil des Verkehrs aus Statusnachfragen besteht, dann ist Status zu zeigen kein Nice-to-have, sondern die Funktion. Eine private Warteschlange hätte mein Problem gelöst und das aller anderen unangetastet gelassen.",
                  tradeoff:
                    "Die laufende Arbeit ist für alle sichtbar, auch wenn sie langsam ist. Das ist unangenehm, und genau der Punkt.",
                },
                {
                  decision: "Eine eindeutige Kennung auf jeder Anfrage.",
                  why: "Über eine Sache ohne Namen kann man kein Gespräch führen. Die Kennung macht eine Anfrage im Flur, in einer E-Mail und in einem Report referenzierbar.",
                  tradeoff: "Kein nennenswerter. Das hätte längst existieren müssen.",
                },
                {
                  decision: "Zwei Dringlichkeitsstufen, nicht fünf.",
                  why: "Eine fünfstufige Prioritätsskala ist binnen eines Monats komplett dringend, und damit eine nullstufige Skala, die länger gedauert hat. Zwei Stufen erzwingen eine echte Wahl.",
                  tradeoff:
                    "Echte Zwischentöne gehen verloren, und gelegentlich wird als dringend markiert, was nur wichtig ist.",
                },
                {
                  decision: "Mobile-first bei der Erfassung.",
                  why: "Die anfragende Person steht mit schmutzigen Händen an der Werkbank, nicht am Schreibtisch. Ein Formular, das einen Schreibtisch voraussetzt, wird nicht ausgefüllt, und ein Prozess, den niemand nutzt, ist kein Prozess.",
                  tradeoff:
                    "Eingeschränktes Formulardesign und weniger strukturierte Daten je Anfrage, als ein Desktop-Formular erhoben hätte.",
                },
              ],
            },
          ],
        },
        {
          id: "solution",
          label: "Lösung",
          blocks: [
            {
              kind: "p",
              text: "Ein mobile-first Erfassungsformular speist eine Live-Warteschlange mit vier Stufen, offen, in Prüfung, bestellt, geliefert, mit einer eindeutigen Kennung und einer Dringlichkeitsmarkierung je Anfrage, sortiert so, dass die Warteschlange selbst sagt, was als Nächstes zu tun ist. Später wurde sie um breitere Bestandsführung mit zonenbasiertem Lager erweitert.",
            },
          ],
        },
        {
          id: "role",
          label: "Meine Rolle",
          blocks: [
            {
              kind: "p",
              text: "Alleiniger Designer und Entwickler, und zugleich Hauptnutzer, was die beste und die schlechteste denkbare Position ist. Die beste, weil die Rückkopplung sofort kommt. Die schlechteste, weil ich ständig prüfen musste, ob ich für die Werkstatt baue oder für meine eigene Bequemlichkeit.",
            },
          ],
        },
        {
          id: "outcome",
          label: "Ergebnis",
          blocks: [
            {
              kind: "outcomes",
              rows: [
                {
                  kind: "measured",
                  text: "Fünfzig gelieferte und dreiundzwanzig offene Anfragen in der Live-Warteschlange zum Zeitpunkt der Erhebung. Der Ad-hoc-Kanal aus Chat und E-Mail wurde ersetzt, nicht ergänzt.",
                },
                {
                  kind: "qualitative",
                  text: "Statusnachfragen gingen spürbar zurück, sobald der Status sichtbar war, genau die Entwurfsabsicht.",
                },
                {
                  kind: "open",
                  text: "Die Durchlaufzeit von Anfragen habe ich vorher und nachher nie gemessen. Es ist die naheliegende Zahl, und die Ausgangsbasis habe ich nicht erhoben, ein Fehler, den ich nicht wiederholt habe.",
                },
              ],
            },
          ],
        },
        {
          id: "learnings",
          label: "Erkenntnisse",
          blocks: [
            {
              kind: "list",
              items: [
                "Die Annahme kam davon, dass ein Ärgernis für die anfragende Person verschwand, nicht davon, dass es für mich ein besseres System war. Werkzeuge für die Person mit dem Problem werden benutzt; Werkzeuge für die Person mit der Warteschlange nicht.",
                "Zwei Dringlichkeitsstufen war die Entscheidung, die ich am ehesten zurücknehmen wollte und über die ich am frohsten bin, dass ich es nicht tat.",
                "Erhebe die Ausgangsbasis, bevor du ausliefst. Ich habe hier eine starke Vorher-Nachher-Geschichte und keine Zahlen dazu.",
              ],
            },
          ],
        },
        {
          id: "next",
          label: "Nächster Schritt",
          blocks: [
            {
              kind: "list",
              items: [
                "Durchlaufzeitmessung je Stufe ergänzen, damit die Warteschlange zeigt, wo sie tatsächlich langsam ist statt wo es sich langsam anfühlt.",
                "Anfragen mit dem Bike verknüpfen, das sie blockieren, die Verbindung, die das hier zu einem Teil von Atlas macht statt zu einem Nachbarn.",
                "Den Kreis zur anfragenden Person bei Lieferung schließen, statt darauf zu bauen, dass sie es bemerkt.",
              ],
            },
          ],
        },
      ],
      stack: [
        { group: "Umsetzung", items: ["Google Apps Script", "HtmlService Single-Page-App", "Google Sheets als Datenebene"] },
        { group: "Produkt", items: ["Vierstufiger Lebenszyklus", "Mobile-first Erfassung", "Geteilte Statussichtbarkeit"] },
        { group: "Zugriff", items: ["Workspace-Authentifizierung", "Rollenbewusste Ansichten"] },
      ],
    },
  ],
};
