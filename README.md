# Some Vivahh by GroomFit

A static website for selling Hindu wedding invitation websites, plus a working 3D "book" invite template.

Original text, layout and code-drawn artwork. It follows the *structure* of this kind of service (template page, pricing with add-ons, WhatsApp request flow) but copies no one's content or art.

## Run
No build step. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8080
```

## Make a new invite
Edit `assets/couple.js` (names, events, venues, family, song, optional RSVP endpoint). `invite.html` renders it.

## Before going live
- Set `WHATSAPP_NUMBER` in `index.html`.
- Set `rsvpEndpoint` in `assets/couple.js` to a Google Apps Script web-app URL to store RSVPs in a Sheet (otherwise they save on the guest's device only).
- Replace the code-drawn scenes in `assets/art.js` with commissioned illustrations for a richer look.
