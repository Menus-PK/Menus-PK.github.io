// =====================================================================
//  RESTAURANT SETTINGS  (this is the ONLY file you need to edit)
//  To make a menu for a new restaurant: copy this whole folder,
//  then change the text between the quote marks below.
// =====================================================================
window.RESTAURANT = {
  id: "shahi-dastarkhwan",           // short name, same as the folder name
  name: "Shahi Dastarkhwan",
  tagline: "Desi flavours, Lahori style",
  // Logo: put an image link here (e.g. "logo.png"), or leave "" to show the initials.
  logo: "",
  initials: "SD",
  address: "Main Boulevard, Gulberg, Lahore",
  phone: "+92 300 0000000",
  whatsapp: "923000000000",          // numbers only, no + or spaces
  currency: "Rs.",

  // Colours (any colour code works, e.g. "#ff6600")
  theme: {
    background: "#0d0b14",   // page background
    card: "#17142a",         // item boxes
    primary: "#8b5cf6",      // main brand colour (buttons, glow)
    accent: "#f5c542",       // prices and highlights
    text: "#f4f2ff",         // main text
    muted: "#a59fc4"         // small grey text
  },

  // Switch features on/off (true / false)
  features: { rewardForm: true, aiChat: false, reviewPrompt: true, referral: true },

  // ---------------- REWARD SIGN-UP ----------------
  rewards: {
    // This restaurant's own Google Sheet link (ends with /exec). Leave "" for demo mode.
    sheetUrl: "https://script.google.com/macros/s/AKfycbzBq9v_Sg78gzb9w3uMQPbsDyO9sTWIv5Yo6b7CBntHPD9Q8Lk9MVcYhDX5ca0UVhhw/exec",
    offer: "Free Gulab Jamun on your next visit",          // what the customer gets
    details: "Valid for 30 days. One per person. Dine-in only.",
    codePrefix: "SD",          // first letters of every reward code, e.g. SD-7K3Q
    emailRequired: false,      // true = customer must type an email
    autoOpen: true             // true = form pops up by itself on the first visit
  },

  // ---------------- GOOGLE REVIEW (after the meal) ----------------
  review: {
    // The restaurant's Google review link. Get it from Google Business Profile:
    // "Ask for reviews" -> copy link (looks like https://g.page/r/XXXX/review).
    // Leave "" for demo mode (opens the restaurant on Google Maps instead).
    googleUrl: "",
    askAfterMinutes: 40,     // ask "How was your meal?" when the diner opens the menu again this many minutes after first scan
    // Quick words happy diners can tap; we copy them so they can paste into Google.
    quickWords: ["Tasty food", "Great BBQ", "Friendly staff", "Fast service", "Clean place", "Good value"]
  },

  // ---------------- REMINDERS (owner page: owner.html) ----------------
  // The owner opens  .../shahi-dastarkhwan/owner.html  each day and taps "Send on WhatsApp".
  // Words in {curly brackets} are filled in for each customer.
  reminders: {
    comeBackDays: 7,                         // "we miss you" after this many days without a visit
    birthdayOffer: "a free dessert",         // the birthday treat
    birthdayMessage: "Happy birthday week, {name}! 🎂 Come to {restaurant} any day this week and get {birthdayOffer} on us. Just show this message to the waiter. See you soon! Menu: {menu}",
    comeBackMessage: "Assalam o Alaikum {name}! We miss you at {restaurant} 😊 Come by this week, we'd love to see you again. Menu: {menu}",
    // used instead when their reward code is still unused and valid
    comeBackWithCode: "Assalam o Alaikum {name}! We miss you at {restaurant} 😊 Your reward is still waiting: {offer} with code {code} (valid until {validUntil}). Menu: {menu}"
  },

  // ---------------- BRING A FRIEND + REDEEM (staff page: redeem.html) ----------------
  // Diners share their own link on WhatsApp. The friend gets the normal reward above.
  // When the friend comes and uses their code, the diner earns friendReward (staff gives it on redeem.html).
  referral: {
    friendReward: "a free Doodh Patti Chai",   // what the diner gets for EACH friend who comes
    shareMessage: "I found a great place to eat: {restaurant} 😋 Sign up with my link and get {offer}: {link}"
  },

  // ---------------- MENU ----------------
  // tags you can use: "spicy", "veg", "popular"
  menu: [
    { category: "Starters", items: [
      { name: "Chicken Samosa (4 pcs)", desc: "Crispy pastry filled with spiced chicken, served with imli chutney.", price: 350, tags: ["popular"] },
      { name: "Aloo Pakora", desc: "Potato slices dipped in gram flour batter and deep fried.", price: 300, tags: ["veg"] },
      { name: "Chicken Corn Soup", desc: "Thick, warming soup with egg ribbons and sweet corn.", price: 450 },
      { name: "Dahi Bhalla", desc: "Soft lentil dumplings in yogurt with chutneys and chaat masala.", price: 380, tags: ["veg"] }
    ]},
    { category: "BBQ", items: [
      { name: "Chicken Tikka (Leg)", desc: "Charcoal-grilled leg piece marinated in desi spices.", price: 650, tags: ["popular", "spicy"] },
      { name: "Seekh Kabab (4 pcs)", desc: "Minced beef skewers with green chilli and coriander.", price: 900, tags: ["spicy"] },
      { name: "Malai Boti", desc: "Creamy, mild boneless chicken cubes grilled on coal.", price: 1100 },
      { name: "Reshmi Kabab", desc: "Silky minced chicken kababs with cream and cashew.", price: 950 }
    ]},
    { category: "Karahi & Handi", items: [
      { name: "Chicken Karahi (Half)", desc: "Tomato, ginger and green chilli cooked in a wok.", price: 1450, tags: ["popular", "spicy"] },
      { name: "Mutton Karahi (Half)", desc: "Tender mutton in a rich tomato and black pepper masala.", price: 2600, tags: ["spicy"] },
      { name: "Chicken White Handi", desc: "Boneless chicken in a creamy yogurt and cashew gravy.", price: 1550 },
      { name: "Daal Mash", desc: "Buttery white lentils finished with a garlic tarka.", price: 650, tags: ["veg"] }
    ]},
    { category: "Rice", items: [
      { name: "Chicken Biryani", desc: "Fragrant basmati layered with spicy chicken masala and aloo.", price: 550, tags: ["popular", "spicy"] },
      { name: "Mutton Pulao", desc: "Yakhni-cooked rice with soft mutton pieces.", price: 850 },
      { name: "Sada Chawal", desc: "Plain steamed basmati rice.", price: 300, tags: ["veg"] }
    ]},
    { category: "Breads", items: [
      { name: "Roghni Naan", desc: "Soft naan brushed with butter and sesame.", price: 120, tags: ["veg"] },
      { name: "Garlic Naan", desc: "Tandoori naan with garlic and coriander.", price: 150, tags: ["veg"] },
      { name: "Tandoori Roti", desc: "Whole wheat roti from the tandoor.", price: 40, tags: ["veg"] }
    ]},
    { category: "Desserts", items: [
      { name: "Kheer", desc: "Slow-cooked rice pudding with cardamom and pistachio.", price: 350, tags: ["veg"] },
      { name: "Gulab Jamun (2 pcs)", desc: "Warm milk dumplings in rose syrup.", price: 250, tags: ["veg", "popular"] },
      { name: "Gajar ka Halwa", desc: "Winter special carrot halwa with khoya.", price: 450, tags: ["veg"] }
    ]},
    { category: "Drinks", items: [
      { name: "Doodh Patti Chai", desc: "Strong milky tea, Lahori dhaba style.", price: 150, tags: ["popular"] },
      { name: "Sweet Lassi", desc: "Chilled churned yogurt drink.", price: 280 },
      { name: "Mint Margarita", desc: "Fresh mint, lemon and soda.", price: 350 },
      { name: "Soft Drink", desc: "Regular bottle.", price: 150 }
    ]}
  ]
};
