# GDG Gurugram Website

A modern, responsive website for Google Developer Group (GDG) Gurugram built with React, TypeScript, and Firebase.

## Features

- Responsive design with Google's Material Design principles
- Information about GDG Gurugram, events, and activities
- Event listings and details
- Photo gallery of past events
- Contact form for inquiries
- Registration form for new members (coming soon)
- Firebase integration for data storage

## Tech Stack

- **Frontend**: React.js, TypeScript
- **Styling**: CSS with Google Sans font
- **Backend**: Firebase (Firestore)
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/gdg-gurugram-website.git
   cd gdg-gurugram-website
   ```

2. Install dependencies
   ```bash
   npm install
   # or
   yarn
   ```

3. Set up Firebase
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Firestore database
   - Copy your Firebase configuration
   - Create a `.env` file in the root directory based on `.env.example` and add your Firebase configuration

4. Start the development server
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
/
├── public/             # Static files
├── src/                # Source files
│   ├── assets/         # Images, fonts, etc.
│   ├── components/     # Reusable components
│   ├── firebase/       # Firebase configuration and services
│   ├── pages/          # Page components
│   ├── styles/         # CSS files
│   ├── App.tsx         # Main App component
│   └── main.tsx        # Entry point
├── .env.example        # Example environment variables
├── index.html          # HTML template
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
└── vite.config.ts      # Vite configuration
```

## Deployment

To build the project for production:

```bash
npm run build
# or
yarn build
```

The build artifacts will be stored in the `dist/` directory, ready to be deployed to any static hosting service like Firebase Hosting, Netlify, Vercel, etc.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgements

- Google Developer Groups program
- React.js community
- Firebase team