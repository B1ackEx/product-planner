# Idea to Market Planner

A web app that plans a new product from idea to market. The sample plan is for **RouterLife**, an original product idea: a small battery box that keeps a home Wi-Fi router running during load-shedding in Pakistan. You can replace every sample value with your own.

- **Live site:** https://YOUR-USERNAME.github.io/product-planner/
- **Repository:** https://github.com/YOUR-USERNAME/product-planner

## Features

1. Idea board: add, edit and delete ideas; choose which idea you are planning, or let the top score decide
2. Weighted scorecard: scores 1 to 5, weights 1 to 10, ideas ranked out of 100
3. Stage tracker: idea generation, screening, concept development, commercial feasibility, product development, test marketing, commercialization
4. Pricing calculator: your price against a competitor's, with profit per unit
5. Checklist of internal and external pricing factors
6. Break-even chart: revenue against total cost, drawn as SVG
7. Distribution picker: direct, indirect or dual
8. One-page summary with a launch readiness estimate and a print button (prints only the summary)
9. Everything saves in `localStorage`; **Export JSON** downloads the plan and **Import JSON** loads it back; **Reset** restores the sample

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure |
| `style.css` | Styling, mobile layout, print rules |
| `script.js` | All logic, storage, chart and export |

Plain HTML, CSS and JavaScript. No framework and no backend. The only external resource is Google Fonts, with system fonts as the fallback.

## Phone and laptop

The layout adapts to any width, the scorecard scrolls sideways on small screens, controls are at least 44 px tall, and keyboard focus is visible.

## Run locally

Open `index.html` in a browser.

## Notes

- Sample prices and costs are placeholders, not market research.
- Data stays in the browser that saved it. Use Export JSON to keep a copy.
- Publish with GitHub Pages: Settings, Pages, deploy from branch `main`, folder `/ (root)`.
