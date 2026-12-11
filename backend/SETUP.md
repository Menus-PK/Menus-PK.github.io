# Connect the reward form to your Google Sheet (free, about 10 minutes)

Do this **once for each restaurant**. Each restaurant gets its own Google Sheet, so its customer list stays private.

> **Quicker way for a new restaurant:** make a copy of a clean template sheet (File → Make a copy) instead of pasting the script,
> then fill in the form at https://menus-pk.github.io/new.html. The full plain guide is in **GUIDE.md**.

## A. Make the sheet
1. Open **sheets.google.com** (sign in with your Google account).
2. Click **Blank spreadsheet** (the big **+**).
3. Click "Untitled spreadsheet" at the top left and name it after the restaurant, e.g. **Shahi Dastarkhwan Customers**.

## B. Add the script
4. In the menu bar click **Extensions → Apps Script**. A new tab opens.
5. In the big code box, select everything (**Ctrl+A**) and delete it.
6. Open this link, select everything, copy it, and paste it into that box:
   https://github.com/menus-pk/menus-pk.github.io/blob/main/backend/rewards-apps-script.gs
   (click the **Copy raw file** button on the right of that page to copy it all).
7. Click the **Save** icon (floppy disk). Rename "Untitled project" to **Menus-PK Rewards** if asked.

## C. Run "setup" once (gives permission)
8. At the top, next to **Debug**, make sure the dropdown says **setup**. Click **Run**.
9. A box says "Authorization required". Click **Review permissions** and pick your Google account.
10. Google shows "Google hasn't verified this app". This is normal for your own script.
    Click **Advanced**, then **Go to Menus-PK Rewards (unsafe)**, then **Allow**.
11. Go back to your sheet tab: a new tab called **Customers** with purple headings is there.

## D. Publish it as a web app
12. Back in Apps Script, click the blue **Deploy** button (top right) → **New deployment**.
13. Click the gear icon next to "Select type" → **Web app**.
14. Fill in:
    - Description: **rewards**
    - Execute as: **Me**
    - Who has access: **Anyone**   ← important, otherwise customers can't sign up
15. Click **Deploy**. Copy the **Web app URL** (it ends with `/exec`).
16. Send that link to Claude in the project chat. Claude puts it into that restaurant's `config.js` (`sheetUrl`) and the form goes live.

**Check it works:** paste the link into a browser. You should see `{"ok":true,"service":"menus-pk rewards"}`.

## Later changes to the script
If the script is ever updated: paste the new code, Save, then **Deploy → Manage deployments →
pencil icon → Version: New version → Deploy**. The link stays the same.

## What the columns mean
| Column | Meaning |
|---|---|
| Date | when the customer signed up |
| Name, WhatsApp, Email | their details (email can be empty) |
| Birthday | day and month, e.g. 5 March |
| Reward Code | the code they show the waiter |
| Valid Until | last day the code can be used |
| Status | "Not used" until the waiter redeems it |

### The "Feedback" tab ("How was your meal?")
Created automatically the first time a diner rates their meal.
| Column | Meaning |
|---|---|
| Date | when they rated |
| Stars | 1 to 5 stars. Rows with 1-3 stars turn **red** so the owner spots unhappy diners |
| Comment | what they wrote (or the words they picked). "(sent to Google)" means they went on to post on Google |
| Name, WhatsApp | empty (anonymous) unless the diner ticked "contact me" |

### Reminder columns (step 4)
Added to the right of the Customers tab automatically. Nothing to type.
| Column | Meaning |
|---|---|
| Visits | how many times the diner opened the menu on different days/meals |
| Last Visit | the last time they opened the menu |
| Birthday Wish Sent | when the owner sent the birthday message |
| Come-Back Msg Sent | when the owner sent the "we miss you" message |

## Turn on reminders (step 4, about 3 minutes)
1. In Apps Script, paste the new code (same as step 6 above) and find the line `var OWNER_PIN = "";` near the top.
2. Type a secret PIN between the quotes, at least 6 letters/numbers, e.g. `var OWNER_PIN = "lahore786";`. Save.
3. **Deploy → Manage deployments → pencil icon → Version: New version → Deploy.**
4. Open the owner page, e.g. https://menus-pk.github.io/shahi-dastarkhwan/owner.html and type the PIN once.
   It shows birthdays this week and diners who haven't come back in 7 days. Tap **Send on WhatsApp** for each.
- Show it to a restaurant without real data: add `?demo=1` to the link.
- Change the messages and the birthday treat in `config.js` → `reminders`.

## Redeem codes + bring a friend (step 5, about 3 minutes)
1. In Apps Script, paste the new code (same as step 6 above). **Type your OWNER_PIN again** at the top (pasting replaces it).
2. Optional: type a separate PIN for waiters in `var STAFF_PIN = "";` (at least 4 letters/numbers). Staff can only check and use codes, not see the reminders list. Leave it empty to use the owner PIN.
3. Save, then **Deploy → Manage deployments → pencil icon → Version: New version → Deploy.**
4. Staff page: e.g. https://menus-pk.github.io/shahi-dastarkhwan/redeem.html. Type the code the diner shows (or just its last 4 letters, or their WhatsApp number) and tap **Check**.
   Green = give the reward, then tap **Give reward**. Red = don't give (already used or expired).
- Show it to a restaurant without real data: add `?demo=1` to the link.
- The friend reward is set in `config.js` → `referral` → `friendReward`.

### Step 5 columns (added to the right automatically)
| Column | Meaning |
|---|---|
| Status | becomes "Used on 11 Dec 2026" when staff give the reward |
| Referred By | the friend who invited this diner, e.g. "Ali Khan (SD-7K3Q)" |
| Friend Rewards Used | how many bring-a-friend rewards this diner has already been given |

A diner earns one friend reward for each invited friend whose own reward code is redeemed by staff on the Redeem page. A friend who only signs up from home does not count.
Giving a reward also counts as a visit.
Tip: to let the restaurant owner see their customers, click **Share** in the sheet and add their email as **Viewer**.
Please don't rename or reorder the headings.
