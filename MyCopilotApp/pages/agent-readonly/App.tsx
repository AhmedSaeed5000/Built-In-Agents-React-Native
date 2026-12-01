// ADDED: this page gives no App.tsx; it mounts ProfileScreen (sample props) next to the rendered chat.
// Provider set up as in the quickstart (CopilotKitProvider from /headless, runtimeUrl).
import { View } from "react-native";
import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { ProfileScreen } from "./src/ProfileScreen";
import { CopilotChat } from "@copilotkit/react-native/components";

const runtimeUrl = "http://10.0.2.2:8641/api/copilotkit"; // CHANGED: emulator host 10.0.2.2, harness port; the quickstart's runtime (server.ts), as the page shows no agent code

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <View style={{ flex: 1, paddingTop: 32 }}>
        <ProfileScreen userName="Alex" timezone="Europe/Berlin" recentActivity={["Opened invoice 1042", "Paid invoice 1038"]} />
        <CopilotChat />
      </View>
    </CopilotKitProvider>
  );
}
