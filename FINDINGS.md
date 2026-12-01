# Findings: CopilotKit docs, Built-in Agent + React Native

Open doc defects for https://docs.copilotkit.ai/react-native/built-in-agent. Page statuses come from the team's status document (Flow A2); each page is built verbatim in this harness, with no probing.

Stack: `@copilotkit/react-native` 1.90.2, `@copilotkit/runtime` 1.90.2 (`BuiltInAgent`, `openai:gpt-6-luna`), `@ag-ui/client` 1.0.5, React Native 0.88.1 (React Native CLI), React 19.3.0, Expo 58.0.26 (Expo modules), `react-native-streamdown` 0.3.0, `react-native-worklets` 0.14.0, `react-native-reanimated` 4.8.0, `@babel/core` 7.29.13 / `@babel/traverse` 7.29.14 (pinned; the app template declares `^7.25.2`) · Node 24.21.0, npm 11 · Android emulator (x86_64) · Microsoft Windows 11 Pro · docs snapshot 2026-12-01.

## Dev blockers

### [Pausing the Agent for Input](https://docs.copilotkit.ai/react-native/built-in-agent/human-in-the-loop/useInterrupt)

**#1** Interrupts are temporarily unavailable for the Built-in Agent, so `useInterrupt` never fires on this framework (team status document).
- **Doc:** "On the Built-in Agent, interrupts are temporarily unavailable. `useHumanInTheLoop` pauses on a tool call instead." The page still walks through `useInterrupt`, and its `App.tsx` imports `./src/MeetingChat`, which the page never shows.
- **Result:** the Approve / Cancel panel never appears; no Built-in Agent emits an interrupt.

### [Headless Interrupts](https://docs.copilotkit.ai/react-native/built-in-agent/human-in-the-loop/headless)

**#2** Interrupts are temporarily unavailable for the Built-in Agent, and the page has no code at all: only the callout saying so and the "When should I use this?" list (team status document).

## Minor notes

- **#3** Governed Action Approval UI (team status document: ⚠️ Working, filmed as ✅ by the owner's decision): the `send_email` tool definition is LangGraph Python; the page works with its `useHumanInTheLoop` path on the quickstart's agent (team status document).
- **#4** Frontend Tools: the agent step is the Components as Tools chart assistant (`SYSTEM_PROMPT` names `render_bar_chart`, which this page never defines, and never names `filter_tasks`); the prose says `useComponent` where the page uses `useFrontendTool` (team status document).
- **#5** Frontend Tools, Components as Tools, Shared State: the agent code is titled with Next.js paths (`app/api/copilotkit/[[...slug]]/route.ts`), and `route.ts` uses `SYSTEM_PROMPT` with no import from `prompts.ts`.
- **#6** Shared State: `SYSTEM_PROMPT` is used and never defined on the page, and the "Seed the state" step is web code (`app/page.tsx`, `@copilotkit/react-core/v2`, `todos`), so nothing tells the model about `notes`. The harness adds a prompt naming `notes` (`MyCopilotApp/runtime/shared-state/prompts.ts`, `ADDED:`).
- **#7** Tool Call Rendering: the backend tool shown is a TanStack AI `weather` tool (`city` -> `tempF`), which needs a TanStack factory agent the page never shows and does not match the renderer's `get_weather` / `location` / `temperature`. The harness keeps it verbatim (`runtime/tool-rendering/server-tools.ts`, not wired) and runs a `defineTool` `get_weather` stand-in (`runtime/tool-rendering/agent.ts`, `ADDED:`).
- **#8** Guide pages set `runtimeUrl = "http://localhost:8200/api/copilotkit"`; on the Android emulator `localhost` is the device (the comment points to the quickstart's `10.0.2.2`).
- **#9** Prebuilt Components / Markdown: `react-native-streamdown` needs `react-native-worklets` Bundle Mode (Babel plugin, Metro config, a Metro patch), only described in that library's own guide; without the patch the Metro bundle fails with `Failed to get the SHA-1 for: ...react-native-worklets/.worklets/<id>.js`.
- **#10** Markdown Rendering and Multimodal Attachments: the message list the snippets plug into is left to the reader (harness list added).
- **#11** A fresh install of `@babel/core` / `@babel/traverse` 7.29.16 makes every reply rendered with `@copilotkit/react-native/components` crash (`[Worklets] Tried to synchronously call a Remote Function`), as found in the OpenAI Agents React Native harness; pinned here to 7.29.13 / 7.29.14.
