# Elizabeth Pope

The website of Elizabeth Pope, Landscape Architect: a full-screen homepage slideshow of four project photos, plus Portfolio, About, Recognition, Contact and Privacy pages. Plain HTML, CSS and JavaScript, with no build step.

Run it locally with `python3 -m http.server 8000`, then open http://localhost:8000.

## Editing

- **Logo:** replace `images/logo.svg` (pale, for the homepage photos) and `images/logo-moss.svg` (Moss green, for the other pages).
- **Photos:** replace the files in `images/`. Each slide has a 2400px and a 1200px wide version, such as `01-2400.jpg` and `01-1200.jpg`.
- **Timing and number of slides:** set at the top of `slideshow.js`.
- **Opening:** the brand mark is `images/mark-moss.svg`. Its hold and fade times are at the top of `opening.js` and its size is in `opening.css`; after changing either, raise its `?v=` number in `index.html`.
- **Styles and script:** after changing `styles.css`, `menu.js` or `slideshow.js`, raise the `?v=` number in every `.html` file so returning visitors get the new version.
- **About opening:** the timings for the full-screen drawing are at the top of `about-opening.js`, and the strength of the faded background is the `.drawing` opacity in `about.css`; after changing either, raise its `?v=` number.
- **About:** `about.html` shows the two portraits, which open `elizabeth.html` and `brady.html`. Their layout and the sliding transition are in `about.css`; after changing it, raise its `?v=` number in those three files.
- **Portfolio:** each project is one `<li>` in `portfolio.html`, with a horizontal (3:2) picture and the name and location shown on hover, and a gallery page such as `tidal-oaks.html`. To add a project, put 2400px and 1200px wide photos in a new folder in `images/projects/`, copy both of those, add `class="tall"` to vertical photos (they sit in pairs, or in threes with `class="tall three"`), and give the project's picture the same new `view-transition-name` on both pages. Shared layout is in `gallery.css`; after changing it, raise its `?v=` number in those files.
- **Recognition:** each article is one `<li>` in `recognition.html`: a portrait (4:5) picture from `images/press/`, its link, and the name shown on hover. On touch screens the name sits below the picture.
- **Menu:** the header is repeated in every `.html` file except `elizabeth.html`, `brady.html` and the project galleries, which have a back button instead, so change it in each one. No page has a footer.
- **Sample content:** search the `.html` files for `To come` to find text that still needs replacing.

## Fonts

Headings use Elgoc Light by Unidaas and body text uses HV Constantine by Harmonais Visual. Both are commercial fonts used under web licenses and are not free to reuse. The header links also use Elgoc Light, and Jost from Google Fonts is the default for any other text.

## Contact form

GitHub Pages can't process forms, so the form on the Contact page posts to [Web3Forms](https://web3forms.com), which emails each message to the studio. The `access_key` in `contact.html` decides which inbox receives them. The key is meant to be public.

## Photo credits

The four homepage slides (`01` to `04`) are project photos supplied by Elizabeth Pope, Landscape Architect.

The garden drawing on the About page (`images/about/garden-drawing-*.webp`) is by Elizabeth Pope, Landscape Architect. The lettering outside the house was removed for the site; the `tall` files are the same drawing turned on its side for phones.

The two portraits (`images/about/`) are supplied by Elizabeth Pope, Landscape Architect.

The photo on the Contact page (`images/contact/`) is supplied by Elizabeth Pope, Landscape Architect.

The House Beautiful picture on the Recognition page (`images/press/house-beautiful.jpg`) is supplied by Elizabeth Pope, Landscape Architect. The Color By K picture (`images/press/color-by-k.jpg`) is by Marni Rothschild Durlach, © Marni Rothschild Pictures, used with permission.

The two Two Meeting Street Inn pictures on the Recognition page (`images/press/kiawah-goes-to-town.jpg` and `images/press/inn-keeping.jpg`) are cropped from that project's Portfolio photos.

`images/press/charleston-single.jpg` is from the Charleston Magazine article it links to (August 2023, photography by Margaret Wright), used with permission.

`images/press/carolopolis.jpg` shows the Carolopolis Pro Merito plaque, taken from the Preservation Society of Charleston's 2025 award board for 2 Meeting Street.

`images/press/potted-boxwood.png` is the logo of The Potted Boxwood, whose video it links to. It stands in until a clip from the video arrives.

The project photos on the Portfolio page (`images/projects/`) are supplied by Elizabeth Pope, Landscape Architect. The Colonial Oasis photos are by Marni Rothschild Durlach, © Marni Rothschild Pictures, used with permission.
