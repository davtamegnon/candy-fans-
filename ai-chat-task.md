# Task: AI Chat Integration

- [ ] Planning & Setup
  - [ ] Add `openai` or `@google/genai` package to the project
  - [ ] Define required environment variable (e.g., `OPENAI_API_KEY`)
- [ ] Backend Implementation (`app/_actions/messages.ts`)
  - [ ] Initialize AI client
  - [ ] Create a system prompt generator based on creator's `bio`, `category`, and `tag`
  - [ ] Fetch recent chat history to provide context to the AI
  - [ ] Call the AI API defensively (with a timeout/fallback)
  - [ ] Replace static string with AI response in the `db.message.create` call
- [ ] UI/UX Refinements
  - [ ] Add a "typing..." indicator in `ChatClient.tsx` while waiting for the AI response
  - [ ] Optional: Randomize response delay slightly to feel more human
- [ ] Final Verification
  - [ ] Test context awareness (does the AI remember the last message?)
  - [ ] Test persona alignment (does the AI act like the specific creator?)
