# Singleton's Spotless website — how to update it

Everything is plain files. Open them in any text editor (Notepad, TextEdit, or VS Code).

| To change...            | Edit this                                                                 |
|-------------------------|---------------------------------------------------------------------------|
| Prices                  | `index.html`, search for `class="price"` and change the number            |
| Before & after photos  | Put `before-NAME.jpg` and `after-NAME.jpg` in `images/`, then copy a `<figure class="pair">` block in `index.html` |
| Hero photo (top right)  | Uses `images/hero.svg` (an illustration). To use a photo instead, change `hero.svg` in `index.html` |
| Reviews                 | `index.html`, copy a `<blockquote class="review">` block and edit it      |
| Quote form, calendar, Google review link, Facebook link | `settings.js` (instructions inside) |
| Colors                  | `styles.css`, top of file (`--purple`)                                     |

Current prices: Standard from $250 (3-hr min, $75/extra hr), Deep from $300 (3-hr min, $90/extra hr), Move-out from $450, Commercial custom quote.
