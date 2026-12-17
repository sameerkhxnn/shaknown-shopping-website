# Getting Started with Shaknown Fashion Website

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

The website will be available at [http://localhost:3000](http://localhost:3000)

### 3. Build for Production
```bash
npm run build
npm start
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Project Overview

### Pages & Routes

| Route | Description |
|-------|-------------|
| `/` | Home page with hero, featured products, collections |
| `/shop` | All products with filtering and sorting |
| `/shop/[slug]` | Product detail page with 3D viewer |
| `/collections` | Collections overview |
| `/collections/[slug]` | Collection detail page |
| `/cart` | Shopping cart |
| `/about` | About page with brand story |

### Key Features

#### 🎨 Visual Design
- Premium black and white color palette
- Minimalist luxury aesthetic
- Oversized editorial typography
- Full-screen imagery
- Clean spacing and layouts

#### ✨ Animations
- GSAP parallax effects
- Framer Motion page transitions
- Smooth scrolling with Lenis
- Custom cursor follower (desktop)
- Scroll progress indicator
- Product card hover effects

#### 🛍️ E-commerce
- Product browsing and filtering
- Shopping cart with persistence
- Size and color selection
- Quantity management
- Related products
- 3D product viewer

#### 📱 Responsive
- Mobile-first design
- Tablet optimized
- Desktop enhancements
- Touch-friendly interactions

## Component Library

### UI Components

**Button** (`src/components/ui/Button.tsx`)
- Variants: primary, secondary, outline, ghost
- Sizes: sm, md, lg
- Hover animations

**ProductCard** (`src/components/ui/ProductCard.tsx`)
- Image hover effects
- Badge indicators (NEW, FEATURED)
- Color swatches
- Responsive grid layout

**ImageReveal** (`src/components/ui/ImageReveal.tsx`)
- GSAP-powered reveal animation
- Optimized Next.js Image
- Smooth entrance effects

### Layout Components

**Navigation** (`src/components/Navigation.tsx`)
- Desktop menu
- Mobile slide-out menu
- Cart indicator with count
- Scroll-based styling

**Footer** (`src/components/Footer.tsx`)
- Newsletter signup
- Multiple link sections
- Social media links
- Responsive grid

### Animation Components

**SmoothScroll** (`src/components/SmoothScroll.tsx`)
- Lenis smooth scrolling
- Customizable easing
- RAF loop integration

**PageTransition** (`src/components/PageTransition.tsx`)
- Framer Motion transitions
- Route-based animations

**CursorFollower** (`src/components/CursorFollower.tsx`)
- Custom cursor (desktop only)
- Spring animations
- Hover state detection

**ScrollProgress** (`src/components/ScrollProgress.tsx`)
- Visual scroll indicator
- Smooth spring animation

## Data Structure

### Product Schema
```typescript
interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  images: string[];
  category: string;
  collection?: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  featured?: boolean;
  new?: boolean;
}
```

### Cart Item Schema
```typescript
interface CartItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
}
```

## State Management

### Cart Store (Zustand)

Located at `src/store/cart-store.ts`

**Actions:**
- `addItem(product, size, color)` - Add product to cart
- `removeItem(productId, size, color)` - Remove item
- `updateQuantity(productId, size, color, quantity)` - Update quantity
- `clearCart()` - Clear entire cart
- `getTotal()` - Calculate cart total
- `getItemCount()` - Get total item count

**Persistence:**
Cart state is automatically saved to localStorage.

## Styling

### Tailwind Configuration

Custom theme extends:
- Colors: background, foreground, accent, muted
- Fonts: Inter (sans), Playfair Display (display)
- Animations: fade-in, slide-up, scale-in

### Global Styles

Located at `src/app/globals.css`
- Base layer with CSS variables
- Custom scrollbar styling
- Selection colors
- Animation utilities

## Adding Content

### Add New Product

Edit `src/lib/data.ts`:

```typescript
{
  id: 'unique-id',
  name: 'Product Name',
  slug: 'product-name',
  price: 499,
  description: 'Product description...',
  images: ['image-url-1', 'image-url-2'],
  category: 'tops', // or 'bottoms', 'outerwear', 'accessories'
  collection: 'noir', // optional
  sizes: ['XS', 'S', 'M', 'L', 'XL'],
  colors: [
    { name: 'Black', hex: '#000000' },
    { name: 'White', hex: '#FFFFFF' },
  ],
  featured: true, // optional
  new: true, // optional
}
```

### Add New Collection

Edit `src/lib/data.ts`:

```typescript
{
  id: 'unique-id',
  name: 'Collection Name',
  slug: 'collection-name',
  description: 'Collection description...',
  image: 'hero-image-url',
  products: products.filter(p => p.collection === 'collection-slug'),
}
```

## Customization

### Change Brand Name

1. Update `SHAKNOWN` in:
   - `src/components/Navigation.tsx`
   - `src/components/Footer.tsx`
   - `src/app/layout.tsx` (metadata)
   - `src/app/loading.tsx`

### Change Color Scheme

Edit `tailwind.config.ts`:

```typescript
colors: {
  background: "#000000", // Change this
  foreground: "#ffffff", // Change this
  accent: "#ffffff",     // Change this
  muted: "#666666",      // Change this
}
```

### Modify Animations

**GSAP Settings** - Edit individual page files
**Framer Motion** - Modify component-level animations
**Lenis** - Configure in `src/components/SmoothScroll.tsx`

## Performance Tips

1. **Images**: Use Next.js Image component for optimization
2. **Lazy Loading**: 3D components load on demand
3. **Code Splitting**: Pages automatically split
4. **Static Generation**: Build-time rendering where possible

## Troubleshooting

### Build Errors

**TypeScript errors:**
```bash
npm run build
```
Check the error messages and fix type issues.

**ESLint errors:**
```bash
npm run lint
```
Fix linting issues before deployment.

### Runtime Issues

**Smooth scroll not working:**
- Check browser compatibility
- Ensure Lenis is properly initialized

**Cart not persisting:**
- Check localStorage is enabled
- Clear cache and reload

**3D viewer not loading:**
- Check Three.js dependencies
- Ensure WebGL is supported

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Deploy automatically

### Other Platforms

Build output is in `.next` folder after running:
```bash
npm run build
```

## Support

For issues or questions:
1. Check the README.md
2. Review component documentation
3. Check Next.js documentation

---

Happy coding! 🚀
