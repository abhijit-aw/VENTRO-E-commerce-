/* =========================================================
   VENTRO – Live Elegant
   Vanilla JS + Bootstrap 5 + Public REST API Integration
   Sections:
1. Product Data & Live Catalog Fetch
2. Hero Slider
3. Product Rendering (Best Sellers / New Arrivals)
4. Category Grid & Filtering
5. Collections & Filtering
6. Brands & Filtering
7. Search
8. Product Details Modal
9. Cart
10. Wishlist
11. Account Login
12. Local Storage
13. Toast Notifications
14. Category Nav + Nav bindings
========================================================= */

/* -------------------- 1. Product Data -------------------- */
const STATIC_PRODUCTS = [
  {
    id: 1,
    name: "Samsung Galaxy S25 Ultra 5G",
    category: "Mobiles",
    brand: "Samsung",
    collection: "Premium Tech Collection",
    price: 91990,
    oldPrice: 129999,
    rating: 4.8,
    reviews: 2860,
    badge: "29% OFF",
    image:
      "https://rukminim2.flixcart.com/image/1280/1280/xif0q/mobile/t/d/o/-original-imahgfmztybfugwr.jpeg?q=90",
    description:
      "Samsung Galaxy S25 Ultra 5G with Titanium Black finish, 256GB storage and 12GB RAM, designed for premium performance and everyday productivity.",
    colors: ["#1c1c1c"],
    sizes: ["256GB"],
    bestSeller: true,
  },
  {
    id: 2,
    name: "Luxe Chrono Watch",
    category: "Watches",
    brand: "Fossil",
    collection: "Premium Essentials",
    price: 12999,
    oldPrice: 16999,
    rating: 4.8,
    reviews: 980,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    description:
      "Swiss-inspired chronograph with sapphire crystal and premium leather strap.",
    colors: ["#3a2f24", "#8c5a2b", "#1c1712"],
    sizes: ["One Size"],
    bestSeller: true,
  },
  {
    id: 3,
    name: "Urban Leather Backpack",
    category: "Bags",
    brand: "Fossil",
    collection: "Everyday Collection",
    price: 3999,
    oldPrice: 5499,
    rating: 4.6,
    reviews: 780,
    badge: "HOT",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    description:
      "Full-grain leather backpack with padded laptop sleeve and adjustable straps.",
    colors: ["#3a2f24", "#1c1712"],
    sizes: ["One Size"],
    bestSeller: true,
  },
  {
    id: 4,
    name: "SoundMax Over-Ear",
    category: "Electronics",
    brand: "Sony",
    collection: "Tech Collection",
    price: 2999,
    oldPrice: 5999,
    rating: 4.7,
    reviews: 1100,
    badge: "SALE",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80",
    description:
      "Wireless over-ear headphones with 40-hour battery and active noise cancellation.",
    colors: ["#1c1712", "#8c5a2b"],
    sizes: ["One Size"],
    bestSeller: true,
  },
  {
    id: 5,
    name: "Cetaphil Oily Skin Cleanser Face Wash",
    category: "Beauty",
    brand: "Cetaphil",
    collection: "Beauty Collection",
    price: 563,
    oldPrice: 749,
    rating: 4.6,
    reviews: 2140,
    badge: "25% OFF",
    image:
      "https://rukminim2.flixcart.com/image/1280/1280/xif0q/face-wash/g/2/v/-enriched-transparent-original-imahgmzgdgjytsep.png?q=90",
    description:
      "Gentle face cleanser for oily skin that helps remove excess oil and impurities while keeping the skin feeling fresh.",
    colors: ["#ffffff"],
    sizes: ["118 ml"],
    bestSeller: true,
  },
  {
    id: 6,
    name: "RED TAPE Football Shoes For Men",
    category: "Footwear",
    brand: "RED TAPE",
    collection: "Sports Collection",
    price: 1072,
    oldPrice: 6699,
    rating: 4.5,
    reviews: 1250,
    badge: "84% OFF",
    image:
      "https://rukminim2.flixcart.com/image/1280/1280/xif0q/shoe/1/b/u/-watermarked-original-imahnsbnmvyd2gdn.jpeg?q=90",
    description:
      "Men's football shoes in a stylish White and Grey combination, designed for comfort, grip and an active sports experience.",
    colors: ["#ffffff", "#808080"],
    sizes: ["7", "8", "9", "10", "11"],
    bestSeller: true,
  },
  {
    id: 7,
    name: "Premium Men's Kurta",
    category: "Fashion",
    brand: "Sangria",
    collection: "Streetwear Collection",
    price: 2999,
    oldPrice: 5999,
    rating: 4.7,
    reviews: 1900,
    badge: "SALE",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiNireFiN13wanXDBMKKuEH9hBM4PXBsJmY-GpKGFqcg&s=10",
    description:
      "Premium men's kurta with elegant design, comfortable fabric and a stylish ethnic look.",
    colors: ["#1c1712", "#c99a63", "#f6efe4"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    bestSeller: true,
  },
  {
    id: 8,
    name: "Godrej 1.5 Ton 4 Star Split Inverter AC",
    category: "Appliances",
    brand: "Godrej",
    collection: "Home Appliances Collection",
    price: 33990,
    oldPrice: 50600,
    rating: 4.5,
    reviews: 1240,
    badge: "33% OFF",
    image:
      "https://rukminim2.flixcart.com/image/1280/1280/xif0q/air-conditioner-new/k/f/3/-original-imahhve3qjt5rpsb.jpeg?q=90",
    description:
      "Godrej 1.5 Ton 4 Star Split Inverter AC with 5-in-1 convertible cooling, AI-powered technology, heavy-duty cooling up to 52°C and i-Sense technology.",
    colors: ["#ffffff"],
    sizes: ["1.5 Ton"],
    bestSeller: true,
  },
  {
    id: 9,
    name: "Attache Carbon Steel Collapsible Wardrobe",
    category: "Furniture",
    brand: "Attache",
    collection: "Home & Living Collection",
    price: 721,
    oldPrice: 3999,
    rating: 4.3,
    reviews: 850,
    badge: "82% OFF",
    image:
      "https://rukminim2.flixcart.com/image/1280/1280/xif0q/collapsible-wardrobe/a/z/q/11-carbon-steel-51-3-at-3-door-grey-attache-grey-26-original-imahpz3cefxer64w.jpeg?q=90",
    description:
      "Carbon steel collapsible wardrobe with a grey finish and DIY design, perfect for convenient and organized home storage.",
    colors: ["#808080"],
    sizes: ["Standard"],
    bestSeller: true,
  },
  {
    id: 10,
    name: "OnePlus Nord Buds 2r",
    category: "Electronics",
    brand: "OnePlus",
    collection: "Tech Collection",
    price: 1799,
    oldPrice: 2299,
    rating: 4.4,
    reviews: 1850,
    badge: "22% OFF",
    image:
      "https://rukminim2.flixcart.com/image/1280/1280/xif0q/headphone/e/d/c/-original-imagtyp3ykzccjwj.jpeg?q=90",
    description:
      "True wireless earbuds with dual microphone and AI crystal clear calls, designed for comfortable everyday listening.",
    colors: ["#777777"],
    sizes: ["One Size"],
    bestSeller: true,
  },
  {
    id: 11,
    name: "Dell 16 Premium Laptop",
    category: "Electronics",
    brand: "Dell",
    collection: "Premium Tech Collection",
    price: 149999,
    oldPrice: 159999,
    rating: 4.1,
    reviews: 424,
    badge: "PREMIUM",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2XE8NWV1dix_El-yZMFp11WPQ4ugiLNbMNIpIYFTlCA&s=10",
    description:
      "Premium 16.3-inch laptop with Intel Core Ultra 7 processor, RTX 5050 graphics, 16GB LPDDR5X memory and 1TB NVMe SSD.",
    colors: ["#c8c8c8"],
    sizes: ["1TB SSD"],
    bestSeller: true,
  },
  {
    id: 12,
    name: "Funtoos Octopus Reversible Soft Toy",
    category: "Toys",
    brand: "Funtoos",
    collection: "Kids Collection",
    price: 156,
    oldPrice: 999,
    rating: 4.5,
    reviews: 1250,
    badge: "84% OFF",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8CNLTpK39DHEpy_pA2AhrJWMbOIz-pf2ejZUjnniaQw&s=10",
    description:
      "Cute 20 cm reversible octopus soft toy with a sensory fidget design, perfect for kids and playful everyday fun.",
    colors: ["#f5a6c8", "#8ecae6", "#ffd166"],
    sizes: ["20 cm"],
    bestSeller: true,
  },
  {
    id: 13,
    name: "iPhone 17 Pro Max",
    category: "Mobiles",
    brand: "Apple",
    collection: "Premium Tech Collection",
    price: 149999,
    oldPrice: 159999,
    rating: 4.9,
    reviews: 3250,
    badge: "NEW",
    image:
      "https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/original/apple/494741644/0/KOEsdSJnzU-w2UMH0w2JC-AppleiPhone17ProMax-MP-494741644-i-1-1200Wx1200H.jpeg",
    description:
      "Premium flagship smartphone with a stunning display, powerful performance and advanced camera system.",
    colors: ["#1c1c1c", "#d4d2cb", "#f5f5f5"],
    sizes: ["256GB", "512GB", "1TB"],
    newArrival: true,
  },
  {
    id: 14,
    name: "Chunky Sneakers",
    category: "Footwear",
    brand: "Adidas",
    collection: "Streetwear Collection",
    price: 5499,
    oldPrice: 6999,
    rating: 4.6,
    reviews: 810,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    description: "Statement chunky-sole sneakers with premium mesh upper.",
    colors: ["#ffffff", "#1c1712"],
    sizes: ["7", "8", "9", "10", "11"],
    newArrival: true,
  },
  {
    id: 15,
    name: "Apple AirPods Pro 3",
    category: "Electronics",
    brand: "Apple",
    collection: "Premium Tech Collection",
    price: 23900,
    oldPrice: 25900,
    rating: 4.7,
    reviews: 3200,
    badge: "NEW",
    image:
      "https://rukminim2.flixcart.com/image/1280/1280/xif0q/headphone/3/b/c/-original-imahftffyzcx5ksy.jpeg?q=90",
    description:
      "Premium Apple true wireless earbuds in white, designed for an immersive audio experience and comfortable everyday listening.",
    colors: ["#ffffff"],
    sizes: ["One Size"],
    newArrival: true,
  },
  {
    id: 16,
    name: "SareeHB Woven Banarasi Satin Saree",
    category: "Fashion",
    brand: "SareeHB",
    collection: "Luxury Accessories",
    price: 517,
    oldPrice: 4999,
    rating: 4.5,
    reviews: 1120,
    badge: "NEW",
    image:
      "https://rukminim2.flixcart.com/image/1280/1280/xif0q/sari/t/p/a/free-satinmaroon3-0-sareehb-unstitched-original-imahzydab2fxqgc2.jpeg?q=90",
    description:
      "Elegant woven Banarasi satin saree in a rich maroon shade, perfect for festive and traditional occasions.",
    colors: ["#800000"],
    sizes: ["Free Size"],
    newArrival: true,
  },
  {
    id: 17,
    name: "Dior Sauvage Eau de Toilette",
    category: "Beauty",
    brand: "Dior",
    collection: "Luxury Accessories",
    price: 12400,
    oldPrice: 14500,
    rating: 4.7,
    reviews: 37000,
    badge: "NEW",
    image:
      "https://images.openai.com/thumbnails/url/MWnVSnicDclJDoIwFADQEyEJxBRIjEEmhxRECeqKSJmqCC39VeFUXsfb6Nu-76cBYMJS1bIjw8igLBTIO31WC7gCJTPSP1TR9IzRrl7yxf8sOyzMgCTuKbLD45SN1EPo1iU3F3OqO0arVPIxNBsDekXIFlcg7-sMl9rTIf3cZsUud_xVKuO39KPtgT6DfbiqAp1jX4A5mWzfHlGGG09L40vpjozPETfIQZviM1ZeP9myPzA",
    description:
      "A fresh and sophisticated men's fragrance with a bold character, perfect for everyday wear and evening occasions.",
    colors: ["#111111"],
    sizes: ["100 ml"],
    newArrival: true,
  },
  {
    id: 18,
    name: "Smart Watch Pro",
    category: "Electronics",
    brand: "Sony",
    collection: "Tech Collection",
    price: 8999,
    oldPrice: 11999,
    rating: 4.6,
    reviews: 910,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
    description:
      "AMOLED smartwatch with health tracking, GPS and 7-day battery.",
    colors: ["#1c1712", "#c99a63"],
    sizes: ["One Size"],
    newArrival: true,
  },
  {
    id: 19,
    name: "Minimalist Wallet",
    category: "Accessories",
    brand: "Fossil",
    collection: "Premium Essentials",
    price: 1699,
    oldPrice: 2499,
    rating: 4.7,
    reviews: 560,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    description: "Slim RFID-blocking leather wallet for the modern minimalist.",
    colors: ["#3a2f24", "#1c1712"],
    sizes: ["One Size"],
    newArrival: true,
  },
  {
    id: 20,
    name: "Designer Hoodie",
    category: "Fashion",
    brand: "Puma",
    collection: "Streetwear Collection",
    price: 2499,
    oldPrice: 3499,
    rating: 4.7,
    reviews: 640,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    description:
      "Heavyweight fleece hoodie with elevated silhouette and clean detailing.",
    colors: ["#1c1712", "#8a7a68"],
    sizes: ["S", "M", "L", "XL"],
    newArrival: true,
  },
  {
    id: 21,
    name: "Airvolt X1 Runners",
    category: "Footwear",
    brand: "Nike",
    collection: "Streetwear Collection",
    price: 6999,
    oldPrice: 9999,
    rating: 4.8,
    reviews: 1400,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80",
    description: "Performance running shoes with next-gen foam and knit upper.",
    colors: ["#ffffff", "#1c1712"],
    sizes: ["7", "8", "9", "10", "11"],
  },
  {
    id: 22,
    name: "Aviator Sunglasses",
    category: "Accessories",
    brand: "Fossil",
    collection: "Luxury Accessories",
    price: 1999,
    oldPrice: 2999,
    rating: 4.5,
    reviews: 420,
    image:
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80",
    description:
      "Classic aviator sunglasses with polarized lenses and titanium frame.",
    colors: ["#1c1712", "#c99a63"],
    sizes: ["One Size"],
  },
  {
    id: 23,
    name: "Premium Tote Bag",
    category: "Bags",
    brand: "Puma",
    collection: "Luxury Accessories",
    price: 2999,
    oldPrice: 3999,
    rating: 4.6,
    reviews: 390,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
    description:
      "Handcrafted leather tote with soft interior and structured silhouette.",
    colors: ["#3a2f24", "#1c1712"],
    sizes: ["One Size"],
  },
  {
    id: 24,
    name: "Wireless Earbuds Pro",
    category: "Electronics",
    brand: "Bose",
    collection: "Tech Collection",
    price: 4499,
    oldPrice: 6999,
    rating: 4.7,
    reviews: 1050,
    badge: "SALE",
    image:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
    description:
      "True wireless earbuds with active noise cancellation and 30-hour case.",
    colors: ["#ffffff", "#1c1712"],
    sizes: ["One Size"],
  },
  {
    id: 25,
    name: "Classic Denim Jacket",
    category: "Fashion",
    brand: "Adidas",
    collection: "Everyday Collection",
    price: 2799,
    oldPrice: 3999,
    rating: 4.5,
    reviews: 520,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    description: "Timeless denim jacket with a slim modern cut.",
    colors: ["#3a4a5a", "#1c1712"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 26,
    name: "Runner Trainers",
    category: "Footwear",
    brand: "Puma",
    collection: "Summer Collection",
    price: 3799,
    oldPrice: 5499,
    rating: 4.6,
    reviews: 730,
    image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80",
    description: "Featherweight running trainers with breathable mesh upper.",
    colors: ["#ffffff", "#8c5a2b"],
    sizes: ["7", "8", "9", "10"],
  },
  {
    id: 27,
    name: "Leather Belt",
    category: "Accessories",
    brand: "Casio",
    collection: "Premium Essentials",
    price: 1299,
    oldPrice: 1899,
    rating: 4.5,
    reviews: 280,
    image:
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80",
    description: "Full-grain leather belt with brushed metal buckle.",
    colors: ["#3a2f24", "#1c1712"],
    sizes: ["32", "34", "36", "38"],
  },
  {
    id: 28,
    name: "Bluetooth Speaker",
    category: "Electronics",
    brand: "Bose",
    collection: "Tech Collection",
    price: 3499,
    oldPrice: 4999,
    rating: 4.6,
    reviews: 610,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
    description: "360° portable Bluetooth speaker with 20-hour playback.",
    colors: ["#1c1712"],
    sizes: ["One Size"],
  },
  {
    id: 29,
    name: "Signature Perfume",
    category: "Beauty",
    brand: "Casio",
    collection: "Luxury Accessories",
    price: 2499,
    oldPrice: 3499,
    rating: 4.8,
    reviews: 410,
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
    description:
      "Unisex signature fragrance with notes of oud, vanilla and citrus.",
    colors: ["#8c5a2b"],
    sizes: ["50ml", "100ml"],
  },
  {
    id: 30,
    name: "Casual Sneakers",
    category: "Footwear",
    brand: "Adidas",
    collection: "Summer Collection",
    price: 3299,
    oldPrice: 4499,
    rating: 4.5,
    reviews: 480,
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
    description: "Everyday low-top sneakers with soft foam sole.",
    colors: ["#ffffff", "#1c1712"],
    sizes: ["7", "8", "9", "10", "11"],
  },
  {
    id: 31,
    name: "Analog Watch",
    category: "Watches",
    brand: "Casio",
    collection: "Everyday Collection",
    price: 2999,
    oldPrice: 4499,
    rating: 4.6,
    reviews: 340,
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
    description: "Minimalist analog watch with steel case and mesh strap.",
    colors: ["#1c1712", "#c99a63"],
    sizes: ["One Size"],
  },
  {
    id: 32,
    name: "Leather Loafers",
    category: "Footwear",
    brand: "Fossil",
    collection: "Premium Essentials",
    price: 4599,
    oldPrice: 6499,
    rating: 4.7,
    reviews: 390,
    image:
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80",
    description: "Hand-stitched leather loafers with cushioned insole.",
    colors: ["#3a2f24", "#1c1712"],
    sizes: ["7", "8", "9", "10", "11"],
  },
];

let products = [...STATIC_PRODUCTS];

/* -------------------- Public REST API Integration -------------------- */
const FAKESTORE_API_URL = "https://fakestoreapi.com/products";

function mapApiCategory(rawCat) {
  const c = String(rawCat || "").toLowerCase();
  if (c.includes("clothing")) return "Fashion";
  if (c.includes("jewelery")) return "Accessories";
  if (c.includes("electronics")) return "Electronics";
  return "Fashion";
}

function normalizeApiProduct(item) {
  const inrPrice = Math.max(499, Math.round(Number(item.price || 10) * 85));
  const oldPrice = Math.round(inrPrice * 1.25);
  const mappedCategory = mapApiCategory(item.category);

  return {
    id: 100 + Number(item.id),
    name: item.title,
    category: mappedCategory,
    brand: "VENTRO Exclusive",
    collection:
      mappedCategory === "Electronics"
        ? "Tech Collection"
        : "Everyday Collection",
    price: inrPrice,
    oldPrice,
    rating: item.rating?.rate || 4.5,
    reviews: item.rating?.count || 120,
    badge: Number(item.id) % 2 === 0 ? "TRENDING" : "FEATURED",
    image: item.image,
    description: item.description,
    colors: ["#1c1c1c", "#8c5a2b"],
    sizes: mappedCategory === "Fashion" ? ["S", "M", "L", "XL"] : ["One Size"],
    bestSeller: Number(item.id) <= 4,
    newArrival: Number(item.id) >= 5 && Number(item.id) <= 8,
  };
}

function ensureApiStatusContainer() {
  let box = $("#apiStatusBox");
  if (!box && $("#bestSellersGrid")) {
    $("#bestSellersGrid").insertAdjacentHTML(
      "beforebegin",
      '<div id="apiStatusBox" class="mb-4" aria-live="polite"></div>',
    );
    box = $("#apiStatusBox");
  }
  return box;
}

async function loadLiveProducts() {
  const statusBox = ensureApiStatusContainer();
  const bsGrid = $("#bestSellersGrid");
  const naGrid = $("#newArrivalsGrid");

  // 1. Loading State (shown only while fetching)
  if (bsGrid) {
    bsGrid.innerHTML = `
      <div class="col-12 text-center py-5">
        <div class="spinner-border text-dark" role="status"></div>
        <p class="text-muted mt-2 mb-0">Loading latest collection…</p>
      </div>`;
  }

  try {
    const response = await fetch(FAKESTORE_API_URL);
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    const rawItems = await response.json();
    const apiMapped = rawItems.map(normalizeApiProduct);

    products = [...apiMapped, ...STATIC_PRODUCTS];

    // 2. Success State: keep UI clean without developer banners
    if (statusBox) {
      statusBox.innerHTML = "";
    }

    renderBestSellers();
    renderNewArrivals();
  } catch (error) {
    // 3. Error State + Retry Button (graceful fallback to curated catalog)
    products = [...STATIC_PRODUCTS];
    if (statusBox) {
      statusBox.innerHTML = `
        <div class="alert alert-warning d-flex align-items-center justify-content-between flex-wrap gap-2 mb-0" role="alert">
          <span><i class="bi bi-wifi-off me-2"></i>Couldn't load the latest items right now. Showing curated catalog.</span>
          <button type="button" class="btn btn-sm btn-dark" id="apiRetryBtn">
            <i class="bi bi-arrow-clockwise"></i> Retry
          </button>
        </div>`;
      $("#apiRetryBtn")?.addEventListener("click", loadLiveProducts);
    }
    if (bsGrid) renderBestSellers();
    if (naGrid) renderNewArrivals();
    console.error("Product catalog fetch failed:", error);
  }
}

/* -------------------- Utilities -------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const fmt = (n) => "₹" + n.toLocaleString("en-IN");
const norm = (s) => String(s || "").trim().toLowerCase();
const findProduct = (id) => products.find((p) => p.id === Number(id));

function stars(rating) {
  let full = Math.floor(rating),
    half = rating - full >= 0.5,
    out = "";
  for (let i = 0; i < full; i++) out += '<i class="bi bi-star-fill"></i>';
  if (half) out += '<i class="bi bi-star-half"></i>';
  for (let i = full + (half ? 1 : 0); i < 5; i++)
    out += '<i class="bi bi-star"></i>';
  return out;
}
function discount(price, old) {
  if (!old) return 0;
  return Math.round(((old - price) / old) * 100);
}

/* -------------------- 13. Toast -------------------- */
function showToast(message, type = "success") {
  const root = $("#toastRoot");
  const id = "t" + Date.now();
  const icon =
    type === "success"
      ? "bi-check-circle"
      : type === "wishlist"
        ? "bi-heart"
        : "bi-x-circle";
  const html = `
    <div class="toast align-items-center border-0" id="${id}" role="alert" data-bs-delay="1800">
      <div class="toast-body">
        <i class="bi ${icon}"></i>
        <span>${message}</span>
      </div>
    </div>`;
  root.insertAdjacentHTML("beforeend", html);
  const el = document.getElementById(id);
  const t = new bootstrap.Toast(el);
  t.show();
  el.addEventListener("hidden.bs.toast", () => el.remove());
}

/* -------------------- 12. Local Storage -------------------- */
function saveState() {
  localStorage.setItem("ventro_cart", JSON.stringify(cart));
  localStorage.setItem("ventro_wishlist", JSON.stringify(wishlist));
}
function loadState() {
  try {
    cart = JSON.parse(localStorage.getItem("ventro_cart")) || [];
    wishlist = JSON.parse(localStorage.getItem("ventro_wishlist")) || [];
    user = JSON.parse(localStorage.getItem("ventro_user")) || null;
  } catch (e) {
    cart = [];
    wishlist = [];
    user = null;
  }
}

/* -------------------- State -------------------- */
let cart = [];
let wishlist = [];
let user = null;

/* -------------------- 2. Hero Slider -------------------- */
const heroSlides = [
  {
    badge: "NEW COLLECTION",
    heading:
      'One store, <span class="highlight">everything</span><br />you love.',
    desc: "From everyday products to the latest tech, VENTRO stocks what a home actually runs on. Curated. Genuine. Delivered.",
    productBadge: "NEW",
    productName: "Airvolt X1",
    productCategory: "Performance Sneakers",
    productPrice: "₹6,999",
    productImg:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80",
    productId: 21,
  },
  {
    badge: "NEW ARRIVAL",
    heading:
      'Timeless <span class="highlight">style</span>,<br />modern precision.',
    desc: "Handcrafted timepieces engineered for the connoisseur — sapphire crystal, precise movement, premium leather.",
    productBadge: "NEW",
    productName: "Luxe Chrono",
    productCategory: "Premium Watch",
    productPrice: "₹12,999",
    productImg:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    productId: 2,
  },
  {
    badge: "TRENDING NOW",
    heading:
      'Carry your <span class="highlight">everyday</span><br />in style.',
    desc: "Full-grain leather. Padded laptop sleeve. Adjustable straps. Made for cities, built for a lifetime.",
    productBadge: "HOT",
    productName: "Urban Leather",
    productCategory: "Premium Backpack",
    productPrice: "₹3,999",
    productImg:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
    productId: 3,
  },
  {
    badge: "LIMITED DROP",
    heading: 'Immersive <span class="highlight">sound</span>,<br />anywhere.',
    desc: "Studio-grade drivers with active noise cancellation and 40-hour battery — engineered for uninterrupted listening.",
    productBadge: "SALE",
    productName: "SoundMax Pro",
    productCategory: "Wireless Headphones",
    productPrice: "₹2,999",
    productImg:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80",
    productId: 4,
  },
];

let heroIndex = 0;
let heroTimer = null;

function renderHero(index) {
  const s = heroSlides[index];
  const slide = $("#heroSlide");
  slide.classList.add("fading");
  setTimeout(() => {
    $("#heroBadge").textContent = s.badge;
    $("#heroHeading").innerHTML = s.heading;
    $("#heroDesc").textContent = s.desc;
    $("#heroProductBadge").textContent = s.productBadge;
    $("#heroProductName").textContent = s.productName;
    $("#heroProductCategory").textContent = s.productCategory;
    $("#heroProductPrice").textContent = s.productPrice;
    $("#heroProductImg").src = s.productImg;
    $("#heroProductBtn").dataset.productId = s.productId;
    $$(".slider-dots .dot").forEach((d, i) =>
      d.classList.toggle("active", i === index),
    );
    slide.classList.remove("fading");
  }, 200);
}

function nextHero() {
  heroIndex = (heroIndex + 1) % heroSlides.length;
  renderHero(heroIndex);
}
function prevHero() {
  heroIndex = (heroIndex - 1 + heroSlides.length) % heroSlides.length;
  renderHero(heroIndex);
}
function startHeroAuto() {
  stopHeroAuto();
  heroTimer = setInterval(nextHero, 5000);
}
function stopHeroAuto() {
  if (heroTimer) {
    clearInterval(heroTimer);
    heroTimer = null;
  }
}

function initHero() {
  const dotsWrap = $("#heroDots");
  dotsWrap.innerHTML = heroSlides
    .map((_, i) => `<span class="dot" data-i="${i}"></span>`)
    .join("");
  $$(".slider-dots .dot").forEach((d) =>
    d.addEventListener("click", () => {
      heroIndex = Number(d.dataset.i);
      renderHero(heroIndex);
    }),
  );
  $("#heroPrev").addEventListener("click", prevHero);
  $("#heroNext").addEventListener("click", nextHero);
  $("#heroShopBtn").addEventListener("click", () => {
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  });
  $("#heroExploreBtn").addEventListener("click", () => {
    document
      .getElementById("collections")
      .scrollIntoView({ behavior: "smooth" });
  });
  $("#heroProductBtn").addEventListener("click", (e) => {
    const id = e.currentTarget.dataset.productId;
    if (id) showProductDetails(id);
  });
  const shell = $(".hero-shell");
  shell.addEventListener("mouseenter", stopHeroAuto);
  shell.addEventListener("mouseleave", startHeroAuto);
  renderHero(0);
  startHeroAuto();
}

/* -------------------- 3. Product Card Rendering -------------------- */
function productCardHTML(p) {
  const isWished = wishlist.includes(p.id);
  const badgeClass =
    p.badge === "NEW" || p.badge === "FEATURED"
      ? "new"
      : p.badge === "HOT" || p.badge === "TRENDING"
        ? "hot"
        : "";
  const badge = p.badge
    ? `<span class="card-badge ${badgeClass}">${p.badge}</span>`
    : "";
  const oldp = p.oldPrice
    ? `<span class="card-oldprice">${fmt(p.oldPrice)}</span>`
    : "";
  const disc = p.oldPrice
    ? `<span class="card-discount">${discount(p.price, p.oldPrice)}% OFF</span>`
    : "";
  return `
    <div class="product-card" data-id="${p.id}" data-testid="product-card-${p.id}">
      <div class="card-img">
        ${badge}
        <button class="wishlist-heart ${isWished ? "active" : ""}" data-wish="${p.id}" data-testid="wish-${p.id}" aria-label="Wishlist">
          <i class="bi ${isWished ? "bi-heart-fill" : "bi-heart"}"></i>
        </button>
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="card-body">
        <div class="card-cat">${p.category}</div>
        <h3 class="card-name">${p.name}</h3>
        <div class="card-rating">${stars(p.rating)} <span>${p.rating} (${p.reviews || 0})</span></div>
        <div class="card-price-row">
          <div class="card-price-left">
            <span class="card-price">${fmt(p.price)}</span>
            ${oldp}
            ${disc}
          </div>
          <button class="card-add" data-add="${p.id}" data-testid="add-${p.id}" aria-label="Add to Cart"><i class="bi bi-plus-lg"></i></button>
        </div>
      </div>
    </div>`;
}

function renderProductGrid(container, list) {
  if (!container) return false;
  if (!list.length) {
    container.innerHTML = "";
    return false;
  }
  container.innerHTML = list.map(productCardHTML).join("");
  attachCardEvents(container);
  return true;
}

function attachCardEvents(container) {
  container.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".card-add") || e.target.closest(".wishlist-heart"))
        return;
      showProductDetails(card.dataset.id);
    });
  });
  container.querySelectorAll(".card-add").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(Number(btn.dataset.add));
    });
  });
  container.querySelectorAll(".wishlist-heart").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleWishlist(Number(btn.dataset.wish));
    });
  });
}

