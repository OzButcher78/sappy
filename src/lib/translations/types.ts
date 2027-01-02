export interface StatItem {
  value: string;
  label: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  capabilities: string[];
}

/** A headline number with an optional unit, e.g. "30–60" + "min". */
export interface AiFigure {
  value: string;
  unit?: string;
  label: string;
}

/** A published customer review excerpt. */
export interface AiQuote {
  text: string;
  name: string;
  company: string;
}

export interface AiItem {
  title: string;
  body: string;
}

export interface AiToolRow {
  label: string;
  tools: string[];
}

export interface Translations {
  nav: {
    work: string;
    services: string;
    ai: string;
    about: string;
    contact: string;
    letsTalk: string;
  };

  hero: {
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    viewWork: string;
    getInTouch: string;
    scroll: string;
  };

  featuredProjects: {
    sectionNumber: string;
    sectionLabel: string;
    heading: string;
    description: string;
    viewAllProjects: string;
    viewLive: string;
    viewProject: string;
  };

  services: {
    sectionNumber: string;
    sectionLabel: string;
    heading: string;
    description: string;
    items: ServiceItem[];
  };

  /**
   * Banner under the services: the figures of the 3D models published on
   * MakerWorld. All figures are floors ("100,000+") read from the public
   * profile; `source` names the month they were read.
   */
  models: {
    /** Small label above the big figure. */
    label: string;
    /** The big figure. Digits roll; any other character is shown as it is. */
    downloads: StatItem;
    lead: string;
    /** The smaller figures beside it. */
    stats: StatItem[];
    printers: string;
    source: string;
    /** Text and address of the link to the public MakerWorld profile. */
    link: string;
    url: string;
    opensInNewTab: string;
  };

  ai: {
    sectionNumber: string;
    sectionLabel: string;
    heading: string;
    /** The reader's problem, shown in the foreground colour. */
    ledeProblem: string;
    /** The claim that answers it, shown muted. */
    ledeClaim: string;

    caseStudy: {
      label: string;
      heading: string;
      paragraphs: string[];
      imageAlt: string;
      imageCaption: string;
      figure: AiFigure;
      specs: string[];
      reviewsIntro: string;
      reviews: AiQuote[];
      reviewsNote: string;
      viewProject: string;
      opensInNewTab: string;
    };

    offer: {
      label: string;
      heading: string;
      bridge: string;
      items: AiItem[];
      ctaNote: string;
      ctaButton: string;
      mailSubject: string;
      /** Prefilled lines of the mail draft, one prompt per entry. */
      mailBody: string[];
      /** Shown with the address after the button was used. */
      mailFallback: string;
    };

    practice: {
      label: string;
      heading: string;
      uses: AiItem[];
      toolsLabel: string;
      toolsCaption: string;
      tools: AiToolRow[];
      lineageLabel: string;
      lineageAria: string;
      lineage: string[];
      closing: string;
    };
  };

  about: {
    sectionNumber: string;
    sectionLabel: string;
    heading: string;
    quote: string;
    intro: string;
    paragraph1: string;
    paragraph2: string;
    /** Hardware, graphics and media skills, shown before paragraph 3. */
    paragraphHardware: string;
    paragraph3: string;
    coreTechnologies: string;
    /** The chips under the "Skills & Tools" label. */
    skills: string[];
    stats: StatItem[];
  };

  contact: {
    sectionNumber: string;
    sectionLabel: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    startConversation: string;
    sayHello: string;
    location: string;
    switzerland: string;
    availableWorldwide: string;
    email: string;
    getInTouchArrow: string;
    website: string;
  };

  footer: {
    madeIn: string;
    switzerland: string;
    allRightsReserved: string;
  };

  projectsPage: {
    back: string;
    sectionLabel: string;
    projectCount: string;
    heading: string;
    description: string;
    noProjects: string;
    viewLive: string;
    viewDetails: string;
    categories: {
      all: string;
      web: string;
      app: string;
      music: string;
    };
  };

  projectDetail: {
    notFound: string;
    backToHome: string;
    back: string;
    keyFeatures: string;
    year: string;
    category: string;
    status: string;
    live: string;
    /** Status of a published song or video, where "Live" would mislead. */
    online: string;
    private: string;
    privateNote: string;
    visitLive: string;
    nextProject: string;
    screenshots: string;
    expand: string;
    close: string;
    previous: string;
    next: string;
    /** Picture slider on a project page: its buttons and the name of its row of tabs. */
    pauseSlides: string;
    playSlides: string;
    slideViews: string;
  };
}
