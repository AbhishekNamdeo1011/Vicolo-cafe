# Café website template

## Customize a café

The active client is Vicolo Cafe, Bhopal. Edit its venue details, images and featured dishes in `src/cafes/vicolo/index.js`. Its printed menu index lives in `src/cafes/vicolo/menu.js`, with the 24 food pages and 6 beverage pages in `public/assets/vicolo/`.

The original Dhaaga profile uses the following structure.

| File | What to edit |
| --- | --- |
| `details.js` | Café name and city, hero headline, section copy, navigation, opening hours, phone, featured dishes and page metadata |
| `images.js` | Logo, hero, about and gallery images, captions, alternative text and printed menu scans |
| `menu.js` | Menu categories, groups, dish names and prices |

To keep several cafés in the same project, copy the profile folder for each café. Place its photos under `public/assets/<cafe-name>/` and use URLs such as `/assets/<cafe-name>/terrace.jpg` in its image file. Select the profile by changing the single export in `src/cafes/active.js`. The browser title, favicon and hero stamp also use the active profile.

A dish can have one numeric price or an array of prices in the order shown in its group heading. Featured dishes reference menu names so their prices update with the menu. A category can omit its printed scan. Set `guests` to `null` when a café has no published guest rating.

## Run

Use `npm ci` once, then `npm run dev` for local preview. Run `npm run build` to generate the active café's site in `dist/`.

Each build contains one café. When hosting a separate client website, deploy its build to that client's own hosting project. The existing `.openai/hosting.json` identifies the Dhaaga site.
# Dhaga-Cafe
# Vicolo-cafe