function renderBestSellers() {
  const list = products.filter((p) => p.bestSeller);
  renderProductGrid($("#bestSellersGrid"), list);
}
function renderNewArrivals() {
  const list = products.filter((p) => p.newArrival);
  renderProductGrid($("#newArrivalsGrid"), list);
}

/* -------------------- 4. Category Grid -------------------- */
const categoryCards = [
  {
    name: "Men's Fashion",
    slug: "Fashion",
    count: "120+ Items",
    img: "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Women's Fashion",
    slug: "Fashion",
    count: "150+ Items",
    img: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Footwear",
    slug: "Footwear",
    count: "250+ Items",
    img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Watches",
    slug: "Watches",
    count: "100+ Items",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Bags & Backpacks",
    slug: "Bags",
    count: "80+ Items",
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Accessories",
    slug: "Accessories",
    count: "180+ Items",
    img: "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Tech Accessories",
    slug: "Electronics",
    count: "120+ Items",
    img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Fragrances",
    slug: "Beauty",
    count: "60+ Items",
    img: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=500&q=80",
  },
];

function renderCategoryGrid() {
  const html = categoryCards
    .map(
      (c) => `
    <div class="cat-card" data-filter-cat="${c.slug}" data-testid="catcard-${c.slug}">
      <div class="cat-info">
        <h5>${c.name}</h5>
        <p>${c.count}</p>
      </div>
      <div class="cat-thumb"><img src="${c.img}" alt="${c.name}" /></div>
    </div>
  `,
    )
    .join("");
  $("#categoryGrid").innerHTML = html;
  $$("#categoryGrid .cat-card").forEach((card) => {
    card.addEventListener("click", () =>
      filterBy(
        "category",
        card.dataset.filterCat,
        card.querySelector("h5").textContent,
      ),
    );
  });
}

