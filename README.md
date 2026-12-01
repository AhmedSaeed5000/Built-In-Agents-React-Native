# Built-in Agent + React Native: CopilotKit docs QA harness

QA harness for https://docs.copilotkit.ai/react-native/built-in-agent. Every reachable doc page is a screen in a real React Native app (Android), with the doc's snippets pasted **verbatim**; every page that works as documented gets a clip of a reader following it. Defects are listed in [FINDINGS.md](FINDINGS.md). The only allowed edits are marked `CHANGED:` or `ADDED:`.

The agent is CopilotKit's `BuiltInAgent` inside the Copilot Runtime: there is no separate agent server.

## Layout

```
MyCopilotApp/   the app from the quickstart's `npx @react-native-community/cli init MyCopilotApp`
  index.js, server.ts         the quickstart, verbatim (server.ts = the quickstart's Copilot Runtime, 8641)
  App.tsx, pages/index.ts     harness router: copilotqa://page/<id> opens pages/<id>/App.tsx
  pages/<id>/                 one folder per doc page (its App.tsx and src/ files)
  runtime/<id>/               a guide page's own Built-in Agent code (verbatim, file locations marked)
  runtime/pages-server.ts     page runtimes (8642): each of those agents as `default` at /<id>/api/copilotkit
autorecorder/   clip recorder: doc + code in Chromium, demo on the emulator (actions/android.actions.ts)
tools/          probe-android.mts + probe-prompts.json (Android probe), build-apk.sh, ci/*.sh
doc-snapshot/   docs snapshot used by the drift check
assignment.json per-page status, findings and clip links
start-all.sh    starts every server on the harness ports (never 3000 / 8000)
```

Pages that show no agent code of their own use the quickstart's runtime (8641).

## Run

1. Key: `MyCopilotApp/.env` with `OPENAI_API_KEY=...` (see `.env.example`).
2. `cd MyCopilotApp && npm install`, `cd autorecorder && npm install`.
3. Start an Android emulator (x86_64), then `bash tools/build-apk.sh` (builds and installs the debug APK).
4. `bash start-all.sh` (Metro 8640, runtimes 8641/8642; it boots the emulator and installs the APK unless `NO_EMU=1`).
5. Open a page: `adb shell am start -a android.intent.action.VIEW -d copilotqa://page/<id> com.mycopilotapp`.
6. Probe a page: `cd autorecorder && npm run probe -- <id>`. Film a ✅ page: `npm run record -- --pages=<id>` (starts the device mirror on 8649).
