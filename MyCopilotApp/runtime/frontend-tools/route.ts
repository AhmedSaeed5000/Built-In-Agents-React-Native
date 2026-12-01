// CHANGED: file location (doc: app/api/copilotkit/[[...slug]]/route.ts, a Next.js route file on a React Native page);
// the harness page runtime (runtime/pages-server.ts, port 8642) imports the agent from here.
import { BuiltInAgent } from "@copilotkit/runtime/v2";
import { SYSTEM_PROMPT } from "./prompts"; // ADDED: the page uses SYSTEM_PROMPT here and defines it in prompts.ts, with no import

const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  prompt: SYSTEM_PROMPT,
});

export { builtInAgent }; // ADDED: hand the agent to the harness page runtime (runtime/pages-server.ts)
