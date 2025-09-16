# Kaad - Digital Business Card Platform

A modern, professional digital business card platform built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

### Core Functionality
- **Landing Page** - Hero section with tagline "Create, Share, Network"
- **User Dashboard** - Sidebar navigation with card management
- **Card Creation Flow** - Stepper-style form with live preview
- **Card Preview & Sharing** - QR codes, social sharing, and statistics
- **Networking Page** - Search and discover other professionals
- **Settings Page** - Profile customization and privacy controls

### Design System
- **Kaad Brand Colors**:
  - Primary: `#0F172A` (Deep Navy)
  - Secondary: `#2563EB` (Bright Blue)
  - Accent: `#FACC15` (Warm Yellow)
  - Background: `#F8FAFC` (Soft Gray)

### UI Components
- Responsive design for desktop and mobile
- Modern card-based layouts with rounded corners
- Smooth transitions and micro-interactions
- Custom scrollbars and focus states
- ShadCN/UI component library integration

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.3
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: ShadCN/UI
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono

## 📁 Project Structure

```
kaad.me/
├── app/                    # Next.js app directory
│   ├── dashboard/         # User dashboard
│   ├── create/           # Card creation flow
│   ├── network/          # Networking page
│   ├── settings/         # Settings page
│   ├── card/[id]/        # Card preview page
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Landing page
├── components/           # Reusable components
│   ├── ui/              # Base UI components
│   └── navigation.tsx   # Navigation component
├── lib/                 # Utility functions
└── public/              # Static assets
```

## 🎨 Design Principles

### Visual Design
- **Minimal & Clean**: Rounded corners, soft shadows, good spacing
- **Professional**: Business-focused color palette and typography
- **Responsive**: Mobile-first design approach
- **Accessible**: Proper focus states and semantic HTML

### User Experience
- **Intuitive Navigation**: Clear information architecture
- **Progressive Disclosure**: Stepper forms and collapsible sections
- **Visual Feedback**: Hover states, loading indicators, and transitions
- **Consistent Patterns**: Reusable components and design tokens

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Pages Overview

### Landing Page (`/`)
- Hero section with value proposition
- Feature highlights
- Call-to-action buttons
- Sample card mockup

### Dashboard (`/dashboard`)
- Sidebar navigation
- Card grid with quick actions
- Search and filter functionality
- Card management tools

### Create Card (`/create`)
- 4-step stepper process:
  1. Profile Info
  2. Contact Details
  3. Social Links
  4. Preview
- Live preview updates
- Form validation states

### Network (`/network`)
- Professional discovery
- Search and filter by industry/location
- Connection requests
- Card previews

### Settings (`/settings`)
- Profile management
- Privacy controls
- Theme customization
- Account settings

### Card Preview (`/card/[id]`)
- Full card display
- Sharing options (QR code, links)
- Connection actions
- View statistics

## 🎯 Key Features Implemented

### UI/UX Components
- ✅ Responsive navigation
- ✅ Card-based layouts
- ✅ Form inputs with icons
- ✅ Stepper navigation
- ✅ Search and filter interfaces
- ✅ Modal and overlay components
- ✅ Button variants and states
- ✅ Badge and chip components

### Interactive Elements
- ✅ Hover effects and transitions
- ✅ Form state management
- ✅ Toggle switches and dropdowns
- ✅ QR code generation UI
- ✅ Social sharing buttons
- ✅ Copy-to-clipboard functionality

### Responsive Design
- ✅ Mobile-first approach
- ✅ Tablet and desktop layouts
- ✅ Flexible grid systems
- ✅ Adaptive navigation
- ✅ Touch-friendly interactions

## 🔧 Customization

### Brand Colors
Update the CSS custom properties in `app/globals.css`:

```css
:root {
  --primary: #0F172A;        /* Deep Navy */
  --secondary: #2563EB;      /* Bright Blue */
  --accent: #FACC15;         /* Warm Yellow */
  --background: #F8FAFC;     /* Soft Gray */
}
```

### Component Styling
All components use Tailwind CSS classes and can be customized by modifying the component files in `components/ui/`.

## 📄 License

This project is created for demonstration purposes. All rights reserved.

---

**Note**: This is a UI/UX implementation only. No backend logic, API integrations, or database functionality is included.