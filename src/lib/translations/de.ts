import type { Translations } from "./types";

const de: Translations = {
  nav: {
    work: "Projekte",
    services: "Leistungen",
    ai: "KI",
    about: "Über mich",
    contact: "Kontakt",
    letsTalk: "Kontakt",
  },

  hero: {
    titleLine1: "Digitale",
    titleLine2: "Handwerkskunst",
    subtitle:
      "Digitales Portfolio eines IT-Enthusiasten — von Webdesign und Web-Apps bis hin zu CAD-Modellierung und 3D-Druck-Projekten.",
    viewWork: "Projekte ansehen",
    getInTouch: "Kontakt aufnehmen",
    scroll: "Scrollen",
  },

  featuredProjects: {
    sectionNumber: "01",
    sectionLabel: "Ausgewählte Arbeiten",
    heading: "Ausgewählte Projekte",
    description:
      "Eine kuratierte Auswahl digitaler Produkte und Erlebnisse — jedes mit Präzision und Sorgfalt entwickelt.",
    viewAllProjects: "Alle Projekte anzeigen",
    viewLive: "Live ansehen",
    viewProject: "Projekt ansehen",
  },

  services: {
    sectionNumber: "02",
    sectionLabel: "Was ich mache",
    heading: "Leistungen",
    description:
      "Ganzheitliche digitale Lösungen — vom ersten Konzept bis zum fertigen Produkt, mit Schweizer Präzision in jedem Schritt.",
    items: [
      {
        number: "01",
        title: "Webentwicklung / IT-Support",
        description:
          "Individuell gestaltete, hochperformante Websites — responsiv, schnell und handwerklich perfekt. Die elegante 1-Seiten-Website mit Markendesign, Animationen, Formularen sowie Impressum & Datenschutz gibt es ab CHF 2'000. Kleine mehrseitige Websites ab CHF 3'000. Grosse Websites mit Shop (zum Beispiel WooCommerce), Zahlungssystemen, Mehrsprachigkeit und individuellen Plugins ab CHF 5'000.\n\nDazu zuverlässiger IT-Support — Hosting, E-Mail-Einrichtung, Microsoft Office, Netzwerke, NAS-Systeme, PC-Bau, Wartung und Fehlerbehebung ab CHF 120/Stunde.",
        capabilities: [
          "1-Seite: ab CHF 2'000",
          "Mehrseitig: ab CHF 3'000",
          "Mit Shop: ab CHF 5'000",
          "Hosting & Wartung",
          "IT-Support: ab CHF 120/h",
        ],
      },
      {
        number: "02",
        title: "Applikationen",
        description:
          "Design und Entwicklung massgeschneiderter Anwendungen und Plugins, die Geschäftsprozesse automatisieren und Arbeitsabläufe verbessern. Vom Konzept bis zur Bereitstellung — wir bauen Werkzeuge, die zu Ihrem Unternehmen passen. Einfache Apps & Plugins ab CHF 3'000, massgeschneiderte Anwendungen ab CHF 8'000.",
        capabilities: [
          "WordPress Plugins",
          "E-Comm Plugins",
          "Web-Apps",
          "Lokale Offline-Apps",
        ],
      },
      {
        number: "03",
        title: "KI & Automatisierung",
        description:
          "Heute kommt kaum eine Dienstleistung ohne KI aus — und wer weiss, wie man sie richtig einsetzt, verschafft sich einen echten Vorsprung. Ich habe ein natürliches Gespür für KI-Systeme und arbeite versiert mit den führenden Modellen — insbesondere OpenAI und Anthropic. Ich verbinde KI über API-Schnittstellen mit Websites, Apps und Datenbanken, automatisiere wiederkehrende Abläufe und mache Ihre Projekte so schneller und intelligenter — von KI-Funktionen wie Bildanalyse und Chatbots bis hin zu massgeschneiderter Automatisierung und Integration.",
        capabilities: [
          "OpenAI",
          "Anthropic",
          "API-Integration",
          "Automatisierung",
          "KI-Funktionen",
        ],
      },
      {
        number: "04",
        title: "Design & Prototyping",
        description:
          "Ideen zum Leben erwecken mit CAD-Software für präzise 3D-Modelle und schnelle Prototypenfertigung mit modernsten 3D-Druckern. Braucht ein Produkt Elektronik, übernehme ich auch Leiterplatten, Bauteile und Montage. Vom Konzept zum physischen Produkt, schnell und effizient.",
        capabilities: [
          "Autodesk",
          "Fusion 360",
          "CAD",
          "3D-Druck",
          "Prototyping",
          "Elektronik",
        ],
      },
    ],
  },

  // Banner unter den Leistungen. Die Zahlen sind Untergrenzen aus dem
  // öffentlichen MakerWorld-Profil. Bei jeder Änderung prüfen, auch den Monat
  // in `source`. Die 100k+ in about.stats ist dieselbe Zahl.
  models: {
    label: "3D-Modellierung",
    downloads: { value: "100'000+", label: "Downloads meiner 3D-Modelle" },
    lead:
      "Ich konstruiere Modelle für den 3D-Druck: Puzzle-Boxen, Wandhalterungen, Ersatz für nicht mehr erhältliche Teile, Alltagshilfen für Menschen mit Behinderung und Einzelanfertigungen auf Anfrage. Meine öffentlichen Modelle finden Sie unter dem Namen 3DPrintCraft auf der 3D-Druck-Plattform MakerWorld.",
    stats: [
      { value: "75'000+", label: "Mal gedruckt" },
      { value: "2'000+", label: "Follower" },
      { value: "100+", label: "Veröffentlichte Modelle" },
    ],
    printers:
      "Weil die Modelle so gut ankommen, habe ich viele meiner 3D-Drucker vom jeweiligen Hersteller kostenlos erhalten.",
    source: "Zahlen aus dem MakerWorld-Profil, Stand Januar 2027.",
    link: "Zum Profil auf MakerWorld",
    url: "https://makerworld.com/de/@3DPrintCraft3D",
    opensInNewTab: "(öffnet in neuem Tab)",
  },

  ai: {
    sectionNumber: "03",
    sectionLabel: "KI in der Praxis",
    heading: "KI, die mit anpackt.",
    ledeProblem:
      "Die Offerte, die einen Abend kostet. Die Angaben, die man zweimal eintippt. Die Excel-Tabelle, der niemand traut.",
    ledeClaim:
      "Um solche Probleme zu lösen, brauchte es früher ein Software-Team. Heute schafft das ein Einzelner, der mit KI arbeitet. Angefangen habe ich in meiner eigenen Branche.",

    caseStudy: {
      label: "Praxisbeispiel",
      heading: "PDR Kalk: von der Delle zur Rechnung in Minuten.",
      // \u00AD ist ein weiches Trennzeichen: Auf schmalen Bildschirmen wird
      // das Wort nur an dieser Stelle getrennt (sonst «lackscha-denfreie»).
      paragraphs: [
        "PDR Kalk ist die Kalkulations- und Rechnungssoftware, die ich für meine Branche gebaut habe: die lackschaden\u00ADfreie Dellenreparatur, kurz PDR. Der Techniker erfasst den Schaden, die App erstellt daraus Kostenvoranschlag, Rapport und Rechnung.",
        "Konzipiert habe ich sie als PDR-Techniker, gebaut habe ich sie im Alleingang, mit KI-Werkzeugen, vor allem Claude. Die KI entwirft und testet den Code, und ich entscheide, was in jede Version kommt. Die App selbst braucht keine KI. Wer will, schaltet eine Funktion ein, die den Fahrzeugausweis mit KI einliest. Dann muss niemand die Angaben abtippen.",
      ],
      imageAlt:
        "Dashboard von PDR Kalk mit neuen und laufenden Aufträgen sowie zugestellten Rechnungen",
      imageCaption: "PDR Kalk · Dashboard",
      figure: {
        value: "30–60",
        unit: "Min.",
        label: "geschätzte Zeitersparnis pro Auftrag",
      },
      specs: [
        "7 Sprachen",
        "6 Länderversionen",
        "Windows + Android",
        "Läuft offline",
      ],
      reviewsIntro:
        "Täglich im Einsatz bei PDR-Technikern und in Hagel-Reparaturbetrieben in der Schweiz und in Österreich.",
      // Auszüge aus Kundenstimmen, die auf pdrkalk.ch veröffentlicht sind.
      // Wortlaut im Original, nicht verändern.
      reviews: [
        {
          text: "PDRkalk spart enorm viel Zeit, reduziert Fehler und sorgt für einen professionellen, strukturierten Ablauf – von der Schadenaufnahme bis zur Abrechnung.",
          name: "Jürg Strähl",
          company: "Strähl Drücktechnik, Schweiz",
        },
        {
          text: "Man merkt sofort, dass die Software von jemandem entwickelt wurde, der die PDR-Branche aus der Praxis kennt.",
          name: "Florian Huber",
          company: "Carrosserie Huber · Aber Tip Top, Schweiz",
        },
      ],
      reviewsNote:
        "Auszüge aus Kundenstimmen zu PDR Kalk, veröffentlicht auf pdrkalk.ch.",
      viewProject: "Projekt ansehen",
      opensInNewTab: "(öffnet in neuem Tab)",
    },

    offer: {
      label: "Für Ihren Betrieb",
      heading: "Wo verliert Ihr Betrieb Zeit?",
      // \u00AD: weiches Trennzeichen, siehe oben.
      bridge:
        "Was in meiner Branche funktioniert, kann auch in Ihrer funktionieren. Jede Stunde, die Sie zurückgewinnen, können Sie verrechnen oder freinehmen. Und weil KI bei der Entwicklung mitarbeitet, ist die passende Software heute bezahlbar: einfache Apps ab CHF 3'000, mass\u00ADgeschneiderte Anwendungen ab CHF 8'000 (Richtpreise exkl. MWST).",
      items: [
        {
          title: "KI in Ihren Abläufen",
          body: "KI, die Dokumente liest, Offerten und Antworten entwirft oder Fotos auswertet. Wo möglich angebunden an die Programme, die Sie bereits nutzen, zum Beispiel Excel. Auf Wunsch läuft die KI bei Anbietern mit Rechenzentren in der Schweiz oder der EU.",
        },
        {
          title: "Software für Ihre Branche",
          body: "Eine App für Windows, Android oder den Browser, die genau das kann, was Ihr Betrieb braucht. Mehr nicht.",
        },
        {
          title: "Automatisierung für Routinearbeiten",
          body: "Rechnungen, Rapporte, Erinnerungen oder Daten, die von einem Programm ins andere müssen: Was sich jede Woche wiederholt, kann meist von selbst laufen.",
        },
      ],
      ctaNote:
        "Schreiben Sie mir in ein paar Zeilen, wo bei Ihnen die Zeit verloren geht.",
      ctaButton: "E-Mail schreiben",
      mailSubject: "Anfrage KI / Software",
      mailBody: [
        "Wo mein Betrieb Zeit verliert:",
        "Programme, die wir heute nutzen:",
      ],
      mailFallback:
        "Es hat sich kein E-Mail-Programm geöffnet? Schreiben Sie direkt an",
    },

    practice: {
      label: "So arbeite ich",
      heading: "Ich nutze selbst, was ich anbiete.",
      uses: [
        {
          title: "Software",
          body: "Code schreibe und prüfe ich jeden Tag zusammen mit der KI Claude. Daneben arbeite ich mit Codex, dem Programmierwerkzeug des ChatGPT-Herstellers OpenAI. Automatische Tests laufen bei jeder Änderung. Bei Google bin ich als Android-Entwickler registriert, mit eigenem Entwicklerkonto für Google Play.",
        },
        {
          title: "Video und Marketing",
          body: "Produktvideos und Werbung für meine eigenen Produkte erstelle ich, indem ich KI-Werkzeuge für Video, Audio und Design kombiniere. Auch Website-Texte und Übersetzungen entstehen mit KI.",
        },
        {
          title: "Administration und Rechnungen",
          body: "Rechnungen, Kundenlizenzen und Dokumentation laufen über kleine Werkzeuge, die ich für meinen eigenen Betrieb gebaut habe.",
        },
      ],
      toolsLabel: "Auf der Werkbank",
      toolsCaption: "Für Technikinteressierte",
      tools: [
        {
          label: "KI",
          tools: [
            "Claude",
            "Claude Code",
            "OpenAI Codex",
            "OpenAI-API",
            "Google Gemini",
            "Mistral",
            "In der Schweiz gehostete KI (Infomaniak)",
          ],
        },
        {
          label: "Video, Audio und Design",
          tools: ["Higgsfield", "ElevenLabs", "Canva"],
        },
        {
          label: "Entwicklung und Betrieb",
          tools: ["GitHub", "Cloudflare", "Vercel", "SQL-Datenbanken"],
        },
        {
          label: "Plattformen",
          tools: [
            "Windows",
            "Android",
            "Web",
            "Electron",
            "Capacitor",
            "Android Studio",
          ],
        },
      ],
      lineageLabel:
        "Seit 1987: immer wieder schnell ins nächste Werkzeug eingearbeitet",
      lineageAria: "Programmiersprachen und Werkzeuge in zeitlicher Reihenfolge",
      lineage: ["BASIC", "Pascal", "HTML", "PHP", "JavaScript", "React", "KI"],
      closing:
        "Nichts hat mich in vier Jahrzehnten Programmieren so fasziniert wie KI, und nichts hat meine Arbeit so verändert. Neue Modelle und Werkzeuge erscheinen im Monatstakt. Ich teste sie, sobald sie herauskommen, und reize sie aus, bis ich sehe, wo sie versagen. So weiss ich, was man ihnen anvertrauen kann und was nicht.",
    },
  },

  about: {
    sectionNumber: "04",
    sectionLabel: "Über mich",
    heading: "Der Handwerker",
    quote:
      "Ein Enthusiast sieht Möglichkeiten, wo andere Komplexität sehen.",
    intro:
      "Ich bin Dieter Balmer — Schweizer Unternehmer, Auto-Enthusiast und Erfinder aus Leidenschaft, der seit 1987 programmiert.",
    paragraph1:
      "Angefangen hat alles 1987 an einem der ersten IBM-PCs, zu DOS-Zeiten. Mit zehn Jahren brachte ich mir das Programmieren selbst bei — neugierig genug, dass mein Vater mir bald Privatunterricht ermöglichte — und später lernte ich Informatik und Programmieren in der Schule. Mitte der 1990er-Jahre steckte ich tief in Bulletin Boards und IRC-Kanälen — mit siebzehn betreute ich einen grossen, aktiven IRC-Kanal in Perth, Australien — und als das Internet aufkam, war ich von Anfang an vorne mit dabei und baute Websites von Hand in reinem HTML. Mit der sich ständig wandelnden Technik des Webs entwickle ich mich seither weiter, von Flash bis zu den heutigen Frameworks.",
    paragraph2:
      "Seit 1997 führe ich mehrere eigene Unternehmen — ich entwerfe und fertige professionelle PDR-Werkzeuge und Zubehör für die Autobranche und verkaufe sowohl digitale Designs als auch fertige Produkte an Kunden weltweit. Daneben entwickle ich laufend innovative digitale Anwendungen, Webplattformen und Software.",
    paragraphHardware:
      "Ebenso zu Hause bin ich bei Bild, Ton und Hardware: Ich gestalte mit Adobe Photoshop und Illustrator, schneide Videos und bearbeite Ton. Dazu baue ich PCs, richte Netzwerke und NAS-Systeme ein und arbeite mit Elektronik, von Leiterplatten über Bauteile bis zur Montage.",
    paragraph3:
      "Wo andere verschiedene Welten sehen — Technik, Werkstatt, Web — sehe ich denselben Antrieb: Präzision, Problemlösung und das Streben nach einem makellosen Ergebnis.",
    coreTechnologies: "Fähigkeiten & Werkzeuge",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "Python",
      "SQL",
      "BASIC",
      "Pascal",
      "React",
      "Next.js",
      "Node.js",
      "jQuery",
      "Bootstrap",
      "Tailwind CSS",
      "WordPress",
      "WooCommerce",
      "Drupal",
      "Joomla",
      "CMS",
      "Dreamweaver",
      "Flash",
      "GitHub",
      "Vercel",
      "DOS",
      "Microsoft Office",
      "Excel",
      "Netzwerke",
      "NAS-Systeme",
      "PC-Bau",
      "OpenAI",
      "Anthropic",
      "KI-Integration",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe ImageReady",
      "Videoschnitt",
      "Audiobearbeitung",
      "CAD",
      "Autodesk Fusion",
      "Blender",
      "3D-Modellierung",
      "3D-Druck",
      "Elektronik",
      "Leiterplatten & Bauteile",
    ],
    stats: [
      { value: "87+", label: "Projekte realisiert" },
      { value: "100k+", label: "3D-Modell-Downloads" },
      { value: "30+", label: "Jahre Erfahrung" },
      { value: "100%", label: "Schweizer Qualität" },
    ],
  },

  contact: {
    sectionNumber: "05",
    sectionLabel: "Kontakt",
    headingLine1: "Lassen Sie uns",
    headingLine2: "etwas Grossartiges bauen.",
    description:
      "Sie haben ein Projekt im Sinn? Ich freue mich darauf, davon zu hören. Schreiben Sie mir, was Sie vorhaben.",
    startConversation: "E-Mail schreiben",
    sayHello: "Hallo sagen",
    location: "Standort",
    switzerland: "Schweiz",
    availableWorldwide: "Weltweit verfügbar",
    email: "E-Mail",
    getInTouchArrow: "Kontakt aufnehmen",
    website: "Webseite",
  },

  footer: {
    madeIn: "Hergestellt in der",
    switzerland: "Schweiz",
    allRightsReserved: "Alle Rechte vorbehalten.",
  },

  projectsPage: {
    back: "Zurück",
    sectionLabel: "Archiv",
    projectCount: "Projekte",
    heading: "Alle Projekte",
    description:
      "Eine vollständige Sammlung digitaler Produkte, Websites und Erlebnisse — jedes mit Sorgfalt und Liebe zum Detail entwickelt.",
    noProjects: "Noch keine Projekte in dieser Kategorie.",
    viewLive: "Live ansehen",
    viewDetails: "Details ansehen",
    categories: { all: "alle", web: "web", app: "app", music: "musik" },
  },

  projectDetail: {
    notFound: "Projekt nicht gefunden",
    backToHome: "Zurück zur Startseite",
    back: "Zurück",
    keyFeatures: "Funktionen & Highlights",
    year: "Jahr",
    category: "Kategorie",
    status: "Status",
    live: "Live",
    online: "Online",
    private: "Privat",
    privateNote: "Diese App ist derzeit privat und nicht öffentlich zugänglich — auf Anfrage verfügbar.",
    visitLive: "Live-Projekt besuchen",
    nextProject: "Nächstes Projekt",
    screenshots: "Screenshots",
    expand: "Vergrössern",
    close: "Schliessen",
    previous: "Vorheriges Bild",
    next: "Nächstes Bild",
    pauseSlides: "Diashow anhalten",
    playSlides: "Diashow fortsetzen",
    slideViews: "Ansichten",
  },
};

export default de;
