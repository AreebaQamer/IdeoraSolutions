// Key = service ka title. Projects sirf asli add karein:
// projects: [{ name: "...", text: "...", href: "/projects/..." }]
export const serviceDetails = {
  "AI Development": {
    overview: [
      "We start with the business problem, check whether AI is the right tool for it, and test the idea with a small prototype.",
      "Once the prototype proves useful, we build it out and connect it to the software your team already uses.",
    ],
    items: {
      "AI consulting & feasibility": "We review your problem and data, then say what is realistic and what it needs.",
      "Custom ML models": "Models trained on your data for tasks such as prediction, classification or ranking.",
      "Computer vision": "Systems that read images and video, for example to detect objects or process documents.",
      "AI integration": "Adding AI features to your existing apps through APIs.",
    },
  },
  "Generative AI & LLM Apps": {
    overview: [
      "We build assistants that answer from your own documents and data, and show the source so users can check it.",
      "Before launch we test answers against real questions and set limits on what the assistant may do.",
    ],
    items: {
      "Chatbots & copilots": "Assistants for customers or staff, inside your website or product.",
      "RAG pipelines": "Finding the relevant parts of your documents and giving them to the model to answer from.",
      "Evals & guardrails": "Tests that measure answer quality, and rules that block unsafe or off-topic replies.",
      "Prompting & structured output": "Instructions and formats that make responses consistent and usable by your software.",
    },
  },
  "AI Agents & Automation": {
    overview: [
      "Agents handle repetitive, multi-step work, while people approve the decisions that matter.",
      "Every workflow is logged, so you can see what happened and step in when needed.",
    ],
    items: {
      "Multi-agent orchestration": "Several agents with separate jobs, coordinated to finish one task.",
      "Workflow automation": "Connecting your tools so routine steps run on their own.",
      "Human in the loop": "Approval steps before sensitive actions are carried out.",
      "Monitoring & alerts": "Tracking runs and notifying your team when something fails.",
    },
  },
  "Data Engineering": {
    overview: [
      "AI depends on clean, current data. We build the pipelines and storage that supply it.",
      "After launch we monitor the system so problems are caught early.",
    ],
    items: {
      "Data pipelines": "Collecting, cleaning and moving data on a schedule or in real time.",
      "Vector databases": "Storage that lets applications search by meaning.",
      "Model deployment": "Putting models into production behind a reliable API.",
      "Monitoring & MLOps": "Versioning, performance tracking and retraining when results drift.",
    },
  },
};