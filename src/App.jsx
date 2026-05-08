import { useRef, useState } from 'react';
import smartHomeHero from './assets/smart-home-hero.jpg';

const navCategories = ['TV & Home Theater', 'Computers & Tablets', 'Video Games', 'Appliances', 'Cell Phones'];

const quickCategories = [
  ['Shop all', 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&w=220&q=80', 'Assorted electronics on a desk'],
  ['Apple', 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=220&q=80', 'Apple laptop on a work desk'],
  ['Exclusive Member Deals', 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=220&q=80', 'Online shopping checkout on a laptop'],
  ['TV & Home Theater', 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=220&q=80', 'Flat screen television in a living room'],
  ['Computers & Tablets', 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=220&q=80', 'Laptop computer on a desk'],
  ['All Video Games', 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=220&q=80', 'Gaming controller in front of a screen'],
  ['Appliances', 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=220&q=80', 'Modern kitchen appliances'],
  ['Cell Phones', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=220&q=80', 'Smartphone on a table'],
  ['Home Audio & Speakers', 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=220&q=80', 'Portable speaker on a table'],
  ['Headphones', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=220&q=80', 'Headphones on a yellow background'],
  ['Cameras & Drones', 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=220&q=80', 'Camera on a table'],
  ['Gaming PCs', 'https://images.unsplash.com/photo-1593640495253-23196b27a87f?auto=format&fit=crop&w=220&q=80', 'Gaming laptop setup'],
  ['Smart Home', 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=220&q=80', 'Smart home device on a wall'],
  ['Kitchen Deals', 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=220&q=80', 'Modern kitchen counter'],
  ['Wearable Tech', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=220&q=80', 'Smart watch on a bright surface'],
  ['Open-box Savings', 'https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=220&q=80', 'Shopping boxes on a blue surface'],
  ['PM Outlet', 'https://images.unsplash.com/photo-1607083206968-13611e3d76db?auto=format&fit=crop&w=220&q=80', 'Shopping bags and packages'],
  ['Sound Bars', 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=220&q=80', 'Speaker equipment'],
  ['Drones & Cameras', 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=220&q=80', 'Drone flying over a landscape'],
];

const featuredProductsByCategory = {
  'TV & Home Theater': [
    ['tv-roku', 'Save NGN 90k', 'PM View - 40" Select Series Full HD LED Smart TV', 'NGN 139,900', 'NGN 229,900', '+ 1 offer for you', 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=520&q=82', 'Full HD smart TV in a living room'],
    ['tv-canvas', 'Save NGN 350k', 'Hisense - 55" CanvasTV 4K QLED TV with UltraSlim frame', 'NGN 649,900', 'NGN 999,900', 'Unavailable', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6594/6594981_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Hisense QLED QD5 Google TV product image'],
    ['tv-samsung', 'Save NGN 1.1m', 'Samsung - 65" S90F Series OLED 4K UHD Smart TV', 'NGN 1,399,900', 'NGN 2,499,900', '+ 2 offers for you', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/43e02786-2337-4bcb-aba0-2d0bfd1f58b3.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Samsung S90F OLED television product image'],
    ['tv-lg', 'Save NGN 500k', 'LG - 77" S85F OLED 4K UHD webOS Smart TV', 'See price in cart', '', 'Unavailable', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6536/6536725_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Roku Select Series 55 inch 4K HDR smart TV product image'],
    ['tv-sony', 'Save NGN 500k', 'Sony - 65" BRAVIA 8 OLED 4K UHD Smart Google TV', 'NGN 2,799,900', 'NGN 3,299,900', '+ 2 offers for you', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6623/6623764_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Sony BRAVIA 2 II LED smart TV product image'],
  ],
  'Computers & Tablets': [
    ['macbook', 'Save NGN 180k', 'Apple - MacBook Air 13" M3 chip 8GB Memory 256GB SSD', 'NGN 1,049,900', 'NGN 1,229,900', '+ 3 offers for you', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565832_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Apple MacBook Air 13 inch M3 laptop product image'],
    ['surface', 'Save NGN 120k', 'Microsoft - Surface Pro 11 13" Touchscreen Copilot+ PC', 'NGN 899,900', 'NGN 1,019,900', '+ 2 offers for you', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6582/6582829_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Microsoft Surface Pro 11 Copilot Plus PC with blue keyboard'],
    ['gaming-laptop', 'Save NGN 260k', 'ASUS - TUF 15.6" Gaming Laptop Ryzen 7 16GB Memory', 'NGN 949,900', 'NGN 1,209,900', 'Add to cart', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6349/6349945_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'ASUS TUF 15.6 inch gaming laptop product image'],
    ['ipad', 'Save NGN 70k', 'Apple - iPad Air 11" M2 Wi-Fi 128GB - Space Gray', 'NGN 549,900', 'NGN 619,900', '+ 1 offer for you', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6533/6533576cv11d.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Apple iPad Air 11 inch M2 Space Gray back product image'],
    ['monitor', 'Save NGN 85k', 'LG - UltraGear 27" QHD Gaming Monitor 165Hz', 'NGN 329,900', 'NGN 414,900', 'Add to cart', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6555/6555703_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'LG UltraGear gaming monitor product image'],
  ],
  'Video Games': [
    ['ps5', 'Save NGN 95k', 'Sony - PlayStation 5 Slim Console Disc Edition', 'NGN 699,900', 'NGN 794,900', '+ 2 offers for you', 'https://media.gamestop.com/i/gamestop/20009351/Sony-PlayStation-5-Slim-Console-Disc-Edition?$pdp2x$', 'Sony PlayStation 5 Slim console with DualSense controller'],
    ['xbox', 'Save NGN 75k', 'Microsoft - Xbox Series X 1TB Console', 'NGN 649,900', 'NGN 724,900', 'Add to cart', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6428/6428324_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Xbox Series X 1TB console with wireless controller'],
    ['switch', 'Save NGN 60k', 'Nintendo - Switch OLED Model with Neon Joy-Con', 'NGN 429,900', 'NGN 489,900', '+ 1 offer for you', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6470/6470924_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Nintendo Switch OLED with Neon Red and Neon Blue Joy-Con product image'],
    ['controller', 'Save NGN 18k', 'DualSense Wireless Controller - Midnight Black', 'NGN 79,900', 'NGN 97,900', 'Add to cart', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6464/6464307_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'DualSense Wireless Controller Midnight Black front product image'],
    ['headset', 'Save NGN 35k', 'SteelSeries - Arctis Nova Wireless Gaming Headset', 'NGN 149,900', 'NGN 184,900', '+ 2 offers for you', 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=520&q=82', 'Gaming headset with microphone'],
  ],
  Appliances: [
    ['fridge', 'Save NGN 240k', 'Samsung - 28 Cu. Ft. French Door Smart Refrigerator', 'NGN 1,399,900', 'NGN 1,639,900', '+ 2 offers for you', 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=520&q=82', 'Stainless steel refrigerator in a kitchen'],
    ['washer', 'Save NGN 180k', 'LG - 5.0 Cu. Ft. High-Efficiency Smart Front Load Washer', 'NGN 849,900', 'NGN 1,029,900', 'Add to cart', 'https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?auto=format&fit=crop&w=520&q=82', 'Front load washing machine'],
    ['range', 'Save NGN 130k', 'GE - 30" Freestanding Electric Convection Range', 'NGN 519,900', 'NGN 649,900', '+ 1 offer for you', 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=520&q=82', 'Modern kitchen oven and range'],
    ['dishwasher', 'Save NGN 90k', 'Bosch - 300 Series Top Control Built-In Dishwasher', 'NGN 499,900', 'NGN 589,900', 'Add to cart', 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=520&q=82', 'Modern kitchen with built in appliances'],
    ['microwave-pro', 'Save NGN 45k', 'Whirlpool - 1.9 Cu. Ft. Over-the-Range Microwave', 'NGN 189,900', 'NGN 234,900', '+ 2 offers for you', 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=520&q=82', 'Kitchen microwave and countertop'],
  ],
  'Cell Phones': [
    ['iphone', 'Save NGN 110k', 'Apple - iPhone 16 Pro 256GB - Natural Titanium', 'NGN 1,349,900', 'NGN 1,459,900', '+ 3 offers for you', 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=520&q=82', 'iPhone product on a clean surface'],
    ['galaxy', 'Save NGN 140k', 'Samsung - Galaxy S25 Ultra 512GB - Titanium Black', 'NGN 1,299,900', 'NGN 1,439,900', '+ 2 offers for you', 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=520&q=82', 'Samsung Galaxy smartphone'],
    ['pixel', 'Save NGN 80k', 'Google - Pixel 9 Pro 256GB - Obsidian', 'NGN 999,900', 'NGN 1,079,900', 'Add to cart', 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=520&q=82', 'Android smartphone on a table'],
    ['fold', 'Save NGN 210k', 'Samsung - Galaxy Z Fold Special Edition 512GB', 'NGN 1,699,900', 'NGN 1,909,900', '+ 1 offer for you', 'https://images.unsplash.com/photo-1616410011236-7a42121dd981?auto=format&fit=crop&w=520&q=82', 'Foldable smartphone on a desk'],
    ['charger', 'Save NGN 15k', 'Anker - 30W USB-C Fast Charger with Cable', 'NGN 29,900', 'NGN 44,900', 'Add to cart', 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=520&q=82', 'Phone charger and cable'],
  ],
};

const dailyDeals = [
  ['gift-card', '', 'Save up to 20% on select gift cards', '', '', 'Shop now', 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=520&q=82', 'Gift cards and wrapped packages'],
  ['laptop', 'Save NGN 250k', 'Acer - Aspire Go 15 - 15.6" FHD Laptop - AMD Ryzen', 'NGN 449,900', 'NGN 699,900', 'Add to cart', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6571/6571565_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Acer Aspire laptop product image'],
  ['coffee', 'Save NGN 105k', 'Bella PRO - Perfect Grind Programmable Single Serve Coffee Maker', 'NGN 44,900', 'NGN 149,900', 'Add to cart', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6633/6633596_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Bella PRO Perfect Grind single serve coffee maker product image'],
  ['freezer', 'Save NGN 70k', 'Insignia - 5 Cu. Ft. Garage-Ready Chest Freezer', 'NGN 149,900', 'NGN 219,900', 'Add to cart', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6385/6385028_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Insignia 5 cubic foot chest freezer product image'],
  ['microwave', 'Save NGN 60k', 'GE - 1.0 Cu. Ft. Countertop Microwave Oven', 'NGN 199,900', 'NGN 259,900', 'Add to cart', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/2026/2026035_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'GE countertop microwave product image'],
];

const drops = [
  ['star-kit', 'Dropping in 40 51', 'Steelbook Star Wars Andor: Season 1 - UHD Collector Pack', 'https://images.unsplash.com/photo-1608889476561-6242cfdbf622?auto=format&fit=crop&w=420&q=82', 'Star Wars collectible figure'],
  ['robot', 'Drops tomorrow', 'LEGO - Star Wars: Andor K-2SO Security Droid', 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=420&q=82', 'Toy robot on a clean background'],
  ['keyscape', 'Drops 05/08', 'Keyscaper - Star Wars: The Mandalorian Desk Clock', 'https://images.unsplash.com/photo-1501139083538-0139583c060f?auto=format&fit=crop&w=420&q=82', 'Modern desk clock'],
  ['bike', 'Drops 05/11', 'MERACH - S26 Exercise Bike with New RPM Display', 'https://images.unsplash.com/photo-1591741535018-d042766c62eb?auto=format&fit=crop&w=420&q=82', 'Indoor exercise bike'],
  ['racing', 'Drops 05/12', 'Moza Racing - KS Sim Racing GT Style Wheel', 'https://images.unsplash.com/photo-1617654112368-307921291f42?auto=format&fit=crop&w=420&q=82', 'Racing steering wheel controller'],
];

const topPicks = [
  ['pencil', 'Save NGN 10k', 'Apple - Pencil (USB-C) - White', 'NGN 69,000', 'NGN 79,000', '+ 4 offers for you', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6562/6562743_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Apple Pencil USB-C white product image'],
  ['watch', 'Save NGN 30k', 'Apple Watch SE 3 (GPS) 40mm Starlight Aluminum Case', 'NGN 219,000', 'NGN 249,000', '+ 2 offers for you', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6574/6574321_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Apple Watch SE Starlight product image'],
  ['tv-fire', 'Save NGN 50k', 'Insignia - 32" Class F20 Series LED HD Smart Fire TV', 'NGN 79,900', 'NGN 129,900', '+ 2 offers for you', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6482/6482022_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Insignia 32 inch F20 Fire TV product image'],
  ['laptop', 'Save NGN 250k', 'Acer - Aspire Go 15 - 15.6" FHD Laptop - AMD Ryzen', 'NGN 449,900', 'NGN 699,900', '+ 3 offers for you', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6571/6571565_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Acer Aspire Go laptop product image'],
  ['pods', 'Save NGN 70k', 'PMPods Pro Wireless Noise Cancelling Earbuds', 'NGN 199,900', 'NGN 249,900', '+ 1 offer for you', 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=520&q=82', 'Wireless earbuds product image'],
  ['coffee', 'Save NGN 105k', 'Bella PRO - Perfect Grind Programmable Single Serve Coffee Maker', 'NGN 44,900', 'NGN 149,900', '+ 2 offers for you', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6633/6633596_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Bella PRO Perfect Grind coffee maker product image'],
];

const memberDeals = [
  ['handheld', 'ROG Ally 7" FHD 120Hz Gaming Handheld', 'NGN 599,900', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6542/6542964_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'ROG Ally handheld gaming console product image'],
  ['tablet', 'Apple - 13-inch iPad Pro M5 chip Wi-Fi 256GB - Space Black', 'NGN 1,299,000', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6586/6586881_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Apple iPad Pro M5 Space Black back product image'],
  ['camera', 'DJI - Osmo Pocket 3 4K Handheld Camera with Rotatable Screen', 'NGN 499,000', 'https://se-cdn.djiits.com/tpc/uploads/spu/cover/35d158a1f3d1a3a48ec4cf2220cfc426%40small.png', 'DJI Osmo Pocket 3 front product image'],
];

const tvDeals = [
  ['tv-fire', 'Save NGN 120k', 'Insignia - 50" F50 Series LED 4K UHD Smart Fire TV', 'NGN 179,900', 'NGN 299,900', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6525/6525240_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Insignia 50 inch F50 Fire TV product image'],
  ['tv-purple', 'Save NGN 130k', 'Samsung - 55" U7900 Series UHD 4K Smart Tizen TV', 'NGN 249,900', 'NGN 379,900', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6537/6537420_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Samsung 55 inch UHD 4K Smart TV product image'],
  ['tv-lg', 'Save NGN 650k', 'LG - 48" B5 Series OLED AI 4K UHD Smart webOS TV', 'NGN 649,900', 'NGN 1,299,900', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6635/6635292_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'LG 48 inch B5 OLED AI smart TV product image'],
  ['tv-evo', 'Save NGN 1.3m', 'LG - 65" C5 Series OLED evo AI 4K UHD Smart webOS TV', 'NGN 1,399,900', 'NGN 2,699,900', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6621/6621824_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'LG 65 inch C5 OLED evo smart TV product image'],
  ['tv-samsung', 'Save NGN 1.3m', 'Samsung - 77" S90F Series OLED 4K UHD Smart TV', 'NGN 2,199,900', 'NGN 3,499,900', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/43e02786-2337-4bcb-aba0-2d0bfd1f58b3.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Samsung S90F OLED television product image'],
];

const outletProducts = [
  ['freezer', 'Save NGN 547k', 'Insignia - 10 Cu. Ft. Top-Freezer Refrigerator with Reversible Door', 'NGN 202,900', 'NGN 749,900', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6449/6449409_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Insignia 10 cubic foot top-freezer refrigerator product image'],
  ['mounts', 'Save NGN 17k', 'PM essentials - Rear/Bottom Soundbar Wall Mount for Most 15 lb speakers', 'NGN 7,900', 'NGN 24,900', 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=520&q=82', 'Soundbar speaker product image'],
  ['vacuum', 'Save NGN 249k', 'Shark - Detect Clean & Empty Cordless Vacuum with Auto-Empty System', 'NGN 250,900', 'NGN 499,900', 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6541/6541872_sd.jpg;maxHeight=640;maxWidth=1000?format=webp', 'Shark cordless vacuum product image'],
];

const giftOffers = [
  ['linkedin', '50% off LinkedIn Premium Career for 3 months with select purchase', 'Unlock tools to help you find a job, grow your network and advance your career.', 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=520&q=82', 'Professional networking and career planning on a laptop'],
  ['instacart', 'Save 10% on select Instacart e-gift cards', 'Digital delivery for last-minute gifting.', 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=520&q=82', 'Fresh groceries in a shopping basket'],
  ['linkedin', 'Plus and Total members get 2 months of LinkedIn Premium for free', 'Active PM Plus or Total membership required.', 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=520&q=82', 'Modern office workspace for professional subscriptions'],
];

const drawerItems = [
  'Deals',
  'Support & Services',
  'Brands',
  'Featured',
  'Appliances',
  'Small Kitchen Appliances',
  'Video Games',
  'Cell Phones',
  'Headphones',
  'Home Audio & Speakers',
  'Cameras, Camcorders & Drones',
  'Wearable Technology',
  'Fitness, Sports & Outdoors',
];

function Art({ type }) {
  return <span className={`art ${type}`} aria-hidden="true"></span>;
}

function ProductCard({ item, disabled = false, onOpenProduct, onAddToCart, onSaveItem, isSaved = false }) {
  const [type, save, title, price, oldPrice, action = 'Unavailable', image, imageAlt] = item;
  const product = { type, save, title, price, oldPrice, action, image, imageAlt };
  const openProduct = () => onOpenProduct?.(product);
  const canAddToCart = action !== 'Unavailable';
  const addProduct = () => onAddToCart?.(product);
  const saveProduct = () => onSaveItem?.(product);

  return (
    <article className={`product-card${image ? ' product-card--photo' : ''} product-card--${type}`}>
      {save && <b>{save}</b>}
      <button className={`heart${isSaved ? ' saved' : ''}`} type="button" aria-label={isSaved ? 'Item saved' : 'Save item'} onClick={saveProduct}></button>
      <button className="product-media" type="button" onClick={openProduct} aria-label={`View ${title}`}>
        {image ? <img src={image} alt={imageAlt || title} loading="lazy" /> : <Art type={type} />}
      </button>
      <div className="product-info">
        <h3>{title}</h3>
        <div className="rating-row" aria-label="Rated 4.6 out of 5">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span className="dim"></span>
          <small>4.6</small>
        </div>
        <div className="price-stack">
          {price && <strong>{price}</strong>}
          {oldPrice && <del>{oldPrice}</del>}
        </div>
      </div>
      <div className="card-action">
        <button type="button" disabled={!canAddToCart} onClick={addProduct} aria-label={`Add ${title} to cart`}>
          {action.includes('offer') ? action : action}
        </button>
      </div>
    </article>
  );
}

function LogoMark() {
  return (
    <svg className="pm-logo-mark" viewBox="0 0 344 344" role="img" aria-label="PM logo">
      <circle cx="172" cy="172" r="172" fill="#ffffff" />
      <path d="M61 83H103L133 202H282L272 224H116L84 102H66Z" fill="#1267d8" />
      <path d="M154 123C154 114 162 109 172 109H226C235 109 241 113 244 120L221 136H178C166 136 157 132 154 123Z" fill="#1267d8" />
      <path d="M154 132C162 138 171 141 183 141H217C223 141 226 147 222 151L201 169H154Z" fill="#1267d8" />
      <path d="M199 161L253 110C260 103 267 107 267 117V166C267 177 259 181 251 174L234 159L213 178C207 183 202 183 196 178L181 166Z" fill="#ff1017" />
      <circle cx="165" cy="247" r="15" fill="#1267d8" />
      <circle cx="230" cy="247" r="15" fill="#1267d8" />
    </svg>
  );
}

function getPriceValue(price = '') {
  const value = Number(String(price).replace(/[^\d]/g, ''));
  return Number.isFinite(value) ? value : 0;
}

function formatNaira(value) {
  return `NGN ${value.toLocaleString('en-US')}`;
}

const deliveryFee = 15000;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFeaturedCategory, setActiveFeaturedCategory] = useState(navCategories[0]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [imagePreviewOpen, setImagePreviewOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [checkoutStep, setCheckoutStep] = useState('delivery');
  const [needsDelivery, setNeedsDelivery] = useState(false);
  const featuredRowRef = useRef(null);
  const topPicksRowRef = useRef(null);
  const dropsRowRef = useRef(null);
  const searchInputRef = useRef(null);
  const activeFeaturedProducts = featuredProductsByCategory[activeFeaturedCategory] || [];
  const cartCount = cartItems.length;
  const wishlistCount = wishlistItems.length;
  const cartTotal = cartItems.reduce((total, item) => total + getPriceValue(item.price), 0);
  const orderTotal = cartTotal + (needsDelivery && cartCount ? deliveryFee : 0);
  const scrollRow = (rowRef, direction = 1) => {
    const row = rowRef.current;
    if (!row) return;
    const card = row.querySelector('.product-card');
    const step = card ? card.getBoundingClientRect().width + 16 : row.clientWidth * 0.8;

    row.scrollBy({
      left: step * direction,
      behavior: 'smooth',
    });
  };
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const showFeaturedCategory = (category) => {
    if (!featuredProductsByCategory[category]) return;
    setActiveFeaturedCategory(category);
    scrollToSection('featured');
    requestAnimationFrame(() => featuredRowRef.current?.scrollTo({ left: 0, behavior: 'smooth' }));
  };
  const handleQuickCategory = (label) => {
    const categoryMap = {
      Apple: 'Computers & Tablets',
      'TV & Home Theater': 'TV & Home Theater',
      'Computers & Tablets': 'Computers & Tablets',
      'All Video Games': 'Video Games',
      'Gaming PCs': 'Computers & Tablets',
      Appliances: 'Appliances',
      'Cell Phones': 'Cell Phones',
      'Wearable Tech': 'Cell Phones',
    };
    const sectionMap = {
      'Shop all': 'featured',
      'Exclusive Member Deals': 'member',
      'Home Audio & Speakers': 'tv-deals',
      Headphones: 'top-picks',
      'Cameras & Drones': 'drops',
      'Smart Home': 'home-picks',
      'Kitchen Deals': 'daily',
      'Open-box Savings': 'outlet',
      'PM Outlet': 'outlet',
      'Sound Bars': 'tv-deals',
      'Drones & Cameras': 'drops',
    };

    if (categoryMap[label]) {
      showFeaturedCategory(categoryMap[label]);
    } else {
      scrollToSection(sectionMap[label] || 'featured');
    }
  };
  const handleSearch = () => {
    searchInputRef.current?.focus();
    scrollToSection('featured');
  };
  const addToCart = (product) => {
    const item = product?.title ? product : selectedProduct;
    if (!item) return;
    setCartItems((items) => [...items, item]);
    setSelectedProduct(null);
    setImagePreviewOpen(false);
    setWishlistOpen(false);
    setCheckoutOpen(true);
    setCheckoutStep('delivery');
    setPaymentMethod('');
  };
  const removeCartItem = (cartIndex) => {
    setCartItems((items) => items.filter((_, index) => index !== cartIndex));
  };
  const toggleWishlist = (product) => {
    if (!product) return;
    setWishlistItems((items) => {
      const exists = items.some((item) => item.title === product.title);
      return exists ? items.filter((item) => item.title !== product.title) : [...items, product];
    });
  };
  const isWishlisted = (title) => wishlistItems.some((item) => item.title === title);
  const closeProductPreview = () => {
    setSelectedProduct(null);
    setImagePreviewOpen(false);
  };
  const openCheckout = () => {
    setCheckoutOpen(true);
    setCheckoutStep('delivery');
    setPaymentMethod('');
  };
  const openDeliveryCheckout = () => {
    setNeedsDelivery(true);
    setCheckoutOpen(true);
    setCheckoutStep('delivery');
    setPaymentMethod('');
  };
  const openMobileAppLoan = () => {
    setCheckoutOpen(true);
    setCheckoutStep('loan');
    setPaymentMethod('loan');
  };
  const closeCheckout = () => {
    setCheckoutOpen(false);
    setCheckoutStep('delivery');
    setPaymentMethod('');
  };
  const choosePaymentMethod = (method) => {
    setPaymentMethod(method);
    setCheckoutStep(method);
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="utility-bar">
          <a href="#top">PM Outlet</a>
          <a href="#member">PM Business</a>
          <a href="#drops">App Drops</a>
        </div>
        <div className="main-nav">
          <a className="brand-logo" href="#top" aria-label="PM Market Hub home">
            <LogoMark />
          </a>
          <button className="menu-button" type="button" onClick={() => setMenuOpen(true)}>
            <span aria-hidden="true"></span>
            <strong>Menu</strong>
          </button>
          <label className="search-box">
            <input ref={searchInputRef} type="search" placeholder="Search PM Market Hub" />
            <button type="button" aria-label="Search" onClick={handleSearch}></button>
          </label>
          <button className="store-link" type="button" onClick={() => scrollToSection('home-picks')}>Enugu</button>
          <button className="cart-link" type="button" onClick={openCheckout}><span>{cartCount}</span> Cart</button>
        </div>
        <nav className="category-nav" aria-label="Primary">
          <div className="primary-links">
            <a href="#top">Gift Ideas</a>
            <a href="#featured">Top Deals</a>
            <a href="#daily">Deal of the Day</a>
            <a href="#member">PM Memberships</a>
            <a href="#outlet">Credit Cards</a>
            <a href="#drops">More</a>
          </div>
          <div className="account-links">
            <a href="#login">Sign In</a>
            <a href="#featured">Recently Viewed</a>
            <a href="#cart">Order Status</a>
            <button className="saved-link" type="button" onClick={() => setWishlistOpen(true)}><span>{wishlistCount}</span> Saved Items</button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <div className="menu-layer">
          <button className="menu-scrim" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}></button>
          <aside className="drawer">
            <div className="drawer-head">
              <strong>PM Menu</strong>
              <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}></button>
            </div>
            {drawerItems.map((item) => (
              <button
                key={item}
                type="button"
                className="drawer-item"
                onClick={() => {
                  setMenuOpen(false);
                  const drawerTargets = {
                    Deals: 'featured',
                    'Support & Services': 'member',
                    Brands: 'home-picks',
                    Featured: 'featured',
                    Appliances: 'featured',
                    'Small Kitchen Appliances': 'daily',
                    'Video Games': 'featured',
                    'Cell Phones': 'featured',
                    Headphones: 'top-picks',
                    'Home Audio & Speakers': 'tv-deals',
                    'Cameras, Camcorders & Drones': 'drops',
                    'Wearable Technology': 'top-picks',
                    'Fitness, Sports & Outdoors': 'drops',
                  };

                  if (['Appliances', 'Video Games', 'Cell Phones'].includes(item)) {
                    showFeaturedCategory(item);
                  } else {
                    scrollToSection(drawerTargets[item] || 'featured');
                  }
                }}
              >
                <span>{item}</span>
                <i aria-hidden="true"></i>
              </button>
            ))}
          </aside>
        </div>
      )}

      <main id="top" className="page-content">
        <section className="deal-hero">
          <div className="hero-copy">
            <div className="deal-badge">PM Smart Home Event</div>
            <h1>Warm up your home with smart furniture</h1>
            <p>Discover connected home essentials, cozy upgrades, fast deals and trusted delivery from PM Market Hub.</p>
            <div className="hero-actions">
              <button type="button" onClick={() => scrollToSection('featured')}>Shop top deals</button>
              <a href="#featured">Explore categories</a>
            </div>
            <div className="hero-points" aria-label="Shopping benefits">
              <button type="button" onClick={openDeliveryCheckout}>Fast delivery</button>
              <button type="button" onClick={openMobileAppLoan}>Buy 50% on credit</button>
              <button type="button" onClick={openMobileAppLoan}>Download mobile app</button>
            </div>
          </div>
          <div className="hero-image-panel">
            <img src={smartHomeHero} alt="Warm modern living room with smart home technology" />
            <div className="hero-promo-card">
              <div className="promo-badge">Limited time</div>
              <strong>Save 50%</strong>
              <p>Smart home collection</p>
              <button type="button" className="promo-cta" onClick={() => scrollToSection('home-picks')}>View deal</button>
            </div>
          </div>
        </section>

        <section className="top-deals-block">
          <div className="deals-title-row">
            <h2>Top Deals</h2>
            <button className="refresh-button" type="button" aria-label="Refresh deals" onClick={() => scrollToSection('featured')}></button>
          </div>
          <div className="personal-card personal-animated" id="login">
            <div className="personal-content">
              <div className="personal-header">
                <span className="personal-icon" aria-hidden="true"></span>
                <div>
                  <strong>Let's get personal</strong>
                  <p>Sign in to see deals tailored to you</p>
                </div>
              </div>
              <button type="button" className="personal-signin" onClick={() => scrollToSection('member')}>Sign In</button>
            </div>
            <span className="close-icon" aria-hidden="true"></span>
          </div>
          <div className="quick-categories" aria-label="Top deal categories">
            <div className="quick-category-track">
              {quickCategories.map(([label, image, alt], index) => (
              <button key={`${label}-${index}`} type="button" onClick={() => handleQuickCategory(label)}>
                  <span className="category-art">
                    <img src={image} alt={alt} loading="lazy" />
                  </span>
                  <span>{label}</span>
                </button>
              ))}
            </div>
            <button className="round-next" type="button" aria-label="More categories"></button>
          </div>
        </section>

        <section className="featured-products section-card" id="featured">
          <div className="tab-row" role="tablist" aria-label="Featured product categories">
            {navCategories.map((category) => (
              <button
                key={category}
                className={category === activeFeaturedCategory ? 'active' : ''}
                type="button"
                role="tab"
                aria-selected={category === activeFeaturedCategory}
                onClick={() => {
                  setActiveFeaturedCategory(category);
                  featuredRowRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                }}
              >
                {category}
              </button>
            ))}
          </div>
          <button
            className="carousel-previous featured-previous"
            type="button"
            aria-label="Previous featured deals"
            onClick={() => scrollRow(featuredRowRef, -1)}
          ></button>
          <div ref={featuredRowRef} className="product-row" role="tabpanel" aria-label={`${activeFeaturedCategory} products`}>
            {activeFeaturedProducts.map((item) => <ProductCard key={item[2]} item={item} onOpenProduct={setSelectedProduct} onAddToCart={addToCart} onSaveItem={toggleWishlist} isSaved={isWishlisted(item[2])} />)}
          </div>
          <button
            className="carousel-next"
            type="button"
            aria-label="Next featured deals"
            onClick={() => scrollRow(featuredRowRef, 1)}
          ></button>
        </section>

        <section className="daily-section section-card" id="daily">
          <aside className="daily-clock">
            <div className="daily-kicker">Limited time</div>
            <h2>Deal of the Day</h2>
            <p>Fresh savings on selected essentials, refreshed daily.</p>
            <div className="daily-timer" aria-label="14 hours 41 minutes 00 seconds remaining">
              <span><strong>14</strong><small>hrs</small></span>
              <span><strong>41</strong><small>mins</small></span>
              <span><strong>00</strong><small>secs</small></span>
            </div>
            <button type="button" onClick={() => scrollToSection('daily')}>Shop daily deals</button>
          </aside>
          <div className="daily-products">
            {dailyDeals.map((item) => <ProductCard key={item[2]} item={item} onOpenProduct={setSelectedProduct} onAddToCart={addToCart} onSaveItem={toggleWishlist} isSaved={isWishlisted(item[2])} />)}
          </div>
        </section>

        <section className="drops-section" id="drops">
          <div className="drops-copy">
            <strong>DROPS</strong>
            <p>Snag limited product releases and additional savings, only in the PM app.</p>
            <button type="button" onClick={() => scrollToSection('drops')}>Get the app</button>
          </div>
          <div className="drops-scroller">
            <button
              className="carousel-previous drops-previous"
              type="button"
              aria-label="Previous app drops"
              onClick={() => scrollRow(dropsRowRef, -1)}
            ></button>
          <div ref={dropsRowRef} className="drops-row" aria-label="Upcoming app drops">
            {drops.map(([type, time, title, image, alt]) => (
              <article key={title}>
                <div className="drop-media">
                  <img src={image} alt={alt} loading="lazy" />
                </div>
                <div className="drop-info">
                  <span>{time}</span>
                  <p>{title}</p>
                </div>
              </article>
            ))}
          </div>
            <button
              className="carousel-next drops-next"
              type="button"
              aria-label="Next app drops"
              onClick={() => scrollRow(dropsRowRef, 1)}
            ></button>
          </div>
        </section>

        <section className="top-picks-section" id="top-picks">
          <div className="top-picks-copy">
            <span>Curated for you</span>
            <h2>Top picks</h2>
            <p>Popular products and everyday deals selected from current shopper favorites.</p>
            <button type="button" onClick={() => scrollToSection('featured')}>See more</button>
          </div>
          <div className="top-picks-scroller">
            <button
              className="carousel-previous"
              type="button"
              aria-label="Previous top picks"
              onClick={() => scrollRow(topPicksRowRef, -1)}
            ></button>
            <div ref={topPicksRowRef} className="top-picks-row">
              {topPicks.map((item) => <ProductCard key={item[2]} item={item} disabled onOpenProduct={setSelectedProduct} onAddToCart={addToCart} onSaveItem={toggleWishlist} isSaved={isWishlisted(item[2])} />)}
            </div>
            <button
              className="carousel-next top-picks-next"
              type="button"
              aria-label="Next top picks"
              onClick={() => scrollRow(topPicksRowRef, 1)}
            ></button>
          </div>
        </section>

        <section className="brand-banner home-picks" id="home-picks">
          <div className="home-picks-media">
            <img
              src="https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?auto=format&fit=crop&w=900&q=82"
              alt="Modern front-load washing machine in a laundry room"
              loading="lazy"
            />
          </div>
          <div className="home-picks-content">
            <span>PM Home Picks</span>
            <h2>Upgrade laundry day with smart appliance savings</h2>
            <p>Explore washers, dryers and small home essentials selected for dependable performance and everyday value.</p>
            <div className="home-picks-cards" aria-label="Home pick benefits">
              <article>
                <strong>Up to 50% off</strong>
                <small>Selected home appliances</small>
              </article>
              <article>
                <strong>Flexible pay</strong>
                <small>Buy now, pay over time</small>
              </article>
            </div>
            <button type="button" onClick={() => showFeaturedCategory('Appliances')}>Shop home picks</button>
          </div>
        </section>

        <section className="member-section section-card" id="member">
          <div className="member-copy">
            <p className="pm-logo">my <strong>PM HUB</strong></p>
            <h2>Don't miss out on exclusive deals.</h2>
            <p>Unlock even more exclusive member deals when you become a PM Plus or PM Total member.</p>
            <a href="#top-picks">Discover more exclusive deals</a>
          </div>
          <div className="member-grid">
            {memberDeals.map(([type, title, price, image, alt]) => (
              <ProductCard key={title} item={[type, 'Member deal', title, price, '', 'Unavailable', image, alt]} disabled onOpenProduct={setSelectedProduct} onAddToCart={addToCart} onSaveItem={toggleWishlist} isSaved={isWishlisted(title)} />
            ))}
          </div>
        </section>

        <section className="tv-section" id="tv-deals">
          <div className="tv-heading">
            <h2>DON'T-MISS DEALS <span>ON TVs</span></h2>
            <p>Big savings for a limited time</p>
          </div>
          <div className="product-row">
            {tvDeals.map((item) => <ProductCard key={item[2]} item={[...item.slice(0, 5), '+ 2 offers for you', item[5], item[6]]} disabled onOpenProduct={setSelectedProduct} onAddToCart={addToCart} onSaveItem={toggleWishlist} isSaved={isWishlisted(item[2])} />)}
          </div>
        </section>

        <section className="outlet-section" id="outlet">
          <div className="outlet-copy">
            <h2><span>PM</span> Outlet</h2>
            <button type="button" onClick={() => scrollToSection('outlet')}>See all clearance</button>
          </div>
          <div className="condition-tabs">
            <button className="active" type="button" onClick={() => scrollToSection('outlet')}>Clearance</button>
            <button type="button" onClick={() => scrollToSection('outlet')}>Open-box</button>
            <button type="button" onClick={() => scrollToSection('outlet')}>Refurbished</button>
            <button type="button" onClick={() => scrollToSection('outlet')}>Pre-owned</button>
          </div>
          <div className="outlet-grid">
            {outletProducts.map((item) => <ProductCard key={item[2]} item={[...item.slice(0, 5), 'Unavailable', item[5], item[6]]} disabled onOpenProduct={setSelectedProduct} onAddToCart={addToCart} onSaveItem={toggleWishlist} isSaved={isWishlisted(item[2])} />)}
          </div>
        </section>

        <section className="gift-section" id="cart">
          <div className="gift-copy">
            <h2>Gift card offers, subscription deals and more</h2>
          </div>
          <div className="gift-grid">
            {giftOffers.map(([type, title, copy, image, alt]) => (
              <article key={title} className="gift-card">
                <div className="product-media">
                  <img src={image} alt={alt} loading="lazy" />
                </div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-support">
          <a href="#member"><span>?</span>Visit our Support Center</a>
          <a href="#cart"><span>✓</span>Check your Order Status</a>
          <a href="#home-picks"><span>↗</span>Shipping, Delivery & Store Pickup</a>
          <a href="#cart"><span>↺</span>Returns & Exchanges</a>
        </div>
        <div className="footer-main">
          <div className="footer-links">
            <div className="footer-column">
              <h3>Order & Purchases</h3>
              <a href="#cart">Check Order Status</a>
              <a href="#home-picks">Shipping, Delivery & Pickup</a>
              <a href="#cart">Returns & Exchanges</a>
              <a href="#featured">Price Match Guarantee</a>
              <a href="#top-picks">Product Recalls</a>
              <a href="#outlet">Trade-In Program</a>
              <a href="#cart">Gift Cards</a>
            </div>
            <div className="footer-column">
              <h3>Support & Services</h3>
              <a href="#member">Visit our Support Center</a>
              <a href="#featured">Shop with an Expert</a>
              <a href="#home-picks">Schedule a Service</a>
              <a href="#member">Manage an Appointment</a>
              <a href="#member">Protection & Support Plans</a>
              <a href="#outlet">Haul Away & Recycling</a>
              <a href="#top">Contact Us</a>
            </div>
            <div className="footer-column">
              <h3>Partnerships</h3>
              <a href="#outlet">Sell on PM Marketplace</a>
              <a href="#top-picks">Advertise with Us</a>
              <a href="#member">Affiliates & Creators</a>
              <a href="#home-picks">PM Health</a>
              <a href="#featured">PM Education</a>
              <a href="#member">PM Business</a>
              <a href="#drops">Partner+</a>
            </div>
            <div className="footer-column">
              <h3>Payment Options</h3>
              <a href="#member">PM Credit Card</a>
              <a href="#cart">Pay Your Bill</a>
              <a href="#featured">Lease to Own</a>
              <a href="#daily">Buy Now, Pay Later</a>
              <a href="#member">Business Financing</a>
            </div>
            <div className="footer-column">
              <h3>Rewards & Membership</h3>
              <a href="#member">PM Plus Memberships</a>
              <a href="#member">View Points & Certificates</a>
              <a href="#top-picks">Member Offers</a>
            </div>
            <div className="footer-column">
              <h3>About PM Market Hub</h3>
              <a href="#top">Corporate Information</a>
              <a href="#member">Careers</a>
              <a href="#home-picks">Corporate Responsibility</a>
              <a href="#outlet">Sustainability</a>
            </div>
          </div>
          <aside className="footer-connect">
            <a href="#top">Sign in or Create Account</a>
            <div className="footer-signup">
              <h3>Get the latest deals and more.</h3>
              <form onSubmit={(event) => event.preventDefault()}>
                <input type="email" placeholder="Enter email address" aria-label="Enter email address" />
                <button type="submit">Sign Up</button>
              </form>
            </div>
            <div className="footer-app">
              <h3>PM Market Hub app</h3>
              <a href="#drops">Learn more ›</a>
            </div>
            <a className="footer-x-account" href="https://x.com/pm_markethub" target="_blank" rel="noreferrer">
              X account: @pm_markethub
            </a>
            <div className="footer-social" aria-label="Social links">
              <a href="#top" aria-label="YouTube">▶</a>
              <a href="#top" aria-label="Instagram">◎</a>
              <a href="#top" aria-label="TikTok">♪</a>
              <a href="#top" aria-label="Facebook">f</a>
              <a href="#top" aria-label="Pinterest">p</a>
              <a href="https://x.com/pm_markethub" target="_blank" rel="noreferrer" aria-label="PM Market Hub on X">X</a>
              <a href="#top" aria-label="X">𝕏</a>
            </div>
          </aside>
        </div>
        <div className="footer-bottom">
          <p>PM Market Hub helps you compare deals, order essentials, and manage support in one place.</p>
          <div>
            <a href="#top">Privacy</a>
            <a href="#top">Terms</a>
            <a href="#top">Accessibility</a>
            <span>© 2026 PM Market Hub</span>
          </div>
        </div>
      </footer>

      {checkoutOpen && (
        <div className="checkout-layer" role="dialog" aria-modal="true" aria-label="Checkout">
          <button className="checkout-scrim" type="button" aria-label="Close checkout" onClick={closeCheckout}></button>
          <section className="checkout-modal">
            <button className="product-modal-close" type="button" aria-label="Close checkout" onClick={closeCheckout}></button>
            <div className="checkout-summary">
              <span>Cart</span>
              <h2>Checkout</h2>
              <p>{cartCount ? `${cartCount} item${cartCount === 1 ? '' : 's'} ready for payment.` : 'Your cart is empty.'}</p>
              <div className="checkout-items">
                {cartItems.length ? cartItems.map((item, index) => (
                  <article key={`${item.title}-${index}`}>
                    {item.image && <img src={item.image} alt={item.imageAlt || item.title} />}
                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.price || 'Price unavailable'}</small>
                    </div>
                    <button className="remove-cart-item" type="button" aria-label={`Remove ${item.title} from cart`} onClick={() => removeCartItem(index)}>Remove</button>
                  </article>
                )) : (
                  <p>Add a deal or offer to start checkout.</p>
                )}
              </div>
              <div className="checkout-total">
                <span>Items total</span>
                <strong>{formatNaira(cartTotal)}</strong>
              </div>
              <div className="checkout-total">
                <span>Delivery</span>
                <strong>{needsDelivery && cartCount ? formatNaira(deliveryFee) : 'NGN 0'}</strong>
              </div>
              <div className="checkout-total checkout-total--grand">
                <span>Order total</span>
                <strong>{formatNaira(orderTotal)}</strong>
              </div>
            </div>
            <div className="checkout-payment">
              {checkoutStep !== 'delivery' && (
                <button className="checkout-back" type="button" onClick={() => {
                  setCheckoutStep('delivery');
                  setPaymentMethod('');
                }}>Back to delivery</button>
              )}
              {checkoutStep === 'delivery' && (
                <>
                  <div className="delivery-choice">
                    <h3>Will there be delivery?</h3>
                    <div>
                      <button className={needsDelivery ? 'active' : ''} type="button" onClick={() => setNeedsDelivery(true)}>Yes, deliver it</button>
                      <button className={!needsDelivery ? 'active' : ''} type="button" onClick={() => setNeedsDelivery(false)}>No, pickup</button>
                    </div>
                  </div>
                  {needsDelivery && (
                    <div className="delivery-address">
                      <label>
                        Full name
                        <input type="text" placeholder="Receiver name" />
                      </label>
                      <label>
                        Delivery address
                        <input type="text" placeholder="Street, area, city" />
                      </label>
                      <div className="card-form-grid">
                        <label>
                          Phone
                          <input type="tel" placeholder="0800 000 0000" />
                        </label>
                        <label>
                          State
                          <input type="text" placeholder="Enugu" />
                        </label>
                      </div>
                      <small>Delivery charge: {formatNaira(deliveryFee)}</small>
                    </div>
                  )}
                  <div className="payment-tabs" role="tablist" aria-label="Payment method">
                    <button className={paymentMethod === 'card' ? 'active' : ''} type="button" onClick={() => choosePaymentMethod('card')}>Continue to Card</button>
                    <button className={paymentMethod === 'paystack' ? 'active' : ''} type="button" onClick={() => choosePaymentMethod('paystack')}>Continue to Web</button>
                    <button className={paymentMethod === 'loan' ? 'active' : ''} type="button" onClick={() => choosePaymentMethod('loan')}>Continue to Loan</button>
                  </div>
                </>
              )}
              {checkoutStep === 'card' && (
                <form className="card-form card-register-page" onSubmit={(event) => event.preventDefault()}>
                  <div className="payment-page-head">
                    <span>Card registration</span>
                    <h3>Register card for payment</h3>
                    <p>Enter your card details to pay {formatNaira(orderTotal)} securely.</p>
                  </div>
                  <label>
                    Cardholder name
                    <input type="text" placeholder="Name on card" />
                  </label>
                  <label>
                    Card number
                    <input type="text" inputMode="numeric" placeholder="0000 0000 0000 0000" />
                  </label>
                  <div className="card-form-grid">
                    <label>
                      Expiry
                      <input type="text" inputMode="numeric" placeholder="MM/YY" />
                    </label>
                    <label>
                      CVV
                      <input type="password" inputMode="numeric" placeholder="123" />
                    </label>
                  </div>
                  <label className="save-card">
                    <input type="checkbox" />
                    Register this card for faster checkout
                  </label>
                  <button type="submit" disabled={!cartCount}>Pay {formatNaira(orderTotal)}</button>
                </form>
              )}
              {checkoutStep === 'paystack' && (
                <div className="paystack-panel">
                  <h3>Pay with Web</h3>
                  <p>Continue to a secure web checkout to pay with card, bank transfer, or supported local channels.</p>
                  <button type="button" disabled={!cartCount}>Continue with Web - {formatNaira(orderTotal)}</button>
                </div>
              )}
              {checkoutStep === 'loan' && (
                <div className="loan-panel">
                  <div className="payment-page-head">
                    <span>Loan checkout</span>
                    <h3>Continue in the mobile app</h3>
                    <p>Loan approval and repayment setup are available in the PM Market Hub mobile app.</p>
                  </div>
                  <div className="app-download-card">
                    <strong>Download mobile app</strong>
                    <small>Use the app to verify your identity, select a repayment plan, and complete this order.</small>
                  </div>
                  <div className="app-download-actions">
                    <button type="button">Download for Android</button>
                    <button type="button">Download for iPhone</button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {wishlistOpen && (
        <div className="wishlist-layer" role="dialog" aria-modal="true" aria-label="Saved items">
          <button className="checkout-scrim" type="button" aria-label="Close saved items" onClick={() => setWishlistOpen(false)}></button>
          <section className="wishlist-modal">
            <button className="product-modal-close" type="button" aria-label="Close saved items" onClick={() => setWishlistOpen(false)}></button>
            <div className="wishlist-head">
              <span>{wishlistCount}</span>
              <h2>Saved Items</h2>
              <p>Keep favorite products here and move them to cart when you're ready.</p>
            </div>
            <div className="wishlist-list">
              {wishlistItems.length ? wishlistItems.map((item) => (
                <article key={item.title}>
                  {item.image && <img src={item.image} alt={item.imageAlt || item.title} />}
                  <div>
                    <strong>{item.title}</strong>
                    <small>{item.price || 'Price unavailable'}</small>
                  </div>
                  <button type="button" onClick={() => addToCart(item)}>Add to cart</button>
                </article>
              )) : (
                <p>No saved items yet. Tap the heart icon on any product to save it here.</p>
              )}
            </div>
          </section>
        </div>
      )}

      {selectedProduct && (
        <div className="product-modal-layer" role="dialog" aria-modal="true" aria-label={selectedProduct.title}>
          <button className="product-modal-scrim" type="button" aria-label="Close product preview" onClick={closeProductPreview}></button>
          <article className="product-modal">
            <button className="product-modal-close" type="button" aria-label="Close product preview" onClick={closeProductPreview}></button>
            <button
              className="product-modal-media"
              type="button"
              aria-label={`View larger image of ${selectedProduct.title}`}
              onClick={() => selectedProduct.image && setImagePreviewOpen(true)}
            >
              {selectedProduct.image ? (
                <img src={selectedProduct.image} alt={selectedProduct.imageAlt || selectedProduct.title} />
              ) : (
                <Art type={selectedProduct.type} />
              )}
            </button>
            <div className="product-modal-info">
              {selectedProduct.save && <span>{selectedProduct.save}</span>}
              <h2>{selectedProduct.title}</h2>
              <div className="rating-row" aria-label="Rated 4.6 out of 5">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span className="dim"></span>
                <small>4.6</small>
              </div>
              <div className="price-stack">
                {selectedProduct.price && <strong>{selectedProduct.price}</strong>}
                {selectedProduct.oldPrice && <del>{selectedProduct.oldPrice}</del>}
              </div>
              <button type="button" onClick={() => addToCart(selectedProduct)}>Add to cart</button>
            </div>
          </article>
          {imagePreviewOpen && selectedProduct.image && (
            <div className="product-image-viewer" role="dialog" aria-modal="true" aria-label={`Large image of ${selectedProduct.title}`}>
              <button className="product-image-viewer-scrim" type="button" aria-label="Close larger image" onClick={() => setImagePreviewOpen(false)}></button>
              <figure className={`product-image-viewer-panel product-image-viewer-panel--${selectedProduct.type}`}>
                <button className="product-modal-close" type="button" aria-label="Close larger image" onClick={() => setImagePreviewOpen(false)}></button>
                <img src={selectedProduct.image} alt={selectedProduct.imageAlt || selectedProduct.title} />
              </figure>
            </div>
          )}
        </div>
      )}

      <aside className="float-tools">
        <button type="button" aria-label="Help" onClick={() => scrollToSection('member')}></button>
        <button type="button" aria-label="Location" onClick={() => scrollToSection('home-picks')}></button>
        <button type="button" aria-label="Apps" onClick={() => scrollToSection('drops')}></button>
      </aside>
      <div className="chat-bubble" aria-hidden="true"></div>
    </div>
  );
}

export default App;
