// ========================================
// GLOBAL VARIABLES
// ========================================
let PRODUCTS = [];
const CANVAS_WIDTH = 1920;
const CANVAS_HEIGHT = 1080;

// ========================================
// LOAD PRODUCTS FROM JSON
// ========================================
async function loadProducts() {
  try {
    const response = await fetch('./products.json');
    const data = await response.json();
    PRODUCTS = data.products || [];
    console.log(`Loaded ${PRODUCTS.length} products`);
    initializeScene();
  } catch (error) {
    console.error('Failed to load products.json:', error);
    // Fallback for testing - empty scene
    PRODUCTS = [];
    initializeScene();
  }
}

// ========================================
// DYNAMIC LAYOUT CALCULATION
// ========================================
function calculateLayout(productCount) {
  const margins = { x: 120, y: 80 };
  const usableWidth = CANVAS_WIDTH - (margins.x * 2);
  const usableHeight = CANVAS_HEIGHT - (margins.y * 2);
  
  // Predefined layouts for optimal spacing
  const layouts = {
    1: [{ x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2 }],
    2: [
      { x: CANVAS_WIDTH * 0.35, y: CANVAS_HEIGHT / 2 },
      { x: CANVAS_WIDTH * 0.65, y: CANVAS_HEIGHT / 2 }
    ],
    3: [
      { x: CANVAS_WIDTH * 0.25, y: CANVAS_HEIGHT / 2 },
      { x: CANVAS_WIDTH * 0.5, y: CANVAS_HEIGHT / 2 },
      { x: CANVAS_WIDTH * 0.75, y: CANVAS_HEIGHT / 2 }
    ],
    4: [
      { x: CANVAS_WIDTH * 0.3, y: CANVAS_HEIGHT * 0.4 },
      { x: CANVAS_WIDTH * 0.7, y: CANVAS_HEIGHT * 0.4 },
      { x: CANVAS_WIDTH * 0.3, y: CANVAS_HEIGHT * 0.6 },
      { x: CANVAS_WIDTH * 0.7, y: CANVAS_HEIGHT * 0.6 }
    ],
    5: [
      { x: CANVAS_WIDTH * 0.2, y: CANVAS_HEIGHT * 0.35 },
      { x: CANVAS_WIDTH * 0.5, y: CANVAS_HEIGHT * 0.35 },
      { x: CANVAS_WIDTH * 0.8, y: CANVAS_HEIGHT * 0.35 },
      { x: CANVAS_WIDTH * 0.35, y: CANVAS_HEIGHT * 0.65 },
      { x: CANVAS_WIDTH * 0.65, y: CANVAS_HEIGHT * 0.65 }
    ],
    6: [
      { x: CANVAS_WIDTH * 0.25, y: CANVAS_HEIGHT * 0.35 },
      { x: CANVAS_WIDTH * 0.5, y: CANVAS_HEIGHT * 0.35 },
      { x: CANVAS_WIDTH * 0.75, y: CANVAS_HEIGHT * 0.35 },
      { x: CANVAS_WIDTH * 0.25, y: CANVAS_HEIGHT * 0.65 },
      { x: CANVAS_WIDTH * 0.5, y: CANVAS_HEIGHT * 0.65 },
      { x: CANVAS_WIDTH * 0.75, y: CANVAS_HEIGHT * 0.65 }
    ]
  };
  
  if (layouts[productCount]) {
    return layouts[productCount];
  }
  
  // Grid layout for 7+ products
  const cols = Math.ceil(Math.sqrt(productCount));
  const rows = Math.ceil(productCount / cols);
  const hSpacing = usableWidth / (cols + 1);
  const vSpacing = usableHeight / (rows + 1);
  
  const positions = [];
  for (let i = 0; i < productCount; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    positions.push({
      x: margins.x + hSpacing * (col + 1),
      y: margins.y + vSpacing * (row + 1)
    });
  }
  
  return positions;
}

// ========================================
// RENDER PRODUCTS INTO DOM
// ========================================
function renderProducts() {
  const container = document.getElementById('products-container');
  const positions = calculateLayout(PRODUCTS.length);
  
  // Add grid class for styling
  const gridClass = PRODUCTS.length === 1 ? 'products-grid-1' :
                    PRODUCTS.length <= 3 ? `products-grid-${PRODUCTS.length}` :
                    'products-grid-many';
  container.className = gridClass;
  
  PRODUCTS.forEach((product, index) => {
    const pos = positions[index];
    
    const productEl = document.createElement('div');
    productEl.className = 'product';
    productEl.dataset.index = index;
    
    // Center products on their position
    const productWidth = PRODUCTS.length === 1 ? 380 : 
                         PRODUCTS.length <= 3 ? 320 : 
                         PRODUCTS.length <= 6 ? 280 : 240;
    productEl.style.left = `${pos.x - productWidth / 2}px`;
    productEl.style.top = `${pos.y - 200}px`;
    
    productEl.innerHTML = `
      <img class="product-image" src="${product.image_url}" alt="${product.name}">
      <h2 class="product-name">${product.name}</h2>
      <div class="product-price">${product.price}</div>
      ${product.meta ? `<div class="product-meta">${product.meta}</div>` : ''}
    `;
    
    container.appendChild(productEl);
  });
}

