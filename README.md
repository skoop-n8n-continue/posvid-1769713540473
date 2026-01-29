# Zen Garden Dispensary Menu Template

A premium, calming video template for dispensary menu boards featuring a zen garden aesthetic with soft flowing water elements and gentle animations.

## 🎨 Design Concept

**Theme:** Luxury spa meets modern dispensary  
**Aesthetic:** Zen garden with flowing water, smooth stones, and organic greenery  
**Mood:** Calming, serene, peaceful, luxurious  

### Color Palette
- **Sage Green:** `#7A9B76` (foliage, natural elements)
- **Warm Beige:** `#d4c5a0` (sand, stones)
- **Soft Gold:** `#d4a574` (accent, pricing)
- **Cream White:** `#f5f0e8` (text, highlights)
- **Deep Forest:** `#2a3a2e` (background base)
- **Moss Green:** `#4a5d4e` (midtones)

## 📁 Project Structure

```
/
├── index.html              # Main template file
├── style.css               # Complete styling
├── animation.js            # GSAP animation logic
├── products.json           # Product data (injected at render time)
├── template-config.json    # Template metadata
└── assets/
    ├── leaf-overlay.svg    # Foreground greenery overlay
    └── water-ripples.svg   # Water ripple effects
```

## ✨ Features

### Dynamic Product Support
- **Supports 1-20+ products** with automatic layout adjustment
- **Predefined layouts** for 1-6 products (optimized spacing)
- **Grid layout** automatically generated for 7+ products
- **Responsive sizing** - product cards scale based on count

### Animation Features
- **Flowing water entrance** - Products slide in like floating on water
- **Gentle floating idle** - Continuous subtle motion (3.5s cycle)
- **Depth effects** - Foreground leaf overlay creates layered depth
- **Ambient particles** - 30 floating particles for atmosphere
- **Water ripples** - Animated ripple effects
- **Background animation** - Subtle gradient shift

### Visual Effects
- **Glassmorphism** - Frosted glass product cards with backdrop blur
- **Soft shadows** - Multiple layered shadows for depth
- **Smooth transitions** - Power2/Sine easing for organic motion
- **Gradient backgrounds** - CSS gradient simulating zen garden

## 🎬 Animation Timeline

### Phase 1: Entrance (0s - 2.5s)
- **0.0s - 1.5s:** Background gradient fades in and scales down
- **0.5s - 2.5s:** Water ripples fade in
- **0.8s - 2.8s:** Leaf overlay fades in and scales
- **1.5s - 2.7s:** Products slide up from bottom with stagger
- **1.8s - 2.8s:** Product images scale in with back ease

### Phase 2: Idle (2.5s - ∞)
- **Continuous:** Gentle floating motion (±15px vertical)
- **Continuous:** Subtle 3D rotation (depth illusion)
- **Continuous:** Water ripple opacity pulse
- **Continuous:** Ambient particles drift upward
- **Continuous:** Leaf overlay gentle sway
- **Continuous:** Background gradient shift (20s cycle)

## 🛠️ Technical Details

### GSAP Plugins Used
- **MotionPathPlugin** - For organic motion paths (optional future enhancement)

### Performance Optimizations
- **GPU acceleration** - Transform and opacity animations only
- **Efficient particle system** - 30 particles with staggered animations
- **CSS backdrop-filter** - Hardware-accelerated blur
- **Optimized gradients** - CSS gradients instead of large images

### Browser Requirements
- **Chrome Latest** (primary target for video rendering)
- **Hardware acceleration enabled**

## 📋 Products.json Format

```json
{
  "products": [
    {
      "id": "prod_123",
      "name": "Product Name",
      "price": "$45.00",
      "image_url": "https://example.com/image.jpg",
      "meta": "25% THC | Indica | 3.5g"
    }
  ]
}
```

### Product Properties
- **id:** Unique identifier
- **name:** Product name (displayed in Cormorant Garamond)
- **price:** Formatted price string (displayed in soft gold)
- **image_url:** Full URL to product image
- **meta:** Optional metadata (strain info, weight, etc.)

## 🎨 Typography

### Primary Font: Cormorant Garamond
- **Usage:** Product names
- **Weights:** 300 (Light), 400 (Regular), 600 (Semi-Bold)
- **Style:** Elegant serif for luxury feel

### Secondary Font: Montserrat
- **Usage:** Prices, metadata, UI elements
- **Weights:** 300 (Light), 400 (Regular), 500 (Medium)
- **Style:** Clean sans-serif for readability