/* -------------------- 5. Collections -------------------- */
const collections = [
  {
    name: "Summer Collection",
    img: "https://images.unsplash.com/photo-1524859161049-be8ef4dc0efc?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Streetwear Collection",
    img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Premium Essentials",
    img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Tech Collection",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Luxury Accessories",
    img: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Everyday Collection",
    img: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=900&q=80",
  },
];

function renderCollections() {
  const html = collections
    .map(
      (c) => `
    <div class="collection-card" style="background-image:url('${c.img}')" data-collection="${c.name}" data-testid="col-${c.name.replace(/\s+/g, "-")}">
      <span class="k">COLLECTION</span>
      <h4>${c.name}</h4>
      <p>Shop the ${c.name.toLowerCase()}.</p>
      <a href="#">Shop Now <i class="bi bi-arrow-right"></i></a>
    </div>`,
    )
    .join("");
  $("#collectionGrid").innerHTML = html;
  $$("#collectionGrid .collection-card").forEach((card) => {
    card.addEventListener("click", () =>
      filterBy("collection", card.dataset.collection, card.dataset.collection),
    );
  });
}

/* -------------------- 6. Brands -------------------- */
const brands = [
  "Nike",
  "Adidas",
  "Puma",
  "Fossil",
  "Casio",
  "Sony",
  "Bose",
  "VENTRO Exclusive",
];
function renderBrands() {
  $("#brandRow").innerHTML = brands
    .map(
      (b) =>
        `<button class="brand-chip" data-brand="${b}" data-testid="brand-${b}">${b}</button>`,
    )
    .join("");
  $$(".brand-chip").forEach((chip) => {
    chip.addEventListener("click", () =>
      filterBy("brand", chip.dataset.brand, chip.dataset.brand),
    );
  });
}

