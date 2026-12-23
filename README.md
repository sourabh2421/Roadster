# Roadster - Self Drive Car Rental Website

A premium lead-generation website for Roadster, a 24/7 self-drive car rental business in Brahmpur, Greater Noida, Uttar Pradesh.

## 🚗 Features

- **Bold Automotive Design**: Racing-themed aesthetic with matte black, racing red (#E10600), and sharp angular elements
- **Fully Responsive**: Mobile-first design optimized for Instagram/WhatsApp traffic
- **Lead Generation Focused**: Direct WhatsApp and call-to-action buttons throughout
- **Smooth Animations**: Framer Motion for scroll and hover effects
- **4 Complete Pages**: Home, Fleet, About, and Contact

## 🛠️ Tech Stack

- **React 19** - Latest React version
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **Lucide React** - UI icons
- **React Icons** - Brand icons (WhatsApp, Instagram, Phone)

## 📦 Installation

```bash
npm install --legacy-peer-deps
```

## 🔐 Environment Variables

Copy `.env.example` to `.env` for local development, and set the same
variables in your hosting provider (e.g. Vercel) for production:

- `MONGODB_URI` — MongoDB connection string (server-side only)
- `VITE_ADMIN_PASSWORD` — password for the admin panel
- `VITE_BUSINESS_PHONE` — primary business phone/WhatsApp number
  (optional; falls back to the number in `src/config/contact.js`)
- `VITE_BUSINESS_PHONE_ALT` — alternative business phone number (optional)

## 🚀 Development

```bash
npm run dev
```

Visit `http://localhost:5173` to view the site.

## 🏗️ Build

```bash
npm run build
```

## 📄 Pages

### 1. Home (`/`)
- Full-bleed hero section with bold headline
- "Why Roadster" trust points (24/7, Zero Deposit, Unlimited KM, Wide Fleet)
- Featured fleet preview (3 cars)
- Social proof section with Instagram stats
- Multiple CTAs throughout

### 2. Fleet (`/fleet`)
- Complete vehicle catalog with 6 cars
- Budget & mid-range section (Brezza, Swift, Fronx, Scorpio, Thar)
- Premium section (Mercedes CLA 200) with special treatment
- Each car card includes:
  - 12hr and 24hr pricing
  - Fuel type, seats, features
  - Direct WhatsApp and call buttons

### 3. About (`/about`)
- Brand story and mission
- 3-step "How It Works" process
- Trust badges section
- Values showcase

### 4. Contact (`/contact`)
- Multiple contact methods (WhatsApp, Phone, Instagram)
- Location details with embedded Google Maps
- 24/7 availability information
- NO contact forms (direct communication only)


## 🎨 Design System

### Colors
- **Matte Black**: #0A0A0A (primary background)
- **Racing Red**: #E10600 (accent color)
- **White**: #FFFFFF (text and contrasts)

### Typography
- **Headings**: Bebas Neue (bold, condensed, racing-inspired)
- **Body**: Inter (clean, modern sans-serif)

### Key Components
- Sticky header with persistent WhatsApp button
- Floating WhatsApp button on mobile (bottom-right)
- Racing stripe dividers and angular elements
- High contrast cards with hover effects
- Smooth scroll animations

## 🔗 All WhatsApp Links Format

```
https://wa.me/<business-number>?text=[pre-filled message]
```

## 🌟 Brand Identity

**Tagline**: "Premium Service, Every Mile"

**Aesthetic**: Racing/automotive magazine editorial style with bold typography, high contrast, and tight grid layouts. Avoids generic gradients in favor of sharp, angular racing stripes and professional photography placeholders.

## 📝 Notes

- All car images use placeholder backgrounds (replace with actual vehicle photos)
- Google Maps embed uses a generic location (update with exact coordinates)
- Instagram follower count is static (update as needed)
- No online payment or booking system - all leads go to WhatsApp/phone

## 🚀 Deployment

This is a static site and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Simply run `npm run build` and deploy the `dist` folder.

## 📸 Image Recommendations

For best results, add these images:
1. **Hero**: High-quality car in motion or dramatic angle
2. **Fleet Cards**: Professional photos of each vehicle (front 3/4 view)
3. **About Page**: Team photo or brand lifestyle imagery

## 🎯 Conversion Optimization

- Multiple WhatsApp CTAs on every page
- Click-to-call buttons for instant contact
- Zero friction - no forms to fill
- Mobile-optimized for Instagram traffic
- Trust signals throughout (24/7, zero deposit, follower count)
- Clear pricing on all vehicles

---

**Built with ❤️ for Roadster - Premium Self-Drive Car Rentals**
