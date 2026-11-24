# KK Interiors & Designs — Owner's Website Guide
### *A Simple, Everyday Handbook for Managing Inquiries, Projects, Reviews, Studio Info, Videos, Packages & Settings*

Welcome to your studio website management system for **`https://kkinterior.co`**. You do **not** need any coding knowledge, database skills, or technical background to use this dashboard.

---

## 1. How to Log In

1. Open your web browser (Safari, Chrome, or Edge).
2. Go to your website address and add `/admin` at the end:
   ```text
   https://kkinterior.co/admin
   ```
   *(On a local preview server, open `/admin` on the preview address).*
3. Enter your registered administrator email address (for example, `owner@kkinterior.co`) and your password.
4. Click **"Sign In to Dashboard"**.

> **Forgot your password?** Click **"Forgot password?"** on the login screen, enter your administrator email, and follow the recovery link sent to your inbox.
>
> **Demo mode note:** When testing before cloud database keys are added, an **"Auto-fill Demo Credentials"** helper appears under the login form so you can preview every feature safely.

---

## 2. How to View & Respond to Customer Enquiries

Whenever a prospective client submits the contact form on your public website, their enquiry appears inside the **Enquiries** tab (an amber counter shows unread `"New"` enquiries):

1. Open **Enquiries**, search by name, city, phone, or email, or filter by stage (*All*, *New*, *Contacted*, *Meeting Scheduled*, *In Progress*, *Completed*, *Not Proceeding*).
2. Click an enquiry to view full details, update its **Status**, add **Private Studio Notes** (visible only to you), or reach the client directly using the **WhatsApp**, **Call**, or **Email** buttons.

---

## 3. How to Manage Past Projects (Before/After, Gallery, Video & Copy)

1. Open the **Projects** tab and click **"+ Add New Project"** (or click **Edit** on an existing project).
2. Fill in the architectural fields:
   - **Title**, **Category**, **Location**, **Completion Year**, **Completion Date**, and **Spatial Area**.
   - **Short Overview** (1–2 sentences shown at the top of the project dossier), **Tagline**, **Detailed Description**, **Concept & Inspiration**, **Signature Materials**, and **Key Design Features** (one item per line).
3. **Optional AI-Assisted Description Workflow:** Enter your factual studio notes (materials used, spatial problem solved, room scope) and click **"Generate Description"** if `VITE_AI_DESCRIPTION_ENDPOINT` is configured. Otherwise, the portal clearly indicates **Manual Editing Mode** so you can draft your copy directly.
4. **Media Uploads:**
   - Upload a **Hero Photograph**, optional **Before & After Photos**, a **Multi-Photo Gallery** (with captions), and an optional **Project Video** (MP4/WebM upload or hosted URL).
5. Tick **"Publish on Public Website Immediately"** (or leave unticked to save as a draft), then click **"Save Project"**. Every published project automatically gets a shareable link (`/projects/project-name`).

---

## 4. How to Manage Client Reviews & Testimonials

1. Open the **Reviews** tab and click **"+ Add Verified Review"**.
2. Enter the **Client Name**, **Location**, **Review Date**, **Project Type**, **Star Rating (1–5)**, and **Review Statement**.
3. Optionally link the review to an existing portfolio project and upload a client portrait **only** if you tick the checkbox confirming client photo permission.
4. **Important Authenticity Rule:** Keep sample or template drafts marked **"Mark as private sample/template"** — they will never appear publicly. Untick that option and tick **"Publish verified review on public website"** only for genuine client feedback.

---

## 5. How to Edit Studio Information & Material Library ("What We Use")

Open the **Studio** tab:
- **About Studio & Philosophy:** Edit your public headline, studio overview, design philosophy, client requirements approach, and commitment statement.
- **Optional "Why Work With Us" Pillars:** Toggle this section **On/Off** anytime and edit your pillar cards.
- **What We Use — Materials & Finishes:** Click **"+ Add Material"** or edit any swatch card (image upload, category, finish, tactile description, architectural role, and pairing notes).

---

## 6. How to Edit Services & Pricing Hints ("What We Provide")

1. Open the **Services** tab.
2. Add or edit any discipline’s number, title, tagline, optional starting scope/fee label, description, key deliverables, and photograph.
3. Use **Visible / Hidden** to show or pause a service, and the arrow controls to reorder.

---

## 7. How to Add Before/After & Walkthrough Videos

1. Open the **Videos** tab and click **"+ Add Transition Video"**.
2. Choose the category (*Before & After*, *Room Transformation*, *Site Walkthrough*, *Material Showcase*) and aspect format (*9:16 Vertical Reel*, *16:9 Landscape*, or *1:1 Square*).
3. Upload an MP4/WebM file (up to 50MB in Supabase Storage) or paste a YouTube, Vimeo, or hosted MP4 link, add a cover thumbnail image, and toggle **Publish**.

---

## 8. How to Manage Silver, Gold & Platinum Packages

1. Open the **Packages** tab.
2. Each tier (**Silver**, **Gold**, **Platinum**) has its own card where you can edit the name, subtitle, description, deliverables list (add, edit, reorder, remove), optional pricing visibility toggle, and **Published vs. Awaiting Confirmation** status.
   - **Silver** currently shows your confirmed initial deliverables (*Concept design*, *Space / area planning*, *Basic layout*).
   - **Gold** and **Platinum** safely display *"Package details to be announced."* until you finalize and publish their deliverables.

---

## 9. How to Update Website Settings, Social Links & SEO

Open **Settings** to update:
- **Telephone Number**, **WhatsApp Business Number**, **Inquiries Email**, **Studio Address**, and **Business Hours**.
- **Social Channels:** Instagram, Pinterest, Facebook, YouTube, and an optional custom platform link (shown in your Footer and About Studio section once filled).
- **Canonical Domain & SEO:** Default canonical domain is set to `https://kkinterior.co` along with editable Homepage SEO Title and Meta Description.
