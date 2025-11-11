# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is **Nano Banana**, an AI-powered image editing application that allows users to transform images using natural language prompts. Built with Next.js 16, React 19, and TypeScript, it integrates with Google's Gemini 2.5 Flash Image API via OpenRouter to generate edited images based on text descriptions.

## Development Commands

```bash
# Install dependencies
npm install

# Run development server (localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Architecture

### Tech Stack
- **Framework**: Next.js 16.0.0 (App Router)
- **React**: 19.2.0 with React Server Components
- **TypeScript**: Strict mode enabled
- **Styling**: Tailwind CSS 4.1.9 with CSS variables for theming
- **UI Components**: shadcn/ui (New York style) + Radix UI primitives
- **AI Integration**: OpenAI SDK connecting to OpenRouter (Gemini 2.5 Flash Image)
- **Analytics**: Vercel Analytics

### Directory Structure

```
app/
  ├── api/generate/route.ts    # API route for image generation
  ├── layout.tsx               # Root layout with fonts and analytics
  ├── page.tsx                 # Main landing page
  └── globals.css              # Global styles and Tailwind directives

components/
  ├── ui/                      # shadcn/ui components (50+ components)
  ├── image-upload.tsx         # Main image upload and editing interface
  ├── hero-section.tsx         # Landing page hero
  ├── navigation.tsx           # Site navigation
  ├── cases-showcase.tsx       # Example use cases
  ├── testimonials.tsx         # User testimonials
  ├── faq.tsx                  # FAQ section
  └── footer.tsx               # Site footer

lib/
  └── utils.ts                 # Utility functions (cn helper for className merging)

hooks/
  ├── use-mobile.ts            # Mobile detection hook
  └── use-toast.ts             # Toast notification hook
```

### Key Architecture Patterns

**1. AI Image Generation Flow**
- User uploads image via drag-and-drop or file selection
- Image converted to base64 data URL in browser (components/image-upload.tsx:19-24)
- POST request sent to `/api/generate` with image data and text prompt
- Backend (app/api/generate/route.ts) uses OpenAI SDK to call OpenRouter API
- Gemini 2.5 Flash Image model processes request with `modalities: ["image", "text"]`
- Generated image URL returned and displayed in output gallery

**2. OpenRouter Integration**
- Base URL: `https://openrouter.ai/api/v1`
- Model: `google/gemini-2.5-flash-image-preview`
- API key stored in `.env.local` as `OPENROUTER_API_KEY`
- Custom headers include HTTP-Referer and X-Title for OpenRouter tracking
- Critical: Must specify `modalities` parameter to receive image output

**3. Component Architecture**
- Client components use `"use client"` directive (all interactive components)
- Server components by default (layout.tsx, page.tsx)
- Path aliases configured: `@/*` maps to root directory
- shadcn/ui components use `cn()` utility for conditional className merging

**4. Styling System**
- Tailwind CSS with CSS variables for theming
- Color scheme defined in globals.css using HSL values
- Components use semantic tokens (primary, secondary, foreground, background, etc.)
- Responsive design with mobile-first approach

## Important Configuration Notes

### TypeScript Configuration
- `ignoreBuildErrors: true` is enabled in next.config.mjs (line 4)
- This allows builds to succeed despite type errors
- When fixing TypeScript issues, ensure type safety without breaking builds

### Image Handling
- Next.js Image optimization is disabled (`unoptimized: true`)
- Images are handled as base64 data URLs for AI processing
- Generated images from API are displayed directly via URL or data URI

### Environment Variables
Required in `.env.local`:
```
OPENROUTER_API_KEY=sk-or-v1-...
```

## Working with the API Route

The `/api/generate` route (app/api/generate/route.ts) is the core of the application:

1. **Request Format**:
   - Method: POST
   - Content-Type: application/json
   - Body: `{ image: string, prompt: string }`
   - `image` should be a data URL or base64 string

2. **Response Structure**:
   ```typescript
   {
     success: true,
     result: string,           // Image URL or data URI
     generatedImage: string    // Same as result
   }
   ```

3. **Error Handling**:
   - Returns detailed error messages in development
   - Logs full API responses to console
   - Check server logs for debugging API issues

4. **API Response Parsing**:
   - The Gemini API returns images in `message.images[]` array
   - Each image object: `{type: "image_url", image_url: {url: "..."}}`
   - Fallback to text content if no images generated

## UI Component System

This project uses **shadcn/ui** with the following configuration:
- Style: `new-york`
- Base color: `neutral`
- CSS variables enabled for theming
- Icon library: `lucide-react`

### Adding New shadcn Components
```bash
npx shadcn@latest add [component-name]
```

Components are automatically added to `components/ui/` with proper aliases.

## Development Workflow

### When Adding Features:
1. Client-side components go in `components/` with `"use client"`
2. Use existing UI components from `components/ui/`
3. Follow the pattern in `image-upload.tsx` for state management
4. API routes follow Next.js 16 App Router conventions

### When Modifying AI Integration:
1. Test changes with small images first (faster iteration)
2. Check console logs for full API responses
3. The `modalities` parameter is required for image generation
4. Handle both image URLs and text responses gracefully

### Styling Guidelines:
- Use Tailwind utility classes
- Prefer semantic color tokens over hardcoded colors
- Use `cn()` helper for conditional classes
- Follow mobile-first responsive design patterns

## Known Considerations

- Build errors are suppressed via `ignoreBuildErrors: true` - use caution when refactoring TypeScript
- API responses may vary - always handle both image and text content
- Image upload size should be reasonable for browser base64 encoding
- The app expects `process.env.OPENROUTER_API_KEY` to be set at runtime
