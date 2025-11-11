# Nano Banana 🍌

An AI-powered image editing application that transforms images using natural language prompts. Built with Next.js 16, React 19, Supabase Authentication, and Google's Gemini 2.5 Flash Image API.

## Features

- 🎨 **AI Image Editing**: Transform images with simple text prompts
- 🔐 **GitHub Authentication**: Secure login with Supabase Auth
- ⚡ **Lightning Fast**: Powered by Gemini 2.5 Flash Image
- 📱 **Responsive Design**: Works on all devices
- 🎯 **Beautiful UI**: Built with shadcn/ui and Tailwind CSS

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **Authentication**: Supabase Auth
- **AI**: Google Gemini 2.5 Flash Image via OpenRouter

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase account
- A GitHub OAuth application
- An OpenRouter API key

### 1. Clone the Repository

```bash
git clone https://github.com/a534132549/Replicated-website-nano-banana.git
cd Replicated-website-nano-banana
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your credentials:

```env
# AI Image Generation
OPENROUTER_API_KEY=your_openrouter_api_key

# Authentication (Supabase)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Configure Supabase

1. **Create a Supabase Project**:
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Copy your project URL and anon key

2. **Enable GitHub Provider**:
   - In Supabase dashboard: Authentication → Providers
   - Enable GitHub
   - Copy the callback URL (e.g., `https://xxxxx.supabase.co/auth/v1/callback`)

### 5. Create GitHub OAuth App

1. Go to [GitHub Developer Settings](https://github.com/settings/applications/new)
2. Fill in:
   - **Application name**: Nano Banana (or your preferred name)
   - **Homepage URL**: `http://localhost:3000` (for dev)
   - **Authorization callback URL**: Your Supabase callback URL from step 4
3. Click "Register application"
4. Copy the Client ID and generate a Client Secret

### 6. Configure GitHub in Supabase

1. Return to Supabase dashboard → Authentication → Providers → GitHub
2. Paste your GitHub Client ID and Client Secret
3. Save

### 7. Get OpenRouter API Key

1. Sign up at [OpenRouter](https://openrouter.ai/)
2. Generate an API key
3. Add it to `.env.local`

### 8. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Sign In**: Click "Sign in with GitHub" in the navigation
2. **Upload Image**: Drag and drop or click to upload an image
3. **Enter Prompt**: Describe what you want to change
4. **Generate**: Click "Generate Now" to transform your image
5. **Download**: Save the generated images from the gallery

## Project Structure

```
├── app/
│   ├── api/               # API routes
│   │   └── generate/      # Image generation endpoint
│   ├── auth/              # Authentication routes
│   │   ├── callback/      # OAuth callback
│   │   ├── login/         # Login endpoint
│   │   └── logout/        # Logout endpoint
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── auth-button.tsx    # Login/logout button
│   ├── navigation.tsx     # Navigation bar
│   └── image-upload.tsx   # Main image editor
├── lib/
│   ├── supabase/          # Supabase clients
│   └── utils.ts           # Utility functions
└── middleware.ts          # Auth session management
```

## Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/a534132549/Replicated-website-nano-banana)

1. Click the button above or go to [Vercel](https://vercel.com)
2. Import your repository
3. Add environment variables:
   - `OPENROUTER_API_KEY`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

### Update GitHub OAuth

After deployment, update your GitHub OAuth app:
- Homepage URL: `https://your-app.vercel.app`
- Keep the Supabase callback URL the same

## Documentation

For detailed architecture and development guidelines, see [CLAUDE.md](./CLAUDE.md).

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues, please [open an issue](https://github.com/a534132549/Replicated-website-nano-banana/issues) on GitHub.

## Acknowledgments

- [Next.js](https://nextjs.org/)
- [Supabase](https://supabase.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [OpenRouter](https://openrouter.ai/)
- [Google Gemini](https://deepmind.google/technologies/gemini/)
