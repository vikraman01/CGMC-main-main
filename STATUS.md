# Website QA Status

**Repository:** `vikraman01/CGMC-main-main`  
**Branch:** `main`  
**Last updated:** 19 December 2026

This file is the handover record for continuing bug fixes. Update it after each audit so the next pass can resume from the outstanding items instead of repeating completed work.

## Current state

The homepage source audit has been completed and the confirmed homepage issues below have been fixed in the latest commits.

### Homepage fixes completed

- Removed an empty feature row that was creating unnecessary vertical whitespace below the About College section.
- Removed a duplicate moving announcement. The contact-information announcement now stays visible and does not slide off the viewport.
- Replaced obsolete `<marquee>` notices and invalid paragraph/list nesting with ordinary, accessible notice lists.
- Updated the homepage OPD notice to **19 December 2026**, matching the date shown on `opd-duty-roster.html`.
- Removed expired October 2026 course-start notices and replaced them with a link to the college contact page for current information.
- Reworked the notice board into a responsive desktop/tablet/mobile grid.
- Added descriptive carousel image text and accessible labels to the carousel controls.
- Added `aria-controls` to the mobile navigation toggle.
- Removed unused AOS/Splide stylesheets and duplicate icon-font requests from the homepage.
- Made the footer email and address actionable, removed the placeholder developer URL, and balanced the footer into three columns.

### Homepage verification

The following static source checks passed after the homepage changes:

| Check | Result |
|---|---|
| Missing local homepage references | 0 |
| Duplicate HTML IDs | 0 |
| Broken in-page anchor targets | 0 |
| Viewport meta tags | 1 |
| Bootstrap JavaScript bundles | 1 (Bootstrap 5.2.3) |
| Legacy `<marquee>` elements | 0 |
| Empty About/feature row | Removed |
| Expired notice dates | 0 |
| Empty footer grid column | Removed |
| Missing local CSS background assets | 0 |

These are source-code checks. They do **not** replace live browser testing.

## Earlier fixes already in the repository

- Consolidated legacy Bootstrap JavaScript and CSS imports on older pages to Bootstrap 5.2.3.
- Fixed broken department slider references by using the available college banner image as a temporary fallback.
- Fixed the missing academic-calendar and batch-page image references.
- Repaired empty or malformed staff-photo paths in Community Medicine and Emergency Medicine.
- Replaced unavailable staff photographs with neutral placeholders rather than showing broken-image icons.
- Removed the missing `notice.png` CSS background dependency.
- Fixed the duplicate `genre-1` ID on `principal.html`.
- Corrected the homepage title/notice links and footer contact actions.
- Added `package.json` dependencies for the local staff-management helper.
- Hardened `server.js` with file-size/type checks, unique upload names, a department-page allowlist, safer text insertion, and localhost-only binding.

## Outstanding work — continue in this order

### 1. Live browser testing — high priority

Perform manual testing at approximately 360px, 390px, 768px, 1024px, and 1440px widths.

- [ ] Homepage header and banner sizing.
- [ ] Mobile navigation open/close and all dropdown links.
- [ ] Hero carousel next/previous controls and automatic slide behaviour.
- [ ] Announcement bar and Notice Board layout at phone, tablet, and desktop widths.
- [ ] About College text and the Dean / Medical Superintendent / Vice Principal cards.
- [ ] Homepage footer buttons, copyright text, and Instagram/Facebook links.
- [ ] Verify no horizontal overflow, clipped text, overlapping cards, or excessive blank space.
- [ ] Test the same critical components on representative department pages.

### 2. Replace temporary or unavailable images — high priority

Do not guess or substitute one person's photograph for another. Use the correct original image when it is supplied or otherwise verified.

- [ ] **Academic Calendar:** `academic_calender.html` currently displays an availability notice because the original calendar image is absent.
- [ ] **Batch Names:** `batchesname.html` uses an available hospital image as a temporary banner; replace it with the intended batch-names artwork.
- [ ] **Staff photographs:** placeholders remain on pages including `medicine.html`, `pmr.html`, `radiology.html`, and `urology.html`. Restore the appropriate verified photos when available.
- [ ] **Department banners:** several pages now use `assets/images/slider/cgmcnew.png` as a fallback. Replace it with a department-appropriate banner if the original department image can be obtained.

### 3. Verify external links and embedded content

- [ ] Test the college Instagram and Facebook links from the shared footer.
- [ ] Verify the Google Feedback form URL and its access permissions.
- [ ] Verify the Instagram Reel embed on `events.html` on both desktop and mobile.
- [ ] Check the NMC/AEBAS, anti-ragging, and other external links.
- [ ] Check that the map and email links in the footer open correctly.

### 4. Staff Manager limitations

- `admin_staff.html` is a static page on GitHub Pages; the form cannot save staff changes on GitHub Pages by itself.
- The companion `server.js` is a local Node.js helper and is bound to `127.0.0.1`.
- The current department allowlist in `server.js` enables only Physiology and Psychiatry.
- [ ] Decide whether the staff manager should remain a local-only helper or be moved to a properly hosted, authenticated backend.
- [ ] If local-only use continues, document installation and startup steps and extend the department allowlist only when each page is confirmed compatible.

### 5. Content and accessibility review

- [ ] Verify current OPD roster names, units, rooms, and dates against the approved source roster before publishing each update.
- [ ] Remove or refresh announcements when their dates have passed.
- [ ] Check spelling, official department names, staff designations, and contact information with the college office.
- [ ] Continue reviewing image alt text, heading hierarchy, keyboard navigation, and contrast across all pages.
- [ ] Run an HTML/CSS validation pass and consider adding automated link/asset checks to GitHub Actions.

## Suggested next-session workflow

1. Check the latest GitHub Actions run for the current `main` commit.
2. Test the homepage at phone, tablet, and desktop widths before making further design changes.
3. Fix only defects that can be reproduced; record the affected page and viewport.
4. Re-run the local-link, image, duplicate-ID, and responsive checks after each batch of edits.
5. Update this file with the fix, affected files, verification result, and any new outstanding items.

## Deployment note

GitHub Pages deployment status must be checked against the latest commit in the Actions tab before assuming that a change is live. A successful source commit alone does not prove that the published site has updated.
