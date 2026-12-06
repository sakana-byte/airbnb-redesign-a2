# Spec: Airbnb

## User stories

### Story 1 — View a listing's detail (Priority: P1)

As a visitor, I want to view the property photos, listing information, sleeping arrangements, and price breakdown so that I can decide before continuing to Booking Confirmation.

Why P1: It is the stated purpose of the Listing Detail page ("Let visitors view the property photos, listing information, sleeping arrangements, and price breakdown before continuing to Booking Confirmation").

Acceptance scenarios:

1. Given I am on Home, When I click the first listing card, Then Listing Detail opens at `/listing`.
2. Given I am on Listing Detail, When I click the Airbnb logo, Then I return to `/`.
3. Given I am on Listing Detail, When I click "Reserve", Then Booking Confirmation opens at `/booking-confirmation`.
4. Given I am on Listing Detail, When I click "Show all photos", Then a gallery opens that I can close to return to the listing.
5. Given I am on Listing Detail, When I click Share, Then the listing link is copied; When I click Save, Then the saved state toggles.
6. Given the date fields, When I click them, Then a date picker opens; Given Guests, When I click it, Then a guest-count selector opens; both show the sample values from Figma as the initial display.
7. Given both original and translated text are available, When I click "Show original", Then the text switches between the original and translated versions.
8. Given additional description copy is available, When I click "Show more", Then the description expands.

### Story 2 — Browse weekend stays (Priority: P1)

As a visitor, I want to browse stays I can book this weekend on Home so that I can pick a listing to open.

Why P1: Home is the entry point of the journey and the demo entry to `/listing` is its first listing card.

Acceptance scenarios:

1. Given I am on Home, When I look at the search hero, Then I see the Gradient 01 background, the heading "Start Your Trip with Airbnb", five illustrated categories in the Figma order (All, Homes, Hotels, Experience, Services) with All selected, and one search bar with Where, Check-in, Check-out, Who, and a search button.
2. Given I am on Home, When I use Where, Check-in, Check-out, or Who, Then Where accepts a destination, the date fields let me select dates, Who lets me select a guest count, and Search takes me to the listing section on the same page.
3. Given I am on Home, When I change a category or filter selection, Then the selected style updates and, if matching sample data is available, the matching listings are shown.
4. Given I am on Home, When I click the heart on a listing card and the heart is interactive in the reviewed component, Then it toggles the saved state without opening the listing.

### Story 3 — Booking Confirmation placeholder (Priority: P2)

As a visitor, I want to reach Booking Confirmation from "Reserve" so that I can continue after choosing a listing.

Acceptance scenarios:

1. Given I am on Listing Detail, When I click "Reserve", Then a simple placeholder page opens at `/booking-confirmation`; its content comes later (chosen in chat).

## Edge cases

- The two bedroom cards on Listing Detail display information and have no click action.
- On Home, only the first listing card navigates to `/listing`; the other listing cards are display samples.
- "Show original" switches text only when both original and translated text are available.
- "Show more" expands the description only when additional copy is available.
- The reservation strip scrolls horizontally; the right-edge clipping of the fourth card stays inside its own section.

## Functional requirements

- FR-001: The site MUST serve Home at `/`, Listing Detail at `/listing`, and a simple placeholder Booking Confirmation at `/booking-confirmation`.
- FR-002: Every page MUST use the same header and footer as Home and match Home's basic layout style.
- FR-003: Listing Detail MUST show the title "Kalani's guesthouse TAHAA" with Share and Save controls (Korean action labels preserved from Figma) and five property photos: one large photo on the left, four smaller photos in a 2 × 2 grid on the right, with "Show all photos" over the bottom-right photo.
- FR-004: Listing Detail's left column MUST show, in order: "Entire home in Gangneung-si, South Korea", "4 guests · 2 bedrooms · 2 beds · 2 bathrooms", the Guest favourite panel, rating, property highlights, host information, translation notice, description, and "Show more".
- FR-005: Listing Detail MUST show "Where you'll sleep" with two equal-width cards side by side, titled "Bedroom 1" and "Bedroom 2", each with "2 single beds" and a large image area above the text.
- FR-006: Listing Detail's right column MUST show the booking panel with the crossed-out $500 price, the $440 nightly price, dates, guest count, "Reserve", and the price breakdown with a reference total of $2,400 before taxes; "Report this listing" sits below the panel.
- FR-007: Pages MUST use the 1440 px desktop Figma frames as the visual reference, with exact copy and sample values from Figma.
- FR-008: Home MUST show the search hero (Gradient 01, "Start Your Trip with Airbnb", five categories with All selected, search bar with Where, Check-in, Check-out, Who, search button), the "Your reservation" horizontal strip (grey thumbnail, "CANCELED", "tiny house, tiny farm", reservation code from Figma, three full cards plus part of the fourth on desktop), the "Stay in Seoul" section (chips Hotels, Motel, Guesthouse, Resort with Hotels selected; 12 listing cards in a four-column grid, each with grey image placeholder, heart, image dots, sample listing information from Figma), and the footer ("Inspiration for future getaways", category tabs and destination links, Support, Hosting, and Airbnb link groups, then legal, language, currency, and social links).
- FR-009: On Listing Detail, the title row and photo gallery MUST align within the same centered container; below the gallery a wider left column holds the listing information (including both bedroom cards side by side) and a narrower right column holds the booking panel; spacing above the shared footer matches the Figma frame.

## Key entities

