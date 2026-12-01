// ADDED: the page's System prompt snippet as a file (its first snippet, under src/copilotkit.ts, uses searchDocs and
// createTicket, which this page never defines).
import { BuiltInAgent } from "@copilotkit/runtime/v2"; // ADDED: import (the page never shows one)

const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  prompt: "You are a customer support agent for Acme Corp. Be concise and helpful. Always check the knowledge base before answering.",
});

export { agent }; // ADDED: hand the agent to the harness page runtime (runtime/pages-server.ts)
