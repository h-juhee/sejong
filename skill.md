# Skill Notes

## 2026-07-01

- Created the initial HTML/CSS/JavaScript website scaffold.
- Connected `reset.css`, `common.css`, and `common.js` from `index.html`.
- Added base sections: header, hero, about, services, contact, and footer.
- Added common reset styles, responsive layout styles, and current-year JavaScript.

## 2026-07-01

- Rebuilt `index.html` as a dental clinic wireframe with sections in this order: 진료 철학, 의료진 안내, 주력진료, 진료과목, 임상케이스, 장비소개, 오시는길/진료안내.
- Added semantic HTML and local SEO structure using `Dentist`, `Person`, `MedicalProcedure`, `PostalAddress`, `GeoCoordinates`, and opening-hours microdata.
- Added placeholder geo meta tags for region, placename, latitude, and longitude.
- Added JSON-LD `Dentist` structured data with placeholder address, geo coordinates, specialties, and opening hours.
- Simplified `common.css` to wireframe-level layout styles without final visual design.

## 2026-07-01

- Reworked the page structure to follow the provided hospital homepage reference: hero, philosophy, doctors, signature care, departments, care system banner, equipment, clinical cases, clinic tour, location, and footer.
- Kept the requested core content order visible in navigation and page flow: 진료 철학, 의료진 안내, 주력진료, 진료과목, 임상케이스, 장비소개, 오시는길/진료안내.
- Added `main.js` for page-specific tab and equipment interactions.
- Kept global header/footer behavior in `common.js`, including current-year rendering, header scroll state, and nav active state.
- Updated `common.css` to a reference-inspired wireframe layout without final visual design assets.
- Reordered the required content flow so clinical cases appear before equipment, matching the requested section order.

## 2026-07-01

- Added Swiper CDN CSS/JS links and rebuilt the main hero visual as a Swiper slider scaffold for future photo or video slides.
- Added `main.js` Swiper initialization for the hero visual with loop, autoplay, pagination, and navigation.
- Added a fixed bottom-right top button in `index.html`, styled it in `common.css`, and handled show/hide plus smooth scroll behavior in `common.js`.
- Rewrote `index.html` with clean Korean text and valid semantic markup after detecting broken text/HTML output.

## 2026-07-01

- Replaced placeholder copy with the provided clinic details for 연세바로교정치과 세종.
- Preserved the requested page order: 진료 철학, 의료진 안내, 주력진료, 진료과목, 임상케이스, 장비소개, 오시는길/진료안내.
- Added opening schedule, fax number, opening target date, interior completion date, core treatments, equipment, facility, parking, branding, doctor credentials, and marketing notes.
- Updated local SEO text and JSON-LD to reflect a Sejong orthodontic clinic with 교정과, 소아교정, 투명교정, 인비절라인, 클리피씨 교정, and 턱관절치료.
- Applied a recommended clean professional color direction using deep navy, sky blue, white, and soft mint color blocks while photos/videos are unavailable.

## 2026-07-01

- Added confirmed representative phone number `044-715-7985`.
- Replaced the placeholder address with `세종시 아름동 보듬3로 92, 1동 308, 309호`.
- Updated doctor and hospital promotion points around Yonsei credentials, orthodontic specialist status, growth orthodontics, and Invisalign specialization.
- Expanded the treatment subjects to include 구강검진, 물리치료, 투명교정, 클리피씨 교정, 부분교정, 소아교정, 성장판검사, 치아미백, 레진치료, 잇몸성형, 불소도포, 유치발치, 구강위생교육, and 예방치료.
- Kept the confirmed hours: Monday-Friday 11:00-20:00 and Saturday 09:00-14:30.

## 2026-07-01

- Adjusted `common.css` to better match the provided Yeonse Barun reference layout: compact header, taller full-width hero, large visual placeholders, wider section spacing, centered section headings, tabbed content scale, dark navy signature band, blue equipment band, larger clinic-tour blocks, and map/footer proportions.
- Kept the current content and section order intact while changing typography scale, image block sizes, and spacing ratios.

## 2026-07-01

- Rebuilt the header navigation as a GNB/LNB structure with seven primary groups: 병원소개, 의료진소개, 교정진료, 소아교정, 인비절라인, 턱관절치료, and 진료안내.
- Added hover and keyboard focus dropdown behavior for each LNB in `common.css`.
- Preserved existing page anchors while mapping submenu items to the current one-page sections.

## 2026-07-01

- Strengthened the hero Swiper autoplay settings in `main.js` with automatic sliding, grab cursor, non-pausing autoplay, and clickable custom pagination bullets.
- Updated hero Swiper pagination styling in `common.css` so the bottom-center dots are clearly clickable and match the reference visual.