/* -------------------- 7. Search -------------------- */
function searchProducts(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      (p.collection && p.collection.toLowerCase().includes(q)),
  );
}

function renderSearchSuggest(list) {
  const box = $("#searchSuggest");
  if (!list.length) {
    box.innerHTML = `<div class="suggest-empty">No products found.</div>`;
    box.classList.add("show");
    return;
  }
  box.innerHTML = list
    .slice(0, 6)
    .map(
      (p) => `
    <div class="suggest-item" data-id="${p.id}">
      <img src="${p.image}" alt="${p.name}" />
      <div>
        <div class="s-name">${p.name}</div>
        <div class="s-cat">${p.category} · ${p.brand}</div>
      </div>
    </div>`,
    )
    .join("");
  box.classList.add("show");
  $$("#searchSuggest .suggest-item").forEach((item) => {
    item.addEventListener("click", () => {
      showProductDetails(item.dataset.id);
      box.classList.remove("show");
      $("#searchInput").value = "";
    });
  });
}

function runFullSearch() {
  const q = $("#searchInput").value;
  const list = searchProducts(q);
  $("#searchSuggest").classList.remove("show");
  filterBy("search", q, `Search: "${q}"`, list);
}

/* -------------------- Filter Runner -------------------- */
function filterBy(kind, value, label, presetList) {
  let list = presetList;
  if (!list) {
    if (kind === "category" || kind === "cat")
      list = products.filter((p) => norm(p.category) === norm(value));
    else if (kind === "brand")
      list = products.filter((p) => norm(p.brand) === norm(value));
    else if (kind === "collection")
      list = products.filter((p) => norm(p.collection) === norm(value));
    else if (kind === "offers") list = products.filter((p) => p.oldPrice);
    else if (kind === "new")
      list = products.filter((p) => p.newArrival || p.badge === "NEW");
    else if (kind === "all") list = products.slice();
    else list = [];
  }
  const section = $("#filterResults");
  section.hidden = false;
  $("#filterTitle").textContent =
    kind === "search"
      ? "SEARCH RESULTS"
      : kind === "brand"
        ? `BRAND — ${value.toUpperCase()}`
        : kind === "collection"
          ? value.toUpperCase()
          : kind === "offers"
            ? "OFFERS"
            : kind === "new"
              ? "NEW ARRIVALS"
              : kind === "all"
                ? "ALL PRODUCTS"
                : `CATEGORY — ${label.toUpperCase()}`;
  $("#filterSub").textContent =
    `${list.length} product${list.length !== 1 ? "s" : ""} found`;
  const has = renderProductGrid($("#filterGrid"), list);
  $("#emptyState").hidden = has;
  section.scrollIntoView({ behavior: "smooth", block: "start" });
  $$(".brand-chip").forEach((c) =>
    c.classList.toggle("active", kind === "brand" && c.dataset.brand === value),
  );
  $$(".cat-chip").forEach((c) =>
    c.classList.toggle(
      "active",
      kind === "category" && norm(c.dataset.cat) === norm(value),
    ),
  );
}

