/**
 * Service capabilities shown on the home and about pages.
 * Add or reorder entries here — components render whatever is in this array.
 */
export interface Service {
  id: string;
  title: string;
  summary: string;
  capabilities: string[];
}

export const services: Service[] = [
  {
    id: "ai-products",
    title: "AI-powered products",
    summary:
      "End-to-end apps where AI is the product, not a feature. We take ideas from prototype to shipped.",
    capabilities: [
      "Web and mobile apps",
      "Prototype to production",
      "Product strategy",
    ],
  },
  {
    id: "integrations",
    title: "AI integrations",
    summary:
      "Drop real intelligence into the apps you already run, without rebuilding from scratch.",
    capabilities: [
      "Existing web and mobile apps",
      "Model and API wiring",
      "Incremental rollout",
    ],
  },
  {
    id: "agents",
    title: "Agentic systems",
    summary:
      "Agents and workflows that plan, act, and use tools to get real work done reliably.",
    capabilities: [
      "Multi-step workflows",
      "Tool use and orchestration",
      "Evaluation and guardrails",
    ],
  },
  {
    id: "mcp",
    title: "MCP servers",
    summary:
      "Design and implement Model Context Protocol servers that connect models to your systems.",
    capabilities: [
      "Custom MCP servers",
      "Tool and resource design",
      "Secure data access",
    ],
  },
  {
    id: "fine-tuning",
    title: "Fine-tuning & evals",
    summary:
      "Tune models to your domain and measure them honestly with evaluation harnesses you can trust.",
    capabilities: [
      "Dataset and fine-tuning",
      "Evaluation pipelines",
      "Quality benchmarking",
    ],
  },
  {
    id: "rag",
    title: "RAG architecture",
    summary:
      "Retrieval systems that ground answers in your data — built to scale for enterprises and startups.",
    capabilities: [
      "Retrieval pipelines",
      "Vector and hybrid search",
      "Enterprise integrations",
    ],
  },
  {
    id: "branding",
    title: "Brand & experience",
    summary:
      "Design branding and product experiences that make AI products feel considered and human.",
    capabilities: ["Brand systems", "Product design", "Design-to-build"],
  },
];
