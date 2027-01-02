export type Locale = "en" | "pt";

const translations = {
  en: {
    nav: {
      about: "About",
      brands: "Brands",
      projects: "Projects",
      certifications: "Certifications",
      principles: "Principles",
      testimonials: "Testimonials",
      contact: "Contact",
    },
    hero: {
      headline: "Transforming Ideas into Scalable Digital Experiences",
      subtitle: "Hi! I'm Lucas Pilati, a Full Stack Developer based in Brazil.",
      cta: "Show my work",
    },
    about: {
      title: "About",
      highlight: "me",
      short: [
        "Full Stack Developer based in Brazil. I work with React, Next.js and TypeScript to build clean, scalable applications.",
        "I focus on front-end quality and back-end integration, and I contribute to projects that create real value for users and businesses.",
      ],
      paragraphs: [
        "I'm Lucas Pilati, a Full Stack Developer based in Brazil, passionate about building clean, accessible and high-quality digital experiences.",
        "I work mainly with React, Next.js and TypeScript, combining strong front-end foundations with back-end knowledge to build complete, reliable applications.",
        "I enjoy exploring new technologies, improving how products are built, and contributing to projects that create real value for users and businesses.",
      ],
      imageAlt: "Lucas Pilati - Full Stack Developer",
    },
    viewMode: {
      label: "View:",
      recruiter: "Recruiter",
      technical: "Technical",
    },
    grid: {
      items: [
        { title: "Collaborative mindset with designers, product and engineering teams.", description: "" },
        { title: "I'm very flexible with time zone communications", description: "" },
        { title: "My tech stack", description: "I constantly try to improve" },
        { title: "Clean, scalable code with performance and usability in mind.", description: "" },
        { title: "Building digital experiences that combine usability, performance and impact.", description: "The Inside Scoop" },
        { title: "Always open to new challenges and impactful projects.", description: "" },
      ],
    },
    brands: {
      heading: "Brands &",
      highlight: "Products",
      subtitle: "Products I create and maintain — real brands with live platforms.",
      openSite: "Open site",
      viewDetails: "View details",
      previewSoon: "App preview coming soon",
      statusLive: "Live",
      statusBuilding: "In progress",
      platformsLabel: "Platforms",
      pillarsTitle: "Product pillars",
      aboutTitle: "About the product",
      techStack: "Tech stack",
      backToBrands: "Back to brands",
      notFound: "Brand not found.",
      pauseSlideshow: "Pause slideshow",
      playSlideshow: "Play slideshow",
      lockCover: "Show cover only",
      unlockCover: "Show app images",
      items: [
        {
          id: "freelago",
          brandName: "FreelaGoApp",
          tagline: "Freelance and company. One app.",
          des: "Connects companies to freelancers for short shifts and one-off ops — prepaid jobs, clear rules, and presence you can trust on the day.",
          fullDes: `FreelaGo connects companies to operational freelancers for short-term shifts — with prepaid publishing, clear rules, and confidence on service day. The company publishes only after paying; the professional applies or accepts an invite; on site, both confirm presence; after the job, funds sit in a short protection window before withdrawal. If something goes off-plan, there is an incident channel and a human ops team watching the process.

In short: fast hiring, transparent pay, and verifiable presence — from listing to payout, in one place. The company pays the platform fee; the pro receives 100% of the listed rate. Match, invites, shared agenda, chat, check-in/out codes, wallet with temporary retention and PIX withdrawal keep both sides aligned without informal groups or handshake deals.`,
          desTechnical: "Full-stack marketplace for operational freelancers: companies publish prepaid shifts, candidates onboard with KYC, apply or get invited, and a backoffice runs review, moderation, incidents, and financial reconciliation.",
          fullDesTechnical: `FreelaGo is a full-stack marketplace for operational freelancers: companies publish shifts with prepaid commitment, candidates go through onboarding/KYC and apply or receive invites, and a backoffice operates review, moderation, incidents, and financial reconciliation.

Stack: Java/Spring Boot 3 API, Next.js 15 web (BFF), Expo/React Native apps, Keycloak (OIDC/JWT), STOMP realtime, Asaas payments, deploy on Render. Presence is confirmed with check-in/out codes; wallet uses short retention before PIX. FreelaGo is not a bank — it orchestrates states while money moves through the PSP. Core hiring → presence → payout already runs end to end; full company billing invoices and production PSP go-live are the next leap.`,
          pillars: [
            { title: "Pay to publish", description: "Company pays upfront; the pro receives 100% of the listed rate." },
            { title: "Match & invites", description: "Apply, save jobs, or accept company invites with clear expiry rules." },
            { title: "On-site presence", description: "Check-in/out codes, delay rules, and incident flow when something breaks." },
            { title: "Trust & KYC", description: "Document review, verified profiles, and human backoffice support." },
            { title: "Wallet & PIX", description: "Short retention, available balance, and PIX withdrawal for the pro." },
            { title: "Web + native apps", description: "Same core flows on Next.js and Expo for candidates and companies." },
          ],
          media: [
            {
              title: "FreelaGoApp",
              description: "Brand cover — freelance and company, in the same app.",
            },
            {
              title: "Product walkthrough",
              description: "Short tour of the marketing site, from the hero to the in-app assistants.",
            },
            {
              title: "Homepage hero",
              description: "Public homepage: hire verified professionals or sign up to work.",
            },
            {
              title: "Léo and Lia",
              description: "The in-product assistants and the contact form at the bottom of the homepage.",
            },
          ],
        },
        {
          id: "corenote",
          brandName: "CoreNote",
          tagline: "Every note, in the right place.",
          des: "A notes app for Windows: write, organize, find, and protect notes on your own computer, with no required account.",
          fullDes: `CoreNote started from a concrete problem: most note apps push accounts, sync, and servers as the default path, even when someone only wants to write with focus, keep files under control, and protect what is sensitive. CoreNote is a notes app for Windows. Notes stay on the computer, and daily use does not require an account or the internet.

People create and edit notes in Markdown or plain text. The editor saves on its own, accepts familiar shortcuts, and covers headings, formatting, lists, checklists, images, and link previews. Organization lives in the library: folders, tags, pinned notes, archive, and trash, with restore or permanent delete.

Search follows the keyboard. Global search finds notes by title, tag, or content. Inside the open note, search highlights the passage. Focus mode removes the sidebar and leaves the text in the center, so writing stays free of distraction.

The vault protects what is sensitive. A protected note asks for the password when opened, and the vault locks itself after a period of inactivity without closing the app. In Preferences, someone can make a backup, export readable notes, and import text files. There is also a local folder that mirrors notes in Explorer. If that folder is OneDrive or Dropbox, the provider does the replication. CoreNote does not create a cloud account and does not upload note text.

In short: write, organize, find, and protect notes on the PC itself. The official site presents the product and delivers the Windows installer. The notes stay on the computer of the person using it.`,
          desTechnical: "A notes app for Windows: write, organize, find, and protect notes on your own computer, with no required account.",
          fullDesTechnical: `CoreNote started from a concrete problem: most note apps push accounts, sync, and servers as the default path, even when someone only wants to write with focus, keep files under control, and protect what is sensitive. CoreNote is a notes app for Windows. Notes stay on the computer, and daily use does not require an account or the internet.

People create and edit notes in Markdown or plain text. The editor saves on its own, accepts familiar shortcuts, and covers headings, formatting, lists, checklists, images, and link previews. Organization lives in the library: folders, tags, pinned notes, archive, and trash, with restore or permanent delete.

Search follows the keyboard. Global search finds notes by title, tag, or content. Inside the open note, search highlights the passage. Focus mode removes the sidebar and leaves the text in the center, so writing stays free of distraction.

The vault protects what is sensitive. A protected note asks for the password when opened, and the vault locks itself after a period of inactivity without closing the app. In Preferences, someone can make a backup, export readable notes, and import text files. There is also a local folder that mirrors notes in Explorer. If that folder is OneDrive or Dropbox, the provider does the replication. CoreNote does not create a cloud account and does not upload note text.

In short: write, organize, find, and protect notes on the PC itself. The official site presents the product and delivers the Windows installer. The notes stay on the computer of the person using it.`,
          pillars: [
            { title: "Editor", description: "Write and edit notes on the computer, with auto-save." },
            { title: "Library", description: "Organize notes on the PC itself." },
            { title: "Search", description: "Global search across the library and search inside the open note." },
            { title: "Focus mode", description: "Write with the interface reduced and the text in the center." },
            { title: "Tags", description: "Mark and filter notes by tag." },
            { title: "Vault", description: "Protect sensitive notes with a password." },
          ],
          media: [
            {
              title: "CoreNote",
              description: "Brand cover — every note, in the right place.",
            },
            {
              title: "Open, edit, search",
              description: "Desktop demo: open notes, edit the text, and search the library.",
            },
            {
              title: "Official site",
              description: "Walkthrough of corenotedesk.com.br: homepage with demo videos on each mockup tab, features, app gallery, and download.",
            },
            {
              title: "Library and editor",
              description: "Folders, tags, and the open note in the same window.",
            },
            {
              title: "Text editor",
              description: "Markdown note with checklist, tags, and the formatting toolbar.",
            },
            {
              title: "Find in note",
              description: "Ctrl+F highlights matches and moves between them inside the open note.",
            },
            {
              title: "Global search",
              description: "Command Palette finds notes and folders by title, tags, and content.",
            },
            {
              title: "Focus mode",
              description: "Distraction-free writing — chrome gone, text in the center.",
            },
            {
              title: "Tags in the sidebar",
              description: "Filter the library by tag without leaving the editor.",
            },
            {
              title: "Unlock vault",
              description: "Master password gate when opening a protected note.",
            },
            {
              title: "Manage tags",
              description: "Rename or delete tags across notes from one place.",
            },
            {
              title: "Change vault password",
              description: "Preferences can rotate the master password and rewrite protected notes.",
            },
            {
              title: "Local backup",
              description: "Automatic backup on disk, restore, and readable files — no cloud notes API.",
            },
            {
              title: "How it works",
              description: "Official site: files stay on the computer, local organization, no required account.",
            },
            {
              title: "Features",
              description: "Official site: editor, search, focus mode, tags, vault, and offline use.",
            },
            {
              title: "Security",
              description: "Official site: encryption at rest, master password, and password change.",
            },
            {
              title: "App page",
              description: "Dedicated product page with the library and editor screenshot.",
            },
            {
              title: "Screenshot lightbox",
              description: "App page lightbox for inspecting a product screenshot.",
            },
            {
              title: "Site hero",
              description: "Official homepage hero with the editor demo video in the app mockup.",
            },
            {
              title: "Features page",
              description: "Official /funcionalidades/ page with real app screens and site captures.",
            },
          ],
        },
      ],
    },
    projects: {
      heading: "A small selection of",
      highlight: "recent projects",
      checkLiveSite: "View project",
      viewAll: "View all projects",
      items: [
        {
          title: "Voxa – Career Development and Guidance Platform",
          des: "Digital platform for self-awareness and career guidance, with assessments, tests and AI-powered interview simulation.",
          fullDes: `I worked as a Front-end Developer on Voxa, a digital platform focused on helping people understand themselves better professionally and make more assertive career decisions.

The project brings together different assessments and interactive experiences, such as career moment tests, professional goal definition, problem-solving assessments, person–company fit mapping and leadership potential analysis. One of the platform's main differentiators is interview simulation with an AI-powered interactive chat that analyzes answers and generates results in real time.

On the front end, I built interactive, responsive, user-centered interfaces, ensuring clarity in presenting tests and smooth navigation across complex steps. I worked hands-on with dynamic flows and varied UI states, keeping data display consistent and personalized outcomes reliable.

I actively contributed to product evolution alongside product, UX and engineering teams, supporting technical decisions and continuous improvements. The project demanded strong attention to usability, accessibility and performance, especially for long, interactive journeys.`,
          practicalApplication:
            "Development of interfaces for dynamic assessment flows, including AI-powered interview simulation, real-time result processing and personalized data presentation for users.",
          impact:
            "Direct contribution to the user experience on a career-focused platform, ensuring clarity, flow and reliability in critical interactions such as assessments and interview simulations.",
          media: [
            { title: "Homepage", description: "Landing page of the Voxa platform, presenting the professional self-awareness journey, with access to career tests, job discovery and selection process simulation, in a modern, UX-focused layout." },
            { title: "Tests and Results", description: "Overview of the platform's main tests (Career Moment, Solu, Fit Mapping and Volt), with consolidated results and insights on professional profile and potential." },
            { title: "Solu Assessment", description: "Solu assessment interface, one of the platform's core evaluations for professional profile and problem-solving style." },
            { title: "Interview Simulation", description: "Demo of the interview simulation with AI-based interactive chat, evaluating user answers and generating feedback for professional development." },
          ],
        },
        {
          title: "Fotocord – Printed Photo Book App with Integrated Checkout",
          des: "App to create a photo book on your phone and receive it printed at home, with automatic page layout, integrated payments and an operations backoffice.",
          fullDes: `Fotocord lets people create a photo book on their phone and receive it printed at home. The customer picks the photos, the system lays out the album, the customer reviews the preview, pays and the book goes to print and shipping.

The system has four parts: a React Native (Expo) app, a central NestJS API with PostgreSQL and Prisma, a Next.js backoffice for operations, and a Python service (FastAPI, Celery and Redis) that processes images and lays out the pages. I worked as a Full Stack Developer across all four.

My main focus was payments: I integrated credit card, PIX, boleto and recurring subscriptions with the partner bank, from the API to the app screens. The bank returns encrypted responses, so I wrote the decryption layer, card tokenization, customer caching and the first version of the webhook, plus charge expiration and coupon rules inside the payment flow.

On identity and data protection, I implemented authentication and user roles with Keycloak, email verification by code and password recovery. I also encrypted CPF/CNPJ in PostgreSQL with pgcrypto (AES-256), using a hash for lookup and masked display, and removed the plain-text column.

In the app I built the checkout (order summary, address, payment method, PIX, boleto and card screens, and charge error handling) along with orders, "My plan", the notification center and push. I set up the backoffice foundation (login, protected routes, session and orders) and the coupon module.

I also expanded the page layout algorithm: I measured where photos were being cropped, built a small row-and-column layout engine and added 53 new grids. On a 250-photo test album, the book went from 100 to 72 pages, average crop dropped from 2.3% to 0.3%, and photos cropped by more than 10% went from 20 to 1. Finally, I implemented purchase-funnel tracking with GA4, with a local queue that records each purchase exactly once, even when PIX or boleto is paid outside the app.`,
          practicalApplication:
            "Full stack delivery across app, API, backoffice and image processing: card, PIX, boleto and subscription payments with encrypted responses and webhooks, Keycloak authentication, encryption of personal documents in the database, mobile checkout and 53 new page layout grids.",
          impact:
            "In a 250-photo test album, the new grids reduced the book from 100 to 72 pages (28% fewer) and photos with significant cropping from 20 to 1. On the purchase side, payment, identity and checkout became one consistent flow from order to confirmation. Layout figures come from simulations, not production measurements.",
          media: [
            { title: "User registration flow", description: "Full in-app account creation flow, including data entry steps and initial user validation." },
            { title: "Email verification", description: "Account confirmation screen with a code sent by email, validating the user and securing access to the platform." },
            { title: "Notification center", description: "Screen listing system notifications such as account created, payment completed and albums created, keeping the user informed in real time." },
            { title: "Subscription management", description: "View and manage an active subscription, integrated with recurring payments." },
            { title: "Saved cards", description: "Manage previously saved cards for secure reuse at checkout." },
            { title: "Add card", description: "Full flow to enter credit card details, integrated with the payment gateway including validation and tokenization." },
            { title: "PIX payment", description: "PIX charge screen with QR code and instructions for immediate payment." },
            { title: "Full checkout flow", description: "End-to-end payment demo (mocked): method selection, order summary and transaction states such as waiting, success, error and expired for PIX and boleto." },
          ],
        },
        {
          title: "DR Insights — Data Intelligence and Analytics Platform",
          des: "Insights and data analytics platform for companies, integrating multiple social media APIs for analysis of posts, texts, documents and startup data.",
          fullDes: `I worked as a Front-End Developer on a data insights and analytics platform for companies, integrating multiple social media APIs to analyze posts, texts, documents and startup data.

The solution generates strategic insights through relational charts, pivot tables and interactive visualizations.

I was responsible for developing responsive and scalable interfaces, with a focus on usability, performance and user experience. In collaboration with other developers and the UX team, I participated in daily meetings and technical decisions for the continuous evolution of the product.

One of the highlights was the implementation of an interactive map that displays and marks company locations, enabling intuitive exploration of geographic data and expanding the visual analysis of insights presented on the platform.`,
          media: [
            { title: "Interactive Company Map", description: "Interactive map that displays and marks companies geographically based on dynamic filters, enabling visual exploration of data, regional analysis and identification of market patterns in an intuitive and responsive way." },
            { title: "Intelligent Term Search", description: "Intelligent search interface that allows analysis of terms across multiple market APIs, consolidating data from social networks and external sources to generate strategic insights, trends and relevant opportunities for companies." },
            { title: "Text and Document Analysis", description: "Advanced text and document analysis module, responsible for processing large volumes of information and transforming unstructured data into actionable insights, supporting strategic decisions and market analysis." },
            { title: "Homepage", description: "Platform homepage where the user searches for terms, themes or strategic topics. The feature consolidates data from multiple social networks and digital sources, returning an overview with charts, related topics and relevant indicators, facilitating trend analysis and data-driven decision making." },
          ],
        },
        {
          title: "B2BHotel – SaaS Platform for Hotel Service Management and Intermediation",
          des: "B2B SaaS platform for operational and financial management in the hotel sector, connecting hotels, providers and administration.",
          fullDes: `The B2B SaaS platform focuses on intermediation and management of services in the hotel sector, connecting hotels, providers and administrative staff in one centralized digital ecosystem.

I started as a Front-End developer and later worked as Full Stack, contributing both to the interface and to business rules and backend integrations.

The platform is organized around three main profiles: Provider—with full onboarding, automated résumé generation and a personalized calendar; Hotel—with an operational panel for creating and tracking services; and Admin—handling financial management, payment processing and operational control.

The solution was built with a Full Stack architecture using React, Next.js, Spring Boot and PostgreSQL, hosted on AWS. It centralizes operational and financial rules, including permission controls, report generation and integration with Banco Inter for payment automation.

The project involved challenges such as multi-profile access control, complex operational flows, banking integrations and consistency across financial processes.`,
          practicalApplication:
            "Full stack development of a multi-profile SaaS platform, including business rules, banking API integration and automated reporting and financial workflows.",
          impact:
            "Direct contribution to structuring a production solution that centralizes hotel-sector operations and financial processes, improving operational efficiency and platform control.",
          media: [
            { title: "Hotel Dashboard – Operational View", description: "Dashboard with a consolidated view of hotel operations, showing indicators and status for hiring processes, hires and activities." },
            { title: "Vacancy Management – Operational Control", description: "Vacancy management UI with advanced filters for organizing and tracking all published opportunities." },
            { title: "Provider Dashboard – Opportunities", description: "Provider home screen with personalized vacancy listings based on filters and location, prioritizing relevance." },
            { title: "Provider Calendar – Calendar", description: "Custom calendar for commitments, hiring processes and provider availability." },
          ],
        },
        {
          title: "Mais Nítido – Mentoring SaaS for Communities and Companies",
          des: "Professional mentoring SaaS that connects mentees and mentors inside communities, with scheduling, video calls, reviews, credits and HR analytics.",
          fullDes: `Mais Nítido is a professional mentoring SaaS for communities and companies. It connects people looking for growth with mentors from their own community and handles the whole journey: search, scheduling, video call, two-way review and session payment. HR and admins get indicators on usage and on what the community is asking for.

The platform is built on Bubble, with 77 backend workflows, 42 data types and integrations with Asaas (card and PIX payments), Whereby (video rooms and transcription), Google Calendar, SendGrid and Microsoft Clarity. There are four profiles: mentee, mentor, HR (always tied to a single community) and Admin, the only global role.

I work as the technical lead for Cognitiva Brasil on this product, owning auditing, architecture, implementation, data migration, security, documentation and deployment. Everything is built in the test environment first and only goes to production after client approval, with a savepoint before every structural change. Every week I send a non-technical report and run a meeting with screenshots and clickable prototypes.

Recent deliveries include group mentoring sessions with invite links, two-way reviews with locked scores, per-session pricing set by each mentor, a new payout flow for mentors with invoice and status tracking, and tracking of mentoring demand with no matching mentor. The most delicate work was migrating the knowledge taxonomy to a per-community model in production, and hardening privacy and the payment webhook in an app already in use, without breaking the HR and Admin screens.`,
          practicalApplication:
            "Full technical ownership of a production Bubble platform: per-community taxonomy migrated automatically with a run-once lock and per-record backup, privacy rules on cards, payments and memberships, a payment webhook that credits only once and only when the amount matches the server-side price, and new features for mentees, mentors, HR and Admin.",
          impact:
            "The taxonomy migration ran in production across hundreds of community memberships with no failures and no manual intervention. Sensitive data stopped leaking in exports and API configuration, and the client gained a predictable delivery rhythm, with 12 major deliveries in about two months.",
          media: [
            { title: "Sign-up with profile choice", description: "The person chooses whether they will receive or offer mentoring and enters the community code. Every account is tied to a community from the start, so each company only sees its own people." },
            { title: "Mentor search", description: "Mentees search for mentors in their community by name or by knowledge area. Next to it is Direct Connection, the smart match that suggests mentors based on the need described." },
            { title: "Mentor profile", description: "Background, headline, social links, areas of expertise with proficiency level, interests and behavioral profile. Email, phone and birth date are visible only to the person and to the community administration." },
            { title: "Upcoming and group sessions", description: "Mentees follow their scheduled sessions. In group sessions they invite up to 10 people from the community and share an invite link that expires in 48 hours." },
            { title: "Two-way reviews", description: "After the session, mentee and mentor review each other with a score and a comment. Once submitted, the score no longer changes, which keeps each mentor's average reliable." },
            { title: "Mentor sessions", description: "Mentors see their upcoming sessions, with each mentee's behavioral profile, and can cancel when needed." },
            { title: "Mentor wallet", description: "Shows the balance, credits received and credits already withdrawn. Payouts are requested per session, with an invoice and status tracking until payment." },
            { title: "Participant management (HR)", description: "HR tracks every participant in the community: role, job title, sign-up status and number of sessions. The list can be filtered, edited and exported as CSV." },
            { title: "Community analytics (HR)", description: "Scheduled and completed sessions, mentors, new and total mentees, most common knowledge areas, engagement rankings and the overall review average." },
            { title: "Completed sessions", description: "History of completed sessions, with a period filter and a shortcut to each session's reviews." },
            { title: "Admin area", description: "The global view of the platform: communities, mentors, demand, taxonomy, credits, payments and the video call center, opened per community." },
            { title: "Screen tour", description: "Short walkthrough of the portfolio screens, from sign-up to the admin call center." },
            { title: "Cognitiva Brasil", description: "Official site of Cognitiva Brasil, the company behind this product." },
          ],
        },
      ],
    },
    certifications: {
      heading: "My",
      highlight: "certifications",
      filterAll: "All",
      searchPlaceholder: "Search certifications...",
      inProgress: "In progress",
      viewAll: "View all certifications",
      viewDetails: "View details",
      pageBack: "Back to portfolio",
      backToCertifications: "Back to certifications",
      notFound: "Certification not found.",
      period: "Period",
      year: "Year",
      hoursLabel: "Duration",
      topicsLabel: "Key topics",
      practicalApplicationLabel: "Practical application",
      impactLabel: "Impact",
      skillsLabel: "Skills",
      categoryLabel: "Category",
      issuerLabel: "Issuer",
      credentialLabel: "Credential",
      verifyCredential: "Verify credential",
      categoryLabels: {
        Frontend: "Frontend",
        Backend: "Backend",
        Fundamentos: "Fundamentals",
        Liderança: "Leadership",
        "Metodologias Ágeis": "Agile Methodologies",
        Idiomas: "Languages",
        Comunicação: "Communication",
        "Banco de Dados": "Databases",
        APIs: "APIs",
        "Inteligência Artificial": "Artificial Intelligence",
        Dados: "Data",
      },
      items: [
        { title: "Next.js and React", description: "Complete training in React and Next.js with practical application in real projects, covering hybrid rendering, routing, API integration and Node.js fundamentals for building full stack applications.", issuer: "Udemy", skills: ["React", "Next.js", "Node.js", "HTML", "CSS"], practicalApplication: "Application of concepts in the development of modern applications using React, Next.js and REST APIs.", impact: "Improved organization of front-end applications, page load optimization and better structuring of web projects." },
        { title: "React from Zero to Mastery (Hooks, Router, API, Projects)", description: "In-depth React course focusing on Hooks, React Router, API consumption and practical project development. Emphasis on component architecture, state management and best practices.", issuer: "Udemy", skills: ["React", "Node.js", "HTML", "CSS"], practicalApplication: "Application of concepts to create modular and reusable interfaces in React applications.", impact: "Increased component reuse and improved maintainability of front-end applications." },
        { title: "Computing: Fundamentals", description: "Introductory course on computing fundamentals, programming logic, structural concepts of computer systems and essential theoretical foundations for software development.", issuer: "IFSUL - Federal Institute Sul-rio-grandense", skills: ["Programming Logic", "Computer Architecture", "Algorithms"], practicalApplication: "Theoretical foundation applied to algorithm development and structured problem solving in software projects.", impact: "Strengthened logical foundation for application development and better understanding of system structure." },
        { title: "Leadership in Team Management", description: "Training focused on developing leadership competencies, people management and team organization, with focus on productivity, strategic communication and goal alignment.", issuer: "Leonardo da Vinci University Center - Uniasselvi", skills: ["Team Management", "Communication", "Decision Making"], practicalApplication: "Application of concepts in organizing workflows and collaboration in development projects.", impact: "Improved communication and task organization in collaborative environments." },
        { title: "JavaScript", description: "Certification in fundamentals and practice of modern JavaScript, including DOM manipulation, data structures, advanced functions and building interactive web applications.", issuer: "freeCodeCamp", skills: ["JavaScript", "ES6+", "DOM Manipulation", "Data Structures", "Programming Logic"], practicalApplication: "Continuous use of JavaScript in building applications with React, Next.js and Node.js.", impact: "Improved organization of business logic and greater efficiency in data manipulation in web applications." },
        { title: "Scrum", description: "Training in Scrum methodology with focus on agile team organization, role definition, sprint planning and practical application of agile frameworks in software projects.", issuer: "Leonardo da Vinci University Center - Uniasselvi", skills: ["Scrum", "Agile Management", "Sprints", "Product Backlog"], practicalApplication: "Application of agile practices in planning and organizing software projects.", impact: "Improved task management and organization of the development workflow." },
        { title: "React Native: Creating Modern Mobile Applications", description: "React Native course offered by IFSUL (40 hours), held from March 3 to May 4, 2025. Practical approach to creating modern mobile applications for iOS and Android, focusing on components, navigation, state and API integration.", issuer: "IFSUL - Federal Institute Sul-rio-grandense", skills: ["React Native", "JavaScript", "Mobile", "iOS", "Android", "Expo"], practicalApplication: "Exploration of cross-platform mobile development using React Native and API integration.", impact: "Expanded capability to develop for iOS and Android mobile platforms." },
        { title: "English for Developers – A2 (CEFR)", description: "English certification for developers focusing on grammar, listening and reading comprehension, aligned to CEFR level A2.", issuer: "freeCodeCamp", skills: ["English", "Reading", "Listening", "Grammar", "Technical Communication"], practicalApplication: "Use of English for reading technical documentation, international courses and following global developer community content.", impact: "Greater autonomy to learn technologies, understand official documentation and engage with technical materials in English." },
        { title: "Databases: Relational Systems and Modeling", description: "Training in databases with a focus on relational modeling, normalization and efficient data structuring, ensuring integrity, consistency and support for scalable applications.", issuer: "IFRS - Federal Institute of Rio Grande do Sul", skills: ["SQL", "Data Modeling", "Relational Databases", "Database Design", "Normalization"], practicalApplication: "Application in modeling relational databases for APIs and web systems, ensuring data consistency and query efficiency.", impact: "Evolution in the ability to structure scalable and optimized databases, reducing integrity issues and improving application performance." },
        { title: "Node.js API Development and Backend Architecture", description: "Certification in modern API development with Node.js, covering RESTful architecture, building services with Express.js, database integration, and authentication and authorization implementation.", issuer: "Federal Institute of Rio Grande do Sul (IFRS)", skills: ["Node.js", "Express.js", "REST APIs", "Backend Development", "Authentication", "Authorization", "Database Integration"], practicalApplication: "Application in building scalable APIs, with route definition, database integration and implementation of secure access control.", impact: "Strengthening in building robust, well-structured backends, with focus on security, organization and API development best practices." },
        { title: "Artificial Intelligence I: Artificial Neural Networks", description: "Training in Artificial Intelligence focused on artificial neural networks, from foundational concepts to architectures such as Perceptron, Adaline and Multilayer Perceptron (MLP).", issuer: "Federal Institute of Education, Science and Technology of Triângulo Mineiro (IFTM)", skills: ["Artificial Intelligence", "Neural Networks", "Machine Learning", "Perceptron", "MLP"], practicalApplication: "Understanding and applying neural network concepts to computational problems, as a foundation for growth in machine learning and intelligent systems.", impact: "Expanded technical foundation in artificial intelligence, enabling understanding of learning algorithms and their applications in modern solutions." },
        { title: "Artificial Intelligence II: Advanced Neural Network Architectures", description: "Advanced training in Artificial Intelligence focused on modern neural network architectures, including convolutional networks, recurrent models such as LSTM, and techniques for imbalanced data and dimensionality reduction.", issuer: "Federal Institute of Education, Science and Technology of Triângulo Mineiro (IFTM)", skills: ["Neural Networks", "Deep Learning", "CNN", "LSTM", "Machine Learning", "Dimensionality Reduction"], practicalApplication: "Application of advanced neural network architectures in building intelligent solutions, including processing of complex and sequential data.", impact: "Deeper understanding of advanced machine learning models, expanding the ability to tackle real-world problems with complex data." },
        { title: "Introduction to Generative AI", description: "Introductory course on Generative Artificial Intelligence covering foundational concepts, how generative models work, practical applications and technologies used to build AI-based solutions.", issuer: "Google Cloud Skills Boost", skills: ["Generative AI", "Machine Learning", "Google Cloud"], practicalApplication: "Foundation to understand and apply generative AI solutions in products and workflows on Google Cloud.", impact: "Clear GenAI foundation to progress into MLOps and language-model-based solutions." },
        { title: "Machine Learning Operations (MLOps) for Generative AI", description: "Course focused on MLOps practices applied to the lifecycle of Generative AI solutions on Google Cloud, covering deploy, monitoring, governance and scalability of language models and AI applications.", issuer: "Google Cloud Skills Boost", skills: ["MLOps", "Generative AI", "Google Cloud"], practicalApplication: "Applying MLOps practices to deploy and operate generative AI solutions in the cloud.", impact: "Ability to structure more reliable production flows for GenAI applications." },
        { title: "Machine Learning Operations (MLOps) with Vertex AI: Model Evaluation", description: "Course focused on evaluating AI models within MLOps workflows, exploring metrics, evaluation strategies and model analysis using Google Cloud Vertex AI, with emphasis on reliability and optimization.", issuer: "Google Cloud Skills Boost", skills: ["MLOps", "Model Evaluation", "Google Cloud", "Vertex AI"], practicalApplication: "Using metrics and evaluation strategies in MLOps pipelines on Vertex AI.", impact: "Stronger technical criteria to validate and optimize models before and after deploy." },
        { title: "AI Foundations", description: "OpenAI Academy learning pathway on AI fundamentals, large language models and ChatGPT, with hands-on practice in clear instructions, context, output review and responsible AI use at work.", issuer: "OpenAI Academy", skills: ["AI and LLM fundamentals", "Prompt writing", "Context setting", "Output evaluation", "Responsible AI use"], practicalApplication: "Applying prompting, context and review habits to real everyday tasks with ChatGPT.", impact: "Practical foundation to use AI with more clarity, judgment and responsibility in work workflows." },
        { title: "Applied AI Foundations", description: "Intermediate OpenAI Academy pathway on applying AI to recurring work: breaking workflows into steps, identifying where AI helps, and building a practical plan to use AI throughout the process.", issuer: "OpenAI Academy", skills: ["AI workflows", "Process design", "Applied prompting", "Context setting", "Human review checkpoints"], practicalApplication: "Turning a real work task into a reusable flow with AI support and review checkpoints.", impact: "More consistent and structured AI use in day-to-day processes, with clearer judgment on where and how to apply it." },
        { title: "Complete Java: OOP, Spring Boot, JPA and Projects", description: "Complete training in Java and Object-Oriented Programming, covering syntax, OOP, UML, JDBC, JavaFX, Spring Boot, JPA/Hibernate, MySQL, MongoDB and market practices, with projects and exercises.", issuer: "Udemy", skills: ["Java", "Object-Oriented Programming", "Spring Boot", "JPA / Hibernate", "MySQL", "MongoDB", "JDBC", "Maven"], practicalApplication: "Foundation for Java backend development with Spring Boot, relational/NoSQL persistence and object-oriented solutions.", impact: "Stronger Java backend stack aligned with professional Spring and data-access practices." },
        { title: "Agents and Workflows", description: "Intermediate OpenAI Academy pathway on agents and structured workflows: providing context, defining outputs, setting boundaries, reviewing results, and improving workflows over time.", issuer: "OpenAI Academy", skills: ["AI agents", "Workflow design", "Context setting", "Output definition", "Human review"], practicalApplication: "Directing real tasks with agents by defining context, boundaries and human review checkpoints.", impact: "Ability to run more structured agentic AI workflows while keeping control and quality of the final result." },
      ],
    },
    experience: {
      heading: "My",
      highlight: "work experience",
      viewDetails: "View details",
      backToExperience: "Back to experience",
      notFound: "Experience not found.",
      aboutTitle: "About the role",
      worksTitle: "Work delivered",
      learnedTitle: "What I learned",
      outcomesTitle: "Positive outcomes",
      stackTitle: "Tech stack",
      relatedProjectsTitle: "Related projects",
      stackGroups: {
        frontend: "Front-end",
        backend: "Back-end & APIs",
        data: "Data",
        mobile: "Mobile",
        infra: "Infra & quality",
      },
      items: [
        {
          id: "cognitiva",
          title: "Full Stack Developer",
          company: "Cognitiva Brasil · TechForge",
          period: "12/2023 to Present",
          location: "Brazil",
          desc: "Full stack development in production with end-to-end ownership of APIs, data modeling, React and Next.js interfaces, and critical financial flows on a SaaS platform with 60k users.",
          summary:
            "At Cognitiva Brasil (TechForge) I work as a Full Stack Developer on digital products in production (web and mobile). I own demands from requirements to delivery: business rules, APIs, interfaces, and integrations. The work includes Java with Spring Boot, NestJS, React, Next.js, React Native, TypeScript, PostgreSQL, Keycloak, and agile practices with Scrum, code review, and Git.",
          works: [
            {
              title: "End-to-end product delivery",
              description:
                "Owned features from requirements and business rules through APIs, UIs, and integrations, with responsibility for the full delivery cycle.",
            },
            {
              title: "APIs and layered architecture",
              description:
                "Implemented Java and Spring Boot APIs with service layers, data modeling, and integration with PostgreSQL and external services.",
            },
            {
              title: "Web interfaces in production",
              description:
                "Built React, Next.js, and TypeScript interfaces on REST APIs, with state handling, error treatment, and stable UX.",
            },
            {
              title: "Financial and critical flows",
              description:
                "Contributed to payment flows, transactional states, and asynchronous operations in systems that require reliability.",
            },
            {
              title: "Portfolio products",
              description:
                "Shipped product work on Voxa, B2BHotel, DR Insights, and Fotocord for Cognitiva clients, and technical ownership of Mais Nítido.",
            },
          ],
          learned: [
            "Operating full stack in production with ownership of critical business rules",
            "Relational modeling and query performance on PostgreSQL for sensitive flows",
            "Layered API design with Spring Boot and consistent frontend contracts",
            "Delivery discipline with Scrum, code review, and Git on GitHub and GitLab",
          ],
          outcomes: [
            "Helped evolve a production SaaS with 60k users, with focus on stability and fewer failures",
            "Reduced ambiguity in critical flows through clearer states, error handling, and integrations",
            "Improved consistency between APIs, data models, and React or Next.js interfaces",
            "Raised delivery quality through code review and shared engineering practices",
          ],
        },
        {
          id: "ezap",
          title: "Front-End Developer Freelancer",
          company: "Ezap Comunicação Integrada para Empresas",
          period: "01/2025 to 03/2025",
          location: "Brazil",
          desc: "Built an onboarding and self-service system in React.js and Next.js with guided flows that simplified complex tasks for end users.",
          summary:
            "Freelance Front-End engagement for Ezap Comunicação Integrada para Empresas. I built an onboarding and self-service experience in React.js and Next.js, with guided flows, reusable components, and accessible UI aligned to business needs.",
          works: [
            {
              title: "Onboarding and self-service",
              description:
                "Developed guided flows that broke complex tasks into clear steps for the end user.",
            },
            {
              title: "Reusable UI and wizards",
              description:
                "Modeled reusable components and step-by-step wizards to reduce navigation friction.",
            },
            {
              title: "Requirements with stakeholders",
              description:
                "Gathered and refined requirements with stakeholders so deliveries matched business needs.",
            },
          ],
          learned: [
            "Designing progressive onboarding flows for non-technical users",
            "Structuring reusable React components and multi-step wizards",
            "Translating business requirements into a clear front-end experience",
          ],
          outcomes: [
            "Simplified complex tasks through guided self-service flows",
            "Reduced navigation friction with consistent step-by-step wizards",
            "Aligned front-end delivery with stakeholder priorities in a short engagement",
          ],
        },
      ],
    },
    principles: {
      heading: "Engineering",
      highlight: "principles",
      viewAll: "View all principles",
      pageBack: "Back to portfolio",
      categoryLabels: {
        Arquitetura: "Architecture",
        Backend: "Backend",
        Frontend: "Frontend",
        "Banco de Dados": "Database",
        DevOps: "DevOps",
        Segurança: "Security",
        Qualidade: "Quality",
      },
      items: [
        { title: "Clear Separation of Responsibilities", description: "Structuring the application with a clear division between layers (controller, service, repository), avoiding coupling and facilitating maintenance, testing and system evolution." },
        { title: "RESTful Architecture and Well-Defined Contracts", description: "Development of REST APIs with route standardization, versioning and consistent contracts, ensuring predictability in frontend-backend integration." },
        { title: "Role-Based Access Control", description: "Implementation of permission control by role on the backend, ensuring each user type has restricted access to allowed functionality." },
        { title: "Structured and Scalable Frontend", description: "Frontend organization with reusable componentization, separation of logic and presentation, and domain-oriented folder structure." },
        { title: "Consistent Data Persistence and Modeling", description: "Relational modeling with focus on integrity, normalization and query efficiency, using PostgreSQL as the main database." },
        { title: "Cloud Infrastructure and Deploy", description: "Application configuration and deploy in cloud environment, with separation of environments (staging/prod) and secure organization of variables and credentials." },
        { title: "Clean Code and Quality Standards", description: "Application of code writing best practices, clear naming, single-responsibility functions and test coverage to reduce technical debt." },
        { title: "Report Generation and Data Export", description: "Standardization of report generation in multiple formats (PDF, CSV, XLSX) with defined contracts and data reuse for operational consistency." },
        { title: "Performance and Query Optimization", description: "Use of appropriate indexes, avoiding N+1 and heavy queries, with monitoring of impact on response time and database load." },
      ],
    },
    approach: {
      heading: "My",
      highlight: "approach",
      cards: [
        {
          title: "Planning & Strategy",
          order: "Phase 1",
          des: "I start by understanding goals, users and technical needs to define the right direction from day one.",
        },
        {
          title: "Development & Collaboration",
          order: "Phase 2",
          des: "I build with focus on clean code, clear communication and constant progress updates throughout the process.",
        },
        {
          title: "Delivery & Evolution",
          order: "Phase 3",
          des: "I deliver scalable, production-ready solutions and continuously improve them based on real usage and feedback.",
        },
      ],
    },
    footer: {
      ctaTitle: "Ready to build something",
      ctaHighlight: "meaningful",
      ctaTitleEnd: "together?",
      ctaSubtext: "Let's connect and talk about how I can help bring your ideas to life.",
      button: "Let's get in touch",
      resumeTitle: "Resume",
      copyright: "Copyright © 2026 Lucas Pilati",
    },
    bento: {
      copyEmail: "Copy my email address",
      emailCopied: "Email is Copied!",
    },
    projectPage: {
      backToProjects: "Back to projects",
      aboutTitle: "About this project",
      techStack: "Tech stack",
      inPartnershipWith: "In partnership with",
      notFound: "Project not found.",
      practicalApplicationLabel: "Practical application",
      impactLabel: "Impact",
      stagingNoticeTitle: "Staging & demo content",
      stagingNoticeBody:
        "Images, videos and screens from staging or test, not production. Names, numbers and flows are fictional or anonymized examples for the portfolio; they do not represent real clients or identifiable data.",
      stagingNoticeTerm: "staging",
      stagingNoticeTermTooltip:
        "Pre-production environment used to validate changes before the final release.",
      stagingNoticeCompact:
        "Staging or test media, not production. No real client data.",
      pauseSlideshow: "Pause slideshow",
      playSlideshow: "Play slideshow",
    },
    projectsPage: {
      heading: "Projects",
      pageBack: "Back to portfolio",
      searchPlaceholder: "Search projects...",
      filterAll: "All",
      noResults: "No projects found.",
    },
  },
  pt: {
    nav: {
      about: "Sobre",
      brands: "Marcas",
      projects: "Projetos",
      certifications: "Certificações",
      principles: "Princípios",
      testimonials: "Depoimentos",
      contact: "Contato",
    },
    hero: {
      headline: "Transformando ideias em experiências digitais escaláveis",
      subtitle: "Olá! Sou Lucas Pilati, Desenvolvedor Full Stack baseado no Brasil.",
      cta: "Ver meu trabalho",
    },
    about: {
      title: "Sobre",
      highlight: "mim",
      short: [
        "Desenvolvedor Full Stack baseado no Brasil. Trabalho com React, Next.js e TypeScript para construir aplicações limpas e escaláveis.",
        "Foco em qualidade de front-end e integração com back-end, contribuindo com projetos que geram valor real para usuários e negócios.",
      ],
      paragraphs: [
        "Sou Lucas Pilati, Desenvolvedor Full Stack baseado no Brasil, apaixonado por criar experiências digitais limpas, acessíveis e de alta qualidade.",
        "Trabalho principalmente com React, Next.js e TypeScript, unindo bases sólidas de front-end a conhecimento de back-end para construir aplicações completas e confiáveis.",
        "Gosto de explorar novas tecnologias, melhorar a forma como produtos são construídos e contribuir com projetos que geram valor real para usuários e negócios.",
      ],
      imageAlt: "Lucas Pilati - Desenvolvedor Full Stack",
    },
    viewMode: {
      label: "Visualização:",
      recruiter: "Recrutador",
      technical: "Técnico",
    },
    grid: {
      items: [
        { title: "Mentalidade colaborativa com design, produto e engenharia.", description: "" },
        { title: "Muito flexível com fusos horários na comunicação", description: "" },
        { title: "Minha stack", description: "Sempre buscando evoluir" },
        { title: "Código limpo e escalável com foco em performance e usabilidade.", description: "" },
        { title: "Criando experiências digitais que unem usabilidade, performance e impacto.", description: "Por dentro" },
        { title: "Sempre aberto a novos desafios e projetos com impacto.", description: "" },
      ],
    },
    brands: {
      heading: "Marcas &",
      highlight: "Produtos",
      subtitle: "Produtos que eu crio e mantenho — marcas reais com plataformas ao vivo.",
      openSite: "Abrir site",
      viewDetails: "Ver detalhes",
      previewSoon: "Preview do app em breve",
      statusLive: "Ao vivo",
      statusBuilding: "Em construção",
      platformsLabel: "Plataformas",
      pillarsTitle: "Pilares do produto",
      aboutTitle: "Sobre o produto",
      techStack: "Stack técnico",
      backToBrands: "Voltar às marcas",
      notFound: "Marca não encontrada.",
      pauseSlideshow: "Pausar slideshow",
      playSlideshow: "Reproduzir slideshow",
      lockCover: "Mostrar só a capa",
      unlockCover: "Ver imagens do app",
      items: [
        {
          id: "freelago",
          brandName: "FreelaGoApp",
          tagline: "Freela e empresa. Um só app.",
          des: "Conecta empresas a freelancers para turnos e operações pontuais — com pagamento antecipado, regras claras e confiança no dia do serviço.",
          fullDes: `A FreelaGo conecta empresas a profissionais freelancers para turnos e operações pontuais — com pagamento antecipado, regras claras e confiança no dia do serviço. A empresa publica a vaga depois de pagar; o profissional candidata-se ou aceita um convite; no local, ambos confirmam presença; e, após o trabalho, o valor fica protegido por um período curto antes do saque. Se algo sai do previsto, há um canal de ocorrências e uma operação humana a acompanhar o processo.

Em resumo: contratação ágil, remuneração transparente e presença verificável — do anúncio ao pagamento, num só lugar. A taxa da plataforma fica do lado de quem contrata; o profissional recebe o valor anunciado por inteiro. Match, convites, agenda, chat, códigos de check-in/out, carteira com retenção temporária e saque via PIX organizam o ciclo completo — sem depender de grupos informais ou acordos soltos.`,
          desTechnical: "Marketplace full-stack de freelancers operacionais: empresas publicam turnos com pagamento antecipado, candidatos passam por onboarding/KYC e candidatam-se ou recebem convites, e um backoffice opera revisão, moderação, ocorrências e conciliação financeira.",
          fullDesTechnical: `FreelaGo é um marketplace full-stack de freelancers operacionais: empresas publicam turnos com pagamento antecipado, candidatos passam por onboarding/KYC e candidatam-se ou recebem convites, e um backoffice opera revisão, moderação, ocorrências e conciliação financeira.

Stack: API Java/Spring Boot 3, web Next.js 15 (BFF), app Expo/React Native, autenticação Keycloak (OIDC/JWT), realtime STOMP, pagamentos Asaas e deploy em Render. No dia do serviço, a presença é confirmada com códigos de check-in e check-out; a carteira usa retenção curta antes do saque PIX. A FreelaGo não atua como banco — orquestra estados enquanto o dinheiro passa pelo PSP. O núcleo contratação → presença → pagamento já roda de ponta a ponta; o próximo salto é faturamento completo para empresas e go-live pleno dos pagamentos em produção.`,
          pillars: [
            { title: "Pague para publicar", description: "Empresa paga na publicação; o profissional recebe 100% do valor anunciado." },
            { title: "Match e convites", description: "Candidatura, vagas salvas ou convites da empresa com regras claras de expiração." },
            { title: "Presença no local", description: "Códigos de check-in/out, regras de atraso e ocorrências quando algo falha." },
            { title: "Confiança e KYC", description: "Revisão de documentos, perfis verificados e suporte humano no backoffice." },
            { title: "Carteira e PIX", description: "Retenção temporária, saldo disponível e saque PIX para o prestador." },
            { title: "Web + apps nativas", description: "Mesmos fluxos principais no Next.js e no Expo para candidato e empresa." },
          ],
          media: [
            {
              title: "FreelaGoApp",
              description: "Capa da marca — freela e empresa, tudo no mesmo app.",
            },
            {
              title: "Passeio pelo produto",
              description: "Tour curto do site, do hero aos assistentes dentro da plataforma.",
            },
            {
              title: "Hero da homepage",
              description: "Homepage pública: contratar profissionais verificados ou cadastrar-se para trabalhar.",
            },
            {
              title: "Léo e Lia",
              description: "Os assistentes do produto e o formulário de contato no fim da homepage.",
            },
          ],
        },
        {
          id: "corenote",
          brandName: "CoreNote",
          tagline: "Cada nota, no lugar certo.",
          des: "App de notas para Windows: escrever, organizar, encontrar e proteger notas no próprio computador, sem conta obrigatória.",
          fullDes: `O CoreNote nasceu de um problema concreto: a maior parte dos apps de notas empurra conta, sincronização e servidor como caminho padrão, mesmo quando a pessoa só quer escrever com foco, ter os arquivos sob controle e proteger o que é sensível. O CoreNote é um app de notas para Windows. As notas ficam no computador, e o uso do dia a dia não exige conta nem internet.

A pessoa cria e edita notas em Markdown ou texto puro. O editor salva sozinho, aceita atalhos conhecidos e cobre títulos, formatação, listas, checklists, imagens e links com prévia. A organização fica na biblioteca: pastas, etiquetas, notas fixadas, arquivo e lixeira, com opção de restaurar ou apagar de vez.

A busca acompanha o teclado. A busca global encontra notas por título, etiqueta ou conteúdo. Dentro da nota aberta, a busca destaca o trecho. O modo foco tira a barra lateral e deixa o texto no centro, para escrever sem distração.

O cofre protege o que é sensível. A nota protegida pede a senha ao abrir, e o cofre trava sozinho depois de um tempo sem uso, sem fechar o aplicativo. Em Preferências, a pessoa pode fazer backup, exportar notas legíveis e importar arquivos de texto. Também existe uma pasta local que espelha as notas no Explorer. Se essa pasta for o OneDrive ou o Dropbox, quem replica é o próprio serviço. O CoreNote não cria conta na nuvem e não envia o texto das notas.

Em resumo: escrever, organizar, encontrar e proteger notas no próprio PC. O site oficial apresenta o produto e entrega o instalador para Windows. As notas continuam no computador de quem usa.`,
          desTechnical: "App de notas para Windows: escrever, organizar, encontrar e proteger notas no próprio computador, sem conta obrigatória.",
          fullDesTechnical: `O CoreNote nasceu de um problema concreto: a maior parte dos apps de notas empurra conta, sincronização e servidor como caminho padrão, mesmo quando a pessoa só quer escrever com foco, ter os arquivos sob controle e proteger o que é sensível. O CoreNote é um app de notas para Windows. As notas ficam no computador, e o uso do dia a dia não exige conta nem internet.

A pessoa cria e edita notas em Markdown ou texto puro. O editor salva sozinho, aceita atalhos conhecidos e cobre títulos, formatação, listas, checklists, imagens e links com prévia. A organização fica na biblioteca: pastas, etiquetas, notas fixadas, arquivo e lixeira, com opção de restaurar ou apagar de vez.

A busca acompanha o teclado. A busca global encontra notas por título, etiqueta ou conteúdo. Dentro da nota aberta, a busca destaca o trecho. O modo foco tira a barra lateral e deixa o texto no centro, para escrever sem distração.

O cofre protege o que é sensível. A nota protegida pede a senha ao abrir, e o cofre trava sozinho depois de um tempo sem uso, sem fechar o aplicativo. Em Preferências, a pessoa pode fazer backup, exportar notas legíveis e importar arquivos de texto. Também existe uma pasta local que espelha as notas no Explorer. Se essa pasta for o OneDrive ou o Dropbox, quem replica é o próprio serviço. O CoreNote não cria conta na nuvem e não envia o texto das notas.

Em resumo: escrever, organizar, encontrar e proteger notas no próprio PC. O site oficial apresenta o produto e entrega o instalador para Windows. As notas continuam no computador de quem usa.`,
          pillars: [
            { title: "Editor", description: "Escrever e editar notas no computador, com salvamento automático." },
            { title: "Biblioteca", description: "Organizar as notas no próprio PC." },
            { title: "Busca", description: "Busca global na biblioteca e busca dentro da nota aberta." },
            { title: "Modo foco", description: "Escrever com a interface reduzida e o texto no centro." },
            { title: "Etiquetas", description: "Marcar e filtrar notas por etiqueta." },
            { title: "Cofre", description: "Proteger notas sensíveis com senha." },
          ],
          media: [
            {
              title: "CoreNote",
              description: "Capa da marca — cada nota, no lugar certo.",
            },
            {
              title: "Abrir, editar e buscar",
              description: "Demo no desktop: abrir notas, editar o texto e buscar na biblioteca.",
            },
            {
              title: "Site oficial",
              description: "Passeio em corenotedesk.com.br: homepage com vídeos de demonstração em cada aba do mockup, funcionalidades, galeria do app e download.",
            },
            {
              title: "Biblioteca e editor",
              description: "Pastas, etiquetas e a nota aberta na mesma janela.",
            },
            {
              title: "Editor de texto",
              description: "Nota em Markdown com checklist, tags e barra de formatação.",
            },
            {
              title: "Busca na nota",
              description: "Ctrl+F destaca as ocorrências e avança entre elas na nota aberta.",
            },
            {
              title: "Busca global",
              description: "A Command Palette encontra notas e pastas por título, tags e conteúdo.",
            },
            {
              title: "Modo foco",
              description: "Escrita sem distração — chrome fora, texto no centro.",
            },
            {
              title: "Etiquetas na barra lateral",
              description: "Filtrar a biblioteca por tag sem sair do editor.",
            },
            {
              title: "Desbloquear cofre",
              description: "Senha mestra ao abrir uma nota protegida.",
            },
            {
              title: "Gerenciar tags",
              description: "Renomear ou excluir tags em todas as notas.",
            },
            {
              title: "Trocar senha do cofre",
              description: "Preferências permitem trocar a senha mestra e regravar as notas protegidas.",
            },
            {
              title: "Backup local",
              description: "Backup automático no disco, restauração e arquivos legíveis — sem API de notas na nuvem.",
            },
            {
              title: "Como funciona",
              description: "Site oficial: arquivos no computador, organização local e sem conta obrigatória.",
            },
            {
              title: "Recursos",
              description: "Site oficial: editor, busca, modo foco, etiquetas, cofre e uso offline.",
            },
            {
              title: "Segurança",
              description: "Site oficial: criptografia em repouso, senha mestra e troca de senha.",
            },
            {
              title: "Página do app",
              description: "Página dedicada com o print da biblioteca e do editor.",
            },
            {
              title: "Lightbox do print",
              description: "Lightbox da página do app para inspecionar um print do produto.",
            },
            {
              title: "Hero do site",
              description: "Hero da homepage oficial com o vídeo de demonstração do editor no mockup do app.",
            },
            {
              title: "Página de funcionalidades",
              description: "Página oficial /funcionalidades/ com as telas reais do app e prints do site.",
            },
          ],
        },
      ],
    },
    projects: {
      heading: "Uma pequena seleção de",
      highlight: "projetos recentes",
      checkLiveSite: "Ver projeto",
      viewAll: "Ver mais projetos",
      items: [
        {
          title: "Voxa – Plataforma de Desenvolvimento e Orientação de Carreira",
          des: "Plataforma digital de autoconhecimento e orientação de carreira, com testes, avaliações e simulação de entrevistas com IA.",
          fullDes: `Atuação como Desenvolvedor Front-end no desenvolvimento do Voxa, uma plataforma digital focada em ajudar pessoas a se conhecerem melhor profissionalmente e tomarem decisões mais assertivas sobre sua carreira.
        
        O projeto reúne diferentes avaliações e experiências interativas, como testes de momento de carreira, definição de objetivos profissionais, avaliações de resolução de problemas, mapeamento de compatibilidade pessoa–empresa e análise de potencial de liderança. Um dos principais diferenciais da plataforma é a simulação de entrevistas com chat interativo baseado em IA, responsável por analisar respostas e gerar resultados em tempo real.
        
        No front-end, atuei na construção de interfaces interativas, responsivas e orientadas à experiência do usuário, garantindo clareza na apresentação dos testes e fluidez na navegação entre etapas complexas. Trabalhei diretamente com fluxos dinâmicos e estados variados, assegurando consistência na exibição de dados e resultados personalizados.
        
        Participei ativamente da evolução do produto em colaboração com equipes de produto, UX e desenvolvimento, contribuindo para decisões técnicas e melhorias contínuas na plataforma. O projeto exigiu atenção especial à usabilidade, acessibilidade e performance, principalmente na construção de jornadas longas e interativas.`,
        
          practicalApplication:
            "Desenvolvimento de interfaces complexas para fluxos dinâmicos de avaliação, incluindo simulação de entrevistas com IA, processamento de resultados em tempo real e exibição de dados personalizados ao usuário.",
        
          impact:
            "Contribuição direta na experiência do usuário em uma plataforma centrada em decisões de carreira, garantindo clareza, fluidez e confiabilidade em interações críticas como testes e simulações de entrevista.",
        
          media: [
            { title: "Homepage", description: "Tela inicial da plataforma Voxa, apresentando a jornada de autoconhecimento profissional, com acesso aos testes de carreira, descoberta de vagas e simulação de processos seletivos, em um layout moderno e focado em UX." },
            { title: "Testes e Resultados", description: "Visão geral dos principais testes da plataforma (Momento de Carreira, Solu, Mapeamento de Compatibilidade e Volt), com consolidação de resultados e insights sobre perfil profissional e potencial." },
            { title: "Avaliação Solu", description: "Interface da avaliação Solu, uma das principais avaliações da plataforma para perfil profissional e estilo de resolução de problemas." },
            { title: "Simulação de Entrevista", description: "Demonstração da simulação de entrevista com chat interativo baseado em IA, avaliando respostas do usuário e gerando feedbacks para desenvolvimento profissional." },
          ],
        },
          {
            title: "Fotocord – App de Fotolivros Impressos com Checkout Integrado",
            des: "App para criar um fotolivro no celular e recebê-lo impresso em casa, com diagramação automática, pagamentos integrados e backoffice de operação.",
            fullDes: `O Fotocord permite criar um fotolivro no celular e recebê-lo impresso em casa. O cliente escolhe as fotos, o sistema diagrama o álbum, ele revisa a prévia, paga e o livro segue para a gráfica e a entrega.

O sistema tem quatro partes: o app em React Native (Expo), a API central em NestJS com PostgreSQL e Prisma, o backoffice de operação em Next.js e um serviço em Python (FastAPI, Celery e Redis) que processa as imagens e monta as páginas. Atuei como Desenvolvedor Full Stack nas quatro.

Meu principal foco foi pagamentos: integrei cartão, PIX, boleto e assinatura recorrente com o banco parceiro, da API até as telas do app. O banco devolve respostas cifradas, então escrevi a camada de decifragem, a tokenização de cartão, o cache de clientes e a primeira versão do webhook, além da expiração de cobrança e das regras de cupom dentro do pagamento.

Em identidade e proteção de dados, implementei a autenticação e os papéis de usuário com Keycloak, a verificação de e-mail por código e a recuperação de senha. Também passei a guardar CPF/CNPJ cifrado no PostgreSQL com pgcrypto (AES-256), com hash para busca e exibição mascarada, e removi a coluna em texto puro.

No app, construí o checkout (resumo do pedido, endereço, escolha de pagamento, telas de PIX, boleto e cartão e tratamento de erro de cobrança), além de pedidos, "Meu plano", central de notificações e push. No backoffice, montei a base (login, proteção de rotas, sessão e pedidos) e o módulo de cupons.

Também ampliei o algoritmo de diagramação: medi onde as fotos eram cortadas, criei um mini motor de layout por linhas e colunas e adicionei 53 grids novos. Em um álbum de teste com 250 fotos, o livro passou de 100 para 72 páginas, o corte médio caiu de 2,3% para 0,3% e as fotos com corte acima de 10% foram de 20 para 1. Por fim, implementei a medição do funil de compra com GA4, com uma fila local que registra cada compra uma única vez, mesmo quando o PIX ou o boleto é pago fora do app.`,
        
            practicalApplication:
              "Atuação full stack em app, API, backoffice e processamento de imagem: pagamentos por cartão, PIX, boleto e assinatura com respostas cifradas e webhooks, autenticação com Keycloak, criptografia de documentos no banco, checkout mobile e 53 grids novos de diagramação.",
        
            impact:
              "Em um álbum de teste com 250 fotos, os grids novos reduziram o livro de 100 para 72 páginas (28% a menos) e as fotos com corte relevante de 20 para 1. Na compra, pagamento, identidade e checkout passaram a formar um fluxo único e consistente, do pedido à confirmação. Os números de diagramação vêm de simulação, não de medições em produção.",
        
            media: [
              {
                title: "Fluxo de Cadastro do Usuário",
                description: "Demonstração do processo completo de criação de conta no aplicativo, incluindo etapas de entrada de dados e validação inicial do usuário."
              },
              {
                title: "Verificação de Email",
                description: "Tela de confirmação de conta via código enviado por email, garantindo validação do usuário e segurança no acesso à plataforma."
              },
              {
                title: "Central de Notificações",
                description: "Tela que apresenta notificações do sistema, incluindo eventos como conta criada, pagamento realizado e criação de álbuns, integrando comunicação em tempo real com o usuário."
              },
              {
                title: "Gestão de Assinatura",
                description: "Interface de visualização e gerenciamento de assinatura ativa, integrada ao sistema de pagamentos recorrentes."
              },
              {
                title: "Cartões Salvos",
                description: "Tela de gerenciamento de cartões previamente cadastrados, permitindo reutilização segura de métodos de pagamento."
              },
              {
                title: "Cadastro de Cartão",
                description: "Fluxo completo de inserção de dados de cartão de crédito, integrado ao gateway de pagamento com validação e tokenização."
              },
              {
                title: "Pagamento via PIX",
                description: "Tela de geração de cobrança via PIX, com exibição de QR Code e instruções para pagamento imediato."
              },
              {
                title: "Fluxo Completo de Checkout",
                description: "Demonstração do fluxo completo de pagamento (mockado), incluindo escolha de método, resumo do pedido e estados de transação como aguardando, sucesso, erro e expirado para PIX e boleto."
              }
            ]
          },
        {
          title: "DR Insights — Plataforma de Inteligência e Análise de Dados",
          des: "Plataforma de insights e análise de dados para empresas, integrando múltiplas APIs de redes sociais para análise de posts, textos, documentos e dados de startups.",
          fullDes: `Atuei como Desenvolvedor Front-End em uma plataforma de insights e análise de dados para empresas, integrando múltiplas APIs de redes sociais para análise de posts, textos, documentos e dados de startups.

A solução gera insights estratégicos por meio de gráficos relacionais, tabelas dinâmicas e visualizações interativas.

Fui responsável pelo desenvolvimento de interfaces responsivas e escaláveis, com foco em usabilidade, performance e experiência do usuário. Em colaboração com outros desenvolvedores e o time de UX, participei de reuniões diárias e decisões técnicas para evolução contínua do produto.

Um dos destaques do projeto foi a implementação de um mapa interativo, que exibe e marca a localização das empresas, permitindo a exploração intuitiva de dados geográficos e ampliando a análise visual dos insights apresentados na plataforma.`,
          media: [
            { title: "Mapa Interativo de Empresas", description: "Mapa interativo que exibe e marca empresas geograficamente a partir de filtros dinâmicos, permitindo a exploração visual de dados, análise regional e identificação de padrões de mercado de forma intuitiva e responsiva." },
            { title: "Busca Inteligente de Termos", description: "Interface de busca inteligente que permite a análise de termos em múltiplas APIs de mercado, consolidando dados de redes sociais e fontes externas para gerar insights estratégicos, tendências e oportunidades relevantes para empresas." },
            { title: "Análise de Textos e Documentos", description: "Módulo de análise avançada de textos e documentos, responsável por processar grandes volumes de informação e transformar dados não estruturados em insights acionáveis, apoiando decisões estratégicas e análises de mercado." },
            { title: "Página Inicial", description: "Página inicial da plataforma onde o usuário realiza pesquisas por termos, temas ou assuntos estratégicos. O recurso consolida dados de múltiplas redes sociais e fontes digitais, retornando uma visão geral com gráficos, tópicos relacionados e indicadores relevantes, facilitando a análise de tendências e a tomada de decisões baseada em dados." },
          ],
        },
        {
          title: "B2BHotel – Plataforma SaaS de Gestão e Intermediação de Serviços para Hotéis",
          des: "Plataforma SaaS B2B para gestão operacional e financeira no setor hoteleiro, conectando hotéis, prestadores e administração.",
          fullDes: `Plataforma SaaS B2B voltada para intermediação e gestão de serviços no setor hoteleiro, conectando hotéis, prestadores e equipe administrativa em um ecossistema digital centralizado.
        
        Atuei inicialmente como desenvolvedor Front-End e posteriormente como Full Stack, contribuindo tanto na construção da interface quanto na implementação de regras de negócio e integrações no backend.
        
        A plataforma é estruturada em três perfis principais: Prestador, com onboarding completo, geração automatizada de currículo e agenda personalizada; Hotel, com painel operacional para criação e acompanhamento de serviços; e Admin, responsável pela gestão financeira, processamento de pagamentos e controle da operação.
        
        A solução foi desenvolvida com arquitetura Full Stack utilizando React, Next.js, Spring Boot e PostgreSQL, hospedada em ambiente AWS. O sistema centraliza regras operacionais e financeiras, incluindo controle de permissões, geração de relatórios e integração com o Banco Inter para automação de pagamentos.
        
        O projeto envolveu desafios como controle de múltiplos perfis, organização de fluxos operacionais complexos, integração com serviços bancários e garantia de consistência em processos financeiros.`,
        
          practicalApplication:
            "Desenvolvimento full stack de uma plataforma SaaS com múltiplos perfis de usuário, incluindo implementação de regras de negócio, integração com APIs bancárias e geração automatizada de relatórios e processos financeiros.",
        
          impact:
            "Contribuição direta na estruturação de uma solução em produção, centralizando operações e processos financeiros do setor hoteleiro, aumentando eficiência operacional e controle da plataforma.",
        
          media: [
            { title: "Dashboard do Hotel – Visão Operacional", description: "Painel com visão consolidada da operação do hotel, apresentando indicadores e status de processos seletivos, contratações e atividades." },
            { title: "Gestão de Vagas – Controle Operacional", description: "Interface de gerenciamento de vagas com filtros avançados, permitindo organização e acompanhamento completo das oportunidades publicadas." },
            { title: "Dashboard do Prestador – Oportunidades", description: "Tela inicial do prestador com exibição personalizada de vagas conforme filtros e localização, priorizando relevância." },
            { title: "Agenda do Prestador – Calendário", description: "Calendário customizado para visualização de compromissos, processos seletivos e disponibilidade do profissional." },
          ],
        },
        {
          title: "Mais Nítido – Plataforma SaaS de Mentoria para Comunidades e Empresas",
          des: "Plataforma SaaS de mentoria profissional que conecta mentorados e mentores dentro de comunidades, com agendamento, videochamada, avaliação, créditos e analytics para RH.",
          fullDes: `O Mais Nítido é uma plataforma SaaS de mentoria profissional para comunidades e empresas. Ela conecta quem busca desenvolvimento a mentores da própria comunidade e cuida da jornada inteira: busca, agendamento, videochamada, avaliação nos dois sentidos e pagamento da sessão. O RH e a administração acompanham indicadores de uso e das demandas da comunidade.

A plataforma é construída em Bubble, com 77 backend workflows, 42 tipos de dados e integrações com Asaas (pagamentos por cartão e PIX), Whereby (salas de vídeo e transcrição), Google Calendar, SendGrid e Microsoft Clarity. São quatro perfis: mentorado, mentor, RH (sempre ligado a uma única comunidade) e Admin, o único papel global.

Atuo como responsável técnico da Cognitiva Brasil neste produto, cuidando de auditoria, arquitetura, implementação, migração de dados, segurança, documentação e deploy. Tudo é feito primeiro no ambiente de teste e só vai para produção com aprovação dos clientes, com savepoint antes de cada mudança estrutural. Toda semana envio um relatório em linguagem não técnica e conduzo uma reunião com prints e protótipos clicáveis.

Entre as entregas recentes estão as mentorias coletivas com link de convite, a avaliação nos dois sentidos com nota travada, o valor da sessão definido por cada mentor, um novo fluxo de resgate para mentores com nota fiscal e acompanhamento de status, e o registro de demandas sem mentor. O trabalho mais delicado foi migrar a taxonomia de conhecimentos para um modelo por comunidade em produção, e endurecer a privacidade e o webhook de pagamentos num app já em uso, sem quebrar as telas de RH e Admin.`,
          practicalApplication:
            "Responsabilidade técnica total de uma plataforma Bubble em produção: taxonomia por comunidade migrada de forma automatizada com trava de execução única e backup por vínculo, privacy rules em cartões, pagamentos e vínculos, webhook de pagamento que credita uma única vez e só quando o valor confere com o preço calculado no servidor, e novas funcionalidades para mentorado, mentor, RH e Admin.",
          impact:
            "A migração de taxonomia rodou em produção em centenas de vínculos, sem falhas e sem intervenção manual. Dados sensíveis deixaram de vazar em exportações e na configuração de API, e o cliente ganhou um ritmo de entrega previsível, com 12 grandes entregas em cerca de dois meses.",
          media: [
            { title: "Cadastro com escolha de perfil", description: "A pessoa escolhe se vai receber ou oferecer mentorias e digita o código da comunidade. Toda conta já nasce ligada a uma comunidade, o que garante que cada empresa veja só a sua base." },
            { title: "Busca de mentores", description: "O mentorado busca mentores da sua comunidade por nome ou por conhecimento. Ao lado fica a Conexão Direta, o match inteligente que sugere mentores pela necessidade descrita." },
            { title: "Perfil do mentor", description: "O perfil reúne a trajetória, a frase de apresentação, as redes sociais, as áreas de atuação com nível de domínio, os interesses e o perfil comportamental. E-mail, telefone e data de nascimento só aparecem para a própria pessoa e para a administração." },
            { title: "Próximas mentorias e mentoria coletiva", description: "O mentorado acompanha as sessões agendadas. Nas coletivas, ele convida até 10 pessoas da comunidade e compartilha um link de convite que expira em 48 horas." },
            { title: "Avaliação nos dois sentidos", description: "Depois da sessão, mentorado e mentor se avaliam com nota e comentário. Depois de enviada, a nota não muda mais, e isso deixa a média de cada mentor confiável." },
            { title: "Mentorias do mentor", description: "O mentor vê as próximas sessões, com o perfil comportamental de cada mentorado, e pode cancelar quando precisa." },
            { title: "Carteira do mentor", description: "Mostra o saldo, os créditos recebidos e os já resgatados. O resgate é feito por sessão, com emissão de nota fiscal e acompanhamento do status até o pagamento." },
            { title: "Gestão de participantes (RH)", description: "O RH acompanha todos os participantes da comunidade: papel, cargo, status do cadastro e número de mentorias. Dá para filtrar, editar e exportar em CSV." },
            { title: "Analytics da comunidade (RH)", description: "O painel mostra mentorias agendadas e realizadas, mentores, mentorados novos e acumulados, conhecimentos mais presentes, rankings de engajamento e a média geral das avaliações." },
            { title: "Mentorias executadas", description: "É o histórico das sessões realizadas, com filtro de período e atalho para ver as avaliações de cada uma." },
            { title: "Área do Admin", description: "É a visão global da Mais Nítido: comunidades, mentores, demandas, taxonomia, créditos, pagamentos e a central de chamadas por vídeo, que é escolhida por comunidade." },
            { title: "Passeio pelas telas", description: "Vídeo curto com as telas do portfólio, do cadastro à central de chamadas do admin." },
            { title: "Cognitiva Brasil", description: "Site oficial da Cognitiva Brasil, empresa responsável por este produto." },
          ],
        },
      ],
    },
    certifications: {
      heading: "Minhas",
      highlight: "certificações",
      filterAll: "Todos",
      searchPlaceholder: "Buscar certificações...",
      inProgress: "Em andamento",
      viewAll: "Ver mais certificações",
      viewDetails: "Ver detalhes",
      pageBack: "Voltar ao portfólio",
      backToCertifications: "Voltar às certificações",
      notFound: "Certificação não encontrada.",
      period: "Período",
      year: "Ano",
      hoursLabel: "Carga horária",
      topicsLabel: "Principais tópicos",
      practicalApplicationLabel: "Aplicação prática",
      impactLabel: "Impacto",
      skillsLabel: "Competências",
      categoryLabel: "Categoria",
      issuerLabel: "Instituição",
      credentialLabel: "Credencial",
      verifyCredential: "Verificar credencial",
      categoryLabels: {
        Frontend: "Frontend",
        Backend: "Backend",
        Fundamentos: "Fundamentos",
        Liderança: "Liderança",
        "Metodologias Ágeis": "Metodologias Ágeis",
        Idiomas: "Idiomas",
        Comunicação: "Comunicação",
        "Banco de Dados": "Banco de Dados",
        APIs: "APIs",
        "Inteligência Artificial": "Inteligência Artificial",
        Dados: "Dados",
      },
      items: [
        { title: "Next.js e React", description: "Formação completa em React e Next.js com aplicação prática em projetos reais, abordando renderização híbrida, roteamento, integração com APIs e fundamentos de Node.js para construção de aplicações full stack.", issuer: "Udemy", skills: ["React", "Next.js", "Node.js", "HTML", "CSS"], practicalApplication: "Aplicação dos conceitos no desenvolvimento de aplicações modernas utilizando React, Next.js e APIs REST.", impact: "Melhoria na organização de aplicações front-end, otimização de carregamento de páginas e melhor estruturação de projetos web." },
        { title: "React do Zero a Maestria (c/Hooks, Router, API, Projetos)", description: "Curso aprofundado em React com foco em Hooks, React Router, consumo de APIs e desenvolvimento de projetos práticos. Ênfase em arquitetura de componentes, gerenciamento de estado e boas práticas.", issuer: "Udemy", skills: ["React", "Node.js", "HTML", "CSS"], practicalApplication: "Utilização dos conceitos para criação de interfaces modulares e reutilizáveis em aplicações React.", impact: "Aumento da reutilização de componentes e melhoria na manutenção de aplicações front-end." },
        { title: "Computação: Fundamentos", description: "Curso introdutório abordando fundamentos da computação, lógica de programação, conceitos estruturais de sistemas computacionais e bases teóricas essenciais para desenvolvimento de software.", issuer: "IFSUL - Instituto Federal Sul-rio-grandense", skills: ["Lógica de Programação", "Arquitetura de Computadores", "Algoritmos"], practicalApplication: "Base teórica aplicada no desenvolvimento de algoritmos e resolução estruturada de problemas em projetos de software.", impact: "Fortalecimento da base lógica para desenvolvimento de aplicações e melhor entendimento da estrutura de sistemas." },
        { title: "A Liderança na Gestão de Equipes", description: "Formação voltada ao desenvolvimento de competências em liderança, gestão de pessoas e organização de equipes, com foco em produtividade, comunicação estratégica e alinhamento de objetivos.", issuer: "Centro Universitário Leonardo da Vinci - Uniasselvi", skills: ["Gestão de Equipes", "Comunicação", "Tomada de Decisão"], practicalApplication: "Aplicação dos conceitos na organização de fluxos de trabalho e colaboração em projetos de desenvolvimento.", impact: "Melhoria na comunicação e organização de tarefas em ambientes colaborativos." },
        { title: "JavaScript", description: "Certificação em fundamentos e prática de JavaScript moderno, incluindo manipulação de DOM, estruturas de dados, funções avançadas e construção de aplicações web interativas.", issuer: "freeCodeCamp", skills: ["JavaScript", "ES6+", "Manipulação de DOM", "Estruturas de Dados", "Lógica de Programação"], practicalApplication: "Uso contínuo do JavaScript no desenvolvimento de aplicações com React, Next.js e Node.js.", impact: "Melhoria na organização da lógica de negócio e maior eficiência na manipulação de dados em aplicações web." },
        { title: "Scrum", description: "Formação em metodologia Scrum com foco em organização de times ágeis, definição de papéis, planejamento de sprints e aplicação prática de frameworks ágeis em projetos de software.", issuer: "Centro Universitário Leonardo da Vinci - Uniasselvi", skills: ["Scrum", "Gestão Ágil", "Sprints", "Product Backlog"], practicalApplication: "Aplicação de práticas ágeis no planejamento e organização de projetos de software.", impact: "Melhoria na gestão de tarefas e organização do fluxo de desenvolvimento." },
        { title: "React Native: Criação de Aplicativos Móveis Modernos", description: "Curso de React Native ofertado pelo IFSUL (40 horas), realizado de 3 de março a 4 de maio de 2025. Abordagem prática na criação de aplicativos móveis modernos para iOS e Android, com foco em componentes, navegação, estado e integração com APIs.", issuer: "IFSUL - Instituto Federal Sul-rio-grandense", skills: ["React Native", "JavaScript", "Mobile", "iOS", "Android", "Expo"], practicalApplication: "Exploração do desenvolvimento mobile multiplataforma utilizando React Native e integração com APIs.", impact: "Ampliação da capacidade de desenvolvimento para plataformas móveis iOS e Android." },
        { title: "English for Developers – A2 (CEFR)", description: "Certificação de inglês para desenvolvedores com foco em gramática, compreensão auditiva e leitura, alinhada ao nível A2 do CEFR.", issuer: "freeCodeCamp", skills: ["Inglês", "Leitura", "Compreensão auditiva", "Gramática", "Comunicação técnica"], practicalApplication: "Utilização do inglês para leitura de documentação técnica, cursos internacionais e acompanhamento de conteúdos da comunidade global de desenvolvimento.", impact: "Maior autonomia para estudar tecnologias, compreender documentação oficial e interagir com materiais técnicos em inglês." },
        { title: "Banco de Dados: Sistemas e Modelagem Relacional", description: "Formação em bancos de dados com foco em modelagem relacional, normalização e estruturação eficiente de dados, garantindo integridade, consistência e suporte a aplicações escaláveis.", issuer: "IFRS - Instituto Federal do Rio Grande do Sul", skills: ["SQL", "Modelagem de Dados", "Bancos Relacionais", "Design de Banco de Dados", "Normalização"], practicalApplication: "Aplicação na modelagem de bancos relacionais para APIs e sistemas web, garantindo consistência de dados e eficiência em consultas.", impact: "Evolução na capacidade de estruturar bancos de dados de forma escalável e otimizada, reduzindo problemas de integridade e melhorando a performance das aplicações." },
        { title: "Node.js Desenvolvimento de APIs e Arquitetura de Backend", description: "Certificação em desenvolvimento de APIs modernas com Node.js, abrangendo arquitetura RESTful, construção de serviços com Express.js, integração com bancos de dados e implementação de autenticação e autorização.", issuer: "Instituto Federal do Rio Grande do Sul (IFRS)", skills: ["Node.js", "Express.js", "REST APIs", "Backend Development", "Authentication", "Authorization", "Database Integration"], practicalApplication: "Aplicação na construção de APIs escaláveis, com definição de rotas, integração com banco de dados e implementação de controle de acesso seguro.", impact: "Fortalecimento na construção de backends robustos e bem estruturados, com foco em segurança, organização e boas práticas de desenvolvimento de APIs." },
        { title: "Inteligência Artificial I: Redes Neurais Artificiais", description: "Formação em Inteligência Artificial com foco em redes neurais artificiais, abordando desde os conceitos iniciais até arquiteturas como Perceptron, Adaline e Multilayer Perceptron (MLP).", issuer: "Instituto Federal de Educação, Ciência e Tecnologia do Triângulo Mineiro (IFTM)", skills: ["Inteligência Artificial", "Redes Neurais", "Machine Learning", "Perceptron", "MLP"], practicalApplication: "Compreensão e aplicação de conceitos de redes neurais em problemas computacionais, servindo como base para evolução em machine learning e sistemas inteligentes.", impact: "Expansão da base técnica em inteligência artificial, permitindo entendimento de algoritmos de aprendizado e suas aplicações em soluções modernas." },
        { title: "Inteligência Artificial II: Arquiteturas Avançadas de Redes Neurais", description: "Formação avançada em Inteligência Artificial com foco em arquiteturas modernas de redes neurais, incluindo redes convolucionais, modelos recorrentes como LSTM e técnicas para tratamento de dados desbalanceados e redução de dimensionalidade.", issuer: "Instituto Federal de Educação, Ciência e Tecnologia do Triângulo Mineiro (IFTM)", skills: ["Redes Neurais", "Deep Learning", "CNN", "LSTM", "Machine Learning", "Redução de Dimensionalidade"], practicalApplication: "Aplicação de arquiteturas avançadas de redes neurais na construção de soluções inteligentes, incluindo processamento de dados complexos e sequenciais.", impact: "Evolução para o entendimento de modelos mais avançados de aprendizado de máquina, ampliando a capacidade de atuar em problemas reais com dados complexos." },
        { title: "Introduction to Generative AI", description: "Curso introdutório sobre Inteligência Artificial Generativa, abordando conceitos fundamentais, funcionamento de modelos generativos, aplicações práticas e tecnologias utilizadas na construção de soluções baseadas em IA.", issuer: "Google Cloud Skills Boost", skills: ["Inteligência Artificial Generativa", "Machine Learning", "Google Cloud"], practicalApplication: "Base para compreender e aplicar soluções de IA generativa em produtos e fluxos no ecossistema Google Cloud.", impact: "Fundação clara em GenAI para evoluir em MLOps e soluções baseadas em modelos de linguagem." },
        { title: "Machine Learning Operations (MLOps) for Generative AI", description: "Curso focado em práticas de MLOps aplicadas ao ciclo de vida de soluções de IA Generativa no Google Cloud. Abordou deploy, monitoramento, governança e escalabilidade de modelos de linguagem e aplicações baseadas em IA.", issuer: "Google Cloud Skills Boost", skills: ["MLOps", "Inteligência Artificial Generativa", "Google Cloud"], practicalApplication: "Aplicação de práticas de MLOps no deploy e operação de soluções de IA generativa na nuvem.", impact: "Capacidade de estruturar fluxos de produção mais confiáveis para aplicações GenAI." },
        { title: "Machine Learning Operations (MLOps) with Vertex AI: Model Evaluation", description: "Curso focado na avaliação de modelos de IA dentro de fluxos de MLOps, explorando métricas, estratégias de avaliação e análise de modelos utilizando recursos do Google Cloud Vertex AI, com foco em confiabilidade e otimização.", issuer: "Google Cloud Skills Boost", skills: ["MLOps", "Model Evaluation", "Google Cloud", "Vertex AI"], practicalApplication: "Uso de métricas e estratégias de avaliação em pipelines MLOps no Vertex AI.", impact: "Melhor critério técnico para validar e otimizar modelos antes e após o deploy." },
        { title: "Fundamentos da IA", description: "Trilha da OpenAI Academy sobre fundamentos de IA, large language models e ChatGPT, com prática em instruções claras, contexto, revisão de saídas e uso responsável de IA no trabalho.", issuer: "OpenAI Academy", skills: ["Fundamentos de IA e LLMs", "Prompt writing", "Context setting", "Avaliação de saídas", "Uso responsável de IA"], practicalApplication: "Aplicação de hábitos de prompting, contexto e revisão em tarefas reais do dia a dia com ChatGPT.", impact: "Base prática para usar IA com mais clareza, critério e responsabilidade em fluxos de trabalho." },
        { title: "Fundamentos de IA Aplicada", description: "Trilha intermediária da OpenAI Academy para aplicar IA em trabalho recorrente: quebrar workflows em etapas, identificar onde a IA ajuda e montar um plano prático de uso ao longo do processo.", issuer: "OpenAI Academy", skills: ["Workflows com IA", "Design de processo", "Prompting aplicado", "Context setting", "Checkpoints de revisão humana"], practicalApplication: "Transformação de uma tarefa real de trabalho em um fluxo reutilizável com apoio de IA e pontos de revisão.", impact: "Uso mais consistente e estruturado de IA em processos do dia a dia, com melhor critério de onde e como aplicar." },
        { title: "Java Completo: OO, Spring Boot, JPA e Projetos", description: "Formação completa em Java e Programação Orientada a Objetos, cobrindo sintaxe, OO, UML, JDBC, JavaFX, Spring Boot, JPA/Hibernate, MySQL, MongoDB e práticas de mercado, com projetos e exercícios.", issuer: "Udemy", skills: ["Java", "Orientação a Objetos", "Spring Boot", "JPA / Hibernate", "MySQL", "MongoDB", "JDBC", "Maven"], practicalApplication: "Base para desenvolvimento backend em Java com Spring Boot, persistência relacional/NoSQL e construção de soluções orientadas a objetos.", impact: "Fortalecimento da stack Java no backend, alinhada ao uso profissional com Spring e acesso a dados." },
        { title: "Agentes e Fluxos de Trabalho", description: "Trilha intermediária da OpenAI Academy sobre agentes e fluxos de trabalho estruturados: fornecer contexto, definir saídas, estabelecer limites, revisar resultados e melhorar workflows ao longo do tempo.", issuer: "OpenAI Academy", skills: ["Agentes de IA", "Design de workflows", "Context setting", "Definição de saídas", "Revisão humana"], practicalApplication: "Direção de tarefas reais com agentes, definindo contexto, limites e checkpoints de revisão humana.", impact: "Capacidade de operar fluxos mais estruturados com IA agentica, mantendo controle e qualidade do resultado final." },
      ],
    },
    experience: {
      heading: "Minha",
      highlight: "experiência",
      viewDetails: "Ver detalhes",
      backToExperience: "Voltar à experiência",
      notFound: "Experiência não encontrada.",
      aboutTitle: "Sobre a atuação",
      worksTitle: "Trabalhos realizados",
      learnedTitle: "O que aprendi",
      outcomesTitle: "Resultados positivos",
      stackTitle: "Stack técnica",
      relatedProjectsTitle: "Projetos relacionados",
      stackGroups: {
        frontend: "Front-end",
        backend: "Back-end e APIs",
        data: "Dados",
        mobile: "Mobile",
        infra: "Infra e qualidade",
      },
      items: [
        {
          id: "cognitiva",
          title: "Desenvolvedor Full Stack",
          company: "Cognitiva Brasil · TechForge",
          period: "12/2023 a Atual",
          location: "Brasil",
          desc: "Desenvolvimento full stack em produção com ownership ponta a ponta de APIs, modelagem de dados, interfaces React e Next.js, e fluxos financeiros críticos em SaaS com 60 mil usuários.",
          summary:
            "Na Cognitiva Brasil (TechForge) atuo como Desenvolvedor Full Stack em produtos digitais em produção (web e mobile). Faço ownership de demandas do requisito à entrega: regras de negócio, APIs, interfaces e integrações. O trabalho inclui Java com Spring Boot, NestJS, React, Next.js, React Native, TypeScript, PostgreSQL, Keycloak e práticas ágeis com Scrum, code review e Git.",
          works: [
            {
              title: "Entrega ponta a ponta",
              description:
                "Ownership de features desde requisitos e regras de negócio até APIs, interfaces e integrações, com responsabilidade pelo ciclo completo de entrega.",
            },
            {
              title: "APIs e arquitetura em camadas",
              description:
                "Implementação de APIs com Java e Spring Boot, camadas de serviço, modelagem de dados e integração com PostgreSQL e serviços externos.",
            },
            {
              title: "Interfaces web em produção",
              description:
                "Construção de interfaces com React, Next.js e TypeScript sobre APIs REST, com estados, tratamento de erros e experiência de uso estável.",
            },
            {
              title: "Fluxos financeiros e críticos",
              description:
                "Atuação em pagamentos, estados transacionais e operações assíncronas em sistemas que exigem confiabilidade.",
            },
            {
              title: "Produtos do portfólio",
              description:
                "Entregas em Voxa, B2BHotel, DR Insights e Fotocord para clientes da Cognitiva, e responsabilidade técnica do Mais Nítido.",
            },
          ],
          learned: [
            "Operar full stack em produção com ownership de regras de negócio críticas",
            "Modelagem relacional e performance de consultas em PostgreSQL em fluxos sensíveis",
            "Design de APIs em camadas com Spring Boot e contratos consistentes com o frontend",
            "Disciplina de entrega com Scrum, code review e Git no GitHub e GitLab",
          ],
          outcomes: [
            "Contribuí para a evolução de um SaaS em produção com 60 mil usuários, com foco em estabilidade e menos falhas",
            "Reduzi ambiguidade em fluxos críticos com estados mais claros, tratamento de erros e integrações",
            "Melhorei a consistência entre APIs, modelos de dados e interfaces React ou Next.js",
            "Elevei a qualidade das entregas com code review e práticas compartilhadas de engenharia",
          ],
        },
        {
          id: "ezap",
          title: "Desenvolvedor Front-End Freelancer",
          company: "Ezap Comunicação Integrada para Empresas",
          period: "01/2025 a 03/2025",
          location: "Brasil",
          desc: "Desenvolvi um sistema de onboarding e autoatendimento em React.js e Next.js, com fluxos guiados que simplificaram tarefas complexas para o usuário.",
          summary:
            "Atuação freelance de Front-End na Ezap Comunicação Integrada para Empresas. Construí uma experiência de onboarding e autoatendimento em React.js e Next.js, com fluxos guiados, componentes reutilizáveis e UI acessível alinhados às necessidades do negócio.",
          works: [
            {
              title: "Onboarding e autoatendimento",
              description:
                "Desenvolvimento de fluxos guiados que quebraram tarefas complexas em etapas claras para o usuário final.",
            },
            {
              title: "UI reutilizável e wizards",
              description:
                "Modelagem de componentes reutilizáveis e wizards passo a passo para reduzir fricção na navegação.",
            },
            {
              title: "Requisitos com stakeholders",
              description:
                "Levantamento e refinamento de requisitos com stakeholders para alinhar entregas às necessidades do negócio.",
            },
          ],
          learned: [
            "Desenhar fluxos progressivos de onboarding para usuários não técnicos",
            "Estruturar componentes React reutilizáveis e wizards de múltiplas etapas",
            "Traduzir requisitos de negócio em uma experiência de front-end clara",
          ],
          outcomes: [
            "Simplifiquei tarefas complexas com fluxos guiados de autoatendimento",
            "Reduzi fricção na navegação com wizards consistentes passo a passo",
            "Alinhei a entrega de front-end às prioridades dos stakeholders em um engajamento curto",
          ],
        },
      ],
    },
    principles: {
      heading: "Princípios de",
      highlight: "engenharia",
      viewAll: "Ver mais princípios",
      pageBack: "Voltar ao portfólio",
      categoryLabels: {
        Arquitetura: "Arquitetura",
        Backend: "Backend",
        Frontend: "Frontend",
        "Banco de Dados": "Banco de Dados",
        DevOps: "DevOps",
        Segurança: "Segurança",
        Qualidade: "Qualidade",
      },
      items: [
        { title: "Separação Clara de Responsabilidades", description: "Estruturação da aplicação com divisão clara entre camadas (controller, service, repository), evitando acoplamento e facilitando manutenção, testes e evolução do sistema." },
        { title: "Arquitetura RESTful e Contratos Bem Definidos", description: "Desenvolvimento de APIs REST com padronização de rotas, versionamento e contratos consistentes, garantindo previsibilidade na integração entre frontend e backend." },
        { title: "Controle de Acesso Baseado em Roles", description: "Implementação de controle de permissões por role no backend, assegurando que cada tipo de usuário tenha acesso restrito às funcionalidades permitidas." },
        { title: "Frontend Estruturado e Escalável", description: "Organização do frontend com componentização reutilizável, separação de lógica e apresentação, e estrutura de pastas orientada a domínio." },
        { title: "Persistência e Modelagem de Dados Consistentes", description: "Modelagem relacional com foco em integridade, normalização e eficiência de consultas, utilizando PostgreSQL como banco principal." },
        { title: "Infraestrutura e Deploy em Nuvem", description: "Configuração e deploy de aplicação em ambiente cloud, com separação de ambientes (HML/Prod) e organização segura de variáveis e credenciais." },
        { title: "Código Limpo e Padrões de Qualidade", description: "Aplicação de boas práticas de escrita de código, nomenclatura clara, funções com responsabilidade única e cobertura de testes para reduzir débito técnico." },
        { title: "Geração de Relatórios e Exportação de Dados", description: "Padronização da geração de relatórios em múltiplos formatos (PDF, CSV, XLSX) com contratos definidos e reuso de dados para consistência operacional." },
        { title: "Performance e Otimização de Consultas", description: "Uso de índices adequados, evitando N+1 e consultas pesadas, com monitoramento de impacto em tempo de resposta e carga no banco." },
      ],
    },
    approach: {
      heading: "Minha",
      highlight: "abordagem",
      cards: [
        {
          title: "Planejamento e Estratégia",
          order: "Fase 1",
          des: "Começo entendendo objetivos, usuários e necessidades técnicas para definir a direção certa desde o primeiro dia.",
        },
        {
          title: "Desenvolvimento e Colaboração",
          order: "Fase 2",
          des: "Desenvolvo com foco em código limpo, comunicação clara e atualizações constantes durante todo o processo.",
        },
        {
          title: "Entrega e Evolução",
          order: "Fase 3",
          des: "Entrego soluções escaláveis e prontas para produção e as melhoro continuamente com base em uso real e feedback.",
        },
      ],
    },
    footer: {
      ctaTitle: "Pronto para construir algo",
      ctaHighlight: "significativo",
      ctaTitleEnd: "juntos?",
      ctaSubtext: "Vamos conversar sobre como posso ajudar a dar vida às suas ideias.",
      button: "Vamos conversar",
      resumeTitle: "Currículo",
      copyright: "Copyright © 2026 Lucas Pilati",
    },
    bento: {
      copyEmail: "Copiar meu e-mail",
      emailCopied: "E-mail copiado!",
    },
    projectPage: {
      backToProjects: "Voltar aos projetos",
      aboutTitle: "Sobre o projeto",
      techStack: "Stack técnico",
      inPartnershipWith: "Associado a",
      notFound: "Projeto não encontrado.",
      practicalApplicationLabel: "Aplicação prática",
      impactLabel: "Impacto",
      stagingNoticeTitle: "Homologação e demonstração",
      stagingNoticeBody:
        "Imagens, vídeos e telas de homologação ou teste, não de produção. Nomes, números e fluxos são exemplos fictícios ou anonimizados para o portfólio; não representam clientes reais nem dados identificáveis.",
      stagingNoticeTerm: "homologação",
      stagingNoticeTermTooltip:
        "Ambiente de validação parecido com o de produção, usado para testar alterações antes da liberação final.",
      stagingNoticeCompact:
        "Mídias de homologação ou teste, não de produção. Sem dados reais.",
      pauseSlideshow: "Pausar slideshow",
      playSlideshow: "Reproduzir slideshow",
    },
    projectsPage: {
      heading: "Projetos",
      pageBack: "Voltar ao portfólio",
      searchPlaceholder: "Buscar projetos...",
      filterAll: "Todos",
      noResults: "Nenhum projeto encontrado.",
    },
  },
} as const;

export default translations;

export function getByPath(obj: Record<string, unknown>, path: string): unknown {
  return path.split(".").reduce((acc: unknown, key) => (acc as Record<string, unknown>)?.[key], obj);
}