/* -------------------- 8. Product Details Modal -------------------- */
let pdCurrent = null;
let pdQty = 1;
const pdModal = () => bootstrap.Modal.getOrCreateInstance($("#productModal"));

function showProductDetails(id) {
  const p = findProduct(id);
  if (!p) return;
  pdCurrent = p;
  pdQty = 1;
  $("#pdImage").src = p.image;
  $("#pdImage").alt = p.name;
  $("#pdCategory").textContent = p.category + " · " + p.brand;
  $("#pdName").textContent = p.name;
  $("#pdRating").innerHTML =
    stars(p.rating) + ` <span>${p.rating} (${p.reviews || 0} reviews)</span>`;
  $("#pdPrice").textContent = fmt(p.price);
  $("#pdOldPrice").textContent = p.oldPrice ? fmt(p.oldPrice) : "";
  $("#pdDiscount").textContent = p.oldPrice
    ? `${discount(p.price, p.oldPrice)}% OFF`
    : "";
  $("#pdDesc").textContent = p.description;
  $("#pdColors").innerHTML = (p.colors || [])
    .map(
      (c, i) =>
        `<span class="color-swatch ${i === 0 ? "active" : ""}" style="background:${c}" data-color="${c}"></span>`,
    )
    .join("");
  $$(".color-swatch").forEach((sw) =>
    sw.addEventListener("click", () => {
      $$(".color-swatch").forEach((s) => s.classList.remove("active"));
      sw.classList.add("active");
    }),
  );
  $("#pdSizes").innerHTML = (p.sizes || ["One Size"])
    .map(
      (s, i) =>
        `<span class="size-chip ${i === 0 ? "active" : ""}" data-size="${s}">${s}</span>`,
    )
    .join("");
  $$(".size-chip").forEach((sc) =>
    sc.addEventListener("click", () => {
      $$(".size-chip").forEach((s) => s.classList.remove("active"));
      sc.classList.add("active");
    }),
  );
  $("#pdQty").textContent = pdQty;
  pdModal().show();
}

