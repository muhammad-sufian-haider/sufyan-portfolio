# Sufyan Portfolio

A modern, responsive portfolio website built with Next.js 16, TypeScript, Tailwind CSS, and featuring authentication.

## Features

- 🔐 **Authentication System** - Secure login with NextAuth.js
- 🎨 **Modern Design** - Beautiful UI with Tailwind CSS and Framer Motion
- 📱 **Responsive** - Mobile-first design
- 🌙 **Dark Mode** - Built-in dark theme support
- 📊 **Analytics** - Vercel Analytics integration
- 🎯 **SEO Optimized** - Next SEO integration

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/muhammad-sufian-haider/sufyan-portfolio.git
cd sufyan-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Generate a NextAuth secret:
```bash
openssl rand -base64 32
```

Add it to your `.env.local`:
```
NEXTAUTH_SECRET=your-generated-secret
```

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Demo Credentials

For testing the authentication system:

- **Email:** demo@example.com
- **Password:** demo123

## Project Structure

```
├── app/
│   ├── auth/
│   │   └── login/
│   ├── dashboard/
│   └── api/auth/
├── lib/
│   ├── auth.ts
│   ├── crypto.ts
│   └── auth-utils.ts
├── types/
│   └── next-auth.d.ts
├── components/
├── middleware.ts
└── public/
```

## Authentication

The authentication system uses:
- **NextAuth.js v5** for session management
- **JWT** for token-based authentication
- **bcryptjs** for password hashing
- Protected routes using middleware

## Building for Production

```bash
npm run build
npm start
```

## Technologies Used

- Next.js 16
- TypeScript
- Tailwind CSS
- Framer Motion
- NextAuth.js
- React Hook Form
- Zod (validation)
- D3 & Recharts (data visualization)
- Three.js (3D graphics)

## License

MIT License
