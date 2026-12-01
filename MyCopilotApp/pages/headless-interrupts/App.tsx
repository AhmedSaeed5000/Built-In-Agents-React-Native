// ADDED: the page has no code at all (only a callout: interrupts are unavailable on the Built-in Agent); the rendered chat on the quickstart's agent.
// Provider set up as in the quickstart (CopilotKitProvider from /headless, runtimeUrl).
import { View } from "react-native";
import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { CopilotChat } from "@copilotkit/react-native/components";

const runtimeUrl = "http://10.0.2.2:8471/api/copilotkit"; // CHANGED: emulator host 10.0.2.2, harness port; the quickstart's runtime (server.ts), as the page shows no agent code

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <View style={{ flex: 1, paddingTop: 32 }}>
        <CopilotChat />
      </View>
    </CopilotKitProvider>
  );
}