$("#pdQtyPlus")?.addEventListener("click", () => {
  pdQty++;
  $("#pdQty").textContent = pdQty;
});
$("#pdQtyMinus")?.addEventListener("click", () => {
  if (pdQty > 1) {
    pdQty--;
    $("#pdQty").textContent = pdQty;
  }
});
$("#pdAddCart")?.addEventListener("click", () => {
  if (pdCurrent) addToCart(pdCurrent.id, pdQty);
  pdModal().hide();
});
$("#pdAddWishlist")?.addEventListener("click", () => {
  if (pdCurrent) toggleWishlist(pdCurrent.id);
});

/* -------------------- 9. Cart -------------------- */
function addToCart(id, qty = 1) {
  const p = findProduct(id);
  if (!p) return;
  const existing = cart.find((i) => i.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id, qty });
  saveState();
  renderCart();
  updateBadges();
  showToast(`${p.name} added to cart`, "success");
}
function removeFromCart(id) {
  const p = findProduct(id);
  cart = cart.filter((i) => i.id !== id);
  saveState();
  renderCart();
  updateBadges();
  if (p) showToast(`${p.name} removed from cart`, "error");
}
function increaseQty(id) {
  const it = cart.find((i) => i.id === id);
  if (it) {
    it.qty++;
    saveState();
    renderCart();
    updateBadges();
  }
}
function decreaseQty(id) {
  const it = cart.find((i) => i.id === id);
  if (!it) return;
  if (it.qty > 1) it.qty--;
  else cart = cart.filter((i) => i.id !== id);
  saveState();
  renderCart();
  updateBadges();
}
function clearCart() {
  cart = [];
  saveState();
  renderCart();
  updateBadges();
  showToast("Cart cleared", "error");
}
function cartTotal() {
  return cart.reduce((sum, i) => {
    const p = findProduct(i.id);
    return sum + (p ? p.price * i.qty : 0);
  }, 0);
}
function renderCart() {
  const list = $("#cartList");
  const empty = $("#cartEmpty");
  const footer = $("#cartFooter");
  if (!cart.length) {
    list.innerHTML = "";
    empty.style.display = "block";
    footer.style.display = "none";
  } else {
    empty.style.display = "none";
    footer.style.display = "block";
    list.innerHTML = cart
      .map((i) => {
        const p = findProduct(i.id);
        if (!p) return "";
        return `
        <div class="cart-item">
          <div class="thumb"><img src="${p.image}" alt="${p.name}" /></div>
          <div>
            <div class="cat">${p.category}</div>
            <h6 class="name">${p.name}</h6>
            <div class="price">${fmt(p.price)}</div>
            <div class="qty">
              <button data-dec="${p.id}" data-testid="cart-dec-${p.id}">−</button>
              <span>${i.qty}</span>
              <button data-inc="${p.id}" data-testid="cart-inc-${p.id}">+</button>
            </div>
          </div>
          <button class="remove" data-remove="${p.id}" data-testid="cart-remove-${p.id}"><i class="bi bi-trash"></i></button>
        </div>`;
      })
      .join("");
    $$("#cartList [data-inc]").forEach((b) =>
      b.addEventListener("click", () => increaseQty(Number(b.dataset.inc))),
    );
    $$("#cartList [data-dec]").forEach((b) =>
      b.addEventListener("click", () => decreaseQty(Number(b.dataset.dec))),
    );
    $$("#cartList [data-remove]").forEach((b) =>
      b.addEventListener("click", () =>
        removeFromCart(Number(b.dataset.remove)),
      ),
    );
  }
  const total = cartTotal();
  $("#cartSubtotal").textContent = fmt(total);
  $("#cartTotal").textContent = fmt(total);
  $("#cartHeadCount").textContent = `(${cart.reduce((n, i) => n + i.qty, 0)})`;
}

