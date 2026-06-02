# Dania Collection — Component Structure

## Folder layout

```
src/
├── App.jsx                     # Root — wires all pages + global state
│
├── lib/                        # Pure logic / no JSX
│   ├── constants.js            # Theme tokens (T), SIZES, CATS, CMAP, ch(), GLOBAL_CSS
│   ├── firebase.js             # makeAPI() — Firestore + Storage REST client
│   └── utils.js                # PKR(), compress(), useMobile()
│
├── components/                 # Reusable UI pieces
│   ├── Icons.jsx               # Ico.* — all SVG icons
│   ├── Toast.jsx               # Floating toast notification
│   ├── Navbar.jsx              # Sticky top navigation
│   ├── ProductCard.jsx         # Masonry card (home grid)
│   ├── FilterPanel.jsx         # Slide-down filter / sort panel
│   ├── FormField.jsx           # Labelled input with focus-ring
│   └── AddProduct.jsx          # Product creation form (used in Admin)
│
└── pages/                      # Full-page views
    ├── SetupPage.jsx           # First-time Firebase / brand wizard
    ├── HomePage.jsx            # Hero + search + masonry grid
    ├── DetailPage.jsx          # Product detail with cart / WA
    ├── CartPage.jsx            # Cart + order summary
    └── AdminPage.jsx           # PIN-protected admin (wraps AddProduct)
```

## Data flow

```
App
 ├─ config  (localStorage)
 ├─ cart    (localStorage)
 ├─ api     (makeAPI)
 └─ products (Firestore via api.list)

App → pages via props:
  HomePage   ← products, loading, onClick, onAdd
  DetailPage ← product, onAdd, onBack, waNum
  CartPage   ← cart, onQty, onRemove, onOrder, onBack
  AdminPage  ← products, api, pin, onRefresh, toast, onBack
```

## Extending

- Add a new icon → `src/components/Icons.jsx`
- Tweak colours / fonts → `src/lib/constants.js` (`T` object + `GLOBAL_CSS`)
- Add a page → create `src/pages/MyPage.jsx`, add a route in `App.jsx`