- Listing: title, location line, capacity line, photos, rating, guest favourite panel, property highlights, host information, translation notice, description, nightly price, original price, price breakdown, dates, guest count.
- Bedroom card: name ("Bedroom 1", "Bedroom 2"), bed info ("2 single beds"), image area.
- Reservation summary: thumbnail, status, listing name, reservation code.
- Home listing card: image placeholder, heart, image dots, sample listing information.

## Success criteria

- SC-001: A visitor can travel the journey Home (`/`) → Listing Detail (`/listing`, via the first listing card) → Booking Confirmation (`/booking-confirmation`, via "Reserve"), with every documented interaction working.

## Clarifications

### Session 2026-12-05

- Q: What is the website's name? → A: Airbnb (chosen in chat)
- Q: Which three mood words describe the look and feel? → A: Take them from Figma — no separate mood words (chosen in chat)
- Q: What should the Booking Confirmation page show, or should it be left out for now? → A: Simple placeholder page at `/booking-confirmation` so Reserve goes somewhere; its content comes later (chosen in chat)
- Q: The saved Figma picture is named "Detail" but the plan called the page "ListingDetail" — which name should the page use? → A: Detail (chosen in chat)
- Q: What browser title should the placeholder page at /booking-confirmation show? → A: "Booking Confirmation" (chosen in chat)
- Q: Which pages should this website plan cover? → A: Home and Detail only; the Booking Confirmation placeholder is deferred to a later plan (chosen in chat)
- Q: DatePicker is stale/blocked but the date fields need it — what should we do? → A: The student will run `pnpm ds:review DatePicker`; plan real date pickers (chosen in chat)
- Q: Modal is stale/blocked but "Show all photos" needs a closable gallery — what should we do? → A: The student will run `pnpm ds:review Modal`; plan the closable photo gallery (chosen in chat)
- Q: Tag is stale/blocked but Home's filter chips need it — what should we do? → A: The student will run `pnpm ds:review Tag`; plan the chips with Tag (chosen in chat)
- Q: Which part should the Guests guest-count selector use? → A: The student will run `pnpm ds:review Popover`; plan a Figma-style popup selector with Popover (chosen in chat)
- Q: The reviewed Card (reservation) is a single link with no interactive children, but the booking panel needs date pickers and a guest selector — how should the booking panel be built? → A: Interactive composition: Tile + DatePicker + Popover (Guests) + Button (Reserve) + Text price lines; the look approximates the Figma panel (chosen in chat)
- Q: Six Detail texts are cut off in the saved screen data — how do I get the full copy? → A: The student sends the part link (Figma node-id=417-11810, the listing-information column) as a chat message so the kit's hook reads its full text (chosen in chat)
- Q: No property photos exist in my-assets/images for the gallery and bedroom cards — what should the photo areas show? → A: The student adds photo files to my-assets/images first and tells me their exact names; the plan uses those (chosen in chat)
- Q: The kit has no language icon — what should the header show? → A: Omit the language icon; header shows the logo, "Become a Host", and the account menu (chosen in chat)
- Q: The Card part requires an href — what should the other 11 Home listing cards link to? → A: All 12 listing cards link to /listing (chosen in chat)
- Q: Which parts for the five illustrated categories and the four filter chips? → A: Selectable Tile for both; categories use the five illustrations in my-assets/images; Tag is not used (chosen in chat)
- Q: The 12 listing cards' sample texts are collapsed instances — what should the cards show? → A: The reviewed Card's own Figma sample repeated for all 12 cards: "Groveland, California", "Yosemite National Park", "Oct 23 - 28", "$289", "night", rating "4.91" (chosen in chat)
- Q: The Guest favourite panel has no exact kit part (nothing can draw stars) — how should it be planned? → A: Compose it from Tile + Text without star icons: "Guest favourite", the subtitle, "4.98", "487", "Reviews" (chosen in chat)
- Q: What is the Listing Detail page's specification? → A: The five answers given in chat (chosen in chat): page name "Listing Detail"; URL `/listing`; tab title "Kalani's guesthouse TAHAA | Airbnb"; purpose "Let visitors view the property photos, listing information, sleeping arrangements, and price breakdown before continuing to Booking Confirmation."; Figma frame https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=417-11496&t=YyBQx447FEOVma96-4 with screenshot reference Detail.png; sections top to bottom: same header as Home; title "Kalani's guesthouse TAHAA" with Share and Save keeping the Korean action labels; five photos (one large left, 2 × 2 grid right) with "Show all photos" over the bottom-right photo; left column "Entire home in Gangneung-si, South Korea", "4 guests · 2 bedrooms · 2 beds · 2 bathrooms", Guest favourite panel, rating, property highlights, host information, translation notice, description, "Show more"; "Where you'll sleep" with two equal cards "Bedroom 1" and "Bedroom 2" each "2 single beds" with a large image area above the text; booking panel in the right column with crossed-out $500, $440 nightly, dates, guest count, "Reserve", price breakdown, reference total $2,400 before taxes, and "Report this listing" below; same footer as Home; interactions: logo → `/`, Reserve → `/booking-confirmation`, date fields open a date picker, Guests opens a guest-count selector with Figma sample values as initial display, "Show all photos" opens a closable gallery, Share copies the listing link, Save toggles, "Show original" switches original/translated text when both are available, "Show more" expands when additional copy is available, bedroom cards have no click action; layout Rule 1: match the basic layout style with the home page, use the 1440 px desktop Figma frame, title row and gallery in the same centered container, wider left column and narrower right column below the gallery, both bedroom cards side by side in the left column, spacing above the shared footer matching the Figma frame.
