# Pine, free Astro template

**Industry:** Guesthouse

Pine is a website template for small mountain guesthouses, with a hero that pairs the house photo with trail signposts showing walking times to nearby sights and a date and guests bar, an availability calendar with booked nights per room, seasonal rates and the price of the whole stay, room cards with prices per night, a breakfast section with hours, what is on the table and a diet question, a trails section with a summer and winter switch, a hosts section with key facts, guest reviews, house rules for check-in, parking and pets, and an availability form. Forest green, cream and the colours of mountain trail marks with Oswald headings give the website a calm, outdoor character.

[![Pine homepage](docs/screenshot.webp)](https://webscale.pl/preview/pine/)

- **Live preview:** https://webscale.pl/preview/pine/
- **Template page:** https://webscale.pl/en/astro-templates/pine/

Built with Astro, Tailwind CSS v4 and TypeScript. English is served at `/` and Polish at `/pl/`.

## What is included

- Hero with trail signposts showing walking times and an arrival, departure and guests bar
- Availability calendar: booked nights per room, seasonal rates, minimum stay and the total price, keyboard accessible
- Room cards with guests, size and price per night
- Breakfast section with hours, a menu list and a diet enquiry
- Three room pages with amenities and a booking enquiry
- Trails section with a summer and winter switch and route facts
- Hosts section with key facts about the guesthouse
- Guest reviews, to be replaced with genuine testimonials
- House rules: check-in, check-out, minimum stay, parking, pets and quiet hours
- Area page with summer trails, waterfalls and winter slopes nearby
- Availability enquiry form with dates and room choice
- Polish and English versions
- Desktop, tablet and mobile layouts

## Run it in 3 steps

You need Node.js 22.12 or newer.

1. Download the ZIP from the **Code** menu, or clone the repository, and open the folder in a terminal.
2. Install the dependencies:

   ```bash
   npm ci
   ```

3. Start the local server and open the address shown in the terminal:

   ```bash
   npm run dev
   ```

`npm run build` writes the finished website to `dist/`. See [DEPLOYMENT.md](DEPLOYMENT.md) for hosting.

## Where to change the content

| What | Where |
| --- | --- |
| Company name, address, phone, e-mail | `src/data/<locale>/global/company.json` |
| Page titles and descriptions | `src/data/<locale>/global/seo.json` |
| Menu and footer | `src/data/<locale>/navigation/` |
| Homepage sections | `src/data/<locale>/sections/` |
| Subpages | `src/data/<locale>/pages/` |
| Photos | `public/images/` |
| Colors and fonts | `src/styles/`, start with `themes.css` and `tailwind-theme.css` |
| Website address and languages | `site.config.mjs` |

`<locale>` is `en` or `pl`. More details are in [CUSTOMIZATION.md](CUSTOMIZATION.md) and [CONTENT-GUIDE.md](CONTENT-GUIDE.md). If you work with an AI coding tool, start with [AI-QUICKSTART.md](AI-QUICKSTART.md).

The contact form does not send messages until you set `endpoint` in `src/data/<locale>/global/form-messages.json`.

## Replace before publishing

Everything in this template is fictional and must be replaced or verified before publication:

- Company name, address, phone number, e-mail address and social media links.
- Reviews, numbers, prices, team names and qualifications.
- Photographs. They are AI generated and show fictional people and places.
- Privacy policy, terms and cookie policy. Have a lawyer prepare or review them.

## Checks

```bash
npm run ai:check
npm run build
```

## License

Pine is free for personal and commercial websites, including websites for your clients. You may not sell the template itself. See [LICENSE.md](LICENSE.md) for the full terms and [ASSETS-LICENSES.md](ASSETS-LICENSES.md) for images, fonts and icons.

The footer contains a link to [WebScale](https://webscale.pl/). We would appreciate it if you kept it, but you may remove it.
