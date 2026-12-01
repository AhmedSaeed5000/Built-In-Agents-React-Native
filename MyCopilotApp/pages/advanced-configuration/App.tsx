// ADDED: this page gives no frontend; the rendered chat on the page's System prompt agent (runtime/advanced-configuration/agent.ts).
// Provider set up as in the quickstart (CopilotKitProvider from /headless, runtimeUrl).
import { View } from "react-native";
import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { CopilotChat } from "@copilotkit/react-native/components";

const runtimeUrl = "http://10.0.2.2:8642/advanced-configuration/api/copilotkit"; // CHANGED: emulator host 10.0.2.2, harness port; this page's agent (runtime/pages-server.ts)

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <View style={{ flex: 1, paddingTop: 32 }}>
        <CopilotChat />
      </View>
    </CopilotKitProvider>
  );
}
