// ADDED: the Shared State page uses SYSTEM_PROMPT in its route.ts and never defines it. Its "Seed the state" step, the
// only place that shows the model the state's shape, is web code (app/page.tsx, @copilotkit/react-core/v2, `todos`),
// not React Native, and seeds no `notes`. This stand-in names the key NotesCard reads. See FINDINGS.md.
export const SYSTEM_PROMPT = `You are a helpful assistant.

Keep short notes about the user in your shared state, under \`notes\` (an array of strings).
When the user tells you something to remember, add it to \`notes\` and keep the notes already there.`;
