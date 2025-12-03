# IE-Companion AI Student Support

A professional dark-mode website for the IE-Companion AI Student Support prototype. Built with Next.js, React, TypeScript, and Tailwind CSS.

## 🎯 Project Overview

IE-Companion is an AI-powered student support platform designed to help IE University students with:
- **Academic Support**: Coursework, study strategies, and academic resources
- **Administrative Guidance**: University procedures, registration, and administrative questions
- **Wellbeing & Motivation**: Stress management, motivation, and work-life balance
- **Time Management**: Effective scheduling and task prioritization

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
Prototype/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── chat/              # Chat page
│   ├── features/           # Features page
│   ├── contact/            # Contact/Feedback page
│   ├── layout.tsx          # Root layout with Navbar & Footer
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── Button.tsx
│   │   └── Card.tsx
│   ├── chat/               # Chat-specific components
│   │   ├── MessageBubble.tsx
│   │   └── ChatInput.tsx
│   └── layout/             # Layout components
│       ├── Navbar.tsx
│       └── Footer.tsx
├── lib/
│   ├── utils.ts            # Utility functions (cn helper)
│   └── chatbase.ts         # Chatbase integration placeholder
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## 🎨 Design System

### Color Palette
- **Primary Accent**: `#0006A8` (IE University blue)
- **Background**: Dark theme (`#0a0a0f`, `#111118`, `#1a1a24`)
- **Text**: White and gray shades for contrast

### Typography
- **Font**: Inter (modern sans-serif)
- Loaded via Next.js Google Fonts

### Theme
- Dark mode by default
- Responsive design (mobile-first)

## 🔌 Chatbase Integration (Placeholder)

The Chatbase integration is currently a placeholder. To activate:

1. **Add API key to `.env.local`:**
   ```env
   CHATBASE_API_KEY=your_api_key_here
   ```

2. **Update `/lib/chatbase.ts`:**
   - Replace placeholder functions with actual Chatbase API calls
   - Follow Chatbase documentation for widget/embed integration

3. **Update `/app/chat/page.tsx`:**
   - Replace dummy chat logic with real Chatbase responses
   - Add proper error handling

## 📝 Pages

### Home (`/`)
- Hero section with value proposition
- Feature grid (Academic Support, Admin Guidance, Wellbeing, Time Management)
- Call-to-action buttons

### Chat (`/chat`)
- Interactive chat interface (placeholder functionality)
- Message bubbles for user and AI
- Input bar for sending messages
- Note about Chatbase integration status

### Features (`/features`)
- Detailed explanation of core capabilities
- Icon placeholders (ready for visual assets)
- Future enhancements section

### Contact (`/contact`)
- Feedback form (logs to console in prototype)
- Prototype disclaimer
- Form validation

## ⚠️ Important Notes

- **This is a prototype** — Do not enter personal or sensitive data
- All form submissions are logged to the console for development purposes
- Chatbase integration is not yet active
- Visual assets (logos, icons, illustrations) are placeholders

## 🔄 Next Steps

After setup, you may want to:

1. **Add visual assets:**
   - Upload IE University logo
   - Add custom icons and illustrations
   - Finalize font choices

2. **Activate Chatbase:**
   - Obtain Chatbase API key
   - Implement actual integration
   - Test chat functionality

3. **Enhancements:**
   - Add analytics
   - Implement proper form submission handling
   - Add loading states and error handling
   - Optimize for production

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Code Style

- TypeScript strict mode enabled
- Component-based architecture
- Tailwind CSS for styling
- Responsive design patterns

## 📄 License

This is a prototype project for IE University.

---

**Built with ❤️ for IE University students**

