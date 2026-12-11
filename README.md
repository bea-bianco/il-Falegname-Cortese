<!-- README SITO -->

# Il Falegname Cortese — Official Website & Digital Strategy

Bilingual (Italian / English) responsive website and technical presentation created for **Il Falegname Cortese**, a custom woodworking and carpentry workshop based in Santo Stefano Belbo (Langhe, Piedmont, Italy).

- **Live Website:** [https://bea-bianco.github.io/il-Falegname-Cortese/](https://bea-bianco.github.io/il-Falegname-Cortese/)
- **Presentation Slides (Reveal.js):** [https://bea-bianco.github.io/il-Falegname-Cortese/presentazione/](https://bea-bianco.github.io/il-Falegname-Cortese/Presentazione/)
- **Author:** Beatrice Bianco

---

## Repository Structure

- **`index.html` / `index-en.html`:** Home page with hero section, animated workshop numbers, client sectors, verified Google reviews, and a call to action.
- **`chi-sono.html` / `chi-sono-en.html`:** Story of the craftsman, core values, and 4 step working method (`#metodo`).
- **`servizi.html` / `servizi-en.html`:** Custom doors, windows, restorations and categorized work gallery (`#lavori`) with zoom modal.
- **`contatti.html` / `contatti-en.html`:** Direct contact cards (address, email, phone/WhatsApp), quote request form, interactive Google Maps embed, and FAQ accordion (`#faq`).
- **`privacy.html` / `privacy-en.html`:** GDPR privacy notice and cookie information.
- **`grazie.html` / `grazie-en.html`:** Confirmation page shown after submitting the contact form (`noindex`).
- **`style.css` & `script.js`:** Custom stylesheet and vanilla JavaScript interactions.
- **`presentazione/`:** Reveal.js pitch deck (`slides.qmd`, `index.html`, `slide.css`, and `immagini/`) covering brand identity, Google Maps setup, Instagram relaunch, Notion editorial plan, Figma wireframes, and technical implementation.

---

## Technologies Used

- **HTML5:** Semantic markup, page specific titles and meta descriptions, W3C validated.
- **CSS3 (`style.css`):** Custom `:root` color variables, Flexbox layouts, and responsive media queries.
- **Bootstrap 5.3.8:** Responsive grid system, collapsible mobile navbar, carousels, modals, and accordions.
- **JavaScript (`script.js`):**
  - Cookie banner with `sessionStorage` persistence across pages during the browsing session.
  - Scroll-triggered animated counters (`scroll` event + `setInterval` reading `data-valore` attributes).
  - Image zoom modal (`apriFoto()`) for the work gallery.
- **FormSubmit (`formsubmit.co`):** Serverless `POST` form handling with custom subject, table layout, auto reply, and redirect to `grazie.html`.

---

## Credits & External Resources

- **Frameworks & Libraries:** [Bootstrap 5.3.8](https://getbootstrap.com/) and [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/) (via jsDelivr CDN), [Reveal.js](https://revealjs.com/) + [Pandoc](https://pandoc.org/) for the presentation slides.
- **Typography:** [Google Fonts](https://fonts.google.com/) (*Agdasima* and *DM Sans*).
- **Icons:** Wine glass SVG icon in the Wineries card from [Lucide Icons](https://lucide.dev/) (ISC License).
- **Third Party Services:** [FormSubmit](https://formsubmit.co/) for contact form forwarding and [Google Maps](https://www.google.com/maps) for the embedded workshop map.
- **Visual Assets:** Workshop photographs and original brand mark provided by *Il Falegname Cortese*; circular "FC" vector logo, brand book graphics, wireframes, and mockups created by Beatrice Bianco.
- **Reviews:** Customer testimonials quoted from verified reviews on the *Il Falegname Cortese* Google Business Profile.

---

## AI Use Declaration

- **Tools used:** Gemini and Claude.
- **How I used them:** Having already taken a similar web development exam last year, I started by adapting some basic layout structures and CSS rules from my previous work, combined with standard components from W3Schools. For the parts I did not know how to build from scratch (such as the JavaScript interactions for the modal gallery, scroll counters, and session cookie banner), I used AI to understand how to write the code, debug syntax errors, fix W3C validation warnings, and to translate and proofread my English texts.
- **What I did myself:** Project concept, visual identity, brand book, vector logo redesign, color palette, typography, Google Business Profile setup on Maps, Instagram profile relaunch and Notion editorial plan, Figma wireframes, graphic assets, and the final assembly and customization of every section of the site.
- Chat logs are saved and available upon request.

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
