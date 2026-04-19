# PROMPTS.md — AI Coding Assistant Prompts Used

## Prompt 1
**Prompt:** "Build a React component for a car dealership hero section with a full-screen gradient background, brand name Nexara Motors, tagline, and an AI chat input bar at the bottom"
**Worked first time?** Yes
**What I changed:** Adjusted the color palette to match the spec exactly (Deep Navy `#0A1628` and Electric Cyan `#00D4FF`).

## Prompt 2
**Prompt:** "Create a global context in React to store state for active filters, currency selected, comparison models, highlighted components, and booking form data."
**Worked first time?** Yes
**What I changed:** Organized the state hooks neatly inside `AppContext.jsx` and added a custom hook for easier imports.

## Prompt 3
**Prompt:** "Write a utility function in JS `executeAction(action, payload, setters)` that takes Claude's structured JSON output and dispatches state changes to React context."
**Worked first time?** Yes
**What I changed:** Added reset logic for highlighted elements so previous highlights disappear on new commands.

## Prompt 4
**Prompt:** "Create an `AIAssistant` chat widget fixed to bottom-right that calls Anthropic API and executes the UI actions based on function mapping."
**Worked first time?** No
**What I changed:** The AI sometimes hallucinates a markdown JSON block. Added parsing logic to extract clean JSON safely from inside markdown formatting. Added smooth scrolling `scrollIntoView()` functionality to target sections.

## Prompt 5
**Prompt:** "Build a Vercel serverless function `/api/chat.js` to securely hide the Anthropic API key and proxy user query to Claude using specific system prompt."
**Worked first time?** Yes
**What I changed:** Configured it to support `process.env.VITE_ANTHROPIC_API_KEY` for local Vite compatibility while keeping it standard for Vercel.

## Prompt 6
**Prompt:** "Build the `Comparison.jsx` table that lists models side-by-side up to 3 cars, reacting live to `compareModels` state changes with fallback empty columns."
**Worked first time?** Yes
**What I changed:** Added styled column headers to highlight differences visually.
