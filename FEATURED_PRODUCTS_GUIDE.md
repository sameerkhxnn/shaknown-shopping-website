# Featured Products Component Guide

Complete guide for using the premium Featured Products section components in your luxury e-commerce website.

## 📦 Components Created

1. **FeaturedProducts** - Standard version with clean design
2. **FeaturedProductsAdvanced** - Enhanced version with animations and interactivity

Both components are located in `src/components/`

## 🎨 Design Specifications

### Layout
- **Container**: Full-width dark theme (`bg-black` or `bg-neutral-950`)
- **Padding**: `py-16 px-4 md:px-8`
- **Max Width**: `max-w-screen-2xl mx-auto`
- **Grid**: Responsive `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6`

### Card Features
- **Aspect Ratio**: `aspect-[3/4]` for consistent image sizing
- **Rounded Corners**: `rounded-xl`
- **Hover Effect**: Image scales to 105% on hover
- **Transition**: Smooth 500ms transform

### Badge Styling
- **Position**: Top-left absolute (`top-4 left-4`)
- **Background**: `bg-black/80 backdrop-blur-md`
- **Text**: `text-[10px] uppercase tracking-wider`
- **Padding**: `px-2.5 py-1`
- **Rounded**: `rounded`

### Overlay & Button
- **Overlay**: `bg-black/40` fades in on hover
- **Button**: Centered, white border, backdrop blur
- **Text**: `text-xs uppercase tracking-widest`

## 🚀 Usage

### Basic Implementation

```tsx
import FeaturedProducts from '@/components/FeaturedProducts';

export default function HomePage() {
  return (
    <div>
      <FeaturedProducts />
    </div>
  );
}
```

### Advanced Implementation

```tsx
import FeaturedProductsAdvanced from '@/components/FeaturedProductsAdvanced';

export default function HomePage() {
  return (
    <div>
      <FeaturedProductsAdvanced />
    </div>
  );
}
```

## 📋 Product Data Structure

```typescript
interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: 'FEATURED' | 'NEW' | 'TRENDING' | 'SALE';
  colors: {
    name: string;
    hex: string;
  }[];
  slug: string;
}
```

### Sample Product Data

```typescript
const product = {
  id: '1',
  name: 'Tailored Wool Blazer',
  category: 'OUTERWEAR',
  price: 895,
  image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
  badge: 'FEATURED',
  colors: [
    { name: 'Black', hex: '#000000' },
    { name: 'Charcoal', hex: '#36454F' },
    { name: 'Navy', hex: '#1C2841' },
  ],
  slug: 'tailored-wool-blazer',
};
```

## 🎯 Standard Version Features

### ✅ What's Included
- Clean, minimal design
- Responsive grid layout (1/2/4 columns)
- Product image with hover scale effect
- Badge indicator (FEATURED, NEW, TRENDING)
- Hover overlay with "View Details" button
- Product name and price display
- Category label
- Color variation dots
- Navigation arrows
- "View All Products" link

### 🎨 Styling Details
- Dark theme with `bg-black`
- White text with gray accents
- Smooth transitions (300-500ms)
- Border hover effects
- Price on right side
- Left-aligned product info

## 🚀 Advanced Version Features

### ✅ Enhanced Features
All standard features PLUS:
- **Framer Motion animations** - Scroll-triggered reveals
- **Favorite button** - Heart icon with toggle state
- **Interactive color selector** - Click to select colors with ring indicator
- **Quick Add button** - Fast add-to-cart from card
- **Pagination controls** - Navigate between product sets
- **Page indicators** - Visual dots showing current page
- **Background gradient** - Subtle depth effect
- **Badge color variants** - Different colors per badge type
- **Enhanced hover states** - Multiple interactive elements
- **Staggered animations** - Cards animate with delay

### 🎨 Advanced Styling
- Badge colors by type:
  - FEATURED: `bg-black/80`
  - NEW: `bg-emerald-600/80`
  - TRENDING: `bg-orange-600/80`
  - SALE: `bg-red-600/80`
- Enhanced color selector with ring effect
- Favorite button with fill animation
- Gradient background overlay

## 🔧 Customization

### Change Product Data

Edit the `featuredProducts` array in the component file:

```typescript
const featuredProducts: Product[] = [
  {
    id: 'unique-id',
    name: 'Your Product Name',
    category: 'YOUR CATEGORY',
    price: 999,
    image: '/your-image-url.jpg',
    badge: 'FEATURED',
    colors: [
      { name: 'Color Name', hex: '#HEXCODE' },
    ],
    slug: 'product-slug',
  },
  // Add more products...
];
```

### Modify Grid Layout

Change the grid columns:

```tsx
// From 4 columns to 3:
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

// From 4 columns to 5:
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
```

