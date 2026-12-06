# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community- (Home frame: node-id=407-2826; Listing Detail frame: node-id=417-11496)
- Mood words: Taken from the Figma frames; no separate mood words (chosen in chat).

### Token intent

- Main action: "Reserve" on the Listing Detail booking panel and the search button on Home are the primary actions of their pages.
- Text: Exact copy and sample values from the Figma frames, including the Korean action labels on Listing Detail; nothing is rewritten.
- Notes from the documents: Home's search hero uses the "Gradient 01" background. Screenshot references: Home.png, Detail.png. All pages follow the 1440 px desktop Figma frames. Listing Detail matches Home's basic layout style (layout Rule 1).

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| AccountMenu | Header account menu on both pages | FR-002, FR-008 |
| Button | "Reserve", Home's search button, "Show all photos" | Story 1, FR-006, FR-008 |
| Card | Reservation summary cards, Home listing cards, Guest favourite panel | FR-004, FR-008 |
| DatePicker | Check-in / Check-out and the booking panel's date fields | Story 1, Story 2 |
| Icon | Language icon, category illustrations, hearts, image dots | FR-003, FR-008 |
| IconButton | Share, Save, listing-card hearts | Story 1, Story 2 |
| Link | Airbnb logo to `/`, footer destination links, "Report this listing" | FR-001, FR-006, FR-008 |
| Modal | "Show all photos" gallery that closes back to the listing | Story 1, FR-003 |
| Review | Rating and Guest favourite panel content | FR-004 |
| SleepAreas | "Where you'll sleep" section | FR-005 |
| SleepCard | "Bedroom 1" / "Bedroom 2" cards | FR-005 |
| Tabs | Home category row and footer category tabs | FR-008 |
| Tag | Home filter chips (Hotels, Motel, Guesthouse, Resort) | FR-008 |
| Text | Titles, headings, listing information copy, price lines | FR-003, FR-004, FR-006 |
| Tile | Booking panel surface; first listing card as the clickable demo entry to `/listing` | FR-006, Story 2 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Weekend Stays | Showing stays you can book this weekend | Story 2, FR-008 |
| Detail | /listing | Kalani's guesthouse TAHAA \| Airbnb | Let visitors view the property photos, listing information, sleeping arrangements, and price breakdown before continuing to Booking Confirmation | Story 1, FR-003…FR-007, FR-009 |
| BookingConfirmation | /booking-confirmation | Booking Confirmation | Simple placeholder page that "Reserve" opens; content comes later (chosen in chat). Deferred: the first website plan builds Home and Detail only (chosen in chat) | Story 3 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Link, Text, Icon, AccountMenu | Airbnb logo on the left; "Become a Host", a language icon, and the account menu on the right |
| Search hero | Tabs, Text, DatePicker, Button | "Start Your Trip with Airbnb"; categories "All, Homes, Hotels, Experience, Services" in the Figma order with All selected; search bar "Where, Check-in, Check-out, Who" with a search button; Gradient 01 background |
| Reservation summaries | Card, Text | "Your reservation" on each card; "CANCELED"; "tiny house, tiny farm"; the reservation code from Figma; three full cards and part of the fourth on desktop |
| Stay in Seoul | Tag, Card, Icon | Filter chips "Hotels, Motel, Guesthouse, Resort" with Hotels selected; 12 listing cards in a four-column grid, each with a grey image placeholder, a heart, image dots, and the sample listing information shown in Figma |
| Footer | Tabs, Link, Text | "Inspiration for future getaways"; category tabs and destination links; the Support, Hosting, and Airbnb link groups; then the legal, language, currency, and social links |

#### Detail (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Link, Text, Icon, AccountMenu | Same header as Home |
| Title and gallery | Text, IconButton, Button, Modal, Icon | "Kalani's guesthouse TAHAA" with the Share and Save controls, preserving the Korean action labels shown in Figma; five property photos — one large photo on the left, four smaller photos in a 2 × 2 grid on the right; "Show all photos" over the bottom-right photo |
| Listing information | Text, Review, Card, Link | "Entire home in Gangneung-si, South Korea"; "4 guests · 2 bedrooms · 2 beds · 2 bathrooms"; then the Guest favourite panel, rating, property highlights, host information, translation notice, description, and "Show more"; "Show original" switches between the original and translated text when both are available; exact words from Figma |
| Where you'll sleep | SleepAreas, SleepCard | "Bedroom 1" and "Bedroom 2", each with "2 single beds" and the large image area above the text as shown in Figma |
| Booking panel | Tile, DatePicker, Button, Text, Link | Crossed-out "$500"; "$440" nightly price; dates and guest count with the sample values from Figma; "Reserve"; the price breakdown with the reference total "$2,400" before taxes; "Report this listing" below the panel |
| Footer | Tabs, Link, Text | Same footer as Home |

#### BookingConfirmation (/booking-confirmation)

A simple placeholder page so "Reserve" goes somewhere; its content comes later (chosen in chat). No sections or copy are specified yet.

### Data and actions

All data is demo data; exact words and sample values come only from the Figma frames.

- Airbnb logo (both pages) → goes to `/`.
- Home: the first listing card is a clickable entry to `/listing`; the other listing cards display samples only.
- Home: Where accepts a destination; Check-in / Check-out open date selection; Who opens a guest-count selection; Search scrolls to the listing section on the same page.
- Home: category and filter selections update the selected style and, if matching sample data is available, show the matching listings; the reservation strip scrolls horizontally.
- Home: a listing-card heart, if interactive in the reviewed component, toggles the saved state without opening the listing.
- Listing Detail: "Reserve" → goes to `/booking-confirmation`.
- Listing Detail: the date fields open a date picker; Guests opens a guest-count selector; initial display uses the sample values from Figma.
- Listing Detail: "Show all photos" opens a gallery that visitors can close to return to the listing.
- Listing Detail: Share copies the listing link; Save toggles the saved state.
- Listing Detail: "Show original" switches between original and translated text when both are available; "Show more" expands the description when additional copy is available.
- Listing Detail: the two bedroom cards display information and have no click action.
