// Content for the combined /services page. Edit text here.
export const serviceSections = [
  {
    id: "ai", nav: "Artificial Intelligence", label: "Section 01",
    title: "Artificial Intelligence", intro: "AI that works on your own data and fits into the way your team already works.",
    services: [
      { id: "ai-development", icon: "🧠", title: "AI Development", text: "Custom AI features and models built around a real business problem, from first prototype to production.", items: [
        { name: "AI consulting & feasibility", text: "We check where AI can save time or add value, and where a simpler solution is better." },
        { name: "Custom ML models", text: "Prediction, classification and recommendation models trained on your data." },
        { name: "Computer vision", text: "Detection and segmentation in images, turned into easy web apps with reports." },
        { name: "AI integration", text: "AI features added to your existing website, app or internal tools through clean APIs." },
      ] },
      { id: "generative-ai", icon: "✨", title: "Generative AI & LLM Apps", text: "Chatbots, copilots and document Q&A that answer from your data, with sources users can check.", items: [
        { name: "Chatbots & copilots", text: "Support, sales and staff assistants that hand over to a human when needed." },
        { name: "RAG pipelines", text: "Your documents are indexed and retrieved so answers are grounded and cited." },
        { name: "Evals & guardrails", text: "Test sets, safety checks and logging that keep answers accurate and on topic." },
        { name: "Prompting & structured output", text: "Reliable prompts, function calling and clean data your software can use." },
      ] },
      { id: "ai-agents", icon: "🤖", title: "AI Agents & Automation", text: "Agents and workflows that take on repetitive work while people keep control of key decisions.", items: [
        { name: "Multi-agent orchestration", text: "Specialised agents that plan, share tasks and check each other's work." },
        { name: "Workflow automation", text: "n8n, Zapier or custom flows connecting your CRM, email, WhatsApp and sheets." },
        { name: "Human in the loop", text: "Approval steps for anything sensitive, so nothing important happens unchecked." },
        { name: "Monitoring & alerts", text: "Logs, retries and notifications so failures are never silent." },
      ] },
      { id: "data-engineering", icon: "🗄️", title: "Data Engineering", text: "The data foundation and operations that keep AI systems dependable after launch.", items: [
        { name: "Data pipelines", text: "Collect, clean and move data on a schedule or in real time." },
        { name: "Vector databases", text: "Embeddings and search set up with tools such as pgvector." },
        { name: "Model deployment", text: "Models packaged with Docker and served through secure, scalable APIs." },
        { name: "Monitoring & MLOps", text: "Versioning, CI/CD, and tracking of accuracy, cost and latency." },
      ] },
    ],
  },
  {
    id: "engineering", nav: "Engineering", label: "Section 02",
    title: "Engineering", intro: "Fast, maintainable products for web and mobile.",
    services: [
      { id: "web-app", icon: "🌐", title: "Web App Development", text: "Responsive websites and web applications built with React and Next.js.", items: [
        { name: "Business websites", text: "Credible, quick sites with service pages, blogs and enquiry forms." },
        { name: "Portals & dashboards", text: "Customer portals and admin panels with roles, alerts and reporting." },
        { name: "APIs & backend", text: "Node.js and Spring Boot services with secure authentication." },
      ] },
      { id: "mobile-app", icon: "📱", title: "Mobile App Development", text: "iOS and Android apps from one React Native codebase.", items: [
        { name: "Cross-platform apps", text: "One codebase shipped to both the App Store and Google Play." },
        { name: "Notifications & integrations", text: "Push alerts, payments, maps and third-party APIs." },
        { name: "Store release", text: "Builds, listing details and submission support." },
      ] },
      { id: "custom-software", icon: "🧩", title: "Custom Software Development", text: "Software shaped around your process when off-the-shelf tools do not fit.", items: [
        { name: "Internal business tools", text: "Replace spreadsheets and manual steps with one clear system." },
        { name: "System integration", text: "Connect old and new systems so data is entered only once." },
        { name: "Modernisation & maintenance", text: "Improve ageing software step by step and keep it healthy." },
      ] },
    ],
  },
  {
    id: "design", nav: "Design", label: "Section 03",
    title: "Designing", intro: "Clear, friendly interfaces tested before they are built.",
    services: [
      { id: "ui-ux", icon: "🎨", title: "Product & UI/UX Design", text: "From rough idea to a clickable prototype your users can try.", items: [
        { name: "Research & user flows", text: "Who the users are, what they need and the shortest path to it." },
        { name: "Wireframes & prototypes", text: "Clickable screens to test the idea before development." },
        { name: "UI design", text: "Polished, responsive screens in light and dark themes." },
        { name: "Design systems", text: "Reusable colours, type and components that keep the product consistent." },
      ] },
      {
  id: "brand-identity",
  icon: "✒️",
  title: "Brand & Visual Identity",
  text: "A consistent look for your business across your website, app and social media.",
  items: [
    { name: "Logo design" },
    { name: "Colour & typography" },
    { name: "Brand guidelines" },
    { name: "Social media kit" },
  ],
},
{
  id: "motion-design",
  icon: "🎬",
  title: "Motion & Interaction Design",
  text: "Purposeful animation that guides users and makes an interface feel responsive.",
  items: [
    { name: "Micro-interactions" },
    { name: "UI animation" },
    { name: "Animated illustrations" },
    { name: "Explainer visuals" },
  ],
},
    ],
  },
  {
    id: "specialized", nav: "Specialized", label: "Section 04",
    title: "Specialized services", intro: "Focused help for online selling, data, brand, SaaS and new ventures.",
    services: [
      { id: "ecommerce", icon: "🛍️", title: "E-commerce Development", text: "Online stores with a short, simple path from product to checkout.", items: [
        { name: "Storefronts", text: "Clear catalogues, search, carts and checkout." },
        { name: "Payments & orders", text: "Payment gateways, order tracking and stock updates." },
      ] },
      { id: "web-scraping", icon: "🕸️", title: "Web Scraping & Data", text: "Public web data collected responsibly and delivered in a usable format.", items: [
        { name: "Scrapers & crawlers", text: "Scheduled collection that respects site terms and applicable law." },
        { name: "Cleaning & delivery", text: "De-duplicated data sent to Sheets, a database, an API or a dashboard." },
      ] },
      { id: "branding", icon: "🖌️", title: "Graphic Design & Branding", text: "A consistent identity across your website, social media and print.", items: [
        { name: "Logo & identity", text: "Logo, colours, typography and simple brand guidelines." },
        { name: "Marketing creatives", text: "Social posts, banners, pitch decks and brochures." },
      ] },
      { id: "saas", icon: "☁️", title: "SaaS Development", text: "Subscription products built to grow from first users to many.", items: [
        { name: "Multi-tenant platforms", text: "Separate accounts, roles and permissions for each customer." },
        { name: "Billing & analytics", text: "Plans, subscriptions, usage tracking and admin reporting." },
      ] },
      { id: "startup", icon: "🚀", title: "Startup Services", text: "A practical technical partner for founders taking an idea to market.", items: [
        { name: "MVP development", text: "The smallest useful version, launched early to learn from real users." },
        { name: "Product & tech guidance", text: "Scope, stack and roadmap advice before money is spent." },
      ] },
    ],
  },
];

// Old /services/<slug> links jump to the matching card.
export const legacyServiceAnchors = { web: "web-app", app: "mobile-app", llm: "generative-ai", automation: "ai-agents" };
