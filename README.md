# HiCrew Website

Official landing page for the HiCrew Virtual Airline Management System.

## About

This is the marketing and documentation website for HiCrew, showcasing the open-source virtual airline management ecosystem including:

- Backend API
- Frontend Templates
- HiACARS (in development)
- Community and resources

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS 4
- Framer Motion
- Lucide React Icons

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

This site is configured for GitHub Pages deployment.

```bash
# Deploy to GitHub Pages
npm run deploy
```

### GitHub Pages Setup

1. Go to your repository settings
2. Navigate to Pages section
3. Source: Deploy from a branch
4. Branch: `gh-pages` / `root`
5. Save

The site will be available at: `https://yourusername.github.io/hicrew/`

## Configuration

The base URL is configured in `vite.config.js`. Update it if your repository name is different:

```javascript
export default defineConfig({
  base: '/hicrew/', // Change this to match your repo name
  // ...
})
```

## License

MIT License - feel free to use this as a template for your own projects.
