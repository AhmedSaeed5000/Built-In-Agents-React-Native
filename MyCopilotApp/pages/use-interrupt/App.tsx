import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { MeetingChat } from "./src/MeetingChat";

const runtimeUrl = "http://10.0.2.2:8641/api/copilotkit"; // CHANGED: emulator host 10.0.2.2 and harness port (doc: localhost:8200); the quickstart's runtime (server.ts), as the page shows no agent code

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <MeetingChat />
    </CopilotKitProvider>
  );
}
