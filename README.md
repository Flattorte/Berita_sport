## Run Locally

### Option 1: Local development

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

### Option 2: Docker Compose

**Prerequisites:** Docker Desktop or Docker Engine

1. Start the full stack:
   `docker compose up --build`
2. Open the app at http://localhost:3000
3. Open phpMyAdmin at http://localhost:8080

If you want to stop the stack later, run:
`docker compose down`