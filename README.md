# Books App - Next.js App Router

A modern book search application built with Next.js 15 and the App Router, featuring server actions and server components.

## Features

- **Server Actions**: Book search using Next.js server actions
- **Server Components**: Optimized rendering with server components
- **Type Safety**: Full TypeScript support
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Error Handling**: Comprehensive error boundaries and loading states
- **Google Books API**: Integration with Google Books API

## Project Structure

```
src/
├── app/
│   ├── actions/
│   │   └── search.ts          # Server actions for book search
│   ├── api/
│   │   └── books/
│   │       └── search/
│   │           └── route.ts   # API route for book search
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx               # Main page component
├── components/
│   ├── BookCard.tsx           # Server component for book display
│   ├── ErrorBoundary.tsx      # Error boundary component
│   ├── LoadingSpinner.tsx     # Loading spinner component
│   ├── SearchForm.tsx         # Client component for search form
│   └── SearchResults.tsx      # Server component for results
└── types/
    └── books.ts               # Shared TypeScript interfaces
```

## App Router Paradigm

This project demonstrates modern Next.js App Router patterns:

### Server Actions
- `src/app/actions/search.ts` - Server action for book search
- Handles Google Books API calls server-side
- Provides better security and performance

### API Routes
- `src/app/api/books/search/route.ts` - REST API endpoint
- Alternative to server actions for external API consumption
- Handles query parameters and error responses

### Server Components
- `BookCard.tsx` and `SearchResults.tsx` are server components
- Rendered on the server for better performance
- No client-side JavaScript for static content

### Client Components
- `SearchForm.tsx` uses `'use client'` directive
- Handles form interactions and state management
- Uses `useTransition` for optimistic updates

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. **Search for books:**
   - Type any book title, author, or keyword
   - Click "Search" or press Enter
   - Results display with book covers, titles, authors, and descriptions

2. **View book details:**
   - Each book card shows:
     - Cover image (if available)
     - Title and authors
     - Publication date
     - Average rating and review count
     - Book description

## API Integration

### Google Books API
- **No API key required** for basic usage (1,000 requests/day)
- **Free to use** for most applications
- **Search capabilities:**
  - Book titles
  - Author names
  - ISBN numbers
  - Subject categories
  - Publisher names

### Optional: API Key Setup
For higher rate limits (up to 100,000 requests/day):

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the "Books API"
4. Create credentials (API key)
5. Add to environment variables:
   ```env
   GOOGLE_BOOKS_API_KEY=your_api_key_here
   ```

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first CSS framework
- **Server Actions** - Modern form handling and data mutations
- **Server Components** - Optimized rendering and performance

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)
- [Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions)
- [Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
