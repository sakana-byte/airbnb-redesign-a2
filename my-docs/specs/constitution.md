# Constitution

## Project

- Name: Airbnb
- In one sentence: An Airbnb-style stays website where visitors browse weekend stays, view a listing's photos, information and price, and continue to booking confirmation.

## Audience

- Main users: Visitors looking for a stay they can book.
- What they want to do: Browse stays on Home, open a listing to see its photos, listing information, sleeping arrangements and price breakdown, then continue to Booking Confirmation.

## Principles

1. The Figma frame is the visual reference for every page; reuse reviewed DS-Starter components where they fit (from: "Use my Figma frame as the visual reference and reuse reviewed DS-Starter components where they fit").
2. Every page matches the basic layout style of the Home page and shares its header and footer (from: "match the basic layout style with the home page", "Use the same header as Home", "Use the same footer as Home").
3. Page copy, labels and sample values come exactly from Figma, including the Korean action labels (from: "Preserve the Korean action labels shown in Figma", "Use the sample values from Figma").
4. Pages are designed for the 1440 px desktop Figma frame (from: "Use the 1440 px desktop Figma frame").
5. The pages connect one journey: Home (`/`) → Listing Detail (`/listing`) → Booking Confirmation (`/booking-confirmation`) (from: "Use the first listing card as the demo entry to /listing", "Reserve opens Booking Confirmation at /booking-confirmation").

## Voice and tone

- Words on the pages are the exact copy and sample values shown in the Figma frames; nothing is rewritten (from: "Preserve the Korean action labels shown in Figma", "Use the sample values from Figma for the initial display").

## Look and feel

- Figma file: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=417-11496&t=YyBQx447FEOVma96-4 (Listing Detail frame; the Home frame is node-id=407-2826 in the same file)
- Mood words: taken from the Figma frames; no separate mood words (chosen in chat).
- Notes from the documents: Home's search hero uses the "Gradient 01" background. Screenshot references: Home.png, Detail.png.

## Out of scope

- Only the first listing card on Home navigates to `/listing`; the other listing cards are display samples (from: "The other listing cards can be displayed as samples").
- The two bedroom cards on Listing Detail display information and have no click action (from: "have no click action").
- Booking Confirmation page (`/booking-confirmation`): a simple placeholder page so "Reserve" goes somewhere; its content comes later (chosen in chat).

## Kit rules

These come from the starter kit. Don't change them.

- Build pages from the kit's parts: unchanged starter parts, or parts you changed and checked with `pnpm ds:review`.
- Use only design tokens from Figma. No made-up colors, sizes or fonts.
- Never invent facts. If something is missing, ask.
