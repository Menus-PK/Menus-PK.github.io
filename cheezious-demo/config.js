// =====================================================================
//  DEMO / SAMPLE ONLY. Colours and menu modelled on cheezious.com
//  (menu and prices read on 11 Dec 2026) for testing the Menus PK system.
//  Not made by, linked to or approved by Cheezious. No logo or photos used.
//  Demo mode: no Google Sheet, so nothing customers type is saved.
// =====================================================================
window.RESTAURANT = {
  id: "cheezious-demo",
  name: "Cheezious (Demo)",
  tagline: "Sample menu for testing only. Not affiliated with Cheezious.",
  logo: "",
  initials: "CZ",
  address: "Demo address, Pakistan",
  phone: "+92 300 0000000",
  whatsapp: "923000000000",          // placeholder number (demo)
  currency: "Rs.",

  // Colours taken from cheezious.com: black, orange and yellow
  theme: {
    background: "#0b0b0b",
    card: "#21201f",
    primary: "#f15b25",
    accent: "#fedc00",
    text: "#ffffff",
    muted: "#9a9a9a"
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

  // Prices marked "from" are the smallest size; bigger sizes cost more.
  menu: [
    { category: "New & Special Pizza", items: [
      { name: "Malai Tikka Pizza", desc: "BBQ malai tikka chunks with a creamy sauce. Price from (smallest size).", price: 1530, tags: ["popular"] },
      { name: "Beef Pepperoni Pizza", desc: "Pan crust, soft inside and crisp outside, with beef pepperoni. Price from.", price: 1480 },
      { name: "Crown Crust", desc: "Grilled chicken, olives, onion and capsicum with a crown-shaped crust. Price from.", price: 1480, tags: ["popular"] },
      { name: "Stuff Crust Pizza", desc: "Special chicken, olives and mushrooms, crust filled with cheese. Price from.", price: 1530 }
    ]},
    { category: "Starters", items: [
      { name: "Behari Rolls (4 pcs)", desc: "Rolls stuffed with spicy behari chicken, served with sauce.", price: 660, tags: ["spicy"] },
      { name: "Arabic Rolls (4 pcs)", desc: "Rolls with a savoury chicken filling, served with sauce.", price: 660 },
      { name: "Calzone Chunks (4 pcs)", desc: "Stuffed calzone bites with fries and sauce.", price: 1100 },
      { name: "Flaming Wings", desc: "Oven-baked wings tossed in hot peri peri, with dip. Price from.", price: 620, tags: ["spicy"] },
      { name: "Oven Baked Wings", desc: "Oven-baked wings with dip sauce. Price from.", price: 580 },
      { name: "Cheezy Sticks", desc: "Fresh-baked bread filled with a cheese blend.", price: 600, tags: ["veg", "popular"] }
    ]},
    { category: "Local Flavour Pizza", items: [
      { name: "Chicken Tikka", desc: "Chicken tikka chunks with onion. Price from (small).", price: 660, tags: ["popular"] },
      { name: "Chicken Fajita", desc: "Fajita chicken, onion and bell peppers. Price from (small).", price: 660 },
      { name: "Hot n Spicy", desc: "Spicy chicken, onion and jalapeño. Price from (small).", price: 660, tags: ["spicy"] },
      { name: "Chicken Tandoori", desc: "Tandoori chicken, onion, olives and jalapeño. Price from (small).", price: 660, tags: ["spicy"] },
      { name: "Chicken Lover", desc: "Loads of chicken and onion with mozzarella. Price from (small).", price: 660 },
      { name: "Vegetable Pizza", desc: "Mixed vegetables, pizza sauce and cheese. Price from (small).", price: 660, tags: ["veg"] }
    ]},
    { category: "Sooper Flavour Pizza", items: [
      { name: "Chicken Supreme", desc: "Three kinds of chicken, olives, mushrooms and peppers. Price from (small).", price: 660 },
      { name: "Black Pepper Tikka", desc: "Black pepper chicken, onion and bell pepper. Price from (small).", price: 660, tags: ["spicy"] },
      { name: "Chicken Mushroom", desc: "Grilled chicken tikka with lots of mushrooms. Price from (small).", price: 660 },
      { name: "Euro", desc: "Smoked chicken with bell pepper and more. Price from (small).", price: 660 },
      { name: "Sausage Pizza", desc: "Chicken sausages, pizza sauce and cheese. Price from (small).", price: 660 },
      { name: "Cheese Lover", desc: "A rich blend of cheeses on pizza sauce. Price from (small).", price: 660, tags: ["veg"] }
    ]},
    { category: "Cheezy Treats", items: [
      { name: "Chicken Extreme", desc: "Three kinds of chicken with olives, mushrooms and peppers. Price from.", price: 1480 },
      { name: "Behari Kabab Pizza", desc: "Chicken behari kabab with onion and jalapeño. Price from.", price: 1480, tags: ["spicy"] }
    ]},
    { category: "Pizza Deals", items: [
      { name: "Small Pizza Deal", desc: "Any local or sooper flavour small pizza + regular drink.", price: 720, tags: ["popular"] },
      { name: "Regular Pizza Deal", desc: "1 regular pizza + 2 regular drinks.", price: 1390 },
      { name: "Large Pizza Deal", desc: "1 large pizza + 1 litre drink.", price: 1900 }
    ]},
    { category: "Burgers", items: [
      { name: "Bazinga Burger", desc: "Crispy boneless thigh with mayo and lettuce. Price from.", price: 540, tags: ["popular"] },
      { name: "Bazooka", desc: "Spicy chicken strips with mayo, pickles and jalapeño. Price from.", price: 600, tags: ["spicy"] },
      { name: "Reggy Burger", desc: "Fried chicken patty with lettuce and sauce. Price from.", price: 380 }
    ]},
    { category: "Burger Deals", items: [
      { name: "Burger Deal 1", desc: "2 Bazinga burgers, regular fries, 2 regular drinks.", price: 1190 },
      { name: "Burger Deal 2", desc: "2 Bazinga burgers, 2 pcs chicken, large fries, 2 regular drinks.", price: 1670 },
      { name: "Burger Deal 3", desc: "3 Bazinga burgers, large fries, 1 litre drink.", price: 1800 },
      { name: "Burger Deal 4", desc: "3 Bazinga burgers, 3 pcs chicken, 1 litre drink.", price: 2050 }
    ]},
    { category: "Sandwiches & Platters", items: [
      { name: "Euro Sandwich", desc: "Mozzarella tikka chicken with garlic sauce and pineapple.", price: 880 },
      { name: "Mexican Sandwich", desc: "Black pepper chicken with garlic sauce and tomatoes.", price: 880 },
      { name: "Pizza Stacker", desc: "Crispy chicken and sauce in baked bread.", price: 880 },
      { name: "Classic Roll Platter", desc: "4 behari rolls, 4 arabic rolls, fries and sauce.", price: 1150 },
      { name: "Special Roasted Platter", desc: "4 behari rolls, 6 wings, fries and sauce.", price: 1150 }
    ]},
    { category: "Pasta", items: [
      { name: "Crunchy Chicken Pasta", desc: "Macaroni in white sauce with crispy chicken and cheese.", price: 910, tags: ["popular"] },
      { name: "Fettuccine Alfredo", desc: "Fettuccine in white sauce with chicken and cheese.", price: 1000 }
    ]},
    { category: "Sides & Drinks", items: [
      { name: "Fries", desc: "Golden fries. Price from (regular).", price: 210, tags: ["veg"] },
      { name: "Chicken Nuggets (5 pcs)", desc: "Crispy nuggets. Price from.", price: 430 },
      { name: "Chicken Strips (3 pcs)", desc: "With a sauce of your choice. Price from.", price: 390 },
      { name: "Fried Chicken", desc: "Crispy fried chicken. Price from.", price: 710 },
      { name: "Dip Sauce", desc: "Ranch, honey mustard, chipotle, chilli lime, Santa Fe or mayo.", price: 80 },
      { name: "Soft Drink", desc: "Regular. Price from.", price: 95 },
      { name: "Water (small)", desc: "Mineral water.", price: 60 }
    ]}
  ]
};
