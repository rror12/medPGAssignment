# LEARNINGS.md

## What Was New to Me

- Implementing a structured JSON parsing pattern out of an LLM prompt to dynamically control React UI state. Building an LLM output exactly mapped to UI component triggers was fascinating.
- Dealing with the limitations of CORS and API Key exposure, ensuring the Google request was successfully proxied via Vercel serverless functions instead of letting the browser do it natively.
- Exploring Intersection Observer equivalents for component visibility (even though classic CSS scrolling matched the requirements effectively here).

## How I Figured It Out

- I heavily referenced how state interactions cascade using `useContext` so that a sibling (AI Chat Widget) could control everything elsewhere on the page immediately.
- Explored API documentation to learn proper response parsing — catching common hallucinated markdown wrappers that Claude might accidentally generate around the expected JSON schema.

## Sources Used

- Google API :
- Vercel serverless functions: https://vercel.com/docs/functions
- Tailwind CSS docs: https://tailwindcss.com/docs
- React Context Documentation
- MDN Web Docs for `scrollIntoView` behavior and event dispatching.

## What I Would Do Differently

- In the future, I would construct a robust action queue. Right now actions are executed synchronously, but if Claude was to send multiple actions at once, queuing them to provide a step-by-step UX might be more interesting (like scrolling first, then animating the filter fade out).
- Setting up a more complex typed schema validation layer (like Zod) against google's response rather than naive JS parameter checking.
