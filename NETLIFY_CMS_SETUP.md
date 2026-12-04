# Deploying Alkos Media to GitHub + Netlify with Built-In CMS

Your website is structured so **all text, services, portfolio websites, testimonials, FAQs, links, and uploaded images** are stored in `/content/*.json` and `/assets/uploads/`, and hydrated automatically across every page.

You have **two ways** to edit the website and upload images without touching code:

---

## Option 1: Official Netlify + GitHub CMS (`/admin/`) — Recommended

1. **Push this folder (`alkos-media`) to a GitHub repository.**
2. **Connect the repository to Netlify:**
   - Log in to [Netlify](https://app.netlify.com/) → **Add new site → Import an existing project → GitHub**.
   - Build command: leave blank (or `echo "Ready"`), Publish directory: `.` (root).
3. **Enable Netlify Identity & Git Gateway:**
   - In Netlify Site Settings → **Integrations / Identity → Enable Identity**.
   - Under **Registration preferences**, choose **Invite only** (so only you can edit!).
   - Under **Services → Git Gateway**, click **Enable Git Gateway**.
   - Go to the **Identity** tab → **Invite users** → invite your own email and accept the invite.
4. **Edit Anytime at `https://your-site.netlify.app/admin/`:**
   - Log in with your Netlify Identity email/password.
   - Upload new images directly to `assets/uploads/` via the image picker.
   - Edit headlines, services, portfolio showcases, testimonials, FAQs, or Instagram/Google Maps links.
   - Click **Publish** → Netlify CMS automatically commits the changes to GitHub and rebuilds your live site in ~15 seconds.

---

## Option 2: Direct GitHub Visual Quick-Editor (`/admin/studio.html`)

If you prefer not to configure Netlify Identity, open `/admin/studio.html` on your deployed site (or locally):
- **Live Preview Mode:** Test copy edits and uploaded image previews right in your browser.
- **Direct GitHub Push Mode:** Enter a GitHub Fine-Grained Personal Access Token (with `Contents: Read & Write` permission for your repo), edit text or upload images, and click **Publish Directly to GitHub** — Netlify will auto-deploy the commit.

---

## Built-In Contact Forms (Netlify Forms)

All audit & contact forms include `data-netlify="true"`, so form submissions on Netlify automatically appear in your Netlify Dashboard under **Forms** (with optional email/Slack notifications) without needing any backend server.

---

## Admin Login (username + password)

The admin area lives only at `/admin/` (Decap CMS) and `/admin/studio.html` (Visual Quick-Editor). It is **not linked anywhere on the public site** and is protected by a server-side login (Netlify Edge Function in `netlify/edge-functions/admin-auth.js`).

1. In Netlify → **Site configuration → Environment variables**, add:
   - `ADMIN_USERNAME` = your chosen username
   - `ADMIN_PASSWORD` = a long, strong password
2. Redeploy. Visiting `/admin/` now shows a browser login prompt.
3. If the variables are missing, the admin stays locked (it never opens unprotected).

Decap CMS (Git Gateway) will additionally ask for the Netlify Identity login (invite-only) the first time you publish — this is a second layer of protection.
