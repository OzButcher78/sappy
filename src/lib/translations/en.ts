import type { Translations } from "./types";

const en: Translations = {
  nav: {
    work: "Work",
    services: "Services",
    ai: "AI",
    about: "About",
    contact: "Contact",
    letsTalk: "Get in Touch",
  },

  hero: {
    titleLine1: "Digital",
    titleLine2: "Craftsmanship",
    subtitle:
      "Digital portfolio of an IT enthusiast — from web design and web apps to CAD modelling and 3D printing projects.",
    viewWork: "View Work",
    getInTouch: "Get in Touch",
    scroll: "Scroll",
  },

  featuredProjects: {
    sectionNumber: "01",
    sectionLabel: "Selected Work",
    heading: "Featured Projects",
    description:
      "A curated selection of digital products and experiences, each crafted with precision and purpose.",
    viewAllProjects: "View All Projects",
    viewLive: "View Live",
    viewProject: "View Project",
  },

  services: {
    sectionNumber: "02",
    sectionLabel: "What I Do",
    heading: "Services",
    description:
      "End-to-end digital solutions — from initial concept to deployed product, with Swiss precision at every step.",
    items: [
      {
        number: "01",
        title: "Web Development / IT Support",
        description:
          "Custom-built, high-performance websites — responsive, fast and beautifully crafted. The elegant one-page site with brand design, animations, forms plus legal pages starts at CHF 2,000. Small multi-page sites from CHF 3,000. Large websites with a shop (WooCommerce, for example), payment systems, multiple languages and custom plugins from CHF 5,000.\n\nPlus reliable ongoing IT support — hosting, email setup, Microsoft Office, networks, NAS systems, PC builds, maintenance and troubleshooting from CHF 120/hour.",
        capabilities: [
          "1 page: from CHF 2,000",
          "Multi-page: from CHF 3,000",
          "With shop: from CHF 5,000",
          "Hosting & Maintenance",
          "IT Support: from CHF 120/h",
        ],
      },
      {
        number: "02",
        title: "Applications",
        description:
          "Design and development of custom applications and plugins that automate and streamline business processes and improve workflow. From concept to deployment, we build tools that work the way your business does. Simple apps & plugins from CHF 3,000; custom applications from CHF 8,000.",
        capabilities: [
          "WordPress Plugins",
          "E-Comm Plugins",
          "Web Apps",
          "Local Offline Apps",
        ],
      },
      {
        number: "03",
        title: "AI & Automation",
        description:
          "These days, what service doesn't touch AI? Knowing how to implement it well is what gives you a real edge. I have a natural feel for AI systems and work fluently with today's leading models — OpenAI and Anthropic in particular. I connect AI to websites, apps and databases via API, automate repetitive workflows, and use it to make your projects faster and smarter — from AI-powered features like photo analysis and chatbots to bespoke automation and integration.",
        capabilities: [
          "OpenAI",
          "Anthropic",
          "API Integration",
          "Automation",
          "AI-Powered Features",
        ],
      },
      {
        number: "04",
        title: "Design & Prototyping",
        description:
          "Bring ideas to life using CAD software to create precision 3D models and produce rapid prototypes with state-of-the-art 3D printing machines. Where a product needs electronics, I handle the circuit boards, components and assembly as well. From concept to physical product, fast.",
        capabilities: [
          "Autodesk",
          "Fusion 360",
          "CAD",
          "3D Printing",
          "Prototyping",
          "Electronics",
        ],
      },
    ],
  },

  // Banner under the services. The figures are floors read from the public
  // MakerWorld profile. Check them, and the month in `source`, whenever this
  // block is touched. The 100k+ in about.stats is the same figure.
  models: {
    label: "3D Modelling",
    downloads: { value: "100,000+", label: "downloads of my 3D models" },
    lead:
      "I design models for 3D printing: puzzle boxes, wall mounts, replacements for parts that are no longer made, everyday aids for people with disabilities, and one-off pieces on request. The models I publish are on MakerWorld, a model-sharing platform, under the name 3DPrintCraft.",
    stats: [
      { value: "75,000+", label: "Prints" },
      { value: "2,000+", label: "Followers" },
      { value: "100+", label: "Models published" },
    ],
    printers:
      "Because the models did so well, I received many of my 3D printers free of charge from the manufacturer.",
    source: "Figures as of January 2027.",
    link: "View my profile on MakerWorld",
    url: "https://makerworld.com/en/@3DPrintCraft3D",
    opensInNewTab: "(opens in new tab)",
  },

  ai: {
    sectionNumber: "03",
    sectionLabel: "AI in Practice",
    heading: "AI, put to work.",
    ledeProblem:
      "The quote that costs an evening. The details typed in twice. The spreadsheet nobody trusts.",
    ledeClaim:
      "Fixing problems like these used to take a software team. Today one person working with AI can do it. I did it for my own trade first.",

    caseStudy: {
      label: "Case study",
      heading: "PDR Kalk: from dent to invoice in minutes.",
      paragraphs: [
        "PDR Kalk is the estimating and invoicing software I built for my own trade: paintless dent repair (PDR), the removal of dents from cars without repainting. A technician records the damage; the app produces the estimate, the report and the invoice.",
        "I designed it from my experience as a PDR technician and built it on my own with AI coding tools, mainly Claude. They draft and test the code; I decide what goes into each version. The app itself needs no AI. An optional feature, off by default, uses AI to read a vehicle registration document, so nobody has to type the details in.",
      ],
      imageAlt:
        "PDR Kalk dashboard showing new jobs, jobs in progress and sent invoices",
      imageCaption: "PDR Kalk · dashboard",
      figure: {
        value: "30–60",
        unit: "min",
        label: "estimated time saved per job",
      },
      specs: [
        "7 languages",
        "6 country versions",
        "Windows + Android",
        "Works offline",
      ],
      reviewsIntro:
        "In daily use by PDR technicians and hail-repair businesses in Switzerland and Austria.",
      // Excerpts from customer reviews published on pdrkalk.ch, in the English
      // wording of its Australian pages. Do not edit the wording.
      reviews: [
        {
          text: "PDR Kalk saves an enormous amount of time, reduces errors and ensures a professional, structured workflow — from damage assessment to billing.",
          name: "Jürg Strähl",
          company: "Strähl Drücktechnik, Switzerland",
        },
        {
          text: "You can tell immediately that it was developed by someone who knows the PDR trade from hands-on experience.",
          name: "Florian Huber",
          company: "Carrosserie Huber · Aber Tip Top, Switzerland",
        },
      ],
      reviewsNote:
        "Excerpts from customer reviews of PDR Kalk, published on pdrkalk.ch. Translated from German.",
      viewProject: "View the project",
      opensInNewTab: "(opens in new tab)",
    },

    offer: {
      label: "For your business",
      heading: "Where does your business lose time?",
      bridge:
        "What worked for my trade can work for yours. Every hour you win back is an hour you can bill or take off. Because I build with AI, software made for your business is affordable: simple apps from CHF 3,000, custom applications from CHF 8,000 (guide prices, excl. VAT).",
      items: [
        {
          title: "AI in your workflow",
          body: "AI that reads documents, drafts quotes and replies, or checks photos, connected where possible to the programs you already use, such as Excel. On request, the AI runs with providers whose data centres are in Switzerland or the EU.",
        },
        {
          title: "Software for your trade",
          body: "An app for Windows, Android or the web that does what your business needs and nothing else.",
        },
        {
          title: "Automation for routine work",
          body: "Invoices, reports, reminders, data that has to get from one program to another. What repeats every week can usually run by itself.",
        },
      ],
      ctaNote:
        "Tell me in a few lines where the time goes.",
      ctaButton: "Email me",
      mailSubject: "AI / custom software enquiry",
      mailBody: ["Where my business loses time:", "Programs we use today:"],
      mailFallback: "No mail program opened? Write to",
    },

    practice: {
      label: "How I work",
      heading: "I use what I sell.",
      uses: [
        {
          title: "Software",
          body: "I write and review code with Claude every day. I also work with Codex, the coding tool from the makers of ChatGPT. Automated tests run on every change. I am a registered Android developer with my own Google Play developer account.",
        },
        {
          title: "Video and marketing",
          body: "I make my own product videos and adverts by combining AI tools for video, audio and design. I use AI for website text and translations too.",
        },
        {
          title: "Admin and invoicing",
          body: "Invoices, customer licences and documentation run on small tools I built for my own business.",
        },
      ],
      toolsLabel: "On the workbench",
      toolsCaption: "For the technically minded",
      tools: [
        {
          label: "AI",
          tools: [
            "Claude",
            "Claude Code",
            "OpenAI Codex",
            "OpenAI API",
            "Google Gemini",
            "Mistral",
            "Swiss-hosted AI (Infomaniak)",
          ],
        },
        {
          label: "Video, audio and design",
          tools: ["Higgsfield", "ElevenLabs", "Canva"],
        },
        {
          label: "Build and deploy",
          tools: ["GitHub", "Cloudflare", "Vercel", "SQL databases"],
        },
        {
          label: "Platforms",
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
      lineageLabel: "Learning the next tool fast, since 1987",
      lineageAria: "Programming languages and tools over time",
      lineage: ["BASIC", "Pascal", "HTML", "PHP", "JavaScript", "React", "AI"],
      closing:
        "Nothing in four decades of writing software has fascinated me as much as AI, or changed my work as much. New models and tools arrive by the month. I test them as they come out and push them until I find where they break. That's how I know what to trust them with, and what not to.",
    },
  },

  about: {
    sectionNumber: "04",
    sectionLabel: "About",
    heading: "The Craftsman",
    quote:
      "An enthusiast sees possibility where others see complexity.",
    intro:
      "I'm Dieter Balmer — Swiss entrepreneur, automotive enthusiast, and an inventor at heart who has been writing code since 1987.",
    paragraph1:
      "It started on one of the first IBM PCs in 1987, in the days of DOS. I taught myself to program at the age of ten — curious enough that my father soon arranged private lessons — and later studied computer science and programming in high school. By the mid-1990s I was deep in bulletin boards and IRC channels — at seventeen I was running a large, active IRC channel in Perth, Australia — and as the internet began to emerge, I was right at the forefront, building websites by hand in plain HTML. I've kept adapting to the web's ever-changing technology ever since, from Flash to today's frameworks.",
    paragraph2:
      "Since 1997 I've run several of my own businesses — designing and manufacturing professional PDR tools and accessories for the automotive trade, and selling both digital designs and finished products to customers worldwide. Alongside that I keep building innovative digital applications, web platforms, and software.",
    paragraphHardware:
      "I'm just as at home with media and hardware: I design in Adobe Photoshop and Illustrator, edit video and audio, build PCs, set up networks and NAS systems, and work on electronics, from circuit boards and components to final assembly.",
    paragraph3:
      "Where others see different worlds — engineering, the workshop, the web — I see the same drive: precision, problem-solving, and the pursuit of a flawless finish.",
    coreTechnologies: "Skills & Tools",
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
      "Networking",
      "NAS Systems",
      "PC Building",
      "OpenAI",
      "Anthropic",
      "AI Integration",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe ImageReady",
      "Video Editing",
      "Audio Editing",
      "CAD",
      "Autodesk Fusion",
      "Blender",
      "3D Modelling",
      "3D Printing",
      "Electronics",
      "Circuit Boards & Components",
    ],
    stats: [
      { value: "87+", label: "Projects Delivered" },
      { value: "100k+", label: "3D Model Downloads" },
      { value: "30+", label: "Years Experience" },
      { value: "100%", label: "Swiss Quality" },
    ],
  },

  contact: {
    sectionNumber: "05",
    sectionLabel: "Contact",
    headingLine1: "Let's build",
    headingLine2: "something great.",
    description:
      "Have a project in mind? I'd love to hear about it. Write and tell me what you're planning.",
    startConversation: "Email Me",
    sayHello: "Say Hello",
    location: "Location",
    switzerland: "Switzerland",
    availableWorldwide: "Available worldwide",
    email: "Email",
    getInTouchArrow: "Get in Touch",
    website: "Website",
  },

  footer: {
    madeIn: "Made in",
    switzerland: "Switzerland",
    allRightsReserved: "All rights reserved.",
  },

  projectsPage: {
    back: "Back",
    sectionLabel: "Archive",
    projectCount: "Projects",
    heading: "All Projects",
    description:
      "A complete collection of digital products, websites, and experiences — each built with care and attention to detail.",
    noProjects: "No projects in this category yet.",
    viewLive: "View Live",
    viewDetails: "View Details",
    categories: { all: "all", web: "web", app: "app", music: "music" },
  },

  projectDetail: {
    notFound: "Project Not Found",
    backToHome: "Back to Home",
    back: "Back",
    keyFeatures: "Key Features",
    year: "Year",
    category: "Category",
    status: "Status",
    live: "Live",
    online: "Online",
    private: "Private",
    privateNote: "This app is currently private and not publicly accessible — available on request.",
    visitLive: "Visit Live Project",
    nextProject: "Next Project",
    screenshots: "Screenshots",
    expand: "Expand",
    close: "Close",
    previous: "Previous image",
    next: "Next image",
    pauseSlides: "Pause slideshow",
    playSlides: "Play slideshow",
    slideViews: "Views",
  },
};

export default en;