/* -------------------- 10. Wishlist -------------------- */
function toggleWishlist(id) {
  const p = findProduct(id);
  if (!p) return;
  const has = wishlist.includes(id);
  if (has) wishlist = wishlist.filter((i) => i !== id);
  else wishlist.push(id);
  saveState();
  renderWishlist();
  updateBadges();
  refreshWishlistHearts();
  showToast(
    has ? `${p.name} removed from wishlist` : `${p.name} added to wishlist`,
    "wishlist",
  );
}
function refreshWishlistHearts() {
  $$(".wishlist-heart").forEach((btn) => {
    const id = Number(btn.dataset.wish);
    const active = wishlist.includes(id);
    btn.classList.toggle("active", active);
    btn.querySelector("i").className = active
      ? "bi bi-heart-fill"
      : "bi bi-heart";
  });
}
function renderWishlist() {
  const list = $("#wishlistItems");
  const empty = $("#wishlistEmpty");
  if (!wishlist.length) {
    list.innerHTML = "";
    empty.style.display = "block";
  } else {
    empty.style.display = "none";
    list.innerHTML = wishlist
      .map((id) => {
        const p = findProduct(id);
        if (!p) return "";
        return `
        <div class="cart-item">
          <div class="thumb"><img src="${p.image}" alt="${p.name}" /></div>
          <div>
            <div class="cat">${p.category}</div>
            <h6 class="name">${p.name}</h6>
            <div class="price">${fmt(p.price)}</div>
            <button class="move-to-cart" data-move="${p.id}" data-testid="wish-move-${p.id}">Move to Cart <i class="bi bi-arrow-right"></i></button>
          </div>
          <button class="remove" data-wremove="${p.id}" data-testid="wish-remove-${p.id}"><i class="bi bi-trash"></i></button>
        </div>`;
      })
      .join("");
    $$("#wishlistItems [data-move]").forEach((b) =>
      b.addEventListener("click", () => {
        const id = Number(b.dataset.move);
        addToCart(id);
        wishlist = wishlist.filter((i) => i !== id);
        saveState();
        renderWishlist();
        updateBadges();
        refreshWishlistHearts();
      }),
    );
    $$("#wishlistItems [data-wremove]").forEach((b) =>
      b.addEventListener("click", () =>
        toggleWishlist(Number(b.dataset.wremove)),
      ),
    );
  }
  $("#wlHeadCount").textContent = `(${wishlist.length})`;
}

