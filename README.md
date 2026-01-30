# LendSQR User Management Dashboard

A modern web application for managing user accounts and viewing detailed user information. Built with Next.js 16, React 19, and TypeScript, this dashboard provides an intuitive interface for user management with advanced filtering, search, and data persistence capabilities.

## Project Overview

This project is a full-stack user management system featuring:

- **User Dashboard**: View and manage user accounts with detailed analytics
- **User Details**: Access comprehensive user information and account history
- **Advanced Filtering**: Filter users by various criteria (status, organization, joining date, etc.)
- **Authentication**: Secure login system with session management
- **Data Persistence**: Client-side data storage using IndexedDB
- **Mock Data**: Pre-populated with realistic test data using Faker.js

## Tech Stack

### Frontend

- **Framework**: [Next.js](https://nextjs.org) 16 with App Router
- **UI Library**: React 19
- **Language**: TypeScript 5
- **Styling**: SCSS Modules + Tailwind CSS 4
- **Data Generation**: Faker.js for mock data

### Backend

- **API Routes**: Next.js API routes for data endpoints
- **Data Storage**: IndexedDB for client-side persistence
- **Authentication**: Custom authentication provider

## Project Structure

```
src/
├── _components/          # React components
│   ├── common/          # Shared UI components (Button, Card, Badge)
│   ├── layout/          # Layout components (Sidebar, Topbar)
│   └── users/           # User management components
├── _providers/          # Context providers (AuthProvider)
├── _styles/             # Global styles and SCSS mixins
├── _types/              # TypeScript type definitions
├── _utils/              # Utility functions (API, classNames, IndexedDB)
├── app/                 # Next.js app directory
│   ├── (auth)/         # Authentication routes
│   ├── (dashboard)/    # Dashboard routes
│   └── api/            # API endpoints
└── public/             # Static assets
```

## Features

- **User Listing**: Browse all users with pagination and sorting
- **User Search**: Quick search functionality across user records
- **Advanced Filtering**: Filter by status, organization, phone number, email, date range, and more
- **User Profile**: Detailed user information with contact details, employment info, and account history
- **Dashboard Analytics**: Overview cards displaying key metrics
- **Responsive Design**: Mobile-friendly interface
- **Local Data Caching**: IndexedDB integration for faster data access

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser. The page will auto-refresh as you make changes.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Usage

### Authentication

Navigate to the login page to authenticate. Use any credentials (authentication is mocked for testing).

### Viewing Users

After logging in, access the Users dashboard to view all users, apply filters, and search for specific users.

### User Details

Click on any user row to view their detailed profile including personal information, employment history, and account timeline.

## Dependencies

### Core

- `next` - React framework with server capabilities
- `react` & `react-dom` - UI library
- `typescript` - Type safety

### Styling & UI

- `sass` - CSS preprocessor
- `tailwindcss` - Utility-first CSS framework

### Utilities

- `@faker-js/faker` - Generate realistic mock data
- `idb` - IndexedDB wrapper for client-side storage

## API Endpoints

- `GET /api/users` - Fetch all users
- `GET /api/users/[id]` - Fetch specific user details

## Performance Optimizations

- CSS Modules for scoped styling
- IndexedDB caching for reduced API calls
- Code splitting via Next.js App Router
- Optimized image loading

## Browser Support

Modern browsers with ES6 and IndexedDB support.

## Development Notes

- Mock data is generated using Faker.js and can be modified in `_utils/mockData.ts`
- All styling uses SCSS Modules with CSS class-specific overrides
- The authentication system is context-based using React Context API

## Future Enhancements

- Persistent authentication with real backend
- Real-time user updates with WebSocket
- Advanced analytics and reporting
- User role-based access control
- Email notifications

## License

This project is open source and available under the MIT License.
