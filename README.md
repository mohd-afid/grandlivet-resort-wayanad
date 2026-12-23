# GrandLivet Resort Wayanad

Open `index.html` directly or run `npm ci` and `npm run dev` for a local preview on port 5173.

Run `npm run build` to copy the site into `dist/`. Upload the contents of that directory to a static web host. Run `npm run preview` to check the build on port 4173.

## Updating the site

- Edit the homepage, contact links and visible offers in `index.html`. Keep the room descriptions, package notes and enquiry links in `site.js` in sync.
- Room photos live in `assets/images/thalir-bamboo-loft/`, `assets/images/premium-studio-villa/` and `assets/images/premium-suite-room/`. Add new photo names without the `.webp` extension to the corresponding room’s `images` list in `site.js`.
- Shared photos, the logo, the favicon and homepage video posters live in `assets/images/common/`.
- The homepage loops the 12-second drone shot from `assets/videos/home-intro.mp4` or `assets/videos/home-intro-mobile.mp4`. Visitors who prefer reduced motion can start the video manually.
- The ₹5,000 Premium A/C offer is listed separately from the studio villas and suites. The ₹16,000 offer covers one night for two at Thalir Bamboo Loft.
- The form opens a WhatsApp or email draft for the guest to send. The resort confirms availability and pricing. The site does not store guest data or process payments.
- The phone number is +91 82819 68888. The email and postal address come from the [Ministry of Tourism directory](https://nidhi.tourism.gov.in/home/directory?categoryCode=01&pageno=44&stateCode=).
- The site uses locally hosted fonts. Their licenses are in `assets/fonts/`.
