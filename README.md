# javascript-practice-project
Practice Firebase and java-script
# POS System

A web-based Point of Sale (POS) system built with HTML, Bootstrap, jQuery and Firebase Firestore. It manages customers, products and orders, and runs entirely in the browser with no backend server.

This is a learning project built while practising JavaScript and Firebase.

## Features

- **Customer management**: create, view, update and delete customers
- **Product management**: create, view, update and delete products (description, unit price, quantity on hand)
- **Place order**:
    - choose a customer and a product from dropdowns
    - add items to a cart, with quantity checks
    - calculate the net total and save the order to Firestore
- **Order history**: list all saved orders and open a details page showing the order, the customer and the purchased items
- **Toast notifications** for success, warning and error messages
- Responsive layout with a shared navigation bar

## Tech Stack

| Area | Technology |
|---|---|
| Markup and styling | HTML5, CSS3, Bootstrap 5.3.3 |
| Scripting | JavaScript (ES6), jQuery 3.7.1 |
| Database | Firebase Cloud Firestore (compat SDK 10.14.1) |
| Notifications | Toastr 2.1.4 |
| IDE | IntelliJ IDEA |

## Project Structure

```
pos/
├── index.html
├── login.html
├── register.html
├── dashBoard.html
├── customer.html
├── item.html
├── placeOrder.html
├── order.html
├── order-Details-page.html
├── scripts/
│   ├── firebaseConfig.js
│   ├── customer.js
│   ├── item.js
│   ├── placeOrder.js
│   ├── orders.js
│   ├── order-details-page.js
│   └── ...
└── style/
    └── (one CSS file per page)
```

## Firestore Data Model

**customers**

```json
{ "name": "Seniru", "address": "gall", "salary": 30000 }
```

**products**

```json
{ "description": "keyBoard", "unitPrice": 15000, "qtyOnHand": 20 }
```

**orders**

```json
{
  "customer": { "id": "...", "name": "Seniru", "address": "gall", "salary": 30000 },
  "orderDate": "2026-12-18",
  "totalCost": 75000,
  "items": [
    {
      "code": "...",
      "description": "keyBoard",
      "unitPrice": 15000,
      "qty": 5,
      "TotalCost": 75000
    }
  ]
}
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Jude-Tiros-Fernado/javascript-practice-project.git
cd javascript-practice-project
```

### 2. Set up Firebase

1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Add a **Web app** and copy its configuration.
3. Create a **Cloud Firestore** database.
4. Open `scripts/firebaseConfig.js` and replace the values with your own:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.firebasestorage.app",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

firebase.initializeApp(firebaseConfig);
```

### 3. Run the app

Open `index.html` with a local server (for example IntelliJ's built-in preview or the VS Code Live Server extension). Opening the files directly with `file://` can cause problems with some browser features.

## Security Note

Firebase web API keys are not secret, but your data is only as safe as your **Firestore Security Rules**. Do not leave the database in open test mode. Restrict access, for example to signed-in users only:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Git Workflow Used

Each feature was built on its own branch and merged into `main` when finished:

```
main -> feature branch -> add / commit / push -> merge into main
```

## Possible Improvements

- Firebase Authentication on the login and register pages
- Dashboard with totals (customers, products, orders)
- Reduce `qtyOnHand` automatically when an order is placed
- Delete and search for orders
- Form validation on all pages

## Author

**Tirosh Fernando**
Software Engineering student, University of Wolverhampton (CINEC Campus)

GitHub: [Jude-Tiros-Fernado](https://github.com/Jude-Tiros-Fernado)