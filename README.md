# Kidzvidz Desktop Help

A modern, Apple Tips-style help app for Kidzvidz, built with Electron and React.

## Features

- **Light & Dark Mode**: Toggle between light and dark themes, with persistent preference
- **Search**: Quickly find help articles by title or content
- **Categories**: Browse help content organized by category (Getting Started, Features, Settings, etc.)
- **Responsive Design**: Clean, modern UI inspired by Apple's native apps
- **Web Integration**: Fetches help content from kidzvidz.uk/help

## Setup

1. Install dependencies:
```bash
npm install
```

2. Build the React app:
```bash
npm run build
```

3. Start the app:
```bash
npm start
```

## Development

For development with auto-rebuild:
```bash
npm run dev
```

## Project Structure

```
kidzvidz_c/
├── main.js              # Electron main process
├── preload.js           # Electron preload script
├── build.js             # Build script for bundling React
├── public/
│   ├── index.html       # Main HTML file
│   └── app.js           # Bundled React app (generated)
└── src/
    ├── App.jsx          # Main React component
    ├── App.css          # App styles
    ├── index.jsx        # React entry point
    ├── index.css        # Global styles
    └── components/
        ├── Header.jsx   # Search and theme toggle
        ├── Header.css
        ├── Sidebar.jsx  # Navigation categories
        ├── Sidebar.css
        ├── HelpContent.jsx  # Main content display
        └── HelpContent.css
```

## API Integration

The app fetches help content from `https://kidzvidz.uk/help/api/{category}`. The API should return JSON in this format:

```json
[
  {
    "id": "unique-id",
    "title": "Article Title",
    "description": "Short description",
    "icon": "✨",
    "date": "July 19, 2026",
    "readTime": 5,
    "content": "<html>Article content here</html>",
    "image": "https://example.com/image.jpg"
  }
]
```

## Customization

### Theme Colors

Edit the CSS files in `src/components/` to customize colors:
- Light mode: Change the white (#ffffff) and light gray (#f5f5f7) colors
- Dark mode: Modify the dark colors in `body.dark` selectors

### Categories

Add or remove categories in `src/components/Sidebar.jsx` in the `categories` array.

## Building for Distribution

To create a production build, you can use `electron-builder`:

```bash
npm install --save-dev electron-builder
```

Then add to package.json:
```json
{
  "build": {
    "appId": "com.kidzvidz.desktop-help",
    "productName": "Kidzvidz Desktop Help",
    "files": [
      "main.js",
      "preload.js",
      "public/**/*",
      "node_modules/**/*"
    ]
  }
}
```

## License

ISC
