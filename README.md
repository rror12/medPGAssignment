# Nexara Motors — AI-Navigated Car Website

## Live URL
[Add Vercel URL here](https://vercel.com)

## Setup Instructions
1. Clone the repo
2. Run `npm install`
3. Create `.env` file with `VITE_GEMINI_API_KEY=your_key`
4. Run `npm run dev`
5. For deployment: push to GitHub, connect to Vercel, add env variable `GEMINI_API_KEY`

## Stack & Why
- React + Vite: Fast, component-based, easy state management
- Tailwind CSS: Rapid styling, responsive by default
- Gemini API: Excellent instruction-following and JSON structure output natively supported
- Vercel: Free tier, serverless functions, auto-deploy from GitHub

## Query Types Supported
1. Filter by type/price — "Show me SUVs under 20 lakhs"
2. Compare models — "Compare Apex and Crest"
3. Book test drive — "Book a test drive for Volt this Saturday in Mumbai"
4. Family recommendation — "Which car is best for a family of 5?"
5. Currency change — "Show prices in dollars"
6. Feature details — "Tell me about the Terra's features"
7. General info — "What's your most affordable car"

## What I'd Build Next
- Real backend with booking confirmations via email
- User authentication and saved preferences
- Voice input with Web Speech API
- More car models and 360° image viewer
