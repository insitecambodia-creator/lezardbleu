# Before launch

Internal checklist, not published on the site.

## Content to confirm

- [ ] **French copy** (`src/i18n/fr.ts`) is a first draft: have it reviewed.
- [ ] **Khmer copy** (`src/i18n/km.ts`): to be written by a native speaker, then `published: true`.
- [ ] **Antiques section** uses the brief's proposed text, with no claims about age, origin or
      authenticity. Add an object photo in `src/assets/antiques/` when available.
- [ ] **Address** `#61, Oknha Chhun (St 240)` and phone: reconfirm (`src/config.ts`).
- [ ] Opening hours, public email and Google Maps pin were not supplied, so they are not shown.
- [ ] Footer social links (`src/config.ts`): Facebook, Instagram and the Google share link were supplied by the owner;
      check that the Google link opens the right business profile. Facebook, Instagram and Telegram are also in the
      structured data (`sameAs`).
- [ ] Claims carried over unchanged from the live site: "conservation-grade materials",
      "archival pigment inks". Keep only what the business can substantiate (brief §4).
- [ ] **Gallery** (`src/data/gallery.ts`): descriptions are factual and make no claim about age, origin or
      value; check them, and the French. Photos #8 (blurred carved object) and #15 (reflections) are the
      weakest and sit last: remove them if you prefer. #14 has a person blurred in the background.
- [ ] **Framing quote page** (`/framing-quote/`): check the wording and the French; decide where else to link it
      (today: contact section on the home page and the footer). The n8n flow must store the `message` field,
      otherwise the quote answers are not visible in the sheet.
- [ ] **Custom framing page** (`/custom-framing/`): the options come from the owner's answers (wood and metal frames, floating
      and deep box frames, mount board, double/coloured mounts, dry mounting, canvas stretching, clear / anti-reflective /
      UV-protective / acrylic glazing). The five process steps, the short descriptions of each option, the "what we frame" list
      (taken from the quote form) and the FAQ are our wording: check them, and the French (the French terms "caisse américaine",
      "cadres-vitrines", "contrecollage" in particular). The interactive "What Goes Into a Frame" section
      uses the owner's exploded-view drawing (colours kept; the artwork in it is an abstract stand-in): the layer names and
      descriptions are ours (the drawing said "wood, aluminium or composite", we wrote "wood or metal" since composite is
      not confirmed). No prices, lead times, sizes or brand names are stated. Photo: the
      moulding wall from the gallery; replace with a better one if you have it. Not linked from the home page yet (footer and 404 only).
- [ ] **Artists of Cambodia list** (`/artists/`, names in `src/data/artists.ts`): 26 names so far, read from two screenshots the
      owner supplied. Check the spelling of each (accents, e.g. "Andre"), that each person is from or works in Cambodia, and add
      the rest. Remove a name on request. Names are sorted by the first word as written (family name first for Cambodian
      names, given name first for the others as written): use `{ name, sort }` to file a name elsewhere. Check the English and
      French wording of the note and the artists' call to action.
- [ ] **Fine art printing page** (`/fine-art-printing/`): written only from confirmed facts. Still to confirm, then add:
      exact paper references, weights and finishes per brand; who applies the varnish and does the canvas stretching;
      the real maximum and minimum print sizes; file requirements, turnaround, pricing and delivery. The "12-colour
      pigment inks" wording comes from Epson's published specification for the model. The printer photo is Epson's
      manufacturer image (it also shows the optional SpectroProofer unit): check Epson's terms for using it, and replace
      it with a photo of your own machine when you have one. FAQ answers (paper versus canvas, care) are general
      guidance: check them, and the French. Printing quote form (`/printing-quote/`): check the six questions.
- [ ] **Paper options and Alu-Dibond mounting** on `/fine-art-printing/` (supplied by the workshop): the paper finishes
      (lustre, glossy, baryta, smooth matte, textured, watercolour-style) and mounting of a paper print on Alu-Dibond are
      published. Still to confirm before adding anything: MDF/PVC backing, protective front lamination, edge-to-edge
      finishing, maximum dimensions and production quantities. Check the French ("contrecollage", "à grain aquarelle").
- [ ] **Paper brand logos** (Canson, Hahnemühle, Epson) on `/fine-art-printing/` (`src/assets/brand/`, wired in
      `src/components/PrintingPage.astro`): confirm the brands' guidelines allow a reseller to show their logos, and
      that the shop is entitled to name them. Unmodified, shown small on white badges, no endorsement implied.
- [ ] Hero image (`src/assets/images/lezardbleu-heronov.webp`) is a staged picture, not a photo of the shop or a real project:
      replace it with real work when possible. It shows white-gloved handling of a drawing with a mount board; make sure
      that fits how the workshop works. The previous hero (`hero.webp`, a framed painting in a living room) is kept: it is
      still the default social-sharing image (`src/layouts/Layout.astro`), and switching back is one line in `Hero.astro`.
- [ ] Original logo (vector) for the header.
- [ ] **Petit Futé quote** (`src/components/Press.astro`, text in `src/i18n/en.ts` and `fr.ts`): the French is
      their wording verbatim (first four sentences of the review, `[…]` marks the cut); the English is our
      translation, labelled as such. Confirm Petit Futé's terms allow quoting it, add the listing URL as
      `petitFuteUrl` in `src/config.ts` (shows a "Read the review" link). Their logo (supplied by the owner, trimmed
      copy in `src/assets/brand/`) is shown small on a white badge: confirm their terms allow it, and do not
      use the "Recommandé" badge artwork without permission.
- [ ] **Phone number mismatch**: the Petit Futé listing shows `+855 12 811 678`, the site shows
      `+855 17 935 968`. Confirm which is current and ask Petit Futé to correct their listing if needed.

## Technical

- [ ] Turnstile site key + secret and the n8n webhook URL set in Cloudflare (see README).
- [ ] Consider a consent banner before GTM if EU visitors are a target.
- [ ] Redirects: confirm in Search Console that no other WordPress URLs are indexed before switching the domain.
- [ ] Test the form from the deployed site and confirm the n8n workflow delivers.
- [ ] Brand blue: the site uses `#10273D` (brief); the logo file is about `#005482`. Harmonise.