### Adjust Card Aspect Ratio

Change the image container aspect ratio:

```tsx
// Standard (3:4)
<div className="relative aspect-[3/4] ...">

// Square (1:1)
<div className="relative aspect-square ...">

// Wider (4:5)
<div className="relative aspect-[4/5] ...">
```

### Update Section Title

Modify the header text:

```tsx
<h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-white mb-2">
  Your Custom Title
</h2>
<p className="text-gray-400 text-sm md:text-base">
  Your custom subtitle text
</p>
```

### Change Color Scheme

Replace colors throughout:

```tsx
// Dark theme to light theme:
bg-black → bg-white
text-white → text-black
border-white/20 → border-black/20

// Different accent color:
hover:bg-white → hover:bg-blue-500
```

## 🎭 Component Variants

### Minimal Version (No Badge)
Remove the badge section:

```tsx
{/* Remove this block */}
{product.badge && (
  <div className="absolute top-4 left-4 z-10">
    {/* ... */}
  </div>
)}
```

### Without Color Dots
Remove color selection:

```tsx
{/* Remove this block */}
<div className="flex items-center gap-1.5 pt-1">
  {/* ... */}
</div>
```

### Different Button Style
Modify the "View Details" button:

```tsx
// Solid background:
className="bg-white text-black hover:bg-gray-200 ..."

// No border:
className="bg-white/10 backdrop-blur-sm text-white ..."

// Different text:
View Details → Shop Now
```

## 📱 Responsive Behavior

### Breakpoints
- **Mobile** (< 640px): 1 column
- **Tablet** (640px - 1024px): 2 columns
- **Desktop** (> 1024px): 4 columns

### Mobile Optimizations
- Larger touch targets
- Simplified hover states
- Hidden navigation arrows on mobile
- Adjusted text sizes

## ⚡ Performance Tips

1. **Image Optimization**
   - Use Next.js Image component (already implemented)
   - Provide appropriate sizes prop
   - Use WebP format for images

2. **Lazy Loading**
   - Images lazy load automatically
   - Animations trigger on viewport entry

3. **Animation Performance**
   - GPU-accelerated transforms
   - Throttled hover states
   - Optimized Framer Motion config

## 🔗 Integration Examples

### With Existing Data

```tsx
import { products } from '@/lib/data';

// Filter featured products
const featuredProducts = products.filter(p => p.featured);

// Pass to component or modify component to accept props
```

### With API Data

```tsx
'use client';

import { useEffect, useState } from 'react';
import FeaturedProducts from '@/components/FeaturedProducts';

export default function HomePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('/api/featured-products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return <FeaturedProducts products={products} />;
}
```

### With CMS

```tsx
// Fetch from CMS (Contentful, Sanity, etc.)
const featuredProducts = await client.getEntries({
  content_type: 'product',
  'fields.featured': true,
});
```

## 🎨 Styling Customization

### Custom Fonts

The components use Tailwind's `font-display` class. Configure in `tailwind.config.ts`:

```typescript
fontFamily: {
  display: ['Playfair Display', 'serif'],
  sans: ['Inter', 'sans-serif'],
}
```

### Custom Colors

Override in `tailwind.config.ts`:

```typescript
extend: {
  colors: {
    primary: '#000000',
    accent: '#ffffff',
  }
}
```

### Custom Animations

Add custom animations:

```css
@keyframes slideIn {
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
}

.animate-slide-in {
  animation: slideIn 0.5s ease-out;
}
```

## 🐛 Troubleshooting

### Images Not Loading
- Check image URLs are accessible
- Verify Next.js Image domains in `next.config.mjs`
- Ensure proper aspect ratio

### Hover Effects Not Working
- Check if `group` and `group-hover` classes are properly applied
- Verify Tailwind CSS is compiled correctly
- Test in different browsers

### Animations Laggy
- Reduce animation duration
- Use `will-change` CSS property sparingly
- Check for too many simultaneous animations

## 📖 View Demo

Visit the demo page to see both components in action:

```
http://localhost:3000/demo-featured
```

## 🎯 Best Practices

1. **Keep Product Count Reasonable** - 4-8 products per section
2. **High-Quality Images** - Use professional product photos
3. **Consistent Aspect Ratios** - All images should match
4. **Clear CTAs** - Make buttons obvious and clickable
5. **Mobile-First** - Test on mobile devices first
6. **Performance** - Optimize images and animations
7. **Accessibility** - Include proper ARIA labels

## 📚 Additional Resources

- [Next.js Image Documentation](https://nextjs.org/docs/api-reference/next/image)
- [Tailwind CSS Grid](https://tailwindcss.com/docs/grid-template-columns)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)

---

Built with ❤️ for luxury e-commerce experiences
