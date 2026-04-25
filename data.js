// ===================== DATA.JS =====================
// All app data — dishes, categories, restaurants, reviews

const CATEGORIES = [
  { id:'pizza',   emoji:'🍕', name:'Pizza',    count:142, color:'#FF3B2F' },
  { id:'burger',  emoji:'🍔', name:'Burgers',  count:98,  color:'#FF7A00' },
  { id:'asian',   emoji:'🍜', name:'Noodles',  count:76,  color:'#FFD700' },
  { id:'healthy', emoji:'🥗', name:'Healthy',  count:64,  color:'#A8FF3E' },
  { id:'sushi',   emoji:'🍣', name:'Sushi',    count:55,  color:'#00E5CC' },
  { id:'dessert', emoji:'🍦', name:'Desserts', count:89,  color:'#8B5CF6' },
  { id:'indian',  emoji:'🍛', name:'Indian',   count:210, color:'#FF7A00' },
  { id:'cafe',    emoji:'☕', name:'Café',     count:47,  color:'#FF3B2F' },
  { id:'biryani', emoji:'🍚', name:'Biryani',  count:130, color:'#FFD700' },
  { id:'chinese', emoji:'🥡', name:'Chinese',  count:95,  color:'#A8FF3E' },
];

const DISHES = [
  // PIZZA
  { id:1,  cat:'pizza',   emoji:'🍕', name:'Pepperoni Inferno',       desc:'Double pepperoni, chilli flakes, smoked mozzarella on sourdough base.',            badge:'Bestseller', badgeColor:'#FF3B2F', price:399,  time:28, rating:4.9, calories:820, restaurant:'Pizzeria Napoli',   imgBg:'rgba(255,59,47,.18)' },
  { id:2,  cat:'pizza',   emoji:'🍕', name:'Margherita Supreme',      desc:'San Marzano tomatoes, buffalo mozzarella, fresh basil, extra virgin olive oil.',    badge:'Classic',    badgeColor:'#FF7A00', price:349,  time:25, rating:4.8, calories:720, restaurant:'Pizzeria Napoli',   imgBg:'rgba(255,122,0,.15)' },
  { id:3,  cat:'pizza',   emoji:'🍕', name:'BBQ Chicken Feast',       desc:'Smoky BBQ base, grilled chicken strips, red onions, jalapeños, ranch drizzle.',     badge:'Spicy 🔥',   badgeColor:'#8B5CF6', price:429,  time:30, rating:4.7, calories:890, restaurant:'The Pizza Lab',     imgBg:'rgba(139,92,246,.15)' },
  // BURGER
  { id:4,  cat:'burger',  emoji:'🍔', name:'Smash & Crash Burger',    desc:'Double smash patty, aged cheddar, pickles, truffle mayo, toasted brioche bun.',     badge:'New',        badgeColor:'#FFD700', price:299,  time:20, rating:4.8, calories:750, restaurant:'Burger Republik',   imgBg:'rgba(255,215,0,.15)' },
  { id:5,  cat:'burger',  emoji:'🍔', name:'The Big Smoke',           desc:'Wagyu beef patty, smoked gouda, caramelized onions, secret sauce, pretzel bun.',     badge:'Premium',    badgeColor:'#00E5CC', price:449,  time:22, rating:4.9, calories:920, restaurant:'Burger Republik',   imgBg:'rgba(0,229,204,.1)' },
  { id:6,  cat:'burger',  emoji:'🌮', name:'Crispy Chicken Taco',     desc:'Buttermilk fried chicken, slaw, chipotle, lime, fresh jalapeños in flour tortilla.', badge:'Fan Fave',   badgeColor:'#A8FF3E', price:259,  time:18, rating:4.7, calories:620, restaurant:'Taco Avenue',       imgBg:'rgba(168,255,62,.1)' },
  // ASIAN
  { id:7,  cat:'asian',   emoji:'🍜', name:'Ramen Devil',             desc:'Rich tonkotsu broth, chashu pork belly, soft-boiled egg, nori, bamboo shoots.',      badge:'Spicy 🔥',   badgeColor:'#8B5CF6', price:349,  time:25, rating:4.9, calories:780, restaurant:'Ramen Republic',    imgBg:'rgba(139,92,246,.15)' },
  { id:8,  cat:'asian',   emoji:'🍜', name:'Pad Thai Royale',         desc:'Stir-fried rice noodles, tiger prawns, bean sprouts, peanuts, tamarind sauce.',      badge:'Vegan ✓',    badgeColor:'#A8FF3E', price:299,  time:20, rating:4.6, calories:680, restaurant:'Bangkok Street',    imgBg:'rgba(168,255,62,.1)' },
  // HEALTHY
  { id:9,  cat:'healthy', emoji:'🥗', name:'Rainbow Power Bowl',      desc:'Quinoa, avocado, edamame, beetroot, hummus, tahini dressing, pumpkin seeds.',        badge:'Vegan',      badgeColor:'#A8FF3E', price:249,  time:15, rating:4.7, calories:480, restaurant:'Green Garden',      imgBg:'rgba(168,255,62,.1)' },
  { id:10, cat:'healthy', emoji:'🥙', name:'Protein Wrap',            desc:'Grilled chicken, brown rice, kale, sweet potato, avocado, Greek yoghurt sauce.',     badge:'High Protein',badgeColor:'#00E5CC',price:279,  time:17, rating:4.6, calories:520, restaurant:'FitFuel Kitchen',   imgBg:'rgba(0,229,204,.1)' },
  // SUSHI
  { id:11, cat:'sushi',   emoji:'🍣', name:'Dragon Roll Platter',     desc:'Tempura shrimp, avocado, cucumber, tobiko, unagi sauce — 12 premium pieces.',        badge:'Premium',    badgeColor:'#00E5CC', price:549,  time:30, rating:4.9, calories:680, restaurant:'Sakura Sushi Bar',  imgBg:'rgba(0,229,204,.1)' },
  { id:12, cat:'sushi',   emoji:'🍱', name:'Sashimi Deluxe Box',      desc:'Chef-selected salmon, tuna, yellowtail, with pickled ginger and wasabi.',            badge:'Chef Pick',  badgeColor:'#FF3B2F', price:649,  time:35, rating:5.0, calories:590, restaurant:'Sakura Sushi Bar',  imgBg:'rgba(255,59,47,.12)' },
  // INDIAN
  { id:13, cat:'indian',  emoji:'🍛', name:'Butter Chicken Royale',   desc:'Slow-cooked tandoor chicken, rich tomato-cream masala, garlic naan, raita.',         badge:"Chef's Love", badgeColor:'#FF7A00',price:329,  time:22, rating:4.8, calories:820, restaurant:'Spice Garden',      imgBg:'rgba(255,122,0,.15)' },
  { id:14, cat:'indian',  emoji:'🍛', name:'Dal Makhani Black',       desc:'Whole black lentils slow-cooked overnight, cream, butter, house spice blend.',        badge:'Veg',        badgeColor:'#A8FF3E', price:249,  time:20, rating:4.7, calories:620, restaurant:'Spice Garden',      imgBg:'rgba(168,255,62,.08)' },
  { id:15, cat:'indian',  emoji:'🍚', name:'Dum Biryani Special',     desc:'Aged Basmati, saffron, caramelized onions, whole spices, slow-dum cooked.',           badge:'Bestseller', badgeColor:'#FF3B2F', price:369,  time:35, rating:4.9, calories:880, restaurant:'Biryani House',     imgBg:'rgba(255,59,47,.12)' },
  // DESSERTS
  { id:16, cat:'dessert', emoji:'🍫', name:'Molten Lava Cake',        desc:'Dark chocolate fondant, vanilla bean ice cream, berry coulis, edible gold dust.',     badge:'Indulgent',  badgeColor:'#8B5CF6', price:199,  time:15, rating:4.9, calories:580, restaurant:'Sweet Tooth',       imgBg:'rgba(139,92,246,.2)' },
  { id:17, cat:'dessert', emoji:'🍦', name:'Mango Kulfi Tower',       desc:'Traditional alphonso mango kulfi, rose syrup, crushed pistachios, fresh mint.',       badge:'Summer Hit', badgeColor:'#FFD700', price:149,  time:10, rating:4.8, calories:390, restaurant:'Kulfi Wala',        imgBg:'rgba(255,215,0,.15)' },
  // EXTRA
  { id:18, cat:'pizza',   emoji:'🍕', name:'Truffle Mushroom Pizza',  desc:'White sauce base, wild mushrooms, truffle oil, arugula, shaved parmesan.',            badge:'Gourmet',    badgeColor:'#FFD700', price:489,  time:28, rating:4.8, calories:760, restaurant:'The Pizza Lab',     imgBg:'rgba(255,215,0,.1)' },
  { id:19, cat:'burger',  emoji:'🍔', name:'Vegan Mushroom Burger',   desc:'Portobello patty, vegan cheese, lettuce, tomato, secret green sauce.',                badge:'Vegan',      badgeColor:'#A8FF3E', price:279,  time:20, rating:4.6, calories:540, restaurant:'Green Garden',      imgBg:'rgba(168,255,62,.08)' },
  { id:20, cat:'asian',   emoji:'🍛', name:'Massaman Curry',          desc:'Slow-cooked beef, potatoes, coconut milk, roasted peanuts, Thai aromatic paste.',     badge:'Rich',       badgeColor:'#FF7A00', price:319,  time:25, rating:4.7, calories:720, restaurant:'Bangkok Street',    imgBg:'rgba(255,122,0,.1)' },
  { id:21, cat:'dessert', emoji:'🧁', name:'Oreo Milkshake',          desc:'Thick vanilla shake, crushed Oreos, whipped cream, chocolate drizzle, Oreo on top.',  badge:'Fan Fave',   badgeColor:'#00E5CC', price:179,  time:8,  rating:4.7, calories:480, restaurant:'Sweet Tooth',       imgBg:'rgba(0,229,204,.08)' },
  { id:22, cat:'healthy', emoji:'🥤', name:'Immunity Boost Smoothie', desc:'Spinach, mango, banana, ginger, turmeric, chia seeds, coconut water.',                badge:'Detox',      badgeColor:'#A8FF3E', price:199,  time:8,  rating:4.5, calories:280, restaurant:'FitFuel Kitchen',   imgBg:'rgba(168,255,62,.08)' },
];

