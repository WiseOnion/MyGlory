# MyGlory

A platform connecting clients with professional hair stylists for booking appointments and managing services.

## Features

### For Clients
- Browse and search for stylists by location and specialty
- View stylist profiles, portfolios, and reviews
- Book appointments directly through the app
- Manage upcoming and past appointments
- Leave reviews and ratings

### For Stylists
- Create and manage professional profiles
- Showcase portfolio and services
- Manage appointments and availability
- Track earnings and client reviews
- Communicate with clients

## Tech Stack

- **Frontend**: React 18 with React Router
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Context
- **API**: RESTful API with custom service layer

## Project Structure

```
myglory/
├── public/
│   ├── index.html
│   └── assets/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable UI components
│   │   ├── layout/          # Layout components
│   │   ├── client/          # Client-specific components
│   │   └── stylist/         # Stylist-specific components
│   ├── pages/               # Page components
│   │   ├── client/          # Client pages
│   │   ├── stylist/         # Stylist pages
│   │   └── auth/            # Authentication pages
│   ├── contexts/            # React Context providers
│   ├── hooks/               # Custom React hooks
│   ├── services/            # API service functions
│   ├── utils/               # Utility functions
│   ├── styles/              # CSS and styling
│   ├── data/                # Mock data for development
│   ├── App.js
│   └── index.js
├── .env
├── .gitignore
├── package.json
├── tailwind.config.js
└── README.md
```

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Start the development server: `npm start`
4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
REACT_APP_API_URL=https://api.myglory.com
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
REACT_APP_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests
5. Submit a pull request

## License

This project is licensed under the MIT License.