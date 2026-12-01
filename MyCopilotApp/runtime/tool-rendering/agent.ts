// ADDED: the page's backend tool (./server-tools.ts, verbatim) is a TanStack AI `weather` tool, which needs a TanStack
// factory agent the page never shows, and its name and fields don't match the page's renderer (`get_weather`,
// `location`, `temperature`). Stand-in: a Built-in Agent server tool (Server Tools page, defineTool) under the
// renderer's name, so the page's renderers get a call to draw. See FINDINGS.md.
import { BuiltInAgent, defineTool } from "@copilotkit/runtime/v2";
import { z } from "zod";

const getWeather = defineTool({
  name: "get_weather",
  description: "Get the current weather for a location",
  parameters: z.object({
    location: z.string().describe("The location's name"),
  }),
  execute: async ({ location }) => {
    return { temperature: 72, condition: "sunny", location };
  },
});

export const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  tools: [getWeather],
  maxSteps: 2,
});
