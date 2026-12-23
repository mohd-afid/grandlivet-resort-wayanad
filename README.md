# GrandLivet Resort Wayanad

Open `index.html` directly or run `npm ci` and `npm run dev` for a local preview on port 5173.

Run `npm run build` to copy the site into `dist/`. Upload the contents of that directory to a static web host. Run `npm run preview` to check the build on port 4173. The original photo and video folders are excluded from the build.

## Updating the site

- Edit the homepage, contact links and visible offers in `index.html`. Keep the room descriptions, package notes and enquiry links in `site.js` in sync.
- The homepage loops the 12-second drone shot from `common/home-intro.MP4`. The desktop and portrait encodes are in `assets/videos/`, with matching first frames in `assets/images/`. Visitors who prefer reduced motion can start the video manually.
- The ₹5,000 Premium A/C offer is listed separately from the studio villas and suites. The ₹16,000 offer covers one night for two at Thalir Bamboo Loft.
- The form opens a WhatsApp or email draft for the guest to send. The resort confirms availability and pricing. The site does not store guest data or process payments.
- The phone number is +91 82819 68888. The email and postal address come from the [Ministry of Tourism directory](https://nidhi.tourism.gov.in/home/directory?categoryCode=01&pageno=44&stateCode=).
- The site uses locally hosted fonts. Their licenses are in `assets/fonts/`.
