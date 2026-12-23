# Content notes for partner review

Text for practice pages and bios was copied word for word from mc2b.com on Sept. 26, 2026, with the small fixes listed below. Photos currently load from Squarespace's image server; download them into `public/people/` before Squarespace is cancelled.

## Fixes made while copying (please confirm)
- Kendra Brown: education read “S.J., Quinney College of Law”; changed to “J.D., S.J. Quinney College of Law.”
- Alan Bradshaw: client list read “United States Sports Specialty Association”; changed to “United States Specialty Sports Association” to match his bio text and the Insurance page.
- Brent Manning: “Bears’ Ears” changed to “Bears Ears”; “Watkiss-Southerland Inn” changed to “Watkiss-Sutherland Inn.”
- Government Defense page: “Title XI” changed to “Title IX.”
- Taylor Kordsiemon: “Manning Curtis Bradshaw Bednar” (missing &) fixed; “Healhcare” typo fixed.
- Christian Michalik: “Political Schience” and “United State District Court” typos fixed; “University of Illinois-Chicago” written as “University of Illinois Chicago.”
- Austin Sabin: “J. Rueben Clark” and “Marriot School” typos fixed.
- “Professional Affiliations and Activites” heading typo fixed (Brett Gilmore).
- Date ranges use en dashes (2008–2027) and case names are italicized.

## Done since the first pass
- Steven Bednar: all 52 seminar papers and 120 presentations are now on his bio, tucked into collapsible “show all” sections so the page stays readable.
- Carson M. Fuller’s old page (/carson-fuller) now redirects to the People page instead of showing “not found.”
- News: added “Trevor J. Lee joins MCBB as a partner” (Aug. 1, 2026).
- Headshots: `scripts/import-headshots.sh` copies every photo from Squarespace into the site itself. Run it once on a Mac (see the top of the script), then commit and push.

## Needs a decision
- Headshots (Nov. 11, 2026): every photo except Trevor’s was replaced with the newer version now on mc2b.com (downloaded Nov. 11; originals kept in `photos/mc2b-current/` on Trevor’s Mac, not in Git). All were cropped to the same 4:5 frame (640 × 800) with the eyes at the same height, and the face brightness was matched across everyone, so faces look the same in black and white. Trevor kept his own new headshot, lightened to match. The mc2b.com files are landscape crops, so the faces fill more of the frame than before; wider originals from the photographer would allow a looser crop.
- Christian Michalik: his headshot comes from mc2b.com (added Nov. 11, 2026).
- Confirm Carson Fuller has left the firm.
- Bankruptcy page is new draft copy for the bankruptcy lawyers to rewrite.
- Business Litigation lists all 18 lawyers, because every bio includes business or commercial litigation.
- News: add a few more current items (office move, other hires, results), or hide the page.

## Photos (black-and-white redesign)
All page photos are converted to black and white and stored in `public/images/`. The full-size originals are in the `photos/` folder on Trevor’s Mac, which is not committed to GitHub. Unsplash and Unsplash+ licenses don’t require credit, but the photographers are listed here in case we want to credit them later.

| Page | Photo | Photographer |
|---|---|---|
| Home banner | Fog through a mountain forest | Dejan Zakic |
| About | Layered mountain ridges in mist | Joshua Earle |
| People | Long sandstone wall under a bright sky (Dec. 4, 2026; replaced the granite cliff by Denis Lešák) | Craig Tidball |
| Careers | Mountain peak above a sea of clouds | Ales Krivec |
| Practices | Red rock cliffs and foggy peaks | Dan Hadar |
| Contact (and home “Contact us” band) | Wasatch Range over Salt Lake | Nic Y-C |
| News | Sun through fog over a pine forest | Ales Krivec |
| Practices overview | Curved white façade | Mika Ruusunen |
| Business Litigation | Stacked stairways | Declan Sun |
| Government Defense | Concrete civic building seen from below | Osman Rana |
| Labor & Employment | Tall tower with rows of windows | Joshua Earle |
| Insurance Coverage | Curved dark building | Akira Hojo |
| Intellectual Property | Dark glass panels with streaks of light (the patent drawing, U.S. Patent No. 1,424,428, J. G. Vincent, 1922, public domain, appears as a figure in the page text) | Getty Images (Unsplash+) |
| Real Estate & Construction | Concrete beam grid from below | Ahmed (Unsplash) |
| Bankruptcy & Restructuring | Angular concrete corner with cut-outs | Wang Binghua |
| Appellate | Looking up between towers | Adrian Cuj |
| Utah Local Counsel | Two stone-clad towers with tall dark windows | Supplied by Trevor (photographer not recorded) |

