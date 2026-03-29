export const API_BASE = 'https://dummyjson.com'
export const FREE_SHIPPING_THRESHOLD = 150
export const SHIPPING_COST = 12.99
export const TAX_RATE = 0.08

export const SORT_OPTIONS = [
  { value: 'default',    label: 'Featured'           },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Top Rated'          },
  { value: 'name-asc',   label: 'Name: A–Z'          },
]

export const CATEGORIES = [
  { slug: 'all',                 label: 'All Products'      },
  { slug: 'beauty',              label: 'Beauty'            },
  { slug: 'fragrances',          label: 'Fragrances'        },
  { slug: 'furniture',           label: 'Furniture'         },
  { slug: 'groceries',           label: 'Groceries'         },
  { slug: 'home-decoration',     label: 'Home Decoration'   },
  { slug: 'kitchen-accessories', label: 'Kitchen'           },
  { slug: 'laptops',             label: 'Laptops'           },
  { slug: 'mens-shirts',         label: "Men's Shirts"      },
  { slug: 'mens-shoes',          label: "Men's Shoes"       },
  { slug: 'mens-watches',        label: "Men's Watches"     },
  { slug: 'mobile-accessories',  label: 'Mobile Accessories'},
  { slug: 'motorcycle',          label: 'Motorcycle'        },
  { slug: 'skin-care',           label: 'Skin Care'         },
  { slug: 'smartphones',         label: 'Smartphones'       },
  { slug: 'sports-accessories',  label: 'Sports'            },
  { slug: 'sunglasses',          label: 'Sunglasses'        },
  { slug: 'tablets',             label: 'Tablets'           },
  { slug: 'tops',                label: 'Tops'              },
  { slug: 'vehicle',             label: 'Vehicles'          },
  { slug: 'womens-bags',         label: "Women's Bags"      },
  { slug: 'womens-dresses',      label: "Women's Dresses"   },
  { slug: 'womens-jewellery',    label: "Women's Jewellery" },
  { slug: 'womens-shoes',        label: "Women's Shoes"     },
  { slug: 'womens-watches',      label: "Women's Watches"   },
]

// ── Category showcase grid (homepage) ── unique fresh images
export const SHOWCASE_CATEGORIES = [
  {
    slug: 'smartphones',
    label: 'Tech & Gadgets',
    img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&auto=format&fit=crop&q=80',
    span: 'big',
  },
  {
    slug: 'beauty',
    label: 'Beauty',
    img: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&auto=format&fit=crop&q=80',
    span: 'sm',
  },
  {
    slug: 'mens-watches',
    label: "Men's Watches",
    img: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&auto=format&fit=crop&q=80',
    span: 'sm',
  },
  {
    slug: 'womens-shoes',
    label: "Women's Shoes",
    img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&auto=format&fit=crop&q=80',
    span: 'sm',
  },
  {
    slug: 'furniture',
    label: 'Home & Living',
    img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=80',
    span: 'sm',
  },
]

export const MARQUEE_ITEMS = [
  'PREMIUM QUALITY', 'FREE SHIPPING $150+', 'CURATED STYLE',
  'NEW ARRIVALS', 'FREE RETURNS', 'EASY 30-DAY RETURNS',
  'PREMIUM QUALITY', 'FREE SHIPPING $150+', 'CURATED STYLE',
  'NEW ARRIVALS', 'FREE RETURNS', 'EASY 30-DAY RETURNS',
]

export const FALLBACK_IMG = 'https://placehold.co/400x400/f0ede8/a3a3a3?text=No+Image'

// ── Blog card images ── completely different set
export const BLOG_IMAGES = [
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=700&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=700&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1485875437342-9b39470b3d95?w=700&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&auto=format&fit=crop&q=80',
]