## 🎯 Layout Strategy

### Product Positioning (by count)
- **1 product:** Center, large (380px width)
- **2 products:** Horizontal split (35% / 65%)
- **3 products:** Three columns (25% / 50% / 75%)
- **4 products:** 2x2 grid
- **5 products:** 3 top, 2 bottom (asymmetric)
- **6 products:** 3x2 grid
- **7+ products:** Dynamic grid (calculated)

### Spacing & Margins
- **Side margins:** 120px
- **Top/bottom margins:** 80px
- **Product card padding:** 24px (20px for many products)
- **Safe area:** 80% of canvas (center)

## 🌊 Visual Effects Details

### Glassmorphism Cards
```css
background: rgba(255, 255, 255, 0.08);
backdrop-filter: blur(20px);
border: 1px solid rgba(255, 255, 255, 0.15);
box-shadow: 
  0 8px 32px rgba(0, 0, 0, 0.15),
  0 2px 8px rgba(0, 0, 0, 0.1),
  inset 0 1px 0 rgba(255, 255, 255, 0.1);
```

### Layering System (z-index)
- **0:** Background gradient
- **3:** Water ripples
- **5:** Ambient particles
- **10:** Products
- **20:** Leaf overlay (foreground)

## 🔄 Customization Guide

### Adjust Animation Speed
Edit `animation.js`:
```javascript
// Entrance duration (line ~185)
duration: 1.2  // Change to speed up/slow down

// Idle floating speed (line ~226)
duration: 3.5  // Change cycle duration
```

### Adjust Colors
Edit `style.css`:
```css
/* Background gradient (line ~37) */
background: linear-gradient(135deg, 
  #2a3a2e 0%,   /* Deep forest */
  #d4c5a0 75%   /* Warm beige */
);

/* Product card glass (line ~87) */
background: rgba(255, 255, 255, 0.08);
```

### Adjust Product Sizes
Edit `style.css` product width classes:
```css
.products-grid-1 .product { width: 380px; }  /* Single product */
.products-grid-many .product { width: 240px; }  /* Many products */
```

## 🚀 Usage Instructions

### For Video Rendering
1. **Place products.json** in project root with product data
2. **Open index.html** in Chrome (headless browser for rendering)
3. **Animation starts automatically** on page load
4. **Record 10+ seconds** to capture full entrance + idle loop

### For Testing
- Included `products.json` has 6 sample products
- Open `index.html` in any modern browser
- Products should slide in smoothly and float gently

## 📊 Performance Metrics

- **Frame rate:** 60 FPS target
- **Product capacity:** 1-20+ products (optimal: 6)
- **Animation complexity:** Moderate (30 particles + product animations)
- **Memory usage:** Low (CSS gradients, SVG assets)
- **GPU usage:** Moderate (backdrop-filter, transforms)

## 🎨 Design Philosophy

### Zen Garden Principles
- **Simplicity:** Clean, uncluttered layouts
- **Natural elements:** Organic colors, flowing motion
- **Balance:** Asymmetric but harmonious positioning
- **Tranquility:** Slow, smooth animations
- **Depth:** Layered elements create spatial awareness

### Animation Philosophy
- **No jarring motion** - All animations use smooth easing
- **Organic flow** - Products move like floating on water
- **Subtle depth** - 3D rotations create dimensionality
- **Continuous motion** - Idle animations never stop
- **Atmosphere** - Particles and ripples add ambiance

## 📝 Notes

- **Background Image:** Currently uses CSS gradient. Original plan included AI-generated zen garden image, but fallback gradient provides excellent aesthetic
- **SVG Assets:** Hand-coded for maximum control and crisp rendering
- **Font Loading:** Google Fonts CDN (ensure internet connection for rendering)
- **Product Images:** Expects valid image URLs (placeholder URLs included for testing)

## ✅ Quality Checklist

- [x] Dynamic product loading (1-20+ products)
- [x] Automatic layout calculation
- [x] Time-based animations (no interaction)
- [x] Smooth 60 FPS performance
- [x] Professional visual design
- [x] Complete GSAP implementation
- [x] Responsive product sizing
- [x] Depth and layering effects
- [x] Ambient atmosphere (particles, ripples)
- [x] Production-ready code

---

**Template Version:** 1.0.0  
**Created:** 2026-01-29  
**Resolution:** 1920x1080  
**Duration:** 10+ seconds (looping idle)  
**Style:** Zen Garden Spa Aesthetic
