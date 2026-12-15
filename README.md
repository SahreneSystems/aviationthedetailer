# Aviation EX landing page

Vite + React + TypeScript. Static site, no server.

## Run
    npm install
    npm run dev      # local preview
    npm run build    # output in dist/

## Connect the pieces (copy .env.example to .env)
1. **Google Calendar booking:** Calendar > Create > Appointment schedule. Open the booking page > Share >
   Website embed > "Booking page" option. Copy only the iframe `src` into `VITE_GCAL_EMBED_URL`.
   Put the plain booking link in `VITE_GCAL_BOOKING_URL`. Free personal accounts get one booking page.
   Create one appointment type called "Assessment"; the site passes the chosen service as text to copy into notes.
2. **Photos from clients:** create a Tally form with a file upload, put its link in `VITE_PHOTO_FORM_URL`.
3. **Google reviews:** create a free Featurable widget for your Google Business Profile and put its ID in
   `VITE_FEATURABLE_ID`. The section stays hidden until set. Check Featurable's current free limits and terms.
4. Add your email, Instagram and service area.

## Publish (free)
Cloudflare Pages or Netlify: connect the Git repo, build command `npm run build`, output `dist`,
and add the same variables as environment variables in the host's settings.
Vite bakes the values into the build, so redeploy after changing them.
Buy a domain and point it at the host. Then add the live URL to your Google Business Profile.

## Before launch
- Confirm you own or may use the three photos. The plane photo shows an airline's livery; use your own work.
- Replace the photos with your own before and after shots as soon as you have them (`public/images/`).
- Verify a Google Business Profile: it matters more for local ranking than this site.
- Check what aircraft dent work you may legally do before listing it (the site offers dent removal for cars only).
