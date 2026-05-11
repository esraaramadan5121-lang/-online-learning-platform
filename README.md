# Elvora - Programming Learning Platform

A modern, responsive website for Elvora, a software learning platform built with Next.js and Tailwind CSS.

## Features

- **Home Page**: Hero section, categories overview, testimonials
- **Courses Page**: Browse and filter courses by category
- **Course Details**: Detailed view of individual courses
- **About Us**: Information about the platform
- **Contact**: Contact form
- **Authentication UI**: Login and register pages (UI only)
- **Dashboard**: Student dashboard view
- **Dark/Light Mode**: Toggle between themes
- **Responsive Design**: Mobile-first approach

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Icons**: Emoji (can be replaced with icon libraries)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with header/footer
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── courses/
│   │   ├── page.tsx        # Courses listing
│   │   └── [id]/
│   │       └── page.tsx    # Course details
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── contact/
│   │   └── page.tsx        # Contact page
│   ├── login/
│   │   └── page.tsx        # Login page
│   ├── register/
│   │   └── page.tsx        # Register page
│   └── dashboard/
│       └── page.tsx        # Student dashboard
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Footer.tsx          # Footer
│   ├── Hero.tsx            # Hero section
│   ├── Categories.tsx      # Categories overview
│   ├── Testimonials.tsx    # Testimonials section
│   └── CourseCard.tsx      # Course card component
├── lib/
│   └── data.ts             # Dummy data for courses and testimonials
└── public/                 # Static assets
```

## Course Structure

The platform supports:
- **Full Tracks**: Complete learning paths (e.g., Front-End Development)
- **Individual Frameworks**: Specific technologies (e.g., React, Angular)

Categories include:
- Programming Fundamentals
- Front-End Development
- Back-End Development
- Data Analysis
- Mobile Development

## Customization

- Update course data in `lib/data.ts`
- Modify styles in component files
- Add more pages or features as needed

## Deployment

Build the project for production:
```bash
npm run build
npm start
```

The platform is ready for deployment on Vercel, Netlify, or any Node.js hosting service.