## 2026-07-01

- Changed the desktop GNB/LNB from individual dropdowns to a full-width mega dropdown style where all LNB columns appear together when the GNB is hovered or focused.
- Added a header background panel and active navy column styling to better match the provided reference screenshot.

## 2026-07-01

- Unified the site color palette around the requested main blue `#07569f` and soft blue `#dff1ff`.
- Removed the previous warm, mint, yellow, black, and unrelated navy variations from core section backgrounds.
- Updated hero slides, color blocks, signature band, equipment band, map placeholder, and footer to use only the main blue family.

## 2026-07-01

- Added a fixed right-side quick menu with 네이버예약, 카카오 상담, and clinic phone number actions.
- Linked the phone action to `tel:044-715-7985`; reservation and Kakao links currently point to the location/contact section until real URLs are provided.
- Styled the quick menu in `common.css` so it follows the user while scrolling and remains usable on mobile.

## 2026-07-01

- Simplified the hero Swiper navigation buttons so only white arrows are visible, removing box, border, and shadow styling.

## 2026-07-01

- Enlarged the main hero visual area to fill the desktop viewport below the header, matching the large reference visual ratio more closely.
- Increased hero headline scale and mobile hero minimum height.

## 2026-07-01

- Reduced the hero visual height from near full viewport to `clamp(620px, 72vh, 760px)` after review showed it was too tall.

## 2026-07-01

- Set the primary GNB link font size to `16px` while leaving LNB text sizing unchanged.

## 2026-07-01

- Reworked the 주력진료 section to match the provided reference layout: a central circular signature element with four treatment cards positioned around it on desktop.
- Added responsive fallback styles so the signature cards stack cleanly on tablet and mobile widths.

## 2026-07-01

- Corrected the 주력진료 desktop layout after review: removed the narrow global container constraint, widened the section to `min(1540px, calc(100% - 96px))`, enlarged the central circle, and pushed the four cards farther toward the corners to match the reference more closely.
- Updated 주력진료 card accents to the reference-style yellow plus buttons and headings while keeping the blue section background.

## 2026-07-01

- Adjusted the desktop header spacing to better match the reference: widened the header inner width, increased header height to `72px`, expanded the gap between GNB items, and reserved fixed visual space for the logo and phone CTA.

## 2026-07-01

- Rebuilt the desktop header alignment as a three-column grid for logo, GNB, and phone CTA so the navigation spacing matches the reference more closely.
- Changed the GNB to seven equal columns with `16px` bold links, keeping each LNB column aligned below its parent menu.

## 2026-07-01

- Refined the GNB spacing behavior so the navigation stays compact by default and expands to the wider reference-style column spacing only on hover/focus.
- Changed default GNB link weight from bold to `400`, with only the hovered/focused menu becoming bold.

## 2026-07-01

- Removed the visible border/outline from the fixed top button while keeping its round blue style.

## 2026-07-01

- Updated LNB submenu link typography to `16px` with a default `400` font weight, using `600` only on direct link hover/focus.

## 2026-07-01

- Added a scroll-triggered reveal animation for the 주력진료 section: the central circle appears first, followed by the four treatment cards in sequence.
- Implemented the trigger in `main.js` with `IntersectionObserver`, with a no-observer fallback and reduced-motion CSS handling.

## 2026-07-01

- Removed the inherited dashed wireframe border from the 주력진료 signature cards.

## 2026-07-01

- Adjusted the global `h2` scale to target roughly `48px` on desktop using `clamp(2.25rem, 2.5vw, 3.2rem)`, while preserving responsive sizing on smaller screens.

## 2026-07-01

- Rebuilt the 병원 둘러보기 section as a centered Swiper carousel with a large active slide and partially visible side slides for future clinic photos.
- Added autoplaying horizontal slide interaction in `main.js` via `data-tour-swiper`, with responsive spacing and pagination.

## 2026-07-01

- Added local required Swiper layout CSS for the 병원 둘러보기 carousel (`display:flex`, non-shrinking slides, transform transition) so slides render horizontally like a banner instead of stacking vertically.
- Enabled `watchSlidesProgress` on the tour Swiper to keep the centered banner interaction stable.

## 2026-07-01

- Fixed the 병원 둘러보기 markup mismatch by replacing the remaining old `tour-strip` HTML with the actual Swiper structure using `data-tour-swiper`.
- Added a local JavaScript fallback carousel for 병원 둘러보기 so it still moves horizontally if the Swiper CDN fails to load.
