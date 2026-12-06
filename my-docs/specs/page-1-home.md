# Page 1 — Home

Specification for the Home page. Use the Figma frame as the visual reference and reuse reviewed DS-Starter components where they fit.

## 1. Page name, URL, browser title, and purpose

- **Page name:** Home
- **Address:** `/`
- **Tab title:** Weekend Stays
- **For:** showing stays you can book this weekend

## 2. Figma link for the full page

- https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=407-2826&t=YyBQx447FEOVma96-4
- Screenshot reference — Home.png

## 3. Sections and content, top to bottom

- **Header** — Airbnb logo on the left. On the right, show "Become a Host", a language icon, and the account menu.
- **Search hero** — Use the Gradient 01 background and the heading "Start Your Trip with Airbnb". Show five illustrated categories in the Figma order: All, Homes, Hotels, Experience, and Services. Use the exact category labels from Figma and select All by default. Below them, show one search bar with Where, Check-in, Check-out, Who, and a search button.
- **Reservation summaries** — Show a horizontal row headed "Your reservation" on each card. Include a grey thumbnail, the "CANCELED" status, "tiny house, tiny farm", and the reservation code from Figma. Show three full cards and part of the fourth on desktop.
- **Stay in Seoul** — Show four filter chips: Hotels, Motel, Guesthouse, and Resort. Select Hotels by default. Display 12 listing cards in a four-column grid. Each card includes a grey image placeholder, a heart, image dots, and the sample listing information shown in Figma.
- **Footer** — Show "Inspiration for future getaways", the category tabs and destination links, the Support, Hosting, and Airbnb link groups, then the legal, language, currency, and social links.

## 4. Interactive behavior

- Clicking the Airbnb logo returns to `/`.
- Use the first listing card as the demo entry to `/listing`. The other listing cards can be displayed as samples.
- Where accepts a destination. Check-in and Check-out let the visitor select dates. Who lets the visitor select a guest count. Search takes the visitor to the listing section on the same page.
- Category and filter selections update the selected style. If matching sample data is available, show the matching listings.
- The reservation strip scrolls horizontally. The cards display reservation information.
- If the listing heart is interactive in the reviewed component, it toggles the saved state without opening the listing.

## 5. Layout rules

- Use the 1440 px desktop Figma frame.
- Keep the red hero and footer full width.
- Align the hero content and listing grid to the same side margins.
- Keep the reservation cards on one line and confine the right-edge clipping to their own section.
- Preserve the four-column listing grid and the spacing shown in Figma.
