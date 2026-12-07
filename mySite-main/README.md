# Link-in-bio page

Open `index.html` in a browser to preview. Edit **only `config.js`** to change content.
Put your photo and product images in `assets/` and point `photo` / `image` at them.

## What this does
Profile, social icons, link buttons, optional YouTube embed, product cards with Buy buttons,
1:1 booking card, email signup, testimonials, share button, click tracking hook.

## What it does NOT do (Pillar does)
- Take payments: Buy buttons link out to Stripe Payment Links / Gumroad / Lemon Squeezy.
- Deliver files after purchase: your payment provider must do that.
- Store emails: the form posts to your email provider (Kit, MailerLite, Mailchimp, Beehiiv).
- Host itself: upload the folder to Netlify, Vercel, Cloudflare Pages or GitHub Pages (all free).

## Going live (Netlify, ~5 minutes)
1. Go to app.netlify.com/drop and drag this whole folder in.
2. You get a URL like `something.netlify.app`. Optional: add your own domain in Site settings.
3. Put that URL in your Instagram bio.

## Admin panel (hidden)
The editor lives at **/studio-8u9bj4md/** (e.g. `yoursite.netlify.app/studio-8u9bj4md/`).
It is not linked anywhere and tells search engines not to index it.
The real protection is the login, though: only GitHub accounts with access to the repo can save.

**To remove it:** delete the `studio-8u9bj4md` folder. Nothing else depends on it.
**To rename it:** rename the folder. Nothing else needs to change.

### One-time setup per client
1. Put this folder in a GitHub repo (private is fine).
2. In `studio-8u9bj4md/config.yml`, set `repo: OWNER/REPO`.
3. Connect the repo to Netlify (Add new site > Import from Git). Every save in the editor republishes the site.
4. Login, pick one:
   - **DecapBridge** (easiest): sign up at decapbridge.com, add the site, and paste the `base_url` it gives you into config.yml. Invite the client by email; they don't need a GitHub account.
   - **GitHub OAuth app**: the client needs a GitHub account added as a collaborator on the repo.

### Test it on your own computer
In this folder, run `npx decap-server` in one terminal and `npx serve` in another,
then open `http://localhost:3000/studio-8u9bj4md/`. Changes are written straight to `config.js`.
