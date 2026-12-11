# How to add a new restaurant (about 30 minutes, free)

Everything happens on your phone. You need: the restaurant's menu and prices, a phone number to show,
what reward to give, and (if they have one) their Google review link.

Each restaurant gets 3 things:
1. **Its own Google Sheet** (keeps its customers private)
2. **Its own web page**, e.g. `menus-pk.github.io/karachi-grill-house/` (you make it with a simple form, no code)
3. **4 QR codes**: Menu, Rate your meal, Owner page, Staff page

> Tip: Google's Apps Script screens don't work in the Sheets app. Open sheets.google.com in Chrome
> and tap ⋮ → **Desktop site**.

---

## ONE TIME ONLY: make a clean template sheet (5 minutes)

You do this once. After that, every restaurant is just a copy of it.

1. Open your **Shahi Dastarkhwan Customers** sheet.
2. Tap **File → Make a copy**. Name it **TEMPLATE Menus-PK**. Untick "Share it with the same people". Tap **Make a copy**.
3. In the new copy, on the **Customers** tab: select row 2 down to the last row (tap the row numbers) → **Delete rows**.
   Keep row 1 (the headings).
4. If there is a **Feedback** tab: press on the tab name → **Delete**.
5. Done. Never put real customers in the template.

---

## FOR EACH NEW RESTAURANT

### Part A. The Google Sheet (10 minutes)

1. Open **TEMPLATE Menus-PK** → **File → Make a copy**.
   Name it after the restaurant, e.g. **Karachi Grill House Customers**. Tap **Make a copy**.
2. In the copy: **Extensions → Apps Script**.
3. Near the top, type the PINs between the quote marks:
   - `var OWNER_PIN = "kgh2026";` (at least 6 letters/numbers, for the owner)
   - `var STAFF_PIN = "4321";` (at least 4, for the cashier/waiters; or leave `""`)
   Tap the **Save** icon.
4. Tap **Deploy → New deployment**. Tap the gear next to "Select type" → **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone** ← important
   Tap **Deploy**.
5. Google asks for permission: **Authorize access** → your account → **Advanced** →
   **Go to … (unsafe)** → **Allow**. (Normal for your own script.)
6. **Copy the Web app URL** (it ends with `/exec`). You'll paste it in Part B.

### Part B. Fill in the form (10 minutes)

Open **https://menus-pk.github.io/new.html** (bookmark it).

1. **Restaurant details**: name, short line, address, phone number. The web name and code letters fill in by themselves.
2. **Colours**: tap a style.
3. **Sign-up reward**: what new customers get. **Paste the Google Sheet link** from Part A.
4. **Google reviews**: paste the owner's review link (they get it from Google Business Profile → *Ask for reviews*).
   No link yet? Leave it empty and add it later.
5. **Reminders and bring a friend**: birthday treat and the bring-a-friend reward.
6. **Menu**: add sections and dishes.
   Fast way: open *"Fast way: paste a whole menu as text"* and paste lines like `Chicken Karahi 1450`.
   A line with no price starts a new section (e.g. `BBQ`).
   Photos (optional): paste a photo link under a dish. Use the restaurant's own photos or free ones (e.g. Unsplash), never another brand's.
   The menu has no ordering: diners look, then order from the waiter.
   Want the menu to look like the restaurant's own brand (font, layout, tab style)? Ask Claude to add a "style" for it.
   The form keeps that style when you edit the restaurant later.
7. Tap the **Preview** buttons to check the menu, rating, owner and staff pages.

Your answers stay saved on your phone, so you can stop and continue later.

### Part C. Put it online (2 minutes)

At the bottom of the form, under **Put it online**:
1. Tap **Copy settings**.
2. Tap **Open GitHub**. The file name is already filled in. If the big box is empty, tap in it and **Paste**.
   Tap **Commit changes…** → **Commit changes**.
3. Wait **2 minutes**, then open the link shown (e.g. `menus-pk.github.io/karachi-grill-house/`).

### Part D. QR codes (5 minutes)

In the form, tap **Get the 4 QR codes** (or open `menus-pk.github.io/<web-name>/qr.html`).
Tap **Download** under each one and print.

| QR | Where it goes |
|---|---|
| 🍽 Menu | every table |
| ⭐ Rate your meal | bill folder or counter |
| 🔒 Owner page | give to the owner only |
| 🎟 Staff: redeem codes | give to the cashier only |

### Part E. Hand over and test (5 minutes)

1. In the restaurant's sheet tap **Share**, add the owner's email as **Viewer**.
2. Tell the owner their **owner PIN**; tell the cashier the **staff PIN**.
3. Test: scan the menu QR, sign up with your own number, check a new row appears in the sheet.
   Then open the staff page and check your code.

---

## Change a menu, price or reward later

1. Open **https://menus-pk.github.io/new.html**.
2. Tap **Change a restaurant that is already online**, type its web name (e.g. `karachi-grill-house`), tap **Load**.
3. Make the changes, tap **Copy settings**, then **Open GitHub**.
4. On GitHub: tap in the big box, **select all**, delete, **paste**. **Commit changes**.
5. Live in about 2 minutes.

To start a different restaurant afterwards: same box → **Clear the form**.

---

## Showing it to a restaurant (pitch)

Use the sample with fake customers, nothing is saved:
- Menu: https://menus-pk.github.io/shahi-dastarkhwan/
- Rate your meal: https://menus-pk.github.io/shahi-dastarkhwan/?review=1
- Owner page: https://menus-pk.github.io/shahi-dastarkhwan/owner.html?demo=1
- Staff page: https://menus-pk.github.io/shahi-dastarkhwan/redeem.html?demo=1

You can also fill in the form with *their* name and menu and tap **Preview**: they see their own restaurant in a minute.

---

## If something goes wrong

| Problem | Fix |
|---|---|
| Page says "this page doesn't exist" | Wait a few minutes more. Check the web name is spelled the same. |
| Sign-up doesn't save to the sheet | The sheet link must end with `/exec`, and "Who has access" must be **Anyone**. |
| Yellow "Demo mode" on the owner/staff page | The Google Sheet link in the form is empty. Add it (Change a restaurant → Load). |
| Forgot a PIN | Open that sheet → Extensions → Apps Script, read or change it, Save, then Deploy → Manage deployments → pencil → New version → Deploy. |
| Old menu still showing | Phones keep pages for ~10 minutes. Wait, or add `?v=2` to the link. |

## How it works (for Claude or a helper)

- Each restaurant folder holds **only** `config.js`. The shared pages live in `app/`
  (`menu.html`, `owner.html`, `redeem.html`, `qr.html`). `404.html` shows the right shared page at the
  restaurant's address, so a fix in `app/` reaches every restaurant at once.
- `new.html` builds `config.js`. `app/config.js` is only for the form's Preview (demo mode, never touches a sheet).
- Google Sheet script and columns: `backend/rewards-apps-script.gs`, `backend/SETUP.md`.
