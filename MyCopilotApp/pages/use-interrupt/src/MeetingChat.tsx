// ADDED: the page's App.tsx imports ./src/MeetingChat, which the page never shows. This file mounts the page's
// Approve / Cancel example (ApprovalPanel, verbatim below) next to the rendered chat.
import { Button, Text, View } from "react-native";
import { CopilotChat } from "@copilotkit/react-native/components"; // ADDED: the rendered chat
import { useInterrupt } from "@copilotkit/react-native/headless";

function ApprovalPanel() {
  const element = useInterrupt({
    renderInChat: false,
    render: ({ interrupt, resolve, cancel }) => (
      <View style={{ padding: 12, gap: 8 }}>
        <Text>{interrupt?.message ?? "Approve this action?"}</Text>
        <Button title="Approve" onPress={() => resolve({ approved: true })} />
        <Button title="Cancel" onPress={() => cancel()} />
      </View>
    ),
  });

  return element;
}

// ADDED: the MeetingChat the page's App.tsx imports.
export function MeetingChat() {
  return (
    <View style={{ flex: 1, paddingTop: 32 }}>
      <ApprovalPanel />
      <CopilotChat />
    </View>
  );
}