const RESTAURANTS = [
  { id:1, name:'Pizzeria Napoli',   emoji:'🍕', cuisine:'Italian · Pizza',  rating:4.9, time:'20-30', minOrder:199, promo:'20% OFF', tag:'Trending',  color:'#FF3B2F' },
  { id:2, name:'Burger Republik',   emoji:'🍔', cuisine:'American · Grill', rating:4.8, time:'15-25', minOrder:149, promo:'Free Coke',tag:'New',       color:'#FF7A00' },
  { id:3, name:'Spice Garden',      emoji:'🍛', cuisine:'Indian · Mughlai', rating:4.8, time:'25-35', minOrder:249, promo:'10% OFF', tag:'Popular',   color:'#FFD700' },
  { id:4, name:'Sakura Sushi Bar',  emoji:'🍣', cuisine:'Japanese · Sushi', rating:4.9, time:'30-40', minOrder:399, promo:'Free Miso',tag:'Premium',  color:'#00E5CC' },
  { id:5, name:'Ramen Republic',    emoji:'🍜', cuisine:'Japanese · Ramen', rating:4.7, time:'20-30', minOrder:299, promo:'15% OFF', tag:'Fan Fave',  color:'#8B5CF6' },
  { id:6, name:'Green Garden',      emoji:'🥗', cuisine:'Healthy · Vegan',  rating:4.6, time:'15-20', minOrder:199, promo:'Free juice',tag:'Healthy', color:'#A8FF3E' },
  { id:7, name:'Biryani House',     emoji:'🍚', cuisine:'Indian · Biryani', rating:4.9, time:'30-40', minOrder:299, promo:'Raita Free',tag:'Legend',  color:'#FF3B2F' },
  { id:8, name:'Sweet Tooth',       emoji:'🍫', cuisine:'Desserts · Bakes', rating:4.8, time:'10-20', minOrder:99,  promo:'Buy 2 Get 1',tag:'Sweet',  color:'#8B5CF6' },
];

