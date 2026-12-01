// ADDED: Copilot Runtime for the guide pages that show their own Built-in Agent (port 8472). Each page's agent code is
// in runtime/<page>/ (verbatim, with the file locations and imports marked); this server mounts one runtime per page at
// /<page>/api/copilotkit, with the page's agent as `default` (the id the page's chat uses). Pages that show no agent
// code use the quickstart's runtime (server.ts, 8471). Built like the quickstart's server.ts
// (createCopilotNodeListener, cors: true).
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { builtInAgent as frontendTools } from "./frontend-tools/route";
import { builtInAgent as toolBased } from "./tool-based/route";
import { builtInAgent as toolRendering } from "./tool-rendering/agent";
import { builtInAgent as sharedState } from "./shared-state/route";
import { builtInAgent as serverTools } from "./server-tools/copilotkit";
import { builtInAgent as mcpServers } from "./mcp-servers/copilotkit";
import { agent as modelSelection } from "./model-selection/agent";
import { agent as advancedConfiguration } from "./advanced-configuration/agent";

const PAGES = {
  "frontend-tools": frontendTools,
  "tool-based": toolBased,
  "tool-rendering": toolRendering,
  "shared-state": sharedState,
  "server-tools": serverTools,
  "mcp-servers": mcpServers,
  "model-selection": modelSelection,
  "advanced-configuration": advancedConfiguration,
};

type Listener = (req: IncomingMessage, res: ServerResponse) => unknown;
const listeners: [string, Listener][] = Object.entries(PAGES).map(([page, agent]) => {
  const runtime = new CopilotRuntime({ agents: { default: agent } });
  return [`/${page}/`, createCopilotNodeListener({ runtime, basePath: `/${page}/api/copilotkit`, cors: true }) as Listener];
});

const port = Number(process.env.PORT ?? 8472);
createServer((req, res) => {
  const hit = listeners.find(([prefix]) => (req.url ?? "").startsWith(prefix));
  if (hit) return hit[1](req, res);
  res.writeHead(req.url === "/" ? 200 : 404, { "content-type": "text/plain" });
  res.end(req.url === "/" ? "page runtimes: " + Object.keys(PAGES).join(", ") : "not found");
}).listen(port, () => console.log(`page runtimes listening at http://localhost:${port}/<page>/api/copilotkit`));
