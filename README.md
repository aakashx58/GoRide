# goride

AI Studio applet built with [Next.js](https://nextjs.org) 15, React 19, Tailwind CSS 4, and Bun.

<img width="1915" height="894" alt="image" src="https://github.com/user-attachments/assets/13075c87-855c-4780-84da-b33c2c65d7d3" />

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (recommended) or npm/yarn/pnpm
- A [Gemini API key](https://aistudio.google.com/apikey) (for AI features)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd goride

# Install dependencies
bun install
```

### Environment Setup

Copy the example environment file and fill in your values:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your API keys:

```env
GEMINI_API_KEY="your_gemini_api_key"
APP_URL="http://localhost:3000"
```

### Development

Start the Next.js development server:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the app.

### Build

Build the application for production:

```bash
bun build
```

### Start Production Server

Run the built application in production mode:

```bash
bun start
```

### Lint

Run ESLint to check for code issues:

```bash
bun lint
```

## Project Structure

```
goride/
├── app/              # Next.js App Router pages and routes
├── components/       # React components
├── hooks/            # Custom React hooks
├── lib/              # Utility libraries and helpers
├── public/           # Static assets
├── .env.example      # Example environment variables
├── next.config.ts    # Next.js configuration
├── tailwind.config.* # Tailwind CSS configuration
├── tsconfig.json     # TypeScript configuration
└── package.json      # Project dependencies and scripts
```

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **UI Library:** React 19
- **Styling:** Tailwind CSS 4, shadcn/ui
- **Animations:** Motion (Framer Motion)
- **Forms:** React Hook Form
- **Icons:** Lucide React
- **AI:** Google Gemini (@google/genai)
- **Package Manager:** Bun

## Deployment

This app is designed to run as an AI Studio applet. It can be deployed to any platform that supports Next.js standalone output (e.g., Vercel, Cloud Run, Docker).

## License

Private - all rights reserved.
