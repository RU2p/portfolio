// ============================================================
//  EDIT THIS FILE ONLY. Everything on the site is rendered from it.
//  Filled from Rupesh_Umredkar_Resume_v2.docx. Items marked TODO still need you.
// ============================================================
window.PROFILE = Object.freeze({
  name: "Rupesh Umredkar",
  initials: "RU",
  roles: [
    "Salesforce Developer",
    "Apex & LWC Engineer",
    "Agentforce Builder",
    "Integration Developer",
  ],
  tagline:
    "I build Salesforce: Apex, Lightning Web Components, Flow, integrations and Agentforce agents, engineered for scale and shipped with tests.",
  location: "Maharashtra, India",
  availability: "Open to opportunities", // set to "" to hide
  links: {
    email: "TODO@example.com", // TODO: your public email
    linkedin: "https://www.linkedin.com/in/rupesh-umredkar-304a80329/",
    github: "https://github.com/RU2p",
    trailblazer: "https://www.salesforce.com/trailblazer/ru2p",
    resume: "", // TODO (optional): e.g. "assets/resume.pdf"; check it has no phone/address first
  },
  stats: [
    { value: 4, suffix: " yrs", label: "Salesforce development" },
    { value: 6, suffix: "", label: "Salesforce certifications" },
    { value: 2, suffix: "", label: "Enterprise platforms built on" },
    { value: 6, suffix: " mo", label: "Building Agentforce agents" },
  ],
  about: [
    "I am a Salesforce developer with 4 years of experience building and extending enterprise solutions on Sales, Service and Experience Cloud: Apex and Batch Apex, Lightning Web Components, Flow automation and REST/SOAP integrations.",
    "Right now I am building and enhancing Agentforce agents: new topics, invocable Apex and Flow actions, Prompt Builder templates and grounded RAG with Data Cloud, with every change tested and released through controlled deployments.",
    "Years of production ownership taught me to write code that is bulk-safe, observable and easy to debug, because I was the one on call for it.",
  ],
  skills: [
    { group: "Salesforce development", items: ["Apex", "Triggers", "Batch / Queueable / Scheduled", "LWC", "Aura", "Visualforce", "SOQL / SOSL"] },
    { group: "AI & Agentforce", items: ["Agent Builder", "Prompt Builder", "Data Library", "Testing Center", "Agent API", "Einstein Trust Layer", "GenAI"] },
    { group: "Clouds", items: ["Sales", "Service", "Experience", "Revenue", "Data Cloud"] },
    { group: "Admin & automation", items: ["Flows", "Approval processes", "Validation rules", "Permission sets", "Sharing & OWD", "Reports & dashboards"] },
    { group: "Integration & delivery", items: ["REST", "SOAP", "Metadata API", "Azure DevOps CI/CD", "Git", "Bitbucket", "Postman", "Salesforce CLI"] },
    { group: "Quality & ops", items: ["Debug logs", "Root-cause analysis", "Event Monitoring", "Data Loader", "Workbench", "ServiceNow"] },
  ],
  projects: [
    {
      title: "Agentforce agents & accelerators",
      client: "Nagarro Salesforce Practice (CoE) · May 2026 - Present",
      summary:
        "Building and enhancing agents on Sales and Service Cloud: new topics, refined instructions, and invocable Apex and Flow actions for lead qualification and case triage, packaged as reusable accelerators.",
      impact: "Reusable Agentforce accelerators",
      tags: ["Agentforce", "Apex", "Flow"],
      link: "",
    },
    {
      title: "Grounded, guard-railed AI",
      client: "Agentforce · Prompt Builder · Data Cloud",
      summary:
        "Versioned Prompt Builder templates, built RAG grounding with Data Library and Data Cloud, and measured accuracy, groundedness and hallucination rate in Testing Center. Added Trust Layer masking, toxicity detection and Omni-Channel human escalation.",
      impact: "Testable, escalation-ready agents",
      tags: ["Agentforce", "Data Cloud"],
      link: "",
    },
    {
      title: "Workforce Recruitment Management System",
      client: "Global workforce-solutions leader · Dec 2022 - May 2026",
      summary:
        "Salesforce platform for candidate sourcing, requisitions, interview scheduling, onboarding, compliance tracking and recruitment analytics. Delivered enhancements across Apex, Batch Apex, LWC, Aura and Flow, deployed through Azure DevOps CI/CD.",
      impact: "3.5 years of enhancements on one platform",
      tags: ["Apex", "LWC", "Flow", "Integration"],
      link: "",
    },
    {
      title: "Integrations & bulk data",
      client: "Recruitment platform · REST / SOAP",
      summary:
        "Built and hardened REST/SOAP integrations with third-party systems, including error handling for failed or partial exchanges, and ran bulk data loads within governor limits using Data Loader and Workbench.",
      impact: "Reliable data exchange with external systems",
      tags: ["Integration", "Apex"],
      link: "",
    },
  ],
  experience: [
    {
      role: "Salesforce Senior Engineer: Agentforce Development",
      org: "Nagarro · Salesforce Practice CoE",
      period: "May 2026 - Present",
      points: [
        "Enhance Agentforce agents with new topics, refined instructions and invocable Apex and Flow actions.",
        "Maintain Prompt Builder templates and RAG grounding; load test agent endpoints with Postman and the Agent API.",
        "Ship through controlled deployments with testing and post-release validation.",
      ],
    },
    {
      role: "Salesforce Developer",
      org: "Workforce Recruitment Management System (client project)",
      period: "Dec 2022 - May 2026",
      points: [
        "Delivered Apex, Batch Apex, LWC, Aura and Flow enhancements on Sales, Service and Experience Cloud.",
        "Debugged and hardened integrations, triggers and data operations using debug logs and SOQL; fixed root causes so issues stayed fixed.",
        "Handled production ownership too: 40+ tickets a month at 98–100% SLA through ServiceNow, plus admin and security-model work.",
      ],
    },
  ],
  certifications: [
    "Agentforce Specialist",
    "Platform Developer I",
    "Administrator",
    "Platform App Builder",
    "Data Cloud Consultant",
    "AI Associate",
  ],
  posts: {
    heading: "Writing & Talks",
    items: [], // TODO: { title, url } for your best LinkedIn posts; empty hides the section
  },
});
