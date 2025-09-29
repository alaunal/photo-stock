# Photo Stock 🖼️

A modern, responsive web application for discovering, searching, and collecting high-quality photos, illustrations, and videos from Pixabay. Built with Next.js, TypeScript, and Tailwind CSS.


## ✨ Features

### 🎨 Modern Design
- **Dark Theme**: Sleek, modern interface with Vercel-inspired design
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Theme Toggle**: Switch between light and dark modes
- **Smooth Animations**: Hover effects and transitions throughout

### 🔍 Advanced Search & Discovery
- **Smart Search**: Real-time search with debounced input
- **Category Filtering**: Browse by photos, illustrations, or videos
- **Advanced Filters**: Filter by orientation, category, and minimum size
- **Multiple Sort Options**: Sort by popularity, latest, or editor's choice
- **Infinite Scroll**: Seamless content loading as you browse

### 📱 Content Management
- **Personal Collections**: Save favorite items to your personal collection
- **Local Storage**: Persistent collections across browser sessions
- **Bulk Operations**: Clear all or remove individual items
- **Collection Stats**: Track your saved photos, illustrations, and videos

### 🖼️ Rich Media Experience
- **High-Quality Previews**: Crisp image and video thumbnails
- **Detailed Modal Views**: Full-screen media viewer with metadata
- **Multiple Download Options**: Various sizes and formats available
- **Video Playback**: Hover-to-play video previews
- **Creator Attribution**: Direct links to original Pixabay sources

### 🚀 Performance & UX
- **Server-Side Rendering**: Fast initial page loads with Next.js
- **Image Optimization**: Automatic image optimization and lazy loading
- **Error Handling**: Graceful error states and loading indicators
- **SEO Optimized**: Proper meta tags and structured data

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **API Integration**: [Pixabay API](https://pixabay.com/api/docs/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Pixabay API key (free registration at [Pixabay](https://pixabay.com/accounts/register/))

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd photo-stock
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Add your Pixabay API key to `.env.local`:
   ```env
   PIXABAY_API_KEY=your_pixabay_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `PIXABAY_API_KEY` | Your Pixabay API key for accessing the API | ✅ Yes |

### Getting a Pixabay API Key

1. Visit [Pixabay](https://pixabay.com/accounts/register/) and create a free account
2. Go to [API Documentation](https://pixabay.com/api/docs/)
3. Your API key will be displayed on the documentation page
4. Copy the key and add it to your `.env.local` file

## 📁 Project Structure

```
photo-stock/
├── app/                          # Next.js App Router pages
│   ├── api/                      # API routes
│   │   └── pixabay/             # Pixabay API integration
│   ├── collection/              # My Collection page
│   ├── illustrations/           # Illustrations page
│   ├── photos/                  # Photos page
│   ├── search/                  # Search results page
│   ├── vectors/                 # Vectors page
│   ├── videos/                  # Videos page
│   ├── globals.css              # Global styles and theme
│   ├── layout.tsx               # Root layout component
│   └── page.tsx                 # Home/Explore page
├── components/                   # Reusable components
│   ├── ui/                      # shadcn/ui components
│   ├── collection-grid.tsx      # Collection display grid
│   ├── featured-content.tsx     # Homepage featured content
│   ├── hero-section.tsx         # Homepage hero section
│   ├── media-detail-modal.tsx   # Media detail popup
│   ├── media-grid.tsx           # Photo/illustration grid
│   ├── navigation.tsx           # Main navigation
│   ├── search-toolbar.tsx       # Search filters toolbar
│   ├── theme-provider.tsx       # Theme context provider
│   └── video-grid.tsx           # Video display grid
├── lib/                         # Utility functions
│   ├── api-client.ts            # API client utilities
│   ├── store.ts                 # Zustand store configuration
│   └── utils.ts                 # General utilities
└── types/                       # TypeScript type definitions
    └── pixabay.ts               # Pixabay API types
```

## 🎯 Usage

### Navigation
- **Explore**: Homepage with featured content and search
- **Photos**: Browse and search photos specifically
- **Illustrations**: Browse and search illustrations
- **Videos**: Browse and search videos with preview
- **My Collection**: View and manage saved items

### Search & Filtering
1. Use the search bar on any page to find specific content
2. Apply filters using the toolbar on search pages:
   - **Media Type**: Photos, illustrations, or videos
   - **Category**: Nature, business, technology, etc.
   - **Orientation**: All, horizontal, or vertical
   - **Sort**: Popularity, latest, or editor's choice

### Managing Collections
1. **Add to Collection**: Click the heart icon on any media item
2. **View Collection**: Click "My Collection" in the navigation
3. **Remove Items**: Click the heart icon again or use remove button
4. **Clear All**: Use the "Clear All" button in your collection

### Downloading Media
1. Click on any media item to open the detail modal
2. Choose from available download sizes
3. Click the download button for your preferred size
4. Media will download directly to your device

## 🔧 API Integration

The app integrates with the Pixabay API to provide:

- **Search Functionality**: Real-time search across millions of media items
- **Category Browsing**: Organized content by categories
- **High-Quality Media**: Access to various sizes and formats
- **Metadata**: Creator information, tags, and statistics
- **Rate Limiting**: Respectful API usage with built-in rate limiting

### API Endpoints

- `GET /api/pixabay` - Search photos and illustrations
- `GET /api/pixabay/videos` - Search videos

## 🎨 Customization

### Theme Customization
Edit `app/globals.css` to customize the color scheme:

```css
@theme inline {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  --primary: 210 40% 98%;
  /* Add your custom colors */
}
```

### Component Styling
All components use Tailwind CSS classes and can be easily customized by modifying the className props.


## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Pixabay](https://pixabay.com/) for providing the amazing API and media content
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful UI components
- [Vercel](https://vercel.com/) for the design inspiration and hosting platform
- [Lucide](https://lucide.dev/) for the clean and consistent icons

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) page for existing solutions
2. Create a new issue with detailed information
3. Reach out via the repository discussions

---

**Built with ❤️ using Next.js and TypeScript**
