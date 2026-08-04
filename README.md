# Item Management POS App

React + Vite single-page POS application for the CSX4107 midterm.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Check the project

```bash
npm run lint
npm run build
```

## Deploy to GitHub Pages

The repository must be named `midterm-task-manager-app` because the same name is configured as the Vite base path.

```bash
npm run deploy
```

Then open `https://YOUR-USERNAME.github.io/midterm-task-manager-app/`.

## Implemented requirements

- All/category product filtering
- Product and amount reset after category changes
- Disabled amount input until a product is selected
- Disabled Add Item button for a zero/negative amount
- Positive whole-number and available-inventory validation
- Inventory deduction after purchase
- Duplicate purchase rows merged by product ID
- Category icons, discounted subtotals, and live grand total
- Responsive single-page layout
