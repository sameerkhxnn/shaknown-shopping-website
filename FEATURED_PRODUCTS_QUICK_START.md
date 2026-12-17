# Featured Products - Quick Start Guide

## 🚀 Instant Usage

### 1. Import the Component

```tsx
// Standard version (clean & minimal)
import FeaturedProducts from '@/components/FeaturedProducts';

// OR

// Advanced version (with animations & features)
import FeaturedProductsAdvanced from '@/components/FeaturedProductsAdvanced';
```

### 2. Use in Your Page

```tsx
export default function HomePage() {
  return (
    <div>
      {/* Your other content */}
      
      <FeaturedProducts />
      
      {/* OR */}
      
      <FeaturedProductsAdvanced />
      
      {/* Your other content */}
    </div>
  );
}
```

### 3. View Demo

**Visit**: [http://localhost:3000/demo-featured](http://localhost:3000/demo-featured)

## 📦 What You Get

### Standard Version
✅ Responsive 4-column grid  
✅ Image hover zoom effect  
✅ Badge indicators (FEATURED, NEW, TRENDING)  
✅ Overlay with "View Details" button  
✅ Product name, price, category  
✅ Color variation dots  
✅ Navigation arrows  

### Advanced Version
✅ Everything from Standard +  
✅ Framer Motion animations  
✅ Favorite button with toggle  
✅ Interactive color selector  
✅ Quick Add to Cart button  
✅ Pagination controls  
✅ Page indicator dots  
✅ Multiple badge colors  
✅ Gradient backgrounds  

## 🎨 Key Features

| Feature | Standard | Advanced |
|---------|----------|----------|
| Responsive Grid | ✅ | ✅ |
| Hover Effects | ✅ | ✅ |
| Product Badges | ✅ | ✅ |
| Color Dots | ✅ | ✅ |
| Animations | Basic | Enhanced |
| Favorite Button | ❌ | ✅ |
| Quick Add | ❌ | ✅ |
| Pagination | ❌ | ✅ |

## 📝 Customize Products

Edit the `featuredProducts` array in the component file:

```typescript
const featuredProducts = [
  {
    id: '1',
    name: 'Your Product Name',
    category: 'CATEGORY',
    price: 999,
    image: '/path/to/image.jpg',
    badge: 'FEATURED', // or 'NEW', 'TRENDING', 'SALE'
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    slug: 'product-slug',
  },
  // Add more products...
];
```

## 🎯 Quick Customizations

### Change Grid Columns
```tsx
// 4 columns (default)
className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"

// 3 columns
className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"

// 5 columns
className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5"
```

### Change Section Title
```tsx
<h2 className="...">
  Your Custom Title Here
</h2>
```

### Modify Button Text
```tsx
View Details → Shop Now
Quick Add → Add to Bag
```

## 📱 Responsive Breakpoints

- **Mobile**: 1 column (< 640px)
- **Tablet**: 2 columns (640px - 1024px)
- **Desktop**: 4 columns (> 1024px)

## 🎨 Color Scheme

**Dark Theme** (Default):
- Background: `bg-black` or `bg-neutral-950`
- Text: `text-white`
- Accents: `text-gray-400`

**Light Theme** (Custom):
- Change `bg-black` → `bg-white`
- Change `text-white` → `text-black`
- Adjust borders accordingly

## ⚡ Performance

- ✅ Next.js Image optimization
- ✅ Lazy loading
- ✅ GPU-accelerated animations
- ✅ Efficient hover states

## 📸 Image Requirements

- **Aspect Ratio**: 3:4 (portrait)
- **Resolution**: Minimum 800px width
- **Format**: WebP recommended
- **Quality**: High resolution product photos

## 🔗 File Locations

```
src/
├── components/
│   ├── FeaturedProducts.tsx (Standard)
│   └── FeaturedProductsAdvanced.tsx (Advanced)
└── app/
    └── demo-featured/
        └── page.tsx (Demo page)
```

## 🐛 Common Issues

**Images not showing?**
→ Check image URLs and Next.js config

**Hover not working?**
→ Ensure `group` classes are applied

**Animations laggy?**
→ Reduce animation duration or complexity

## 📖 Full Documentation

See `FEATURED_PRODUCTS_GUIDE.md` for complete documentation.

---

**Demo URL**: http://localhost:3000/demo-featured

**Need help?** Check the full guide or component source code.