// ========================================
// CREATE AMBIENT PARTICLES
// ========================================
function createParticles() {
  const container = document.getElementById('particles-container');
  const particleCount = 30;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * CANVAS_WIDTH}px`;
    particle.style.top = `${Math.random() * CANVAS_HEIGHT}px`;
    particle.style.opacity = Math.random() * 0.4 + 0.2;
    container.appendChild(particle);
  }
}

// ========================================
// GSAP ANIMATIONS
// ========================================
function animateScene() {
  gsap.registerPlugin(MotionPathPlugin);
  
  const tl = gsap.timeline();
  const productCount = PRODUCTS.length;
  
  // Calculate dynamic stagger timing
  const staggerDelay = Math.max(0.12, Math.min(0.25, 2.5 / Math.max(productCount, 1)));
  
  // ========================================
  // PHASE 1: BACKGROUND ENTRANCE (0s - 1.5s)
  // ========================================
  
  // Background gradient animation
  tl.fromTo('#background', 
    {
      opacity: 0,
      scale: 1.15
    },
    {
      opacity: 1,
      scale: 1,
      duration: 1.5,
      ease: 'power2.out'
    }, 0
  );
  
  // Water ripples fade in
  tl.fromTo('#water-ripples',
    {
      opacity: 0
    },
    {
      opacity: 0.6,
      duration: 2,
      ease: 'sine.inOut'
    }, 0.5
  );
  
  // Leaf overlay entrance
  tl.fromTo('#leaf-overlay',
    {
      opacity: 0,
      scale: 1.1
    },
    {
      opacity: 0.85,
      scale: 1,
      duration: 2,
      ease: 'power1.out'
    }, 0.8
  );
  
  // ========================================
  // PHASE 2: PRODUCTS ENTRANCE (1.5s - 4s)
  // ========================================
  
  if (PRODUCTS.length > 0) {
    // Products slide in from bottom like floating on water
    tl.fromTo('.product',
      {
        y: 150,
        opacity: 0,
        scale: 0.85,
        rotationX: 15
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        rotationX: 0,
        duration: 1.2,
        stagger: staggerDelay,
        ease: 'power2.out'
      }, 1.5
    );
    
    // Product images subtle scale
    tl.fromTo('.product-image',
      {
        scale: 0.9,
        opacity: 0
      },
      {
        scale: 1,
        opacity: 1,
        duration: 1,
        stagger: staggerDelay,
        ease: 'back.out(1.2)'
      }, 1.8
    );
  }
  
  // ========================================
  // PHASE 3: IDLE ANIMATIONS (4s onwards)
  // ========================================
  
  // Gentle floating motion for products
  if (PRODUCTS.length > 0) {
    tl.to('.product',
      {
        y: '+=15',
        duration: 3.5,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        stagger: {
          each: 0.15,
          from: 'random'
        }
      }, 4
    );
    
    // Subtle rotation for depth
    tl.to('.product',
      {
        rotationY: 3,
        rotationX: 2,
        duration: 4,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        stagger: {
          each: 0.2,
          from: 'center'
        }
      }, 4.5
    );
  }
  
  // Water ripples continuous animation
  tl.to('.ripple-layer',
    {
      opacity: 0.4,
      duration: 3,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut'
    }, 2
  );
  
  // Background gradient subtle shift
  tl.to('#background',
    {
      backgroundPosition: '100% 100%',
      duration: 20,
      repeat: -1,
      yoyo: true,
      ease: 'none'
    }, 0
  );
  
  // Ambient particles floating
  const particles = document.querySelectorAll('.particle');
  particles.forEach((particle, i) => {
    const duration = 8 + Math.random() * 6;
    const delay = Math.random() * 3;
    const yDistance = -100 - Math.random() * 150;
    const xDistance = (Math.random() - 0.5) * 100;
    
    gsap.to(particle, {
      y: yDistance,
      x: xDistance,
      opacity: 0,
      duration: duration,
      delay: delay,
      repeat: -1,
      ease: 'sine.inOut'
    });
  });
  
  // Leaf overlay gentle sway
  tl.to('#leaf-overlay',
    {
      x: 5,
      y: 3,
      rotation: 0.5,
      duration: 6,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut'
    }, 3
  );
  
  console.log(`Animation initialized for ${productCount} products`);
}

// ========================================
// INITIALIZE SCENE
// ========================================
function initializeScene() {
  if (PRODUCTS.length === 0) {
    console.warn('No products loaded - rendering empty zen scene');
  }
  
  createParticles();
  renderProducts();
  animateScene();
}

// ========================================
// START ON DOM READY
// ========================================
window.addEventListener('DOMContentLoaded', loadProducts);
