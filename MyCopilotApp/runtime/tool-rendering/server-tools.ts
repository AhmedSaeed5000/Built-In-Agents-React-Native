// CHANGED: file location (doc: src/lib/factory/server-tools.ts). Kept verbatim and NOT wired: it needs @tanstack/ai (not
// installed: no step on the page installs it) and a TanStack factory agent the page never shows, and it defines
// `weather` (city -> tempF), while the page's renderer is for `get_weather` (location -> temperature). The harness
// agent is in ./agent.ts. See FINDINGS.md.
import { z } from "zod";
import { toolDefinition } from "@tanstack/ai";

export const weatherTool = toolDefinition({
  name: "weather",
  description: "Get current weather for a city",
  inputSchema: z.object({
    city: z.string(),
  }),
}).server(async ({ city }) => ({
  city,
  tempF: 72,
  condition: "Partly cloudy",
  humidity: 0.45,
}));