/* -------------------- Badges -------------------- */
function updateBadges() {
  $("#cartCount").textContent = cart.reduce((n, i) => n + i.qty, 0);
  $("#wishlistCount").textContent = wishlist.length;
}

/* -------------------- 11. Account Login -------------------- */
function updateAccountUI() {
  $("#accountLogged").hidden = !user;
  $("#accountForm").hidden = !!user;
  if (user) {
    $("#accUserName").textContent = "Hi, " + user.name;
    $("#accUserEmail").textContent = user.email;
    $("#accountLabel").textContent = "Hi, " + user.name.split(" ")[0];
  } else {
    $("#accountLabel").textContent = "Account";
  }
}
function login(email) {
  const name = email.split("@")[0].replace(/[^a-z]/gi, " ");
  user = { name: name.charAt(0).toUpperCase() + name.slice(1), email };
  localStorage.setItem("ventro_user", JSON.stringify(user));
  updateAccountUI();
  showToast("Login Successful", "success");
}
function logout() {
  user = null;
  localStorage.removeItem("ventro_user");
  updateAccountUI();
  showToast("Logged out", "error");
}

/* -------------------- 14. Nav bindings / Category nav / offers -------------------- */
function initCategoryNav() {
  $$(".cat-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const c = chip.dataset.cat;
      $$(".cat-chip").forEach((x) => x.classList.remove("active"));
      chip.classList.add("active");
      if (c === "all") {
        $("#filterResults").hidden = true;
        document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
        return;
      }
      filterBy("category", c, chip.textContent.trim());
    });
  });
}

function initNav() {
  $$("[data-nav]").forEach((a) => {
    a.addEventListener("click", (e) => {
      $$("[data-nav]").forEach((x) => x.classList.remove("active"));
      a.classList.add("active");
      const k = a.dataset.nav;
      if (k === "offers") {
        e.preventDefault();
        filterBy("offers", null, "Offers");
      } else if (k === "new") {
        e.preventDefault();
        filterBy("new", null, "New Arrivals");
      } else if (k === "shop") {
        e.preventDefault();
        filterBy("all", null, "All Products");
      } else {
        $("#filterResults").hidden = true;
      }
    });
  });

  $$("[data-filter-cat]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      filterBy("category", el.dataset.filterCat, el.textContent.trim());
    });
  });

  $("#clearFilterBtn").addEventListener("click", () => {
    $("#filterResults").hidden = true;
    $$(".brand-chip").forEach((c) => c.classList.remove("active"));
    $$(".cat-chip").forEach((c) => c.classList.remove("active"));
    $$(".cat-chip")[0].classList.add("active");
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  });

  const input = $("#searchInput");
  input.addEventListener("input", () => {
    const q = input.value.trim();
    if (!q) {
      $("#searchSuggest").classList.remove("show");
      return;
    }
    renderSearchSuggest(searchProducts(q));
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runFullSearch();
    }
  });
  $("#searchBtn").addEventListener("click", runFullSearch);
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-search"))
      $("#searchSuggest").classList.remove("show");
  });

  $("#cartBtn").addEventListener("click", () =>
    bootstrap.Offcanvas.getOrCreateInstance($("#cartCanvas")).show(),
  );
  $("#wishlistBtn").addEventListener("click", () =>
    bootstrap.Offcanvas.getOrCreateInstance($("#wishlistCanvas")).show(),
  );
  $("#accountBtn").addEventListener("click", () =>
    bootstrap.Modal.getOrCreateInstance($("#accountModal")).show(),
  );

  $("#clearCartBtn").addEventListener("click", clearCart);
  $("#checkoutBtn").addEventListener("click", () =>
    showToast("Checkout coming soon!", "success"),
  );

  $("#loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#loginEmail").value.trim();
    if (!email) return;
    login(email);
  });
  $("#logoutBtn").addEventListener("click", logout);

  $("#newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.querySelector("input").value = "";
    showToast("Subscribed! Welcome to VENTRO.", "success");
  });
}

/* -------------------- Init -------------------- */
function init() {
  loadState();
  renderNewArrivals();
  renderCategoryGrid();
  renderCollections();
  renderBrands();
  initHero();
  initCategoryNav();
  initNav();
  renderCart();
  renderWishlist();
  updateBadges();
  updateAccountUI();
  loadLiveProducts();
}
document.addEventListener("DOMContentLoaded", init);