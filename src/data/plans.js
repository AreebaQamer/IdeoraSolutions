// Engagement models. Check pricing and timeline wording before publishing.
export const plans = [
  {
    slug: "fixed-price", icon: "📋", name: "Fixed Price", tag: "Defined scope, fixed cost",
    text: "One agreed scope, price and timeline. Well suited to websites, apps and first versions with clear requirements.",
    bestFor: "Clearly defined projects", scope: "Agreed in writing before build", pricing: "Fixed quote per project", timeline: "Agreed up front, often in weeks", stage: "Validated idea or clear brief",
    includes: ["Written scope and milestones", "Fixed quote before development", "Weekly demos", "Testing, deployment and handover", "Support after launch"],
    steps: [["Discovery call", "We understand your goal and requirements."], ["Scope & quote", "You approve features, price and dates."], ["Build & demo", "Progress is shown every week."], ["Launch", "We deploy and hand everything over."]],
  },
  {
    slug: "dedicated-team", icon: "👥", name: "Dedicated Team", tag: "Ongoing partnership",
    text: "Design and engineering capacity reserved for you each month, with priorities you can change as you learn.",
    bestFor: "Evolving products and long roadmaps", scope: "Flexible, re-prioritised regularly", pricing: "Monthly fee based on team size", timeline: "Ongoing, month to month", stage: "Live product or growing business",
    includes: ["Reserved design and development capacity", "Shared backlog you control", "Weekly demos and planning", "Direct chat on WhatsApp, email or Slack", "Code and documentation owned by you"],
    steps: [["Align goals", "We agree on the roadmap and the skills needed."], ["Set up team", "Access, tools and working rhythm are arranged."], ["Deliver in sprints", "Features ship in short, visible cycles."], ["Review & adjust", "Priorities and capacity are reviewed monthly."]],
  },
  {
    slug: "ai-discovery-workshop", icon: "💡", name: "AI Discovery Workshop", tag: "Start with clarity",
    text: "A focused session to find where AI is worth it in your business and what to build first.",
    bestFor: "Teams exploring AI", scope: "Use cases, data check and roadmap", pricing: "Fixed workshop fee", timeline: "Short, focused engagement", stage: "Early idea, before committing budget",
    includes: ["Review of your current processes", "Shortlist of AI use cases by value and effort", "Data readiness check", "Risk and privacy notes", "Roadmap with a recommended first step"],
    steps: [["Prepare", "You share your goals and current workflow."], ["Workshop", "We map problems and possible AI solutions."], ["Assess", "We check data, effort and risk."], ["Roadmap", "You receive a clear plan to act on."]],
  },
];

export const planRows = [
  ["Best for", "bestFor"], ["Scope", "scope"], ["Pricing", "pricing"], ["Timeline", "timeline"], ["Ideal stage", "stage"],
];
