# Aariya Tech - MERN Stack E-Commerce Application

A full-stack e-commerce web application built with the MERN stack (MongoDB, Express, React, Next.js) featuring Light/Dark mode toggling, advanced theme customization, shopping cart functionality, and server-side rendering.

## 🌟 Features

### Core Requirements ✅
- **Light/Dark Mode Toggle** - Seamless theme switching with system preference support
- **Theme Persistence** - Theme preferences automatically saved in localStorage via `next-themes`
- **shadcn/ui Components** - All UI components built with shadcn/ui (Button, Card, DropdownMenu, Input, etc.)
- **MERN Stack Implementation**:
  - **Frontend**: Next.js 14 with React
  - **Backend**: Node.js + Express with TypeScript
  - **Database**: MongoDB with Mongoose ODM

### Bonus Features ✅
- **Advanced Theme Customization**:
  - Custom accent colors (5 options: Blue, Green, Purple, Orange, Pink)
  - Custom background colors (6 options)
  - Custom heading/text colors (5 options)
  - All preferences persist across page reloads
- **TypeScript Integration** - Full TypeScript support across entire stack (frontend + backend)
- **Server-Side Rendering (SSR)** - Next.js SSR demonstrated in `/ssr-demo` page

### E-Commerce Features
- **Product Catalog** - Browse products with category filtering
- **Product Details** - Individual product pages with full details
- **Shopping Cart** - Add/remove items, quantity management, cart persistence
- **Responsive Design** - Modern, mobile-friendly UI

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with SSR support
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Re-usable component library
- **next-themes** - Theme management with persistence

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

## 📦 Setup Instructions

### Prerequisites

- Node.js 18+ installed
- MongoDB installed and running (or MongoDB Atlas connection string)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Aariya_tech
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/aariya-tech
   # Or use MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/aariya-tech
   
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   PORT=5000
   ```

4. **Start MongoDB** (if running locally)
   ```bash
   # On macOS with Homebrew:
   brew services start mongodb-community
   
   # On Linux:
   sudo systemctl start mongod
   
   # On Windows:
   # Start MongoDB service from Services panel
   ```

5. **Run the development servers**

   **Terminal 1 - Frontend (Next.js)**
   ```bash
   npm run dev
   ```
   The frontend will be available at [http://localhost:3000](http://localhost:3000)

   **Terminal 2 - Backend (Express)**
   ```bash
   npm run server
   ```
   The backend API will be available at [http://localhost:5000](http://localhost:5000)

### Production Build

```bash
# Build the Next.js application
npm run build

# Start the production server
npm start
```

## 📁 Project Structure

```
Aariya_tech/
├── app/                    # Next.js app directory
│   ├── api-demo/          # API demo page
│   ├── globals.css        # Global styles and theme variables
│   ├── layout.tsx         # Root layout with theme provider
│   └── page.tsx           # Home page (SSR)
├── components/
│   ├── ui/                # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── dropdown-menu.tsx
│   ├── accent-color-picker.tsx  # Custom accent color picker
│   ├── theme-provider.tsx       # Theme provider wrapper
│   └── theme-toggle.tsx         # Theme toggle component
├── lib/
│   └── utils.ts           # Utility functions (cn helper)
├── server/
│   ├── index.ts           # Express server entry point
│   └── tsconfig.json      # TypeScript config for server
├── .eslintrc.json         # ESLint configuration
├── next.config.js         # Next.js configuration
├── package.json           # Dependencies and scripts
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── README.md              # This file
```

## 🎨 Implementation Details

### Theme System

The application uses `next-themes` for theme management with the following features:

- **Theme Modes**: Light, Dark, and System (follows OS preference)
- **Persistence**: Theme choice is saved in localStorage via `next-themes`
- **Accent Colors**: Custom accent color picker stores preference in localStorage
- **CSS Variables**: Theme colors are defined as CSS variables in `globals.css`

### Server-Side Rendering

SSR is demonstrated in the `/ssr-demo` page (`app/ssr-demo/page.tsx`):
- Server Component (no "use client" directive)
- Server-side data rendering (timestamps, environment variables)
- Improves SEO and initial page load performance
- Reduces client-side JavaScript bundle size

### Backend API

The Express server provides RESTful endpoints:

- `GET /api/demo` - Health check and server info
- `GET /api/users` - Get all users
- `POST /api/users` - Create a new user
- `GET /api/users/:id` - Get user by ID

MongoDB integration handles data persistence, with graceful error handling when MongoDB is not available.

## 🚀 Deployment

### Frontend (Vercel - Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables:
   - `NEXT_PUBLIC_API_URL` - Your backend API URL
4. Deploy

### Backend (Render/Railway/Heroku)

1. Create a new web service
2. Set build command: `npm install`
3. Set start command: `npm run server`
4. Set environment variables:
   - `MONGODB_URI` - Your MongoDB connection string
   - `PORT` - Port number (usually auto-assigned)

### MongoDB

- Use MongoDB Atlas (free tier available)
- Or deploy MongoDB on your preferred cloud provider

## 📝 Available Scripts

- `npm run dev` - Start Next.js development server
- `npm run build` - Build Next.js application for production
- `npm start` - Start Next.js production server
- `npm run server` - Start Express backend server (with nodemon)
- `npm run lint` - Run ESLint

## ✅ Requirements Checklist

### Core Requirements
- ✅ **Light/Dark Mode Toggling** - Implemented with `next-themes` library
- ✅ **Theme Persistence** - Automatically saves to localStorage (handled by `next-themes`)
- ✅ **shadcn/ui Components** - All UI built with shadcn/ui components
- ✅ **MERN Stack**:
  - ✅ Frontend: Next.js 14 (React framework)
  - ✅ Backend: Node.js + Express (TypeScript)
  - ✅ Database: MongoDB with Mongoose

### Bonus Features
- ✅ **Custom Theme Customization** - Advanced theme customizer with:
  - Accent colors (Blue, Green, Purple, Orange, Pink)
  - Background colors (6 options)
  - Heading/text colors (5 options)
- ✅ **TypeScript Integration** - Full TypeScript in both frontend and backend
- ✅ **Server-Side Rendering** - SSR demonstrated in `/ssr-demo` page  

## 📄 License

This project is created for technical assessment purposes.

## 🔗 Demo

### Local Development

- **Frontend**: [http://localhost:3000](http://localhost:3000)
  - Homepage: `/` - E-commerce product catalog
  - SSR Demo: `/ssr-demo` - Server-side rendering demonstration
  - Cart: `/cart` - Shopping cart
  - Product Details: `/product/[id]` - Individual product pages
  
- **Backend API**: [http://localhost:5000/api](http://localhost:5000/api)
  - Health Check: `/api/demo`
  - Users: `/api/users` (GET, POST)
  - User by ID: `/api/users/:id` (GET)

### Production Deployment

**Demo URL**: _[To be added after deployment]_

**Deployment Platforms**:
- Frontend: Vercel (recommended) or Netlify
- Backend: Render, Railway, or Heroku
- Database: MongoDB Atlas (free tier available)

---

Built with ❤️ using the MERN stack