const REVIEWS = [
  { name:'Ananya Sharma',  loc:'Delhi',     avatar:'A', bg:'#FF3B2F,#FF7A00', stars:5, text:'QuickBite is absolutely phenomenal! My pizza arrived hot and perfectly crisp in just 22 minutes. The live tracking map is addictive to watch. I literally cheered when I saw the rider reach my gate. 10/10!' },
  { name:'Rahul Mehta',    loc:'Bangalore', avatar:'R', bg:'#8B5CF6,#00E5CC', stars:5, text:'Ordered at 11pm, got my ramen in 28 minutes. Absolute sorcery. The tonkotsu broth was PERFECT — rich, creamy, exactly what I needed after a long work day. This app has ruined me for all other delivery apps.' },
  { name:'Priya Nair',     loc:'Mumbai',    avatar:'P', bg:'#FFD700,#A8FF3E', stars:5, text:'My entire office uses QuickBite every day for lunch. The variety is incredible — from sushi to biryani to salads. The bulk ordering feature is a lifesaver. Customer support is also super responsive!' },
  { name:'Vikram Singh',   loc:'Hyderabad', avatar:'V', bg:'#FF7A00,#FF3B2F', stars:5, text:'The Dum Biryani from Biryani House via QuickBite is genuinely the best biryani I have had outside of a restaurant. The packaging keeps it perfectly warm. I order this every single Friday. No exceptions.' },
  { name:'Sneha Patel',    loc:'Pune',      avatar:'S', bg:'#00E5CC,#8B5CF6', stars:4, text:'Love the app design and the speed of delivery. The Butter Chicken was rich and restaurant-quality. Only reason for 4 stars — I wish they had more Gujarati food options. But overall, absolutely brilliant service!' },
  { name:'Arjun Reddy',    loc:'Chennai',   avatar:'A', bg:'#A8FF3E,#00E5CC', stars:5, text:'The Dragon Roll from Sakura Sushi via QuickBite — I am not kidding — changed my life. The freshness is unbelievable for a delivery. The app experience is silky smooth. Dheeraj, whoever built this, you are a genius.' },
];

const HERO_CARDS = [
  { emoji:'🍕', name:'Margherita Supreme',    meta:'Italian Wood-Fired · Large', price:'₹349', id:2 },
  { emoji:'🍔', name:'Smash & Crash Burger',  meta:'American Diner · Classic',   price:'₹299', id:4 },
  { emoji:'🍜', name:'Tonkotsu Ramen Devil',  meta:'Japanese · Signature Bowl',  price:'₹349', id:7 },
  { emoji:'🍣', name:'Dragon Roll Platter',   meta:'Japanese Premium · 12pc',    price:'₹549', id:11 },
  { emoji:'🍛', name:'Butter Chicken Royale', meta:"Indian · Chef's Special",    price:'₹329', id:13 },
];

const ADDONS = [
  { name:'Extra Cheese',    price:49 },
  { name:'Extra Sauce',     price:29 },
  { name:'Garlic Bread',    price:89 },
  { name:'Cold Drink',      price:59 },
  { name:'Dessert',         price:149 },
];