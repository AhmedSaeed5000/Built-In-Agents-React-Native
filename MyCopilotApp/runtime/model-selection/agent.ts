// ADDED: the page's first snippet (OpenAI) as a file; the page gives no file name or import.
import { BuiltInAgent } from "@copilotkit/runtime/v2"; // ADDED: import (the page's later snippets import it from here)

const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
});

export { agent }; // ADDED: hand the agent to the harness page runtime (runtime/pages-server.ts)
