// =====================================================================
//  DEMO / SAMPLE ONLY. Colours and menu modelled on cheezious.com
//  (menu and prices read on 11 Dec 2026) for testing the Menus PK system.
//  Not made by, linked to or approved by Cheezious. No logo or photos used.
//  Demo mode: no Google Sheet, so nothing customers type is saved.
//  Food photos: free-licence stock photos from Unsplash (unsplash.com/license),
//  not Cheezious's own photos.
// =====================================================================
window.RESTAURANT = {
  id: "cheezious-demo",
  name: "Cheezious (Demo)",
  tagline: "DEMO menu for testing only. Not made by or affiliated with Cheezious.",
  logo: "",
  initials: "CZ",
  address: "Demo address, Pakistan",
  phone: "+92 300 0000000",
  whatsapp: "",
  currency: "Rs.",

  // Colours and look modelled on cheezious.com: white page, light grey cards,
  // orange prices, yellow active tab, Montserrat font
  theme: {
    background: "#ffffff",
    card: "#f8f8f8",
    primary: "#f15b25",
    accent: "#f15b25",
    text: "#21201f",
    muted: "#6b6b6b"
  },
  style: {
    font: "Montserrat",
    header: "wordmark",
    headerText: "#4a2511",
    layout: "grid",
    center: true,
    light: true,
    glow: false,
    radius: 20,
    tabs: "solid",
    tabBarBg: "#f5f5f5",
    highlight: "#fedc00",
    highlightText: "#000000",
    priceColor: "#f15b25",
    photoBg: "#ffffff",
    fromLabel: "Starting Price"
  },

  features: { rewardForm: true, aiChat: false, reviewPrompt: true, referral: true },

  rewards: {
    sheetUrl: "",               // demo mode
    offer: "Free Cheezy Sticks on your next order",
    details: "Valid for 30 days. One per person. Demo only.",
    codePrefix: "CZ",
    emailRequired: false,
    autoOpen: true
  },

  review: {
    googleUrl: "",
    askAfterMinutes: 40,
    quickWords: ["Cheesy pizza", "Hot and fresh", "Fast service", "Great deals", "Friendly staff", "Good value"]
  },

  reminders: {
    comeBackDays: 7,
    birthdayOffer: "a free Small Pizza",
    birthdayMessage: "Happy birthday week, {name}! 🎂 Come to {restaurant} any day this week and get {birthdayOffer} on us. Just show this message at the counter. Menu: {menu}",
    comeBackMessage: "Assalam o Alaikum {name}! We miss you at {restaurant} 🍕 Come by this week for some cheezy khushiyan. Menu: {menu}",
    comeBackWithCode: "Assalam o Alaikum {name}! We miss you at {restaurant} 🍕 Your reward is still waiting: {offer} with code {code} (valid until {validUntil}). Menu: {menu}"
  },

  referral: {
    friendReward: "a free Fries",
    shareMessage: "Try {restaurant} 🍕 Sign up with my link and get {offer}: {link}"
  },

  // from: true = shows "Starting Price" (smallest size; bigger sizes cost more).
  menu: [
    { category: "New & Special Pizza", items: [
      { name: "Malai Tikka Pizza", desc: "BBQ malai tikka chunks with a creamy sauce.", price: 1530, from: true, tags: ["popular"], photo: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Beef Pepperoni Pizza", desc: "Pan crust, soft inside and crisp outside, with beef pepperoni.", price: 1480, from: true, photo: "https://images.unsplash.com/photo-1777891257674-36c5532e6654?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Crown Crust", desc: "Grilled chicken, olives, onion and capsicum with a crown-shaped crust.", price: 1480, from: true, tags: ["popular"], photo: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Stuff Crust Pizza", desc: "Special chicken, olives and mushrooms, crust filled with cheese.", price: 1530, from: true, photo: "https://images.unsplash.com/photo-1779832291336-bdd93c5d0bcd?w=240&h=240&fit=crop&q=70&auto=format" }
    ]},
    { category: "Starters", items: [
      { name: "Behari Rolls (4 pcs)", desc: "Rolls stuffed with spicy behari chicken, served with sauce.", price: 660, tags: ["spicy"], photo: "https://images.unsplash.com/photo-1768701544400-dfa8ca509d10?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Arabic Rolls (4 pcs)", desc: "Rolls with a savoury chicken filling, served with sauce.", price: 660, photo: "https://images.unsplash.com/photo-1787273670681-b1886c2807a3?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Calzone Chunks (4 pcs)", desc: "Stuffed calzone bites with fries and sauce.", price: 1100, photo: "https://images.unsplash.com/photo-1606525437679-037aca74a3e9?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Flaming Wings", desc: "Oven-baked wings tossed in hot peri peri, with dip.", price: 620, from: true, tags: ["spicy"], photo: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Oven Baked Wings", desc: "Oven-baked wings with dip sauce.", price: 580, from: true, photo: "https://images.unsplash.com/photo-1766589221324-656419e4c844?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Cheezy Sticks", desc: "Fresh-baked bread filled with a cheese blend.", price: 600, tags: ["veg", "popular"], photo: "https://images.unsplash.com/photo-1761344788266-5f6957aeea33?w=240&h=240&fit=crop&q=70&auto=format" }
    ]},
    { category: "Local Flavour Pizza", items: [
      { name: "Chicken Tikka", desc: "Chicken tikka chunks with onion.", price: 660, from: true, tags: ["popular"], photo: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Chicken Fajita", desc: "Fajita chicken, onion and bell peppers.", price: 660, from: true, photo: "https://images.unsplash.com/photo-1692737580547-b45bb4a02356?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Hot n Spicy", desc: "Spicy chicken, onion and jalapeño.", price: 660, from: true, tags: ["spicy"], photo: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Chicken Tandoori", desc: "Tandoori chicken, onion, olives and jalapeño.", price: 660, from: true, tags: ["spicy"], photo: "https://images.unsplash.com/photo-1613564834361-9436948817d1?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Chicken Lover", desc: "Loads of chicken and onion with mozzarella.", price: 660, from: true, photo: "https://images.unsplash.com/photo-1593504049359-74330189a345?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Vegetable Pizza", desc: "Mixed vegetables, pizza sauce and cheese.", price: 660, from: true, tags: ["veg"], photo: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=240&h=240&fit=crop&q=70&auto=format" }
    ]},
    { category: "Sooper Flavour Pizza", items: [
      { name: "Chicken Supreme", desc: "Three kinds of chicken, olives, mushrooms and peppers.", price: 660, from: true, photo: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Black Pepper Tikka", desc: "Black pepper chicken, onion and bell pepper.", price: 660, from: true, tags: ["spicy"], photo: "https://images.unsplash.com/photo-1700760934249-93efbb574d23?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Chicken Mushroom", desc: "Grilled chicken tikka with lots of mushrooms.", price: 660, from: true, photo: "https://images.unsplash.com/photo-1776810250102-7459c4e0edc9?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Euro", desc: "Smoked chicken with bell pepper and more.", price: 660, from: true, photo: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Sausage Pizza", desc: "Chicken sausages, pizza sauce and cheese.", price: 660, from: true, photo: "https://images.unsplash.com/photo-1771875600059-665063b27d2d?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Cheese Lover", desc: "A rich blend of cheeses on pizza sauce.", price: 660, from: true, tags: ["veg"], photo: "https://images.unsplash.com/photo-1769458313988-2cd932ab2777?w=240&h=240&fit=crop&q=70&auto=format" }
    ]},
    { category: "Cheezy Treats", items: [
      { name: "Chicken Extreme", desc: "Three kinds of chicken with olives, mushrooms and peppers.", price: 1480, from: true, photo: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Behari Kabab Pizza", desc: "Chicken behari kabab with onion and jalapeño.", price: 1480, from: true, tags: ["spicy"], photo: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=240&h=240&fit=crop&q=70&auto=format" }
    ]},
    { category: "Pizza Deals", items: [
      { name: "Small Pizza Deal", desc: "Any local or sooper flavour small pizza + regular drink.", price: 720, tags: ["popular"], photo: "https://images.unsplash.com/photo-1771875600059-665063b27d2d?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Regular Pizza Deal", desc: "1 regular pizza + 2 regular drinks.", price: 1390, photo: "https://images.unsplash.com/photo-1769521140317-5c6dcd1266e7?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Large Pizza Deal", desc: "1 large pizza + 1 litre drink.", price: 1900, photo: "https://images.unsplash.com/photo-1769521140317-5c6dcd1266e7?w=240&h=240&fit=crop&q=70&auto=format" }
    ]},
    { category: "Burgers", items: [
      { name: "Bazinga Burger", desc: "Crispy boneless thigh with mayo and lettuce.", price: 540, from: true, tags: ["popular"], photo: "https://images.unsplash.com/photo-1761515397046-44035db91504?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Bazooka", desc: "Spicy chicken strips with mayo, pickles and jalapeño.", price: 600, from: true, tags: ["spicy"], photo: "https://images.unsplash.com/photo-1760533536289-9e4106eaf62e?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Reggy Burger", desc: "Fried chicken patty with lettuce and sauce.", price: 380, from: true, photo: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=240&h=240&fit=crop&q=70&auto=format" }
    ]},
    { category: "Burger Deals", items: [
      { name: "Burger Deal 1", desc: "2 Bazinga burgers, regular fries, 2 regular drinks.", price: 1190, photo: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Burger Deal 2", desc: "2 Bazinga burgers, 2 pcs chicken, large fries, 2 regular drinks.", price: 1670, photo: "https://images.unsplash.com/photo-1551782450-17144efb9c50?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Burger Deal 3", desc: "3 Bazinga burgers, large fries, 1 litre drink.", price: 1800, photo: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Burger Deal 4", desc: "3 Bazinga burgers, 3 pcs chicken, 1 litre drink.", price: 2050, photo: "https://images.unsplash.com/photo-1766735126781-1b2527043bf0?w=240&h=240&fit=crop&q=70&auto=format" }
    ]},
    { category: "Sandwiches & Platters", items: [
      { name: "Euro Sandwich", desc: "Mozzarella tikka chicken with garlic sauce and pineapple.", price: 880, photo: "https://images.unsplash.com/photo-1700937244987-92488ab2ada5?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Mexican Sandwich", desc: "Black pepper chicken with garlic sauce and tomatoes.", price: 880, photo: "https://images.unsplash.com/photo-1707750795395-f9a4cababde9?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Pizza Stacker", desc: "Crispy chicken and sauce in baked bread.", price: 880, photo: "https://images.unsplash.com/photo-1703219342329-fce8488cf443?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Classic Roll Platter", desc: "4 behari rolls, 4 arabic rolls, fries and sauce.", price: 1150, photo: "https://images.unsplash.com/photo-1695712641569-05eee7b37b6d?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Special Roasted Platter", desc: "4 behari rolls, 6 wings, fries and sauce.", price: 1150, photo: "https://images.unsplash.com/photo-1650939986300-ce9609921fa7?w=240&h=240&fit=crop&q=70&auto=format" }
    ]},
    { category: "Pasta", items: [
      { name: "Crunchy Chicken Pasta", desc: "Macaroni in white sauce with crispy chicken and cheese.", price: 910, tags: ["popular"], photo: "https://images.unsplash.com/photo-1662197480393-2a82030b7b83?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Fettuccine Alfredo", desc: "Fettuccine in white sauce with chicken and cheese.", price: 1000, photo: "https://images.unsplash.com/photo-1761168941826-7efda859bdae?w=240&h=240&fit=crop&q=70&auto=format" }
    ]},
    { category: "Sides & Drinks", items: [
      { name: "Fries", desc: "Golden fries.", price: 210, from: true, tags: ["veg"], photo: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Chicken Nuggets (5 pcs)", desc: "Crispy nuggets.", price: 430, from: true, photo: "https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Chicken Strips (3 pcs)", desc: "With a sauce of your choice.", price: 390, from: true, photo: "https://images.unsplash.com/photo-1768204039907-77a974159ef0?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Fried Chicken", desc: "Crispy fried chicken.", price: 710, from: true, photo: "https://images.unsplash.com/photo-1585703900468-13c7a978ad86?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Dip Sauce", desc: "Ranch, honey mustard, chipotle, chilli lime, Santa Fe or mayo.", price: 80, photo: "https://images.unsplash.com/photo-1767065703745-f3c33524605a?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Soft Drink", desc: "Regular.", price: 95, from: true, photo: "https://images.unsplash.com/photo-1629654613528-5d0a2e4166de?w=240&h=240&fit=crop&q=70&auto=format" },
      { name: "Water (small)", desc: "Mineral water.", price: 60 }
    ]}
  ]
};
