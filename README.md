# JJ Solutions Website

Static, responsive website for JJ Solutions, an industrial automation and AC drive repair company in Ahmedabad.

## Files

- `index.html` - full homepage markup, SEO metadata, schema, map embed, and content.
- `styles.css` - dark industrial design system, responsive layout, animation states, and component styles.
- `script.js` - sticky navigation, mobile menu, scroll reveals, counters, and contact form validation.
- `assets/` - handcrafted SVG service and product visuals for disc couplings, jaw/spider couplings, encoder/servo couplings, AC drive repair, door drive repair, and automation systems.
- `server.js` - local static server for development.
- `run-site.bat` - Windows launcher for the local website.

## Dynamic Features

- Filterable solution cards rendered from JavaScript data.
- Interactive service desk tabs with realistic inputs and outputs.
- Workshop process board rendered dynamically.
- Rotating testimonial carousel.
- Quick estimate builder with WhatsApp message generation.
- Active navigation, live hero telemetry, counters, and scroll reveal animations.

## Run Locally

Open `index.html` directly in a browser, or serve the folder with any static server:

```powershell
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Customization Notes

- Update the email address in `index.html` when the client provides an official address.
- Replace code-native product visuals with optimized WebP product photos in the `.product-visual` areas when photography is available.
- Connect the contact form to Formspree, Netlify Forms, Basin, or a custom backend before production launch.
- The Google Maps iframe is configured from the provided Lilamani Trade Center address.