Spares in `photos/` if we want to swap: dark snow peaks (Sylwia Bartyzel, the first home banner), bare winter branches (Markus Spiske), redwoods from below (Curated Lifestyle), snow peak (Guillaume Issaly), relief-map and topography abstracts (Planet Volumes, Nick Amo), river delta aerial (Zongnan Bao), and an x-ray pen with blueprints (Alex Shuper).
Lighter photos (Dec. 4, 2026): the Home, About, Careers, Contact, News, and Practices banners were lightened (shadows lifted) so the site feels less dark; the white text and dark shading over them are unchanged.
To swap a photo, ask Claude, or replace the file in `public/images/` with a black-and-white JPG of the same name.
- Sara Blamires (added Nov. 11, 2026): bio copied word for word from mc2b.com. Her photo is a temporary one from her LinkedIn profile (mc2b.com has only a stock gavel image). Replace `public/people/sara-blamires.jpg` with her firm headshot before launch.

## Katrina's review (Dec. 4, 2026), changes made Dec. 14
- Lawyers' practice areas under their name on each bio now link to the matching practice page.
- Home page intro and About page intro lines run wider instead of wrapping early.
- Practice-page sidebar now scrolls with the page instead of staying fixed with its own scroll bar.
- News: removed items older than 2023 except the Braun verdict; added Sara Blamires's arrival (Sept. 15, 2026). Still needed: announcements for other recent hires (start dates from Katrina).
- Out-of-office photos: add `outsidePhotos:` to a bio's front matter (files in `public/outside/`). They show as a row under that bio and in the Careers gallery, in black and white with color on hover. Location data is stripped from the photos.
- LeGrand R. Curtis added as Founding Partner, Emeritus (card only, no bio page, matching mc2b.com).
- Kept as is by Trevor's decision: the logo and colors. Client list on About still needs the partners.

- Careers: the “Life outside the office” gallery is hidden (Dec. 21, 2026) until more lawyers send out-of-office photos, so it isn’t just Trevor. Turn it back on by setting `SHOW_OUTSIDE = true` in `src/pages/careers.astro`. Photos stay in `public/outside/` and in each bio’s `outsidePhotos`; Trevor’s bio still shows his.

## Bio practice tags (standing rule, Trevor, Dec. 21, 2026)

- A lawyer's bio may list practice areas that aren't one of the firm's ten practices (for example Healthcare Law, Tax Law and Litigation). Tags that match one of the ten names link to that practice page; any other tag shows as plain text.
- Use the official practice name for tags that mean the same thing (Business Litigation, not Commercial Litigation; Appellate, not Appeals).
- If an extra area grows big enough, the firm may add it as a practice page later. Until then, don't add practice pages for it.

## Practice pages rewritten (Trevor, Dec. 22, 2026)

- Real Estate & Construction, Appellate, and Insurance Coverage have new text from “2026-12-21 - Practice Page Drafts.docx” (OneDrive, MCBB Website/Copy).
- ERISA Litigation is its own page (`/practices/erisa-litigation/`), linked from Labor & Employment and Insurance Coverage. Matt Church is deciding whether to keep it. If he doesn’t: delete it from `practices.ts` and `images.ts`, remove those two links, and point `/erisa-litigation` in `public/_redirects` back to his bio.
- The filing deadlines on the Real Estate & Construction and Appellate pages need a check whenever the rules or statutes change.
