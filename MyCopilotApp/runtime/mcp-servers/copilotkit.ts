// CHANGED: file location (doc: src/copilotkit.ts); the harness page runtime (runtime/pages-server.ts) imports the agent from here.
import { BuiltInAgent } from "@copilotkit/runtime/v2";

const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  mcpServers: [
    {
      type: "sse",
      url: "https://my-mcp-server.example.com/sse",
    },
  ],
});

export { builtInAgent }; // ADDED: hand the agent to the harness page runtime (runtime/pages-server.ts)
