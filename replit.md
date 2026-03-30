# Business Born

A React + Vite web application.

## Stack

- **Frontend**: React 18, Vite 6
- **Language**: JavaScript (JSX)
- **Port**: 5000

## Project Structure

```
├── index.html          # HTML entry point
├── vite.config.js      # Vite configuration (host 0.0.0.0, port 5000)
├── package.json
└── src/
    ├── main.jsx        # React entry point
    ├── App.jsx         # Root component
    ├── App.css         # Component styles
    └── index.css       # Global styles
```

## Running

The app runs via the "Start application" workflow using `npm run dev`.
It is configured to listen on `0.0.0.0:5000` with all hosts allowed for Replit proxy compatibility.

## Deployment

Build command: `npm run build`
Run command: `npm run preview -- --host 0.0.0.0 --port 5000`
