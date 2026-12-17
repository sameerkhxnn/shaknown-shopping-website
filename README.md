# Shaknown — Premium Luxury Fashion Website

A visually immersive, high-end fashion brand website built with Next.js, featuring cinematic visuals, interactive product showcases, and smooth animations.

## 🎨 Design Philosophy

Premium monochrome aesthetic with minimalist luxury, oversized editorial typography, full-screen photography, and sophisticated layouts that avoid generic e-commerce templates.

## 🚀 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: 
  - Framer Motion (micro-interactions & page transitions)
  - GSAP with ScrollTrigger (scroll animations & parallax)
  - Lenis (smooth scrolling)
- **3D Graphics**: Three.js / React Three Fiber
- **State Management**: Zustand
- **Icons**: Lucide React

## ✨ Features

### Pages

1. **Home Page**
   - Full-screen hero with GSAP parallax effect
   - Brand introduction with editorial photography
   - Featured collections showcase
   - Interactive product grid
   - New arrivals section
   - Premium footer with newsletter signup

2. **Shop Page**
   - Product grid with hover animations
   - Category filters (All, Tops, Bottoms, Outerwear, Accessories)
   - Sorting functionality (Featured, Price, Newest)
   - Mobile filter panel
   - Responsive product cards with badges

3. **Product Detail Page**
   - Image gallery with navigation
   - Interactive 3D product viewer (Three.js)
   - Size and color selection
   - Add to cart functionality
   - Related products section
   - Expandable product details

4. **Collections**
   - Editorial fashion photography layouts
   - Collection detail pages
   - Animated transitions
   - Collection-based product listings

5. **Shopping Cart**
   - Add/remove products
   - Quantity controls
   - Real-time subtotal calculation
   - Shipping calculator (free over $200)
   - Persistent state (Zustand + localStorage)
   - Empty state handling

6. **About Page**
   - Brand philosophy
   - Core values showcase
   - Craftsmanship details
   - Premium editorial imagery

### Animations & Interactions

- ✅ Smooth page transitions with Framer Motion
- ✅ GSAP scroll-triggered reveals
- ✅ Parallax effects on hero sections
- ✅ Custom cursor follower (desktop only)
- ✅ Scroll progress indicator
- ✅ Product card hover animations
- ✅ Image reveal animations
- ✅ Smooth scrolling with Lenis
- ✅ Mobile-responsive navigation

### Technical Features

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ TypeScript for type safety
- ✅ Reusable component architecture
- ✅ Clean folder structure
- ✅ SEO-friendly metadata
- ✅ Optimized images with Next.js Image
- ✅ No TypeScript errors
- ✅ ESLint compliant
- ✅ Production-ready build

## 📁 Project Structure

```
src/
├── app/
│   ├── about/
│   ├── cart/
│   ├── collections/
│   ├── shop/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── loading.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── ProductCard.tsx
│   │   └── ImageReveal.tsx
│   ├── Navigation.tsx
│   ├── Footer.tsx
│   ├── SmoothScroll.tsx
│   ├── PageTransition.tsx
│   ├── Product3DViewer.tsx
│   ├── CursorFollower.tsx
│   └── ScrollProgress.tsx
├── lib/
│   ├── types.ts
│   ├── utils.ts
│   └── data.ts
└── store/
    └── cart-store.ts
```

## 🎯 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd shaknown-luxury-fashion
```

2. Install dependencies
```bash
npm install
```

3. Run development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Design Features

### Color Palette
- **Primary**: Black (#000000)
- **Accent**: White (#FFFFFF)
- **Muted**: Gray (#666666)
- Premium monochrome aesthetic

### Typography
- **Display**: Playfair Display (headings)
- **Body**: Inter (text content)
- Oversized editorial typography
- Clean spacing and hierarchy

### Interactions
- Hover effects on product cards
- Smooth transitions throughout
- Custom cursor on desktop
- Scroll progress indicator
- 3D product viewer

## 📦 Key Components

### ProductCard
Reusable product card with:
- Image hover effects
- Badge indicators (NEW, FEATURED)
- Price display
- Color swatches
- Category labels

### Navigation
Premium navigation with:
- Animated logo
- Desktop menu
- Mobile slide-out menu
- Shopping cart indicator
- Scroll-based background change

### Footer
Comprehensive footer with:
- Newsletter signup
- Link sections
- Social media icons
- Brand information

### Product3DViewer
Interactive 3D viewer using:
- React Three Fiber
- OrbitControls
- Studio lighting
- Drag to rotate functionality

## 🔧 Configuration

### Tailwind Config
Custom theme with:
- Extended color palette
- Custom fonts
- Animation keyframes
- Responsive breakpoints

### Next.js Config
- Remote image patterns for Unsplash
- TypeScript strict mode
- ESLint configuration

## 📈 Performance

- Optimized images with Next.js Image
- Static generation where possible
- Code splitting
- Lazy loading of 3D components
- Smooth animations without jank

## 🛠️ Future Enhancements

- User authentication
- Checkout integration
- Product reviews
- Wishlist functionality
- Advanced filtering
- Search functionality
- More 3D product models

## 📄 License

This project is created for demonstration purposes.

## 🙏 Credits

- Images: Unsplash
- Icons: Lucide React
- Fonts: Google Fonts (Inter, Playfair Display)

---

Built with ❤️ using Next.js, TypeScript, and modern web technologies.
