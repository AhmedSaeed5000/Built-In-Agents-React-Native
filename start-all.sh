#!/usr/bin/env bash
# CHANGED: starts the Built-in Agent + React Native harness on its harness ports (never 3000/8000).
#   8470 Metro (doc: npx react-native start, default 8081); the app reaches it at 10.0.2.2:8470
#   8471 the quickstart's Copilot Runtime (MyCopilotApp/server.ts, doc port 8200, its own PORT override)
#   8472 page runtimes (MyCopilotApp/runtime/pages-server.ts), one Built-in Agent per guide page that shows its own
#   8479 device mirror: started by the recorder itself (npm run record / npm run mirror), not here
# No agent server: the agent is CopilotKit's BuiltInAgent inside the Copilot Runtime.
# Usage: bash start-all.sh            servers + emulator (AVD $AVD, default qa_pixel) + install the app
#        NO_EMU=1 bash start-all.sh   servers only (CI: the workflow boots the emulator)
# Keys: MyCopilotApp/.env (OPENAI_API_KEY), written from 4-private/.env or by ci/write-env.sh.
cd "$(dirname "$0")"
mkdir -p logs
APP=MyCopilotApp
SDK="${ANDROID_HOME:-$LOCALAPPDATA/Android/Sdk}"
ADB="$SDK/platform-tools/adb"

if [ -z "${NO_EMU:-}" ] && ! "$ADB" devices | grep -q "emulator-"; then
  "$SDK/emulator/emulator" -avd "${AVD:-qa_pixel}" -no-window -no-audio -no-boot-anim -no-snapshot-save > logs/emulator.log 2>&1 &
fi

# Doc: export OPENAI_API_KEY=sk-... ; npx tsx server.ts
(cd "$APP" && set -a && . ./.env && set +a && PORT=8471 npx tsx server.ts > ../logs/runtime-8471.log 2>&1) &
(cd "$APP" && set -a && . ./.env && set +a && PORT=8472 npx tsx runtime/pages-server.ts > ../logs/runtime-8472.log 2>&1) &
(cd "$APP" && npx react-native start --port 8470 > ../logs/metro-8470.log 2>&1) &

if [ -z "${NO_EMU:-}" ]; then
  "$ADB" wait-for-device
  until [ "$("$ADB" shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = "1" ]; do sleep 3; done
  for s in window_animation_scale transition_animation_scale animator_duration_scale; do "$ADB" shell settings put global $s 0; done
  APK="$APP/android/app/build/outputs/apk/debug/app-debug.apk"
  if [ -f "$APK" ]; then
    until "$ADB" install -r "$APK" 2>&1 | grep -q Success; do sleep 10; done
  else
    echo "no APK yet: bash tools/build-apk.sh"
  fi
  # The APK's dev server host = Metro on the host machine.
  "$ADB" shell "run-as com.mycopilotapp sh -c 'mkdir -p shared_prefs && echo \"<?xml version=\\\"1.0\\\" encoding=\\\"utf-8\\\" standalone=\\\"yes\\\" ?><map><string name=\\\"debug_http_host\\\">10.0.2.2:8470</string></map>\" > shared_prefs/com.mycopilotapp_preferences.xml'"
  "$ADB" reverse tcp:8470 tcp:8470 || true
  echo "app ready; open a page: adb shell am start -a android.intent.action.VIEW -d copilotqa://page/<id> com.mycopilotapp"
fi
wait
