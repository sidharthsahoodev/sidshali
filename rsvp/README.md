# RSVP → Google Sheet

Every RSVP from the website is added as a new row in a Google Sheet you own. It's free and doesn't pause when nobody's using it. Anyone you share the sheet with can see the responses.

## One-time setup (about 5 minutes)

1. Create a new Google Sheet, e.g. **"Sidharth & Vaishali – RSVPs"**.
2. In the sheet: **Extensions → Apps Script**.
3. Delete whatever is in `Code.gs` and paste in everything from [`Code.gs`](Code.gs) in this folder. Click **Save**.
4. Optional check: choose `testInsert` in the function dropdown and click **Run**. Google will ask for permission. Allow it. Then delete the test row it adds to the sheet.
5. Click **Deploy → New deployment**:
   - Type (gear icon): **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy** and allow access if asked.
6. Copy the **Web app URL**. It looks like `https://script.google.com/macros/s/AKfy…/exec`.
7. In `index.html`, find `CONFIG` near the bottom and paste it in:

   ```js
   rsvpEndpoint: "https://script.google.com/macros/s/AKfy…/exec",
   ```

## What the sheet looks like

| Submitted at | Name | Side | Response | Message & blessings |
|---|---|---|---|---|
| 26/11/2026 20:14 | Ravi Kumar | Bride's side (Vaishali) | We'll be there, with family | Many congratulations! |

## Notes

- **If you change `Code.gs` later**, go to **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**. That keeps the same URL. If you choose *New deployment* instead, you'll get a new URL and must update `index.html`.
- If a guest submits twice, you'll see two rows. Their latest row is their current answer.
- "Anyone" access only means anyone can *send* an RSVP. Nobody can read the sheet unless you share it with them.
