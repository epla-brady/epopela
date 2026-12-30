# Elizabeth Pope

The website of Elizabeth Pope, Landscape Architect: a full-screen homepage slideshow of four project photos, plus Portfolio, About, Recognition, Contact and Privacy pages. Plain HTML, CSS and JavaScript, with no build step.

Run it locally with `python3 -m http.server 8000`, then open http://localhost:8000.

## Editing

- **Logo:** replace `images/logo.svg` (pale, for the homepage photos) and `images/logo-moss.svg` (Moss green, for the other pages).
- **Photos:** replace the files in `images/`. Each slide has a 2400px and a 1200px wide version, such as `01-2400.jpg` and `01-1200.jpg`.
- **Timing and number of slides:** set at the top of `slideshow.js`.
- **Opening:** the brand mark is `images/mark-moss.svg`. Its hold and fade times are at the top of `opening.js` and its size is in `opening.css`; after changing either, raise its `?v=` number in `index.html`.
- **Styles and script:** after changing `styles.css`, `menu.js` or `slideshow.js`, raise the `?v=` number in every `.html` file so returning visitors get the new version.
- **About:** `about.html` shows the two portraits, which open `elizabeth.html` and `brady.html`. Their layout and the sliding transition are in `about.css`; after changing it, raise its `?v=` number in those three files.
- **Recognition:** each article is one `<li>` in `recognition.html`: a portrait (4:5) picture from `images/press/`, its link, and the name shown on hover. On touch screens the name sits below the picture.
- **Menu:** the header is repeated in every `.html` file except `elizabeth.html` and `brady.html`, which have a back button instead, and the footer is in `portfolio.html`, `recognition.html` and `privacy.html`, so change them in each one.
- **Sample content:** search the `.html` files for `sample` and `To come` to find text that still needs replacing.

## Fonts

Headings use Elgoc Light by Unidaas and body text uses HV Constantine by Harmonais Visual. Both are commercial fonts used under web licenses and are not free to reuse. The header links also use Elgoc Light, and the footer uses Jost from Google Fonts.

## Contact form

GitHub Pages can't process forms, so the form on the Contact page posts to [Web3Forms](https://web3forms.com), which emails each message to the studio. The `access_key` in `contact.html` decides which inbox receives them. The key is meant to be public.

## Photo credits

The four homepage slides (`01` to `04`) are project photos supplied by Elizabeth Pope, Landscape Architect.

The two portraits (`images/about/`) are supplied by Elizabeth Pope, Landscape Architect.

The photo on the Contact page (`images/contact/`) is supplied by Elizabeth Pope, Landscape Architect.

The House Beautiful picture on the Recognition page (`images/press/house-beautiful.jpg`) is supplied by Elizabeth Pope, Landscape Architect. The Color By K picture (`images/press/color-by-k.jpg`) is by Marni Rothschild Durlach, © Marni Rothschild Pictures, used with permission.

The garden photos on the other pages are stock photos from Unsplash, used under the [Unsplash License](https://unsplash.com/license).

| Photo | Photographer | Source |
| --- | --- | --- |
| garden/entry-court | @supergios | https://unsplash.com/photos/h9KXTfIvjVU |
| garden/hedge-walk | @mx | https://unsplash.com/photos/bQYV0dz9GjE |
| garden/walled-garden | @anniespratt | https://unsplash.com/photos/4U9azPdkLOA |
| garden/arbor | @tcooper86 | https://unsplash.com/photos/XfqGuWevmvs |
| garden/clipped-hedges | @wel_shy | https://unsplash.com/photos/Cx3aQT2LMhI |
| garden/stepping-path | @declansun | https://unsplash.com/photos/gmyQShe40CA |
