# Connect the reward form to your Google Sheet (free, about 10 minutes)

Do this **once for each restaurant**. Each restaurant gets its own Google Sheet, so its customer list stays private.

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
| Column | Filled by | Used for |
|---|---|---|
| Signed Up, Restaurant, Name, WhatsApp, Email, Birth Day, Birth Month, Consent | the form | everything |
| Reward Code, Reward, Code Expires, Code Status | the form (status starts as ISSUED) | step 6: waiter checks and redeems codes |
| Redeemed At, Visits, Last Visit | step 6 | 7-day "we miss you" reminders |
| Last Reminder | step 5 | stops double messages |
| Referral Code, Referred By | step 7 (Referred By already works with `?ref=CODE` links) | bring-a-friend |
| Review Clicked | step 4 | Google review prompt |
| Notes | you | anything |

Tip: to let the restaurant owner see their customers, click **Share** in the sheet and add their email as **Viewer**.
Please don't rename or reorder the headings; the later steps rely on them.
