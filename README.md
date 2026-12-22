# El-Hajj Roshdy Car Showroom

A complete Arabic, right-to-left React/Vite implementation of the supplied light-theme reference. The previous dark amber design has been replaced with light gray and white sections, red actions, a dark photographic hero, and the same section order as the reference.

## Run

```sh
npm install
npm run dev
npm run build
```

`src/App.tsx` is the entry point. `src/index.css` contains the responsive visual system. Fonts and photographs are served locally.

## Features

- Six-car inventory with brand, price, year, transmission, and condition filters.
- Accessible vehicle-detail dialogs with prefilled appointment selection.
- Live installment calculator with selectable vehicle, deposit, and duration.
- Appointment validation, session-only draft storage, and calendar download.
- Editable WhatsApp enquiries, copy-to-clipboard, and share links.
- Responsive navigation, reduced-motion support, keyboard focus management, and semantic Arabic labels.

## Production Setup

Copy `.env.example` to `.env.local` and set the showroom's real contact details before publishing. Phone and WhatsApp numbers should include the country code. Leave out spaces and punctuation in the WhatsApp number.

The current inventory, prices, photos, and testimonials are illustrative. Replace `src/vehicles.ts` and the sample testimonials in `src/App.tsx` with verified business data.

There is no booking backend. The appointment form prepares a request and stores it only in the current browser session. It does not claim a confirmed appointment or send information without the visitor's action. Users can share their request on WhatsApp and download a tentative calendar reminder. If no showroom WhatsApp number is configured, the UI explains that the user must select the showroom contact themselves.

The financing tool uses a disclosed, illustrative flat annual rate of 16.5%. The monthly estimate is `(principal + principal * 0.165 * years) / months`, excluding insurance and fees. Replace the formula and rate with an approved finance offer before launch.

## Photography

Photographs are illustrative and do not identify actual showroom stock. Image sources and credits are listed in `public/image-credits.txt`. Font licenses are included in `public/fonts/`.

## Verification

Production build and TypeScript checks pass. Browser tests cover searching, filter reset, empty results, vehicle dialogs, appointment prefill and validation, session persistence, calendar export, financing calculations, WhatsApp messages, clipboard, and mobile navigation. Responsive checks cover widths from 320 to 1440 pixels.
