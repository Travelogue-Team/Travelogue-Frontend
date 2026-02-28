# Vite + React + Bootstrap + Leaflet + Tiptap Starter (JSX)

A modern React starter template with **JavaScript (JSX)**, featuring interactive maps with Leaflet and a rich text editor with Tiptap.

## Features

- ⚡ **Vite** - Fast development and optimized builds
- ⚛️ **React 19** - Latest React with concurrent features
- 🎨 **Bootstrap 5** - Responsive UI components
- 🗺️ **Leaflet** - Interactive maps with React-Leaflet
- 📝 **Tiptap** - Extensible rich text editor
- 🔧 **JavaScript (JSX)** - No TypeScript, pure JavaScript
- 🧪 **Vitest** - Unit testing with React Testing Library
- 📦 **ESLint + Prettier** - Code quality and formatting

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server (port 3000) |
| `npm run host` | Start with network access |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm test` | Run tests |
| `npm run test:ui` | Run tests with UI |
| `npm run lint` | Check ESLint and Prettier |
| `npm run lint:fix` | Fix ESLint and format code |
| `npm run format` | Format with Prettier |

## Project Structure

```
src/
├── layouts/          # Page layouts
│   └── MainLayout.jsx
├── pages/            # Route pages
│   ├── HomePage.jsx
│   ├── MapPage.jsx
│   └── EditorPage.jsx
├── App.jsx           # Root component with routing
├── main.jsx          # Entry point
├── index.scss        # Global styles
├── App.test.jsx      # Sample tests
└── test/
    └── setup.js      # Test configuration
```

## Pages

### Home (`/`)
Landing page with feature overview and navigation cards.

### Map (`/map`)
Interactive Leaflet map featuring:
- Click to add markers
- Pre-loaded London landmarks
- Location list sidebar
- Delete markers
- Popup information

### Editor (`/editor`)
Tiptap rich text editor with:
- Bold, italic, underline, strikethrough
- Headings (H1, H2, H3)
- Bullet and numbered lists
- Text alignment
- Floating menu for quick formatting
- Bubble menu for selected text
- Export to HTML
- Character and word count

## Customization

### Adding Map Markers
Edit `initialLocations` in `src/pages/MapPage.jsx`:

```javascript
const initialLocations = [
  {
    id: 1,
    lat: 51.505,
    lng: -0.09,
    title: 'My Location',
    description: 'Description here',
    type: 'museum' // 'restaurant' | 'park' | 'museum' | 'shop'
  }
]
```

### Extending the Editor
Add Tiptap extensions in `src/pages/EditorPage.jsx`:

```javascript
import Image from '@tiptap/extension-image'

const editor = useEditor({
  extensions: [
    StarterKit,
    Image, // Add image support
    // ... other extensions
  ]
})
```

## Styling

Uses Bootstrap 5 with custom SCSS. Key features:
- CSS variables for theming
- Custom scrollbar styling
- Hover effects on cards
- Responsive breakpoints

## Testing

```bash
# Run tests
npm test

# Run tests with UI
npm run test:ui

# Run tests in watch mode
npm test -- --watch
```

## Environment Variables

Create `.env` files for different environments:

```bash
# .env.development
VITE_API_URL=http://localhost:3001

# .env.production
VITE_API_URL=https://api.example.com
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL
```

## Deployment

### Build
```bash
npm run build
```

Output is in `dist/` directory. Deploy to:
- Vercel
- Netlify
- GitHub Pages
- Any static host

## Differences from TypeScript Version

This is the **JavaScript (JSX)** version. Key differences:
- Files use `.jsx` extension instead of `.tsx`
- No type annotations or interfaces
- No TypeScript configuration files
- Simpler ESLint config (no TypeScript parser)
- All dependencies are JavaScript-only

## License

MIT
